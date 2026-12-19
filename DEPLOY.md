# miAuto on Cloudflare Pages — deployment notes

> These steps are for the **site owner** to run in the Cloudflare dashboard. The repo does not (and should not) contain Cloudflare credentials. DNS and hosting settings are intentionally left untouched by the agent.

## What is already ready

- Static Astro build: `npm run build` outputs to `dist/`.
- Static JSON endpoints: `/api/templates.json`, `/api/runs.json`, `/api/requests.json`.
- Cloudflare Pages Functions in `functions/`:
  - `POST /api/webhook` — triggers a fake run (GET returns recent runs)
  - `POST /api/contact` — stores a contact message in isolate memory (GET lists messages)
- No environment variables or secrets are needed.
- Auth, requests, runs, uploads and API keys are all mocked in the browser with `localStorage`, so no Node server is required.

## 1. Create the production project (`mitest`)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Authorise GitHub and pick **itsmizan/mitest**.
3. Project name: `mitest` → production URL `https://mitest.pages.dev`.
4. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
   - Leave Functions directory at the default (Cloudflare detects `functions/` at the repo root).
5. Environment variables: none required. The repo has `.nvmrc` (`24`) and `package.json` `engines.node` (`>=22.23.4`). If the build logs show an unsupported Node version, add an environment variable `NODE_VERSION=24`.
6. **Save and Deploy**.
7. Settings → **Builds & deployments**: confirm **Preview deployments** (branch builds) are enabled for all non-production branches.

Branch preview URLs follow this pattern:

```
https://<branch-name>.mitest.pages.dev
```

For example, a trial branch `trial-01-hallmark` gets `https://trial-01-hallmark.mitest.pages.dev`.

## 2. Create the baseline project (`mitest-baseline`)

The `baseline` tag is kept live on its own address so before/after can be opened side by side. Cloudflare Pages builds branches, so the repo also carries a branch named `baseline` pointing at the same commit as the `baseline` tag.

1. Workers & Pages → Create → Pages → Connect to Git → same repo `itsmizan/mitest`.
2. Project name: `mitest-baseline` → production URL `https://mitest-baseline.pages.dev`.
3. Same build settings as above (Astro, `npm run build`, `dist`).
4. Under **Settings → Builds & deployments → Production branch**, set it to **`baseline`**.
5. Deploy. Add the custom domain `baseline.mitest.hamizan.my.id` (see DNS below).

## 3. Custom domains and DNS records

Add `mitest.hamizan.my.id` as a custom domain on the `mitest` project, and `baseline.mitest.hamizan.my.id` as a custom domain on the `mitest-baseline` project. If `hamizan.my.id` is already on Cloudflare, Cloudflare creates the CNAME records automatically. Otherwise add these records at your DNS provider:

| Type | Name | Target / Value | Proxy |
| --- | --- | --- | --- |
| CNAME | `mitest` (i.e. `mitest.hamizan.my.id`) | `mitest.pages.dev` | Proxied (orange cloud) on Cloudflare |
| CNAME | `baseline.mitest` (i.e. `baseline.mitest.hamizan.my.id`) | `mitest-baseline.pages.dev` | Proxied (orange cloud) on Cloudflare |

Notes:

- If your DNS provider does not support CNAME on subdomains, use the records Cloudflare gives you after adding the custom domain in the Pages project.
- Do **not** add a wildcard record. Each trial branch is shared via its `*.mitest.pages.dev` preview URL and recorded in `PROOF.md`.
- The domain `hamizan.my.id` and `mitest.hamizan.my.id` must be in the Cloudflare account that owns the Pages projects for the automatic setup to work.

## 4. How "latest trial" and "baseline" stay live

- `baseline.mitest.hamizan.my.id` → `mitest-baseline` project tracks the `baseline` branch, which never changes.
- `mitest.hamizan.my.id` → `mitest` project tracks `main`. After each trial, the winning trial branch is merged into `main` (or main is fast-forwarded to it) and pushed, so the root domain always serves the latest accepted trial.
- Each trial branch is pushed and left in place, so its preview URL (`trial-NN-name.mitest.pages.dev`) stays available alongside the root domain.

## 5. After each trial

1. Push the trial branch and its tag.
2. Wait for the branch preview build, then copy `https://trial-NN-name.mitest.pages.dev` into `PROOF.md` next to the trial name, date, and before/after screenshots.
3. Merge/ff the winning branch into `main` to publish it at `https://mitest.hamizan.my.id`.

## Status

- [ ] Cloudflare Pages project `mitest` created and connected
- [ ] Cloudflare Pages project `mitest-baseline` created and connected
- [ ] DNS records for `mitest.hamizan.my.id` and `baseline.mitest.hamizan.my.id` confirmed
- [ ] Baseline live at both addresses
