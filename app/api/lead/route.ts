import { NextResponse } from "next/server";
import { z } from "zod";

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const MIN_TIME_TO_SUBMIT_MS = 3000;

type RateEntry = { count: number; resetAt: number };
const rateMap = new Map<string, RateEntry>();

const leadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(1).max(40),
  serviceInterest: z.string().trim().min(1).max(220),
  message: z.string().trim().min(1).max(2000),
  website: z.string().trim().optional().default(""),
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

function genericError(status = 400) {
  return NextResponse.json(
    { success: false, message: "Unable to process request. Please call us instead." },
    { status },
  );
}

export async function POST(request: Request) {
  const ip = getRequestIp(request);

  if (isRateLimited(ip)) {
    return genericError(429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return genericError();
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return genericError();
  }

  const lead = parsed.data;
  if (lead.website) {
    return genericError();
  }

  const submittedIn = Date.now() - lead.startedAt;
  if (!Number.isFinite(submittedIn) || submittedIn < MIN_TIME_TO_SUBMIT_MS) {
    return genericError();
  }

  console.info("[lead] request accepted", { ip, service: lead.serviceInterest });

  return NextResponse.json({
    success: true,
    message: "Lead request received.",
  });
}
