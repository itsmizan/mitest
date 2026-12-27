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
| 18 | Oversight Supply sections | 2026-12-27 | `trial-18-oversight-sections` / tag `trial-18-oversight-sections` | https://trial-18-oversight-sections.mitest-5yj.pages.dev | `screenshots/trial-18/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-18/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. Phase I, foundation. Applied the free Evergrid whole-site sections (Oversight Supply) with local fonts and images while keeping miAuto copy, page IDs and app behaviour. Build passed; 1 round. Winner: pending. |

### Trial 18 details

- Starter: `baseline`
- Family: design floor
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool: Oversight Supply free sections (Evergrid kit; nav, hero, features, how it works, pricing, FAQ, CTA, footer, contact plus shared styling for library, detail, auth, request, dashboard, blog, errors)
- Scope: whole miAuto site; copy, DOM IDs and behaviour preserved; free sections only, paid Pro not used
- Build: pass (`npm run build`, 28 pages)
- Rounds: 1
- Outside tool guidance: Studio Originals and scroll-story sections skipped (React/Vite standalone prompts do not fit this Astro repo); font "42 Dotsans" is not publicly available, substituted with DM Sans and Lora; testimonials rendered as static cards
- Winner: pending (picked by user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `screenshots/trial-18/`: `home-before.png`, `home-after.png`, `templates-before.png`, `templates-after.png`, `dashboard-before.png`, `dashboard-after.png`
