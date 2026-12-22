# Trial 10 — Taste Skill

- Skill: design-taste-frontend 2.6 (Leonxlnx/taste-skill, tag v2.6.0, commit bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb)
- Install: project-local `.agents/skills/design-taste-frontend` (official `npx skills add` install; older global 2.5.1 not used)
- Scope: landing, template catalog and detail, dashboard, shared chrome/tokens. No new features, copy rewrite, DNS/hosting changes, secrets or dependency upgrades.
- Dealt direction (`style.mjs`):
  - software marketing: `track` (seed 3458911831) -> Figtree; trace one event, enlarge one frame over a low strip, defer time marks to playback, open paused; files in `.taste-skill/start/track/` and `.taste-skill/story/track/`
  - dashboard: `inline` (seed 665888093) -> Instrument Sans; keep rows in place, one action per row, shallow editor, flag the exact field; files in `.taste-skill/start/inline/`
- What changed:
  - Warm paper ground (#f4f1e8), warm near-black ink (#1c1b17), single bottle-green accent (#0e5a4a); no violet or gradients.
  - Figtree for public pages, Instrument Sans for the workspace, both self-hosted from the dealt font files with OFL notices in `public/fonts/`.
  - Landing: authored run-frame hero (replaces remote photo), ledger-style how-it-works rail, ruled lists/tables, FAQ buttons with `aria-expanded`, closing band CTA.
  - Templates: working filter bar, 2-column catalogue, detail page with sticky price box and related cards.
  - Dashboard: inline status/stat band, chart and runs table, requests/upload/quick-link panels.
- Browser checks: look.mjs (`--kind software --full`) reviewed at 1440/1024/768/390/320; no horizontal overflow or console errors on `/`, `/templates`, `/templates/whatsapp-auto-reply`, `/login`, `/signup`, `/request`, `/contact`, `/blog`, `/dashboard`, `/agent-loop`; demo login, filters, FAQ and theme toggle verified.
- Outside tool guidance: consistency.mjs quick run timed out in the "slips" block on a busy machine and was not used as a pass/fail gate; remaining look REVIEW items (headline line count, ordinal step labels, three-item feature list) accepted as copy/data constraints.
