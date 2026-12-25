# PROOF — miTest trial log

Every trial gets a row here after it ships: trial name, date, Cloudflare Pages preview link, and before/after screenshots.

- **Production / latest trial:** https://mitest.hamizan.my.id — pending Cloudflare Pages connection (see `DEPLOY.md`)
- **Baseline (tag `baseline`):** https://baseline.mitest.hamizan.my.id — pending Cloudflare Pages connection (see `DEPLOY.md`)
- **Baseline source:** `main` at tag `baseline` (mirrored `baseline` branch for branch builds)

## Baseline

| Item | Value |
| --- | --- |
| Name | `baseline` |
| Date | 2026-12-19 |
| Commit | see `git rev-parse baseline` |
| Preview link | pending Cloudflare Pages connection |
| Before screenshot | `screenshots/baseline-home.png` (also `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png` — captured locally on 2026-12-19) |
| After screenshot | n/a — this is the baseline |

## Trials

| # | Trial | Date | Branch / tag | Preview link | Before | After | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 09 | Refero Styles | 2026-12-25 | `trial-09-refero` / tag `trial-09-refero` | https://trial-09-refero.mitest-5yj.pages.dev | `screenshots/trial-09/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-09/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. Phase I, design floor. Applied Refero Styles — Wise design system (`DESIGN.md`) to the landing, catalog/detail, forms, blog, dashboard and shared chrome. Build passed; 2 rounds. Winner: pending. |

### Trial 09 details

- Starter: `baseline` (tag/branch at `23dcd45`)
- Family: design floor
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: Refero Styles (web, fetched 2026-12-25) — Wise style, id `367c0c6e-73a7-441c-a8ff-91d139ac60dc` (https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc); reference copied verbatim into `DESIGN.md`
- Scope: Trial 09 applies Refero Styles — Wise design system (DESIGN.md) to the miTest landing, template catalog/detail, auth/request/contact, blog, dashboard and shared chrome/tokens; no other changes.
- Build: pass (`npm run build`, 28 pages)
- Rounds: 2 (initial apply; one fix-and-recheck round for mobile nav/dashboard overflow, screenshot reveal visibility and mobile header fit)
- Preview link: https://trial-09-refero.mitest-5yj.pages.dev

#### What changed

- Added `DESIGN.md` (source header plus the verbatim Wise reference) and self-hosted Inter variable (`public/fonts/inter-latin-var.woff2`, weights 400–900, SIL OFL licence in `public/fonts/Inter-LICENSE.txt`). Wise Sans 900 is replaced by the reference's own substitute, Inter Black (900) with tight display/heading tracking.
- Rewrote `src/styles/global.css` around the Wise tokens (light and dark): Forest Ink `#163300`, Lime Voltage `#9fe870`, Spruce `#054d28`, Linen Mist `#e2f6d5`, Signal Blue `#0b4c72`, Alarm Red `#cb272f`, Charcoal `#454745`, Obsidian `#0e0f0c`, Pebble `#868685`, Slate `#6a6c6a`, Fog `#e8ebe6`, Paper `#ffffff`. Pill buttons and tags, 10px cards/inputs, 28px large/dark cards, 1200px container, flat hairline borders, no gradients or drop shadows.
- Landing: centered Inter Black hero with wide image card, paper → Linen Mist → paper → Forest Ink testimonial band → paper pricing (featured Growth card as a 28px Forest Ink card) → Fog FAQ → 28px Forest Ink closing CTA panel; footer in Forest Ink.
- Catalog/detail, auth, request, contact, blog, error and agent-loop pages, dashboard (stats, chart, runs table, status pills, upload, API keys, settings) and shared chrome restyled with the same tokens; legacy inline purple/gradient styles removed, favicon and OG image recoloured. All existing IDs, JS hooks, copy and behaviour were kept.
- Dark mode kept working via the existing `miauto-theme` toggle, mapped to Wise-consistent surfaces (Obsidian canvas, Forest Ink / Spruce cards, Lime accents).

#### Interpretation notes

- The reference's Agent Prompt Guide says there is no distinct primary action colour, while Components and Do's specify Lime as the primary CTA fill and active state. Lime `#9fe870` is used as the primary fill/active pill with Forest Ink text, and never as text on light backgrounds.
- Pebble `#868685` on white is ~3.6:1 for body copy, so Slate `#6a6c6a` (5.3:1 on Paper) is used for muted copy on Paper, Charcoal `#454745` (7.8:1 on Fog, 8.2:1 on Linen Mist) on tinted bands, and Pebble for placeholders, input borders and hairlines.
- Reveal elements remain visible without scroll observers; the existing `.visible` class adds the entrance animation, so full-page captures and no-JS rendering never hide content.

#### Verification

- Local preview and deployed preview: `/`, `/templates`, `/login`, `/dashboard`, `/api/templates.json` return 200 (live preview redirects extensionless routes to trailing slash then 200); no console or page errors during Playwright captures.
- Playwright smoke checks at 1366×900 and 390×844 across landing, catalog, detail, login, signup, request, contact, blog, blog post, agent-loop, 404, 500, dashboard, API keys, settings: no console/page errors and zero horizontal overflow. Dark theme checked on home, templates, login and dashboard.
- Interactive checks: FAQ accordion toggles, template search/category/empty state/reset, login → dashboard with demo account, theme toggle toggles `data-theme`, mobile menu opens/closes, dashboard renders stats, chart bars and run rows.
- Before screenshots captured from https://baseline.mitest.hamizan.my.id; after screenshots captured from the deployed trial preview with `capture.mjs` (1366×900, light, full page). All three before/after pairs differ.
- Outside tool guidance: none beyond the runbook capture harness (`playwright-core` + system Chrome); no other design skill or tool was used. No copy rewrite, dependency upgrade, DNS/hosting change or planted weakness fix.
- Winner: pending (picked by the user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `trial-09/home-before.png`, `trial-09/templates-before.png`, `trial-09/dashboard-before.png`
- `trial-09/home-after.png`, `trial-09/templates-after.png`, `trial-09/dashboard-after.png`

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
