# Tooth Clean — Dental Clinic Website

A one-page website for a dental clinic with a **3D scroll hero**: a 3D molar gets
cleaned as you scroll (stained → check-up scan → scaling bubbles → polished white → sparkles).
Rebuilt from the `cafe-3d-scroll` sample (Next.js + GSAP ScrollTrigger + Lenis + Three.js)
for a dental clinic.

## Run it
```powershell
npm install
npm run dev          # http://localhost:3000
```

## Change the clinic details (one file)
Everything (name, doctor, phone, WhatsApp, address, timings, prices, FAQs, reviews) is in
`src/data/clinic.ts`. Search for `TODO`.

Before launch:
1. Fill in the real details from the client's **Requirements Form**.
2. Replace the sample reviews with **real Google reviews** (with permission).
3. Add the doctor photo (`public/doctor.jpg`) and replace the placeholder block in `src/app/page.tsx`.
4. Set `DEMO_MODE = false`.

## What's inside
| Feature | Where |
|---|---|
| 3D tooth-cleaning scroll story | `src/components/ToothHero.tsx`, `ToothScene.tsx` |
| Smooth scroll + reveal animations | `src/components/SiteMotion.tsx` |
| Expanding treatment cards | `src/components/ServiceCards.tsx` |
| WhatsApp booking form (stores no data) | `src/components/BookingForm.tsx` |
| Local SEO: title/description, `Dentist` + `FAQPage` schema, sitemap, robots | `src/app/layout.tsx`, `sitemap.ts`, `robots.ts` |
| Security headers (CSP, HSTS, X-Frame-Options, etc.) | `next.config.ts`, `public/_headers` |

## Deploy
**Option A (free, commercial use allowed): Cloudflare Pages**
```powershell
npm run build:static   # creates the out/ folder
```
Upload `out/` to Cloudflare Pages, or connect the Git repo with the build command `npm run build:static`
and output directory `out`. Security headers come from `public/_headers`.

**Option C: GitHub Pages (demo link)** — `npm run deploy` builds the site and pushes it to the `gh-pages` branch.

**Option B: Vercel.** Note that the free Hobby plan is for non-commercial use, so a clinic site needs the Pro plan.
`next.config.ts` adds the security headers automatically.

After deploying, check: https://securityheaders.com and https://pagespeed.web.dev
