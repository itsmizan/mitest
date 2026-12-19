# PROOF — miTest trial log

Every trial gets a row here after it ships: trial name, date, Cloudflare Pages preview link, and before/after screenshots.

- **Production / latest trial:** https://mitest.hamizan.my.id — custom domain pending CNAME; live now at https://mitest-5yj.pages.dev
- **Baseline (tag `baseline`):** https://baseline.mitest.hamizan.my.id — custom domain pending CNAME; live now at https://mitest-baseline.pages.dev
- **Baseline source:** `main` at tag `baseline` (mirrored `baseline` branch, production branch of the `mitest-baseline` Pages project)

## Baseline

| Item | Value |
| --- | --- |
| Name | `baseline` |
| Date | 2026-12-19 |
| Commit | see `git rev-parse baseline` |
| Preview link | https://mitest-baseline.pages.dev (project `mitest-baseline`; custom domain `https://baseline.mitest.hamizan.my.id` pending CNAME) |
| Latest-trial URL | https://mitest-5yj.pages.dev (project `mitest`; custom domain `https://mitest.hamizan.my.id` pending CNAME) |
| Before screenshot | `screenshots/baseline-home.png` (also `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png` — captured locally on 2026-12-19) |
| After screenshot | n/a — this is the baseline |

## Trials

| # | Trial | Date | Branch / tag | Preview link | Before | After | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | _not started_ | — | `trial-01-*` | — | — | — | — |

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. Custom-domain URLs become active once the CNAME records in `DEPLOY.md` are added at ArenHost.
