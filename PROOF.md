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
| 10 | Taste Skill | 2026-12-23 | `trial-10-taste-skill` / tag `trial-10-taste-skill` | https://trial-10-taste-skill.mitest-5yj.pages.dev | `screenshots/trial-10/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-10/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline` (`23dcd45`). Phase I, design floor. Installed Taste Skill 2.6 and applied its dealt `track` (public) and `inline` (dashboard) direction. Build passed; 2 rounds. Winner: pending. |

### Trial 10 details

- Starter: `baseline` (`23dcd45`)
- Family: design floor
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: Taste Skill 2.6 (design-taste-frontend, `Leonxlnx/taste-skill` tag `v2.6.0`, commit `bada7b70`; project-local install via official `npx skills add`; the older global 2.5.1 was not used)
- Scope: landing, template catalog and detail, dashboard, and shared chrome/token layer; no new features, copy rewrite, DNS/hosting changes, secrets or dependency upgrades
- What changed: warm paper ground, warm near-black ink and one bottle-green accent; self-hosted Figtree (public) and Instrument Sans (dashboard) from the dealt font files with OFL notices; landing rebuilt as an authored run-frame hero (replacing the remote photo), ledger-style how-it-works rail, ruled lists and tables, accessible FAQ buttons and closing band; catalogue filter bar, 2-column cards and sticky detail price box; dashboard stat band, chart, runs table and panels on the new tokens; light/dark tokens shared across routes
- Build: pass (`npm run build`, 28 pages)
- Rounds: 2 (initial system pass plus post-look polish)
- Browser checks: no console errors; `/`, `/templates`, `/login`, `/dashboard` and `/api/templates.json` return 200; no horizontal overflow at 1366/390px on key pages; demo login, template filter, FAQ toggle and theme toggle verified; Taste Skill `look.mjs` reviewed at 1440/1024/768/390/320
- Outside tool guidance: `consistency.mjs --quick` timed out in the slips block on a busy machine and was not used as a pass/fail gate; remaining `look.mjs` REVIEW notes (headline line count, ordinal step labels, three-item feature list) accepted as copy/data constraints
- Winner: pending (picked by the user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `screenshots/trial-10/home-before.png`, `templates-before.png`, `dashboard-before.png`
- `screenshots/trial-10/home-after.png`, `templates-after.png`, `dashboard-after.png`

Trial 10 before captures are from `https://baseline.mitest.hamizan.my.id`; after captures are from `https://trial-10-taste-skill.mitest-5yj.pages.dev` at 1366x900, light mode, full page.

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
