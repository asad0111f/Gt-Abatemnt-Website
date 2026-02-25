import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { z } from "zod";
import { sendLeadConfirmation, sendLeadNotification } from "@/lib/email";
import { serviceIds } from "@/lib/services";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const COOKIE_RATE_LIMIT_MAX = 6;
const MIN_TIME_TO_SUBMIT_MS = 3000;
const URL_PATTERN = /https?:\/\/|www\./gi;
const REPEATED_CHAR_PATTERN = /(.)\1{8,}/;
const RATE_COOKIE_NAME = "lead_rl";

type RateEntry = { count: number; resetAt: number };
const rateMap = new Map<string, RateEntry>();

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(40),
  service: z.enum(serviceIds),
  preferredContactMethod: z.enum(["phone", "email"]),
  preferredTime: z.enum(["morning", "afternoon", "evening"]),
  message: z.string().trim().max(2000).optional().default(""),
  siteAddress: z.string().trim().max(200).optional().default(""),
  honeypot: z.string().trim().optional().default(""),
  startedAt: z.number().int().positive(),
});

function getRequestIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const current = rateMap.get(ip);
  if (!current || current.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (current.count >= RATE_LIMIT_MAX) {
    return true;
  }
  current.count += 1;
  rateMap.set(ip, current);
  return false;
}

function hashIp(ip: string) {
  const salt = process.env.LEAD_LOG_SALT || "local-dev-salt";
  return createHash("sha256").update(`${ip}:${salt}`).digest("hex").slice(0, 16);
}

function getRateHeaders(ip: string) {
  const entry = rateMap.get(ip);
  if (!entry) {
    return {
      "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
      "X-RateLimit-Remaining": String(RATE_LIMIT_MAX),
      "X-RateLimit-Reset": String(Math.floor((Date.now() + RATE_WINDOW_MS) / 1000)),
    };
  }
  return {
    "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
    "X-RateLimit-Remaining": String(Math.max(0, RATE_LIMIT_MAX - entry.count)),
    "X-RateLimit-Reset": String(Math.floor(entry.resetAt / 1000)),
  };
}

function genericResponse(ok: boolean, status: number, headers?: HeadersInit) {
  return NextResponse.json(
    { ok },
    {
      status,
      headers,
    },
  );
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) {
    return false;
  }
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function hasSpamPatterns(value: string) {
  const urlMatches = value.match(URL_PATTERN)?.length ?? 0;
  if (urlMatches > 2) {
    return true;
  }
  return REPEATED_CHAR_PATTERN.test(value);
}

function getCookieValue(request: Request, key: string) {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) {
    return "";
  }

  const parts = cookieHeader.split(";").map((part) => part.trim());
  for (const part of parts) {
    if (part.startsWith(`${key}=`)) {
      return decodeURIComponent(part.slice(key.length + 1));
    }
  }

  return "";
}

function parseCookieAttempts(request: Request, now: number) {
  const raw = getCookieValue(request, RATE_COOKIE_NAME);
  if (!raw) {
    return [];
  }

  return raw
    .split(".")
    .map((value) => Number.parseInt(value, 36))
    .filter((value) => Number.isFinite(value) && value > now - RATE_WINDOW_MS && value <= now);
}

function serializeCookieAttempts(attempts: number[]) {
  return attempts.map((value) => value.toString(36)).join(".");
}

function buildRateCookie(attempts: number[]) {
  return `${RATE_COOKIE_NAME}=${encodeURIComponent(serializeCookieAttempts(attempts))}; Max-Age=120; Path=/; SameSite=Lax; HttpOnly`;
}

function getResponseHeaders(ip: string, cookieAttempts: number[]) {
  const headers = new Headers(getRateHeaders(ip));
  headers.set("Set-Cookie", buildRateCookie(cookieAttempts));
  return headers;
}

export async function POST(request: Request) {
  const now = Date.now();
  const ip = getRequestIp(request);
  const ipHash = hashIp(ip);
  const initialCookieAttempts = parseCookieAttempts(request, now);
  const attemptedCookieAttempts = [...initialCookieAttempts, now];
  const ipLimited = isRateLimited(ip);
  const cookieLimited = initialCookieAttempts.length >= COOKIE_RATE_LIMIT_MAX;

  if (!isAllowedOrigin(request)) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: "unknown",
      outcome: "rejected_origin",
      ipHash,
    });
    return genericResponse(false, 403, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  if (ipLimited || cookieLimited) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: "unknown",
      outcome: "rejected_rate_limit",
      ipHash,
    });
    return genericResponse(false, 429, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: "unknown",
      outcome: "rejected_invalid_json",
      ipHash,
    });
    return genericResponse(false, 400, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: "unknown",
      outcome: "rejected_schema",
      ipHash,
    });
    return genericResponse(false, 400, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  const lead = parsed.data;
  if (lead.honeypot) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: lead.service,
      outcome: "rejected_honeypot",
      ipHash,
    });
    return genericResponse(false, 400, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  const submittedIn = Date.now() - lead.startedAt;
  if (!Number.isFinite(submittedIn) || submittedIn < MIN_TIME_TO_SUBMIT_MS) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: lead.service,
      outcome: "rejected_timing",
      ipHash,
    });
    return genericResponse(false, 400, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  if (hasSpamPatterns(`${lead.message} ${lead.siteAddress}`)) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: lead.service,
      outcome: "rejected_content_filter",
      ipHash,
    });
    return genericResponse(false, 400, getResponseHeaders(ip, attemptedCookieAttempts));
  }

  const [notifyResult, confirmationResult] = await Promise.all([
    sendLeadNotification(lead),
    sendLeadConfirmation(lead),
  ]);

  if ((notifyResult.attempted && !notifyResult.ok) || (confirmationResult.attempted && !confirmationResult.ok)) {
    console.info("[lead]", {
      timestamp: new Date().toISOString(),
      service: lead.service,
      outcome: "email_failed",
      ipHash,
    });
  }

  console.info("[lead]", {
    timestamp: new Date().toISOString(),
    service: lead.service,
    outcome: "accepted",
    ipHash,
  });

  return genericResponse(true, 200, getResponseHeaders(ip, attemptedCookieAttempts));
}
