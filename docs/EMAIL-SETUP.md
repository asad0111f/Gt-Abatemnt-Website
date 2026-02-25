# Optional Email Setup (Resend)

Email delivery is feature-flagged.

- If `RESEND_API_KEY` is missing, lead API behavior stays unchanged.
- If `RESEND_API_KEY` is present (and all required vars below are set), lead API attempts:
  - internal notification email
  - customer confirmation email

## Required Environment Variables

- `RESEND_API_KEY`
- `LEAD_NOTIFY_TO`
- `LEAD_FROM` (example: `GT Abatement <no-reply@yourdomain.com>`)

## High-Level Domain Setup Notes

- Verify your sending domain in Resend.
- Configure SPF and DKIM records for the sending domain.
- After DNS propagation, confirm domain status is verified in Resend dashboard.

## Behavior Notes

- Lead API still returns `{ ok: true }` on accepted lead submissions, even if email delivery fails.
- Email failure logs are minimal and avoid raw PII.
