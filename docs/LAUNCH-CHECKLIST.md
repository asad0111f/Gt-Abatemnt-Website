# Launch Checklist

## Content Checklist

- [ ] Confirm phone is `416-656-2584`.
- [ ] Confirm email is `info@gtabate.ca`.
- [ ] Confirm address is `19922 St. Andrews Road, Caledon, Ontario L7K 2C9`.
- [ ] Confirm all PDF-provided copy matches `Website Text.pdf` exactly.
- [ ] Confirm no unsupported claims/certifications/ratings were added.

## Image Checklist

- [ ] Replace every slot listed in `docs/IMAGE-REPLACEMENT-GUIDE.md`.
- [ ] Verify alt text remains factual and non-promotional.
- [ ] Validate mobile crops for hero, service cards, and featured sections.
- [ ] Confirm no placeholder `.svg` warnings remain in local dev console.

## SEO Checklist

- [ ] Verify title/description per route (`/`, `/about`, `/services`, `/contact`).
- [ ] Verify OG preview uses `opengraph-image`.
- [ ] Verify `sitemap.xml` and `robots.txt` are available.
- [ ] Validate structured data (LocalBusiness, Organization, ItemList, Breadcrumbs).

## Performance Checklist

- [ ] Run Lighthouse on Home/Services/Contact.
- [ ] Target: good CLS (stable image layout), strong LCP (hero optimized), low JS where possible.
- [ ] Verify image loading: hero prioritized, non-hero lazy loaded.

## Form Checklist

- [ ] Submit lead form successfully and confirm `{ ok: true }` API response.
- [ ] Confirm success panel shows “Call Now” and “Back to Services”.
- [ ] Validate spam controls (honeypot, timing gate, basic content heuristics).
- [ ] Confirm rate limit returns generic `{ ok: false }`.

## Deployment Checklist (Vercel)

- [ ] Set `LEAD_LOG_SALT`.
- [ ] Set `NEXT_PUBLIC_SITE_URL` (optional; set if canonical differs).
- [ ] Verify domain connection and redirect behavior.
- [ ] Verify `/api/health` returns `{ ok: true, ts }`.
- [ ] Optional: configure analytics script for `window.gtag`.
