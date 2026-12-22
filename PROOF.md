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
| 01 | Hallmark | 2026-12-22 | `trial-01-hallmark` / tag `trial-01-hallmark` | https://trial-01-hallmark.mitest-5yj.pages.dev | `screenshots/trial-01/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-01/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. Phase I, design floor. Installed Hallmark 2.0.0 and applied Coral (full redesign) to the landing page, template catalog and shared chrome. Build passed; 2 rounds. Winner: pending. |

### Trial 01 details

- Starter: `baseline`
- Family: design floor
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: Hallmark 2.0.0
- Scope: landing page, template catalog and their shared chrome/global stylesheet
- Build: pass (`npm run build`, 28 pages)
- Rounds: 2 (initial apply; finish-review fixes for avatar contrast, stock card framing, unboxed pressed mark, mobile comparison table and hero meta separators)
- Finish review: fresh-context review run after build; all Floor and plain-defect findings fixed and re-linted at 0 FAIL, 0 REFLEX.
- Outside tool guidance: none. Used puppeteer-core and playwright-core only as the render/screenshot harnesses Hallmark and the runbook call for; no other design tool. Hallmark draw asked for hero Corridor; the hero was built Settled so the stationery index could sit beside the head, and the stamp records the shape as Marquee Hero.
- Winner: pending (picked by the user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `trial-01/home-before.png`, `trial-01/home-after.png`, `trial-01/templates-before.png`, `trial-01/templates-after.png`, `trial-01/dashboard-before.png`, `trial-01/dashboard-after.png`

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
