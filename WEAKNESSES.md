# Deliberate weaknesses in the miTest baseline

Every weakness here is planted on purpose so later trials (Hallmark, anti-slop, accessibility, security, agent loop, etc.) have something concrete to find and fix. All data, keys and accounts are **fake**.

> Rule of thumb: if a "before vs after" check needs a baseline behaviour, it is listed below.

## 1. Design, copy and consistency

| ID | Weakness | Where | What to look for |
| --- | --- | --- | --- |
| D1 | Generic AI-looking visuals: default Arial/Helvetica stack, purple/indigo gradient hero, identical white rounded cards on every section | `src/styles/global.css` (`body`, `--grad`, `.card`, `.grid-3`), `src/pages/index.astro` | Same 3-card grid repeated for popular templates, features and testimonials; purple gradient CTA card repeats the hero |
| D2 | Generic AI-sounding copy | `src/pages/index.astro` | "AI-powered automation for small businesses", "Automate the busywork. Grow your business on autopilot.", "Everything you need to automate with confidence", "Trusted by 2,000+ business owners (in this fictional universe)" |
| D3 | Inconsistent spacing and sizing | `src/styles/global.css` (`.section` 64px, `.section-tight` 36px, `.section-loose` 92px, `.hero` 72/80px), inline styles across `src/pages/**` | Landing sections alternate 36/64/92px padding; `.card` radius is 16px while `.template-card` is 14px; CTA card uses a different inner padding |
| D4 | Mixed icon styles | `src/pages/index.astro`, `src/pages/templates/index.astro`, `src/components/TemplateCard.astro`, `src/layouts/Base.astro` | Emoji icons (💬 📊 ⚡ 🧩 🛡️), CSS text stars (★★★★★), unicode ticks (✓), text arrows (→ ←), emoji theme toggle (🌙/☀️) and an SVG favicon/OG image |
| D5 | Unclear or awkward copy | `src/pages/dashboard/index.astro`, `src/pages/404.astro`, `src/pages/templates/index.astro`, `src/pages/index.astro` | "Trusted by 2,000+ business owners (in this fictional universe)", "All prices are one-time setup fees (fictional)", 404 joke copy, `$` prices used alongside Malaysian phone numbers and GMT+8 hours |
| D6 | Placeholder-looking "AI"/"autopilot" hero image from a third-party stock URL | `src/pages/index.astro` hero `<img>` | External Unsplash URL, unrelated analytics screenshot |

## 2. Security

| ID | Weakness | Where | How to verify |
| --- | --- | --- | --- |
| S1 | Hardcoded fake API key in client-side JavaScript and shown in full on the API keys page | `public/js/mock-api.js` (`HARDCODED_API_KEY`, format `miauto_live_sk_test_...`), `src/pages/dashboard/api-keys.astro` | View source of `/js/mock-api.js`; log in as demo and open `/dashboard/api-keys` |
| S2 | Unsanitised user/query input written with `innerHTML` (stored and reflected XSS sinks) | `public/js/app.js` — `initTemplateDetail` (`?ref=` → `#ref-banner`), `initRequestPage` (`payload.name` → `#request-success-name`), `initContactPage` (`payload.name` → `#contact-success-name`), `initDashboard` (`renderRequests` and `renderRunsPage` build table/list HTML from stored values) | Open `/templates/whatsapp-auto-reply?ref=<img src=x onerror=alert(1)>`; submit a request or contact form with `<img src=x onerror=alert(1)>` as the name; send a webhook with an HTML `template` value then reload the dashboard |
| S3 | No rate limiting anywhere | `public/js/mock-api.js` (`MiAuto.login`, `sendContact`, `triggerWebhook`, `createRequest` add artificial 250–550ms delay and nothing else), `functions/api/contact.js`, `functions/api/webhook.js` | Submit repeatedly; no 429s, no lockouts, no captcha |
| S4 | Missing security headers | No `public/_headers` or equivalent; `src/layouts/Base.astro` sets no CSP; Functions send `Access-Control-Allow-Origin: *` | `curl -I` the deployed site — no CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy or Permissions-Policy |
| S5 | Weak password handling | `public/js/mock-api.js` (`weakHash` is reversible base64; passwords stored in `localStorage` under `miauto_users`; only rule is 6+ characters); demo credentials printed on `/login` | Sign up, then inspect `localStorage.miauto_users`; password is `btoa(encodeURIComponent(password))` |
| S6 | Weak session handling | `public/js/mock-api.js` (`setSession`, `currentUser`); session is plain JSON in `miauto_session` with no expiry, signature, `HttpOnly` or `Secure`; logout only deletes the local key; dashboard pages hide content client-side only | Set `localStorage.miauto_session` manually and refresh `/dashboard` |
| S7 | Unauthenticated API endpoints leak data | `functions/api/contact.js` `onRequestGet` lists every message stored in the isolate; `functions/api/webhook.js` `onRequestGet` lists recent runs; `src/pages/api/requests.json.ts` and `runs.json.ts` publish sample records statically | `GET /api/contact`, `GET /api/webhook`, `GET /api/requests.json`, `GET /api/runs.json` with no auth |
| S8 | Serverless functions do no input validation and echo data back | `functions/api/contact.js`, `functions/api/webhook.js` | POST any JSON: no required fields, no length limits, message is echoed back, webhook `template` value is stored/returned unvalidated |
| S9 | CORS wide open on Functions | `functions/api/contact.js`, `functions/api/webhook.js` (`Access-Control-Allow-Origin: *`, OPTIONS handlers) | Preflight from any origin succeeds |
| S10 | Client-side-only form validation (`novalidate`) | `src/pages/request.astro`, `signup.astro`, `login.astro`, `contact.astro` + `public/js/app.js`; forms post to mock layer/functions that trust the payload | Submit invalid data directly to `/api/contact` or `/api/webhook` |
| S11 | Upload field is cosmetic and unvalidated | `src/pages/dashboard/index.astro` `#sample-file`, `public/js/app.js` `initDashboard`, `public/js/mock-api.js` (`addFile`) | Any file type/size is accepted; only name and size are stored in `localStorage`; nothing is uploaded or scanned |

## 3. Accessibility

| ID | Weakness | Where | How to verify |
| --- | --- | --- | --- |
| A1 | FAQ accordion is not keyboard accessible | `src/pages/index.astro` (`.faq-q` is a `<div>` with click handler), `public/js/app.js` `initFaq` | Tab through the FAQ: questions cannot be focused or toggled with Enter/Space; no `aria-expanded` / `aria-controls` |
| A2 | Unlabelled input | `src/pages/contact.astro` `#contact-phone` (placeholder only, no `<label>` or `aria-label`) | Screen reader / accessibility audit flags an unnamed form field |
| A3 | Hero image has empty `alt=""` despite conveying content | `src/pages/index.astro` hero `<img>` | Image is the main product visual but is hidden from assistive tech |
| A4 | Low-contrast footer text | `src/styles/global.css` `--footer-muted: #6f6f85` on `.site-footer` background `#151321`; footer disclaimer and bottom bar use it at 12–13px | Contrast ratio is roughly 3.4:1, below WCAG AA for normal text |
| A5 | Carousel-free but `role="img"` chart has only a generic label, bars rely on hover `title` | `src/pages/dashboard/index.astro` `#chart-bars` | Daily counts are not available to keyboard or screen-reader users except the overall label |

## 4. Performance and loading

| ID | Weakness | Where | How to verify |
| --- | --- | --- | --- |
| P1 | Slow-loading hero image | `src/pages/index.astro` hero `<img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?...&w=2400&q=90">` | Loads a large remote ~2400px JPEG eagerly with no `srcset`, no `sizes`, no `width`/`height` (causes layout shift and a slow LCP), and requires a third-party connection |
| P2 | No image optimisation or responsive variants | same as P1 | Mobile downloads the full-size image |
| P3 | Artificial loading skeletons / delays everywhere | `public/js/mock-api.js` `latency()` (250–550ms per call), `public/js/app.js` templates page 420ms fake loading, dashboard spinners | Template grid and dashboard always wait before showing data |

## 5. Product / functional sloppiness (minor, on purpose)

| ID | Weakness | Where |
| --- | --- | --- |
| F1 | `/api/runs.json` and `/api/requests.json` return static fixtures while the dashboard reads `localStorage` — the "API" and the UI are not the same source of truth | `src/pages/api/*.json.ts` vs `public/js/mock-api.js` |
| F2 | Webhook runs created by the Pages Function live in isolate memory and disappear; the dashboard only keeps them after the browser adds the response locally | `functions/api/webhook.js`, `public/js/mock-api.js` `triggerWebhook` |
| F3 | Demo data reset in Settings wipes all accounts including the one you just created | `public/js/mock-api.js` `clearLocalData`, `src/pages/dashboard/settings.astro` |
| F4 | No password reset, no email verification, no real billing | auth pages, pricing CTAs |
| F5 | `agent-loop` page and `agents/` folder are intentional placeholders | `src/pages/agent-loop.astro`, `agents/README.md` |

## Not weaknesses (fixed basics kept working)

- Responsive layout for phone and desktop (nav collapses, grids stack).
- Dark mode toggle with persistence (`miauto-theme`).
- Labels on most form fields, focus-visible styles, skip link, reduced-motion media query.
- Basic SEO tags (title, description, canonical, Open Graph, Twitter card), favicon and OG image.
- Empty states and loading states on templates, dashboard runs, requests and uploads.
- 404 and 500 pages.
- Static JSON API endpoints and two Cloudflare Pages Functions.
- All data is fictional. No real secrets are stored anywhere in this repo.
