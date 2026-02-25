"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { track } from "@/lib/analytics";
import { TrackedPhoneLink } from "@/components/tracked-phone-link";
import { Button } from "@/components/ui/button";
import { FormField, inputClassName } from "@/components/ui/form";
import { serviceIds, services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

type LeadFormProps = {
  title?: string;
  description?: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";
type Step = 1 | 2;
type FormErrors = {
  summary: string[];
};
type Concern = "Asbestos" | "Mold" | "Lead" | "Other";

const leadFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Phone must be at least 7 characters."),
  service: z
    .string()
    .refine((value) => serviceIds.includes(value as (typeof serviceIds)[number]), {
      message: "Select a service.",
    }),
  preferredContactMethod: z.enum(["phone", "email"], {
    message: "Select a preferred contact method.",
  }),
  preferredTime: z.enum(["morning", "afternoon", "evening"], {
    message: "Select a preferred time.",
  }),
  siteAddress: z.string().max(200, "Site Address must be under 200 characters.").optional(),
  message: z.string().trim().max(2000, "Message is too long.").optional(),
});

export function LeadForm({
  title = "Request a Site Visit",
  description = "For any general questions or to request an on-site visitation please call or complete the form below.",
}: LeadFormProps) {
  const [step, setStep] = useState<Step>(1);
  const [concern, setConcern] = useState<Concern | "">("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({ summary: [] });
  const startedAt = useMemo(() => Date.now(), []);
  const serviceRef = useRef<HTMLSelectElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (step === 1) {
      serviceRef.current?.focus();
    } else {
      nameRef.current?.focus();
    }
  }, [step]);

  function nextStep(form: HTMLFormElement) {
    const service = String(new FormData(form).get("service") || "");
    const nextErrors: string[] = [];
    if (!service) {
      nextErrors.push("Select a service.");
    }
    if (!concern) {
      nextErrors.push("Select a concern.");
    }
    if (nextErrors.length) {
      setErrors({ summary: nextErrors });
      setStatus("error");
      return;
    }
    setErrors({ summary: [] });
    setStatus("idle");
    setStep(2);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (step === 1) {
      nextStep(event.currentTarget);
      return;
    }

    setStatus("submitting");
    setMessage("");
    setErrors({ summary: [] });

    const baseMessage = String(formData.get("message") || "").trim();
    const composedMessage = `[Concern: ${concern}]${baseMessage ? ` ${baseMessage}` : ""}`;

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      preferredContactMethod: "phone",
      preferredTime: "morning",
      siteAddress: String(formData.get("siteAddress") || ""),
      message: composedMessage,
      honeypot: String(formData.get("honeypot") || ""),
      startedAt: Number(formData.get("startedAt") || 0),
    };

    const parsed = leadFormSchema.safeParse(payload);
    if (!parsed.success) {
      setStatus("error");
      setErrors({
        summary: parsed.error.issues.map((issue) => issue.message),
      });
      setMessage("Please review the form and try again.");
      return;
    }

    track("lead_submit_start", { service: payload.service });

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { ok?: boolean };

      if (!response.ok || !data.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setMessage("Thanks. Your request has been received. Our team will follow up shortly.");
      track("lead_submit_success", { service: payload.service });
      event.currentTarget.reset();
      setConcern("");
      setStep(1);
    } catch {
      setStatus("error");
      setMessage("Unable to submit your request right now. Please call us instead.");
      track("lead_submit_error", { service: payload.service });
    }
  }

  return (
    <div className="premium-panel rounded-2xl p-6 sm:p-8" id="form">
      <div className="mb-5 h-1 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full bg-[image:var(--grad-primary)] transition-all duration-300 ${
            step === 1 ? "w-1/2" : "w-full"
          }`}
          aria-hidden="true"
        />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Step {step} of 2
      </p>
      <p id="form-microcopy" className="mt-2 text-xs text-slate-500">
        We&apos;ll respond as soon as possible.
      </p>

      {errors.summary.length > 0 ? (
        <div
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
          role="alert"
          aria-live="assertive"
        >
          <p className="font-semibold">Please correct the following:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {errors.summary.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <form
        className="mt-5 grid gap-3 sm:grid-cols-2"
        onSubmit={onSubmit}
        noValidate
        aria-describedby="form-microcopy"
      >
        <input type="hidden" name="startedAt" value={startedAt} />
        <div className="hidden" aria-hidden="true">
          <label htmlFor="honeypot">Company website</label>
          <input id="honeypot" name="honeypot" tabIndex={-1} autoComplete="off" />
        </div>

        {step === 1 ? (
          <>
            <fieldset className="sm:col-span-2 space-y-3">
              <legend className="text-sm font-medium text-slate-800">What do you need help with?</legend>
              <FormField id="service" label="Service interest">
                <select id="service" name="service" ref={serviceRef} className={inputClassName()} required>
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option value={service.slug} key={service.slug}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </FormField>
            </fieldset>

            <fieldset className="sm:col-span-2 space-y-2">
              <legend className="text-sm font-medium text-slate-800">What are you concerned about?</legend>
              <div className="grid gap-2 sm:grid-cols-4">
                {(["Asbestos", "Mold", "Lead", "Other"] as Concern[]).map((option) => (
                  <label
                    key={option}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    <input
                      type="radio"
                      name="concern"
                      value={option}
                      checked={concern === option}
                      onChange={() => setConcern(option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <>
            <FormField id="name" label="Name">
              <input
                id="name"
                name="name"
                ref={nameRef}
                className={inputClassName()}
                autoComplete="name"
                required
              />
            </FormField>

            <FormField id="email" label="Email">
              <input
                id="email"
                name="email"
                type="email"
                className={inputClassName()}
                autoComplete="email"
                required
              />
            </FormField>

            <FormField id="phone" label="Phone">
              <input
                id="phone"
                name="phone"
                type="tel"
                className={inputClassName()}
                autoComplete="tel"
                required
              />
            </FormField>

            <FormField id="siteAddress" label="Site Address (optional)">
              <input id="siteAddress" name="siteAddress" className={inputClassName()} />
            </FormField>

            <FormField id="message" label="Message (optional)" className="sm:col-span-2">
              <textarea
                id="message"
                name="message"
                rows={5}
                className={inputClassName()}
                placeholder="Tell us about your project."
              />
            </FormField>
          </>
        )}

        <div className="sm:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            {step === 2 ? (
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setStep(1);
                  setErrors({ summary: [] });
                }}
              >
                Back
              </Button>
            ) : null}
            <Button type="submit" className="w-full sm:w-auto" variant="primary">
              {step === 1 ? "Continue" : status === "submitting" ? "Submitting..." : "Send Request"}
            </Button>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Prefer to call?{" "}
            <TrackedPhoneLink
              href={siteConfig.phoneHref}
              location="lead_form_submit"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              {siteConfig.phone}
            </TrackedPhoneLink>
          </p>
          {message ? (
            <div role="status" aria-live="polite" className="mt-3 text-sm">
              <p className={status === "success" ? "text-emerald-700" : "text-rose-700"}>{message}</p>
              {status === "success" ? (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="text-emerald-800">
                    Thanks. Your request has been received.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <TrackedPhoneLink
                      href={siteConfig.phoneHref}
                      location="lead_form_success"
                      className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                    >
                      Call Now
                    </TrackedPhoneLink>
                    <Button href="/services" variant="secondary" className="text-xs">
                      Back to Services
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </form>
    </div>
  );
}
