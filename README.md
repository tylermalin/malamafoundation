# Mālama Foundation

Marketing site for the Mālama Foundation, a 501(c)(3) nonprofit advancing
education, workforce training, and open research for carbon sequestration and
ecological resilience through decentralized climate networks.

Built to match the Mālama Labs visual system (dark editorial, Fraunces serif
headlines, Inter Tight body, JetBrains Mono labels, lime accent).

## Stack

- Next.js (App Router) + React 19
- TypeScript (strict)
- Tailwind CSS v4
- Fonts via `next/font/google` (Fraunces, Inter Tight, JetBrains Mono)
- Zero runtime dependencies beyond the framework. Fully static.

## Develop

```bash
npm install
npm run dev
# http://localhost:3000
```

## Build

```bash
npm run build && npm run start
```

## Deploy (GitHub + Vercel)

```bash
# 1. push to GitHub (run once, from this folder)
git init && git add -A && git commit -m "Mālama Foundation site"
gh repo create malama-foundation --public --source=. --push
# (no gh CLI? create an empty repo on github.com, then:)
# git remote add origin https://github.com/<you>/malama-foundation.git
# git push -u origin main

# 2. deploy to Vercel
npx vercel --prod
# or: import the repo at vercel.com/new — Next.js is auto-detected, zero config
```

Point the `malamafoundation.org` domain at the Vercel project once deployed.

## Structure

```
app/
  layout.tsx        fonts + metadata (title, OG, canonical)
  page.tsx          full landing page (all sections)
  globals.css       design tokens + base styles
  icon.svg          favicon
  robots.ts         robots.txt
  sitemap.ts        sitemap.xml
  components/
    SiteNav.tsx     sticky nav + mobile menu
    Reveal.tsx      scroll-reveal wrapper
```

## Editing content

All copy lives in `app/page.tsx` as plain arrays/strings per section
(Hero, Mission, WhatWeDo, Programs, Initiatives, Impact, GetInvolved, Footer).
Donation link and contact email are constants at the top of the file:

```ts
const DONATE = "https://givebutter.com/98FzY6";
const EMAIL = "info@malamafoundation.org";
```
