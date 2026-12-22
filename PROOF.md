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
| 04 | Impeccable | 2026-12-23 | `trial-04-impeccable` / tag `trial-04-impeccable` | https://trial-04-impeccable.mitest-5yj.pages.dev | `screenshots/trial-04/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-04/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. Phase I, design floor. Installed Impeccable 4.13.20 and applied an operations-ledger visual system to the landing, template catalog/detail, dashboard and shared chrome/tokens. Build passed; 2 rounds. Winner: pending. |

### Trial 04 details

- Starter: `baseline` (`23dcd45`)
- Family: design floor
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: Impeccable 4.13.20 (project-local install via `npx -y impeccable@latest install --providers=opencode --scope=project --no-hooks -y`; the older global 4.13.8 was not used)
- Scope: landing, template catalog and detail, dashboard, and shared chrome/token layer; no new features, copy rewrite, DNS/hosting, secrets or dependency upgrades
- What changed: deep pine hero with an authored live run sheet, chalk-sage paper grounds, citrus action colour, self-hosted Bricolage Grotesque / Onest / DM Mono fonts, authored SVG icon set, flat bordered cards and ruled tables, accessible FAQ state, visible-by-default content, and light/dark tokens shared across routes; added `PRODUCT.md` and `DESIGN.md`
- Build: pass (`npm run build`, 28 pages)
- Rounds: 2 (initial system pass plus post-visual polish)
- Browser checks: no console errors; `/`, `/templates`, `/login`, `/dashboard` and `/api/templates.json` return 200; no horizontal overflow at 1366/768/390px
- Outside tool guidance: none
- Winner: pending (picked by the user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `trial-04/home-before.png`, `trial-04/templates-before.png`, `trial-04/dashboard-before.png`
- `trial-04/home-after.png`, `trial-04/templates-after.png`, `trial-04/dashboard-after.png`

Before captures are from `https://baseline.mitest.hamizan.my.id`; after captures are from `https://trial-04-impeccable.mitest-5yj.pages.dev` at 1366x900, light mode, full page. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
