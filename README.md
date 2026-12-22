<p align="center">
  <img src="public/logo-lockup.svg" width="120" height="132" alt="AB core" />
</p>

<h1 align="center">AB core</h1>

<p align="center">
  <strong>Cloud, AI, and software that ships</strong><br />
  Marketing site for a technology company: cloud platforms, production AI, cybersecurity, and custom software.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5-1a1a1a?style=flat-square" alt="Next.js 16.5" />
  <img src="https://img.shields.io/badge/React-19-1a1a1a?style=flat-square" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-1a1a1a?style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-1a1a1a?style=flat-square" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/pnpm-10-1a1a1a?style=flat-square" alt="pnpm 10" />
</p>

<p align="center">
  <a href="#preview">Preview</a> ·
  <a href="#pages">Pages</a> ·
  <a href="#stack">Stack</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="https://github.com/dini28/abcore">GitHub</a>
</p>

<p align="center">
  <img src="docs/readme/home.png" alt="AB core homepage hero: wordmark, stack figure, and primary calls to action" />
</p>

<p align="center">
  Technical spec-sheet UI · ink on paper · one accent for hover and active states
</p>

---

## Preview

The site is a framed sheet: hairline grid, square corners, and motion that respects `prefers-reduced-motion`. Home covers the hero, scroll-expand platform story, stats, four practices, process, industries, stack, testimonials, FAQ, and a contact CTA.

| Solutions | About |
| --- | --- |
| ![Solutions page](docs/readme/solutions.png) | ![About page](docs/readme/about.png) |

| Process | Contact |
| --- | --- |
| ![Process page](docs/readme/process.png) | ![Contact page](docs/readme/contact.png) |

<p align="center">
  <img src="docs/readme/case-studies.png" alt="Case studies page with All, Web, and App filters" />
</p>

> Most copy, stats, team members, testimonials, case studies, and legal text are placeholders. Replace them from [`src/data/placeholders.md`](src/data/placeholders.md) before launch.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Home: hero, media expand, stats, solutions, why us, process, industries, stack, testimonials, FAQ, CTA |
| `/about` | Story, stats, principles, timeline, team |
| `/solutions` | Four practices in detail, plus process, industries, tech stack, testimonials |
| `/process` | Discover, Design, Build, Launch & evolve, with deliverables and typical timeframes |
| `/case-studies` | Placeholder grid. Filter with `?type=web` or `?type=app` |
| `/case-studies/cs-01` … `cs-06` | Placeholder write-ups. `noindex`, kept out of the sitemap |
| `/contact` | Enquiry form over SMTP, plus email, phone, office, and hours |
| `/privacy` `/terms` `/cookies` | Legal pages and cookie consent (`abcore_cookie_consent`, 1 year) |

Primary nav: Solutions, Process, Case studies, About, Get in touch.

## Practices

| | Practice | Focus |
| --- | --- | --- |
| 01 | Cloud Platform Engineering | AWS, Azure, and GCP platforms that stay observable and in budget |
| 02 | AI & Machine Learning | Production RAG, forecasting, and MLOps with evaluation harnesses |
| 03 | Cybersecurity | Zero-trust, compliance readiness, and incident response |
| 04 | Custom Software | Web, mobile, and API products with a clean handover |

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5.1 App Router, Cache Components, Partial Prefetching |
| UI | React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide |
| Forms | React Hook Form, Zod |
| Mail | Nodemailer SMTP for enquiries, Resend for the newsletter |
| Type | Space Grotesk, IBM Plex Sans, Source Sans 3, IBM Plex Mono |

Design tokens live in [`src/app/globals.css`](src/app/globals.css): paper `#f5f4ee`, ink `#1a1a1a`, accent `#f04e23`.

## Run locally

Needs Node.js **20.9+** and **pnpm 10**.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Local forms succeed without SMTP or Resend; production returns 500 until those keys are set.

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Dev server (Turbopack) |
| `pnpm lint` | ESLint |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |

## Contact mail

Copy [`.env.example`](.env.example) to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for sitemap, Open Graph, JSON-LD |
| `SMTP_HOST` `SMTP_PORT` `SMTP_SECURE` | SMTP server. Defaults: `smtp.gmail.com`, `587`, STARTTLS |
| `SMTP_USER` `SMTP_PASS` | Mailbox and Google App Password |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | From line. Defaults to `AB core Website <SMTP_USER>` |
| `RESEND_API_KEY` `RESEND_AUDIENCE_ID` | Newsletter audience |

Gmail: turn on 2-Step Verification, create an [App Password](https://myaccount.google.com/apppasswords), then restart `pnpm dev`.

## Deploy

1. Import [`dini28/abcore`](https://github.com/dini28/abcore) in Vercel.
2. Set the environment variables above, including a real `NEXT_PUBLIC_SITE_URL`.
3. Deploy.

## Project map

<details>
<summary>Where the code lives</summary>

| What | Where |
| --- | --- |
| Company details, nav, links | `src/lib/utils.ts` |
| Page copy | `src/data/` |
| Enquiry mail | `src/lib/mail.ts`, `src/app/api/contact/route.ts` |
| Cookie consent | `src/lib/cookie-consent.ts`, `src/components/layout/CookieConsent.tsx` |
| UI primitives | `src/components/ui/Sheet.tsx`, `Section.tsx` |
| Logo | `public/logo-lockup.svg`, `public/logo-mark.svg`, white variants alongside |
| Team portraits | `public/team/*.svg` |
| HTML prototypes | `reference/` |

`PAGE_LINKS` and `LEGAL_LINKS` also drive [`src/app/sitemap.ts`](src/app/sitemap.ts).

</details>

<details>
<summary>Framework notes</summary>

This Next.js version has breaking changes. Read [`AGENTS.md`](AGENTS.md) and `node_modules/next/dist/docs/` before changing framework-level code.

[`next.config.ts`](next.config.ts) enables `cacheComponents` and `partialPrefetching`. Partial Prefetching requires Cache Components. Nodemailer is listed in `serverExternalPackages`.

</details>

---

<p align="center">
  <sub>Placeholder company site · replace claims in <code>src/data/placeholders.md</code> before launch</sub>
</p>
