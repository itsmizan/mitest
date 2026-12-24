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
| 05 | shadcn/ui | 2026-12-24 | `trial-05-shadcn-ui` / tag `trial-05-shadcn-ui` | https://trial-05-shadcn-ui.mitest-5yj.pages.dev | `screenshots/trial-05/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-05/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. Phase I, component foundation. Installed shadcn/ui (Base UI, Nova preset) and applied its components to the nav, landing, catalog, forms and dashboard. Build passed; 1 round. Winner: pending. |

### Trial 05 details

- Starter: `baseline`
- Family: component foundation
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: shadcn/ui CLI 4.24.1 (`base-nova` preset, Base UI, Tailwind CSS 4.3.5, Astro React 7.1.11)
- Scope: Trial 05 applies shadcn/ui to the shared nav, landing sections, template catalog/cards, auth/request/contact forms, and dashboard; no other changes.
- Install: `npx astro add react tailwind --yes`; `npx --yes shadcn@latest init -y -b base -p nova`; `npx --yes shadcn@latest add button card badge input label textarea native-select checkbox alert table skeleton spinner accordion -y`
- Build: pass
- Rounds: 1
- Outside tool guidance: none
- Winner: pending

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `screenshots/trial-05/`: `home-before.png`, `home-after.png`, `templates-before.png`, `templates-after.png`, `dashboard-before.png`, `dashboard-after.png`

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
