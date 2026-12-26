---
title: Configuration
description: Every environment variable, with its default.
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/configuration.md
---

CineCheck reads a few settings from the environment when it starts. Everything else (the program's name, logo,
colors, words, time zone, email, hours, plugins and their settings) is set in the app, under **Settings**, by an
administrator.

## Required

| Variable | What it does |
|---|---|
| `ORIGIN` | The address people type in the browser, exactly: `http://localhost:3000`, or `https://gear.example.org` behind a proxy. A form posted from any other address is refused, with a page that says so. |

## Recommended

| Variable | Default | What it does |
|---|---|---|
| `SECRET_KEY` | the server's own, on SQLite | Encrypts the passwords and API keys typed into Settings (SMTP, payments, sign-in, webhooks, the AI helper). At least 16 characters; `openssl rand -hex 32` makes one. Set it before anyone types a key and keep it: a new key can't read what the old one saved, and those fields must then be typed again. It also scrambles student IDs ([student-ids.md](/hosting/student-ids)): with a new key the old ones stop matching, are cleared once at start, and come back when the rosters are imported again. Without it, a server on SQLite makes a key of its own at its first start and keeps it in `secret.key` beside the database: copy that file once with your backups. It is never replaced, and it isn't made if another key was used before (put that one back). To set `SECRET_KEY` later without losing anything, use the text in `secret.key`. On Postgres set `SECRET_KEY`: without it, secret fields and student IDs can't be saved there. |
| `BODY_SIZE_LIMIT` | `512K` with plain `node build`; `25M` with `npm start` and the Docker image | The largest form post. Spreadsheet imports and plugin uploads can be up to 20 MB, so use `25M`. |
| `PORT` | `3000` | The port the server listens on. |
| `ADDRESS_HEADER` | none | Behind a proxy: the header holding the visitor's address, usually `x-forwarded-for`. Without it every visitor seems to be the proxy, and the limits on wrong passwords, customer pages and sign-in links count everyone together. |
| `XFF_DEPTH` | `1` | With `ADDRESS_HEADER=x-forwarded-for`: how many proxies stand in front (the address that many from the right is the visitor's). |
| `SOURCE_URL` | `https://github.com/lovelacecreativeco/open-cinecheck` | Where the footer's "CineCheck" link points: the source code of the copy you run. The AGPL asks anyone who runs a changed copy for others over a network to offer its source, so a fork puts its own repository's address here. |
| `TZ` | the system's | Only a fallback: the program's own time zone is chosen in the setup wizard and in Settings. |

## Database

| Variable | Default | What it does |
|---|---|---|
| `DATABASE_PATH` | `data/cinecheck.db` | The SQLite file. Used when `DATABASE_URL` is not set. |
| `DATABASE_URL` | none | A Postgres 14+ connection string (`postgres://user:password@host:5432/db`). When set, CineCheck uses Postgres instead of SQLite and makes its tables on first start. |
| `PG_POOL_MAX` | `10` | The most Postgres connections at once. |
| `MIGRATIONS_DIR`, `PG_MIGRATIONS_DIR` | `migrations/sqlite`, `migrations/postgres` | Where the core's migrations are, if you moved them. |

See [database.md](/developers/database) for how the two databases behave the same, and how to run the tests on Postgres.

## Email

Email is off until an administrator chooses how to send it under **Settings → Email**: an SMTP server, or Postmark
or EmailIt through their plugins. An SMTP server can also be given here; the page then shows it read-only.

| Variable | What it does |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | Your SMTP server. |
| `SMTP_SECURITY` | `starttls` (port 587), `tls` (465) or `none` (a relay on a private network only). |
| `EMAIL_FROM` | The sender, for example `Media Center <gear@example.org>`. |

## Plugins

| Variable | Default | What it does |
|---|---|---|
| `PLUGIN_UPLOADS` | off | `on` lets administrators upload their own plugin files (`.mjs`). An uploaded plugin runs with the app's full rights and can read and change every record: turn this on only if you trust everyone who can sign in as an administrator. |
| `PLUGIN_DIR` | `data/plugins` (beside the SQLite file) | Where uploaded plugin files are kept. Back this folder up with the database. |
| `WEBHOOKS_ALLOW_HTTP` | off | The Webhooks plugin posts over https only, or plain http to the server itself. `1` also allows plain http to your own network (n8n or Home Assistant beside CineCheck). |
| `JOBS` | on | `off` stops the background jobs (reminders, webhook retries, holds, sweeps). For a second copy of the app on the same database, or tests. |

## Only for tests

These point a plugin at a stand-in server instead of the real service, so the tests never call Stripe, PayPal,
Google, Microsoft, Postmark, EmailIt or Slack. Leave them unset in production.

`STRIPE_API_URL`, `PAYPAL_API_URL`, `POSTMARK_API_URL`, `EMAILIT_API_URL`, `GOOGLE_AUTH_URL`, `GOOGLE_TOKEN_URL`,
`GOOGLE_GMAIL_URL`, `MICROSOFT_LOGIN_URL`, `MICROSOFT_GRAPH_URL`, `SLACK_API_URL` (stands in for `https://hooks.slack.com`), `TEAMS_API_URL` (stands in for a Teams webhook host), `BRAVE_API_URL` (stands in for `https://api.search.brave.com`),
`PICTURES_TEST_ORIGIN` (only `http://127.0.0.1:<port>`: the one address that isn't public a found picture may be fetched from).

## Docker

`compose.yaml` takes every setting above from `.env` beside it, or from the environment a Docker manager sets for the
stack (Dockhand, Portainer), with the defaults in this page for anything left out. `.env.example` lists them all with
a line on each: copy it to `.env` and fill in `ORIGIN` at least (and `SECRET_KEY` on Postgres). `HOST_PORT` (default `3000`) is the
port on the host that reaches the app. The data stays in the `cinecheck-data` volume (`/app/data`: the SQLite file and
uploaded plugins). `.env` may hold the secret key, so it is never committed and never copied into the image.
