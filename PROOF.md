# PROOF: miTest trial log

Every trial gets a row here after it ships: trial name, date, Cloudflare Pages preview link, and before/after screenshots.

- **Production / latest trial:** https://mitest.hamizan.my.id, pending Cloudflare Pages connection (see `DEPLOY.md`)
- **Baseline (tag `baseline`):** https://baseline.mitest.hamizan.my.id, pending Cloudflare Pages connection (see `DEPLOY.md`)
- **Baseline source:** `main` at tag `baseline` (mirrored `baseline` branch for branch builds)

## Baseline

| Item | Value |
| --- | --- |
| Name | `baseline` |
| Date | 2026-12-19 |
| Commit | see `git rev-parse baseline` (`23dcd45`) |
| Preview link | pending Cloudflare Pages connection |
| Before screenshot | `screenshots/baseline-home.png` (also `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`; captured locally on 2026-12-19) |
| After screenshot | n/a, this is the baseline |

## Trials

| # | Trial | Date | Branch / tag | Preview link | Before | After | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | _not started_ | n/a | `trial-01-*` | n/a | n/a | n/a | n/a |
| 02 | anti-slop | 2026-12-24 | `trial-02-anti-slop` | https://trial-02-anti-slop.mitest-5yj.pages.dev | `screenshots/trial-02/home-before.png`, `templates-before.png`, `dashboard-before.png` | `screenshots/trial-02/home-after.png`, `templates-after.png`, `dashboard-after.png` | Model: DeepSeek V4.1 Flash 1214 Free. Starter: `baseline`. DURING mode; 3 rounds. Winner: pending. See Trial 02 details below. |

## Trial 02: anti-slop

| Item | Value |
| --- | --- |
| Trial | 02 anti-slop, "The filter, not the floor." |
| Date | 2026-12-24 |
| Starter | `baseline` at tag `baseline` (`23dcd45`); baseline proof preserved |
| Family | Design floor |
| Model | DeepSeek V4.1 Flash 1214 Free |
| Branch / tag | `trial-02-anti-slop` |
| Preview link | https://trial-02-anti-slop.mitest-5yj.pages.dev |
| Tool route / version | Existing global skills directory route: `/home/mi/.agents/skills/antislop` and its subskills, version `4.0.2`. npm `antislop-ai` latest was `4.1.4`; no installer was run and no tool files were committed. |
| Mode | DURING (session override) |
| Scope fence | No new features, no copy rewrite unless the tool required it, no dependency upgrades, no DNS or hosting changes, no real secrets |
| Changes applied | Added `DESIGN.md` (ledger-and-stamp direction, DESIGN tokens, dials), rebuilt shared chrome and pages around real miAuto content, rewrote the stylesheet, fixed keyboard and form behavior, added loading/empty/error states, removed em dashes and slop copy, and replaced gradient favicon and OG SVG assets with flat ledger versions |
| Build | `npm run build` succeeds, 28 static pages |
| Fix and recheck rounds | 3 (within the 3 round cap) |
| Design Read | Ledger-and-stamp back-office helper for small-business owners; ENERGY 2 / RHYTHM 3 / MOTION 1 |
| Delivery Gate | Hard Gate PASS, Purpose-Gate PASS, Liveliness PASS, Craftsmanship and Quality Locks PASS |
| Winner | pending (owner picks) |

### Outside antislop guidance (left untouched)

These are deliberate miTest baseline weaknesses in code and security, not UI or copy slop. Antislop is a UI, web, copy and comment filter, so they remain outside this trial's guidance and scope fence:

- `public/js/mock-api.js`: hardcoded fake API key and browser `localStorage` mock backend with client-side session and auth. The key is fictitious test data, not a real secret.
- `public/js/app.js`: unsanitised `innerHTML` sinks in `#ref-banner` from the `?ref` query parameter, request and contact success names, and dashboard rendering.

### Fix and recheck rounds

1. Responsive resilience: nav wraps with the action group aligned, headings use `overflow-wrap: break-word`, grid children and tables get minimum width constraints, and `.dash-shell` keeps horizontal padding while stacking vertically. Rechecked with `qa.mjs`, `audit.mjs` and `quality.mjs` at 1366, 390, 320 and 683x450 at 200% zoom.
2. Keyboard and accessibility: `main#main tabindex="-1"` skip target, mobile auth menu, focus moved to the first mobile link on open, Escape closes and returns focus to `#nav-toggle`, 44px targets, `cursor: pointer` on enabled controls, native details FAQ and reduced-motion overrides. Rechecked with `keyboard.mjs`, `audit.mjs`, `audit2.mjs` and `quality.mjs`.
3. Interactive flow recheck: date and select validation now checks `input`, `change` and `blur`; request and contact success flows pass reliably; signup, dashboard pagination, upload, webhook, key copy and regenerate, settings default template prefill and clear data were re-tested. Rechecked with `interactions.mjs` and `controls.mjs`.

### Click-through evidence (R-35)

Live preview, 1366 and 390 widths, light and dark themes, plus logged-in dashboard views. The browser console and pageerror listeners recorded zero errors for the runs below.

- Skip link: first Tab focuses "Skip to main content" with a 3px stamp-red outline (light `rgb(169, 53, 28)`, dark `rgb(240, 144, 111)`); Enter sets hash `#main`, focuses `main` and scrolls it into view; next Tab reaches the first hero button. Recorded in both themes.
- Desktop navigation: brand `miAuto home` -> `/`; Home -> `/`; Templates -> `/templates`; Blog -> `/blog`; Contact -> `/contact`; Dashboard -> `/dashboard`; Log in -> `/login`; Sign up -> `/signup`; theme toggle click -> `data-theme="dark"`, label "Light", stored `dark`; second click -> light, stored `light`.
- Mobile navigation at 390: Menu opens with `aria-expanded="true"`, label "Close", `#nav-links` visible, auth actions visible; first link "Templates" receives focus; Escape closes, hides links and returns focus to `#nav-toggle`; Menu opens with keyboard and Space toggles; selecting Templates navigates to `/templates` and closes the header; login via the mobile menu opens `/login`; logout via the mobile menu returns home logged out; hidden links are excluded from the tab order.
- Hero: "Browse templates" -> `/templates`; "See how it works" -> `#how-it-works`; "Open this template" -> `/templates/whatsapp-auto-reply`; "View all 12 automations" -> `/templates`.
- Home library: `WhatsApp Auto-Reply`, `Invoice Reminder Chaser` and `Order Tracking Updates` title links and "View details for ..." links open their matching `/templates/[slug]` pages; "Browse templates" opens `/templates`.
- Pricing: "Start with Starter" -> `/signup`; "Choose Growth" -> `/signup`; "Talk to us" -> `/contact`.
- FAQ: all five native `details` summaries open and close by click and by keyboard Enter/Space; initial state `[true,false,false,false,false]`, toggling the second item gives `[true,true,false,false,false]`.
- Closing CTA: "Send us a message" -> `/contact`.
- Templates search, filter and sort: initial "Showing 12 of 12 automations"; search reduces to 1 and then restores 12; empty search shows the empty state; reset restores 12; price sort selects "Payment Receipt Sender" as lowest; name sort selects "Abandoned Cart Nudge" first; retry refreshes the list.
- Template detail: `?ref=partner` displays "Referred by: partner"; "Request this automation" routes to the request page with that template prefilled; related template links open matching template pages; `/request?template=whatsapp-auto-reply` selects "WhatsApp Auto-Reply: $99". All 12 template detail "Request this automation" links prefilled the matching automation (`selected` value equals the slug, option label equals name and price) with zero errors.
- Request form: empty submit reports 7 invalid fields, form error "Please fix the highlighted fields and try again." and focus on `#req-name`; valid submit shows "Request received, Nur Aina" with "Invoice Reminder Chaser: $149"; mobile dark valid submit shows the same success; date and select fields revalidate on input, change and blur.
- Contact form: empty submit reports 3 invalid fields, focus on `#contact-name` and label "Phone number (optional)"; valid submit hides the form and shows the success panel on the live preview.
- Login: empty submit marks Email address and Password invalid, sets focus to `#login-email` and `aria-invalid="true"`; demo login (`demo@miauto.test` / `demo1234`) opens `/dashboard`, shows the dashboard and hides the locked view.
- Signup: valid fields open `/dashboard` with first name "Aisyah", dashboard visible and locked view hidden; name, business, email, password length and matching confirmation rules are enforced.
- Dashboard: stats read total 42, success 88%, active 1, pending 1; 8 run rows, 2 requests and 14 chart bars load; pagination goes "Page 1 of 6, 42 runs" -> "Page 2 of 6, 42 runs" -> back to page 1; previous is disabled on page 1; webhook button adds a run (42 -> 43) and shows "Webhook received. A new fake run was added."; upload adds `customers.csv` and shows "1 sample file saved to this demo."; logout returns home logged out.
- API keys: regenerate changes the key, length 52; copy shows "API key copied to clipboard.".
- Settings: checkbox and default template changes show "Settings saved."; default template `invoice-reminder-chaser` prefills `/request` as "Invoice Reminder Chaser: $149"; clear data accepts the confirmation, returns to `/` and logs out.
- Link sweep: 742 visible link activations across 28 route visits (25 public routes in light theme plus 3 logged-in dashboard routes in dark theme) landed on the expected normalized URL with one `h1`, an existing hash target where applicable, a status below 400, and 0 failures or page and console errors. Skip links were activated by keyboard focus and Enter because the link is off-canvas until focused.

### Automated audit evidence

- `qa.mjs`: all 15 routes pass with exactly one `h1`, no duplicate IDs, no image without alt text, no unlabeled input, 0 overflow and 0 errors in both themes.
- `audit.mjs`: live preview, 15 routes x light/dark x 1366/390, zero contrast failures and zero tap-target failures.
- `audit2.mjs`: 168 checks, 0 failures, 0 errors across logged-in and dynamic states at desktop and mobile, light and dark, including loading, empty and error views.
- Non-text contrast (`nontext.mjs`): control borders, focus ring, spinner and status colors pass at 3:1 or better in both themes; live computed focus outline is `solid 3px` (`rgb(169, 53, 28)` light, `rgb(240, 144, 111)` dark).
- `quality.mjs`: 0 overflow, 0 clipped, 0 errors at 683x450 with 200% zoom, 320px reflow, 390px at 200% text size, logged-in dashboard, API keys, settings and blog. With `prefers-reduced-motion: reduce`, the spinner animation is `none`, `animations: 0` and `scrollBehavior: auto`; normal mode keeps the 0.8s functional spinner.
- `keyboard.mjs`: zero focus failures and zero errors; full Tab walks cover desktop home, login and dashboard in both themes and closed mobile nav; cursor audit finds zero bad controls.
- `links2.mjs`: 742 visible link checks across 28 route visits (25 public routes in light theme and 3 logged-in dashboard routes in dark theme), 0 failures and 0 console or page errors. Every activation resolved to the expected normalized URL with one `h1`, an existing hash target and no 4xx or 5xx response. Two first-pass audit-script false positives were corrected before this run: Cloudflare's `/request/?template=` trailing slash compared by pathname, and keyboard activation for the visually hidden skip link.

## Screenshots

Screenshots are stored in `screenshots/`:

- Baseline: `baseline-home.png`, `baseline-home-dark.png`, `baseline-home-mobile.png`, `baseline-templates.png`, `baseline-dashboard.png`
- Trial 02: `trial-02/home-before.png` and `trial-02/home-after.png`, `trial-02/templates-before.png` and `trial-02/templates-after.png`, `trial-02/dashboard-before.png` and `trial-02/dashboard-after.png`

All screenshots are stored next to the trial row. The baseline preview link stays pending until the owner connects Cloudflare Pages (see `DEPLOY.md`).
