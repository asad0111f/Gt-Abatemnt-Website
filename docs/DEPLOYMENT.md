# Deployment Guide

## Environment Variables

- `LEAD_LOG_SALT` (required for production): salt string used to hash request IPs in lead logs.
- `NEXT_PUBLIC_SITE_URL` (optional): public canonical site URL. Defaults to `https://www.gtabatement.com`.

## Deploy on Vercel

1. Push the repository to your Git provider.
2. Import the project into Vercel.
3. In Vercel Project Settings, add environment variables:
   - `LEAD_LOG_SALT`
   - `NEXT_PUBLIC_SITE_URL` (if different from default)
4. Deploy.
5. Verify:
   - `/api/health` returns `{ ok: true, ts: ... }`
   - `/sitemap.xml` and `/robots.txt` resolve
   - lead form submits successfully

## GA4 Later (No Setup Yet)

When ready to add GA4:

1. Insert GA script initialization in `app/layout.tsx` (or via `next/script`) to define `window.gtag`.
2. Keep event tracking calls in `lib/analytics.ts` unchanged.
3. Confirm events in GA4 debug view:
   - `cta_request_site_visit_click`
   - `phone_click`
   - `lead_submit_start`
   - `lead_submit_success`
   - `lead_submit_error`

## Security Headers

Configured in `next.config.ts`:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: SAMEORIGIN`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

No strict CSP is configured yet to avoid breaking runtime behavior. Add CSP in a later hardening pass.
