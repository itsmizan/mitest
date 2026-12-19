# PROOF — miTest trial log

Every trial gets a row here after it ships: trial name, date, Cloudflare Pages preview link, and before/after screenshots.

- **Production / latest trial:** https://mitest.hamizan.my.id — live (Pages project `mitest`, branch `main`; fallback https://mitest-5yj.pages.dev)
- **Baseline (tag `baseline`):** https://baseline.mitest.hamizan.my.id — live (Pages project `mitest-baseline`, branch `baseline`; fallback https://mitest-baseline.pages.dev)
- **Baseline source:** `main` at tag `baseline` (mirrored `baseline` branch, production branch of the `mitest-baseline` Pages project)
- **Custom domains:** both validated and active with HTTPS since 2026-12-19 (CNAME records at ArenHost)

## Baseline

| Item | Value |
| --- | --- |
| Name | `baseline` |
| Date | 2026-12-19 |
| Commit | see `git rev-parse baseline` |
| Preview link | https://baseline.mitest.hamizan.my.id (live, HTTPS active; pages.dev fallback https://mitest-baseline.pages.dev) |
| Latest-trial URL | https://mitest.hamizan.my.id (live, HTTPS active; pages.dev fallback https://mitest-5yj.pages.dev) |
| Before screenshot | `screenshots/baseline-home.png` (also `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png` — captured locally on 2026-12-19) |
| After screenshot | n/a — this is the baseline |

## Trials

| # | Trial | Date | Branch / tag | Preview link | Before | After | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | _not started_ | — | `trial-01-*` | — | — | — | — |

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. Both custom-domain URLs are live over HTTPS; trial branch previews will use `https://<branch>.mitest-5yj.pages.dev`.
