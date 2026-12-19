# Agents (placeholder)

This folder is reserved for the **finale trial**: a multi-agent loop that improves the miTest baseline.

Nothing in this folder runs automatically yet. The Agent Loop page (`/agent-loop`) is a placeholder and the loop is intentionally not built.

## Planned roles

| Agent | Job | Main inputs | Output |
| --- | --- | --- | --- |
| Builder | Implement one focused trial from the brief | `WEAKNESSES.md`, page files, previous round findings | Code changes on a `trial-NN-name` branch |
| Designer / UX reviewer | Check visual quality, copy, layout consistency, accessibility | Rendered screenshots, page files | Findings list with file references |
| Security checker | Look for planted weaknesses and any new ones | Diff, functions, client JS | Findings list with severity and file references |

## Planned loop rules

1. Every trial starts from `baseline` or the previous winning trial: `trial-NN-<tool>` branch.
2. Each round: Builder changes code, Reviewer and Security checker report findings.
3. Hard cap: **three rounds**. Stop when clean or when round 3 ends, whichever comes first.
4. After the loop: commit, tag the trial name, push the branch and tag, and add the Cloudflare Pages preview link, date, and before/after screenshots to `PROOF.md`.
5. Never put real secrets in the repo, never touch DNS or hosting settings, and keep the site static-friendly.
6. Every deliberate weakness should be fixed **or** consciously kept and re-listed in `WEAKNESSES.md`.

## Not in scope yet

- Automation scripts or orchestration code.
- Calling external AI models or paid services.
- Modifying the homepage between rounds without a branch and tag.
