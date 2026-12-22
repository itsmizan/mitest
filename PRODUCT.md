# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing codebase: Astro 7 static output, plain CSS in `src/styles/global.css`, plain browser JS in `public/js/`, a localStorage mock backend, and Cloudflare Pages Functions. Not changed by this trial.

## Users

- Primary (inferred from repo copy): owners and operators of small businesses — cafés, hardware shops, tutoring centres — who handle customer messages, invoices, orders and reports themselves, usually without a technical team.
- Secondary (inferred): visitors comparing ready-made automations before sending a request, and logged-in demo users checking runs, requests and settings from the dashboard.

## Product Purpose

miAuto sells ready-made automations for small businesses: WhatsApp auto-replies, invoice reminders, order tracking updates, report digests and related jobs. A visitor browses the template library, picks a template, sends a request, and later follows runs and results in a dashboard.

## Positioning

Done-for-you, ready-made automations with a fixed one-time setup fee, not a build-your-own workflow builder. Visitors pick a template and send a short request; miAuto reviews it and sets the automation up.

## Capabilities and Constraints

- Public routes: `/`, `/templates`, `/templates/[slug]`, `/blog`, `/blog/[slug]`, `/contact`, `/request`, `/agent-loop`, `/404`, `/500`, `/signup`, `/login`.
- Account routes: `/dashboard`, `/dashboard/api-keys`, `/dashboard/settings`.
- Static JSON endpoints: `/api/templates.json`, `/api/runs.json`, `/api/requests.json`; Functions for `/api/webhook` and `/api/contact`.
- All data is fictional and demo data stays in browser localStorage. No real payments, no database, no environment variables, no real secrets.
- Design must keep light and dark themes, keyboard focus, reduced-motion handling, and responsive phone/desktop layouts working.
- The multi-agent loop is not part of this trial; `/agent-loop` stays a placeholder.

## Brand Commitments

- Name: miAuto. Product voice is plain, practical and friendly, aimed at non-technical small-business owners.
- The site must keep the explicit disclosure that miAuto is fictional and that names, prices and testimonials are made up.
- Trial 04 scope: apply Impeccable to the landing, template catalog, template detail, dashboard and shared chrome/token layer. No new features, copy rewrite, security fixes, hosting or DNS changes.

## Evidence on Hand

- `README.md` product description, routes and demo account (`demo@miauto.test` / `demo1234`).
- `src/data/templates.json` (12 templates with prices, setup times, steps and requirements), `src/data/runs.json`, `src/data/requests.json`.
- `src/content/blog/*.md` articles and existing page copy in `src/pages/`.
- `screenshots/trial-04/*-before.png` baseline captures from the `baseline` starter.

## Product Principles

- Show the automation working rather than describing it in the abstract; the run log is the proof.
- Every screen should be scannable by a busy shop owner in seconds.
- Keep demo/fictional disclosures visible and honest.
- Preserve existing routes, copy claims and demo behaviour; improve presentation, hierarchy, accessibility states and visual craft only.

## Accessibility & Inclusion

- Keyboard focus must stay visible on every interactive control, including the FAQ accordion.
- Text contrast should meet WCAG AA in light and dark themes, including footer and muted copy.
- Reduced-motion preferences must disable animation; content must be visible without relying on scroll-triggered reveal.

## Evidence note

This PRODUCT.md was written in a headless trial run with no interactive interview. Facts come from repository files and the trial brief; user/audience statements above are inferred from that evidence and marked as inferred.
