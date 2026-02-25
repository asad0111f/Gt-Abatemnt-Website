# Image Specs

Use this file when replacing placeholders in `public/images`. Keep file names stable so no code changes are required.

## Slot List

| Slot Key | Current File | Recommended Size | Aspect Ratio |
|---|---|---:|---:|
| `hero` | `public/images/hero/abatement-worker-banner.svg` | 1440x900 | 16:10 |
| `about` | `public/images/about/about-team-work.svg` | 1200x800 | 3:2 |
| `trust` | `public/images/trust/trust-credentials.svg` | 1200x700 | 12:7 |
| `contact` | `public/images/contact/contact-location.svg` | 1200x800 | 3:2 |
| `services.consultation` | `public/images/services/consultation-site-visit.svg` | 960x640 | 3:2 |
| `services.sampleTesting` | `public/images/services/designated-substance-sample-testing.svg` | 960x640 | 3:2 |
| `services.dss` | `public/images/services/designated-substance-survey.svg` | 960x640 | 3:2 |
| `services.binRentals` | `public/images/services/bin-rentals.svg` | 960x640 | 3:2 |
| `services.disposal` | `public/images/services/designated-substance-disposal.svg` | 960x640 | 3:2 |
| `services.asbestos` | `public/images/services/asbestos-abatement.svg` | 960x640 | 3:2 |
| `services.mold` | `public/images/services/mold-remediation.svg` | 960x640 | 3:2 |
| `services.lead` | `public/images/services/lead-abatement.svg` | 960x640 | 3:2 |
| `services.amp` | `public/images/services/asbestos-management-program.svg` | 960x640 | 3:2 |

## Alt Text Guidance

- Keep alt text factual and visual, not promotional.
- Describe what the image shows in plain language.
- Avoid claims, guarantees, ratings, or performance statements.
- For decorative-only assets, leave the image out of content rather than forcing a vague alt.

## Replacement Process

1. Export optimized images with the same dimensions or higher in the same ratio.
2. Replace files at the exact same paths.
3. Verify each page visually and run:
   - `npm run lint`
   - `npm run build`
