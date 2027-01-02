---
title: Configuration
description: "Every environment variable, with its default. What Open CineCheck reads from the environment when it starts."
---

CineCheck reads a few settings from the environment when it starts. Everything else (the program's name, logo,
colors, words, time zone, email, hours, plugins and their settings) is set in the app, under **Settings**, by an
administrator.

## Required

- **`ORIGIN`**: The address people type in the browser, exactly: `http://localhost:3000`, or `https://gear.example.org` behind a proxy. A form posted from any other address is refused, with a page that says so.

## Recommended

- **`SECRET_KEY`** (default: the server's own, on SQLite): Encrypts the passwords and API keys typed into Settings, and scrambles student IDs. At least 16 characters. See [the secret key](#the-secret-key).
- **`BODY_SIZE_LIMIT`** (default: `512K` with plain `node build`; `25M` with `npm start` and the Docker image): The largest form post. Spreadsheet imports and plugin uploads can be up to 20 MB, so use `25M`.
- **`HOST`** (default: `0.0.0.0`): The network address it listens on: every one it has. `127.0.0.1` when a proxy on the same computer is the only visitor.
- **`PORT`** (default: `3000`): The port the server listens on.
- **`ADDRESS_HEADER`** (not set): Behind a proxy: the header holding the visitor's address, usually `x-forwarded-for`. Without it every visitor seems to be the proxy, and the limits on wrong passwords, customer pages and sign-in links count everyone together.
- **`XFF_DEPTH`** (default: `1`): With `ADDRESS_HEADER=x-forwarded-for`: how many proxies stand in front (the address that many from the right is the visitor's).
- **`SOURCE_URL`** (default: `https://github.com/lovelacecreativeco/open-cinecheck`): Where the footer's "CineCheck" link points: the source code of the copy you run. The AGPL asks anyone who runs a changed copy for others over a network to offer its source, so a fork puts its own repository's address here.
- **`TZ`** (default: the system's): Only a fallback: the program's own time zone is chosen in the setup wizard and in Settings.

### The secret key

- **On SQLite you can leave it out.** The server makes a key at its first start and keeps it in `secret.key`, beside the database.
  Copy that file once with your backups.
- **On Postgres, set it.** Without it, passwords, API keys and student IDs can't be saved.
- **Make one** with `openssl rand -hex 32`, before anyone types a password into Settings.
- **Keep it.** A new key can't read what the old one saved: those fields must be typed again. Student IDs are cleared once at start,
  and come back when the rosters are imported again ([How student IDs are kept](/docs/hosting/student-ids)).
- **To set it later** without losing anything, use the text in `secret.key`.
- **The server never replaces its own key.** If another key was used before, it doesn't make a new one: put the old one back.

## Database

- **`DATABASE_PATH`** (default: `data/cinecheck.db`): The SQLite file. Used when `DATABASE_URL` is not set.
- **`DATABASE_URL`** (not set): A Postgres connection string (`postgres://user:password@host:5432/db`). When set, CineCheck uses Postgres instead of SQLite and makes its tables on first start.
- **`PG_POOL_MAX`** (default: `10`): The most Postgres connections at once.
- **`MIGRATIONS_DIR`**, **`PG_MIGRATIONS_DIR`** (default: `migrations/sqlite`, `migrations/postgres`): Where the core's migrations are, if you moved them.

See [The database layer](/docs/developers/database) for how the two databases behave the same, and how to run the tests on Postgres.

## Email

Email is off until an administrator chooses how to send it under **Settings → Email**: an SMTP server, or Postmark
or EmailIt through their plugins. An SMTP server can also be given here; the page then shows it read-only.

- **`SMTP_HOST`**, **`SMTP_PORT`**, **`SMTP_USER`**, **`SMTP_PASSWORD`**: Your SMTP server.
- **`SMTP_SECURITY`**: `starttls` (port 587), `tls` (465) or `none` (a relay on a private network only).
- **`EMAIL_FROM`**: The sender, for example `Media Center <gear@example.org>`.

## Nightly copy

- **`BACKUP_DIR`** (default: `backups`, beside the SQLite file): The folder a copy of everything goes to each night, best on another disk. Naming one turns the copy on; Settings → Backup has the hour, how many stay, and the switch. SQLite only: [Backups](/docs/hosting/backups).

## Plugins

- **`PLUGIN_UPLOADS`** (default: off): `on` lets administrators upload their own plugin files (`.mjs`). An uploaded plugin runs with the app's full rights and can read and change every record: turn this on only if you trust everyone who can sign in as an administrator.
- **`PLUGIN_DIR`** (default: `data/plugins` (beside the SQLite file)): Where uploaded plugin files are kept. Back this folder up with the database.
- **`WEBHOOKS_ALLOW_HTTP`** (default: off): The Webhooks plugin posts over https only, or plain http to the server itself. `1` also allows plain http to your own network (n8n or Home Assistant beside CineCheck), and lets the step **Send a web request** of a [workflow](/docs/developers/workflows) call this server and your own network, by http or https. Without it that step reaches only the internet.
- **`JOBS`** (default: on): `off` stops the background jobs (reminders, webhook retries, holds, sweeps). For a second copy of the app on the same database, or tests.
- **`SLOW_MS`** (default: `3000`): A page that takes this many milliseconds or longer gets a line in the log, `[slow]` with the page's name and the time, and is counted on System status. Nothing about who opened it or what was on it. `off` keeps no count.
- **`MEMORY_LIMIT`** (default: `1g`; Docker Compose only): The most memory the container may use, so a runaway program can't take the whole server with it. Docker starts it again if it reaches it. With tens of thousands of items, give it `2g`.

## A demo server

- **`DEMO`** (default: off): `on` makes this a server for strangers to try the program on: each visitor gets a copy of a made-up rental house or school, and nothing leaves the server. It never opens a real database, and doesn't start when `DATABASE_URL` is set. [A demo server](/docs/hosting/demo) has the rest.
- **`DEMO_MINUTES`** (default: `60`): How long a visitor's copy stays after they last used it, 5 to 1440.
- **`DEMO_VISITORS`** (default: `40`): The most visitors with a copy at the same time, 1 to 500. The next one is told when a place is free.
- **`DEMO_NOTE`** (default: none): A sentence or two of your own that visitors read where they choose a demo, up to 300 characters. For example, that it runs on a small free server.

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
