# FixIT Consul-Tech — Website

Front end for the FixIT Consul-Tech website redesign, built from the "FixIT Consul-Tech — Website Redesign" design canvas.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · lucide-react. No backend: all content is local, typed mock data.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run build`     | Production build (all pages static)  |
| `npm start`         | Serve the production build           |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TS) |
| `npm run typecheck` | `tsc --noEmit`                       |

Set `NEXT_PUBLIC_SITE_URL` to the live domain so canonical URLs, Open Graph tags and the sitemap use it (defaults to `https://www.fixitconsultech.com`).

## Pages

| Route                                          | Design artboard                    |
| ---------------------------------------------- | ---------------------------------- |
| `/`                                            | Homepage (desktop 1440 + mobile)   |
| `/about`                                       | Why FixIT / About                  |
| `/pricing`                                     | Pricing                            |
| `/services/bookkeeping`                        | Service: Bookkeeping & Reporting   |
| `/industries/saas-tech`                        | Industry: SaaS & Tech              |
| `/locations/houston`                           | Location: Houston, TX              |
| `/resources`                                   | Blog: Index                        |
| `/resources/preparing-your-books-for-series-a` | Blog: Article template             |
| `/consultation`                                | Consultation form (2 steps + booking) |

Plus a 404 page, `sitemap.xml`, `robots.txt`, a generated Open Graph image and an SVG favicon.

## Folder structure

```
app/
  layout.tsx              Root layout: fonts (next/font), global metadata, motion config
  globals.css             Design tokens (@theme) and the design's gradients/animations
  (site)/                 Pages that share the header and footer
    layout.tsx            Skip link, Header, <main>, Footer
    page.tsx              Homepage
    about/ pricing/ services/ industries/ locations/ resources/
  consultation/page.tsx   Full-screen form (no site header/footer)
  opengraph-image.tsx     Social share image
  not-found.tsx, sitemap.ts, robots.ts, icon.svg
components/
  ui/                     Small reusable pieces: Button, Chip, Eyebrow, IconTile, PhotoSlot,
                          Modal, Reveal, CountUp, TextField, Disclosure, Breadcrumb, …
  sections/
    layout/               Header, MegaMenu, MobileMenu, AnnouncementBar, Footer, NewsletterForm, CtaBand
    home/                 One file per homepage section (Hero, StatsPanel, ServicesBento, …)
    inner/                Shared inner-page blocks and interactive parts (ReportTabs, PricingPlans,
                          ArticleBrowser, ArticleToc, ShareButtons)
    consultation/         ConsultationForm and BookingCalendar
data/                     All copy and mock data as typed arrays/objects
types/                    Shared TypeScript types
lib/                      routes, site config, metadata helper, validation, hooks
public/images/            Logos, leadership photos, CTA photo (from the design)
```

Components are Server Components by default. Only the parts that need state or browser APIs are marked `"use client"`: header and menus, video modal, count-ups, How-it-works steps, industry tabs, FAQ accordion, forms, filters, tabs and the article table of contents.

## Design tokens

All design values live in `app/globals.css` inside `@theme`. Tailwind's default palette, type scale, radii and shadows are cleared, so every utility maps to a value from the design:

- **Colour:** two palettes, exactly as in the design. FixIT blue/navy (`brand`, `navy`, `sky-*`, `gray-*`, `pos`, `mint`) is used on the homepage, header, footer and CTA band. Slate/indigo (`ink`, `slate-*`, `indigo-*`, `emerald-*`) is used on the inner-page templates and the consultation form.
- **Type:** Inter (body) and Inter Tight (display) via `next/font`. Sizes are numeric tokens (`text-15`, `text-24`, …) plus fluid `clamp()` tokens for headings (`text-hero`, `text-section`, `text-page`, …).
- **Radius / shadow / tracking / leading:** named tokens such as `rounded-20`, `shadow-float`, `tracking-eyebrow`, `leading-160`.
- **Breakpoints:** Tailwind defaults plus `split` (900px, where the design's grids collapse) and `hero` (1120px, where the hero columns sit side by side).

## Behaviour

- Mega-menus close on outside click and Escape. Below 1024px there is a full-screen mobile menu with accordions, a focus trap and scroll lock.
- Motion follows the design: hero entrance, chart draw-in, floating cards, KPI and stat count-ups, a month-end checklist that ticks itself off, the logo marquee, the integrations orbit (pauses on hover) and scroll reveals. Everything is disabled under `prefers-reduced-motion`.
- The forms (consultation, newsletters) validate on the client, show inline errors, move focus to the first invalid field and end in a success state. Nothing is sent anywhere.
- In-page anchors scroll smoothly. Tabs support arrow keys. Inner-page FAQs use native `<details>`, so they work without JavaScript.

## Content placeholders

The design marks unconfirmed content with brackets, and the build keeps those markers so they are easy to find (search for `[`):

- **Copy and data:** prices (`$—`, `$[___]`), testimonial quotes, case-study metrics, credentials, office addresses, the founding story and author details.
- **Photography:** slots without a real photo render the design's art-directed placeholder. To use a real image, pass `src` to `<PhotoSlot>`.
- **Links:** Sign in, social profiles, Privacy/Terms, "See open roles" and "Read the full story" are `#` until their destinations exist.
- **Placeholder pages:** service, industry and article links point to the one template the design provides for each (Bookkeeping, SaaS & Tech, the Series A article), as the design's own navigation does.
