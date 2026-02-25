import { services } from "@/lib/services";

export type LeadEmailPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredContactMethod: "phone" | "email";
  preferredTime: "morning" | "afternoon" | "evening";
  siteAddress?: string;
  message?: string;
};

function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.LEAD_NOTIFY_TO?.trim();
  const from = process.env.LEAD_FROM?.trim();

  if (!apiKey || !to || !from) {
    return null;
  }

  return { apiKey, to, from };
}

function getServiceName(slug: string) {
  return services.find((service) => service.slug === slug)?.name ?? slug;
}

async function sendEmail(params: {
  to: string;
  from: string;
  apiKey: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: params.from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        reply_to: params.replyTo,
      }),
      signal: AbortSignal.timeout(5000),
    });

    return response.ok;
  } catch {
    return false;
  }
}

export async function sendLeadNotification(lead: LeadEmailPayload) {
  const config = getEmailConfig();
  if (!config) {
    return { attempted: false, ok: true };
  }

  const serviceName = getServiceName(lead.service);
  const html = `
    <h2>New Lead Request</h2>
    <p><strong>Name:</strong> ${lead.name}</p>
    <p><strong>Email:</strong> ${lead.email}</p>
    <p><strong>Phone:</strong> ${lead.phone}</p>
    <p><strong>Service:</strong> ${serviceName}</p>
    <p><strong>Preferred Contact:</strong> ${lead.preferredContactMethod}</p>
    <p><strong>Preferred Time:</strong> ${lead.preferredTime}</p>
    <p><strong>Site Address:</strong> ${lead.siteAddress || "-"}</p>
    <p><strong>Message:</strong> ${lead.message || "-"}</p>
  `;

  const ok = await sendEmail({
    apiKey: config.apiKey,
    from: config.from,
    to: config.to,
    subject: `Lead request: ${serviceName}`,
    html,
    replyTo: lead.email,
  });

  return { attempted: true, ok };
}

export async function sendLeadConfirmation(lead: LeadEmailPayload) {
  const config = getEmailConfig();
  if (!config) {
    return { attempted: false, ok: true };
  }

  const serviceName = getServiceName(lead.service);
  const html = `
    <h2>Request Received</h2>
    <p>Thank you. We have received your request regarding ${serviceName}.</p>
    <p>We will respond as soon as possible.</p>
    <p>GT Abatement INC.</p>
  `;

  const ok = await sendEmail({
    apiKey: config.apiKey,
    from: config.from,
    to: lead.email,
    subject: "We received your request",
    html,
  });

  return { attempted: true, ok };
}
