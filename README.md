# SEO Partner Hub: Marketing Website

Live domain: **https://seopartnerhub.com** · Contact: **support@seopartnerhub.com**

A frontend-only marketing site built with **Next.js (App Router), TypeScript, Tailwind CSS v4, Lucide React, Framer Motion, React Hook Form and Zod**.

> **Status:** Pre-launch. Brand name, domain and email are confirmed. Phone, address, legal entity, pricing, team, case studies, partner terms and all legal text are still **placeholders** that need approval. See [Client inputs required](#client-inputs-required).

## Setup

Requires Node.js 20.9+ (Node 22 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint (flat config, next/core-web-vitals + TypeScript)
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm start          # serve the production build
```

The build downloads the Inter and Sora fonts from Google Fonts (`next/font`), so it needs internet access the first time.

### Merging into an existing Next.js project

1. Copy `src/` into your project (or merge `src/app`, `src/components`, `src/config`, `src/data`, `src/lib`).
2. Make sure `tsconfig.json` has `"paths": { "@/*": ["./src/*"] }`.
3. Add the dependencies from `package.json` you don't already have.
4. Use the included `postcss.config.mjs` (Tailwind v4 via `@tailwindcss/postcss`) and `src/app/globals.css`.

## Project structure

```
src/
  app/                       Routes (App Router)
    layout.tsx               Root layout: fonts, header/footer, Organization + WebSite JSON-LD
    page.tsx                 Homepage
    services/page.tsx        Services index
    services/[slug]/page.tsx 10 statically generated service pages
    pricing/ case-studies/ blog/ blog/[slug]/ about/ partners/ contact/
    privacy-policy/ terms-of-service/ affiliate-disclosure/ cookie-policy/ refund-policy/
    sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx globals.css
  components/
    layout/    Header (responsive, accessible menus), Footer, Logo
    sections/  Hero, ServiceGrid, ProcessSteps, CaseStudyCards, PricingCards, ContactCta
    ui/        Button, Container, Section, PageHero, Breadcrumbs, FaqList, Reveal, Prose,
               JsonLd, Placeholder badges/notices
    contact/   ContactForm (React Hook Form + Zod, opens a mailto: link)
    legal/     LegalPage
  config/site.ts   ← brand name, domain, email, phone, address, socials, placeholder flags
  data/            services, pricing, case studies, blog posts, FAQs, legal templates
  lib/             seo (metadata builder), schema (JSON-LD), contact (validation + mailto)
```

## How things work

- **Centralised config:** every brand and contact detail comes from `src/config/site.ts`.
- **Placeholder flags:** `siteConfig.placeholders.*` controls the amber "Placeholder" badges and notices shown on screen. Set each flag to `false` as content is approved, and set `showPlaceholderBadges: false` before launch. Placeholder phone, email and address values are automatically left out of structured data.
- **Contact form:** validates name, email, phone (optional), website (optional), service, subject and message with Zod. On submit, it builds an encoded `mailto:` URL (`encodeURIComponent`, CRLF line breaks) and opens the visitor's email app. The UI explains that the visitor must press **Send** themselves and offers fallbacks: reopen the email, copy the message, or email the address directly. Links such as `/contact?service=local-seo` preselect the service.
- **SEO:** unique title, description and canonical URL on every page (`buildMetadata`), Open Graph and Twitter tags, a generated OG image, `sitemap.xml` and `robots.txt`, breadcrumbs with `BreadcrumbList`, `Service` + `FAQPage` on service pages, `BlogPosting` on articles, and `FAQPage` on the homepage. Each page has a single `h1` and labelled landmark sections.
- **Accessibility:** skip link, visible focus rings, `aria-expanded` menus that close on Escape or outside click, native `<details>` FAQs, labelled form fields with linked error messages, and every animation respects `prefers-reduced-motion`.
- **Adding content:** add a blog post or service to `src/data/*.ts`. Its page, navigation entries and sitemap entry are generated automatically.

## Out of scope (by design)

No backend, database, authentication, payments, recurring billing, affiliate tracking, commission management, SEO audit engine, customer dashboards or CRM. The contact form sends nothing from the server.

## Confirmed client details

| Item | Value | Where |
|---|---|---|
| Brand name | SEO Partner Hub | `siteConfig.name` |
| Domain / canonical URL | https://seopartnerhub.com | `siteConfig.url`, `siteConfig.domain` |
| Contact & form recipient email | support@seopartnerhub.com | `siteConfig.contact.email` |

These drive every page title, meta description, canonical URL, Open Graph tag, the sitemap, robots.txt, structured data, the legal pages and the contact form's `mailto:` link.

## Client inputs required

| Item | Where | Notes |
|---|---|---|
| Registered legal entity name | `siteConfig.legalName` | Shown in legal pages as `[Registered Company Name Ltd.]` |
| Phone number | `siteConfig.contact.phone` + `phoneHref` | Not provided. Shown as `[Phone number]` with no call link until set |
| Business address & hours | `siteConfig.contact` | Not provided. Kept out of structured data until confirmed |
| Social profile URLs | `siteConfig.social` | Empty values are hidden |
| Final logo | `src/components/layout/Logo.tsx`, `src/app/icon.svg` | Current text-based "SEO PartnerHub" logo is **temporary** |
| Prices | `src/data/pricing.ts` | Shown as `$[0,000]` |
| Case studies | `src/data/case-studies.ts` | Current entries are templates with no results. Publish only real, approved, verifiable work |
| Team members | `src/app/about/page.tsx` | Real names, roles, bios and photos, with consent |
| Partner programme terms | `src/app/partners/page.tsx`, `src/data/legal.ts` | Referral fees, eligibility, payment timing |
| Blog author & dates | `src/data/blog.ts` | Placeholder author and dates |
| Service area | `src/lib/schema.ts` (`areaServed`) | Omitted from schema until set |
| **Legal documents** (all five) | `src/data/legal.ts` | Domain and email are filled in. All remaining `[bracketed]` items need completing, and **a qualified lawyer must review every document** |
| Cookie policy accuracy | `src/data/legal.ts` | Update before adding analytics or other cookie-setting tools |

When an item is confirmed, set its flag in `siteConfig.placeholders` to `false`. Set `showPlaceholderBadges: false` only once everything is approved.

No testimonials, client logos or performance statistics are included. Do not add any unless they are real and approved.
