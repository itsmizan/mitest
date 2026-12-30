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
| 07 | Awesome Design MD | 2026-12-30 | `trial-07-awesome-design-md` / tag `trial-07-awesome-design-md` | https://trial-07-awesome-design-md.mitest-5yj.pages.dev | `screenshots/trial-07/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-07/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. Phase I, design floor. Installed Zapier's `DESIGN.md` from `VoltAgent/awesome-design-md` and applied its warm-cream / coffee-ink / single-orange system with self-hosted Inter across the site. Build passed; 1 round. Winner: pending. |

### Trial 07 details

- Starter: `baseline`
- Family: design floor
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: Awesome Design MD (`VoltAgent/awesome-design-md`, cloned 2026-12-30); `design-md/zapier/DESIGN.md` copied to `DESIGN.md`; Inter 4.1 variable woff2 self-hosted in `public/fonts/` (OFL)
- Scope: whole miAuto site presentation — `src/styles/global.css` rewritten to the Zapier design tokens (cream `#fffefb` canvas, soft cream `#f8f4f0` cards, coffee ink `#201515`, single orange `#ff4f00` CTA, 12px radius, flat cards, dark-coffee footer, dark-mode polarity flip); `theme-color` meta; inline design tokens on the landing closing CTA and template-detail badges. Copy, DOM IDs and app behaviour unchanged.
- Build: pass (`npm run build`, 28 pages)
- Rounds: 1
- Outside tool guidance: none. Degular Display is proprietary, so the DESIGN.md's own substitute (Inter weight 500 for display) is used instead; fonts are self-hosted, no external font CDN.
- Winner: pending (picked by user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `screenshots/trial-07/`: `home-before.png`, `home-after.png`, `templates-before.png`, `templates-after.png`, `dashboard-before.png`, `dashboard-after.png`
