# Shiva NCR Consultant and Developers (SNC) website

Website for **Shiva NCR Consultant and Developers** (GSTIN 09AOSPS0599E1Z8), served at
https://www.shivancrconsultants.com via Vercel.

## Stack
Vite + React 19 + TypeScript + React Router. Every route is pre-rendered to static HTML at build
time (`scripts/prerender.mjs`), so all content, including the business details, is visible without
JavaScript. No backend, no tracking.

## Routes
`/`, `/about`, `/services`, `/contact`, `/privacy-policy`, `/terms`, `/data-deletion` (plus `404.html`).

## Develop
```bash
npm install
npm run dev      # local dev server
npm run build    # type-check, build, pre-render into ./dist
npm run preview  # serve ./dist
```

## Business details
All business details live in `src/site.ts` (single source of truth) and in the static JSON-LD /
`<noscript>` block in `index.html`. They must match the GST certificate exactly. Edit both places together.

## Deploy (Vercel)
`vercel.json` sets: install `npm install`, build `npm run build`, output `dist`, clean URLs.
The domain `www.shivancrconsultants.com` must be attached to the Vercel project that builds this repo.
