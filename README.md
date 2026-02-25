# GT Abatement INC. Website

Modern, light, conversion-focused Next.js website for GT Abatement INC. built with App Router, TypeScript, and Tailwind CSS.

## Getting Started

Install dependencies and start development:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Build for production:

```bash
npm run build
npm run start
```

## Main Routes

- `/` Homepage
- `/about`
- `/services`
- `/contact`

## Where to Edit Content

- Company/site constants: `lib/site.ts`
- Core page copy blocks: `lib/content.ts`
- Service copy and structure: `lib/services.ts`
- Image slot definitions: `lib/images.ts`
- Shared metadata helpers: `lib/metadata.ts`

`Website Text.pdf` is the source of truth for approved wording. Edit only `lib/content.ts` and `lib/services.ts` for copy updates.

## Where to Edit Images

Place/replace assets in:

- `public/images/hero`
- `public/images/about`
- `public/images/services`
- `public/images/trust`
- `public/images/contact`
- `public/images/logo`
- `public/images/og`

All image usage is routed through `lib/images.ts`.

## Lead Form API Stub

Lead form posts to:

- `POST /api/lead`

Current behavior:

- validates required fields
- validates email format
- returns JSON success/error response
