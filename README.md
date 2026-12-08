# Advisora Connect — Website

Front-end rebuild of [advisoraconnect.com](https://www.advisoraconnect.com/), built by observing the rendered site (browser capture): layout, colours, typography, page copy and assets. No original source code was used.

> **Ownership & hosting:** Advisora Connect belongs to its owner (Advisora Connect Africa Ltd). This repository is the owner's front-end rebuild, intended to replace the previous Vercel-hosted version with a self-hosted deployment (Coolify — see below). The original Vercel/Next.js app included a backend (accounts, live professionals database, multi-step application flows); those parts are **not** in this static repo yet — forms here are front-end only until a backend is wired up.

## What's included

A static site (plain HTML/CSS/JS, no build step):

| Page | Path |
| --- | --- |
| Home (hero, Why Advisora, Advisora Impact, How It Works, Featured Professionals) | `index.html` |
| Professionals directory (working filters: specialization, state, availability, firm, search) | `professionals/` |
| About Us | `about/` |
| Advisora Impact (pro bono) | `pro-bono/` |
| Pro bono application (step 1 of 4) | `pro-bono/apply/` |
| Volunteer lawyer registration | `pro-bono/volunteer/` |
| Blog (empty state, as on the original) | `blog/` |
| Login / Register / Forgot password | `login/`, `register/`, `forgot-password/` |
| Privacy Policy, Terms of Use, Data Protection, Code of Conduct | `privacy-policy/`, `terms-of-use/`, `data-protection/`, `code-of-conduct/` |

Shared behaviour in `assets/js/main.js`: mobile menu, cookie-consent banner (stored in `localStorage`), and a `⌘K`/`Ctrl+K` search modal over this clone's own pages.

**Forms are front-end only.** Login, register, the pro-bono application and volunteer forms deliberately do not send or store anything — they show an explanatory note. Connect a real backend/API before using them with real data.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser (relative asset paths work from a static server; a local server is recommended so directory URLs like `/professionals/` resolve).

## Deploy

Deploy as static files anywhere — e.g. GitHub Pages (Settings → Pages → deploy from this branch), Netlify, Vercel, or any static host. No build command needed; publish the repository root.

### Coolify

This repo is Coolify-ready (nginx serves the static files from the `Dockerfile`):

1. Coolify → **Resources → New** → source **Git**: `github.com/banksdada/advisoraconnect-clone`
2. Build preset: **Dockerfile** → Create (no environment variables needed — it's a static site)
3. Resource → **Domains**: set the domain with target port **`8080`** (the container's listening port — not 80/443)
4. Deploy. Health check: `GET /health` returns `200 ok`

Local Docker check: `docker build -t advisoraconnect-clone . && docker run -p 8080:8080 advisoraconnect-clone`

## Design notes (from capture)

- Font: Inter; body `#172033` on `#f5f7fa`
- Primary navy `#1b2a4a`, teal `#00a6a6` (hover `#008f8f`), gold accent `#c5a55a`
- Hero H1 60px/600 white on navy; section H2 36px/600 navy `#1b2a4a`
- Radius 14–18px on cards/buttons; professionals use initials avatars on the clone (no profile photos copied)

## Structure

```
assets/css/styles.css      Design tokens + all styles
assets/js/main.js          Menu, cookie banner, ⌘K search, demo-form notes
assets/js/professionals.js Directory data + filtering
assets/img/                Logo + hero illustration (from the original site)
```
