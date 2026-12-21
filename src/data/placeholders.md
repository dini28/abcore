# Placeholder content register

Everything below is invented or generic and must be replaced (or removed) before launch.
"Claim" means a factual statement about the company that a visitor could hold you to.
Paths are relative to the project root (`e:\ABCD\web`).

## 1. Contact details and identity

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| `https://abcore.example` | `src/lib/utils.ts` (`SITE.url` fallback) | Set `NEXT_PUBLIC_SITE_URL` instead; it drives sitemap, canonical URLs, Open Graph, JSON-LD |
| `+1 (415) 555-0190` (555 number) | `src/lib/utils.ts` (`SITE.phone`) | Contact page and JSON-LD |
| `120 Kearny Street, Suite 800, San Francisco, CA 94108` | `src/lib/utils.ts` (`SITE.address`) | Footer address and "Direction" map link |
| `Mon-Fri, 9:00 AM - 6:00 PM PT` | `src/lib/utils.ts` (`SITE.hours`) | Contact page |
| LinkedIn / Twitter / Instagram root URLs | `src/lib/utils.ts` (`SITE.social`) | Point at the real company profiles |
| "Studio North" credit and `#` link | `src/components/layout/Footer.tsx` (bottom bar) | Replace or remove |
| Company name "AB core", tagline, description | `src/lib/utils.ts` (`SITE`), `public/logo.svg`, `RingMark` in `src/components/layout/Navbar.tsx`, footer logo SVG in `Footer.tsx`, wordmark glyphs in `FooterWordmark.tsx` and `HeroWordmark.tsx` | Renaming the brand means redrawing the footer wordmark glyphs |
| "Technology company - Est. 2012" | `src/components/sections/Hero.tsx` | Claim (founding year) |

## 2. Team

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| 8 invented people: names, roles, bios | `src/data/team.ts` (`team`) | Claim: e.g. "Former VP Engineering; 18 years..." |
| LinkedIn links (all point at `linkedin.com`) | `src/data/team.ts` (`linkedin`) | Use each person's real profile or remove the field |
| Portrait placeholders (blueprint style, grayscale) | `public/team/*.svg` (8 files, filenames match `photo` in `team.ts`) | Replace with real photos, same filenames or update `team.ts`; images are shown in grayscale by `SkeletonImage` |

## 3. Testimonials

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| 4 invented quotes, people, roles, companies (e.g. "Rachel Kim, Brightwave Logistics") | `src/data/testimonials.ts` | Claims with numbers: "140 services", "bill dropped by a third", "SOC 2 ... six weeks ahead of plan", "resolves 62% of tickets". Replace only with approved quotes |

## 4. Statistics and company claims

| Placeholder | Where it lives |
| --- | --- |
| 14+ years, 200+ teams, 450+ projects, 99.99% uptime SLA | `src/components/sections/Stats.tsx` (`stats`) |
| "All systems operational · 99.99%" | `src/components/sections/UptimeBadge.tsx` (static text, not a live status) |
| Timeline: founded 2012 in San Francisco, Austin hub, "SOC 2 Type II certified" (2018), AI practice, "200+ technology projects", "98% client retention across 14 countries", "cut time-to-launch by a third" | `src/data/team.ts` (`milestones`) |
| Principles / values copy | `src/data/team.ts` (`values`) |
| "Typically 30-40% lower cloud spend", "99.99% availability targets backed by an SLA", "First usable release in 8-12 weeks", "Audit-ready in weeks", SOC 2 / ISO 27001 / HIPAA readiness | `src/data/solutions.ts` |
| "SOC 2 Type II certified", "begin within two weeks of signing", pricing answer | `src/data/faqs.ts` |
| "24/7 monitoring and managed detection" | `src/data/solutions.ts` (security practice) |
| Industries list | `src/data/solutions.ts` (`industries`) |

## 5. Logos and trust marks

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| Trust marks: Northbeam, Kestrel, Foundry OS, Palewind, Lattice | `src/lib/utils.ts` (`TRUST_MARKS`), shown in the hero row | Invented names; replace with real client logos (permission needed) or remove the row |
| Partner / technology names (Amazon Web Services, Microsoft Azure, Google Cloud, …) | `src/data/site.ts` (`partners`) | Full names in the stack grid; confirm partner status before implying endorsement |
| Tech stack list | `src/data/solutions.ts` (`techStack`) | |

## 6. Imagery

| Placeholder | Where it lives |
| --- | --- |
| `public/meridian/hero.jpg` (shown in grayscale in the scroll-expand section) | `src/components/sections/MediaExpand.tsx` |

## 7. Process page

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| Deliverables and "typical timeframe" per step (1-2, 2-3, 6-12, 2-4 weeks) | `src/data/site.ts` (`howToSteps`) | Generic estimates; confirm against how you actually work |

## 8. Case studies

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| 6 cells: `[CLIENT NAME]`, `[PROJECT TITLE]`, description and `[OUTCOME - ...]` tokens, Web/App type, practice tag | `src/data/case-studies.ts` | No real clients or numbers. Add them only with client approval |
| Grayscale "Image placeholder" in each cell and on each detail page | `src/components/sections/CaseImagePlaceholder.tsx` | Swap for a real `<Image>` (grayscale) when photography exists |
| "View" links open `/case-studies/cs-01` ... `cs-06`, placeholder detail pages (`[CHALLENGE, APPROACH, AND RESULT ...]`) | `src/app/case-studies/[id]/page.tsx` | Marked `noindex` and kept out of `sitemap.ts` until real; remove `robots: { index: false }` and add them to the sitemap when published |

## 9. Legal pages

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| Privacy Policy, Terms & Conditions, Cookie Policy | `src/data/legal.ts`, rendered by `src/components/sections/LegalPage.tsx` | Copy matches the current forms, email providers, and consent cookie. Have counsel review governing law, retention, and jurisdiction before launch |
| Cookie consent | `src/components/layout/CookieConsent.tsx`, `src/lib/cookie-consent.ts` | Banner stores `abcore_cookie_consent`. No analytics cookies are set today; if they are added later, load them only when the stored value is `all` |

## 10. Forms and services

| Placeholder | Where it lives | Notes |
| --- | --- | --- |
| SMTP and newsletter keys | `.env.local` (copy `.env.example`) | `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `RESEND_API_KEY`, `RESEND_AUDIENCE_ID` |
| Newsletter blurb "Monthly, no noise" | `src/components/layout/Footer.tsx` | Make sure you actually send monthly |

## Search tips

Quick ways to find leftovers: search the project for `example`, `555`, `[`, `Studio North`, `linkedin.com`, `SOC 2`, `%`, and `PLACEHOLDER`.
