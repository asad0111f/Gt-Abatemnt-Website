# Asset Workflow

## 1) Where to place real images

Keep the same folder structure under `public/images`:

- `public/images/hero`
- `public/images/about`
- `public/images/trust`
- `public/images/contact`
- `public/images/services`

Slot definitions are centralized in `lib/images.ts`.

## 2) Replace file steps

Replace each placeholder by keeping the same filename base:

Example:

- `public/images/hero/abatement-worker-banner.svg`
  ->
- `public/images/hero/abatement-worker-banner.webp`

The slot resolver prefers:

1. `.webp`
2. `.jpg`
3. `.png`
4. `.svg` placeholder fallback

## 3) Final checks after replacement

- Check mobile crops and subject framing
- Confirm hero negative space supports left-side copy
- Confirm service card image consistency (same visual quality and framing style)
- Run:
  - `npm run lint`
  - `npm run build`

## 4) Quick checklist

- [ ] Hero image replaced first (`hero.main`)
- [ ] Trust image replaced (`trust.credentials`)
- [ ] Core service slots replaced (asbestos, mold, lead)
- [ ] Remaining service slots replaced
- [ ] Contact/About images replaced
