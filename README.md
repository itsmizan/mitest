# miTest — baseline for miAuto

miTest is a small, deliberately average web app built as a **baseline** for AI design, security and workflow tools to improve later. It is a fictional product called **miAuto**: ready-made automations for small businesses (WhatsApp auto-replies, invoice reminders, order tracking updates, report digests and more).

> **Everything is fictional.** Every name, business, testimonial, price, API key and account is made up. No real secrets are stored in this repo or on the live site. Data entered in the browser stays in that browser's `localStorage`.

- Baseline tag: `baseline` (on `main`)
- Live URLs:
  - Latest trial: `https://mitest.hamizan.my.id` (Pages project `mitest`, branch `main`) · fallback `https://mitest-5yj.pages.dev`
  - Baseline: `https://baseline.mitest.hamizan.my.id` (Pages project `mitest-baseline`, branch `baseline`) · fallback `https://mitest-baseline.pages.dev`
- Both custom domains are active with HTTPS; DNS records live at ArenHost. Cloudflare Pages setup details are in `DEPLOY.md`.

## Stack

- **Astro 7** (static output) with plain HTML/CSS/JS — no UI framework
- **Mock backend** in the browser (`localStorage`) for auth, sessions, requests, runs, settings, API keys and uploads
- **Static JSON API** generated at build time: `/api/templates.json`, `/api/runs.json`, `/api/requests.json`
- **Cloudflare Pages Functions** in `functions/api/` for `POST /api/webhook` and `POST /api/contact` (with local fallbacks in the mock layer)
- No database server, no paid services, no environment variables

## Run it locally

Requires Node `>=22.23.4` (repo ships `.nvmrc` with Node 24).

```bash
npm install
npm run dev        # http://localhost:4321
```

Production build and local preview:

```bash
npm run build      # outputs static site to dist/
npm run preview    # serves dist/ at http://localhost:4321
```

Demo account: **demo@miauto.test** / **demo1234** (or sign up with any fake details).

## What exists

### Pages

| Route | File | What it is |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Landing: nav, hero, popular templates, how it works (3 steps), feature cards, testimonials, pricing cards + comparison table, FAQ accordion, CTA, footer |
| `/templates` | `src/pages/templates/index.astro` | Template library: 12 automations with search, category filter, sort, empty state, loading state |
| `/templates/[slug]` | `src/pages/templates/[slug].astro` | Template detail: description, steps, requirements, price box, "Request this automation", related templates |
| `/request` | `src/pages/request.astro` | Request flow: validated form (name, business, email, phone, what to automate, preferred start date), success panel |
| `/signup`, `/login` | `src/pages/signup.astro`, `src/pages/login.astro` | Auth with client-side validation and session handling (logout in nav) |
| `/dashboard` | `src/pages/dashboard/index.astro` | Logged-in dashboard: stat cards, 14-day usage bar chart, paginated runs table, my requests, sample data upload, quick links |
| `/dashboard/api-keys` | `src/pages/dashboard/api-keys.astro` | Shows the (fake) API key with copy/regenerate and an endpoint reference |
| `/dashboard/settings` | `src/pages/dashboard/settings.astro` | Business profile, timezone, default automation, notifications, clear demo data |
| `/blog` | `src/pages/blog/index.astro` | Article list from markdown content collection |
| `/blog/[slug]` | `src/pages/blog/[slug].astro` | Markdown articles rendered by Astro (`src/content/blog/*.md`, schema in `src/content.config.ts`) |
| `/contact` | `src/pages/contact.astro` | Contact form posting to `/api/contact` (with mock fallback) + info panel |
| `/agent-loop` | `src/pages/agent-loop.astro` | Placeholder for the finale trial |
| `/404` | `src/pages/404.astro` | Not-found page |
| `/500` | `src/pages/500.astro` | Error page |
| `/api/templates.json`, `/api/runs.json`, `/api/requests.json` | `src/pages/api/*.json.ts` | Static JSON API endpoints |
| `/api/webhook`, `/api/contact` | `functions/api/webhook.js`, `functions/api/contact.js` | Cloudflare Pages Functions (webhook triggers a fake run; contact stores a message in memory) |

### Cross-cutting

- Responsive phone and desktop layouts
- Dark mode toggle (saved in `localStorage` as `miauto-theme`, respects system preference on first visit)
- Reveal-on-scroll, hover lifts, accordion transitions, page fade-in, chart bar animation, reduced-motion support
- Basic accessibility: labels on most fields, focus-visible outlines, skip link, alt text on most graphics
- Basic SEO: title, meta description, canonical, Open Graph + Twitter tags, favicon, OG image (`public/og-image.svg`)
- Empty states and loading states throughout
- Small commits on `main`, tagged `baseline`

## Deliberate weaknesses

This baseline is **not** meant to be polished. The planted weaknesses (generic AI design, purple gradient, hardcoded fake API key, unsanitised `innerHTML` sinks, no rate limiting, missing security headers, weak password hashing, a11y gaps, a slow remote hero image, etc.) are all listed with file references in **[WEAKNESSES.md](./WEAKNESSES.md)**.

## Project structure

```
mitest/
├─ agents/README.md          # placeholder for the finale multi-agent loop
├─ functions/api/            # Cloudflare Pages Functions (webhook, contact)
├─ public/
│  ├─ js/mock-api.js         # localStorage mock backend (fake data only)
│  ├─ js/app.js              # page behaviour, validation, dashboard rendering
│  ├─ favicon.svg, og-image.svg
├─ src/
│  ├─ components/            # Nav, Footer, TemplateCard
│  ├─ content/blog/          # markdown articles
│  ├─ content.config.ts      # blog collection schema
│  ├─ data/                  # templates, requests, runs fixtures
│  ├─ layouts/Base.astro     # head/SEO/theme/nav/footer shell
│  ├─ pages/                 # one file per route (see table above)
│  └─ styles/global.css      # all styling, light + dark tokens
├─ WEAKNESSES.md             # every planted weakness with locations
├─ DEPLOY.md                 # Cloudflare Pages + DNS steps for the owner
├─ PROOF.md                  # trial log: dates, preview links, screenshots
└─ README.md
```

## API

All endpoints return JSON. Static endpoints and the Functions return different sources of truth on purpose (see WEAKNESSES F1/F2).

```bash
curl https://mitest.hamizan.my.id/api/templates.json
curl https://mitest.hamizan.my.id/api/runs.json
curl https://mitest.hamizan.my.id/api/requests.json

curl -X POST https://mitest.hamizan.my.id/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"template":"whatsapp-auto-reply","source":"curl"}'

curl -X POST https://mitest.hamizan.my.id/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello from curl"}'
```

Locally with `npm run dev`, `/api/*.json` works but the Pages Functions (`/api/webhook`, `/api/contact`) are not served by Astro; the frontend falls back to the mock layer automatically.

## Repository workflow

- `main` always has the latest accepted version; the `baseline` tag (and mirrored `baseline` branch for Cloudflare preview) marks the starting point.
- Each later trial gets its own branch off `baseline` (or the previous winner): `trial-01-hallmark`, `trial-02-anti-slop`, and so on.
- After a trial: commit, tag with the trial name, push branch and tag, then record the Cloudflare preview URL, date and before/after screenshots in `PROOF.md`.
- **Do not build the multi-agent loop yet.** `agents/README.md` and `/agent-loop` are placeholders for the finale trial.

## Deployment

Cloudflare Pages (static build + Functions from `functions/`). The owner connects the repo and adds DNS records; the agent does not touch hosting or DNS settings. Exact steps and DNS records are in **[DEPLOY.md](./DEPLOY.md)**.
