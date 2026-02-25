# Image Replacement Guide

Use this guide to replace local placeholders with production photos before launch.

## Folder Structure

All assets live in `public/images`:

- `public/images/hero`
- `public/images/about`
- `public/images/trust`
- `public/images/contact`
- `public/images/services`
- `public/images/logo`
- `public/images/og`

Slot definitions are managed in `lib/images.ts`. Replace files at the same paths to avoid code edits.

## Image Slot Table

| Slot key | Current placeholder path | Required file name | Recommended dimensions | Aspect ratio | Appears in |
|---|---|---|---:|---:|---|
| `hero` | `/images/hero/abatement-worker-banner.svg` | `abatement-worker-banner.*` | 1440x900 | 16:10 | Home hero |
| `about` | `/images/about/about-team-work.svg` | `about-team-work.*` | 1200x800 | 3:2 | About page hero |
| `trust` | `/images/trust/trust-credentials.svg` | `trust-credentials.*` | 1200x700 | 12:7 | Home trust row |
| `contact` | `/images/contact/contact-location.svg` | `contact-location.*` | 1200x800 | 3:2 | Home lead panel + Contact map block |
| `services.consultation` | `/images/services/consultation-site-visit.svg` | `consultation-site-visit.*` | 960x640 | 3:2 | Services cards + services detail section |
| `services.sampleTesting` | `/images/services/designated-substance-sample-testing.svg` | `designated-substance-sample-testing.*` | 960x640 | 3:2 | Services cards + services detail section |
| `services.dss` | `/images/services/designated-substance-survey.svg` | `designated-substance-survey.*` | 960x640 | 3:2 | Services cards + services detail section |
| `services.binRentals` | `/images/services/bin-rentals.svg` | `bin-rentals.*` | 960x640 | 3:2 | Services cards + services detail section |
| `services.disposal` | `/images/services/designated-substance-disposal.svg` | `designated-substance-disposal.*` | 960x640 | 3:2 | Services cards + services detail section |
| `services.asbestos` | `/images/services/asbestos-abatement.svg` | `asbestos-abatement.*` | 960x640 | 3:2 | Home featured + Services cards + services detail section |
| `services.mold` | `/images/services/mold-remediation.svg` | `mold-remediation.*` | 960x640 | 3:2 | Home featured + Services cards + services detail section |
| `services.lead` | `/images/services/lead-abatement.svg` | `lead-abatement.*` | 960x640 | 3:2 | Home featured + Services cards + services detail section |
| `services.amp` | `/images/services/asbestos-management-program.svg` | `asbestos-management-program.*` | 960x640 | 3:2 | Services cards + services detail section |

## Ready-to-Upload Checklist

- [ ] Export each image in the same file path and name pattern listed above.
- [ ] Keep aspect ratio consistent with slot recommendation.
- [ ] Use web-optimized files (prefer `webp`/`jpg`, avoid oversized originals).
- [ ] Confirm alt text in `lib/images.ts` remains factual and non-promotional.
- [ ] Verify desktop/tablet/mobile crops for hero, cards, and featured sections.
- [ ] Run:
  - [ ] `npm run lint`
  - [ ] `npm run build`
