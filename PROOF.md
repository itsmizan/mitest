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
| 12 | Copybook | 2026-12-26 | `trial-12-copybook` / tag `trial-12-copybook` | https://trial-12-copybook.mitest-5yj.pages.dev | `screenshots/trial-12/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-12/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline` (`23dcd45`). Phase I, copy. Applied Copybook's free writing rules and copy prompts across site copy and added the rules to `AGENTS.md`. Build passed; 1 round. Winner: pending. |

### Trial 12 details

- Starter: `baseline` (`23dcd45`)
- Family: copy (Copybook and Humanizer are copy rivals; no copy-family starter was recorded yet, so this starts from `baseline`)
- Model: DeepSeek V4.1 Flash 1214 Free
- Tool and version: Copybook free tips on copybook.page (web, fetched 2026-12-26; no install or package version; Pro skills at $15 not used)
- Copybook sources used:
  - https://copybook.page/t/orwell-writing-rules-for-claude-md-and-agents-md — Orwell's six writing rules for `AGENTS.md`, the review-every-prose-output line, and the landing-page prompt (one concrete claim per line, short words, active voice, swap test on every line)
  - https://copybook.page/t/two-agents-md-lines-for-vibecoders — cut taglines, helper text and secondary labels; make the best decision for UX, DX and AX
  - https://copybook.page/t/unslop-prompt-for-pages-that-look-ai-made — copy-facing checks only (no exclamation marks, no "Welcome back" headings, no words like seamless or supercharge); its visual passes were skipped as outside copy scope
- Scope: site copy only — landing, template library and detail, blog index and posts, login, signup, request, contact, dashboard, API keys, settings, 404/500 and client toasts, plus `AGENTS.md`; no new features, markup behaviour changes, dependency upgrades, DNS/hosting changes or secrets
- What changed: added `AGENTS.md` with the copied rules; rewrote meta titles and descriptions, headings, section copy, CTAs, FAQ answers, template taglines/descriptions/steps/requirements, blog text and UI strings. Cut filler and slogans, switched passive lines to active, replaced jargon and metaphors, removed exclamation marks and "Welcome back" headings, and cut helper text where field labels and placeholders already did the job. Facts, numbers, prices, names, slugs, links, IDs and demo disclaimers kept.
- Build: pass (`npm run build`, 28 pages)
- Rounds: 1 (copy pass, install, build and smoke check; no fix-and-recheck round needed)
- Browser checks: no console or page errors during the capture run; `/`, `/templates`, `/login`, `/dashboard` and `/api/templates.json` return 200 after trailing-slash redirects; demo login verified for the dashboard capture
- Outside tool guidance: Copybook Pro skills ($15) not used; non-copy tips (design, codebase, models and cost, long runs) not applied; the visual passes in the unslop prompt were skipped to keep the trial to copy
- Winner: pending (picked by the user)

## Screenshots

Screenshots are stored in `screenshots/`:

- `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- `screenshots/trial-12/home-before.png`, `templates-before.png`, `dashboard-before.png`
- `screenshots/trial-12/home-after.png`, `templates-after.png`, `dashboard-after.png`

Trial 12 before captures are from `https://baseline.mitest.hamizan.my.id`; after captures are from `https://trial-12-copybook.mitest-5yj.pages.dev` at 1366x900, light mode, full page.

After a trial: add `trial-NN-home-before.png` and `trial-NN-home-after.png` (or the relevant page) next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
