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
| 01 | _not started_ | — | `trial-01-*` | — | — | — | — |
| 06 | UI UX Pro Max | 2026-12-25 | `trial-06-ui-ux-pro-max` | https://trial-06-ui-ux-pro-max.mitest-5yj.pages.dev | `screenshots/trial-06/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-06/home-after.png`, `templates-after.png`, `dashboard-after.png` | Design by database lookup — details below |

## Trial 06 — UI UX Pro Max

| Item | Value |
| --- | --- |
| Trial | `ui-ux-pro-max` (step 6, Phase I — Foundation), miLog status `active` |
| Date | 2026-12-25 (started 2026-12-24 18:27 WIB, finished 2026-12-25) |
| Branch / tag | `trial-06-ui-ux-pro-max` |
| Starter | `baseline` (tag/branch at `23dcd45`) |
| Agent / model | OpenCode — DeepSeek V4.1 Flash 1214 Free |
| Preview link | https://trial-06-ui-ux-pro-max.mitest-5yj.pages.dev |
| Repo proof | https://github.com/itsmizan/mitest/tree/trial-06-ui-ux-pro-max |
| Before screenshots | `screenshots/trial-06/home-before.png`, `screenshots/trial-06/templates-before.png`, `screenshots/trial-06/dashboard-before.png` (baseline preview, 1366×900 light, full page) |
| After screenshots | `screenshots/trial-06/home-after.png`, `screenshots/trial-06/templates-after.png`, `screenshots/trial-06/dashboard-after.png` (trial preview, 1366×900 light, full page) |
| Scope | Trial 06 applies UI UX Pro Max to the miTest site (landing, template catalog/detail, dashboard, shared chrome/tokens); no other changes. |

### What the tool did

1. Installed the skill only for this trial: `npm install -g ui-ux-pro-max-cli` (v2.15.0), then `uipro init --ai opencode`, which put the tool's local skills and data under `.opencode/skills/` (175 files: `ui-ux-pro-max`, `design-system`, `design`, `ui-styling`, `brand`, `banner-design`, `slides`).
2. Queried its bundled search script and persisted the result before writing any CSS:
   `python3 .opencode/skills/ui-ux-pro-max/scripts/search.py "small business workflow automation service" --design-system --persist -p "miAuto" --variance 3 --motion 3 --density 5 --output-dir "." -f markdown`
   Output saved to `design-system/miauto/MASTER.md`: style **Minimalism & Swiss Style**, pattern **Funnel (3-Step Conversion)**, typography Inter, dials Variance 3 (Centered/Minimal), Motion 3 (Subtle), Density 5 (Standard), emerald/orange/neutral palette.
3. Ran domain queries for products, landing pages, UX rules and icons. Useful hits: UX rules for focusable controls, `aria-live`/`role=alert` errors, keyboard focus, reduced motion; landing pattern for trust/authority. Missed: `--domain product` / `--domain icons` and wording like "automation" / "small business automation" returned weak or zero matches, so no unverified query output was persisted. `--domain color` returned a dark RPA palette that was not used.
4. Contrast-checked the palette before coding: white on `#059669` is only 3.77:1, so `#059669` is kept for borders/ring/non-text; body links use `#047857` (5.48:1), primary CTA is orange `#EA580C` with black text (5.9:1), deep panels and footer use `#064E3B`/`#052E22` with mint text, and dark mode has its own checked tokens.

### What changed

- `src/styles/global.css` rewritten around tokens (light + dark): Swiss grid, flat bordered cards, emerald/orange palette, Inter (self-hosted `public/fonts/inter-latin-var.woff2`), spacing/shadow scales, focus rings, status colors.
- Landing page: local hero image (`public/images/hero-dashboard.jpg`, 1200×900) with grid lines and a floating stat card; emoji/glyph icons replaced with inline SVG icons (`src/components/Icon.astro`, `src/components/TemplateIcon.astro`); pricing table and deep-emerald featured plan; accessible FAQ buttons (`aria-expanded`, `aria-controls`).
- Template library/detail, blog, contact, request, auth, 404/500, agent-loop and dashboard pages (stats, chart, runs table, requests, upload zone, API keys, settings) restyled with the same tokens; no markup IDs or JS hooks renamed.
- Shared chrome: `Base.astro` (font preload, `.js` class, theme-color), `Nav.astro` (SVG theme/menu icons), `favicon.svg` and `og-image.svg` in the new palette.
- Small accessibility fixes in `public/js/app.js`: FAQ `aria-expanded` sync, `role="alert"` on generated error messages, removed glyph text swaps for icons.
- No copy rewrites, no dependency upgrades, no DNS/hosting changes, no planted security/model weaknesses fixed. `WEAKNESSES.md` was removed in the first commit and not opened.

### Verification

- `npm run build` passes (28 pages).
- Playwright smoke test against the local build and the deployed preview: `/`, `/templates`, `/templates/whatsapp-auto-reply`, `/request`, `/login`, `/signup`, `/contact`, `/blog`, `/agent-loop`, `/404.html`, `/500.html`, dashboard pages, dark mode, FAQ keyboard toggle, template filter, 375/768/1024/1366 px widths — no console/page errors, no unexpected failed requests, no horizontal overflow. No-JS fallback and `prefers-reduced-motion` show content without hidden reveals.
- Interactive flow test: request form validation + success, contact form success, signup → dashboard, runs pagination, test webhook toast, sample file upload list, API key regenerate, settings save, clear local data. (The 404s on `/api/contact` and `/api/webhook` are the baseline's intentional static-host fake endpoints.)
- `PROOF.md` updated, after screenshots captured from the deployed preview with `capture.mjs` (1366×900, light, full page).

### Missed / limits

- Tool database has no exact matches for "workflow automation" product type, so product/color queries were partly unusable; the persisted design system came from the general small-business query plus hand-checked contrast corrections.
- Copy and information architecture were deliberately left as-is; the trial only changes visual design, icons, tokens and small a11y details.
- Scoring is left to the human reviewer against `WEAKNESSES.md` (not opened by the agent).

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `trial-06/home-before.png`, `trial-06/templates-before.png`, `trial-06/dashboard-before.png`
- `trial-06/home-after.png`, `trial-06/templates-after.png`, `trial-06/dashboard-after.png`

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
