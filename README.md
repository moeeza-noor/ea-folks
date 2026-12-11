# EA-Folks — ea-folks.com

The corporate website for EA-Folks, an Enterprise Architecture consulting and advisory firm based in Islamabad.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · Zod · Nodemailer. Fonts are self-hosted through Fontsource (Inter, Inter Tight), so no third-party font requests are made.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in SMTP settings
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint                 # TypeScript type-check
```

## Structure

| Path | Purpose |
|---|---|
| `app/` | Routes: `/`, `/enterprise-architecture`, `/services`, `/industries`, `/approach`, `/about`, `/insights`, `/insights/[slug]`, `/contact`, `/privacy`, plus `api/contact`, `sitemap.xml`, `robots.txt`, `opengraph-image`, icons |
| `components/` | `navigation`, `hero`, `architecture` (domain map, explorer, fragmented→aligned), `services`, `industries`, `approach`, `about`, `insights`, `contact`, `footer`, `ui` |
| `data/` | **All site content**: domains, explorer model, services, industries, approach, company/founder, insights |
| `lib/` | Site config (contact details, navigation), metadata helper, JSON-LD, contact schema, mailer |
| `public/assets/` | Logo variants (from the supplied artwork) and the founder portrait (from the supplied brochure) |

You change content in `data/*.ts` and `lib/site.ts`. You don't need to touch any components to do it.

### Publishing an Insight
Add an object to `articles` in `data/insights.ts` with `status: "published"`. Published articles are indexed, added to the sitemap and given Article structured data. The three bundled articles have `status: "sample"`. They're labelled on the site, marked `noindex` and kept out of the sitemap. Delete or replace them before launch. The `Article` type is small, so you can later move this array to MDX files or a headless CMS without changing the pages.

## Contact form and email

`POST /api/contact` does the following:
- validates the submission on the server with the same Zod schema the browser uses
- runs spam checks: a honeypot field, a minimum fill time, a per-IP rate limit (5 per 10 minutes) and a cap on links in the message
- rejects posts that come from another origin
- sends the enquiry to `CONTACT_TO` over SMTP with TLS, with Reply-To set to the visitor's address

TLS is mandatory. Port 465 uses implicit TLS. Port 587 uses STARTTLS with `requireTLS`, so a connection can never fall back to plaintext. The minimum version is TLS 1.2.

**If SMTP isn't configured, the form never pretends a message was sent.** The API returns 503 and the form shows an honest "temporarily unavailable" message, keeping what the visitor typed.

**Privacy:** the site publishes no phone numbers or email addresses. The enquiry form is the only contact route, and the delivery address lives only in server-side environment variables (`CONTACT_TO`, falling back to `SMTP_USER`).

Environment variables (see `.env.example`):

| Variable | Example |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://ea-folks.com` |
| `SMTP_HOST` | Your mail provider's SMTP host, e.g. `smtp.gmail.com` (Google Workspace), `smtp.office365.com` (Microsoft 365), `smtppro.zoho.com` (Zoho) |
| `SMTP_PORT` / `SMTP_SECURE` | `465` / `true` (or `587` / `false`) |
| `SMTP_USER` / `SMTP_PASS` | `<mailbox>@ea-folks.com` / an **app password** (not the normal login password) |
| `CONTACT_TO` | `<mailbox>@ea-folks.com` |
| `CONTACT_FROM` | `"EA-Folks Website <<mailbox>@ea-folks.com>"` |

The sender should be the authenticated mailbox, so SPF, DKIM and DMARC pass. Make sure those DNS records exist for `ea-folks.com` at your mail provider.

The rate limiter is held in memory, per instance. If you run several instances, swap it for a shared store such as Redis or Upstash.

## Deployment

### Option A: Vercel (recommended)
1. Push this folder to a Git repository and import it in Vercel. Vercel detects the framework automatically.
2. Add the environment variables above under *Settings → Environment Variables*.
3. Under *Settings → Domains*, add `ea-folks.com` and `www.ea-folks.com`. At your DNS provider, create the `A`/`CNAME` records Vercel shows you. HTTPS certificates are issued automatically.
4. Make `www` redirect to the apex domain (or the other way round) in the Vercel domain settings.

### Option B: any Node host or container
`next.config.ts` sets `output: "standalone"`:
```bash
npm ci && npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
PORT=3000 node .next/standalone/server.js
```
Put it behind a TLS-terminating reverse proxy (Nginx or Caddy) for `ea-folks.com`, and pass the environment variables to the process.

Security headers (HSTS, frame-ancestors, nosniff, Referrer-Policy, Permissions-Policy) are set in `next.config.ts`.

## Items to confirm before launch (REVIEW)

Content is taken only from the material supplied (the brief, the EA-Folks brochure and the founder's LinkedIn profile export). Please confirm:

1. **LinkedIn URL.** The brief says `/in/assad-saeed-77a0122`. The LinkedIn export says `/in/assad-saeed-77a40122`. The site uses the export's version (`lib/site.ts`).
2. **Founder figures**, taken from the brochure and profile: 25+ years, 100+ engagements in prior roles, 14 years at Oracle. The "$60M+ revenue impact" figure was deliberately **left out** because it can't be substantiated on the site. Add it back in `data/company.ts` if you want it.
3. **Credentials**, taken from the profile: TOGAF® Certification Program, OEAF, OCI 2025 AI Foundations Associate, MBA from Hamdard University.
4. **Career timeline** (`data/company.ts`), taken from the profile. Bank Alfalah is included because both the brochure and the profile name it.
5. **Founder portrait.** It was extracted from the brochure at 160×160 px. Supply a higher-resolution photo and replace `public/assets/assad-saeed.jpg`.
6. **Sample insights.** Replace them with real articles or remove them.
7. **Privacy notice** (`app/privacy/page.tsx`). Have it reviewed.
8. **Hero slogans and scrolling statements** (`data/messaging.ts`). Original copy written for the site; confirm the wording.
9. **Public location.** The footer and metadata say "Islamabad, Pakistan" (city level only, no street address). Remove it from `lib/site.ts` usages if you prefer not to show it.
10. **Founder LinkedIn link** is shown on the founder profile (approved). It is not used as a company contact route.
