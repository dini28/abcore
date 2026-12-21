# AB core — technology company site

Marketing site for **AB core**, a cloud, AI, cybersecurity, and custom software company.

**Stack:** Next.js 16.5.1 (App Router, Cache Components, Partial Prefetching) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Zod · React Hook Form.

Most copy, stats, team members, testimonials, case studies, and legal text are placeholders. See [`src/data/placeholders.md`](src/data/placeholders.md) for every item that needs replacing before launch.

> This project uses a Next.js version with breaking changes. Read [`AGENTS.md`](AGENTS.md), and check `node_modules/next/dist/docs/` before changing framework-level code.

## Requirements

- Node.js **20.9.0** or later (Next.js 16)
- **pnpm** 10 (the repo pins `pnpm@10.21.0` in `package.json`)

## Setup

```bash
pnpm install
cp .env.example .env.local   # fill in values; local forms still work without SMTP / Resend
pnpm dev                     # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Development server (Turbopack) |
| `pnpm lint` | ESLint (`eslint-config-next`) |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |

Run `pnpm lint` and `pnpm build` before deploying.

Framework flags in [`next.config.ts`](next.config.ts): `cacheComponents: true` and `partialPrefetching: true`. Partial Prefetching requires Cache Components. Tailwind CSS is wired through `@tailwindcss/turbopack`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, scroll-expand media, stats, solutions, why us, process, industries, stack, testimonials, FAQ, CTA |
| `/about` | Story, stats, principles, timeline, team |
| `/solutions` | Four practices in detail, plus process, industries, tech stack, testimonials |
| `/process` | Four delivery steps (`howToSteps`) with deliverables and typical timeframes |
| `/case-studies` | Placeholder project grid. Filter with `?type=web` or `?type=app`. Unknown `type` values fall back to all |
| `/case-studies/cs-01` … `cs-06` | Placeholder detail pages. Marked `noindex` and omitted from the sitemap |
| `/contact` | Enquiry form, plus email, phone, office, and hours from `SITE` |
| `/privacy`, `/terms`, `/cookies` | Placeholder legal pages (`[PLACEHOLDER - have counsel review]`) |
| `/sitemap.xml` | Built from `PAGE_LINKS` and `LEGAL_LINKS` in `src/lib/utils.ts` |
| `/robots.txt` | Allows `/`, disallows `/api/`, points at the sitemap |
| `POST /api/contact` | Validates the enquiry and sends it through Gmail SMTP |
| `POST /api/newsletter` | Adds a subscriber to a Resend audience. Hidden honeypot field `website`: a filled value is treated as success and dropped |

App chrome also includes a custom 404 (`src/app/not-found.tsx`), a route error UI (`src/app/error.tsx`), and a loading skeleton (`src/app/loading.tsx`).

Primary nav: Solutions, Process, Case studies, plus About and Get in touch. Company details, nav, and link lists live in `SITE`, `NAV_LINKS`, `PAGE_LINKS`, and `LEGAL_LINKS` (`src/lib/utils.ts`). The contact email currently in code is `hello@abcore.in`. The site URL falls back to `https://abcore.example` until `NEXT_PUBLIC_SITE_URL` is set.

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local`. `.env*` files are gitignored except `.env.example`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for sitemap, Open Graph, JSON-LD, and metadata |
| `SMTP_HOST` | SMTP server. Defaults to `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port. Defaults to `587` (STARTTLS) |
| `SMTP_SECURE` | `true` for implicit TLS (port 465). Defaults to `false` |
| `SMTP_USER` | Gmail / Google Workspace address that authenticates to SMTP |
| `SMTP_PASS` | Google App Password (not the normal account password) |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | Sender shown on the enquiry email. If unset, the API uses `AB core Website <SMTP_USER>` |
| `RESEND_API_KEY` | Resend API key (newsletter) |
| `RESEND_AUDIENCE_ID` | Resend audience/segment that receives newsletter signups |

When SMTP is not configured:

- **Development:** `POST /api/contact` logs the submission and returns `{ ok: true }`
- **Production:** the route returns **500** (`Email service is not configured.`)

When Resend is not configured, the newsletter route follows the same development / production split.

Gmail SMTP setup: turn on 2-Step Verification, create an [App Password](https://myaccount.google.com/apppasswords), then put the mailbox in `SMTP_USER` and `CONTACT_TO_EMAIL` and the app password in `SMTP_PASS`. Restart `pnpm dev` after editing `.env.local`.

Contact submissions are validated with `contactSchema` in `src/lib/validations.ts` (name, email, company, optional phone, service, message). Invalid JSON returns 400; failed validation returns 422.

## Deploy to Vercel

1. Push the repo to GitHub (remote: `https://github.com/dini28/abcore.git`).
2. In Vercel: **Add New → Project**, import the repo (framework auto-detected).
3. Set the environment variables above, including a real `NEXT_PUBLIC_SITE_URL`.
4. Deploy.

## Design system

Technical spec sheet: ink `#1a1a1a` on paper `#f5f4ee`, muted labels `#4f4e4d`, one accent `#f04e23` for hover and active links. Square corners, no shadows, 1px hairlines. The framed column is `max-w-[1600px]` with hairlines on both sides (`SiteChrome`).

- **Tokens, fonts, utilities:** `src/app/globals.css` (`@theme`, `label-mono`, `display-title`, `display-xl`, `text-outline`, `link-draw`, `ruler-x`).
- **Fonts** load through `next/font/google` in `src/app/layout.tsx`:
  - Space Grotesk — wordmark / logo
  - IBM Plex Sans — headings and display
  - Source Sans 3 — body
  - IBM Plex Mono — spec labels and UI chrome
- **Primitives:** `src/components/ui/Sheet.tsx` (`SpecGrid`, `Cell`, `Label`, `Crosshairs`, `PageHero`) and `Section.tsx`. `SpecGrid` draws hairlines with a 1px grid gap, so every direct child needs its own paper background (`Cell` does this).
- **Motion:** `Reveal`, `RevealGroup`, `RevealItem`; easing in `src/lib/animations.ts`. Route changes fade in `src/app/template.tsx`. `MotionConfig reducedMotion="user"` in `src/app/Providers.tsx` plus CSS `prefers-reduced-motion` queries honor the user setting.

## Where content lives

| What | Where |
| --- | --- |
| Company details, nav, page and legal links, trust marks | `src/lib/utils.ts` |
| Benefits, process steps (`howToSteps`), home stack names (`partners`) | `src/data/site.ts` |
| Solutions, industries, tech stack, partner badges (`partners`) | `src/data/solutions.ts` |
| Team, values, milestones | `src/data/team.ts` |
| Testimonials, FAQs, case studies, legal copy | `src/data/testimonials.ts`, `faqs.ts`, `case-studies.ts`, `legal.ts` |
| Form schemas | `src/lib/validations.ts` |
| Favicon / OG logo | `public/logo.svg` (also `src/app/favicon.ico`) |
| Team portraits | `public/team/*.svg` placeholders — replace with real photos (same filenames, or update `team.ts`) |
| Unused image currently in the repo | `public/meridian/hero.jpg` (the home scroll-expand section renders `ScaleField`) |
| HTML prototypes | `reference/index.html`, `reference/footer.html` — not part of the Next.js app |

`PAGE_LINKS` and `LEGAL_LINKS` also drive `src/app/sitemap.ts`.
