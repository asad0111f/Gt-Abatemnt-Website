"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormField, inputClassName } from "@/components/ui/form";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

type LeadFormProps = {
  title?: string;
  description?: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export function LeadForm({
  title = "Request a Site Visit",
  description = "For any general questions or to request an on-site visitation please call or complete the form below.",
}: LeadFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useMemo(() => Date.now(), []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setStatus("submitting");
    setMessage("");

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      serviceInterest: String(formData.get("serviceInterest") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
      startedAt: Number(formData.get("startedAt") || 0),
    };

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatus("success");
      setMessage("Thanks. Your request has been received. Our team will follow up shortly.");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
      setMessage("Unable to submit your request right now. Please call us instead.");
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" id="contact-form">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={onSubmit} noValidate>
        <input type="hidden" name="startedAt" value={startedAt} />
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <FormField id="name" label="Name">
          <input id="name" name="name" className={inputClassName()} autoComplete="name" required />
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

        <FormField id="serviceInterest" label="Service interest">
          <select id="serviceInterest" name="serviceInterest" className={inputClassName()} required>
            <option value="">Select a service</option>
            {services.map((service) => (
              <option value={service.name} key={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="message" label="Message" className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={5}
            className={inputClassName()}
            placeholder="Tell us about your project."
            required
          />
        </FormField>

        <div className="sm:col-span-2">
          <Button type="submit" className="w-full sm:w-auto" variant="primary">
            {status === "submitting" ? "Submitting..." : "Send Request"}
          </Button>
          {message ? (
            <div role="status" aria-live="polite" className="mt-3 text-sm">
              <p className={status === "success" ? "text-emerald-700" : "text-rose-700"}>{message}</p>
              {status === "success" ? (
                <p className="mt-1 text-slate-600">
                  Need immediate assistance?{" "}
                  <Link href={siteConfig.phoneHref} className="font-semibold text-sky-700 hover:text-sky-800">
                    Call now {siteConfig.phone}
                  </Link>
                  .
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </form>
    </div>
  );
}
