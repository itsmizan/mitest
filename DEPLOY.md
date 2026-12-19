# miAuto on Cloudflare Pages — deployment notes

Cloudflare Pages projects were created through the Cloudflare MCP on 2026-12-19 (account `46210349a21f4d0e9026281b34e21a91`, GitHub repo `itsmizan/mitest`).

## Live URLs

| What | Pages project | Production branch | pages.dev URL | Custom domain | Custom domain status |
| --- | --- | --- | --- | --- | --- |
| Latest trial | `mitest` | `main` | https://mitest-5yj.pages.dev | **https://mitest.hamizan.my.id** | **active** — HTTPS issued 2026-12-19 (Google Trust Services) |
| Baseline | `mitest-baseline` | `baseline` | https://mitest-baseline.pages.dev | **https://baseline.mitest.hamizan.my.id** | **active** — HTTPS issued 2026-12-19 (Google Trust Services) |

> The project is named `mitest`, but its `pages.dev` subdomain is `mitest-5yj.pages.dev` because plain `mitest.pages.dev` was already taken globally. Use `mitest-5yj.pages.dev` as the CNAME target.

## Build settings (both projects)

- Git repository: `itsmizan/mitest` (GitHub, via the **Cloudflare Workers and Pages** GitHub App)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Environment variable: `NODE_VERSION=24` (the repo also has `.nvmrc` = 24 and `engines.node` >= 22.23.4)
- Functions directory: `functions/` at repo root is detected automatically
- No secrets or other environment variables are needed

Per-project Git settings:

| Project | Production branch | Preview deployments |
| --- | --- | --- |
| `mitest` | `main` | all non-production branches (trial branches get preview URLs) |
| `mitest-baseline` | `baseline` | none (only the `baseline` branch is built) |

## DNS records (added at ArenHost)

`hamizan.my.id` is delegated to ArenHost nameservers (`srv1.arenhost.com`, `srv2.arenhost.com`), so it is **not** a zone in the Cloudflare account. These records were added in ArenHost's DNS panel on 2026-12-19:

| Type | Name | Target / Value |
| --- | --- | --- |
| CNAME | `mitest` (i.e. `mitest.hamizan.my.id`) | `mitest-5yj.pages.dev` |
| CNAME | `baseline.mitest` (i.e. `baseline.mitest.hamizan.my.id`) | `mitest-baseline.pages.dev` |

Notes:

- Both custom domains are attached to the Pages projects, ownership-verified, HTTP-validated and **active** (`verification_data.status = active`, `validation_data.status = active`). Certificates are issued by Google Trust Services; HTTP automatically redirects to HTTPS.
- Do **not** add a wildcard record. Each trial branch is shared via its `*.mitest-5yj.pages.dev` preview URL and recorded in `PROOF.md`.
- Cloudflare MCP tools used: `pages_create`, `pages_get`, `pages_edit`, `pages_deployments_create`, `pages_deployments_list`, `pages_deployments_delete`, `pages_domains_create`, `pages_domains_list`, `pages_domains_validation_retry`.

## How "latest trial" and "baseline" stay live

- `baseline.mitest.hamizan.my.id` → project `mitest-baseline`, production branch `baseline` (matches tag `baseline`; the branch does not change).
- `mitest.hamizan.my.id` → project `mitest`, production branch `main`. After each trial, merge or fast-forward the winning trial into `main` and push; Cloudflare rebuilds automatically and the root domain serves the latest accepted trial.
- Each trial branch is pushed and left in place, so its preview URL (`https://<trial-branch>.mitest-5yj.pages.dev`) stays available alongside the root domain.

## After each trial

1. Push the trial branch and its tag.
2. Wait for the branch preview build, then copy its preview URL into `PROOF.md` next to the trial name, date, and before/after screenshots.
3. Merge/ff the winning branch into `main` to publish it at `https://mitest.hamizan.my.id`.

## Status

- [x] GitHub App **Cloudflare Workers and Pages** linked to the Cloudflare account with access to `itsmizan/mitest`
- [x] Cloudflare Pages project `mitest` created (production branch `main`, previews on)
- [x] Cloudflare Pages project `mitest-baseline` created (production branch `baseline`, previews off)
- [x] First production deployments succeeded for both projects (`mitest-5yj.pages.dev`, `mitest-baseline.pages.dev`)
- [x] Functions live on both (`POST /api/webhook`, `POST /api/contact`) and static JSON endpoints return 200
- [x] Custom domains attached: `mitest.hamizan.my.id` → `mitest`, `baseline.mitest.hamizan.my.id` → `mitest-baseline`
- [x] CNAME records added at ArenHost (2026-12-19)
- [x] Custom domains validated and certificates issued (`active`, HTTPS returning 200 on both)
- [x] Live checks passed on both custom domains: landing renders with CSS/JS, 12 template cards, `/api/templates.json` returns 200, `POST /api/webhook` returns `ok: true`, unknown paths return 404
