---
title: "How it is built"
description: "A map of the code: how a request is answered, where data is kept, and the rules that keep custody right."
---

A map of the code for anyone reading or changing it. For what the app does, start with the [README](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/README.md); for
every address and form, the [API reference](/docs/developers/code/pages-and-forms).

- [In one minute](#in-one-minute)
- [How pages are rendered](#how-pages-are-rendered)
- [The addresses](#the-addresses)
- [A request, from the door to the page](#a-request-from-the-door-to-the-page)
- [Data between browser and server](#data-between-browser-and-server)
- [Where state is kept](#where-state-is-kept)
- [The code, folder by folder](#the-code-folder-by-folder)
- [Core and plugins](#core-and-plugins)
- [The database](#the-database)
- [The rules that keep custody right](#the-rules-that-keep-custody-right)
- [Services outside](#services-outside)
- [Security and privacy](#security-and-privacy)

## In one minute

One Node process serves everything: the public pages, the staff pages, the API and the jobs that run each minute. It
keeps its data in one SQLite file, or in Postgres. There is no second service, queue or cache to run. Payment and mail
providers post back to `/in/<plugin>`, and a timer in the same process gives plugins their turn each minute.

```mermaid
flowchart TD
  people["Staff, visitors and customers"] --> app
  program["Programs and phone apps"] -->|"/api/v1"| app
  subgraph app["One Node process"]
    hook["hooks.server.ts"] --> routes["Pages, forms, endpoints"]
    routes --> core["Core: src/lib/server"]
    core <--> plugins["Plugins: src/plugins"]
  end
  core --> db[("SQLite file or Postgres")]
  plugins -->|"only what you set up"| outside["Stripe, Slack, email"]
```

| Part | What it is |
|---|---|
| Framework | SvelteKit 3 with Svelte 5, TypeScript, built by Vite 8 |
| Server | `@sveltejs/adapter-node`, output in `build/`; Node 22.18 or later |
| Database | Kysely `sql` templates over better-sqlite3 or the `postgres` package |
| Documents | pdf-lib for labels, invoices, quotes and signed records; qrcode for codes |
| Email | nodemailer for SMTP, or a plugin |
| Browser | No CSS framework, no component library, nothing fetched from another site |

## How pages are rendered

**Every page is rendered on the server, on every request.** No route sets `ssr`, `csr` or `prerender`, so SvelteKit's
defaults hold: the server sends finished HTML, then the page's script takes over in the browser. Nothing is prerendered,
because every page depends on who is asking or on the database.

**Pages work without JavaScript.** Every change is a plain HTML form. The script only makes it quicker: `use:enhance`
(the app's own, `$lib/enhance`) sends the form without reloading and leaves the page where it is, scan boxes keep the cursor, and charts load one after another.

**SvelteKit is set up** in [vite.config.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/vite.config.ts): the adapter (`adapter({ out: 'build' })`), the content security policy and the import names. `npm start` runs
[start.mjs](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/start.mjs), which allows uploads up to 25 MB and starts `build/index.js`. [Deployment](/docs/hosting/overview) has
the rest.

## The addresses

Staff pages are all under `/admin`. Everything else is public. The first part of each staff address is listed once, in
[src/lib/addresses.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/addresses.ts).

```mermaid
flowchart LR
  root["src/routes, with +layout and +error"]
  root --> home["/ : the home page"]
  root --> short["/[...short=short] : /gear, /cart, /account and other short addresses"]
  root --> pub["/pub/[plugin]/[key]/[...rest] : plugins' public pages"]
  root --> admin["/admin : everything staff use, below"]
  root --> g["/g/[code] : what a scanned label opens"]
  root --> api["/api/v1/[...path] : the API"]
  root --> in["/in/[plugin]/[key] : posts from providers"]
  root --> sso["/signin/with/[plugin] : Google and Microsoft"]
  root --> files["/logo, /theme.css, /pictures/[file], /robots.txt, /sitemap.xml, /healthz, /manifest.webmanifest, /app-icon"]
```

Under `/admin`:

```mermaid
flowchart LR
  admin["/admin : Home"]
  admin --> counter["bookings, scan, checkin, who, paper, kiosk"]
  admin --> catalog["models, items, kits, labels, borrowers"]
  admin --> bring["import, sheets"]
  admin --> settings["settings, with a layout of its own"]
  admin --> own["me, find, learn : your account, Find and the guides"]
  admin --> plug["/p/[plugin]/[[sub]] : plugins' staff pages"]
  admin --> open["signin and setup : open without signing in"]
```

| Kind | Where |
|---|---|
| 64 pages (`+page.svelte`) | [API reference](/docs/developers/code/pages-and-forms): what each one loads |
| 2 layouts | `src/routes/+layout.svelte` (the left bar, Find, footer) and `src/routes/admin/settings/+layout.svelte` (the settings menu) |
| 1 error page | `src/routes/+error.svelte`, for every address |
| 29 endpoints (`+server.ts`) | [API reference](/docs/developers/code/pages-and-forms#pages-forms-and-endpoints) |
| 52 pages with form actions | [API reference](/docs/developers/code/pages-and-forms#sending-a-form): each action, its fields and answers |

A plugin adds no route files. Its staff pages open at `/admin/p/<plugin>/<page>`, its public ones at `/pub/<plugin>/…` or
at a short address it names, like `/gear`.

## A request, from the door to the page

Every request goes through `handle` in [src/hooks.server.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/hooks.server.ts), in this order.

```mermaid
flowchart TD
  start(["Request"]) --> read{"Can the address be read?"}
  read -->|no| e400["400"]
  read -->|yes| cross{"A form sent from another site?"}
  cross -->|yes| e403["403, and says which address to open"]
  cross -->|no| moved{"A staff address from before /admin?"}
  moved -->|yes| r307["307 to the same page under /admin"]
  moved -->|no| session["Read cc_session: who is it, and what may they do"]
  session --> kiosk{"Is this screen locked as a kiosk?"}
  kiosk -->|"yes, another page"| r303k["303 back to the kiosk's page"]
  kiosk -->|"no, or its own page"| gate{"gate(): what does the address need?"}
  gate -->|"no administrator yet"| setup["303 to /admin/setup"]
  gate -->|"staff page, nobody signed in"| signin["303 to /admin/signin?next=…"]
  gate -->|"their role doesn't allow it"| refuse["403"]
  gate -->|open| route["The route: load, action or endpoint"]
  route --> headers["Add the security headers"]
  headers --> done(["Answer"])
```

- **Who is asking** ends up in `event.locals.staff`: the person, their role and their permissions, or `null`. A kiosk's
  page is in `event.locals.kiosk`. Both types are in [src/app.d.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/app.d.ts).
- **What a page needs** is decided by two pure functions in [src/lib/permissions.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/permissions.ts):
  `routePermission` names the permission for an address and action, `gate` turns it into an answer.
- **Each action checks again** with `requirePerm`, so a mistake in one place doesn't open a page.
- **Three entrances don't use the staff sign-in.** `/api/v1` takes a key or an app's token, `/in/…` a provider's
  signature, `/pub/…` a private link.

At start, before the first request, the same file opens the database, runs its migrations, loads the server's own key and
starts the minute timer.

## Data between browser and server

```mermaid
sequenceDiagram
  participant B as Browser
  participant H as hooks.server.ts
  participant P as +page.server.ts
  participant L as src/lib/server
  participant D as Database
  B->>H: GET /admin/bookings/12
  H->>P: load, with locals.staff
  P->>L: read the booking, its lines and what plugins add
  L->>D: SELECT
  P-->>B: HTML with the data in it
  B->>H: POST ?/scan with the code
  H->>P: actions.scan
  P->>L: scan the item out
  L->>D: one transaction: read, decide, write
  alt it may go out
    P-->>B: what went out
  else it may not
    P-->>B: the reason, in words
  end
  B->>P: load again, so the page shows what is saved
```

- **Reading** happens in `load`. A page never fetches its own data afterwards, with three exceptions: a chart its page left
  for later (`src/lib/components/Later.svelte`), the price on the new booking page, and the live list of the Tags plugin.
- **Writing** happens in a form action. A mistake answers `fail(400, …)` with the message beside its field and what was
  typed. A success redirects or answers in place.
- **The API** is another door to the same functions. It has no rules of its own, so a booking refused on the page is
  refused there too. See [the API](/docs/developers/api).

## Where state is kept

| What | Where, and why |
|---|---|
| Everything on the record | The database. One truth, for every screen |
| What a list shows: search, filters, how many rows | The address (`?q=`, `?more=75`). It works without JavaScript, and Back, reload and a sent link bring the same page |
| Who is signed in, a kiosk's lock | The `sessions` table; the cookie `cc_session` holds only a random token. Deleting a cookie never lifts a lock, and signing someone out works at once |
| A person's choice on one device | Cookies: `cc_scheme` (light or dark), `cc_bar` (names in the left bar), `cc_menu` (what is folded open or shut in the menu), `rows` (rows at a time), `cc_labels` (the sheet or roll labels were last printed on). The server draws the page right the first time |
| Small habits of one browser | `localStorage`: which boxes are folded, the scan sound, the reader in use. Only the browser needs them |
| What is being typed or shown right now | Svelte runes in the component: `$state`, `$derived`, `$effect`. It ends with the page |

There are **no Svelte stores** and no shared client state. `$app/state` gives a component the current page; everything
else arrives as props.

## The code, folder by folder

```
src/
  hooks.server.ts            every request: sign-in, roles, kiosks, security headers
  lib/
    plugin-api.ts            the types a plugin is written against (the source of truth for the contract)
    addresses.ts             where staff pages live, and how an address is read
    permissions.ts           pure: what each role may do, and what each page needs
    availability.ts          pure: how many of something are free over a time span
    custody-rules.ts         pure: may this booking, scan out or scan in go ahead, and what status follows
    stock.ts                 pure: counted stock and options, and the search that splits "any option" lines
    sheets.ts, csv.ts        pure: the spreadsheet columns, and reading and writing CSV
    item-code.ts             the six-character label codes with a check character
    components/              shared Svelte components; the small building blocks are in components/ui
    server/
      db.ts, schema.ts       the one store: SQLite or Postgres, transactions, migrations, the audit log
      custody.ts             bookings, availability, scan out, scan in: reads facts, asks custody-rules, writes
      plugins.ts             the plugin host: installs, migrations, hooks, pages, jobs
      plugin-core.ts         ctx.core: what plugins may call in the core
      auth.ts, secrets.ts    staff sign-in and sessions; encrypted settings
  plugins/<id>/              one folder per plugin; registry.ts lists them, components.ts maps their Svelte pages
  params.ts                  which addresses a plugin may have as a short one
  routes/                    the core's pages and endpoints
migrations/                  sqlite and postgres: the core's schema, one numbered file per change, the same in both
examples/plugins/            a plugin you can upload, as a worked example
scripts/                     samples, pictures for these pages, all of CI on your own computer
tests/unit, tests/e2e        unit tests and browser tests
verify/                      the rules that must always hold, and the checks that prove them
```

A file in `src/lib` that is marked *pure* reads nothing and writes nothing, so it can be tested without a database. What each file
exports is listed in [Shared modules](/docs/developers/code/modules), [Server modules](/docs/developers/code/server-modules) and
[Shared components](/docs/developers/code/components).

## Core and plugins

The **core** is the asset register and the custody loop: gear, borrowers, bookings, availability, scan out, scan in,
labels, spreadsheets, setup and settings. Everything else is one of the 60 **plugins** an administrator installs with one
press. What belongs where is decided by the test in [What is core, what is a plugin](/docs/developers/core-and-plugins).

The core never asks for a plugin by name. It asks every installed plugin the same question ("may this go out?", "what do
you add to this page?") and acts on the answers. A test holds this rule. The whole contract is in
[The plugin contract](/docs/developers/plugin-contract); where to change what is in [Made to be extended](/docs/developers/extending).

## The database

Every table, grouped by what it is for. The types are in [src/lib/server/schema.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/schema.ts), the SQL in
`migrations/`, and how transactions work in [The database layer](/docs/developers/database).

```mermaid
erDiagram
  borrowers ||--o{ bookings : "borrow"
  bookings ||--o{ booking_lines : "ask for"
  models ||--o{ booking_lines : "of a model"
  kit_models ||--o{ booking_lines : "or a kit"
  booking_lines ||--o{ assignments : "filled by"
  items ||--o{ assignments : "go out as"
  booking_lines ||--o{ bulk_moves : "or by count"
  categories ||--o{ models : "group"
  models ||--o{ items : "are"
  models ||--o{ model_options : "come in"
  kit_models ||--o{ kits : "are"
  kits ||--o{ items : "hold"
  locations ||--o{ items : "keep"
  roles ||--o{ staff : "allow"
  staff ||--o{ sessions : "sign in"
```

| Group | Tables |
|---|---|
| Gear | `categories`, `models`, `model_options`, `items`, `item_codes`, `kit_models`, `kits`, `kit_codes`, `locations`, `model_pictures` |
| People | `borrowers`, `borrower_groups` |
| Custody | `bookings`, `booking_lines`, `assignments` (one item out, and back), `bulk_moves` (counted stock out, and back), `held_scans` (gear set aside before a pickup, and scans that wait for a signature) |
| Staff | `staff`, `roles`, `sessions`, `app_codes` |
| Settings | `settings`, `rules`, `custom_fields`, `record_fields`, `plugin_state`, `setup_proposals` |
| Spreadsheets | `imports`, `sheet_checks`, `sheet_matches` |
| Email | `email_log` (what became of each), `email_outbox` (the words of those waiting, encrypted), `auto_emails` (switches and words), `auto_email_runs` (what each was sent about) |
| History | `audit_log`, `deleted_records`, `job_runs`, `_migrations` |

A plugin keeps its own tables, named `p_<plugin>_…`, and makes them when it is installed.

## The rules that keep custody right

1. **Decide first, then write.** A custody step reads the facts inside one transaction, asks a pure function in
   `custody-rules.ts` or `stock.ts` whether it may go ahead, then writes. `verify/custody.mjs` tries every order of steps
   on those functions, and `verify/db-invariants.test.ts` runs the real database steps at random.
2. **One writer at a time.** Every write that books or moves gear runs under `BEGIN IMMEDIATE` on SQLite, or behind one
   advisory lock on Postgres. A check and its write can't be split by another, even from a second process. The database
   itself also refuses to have one item out twice.
3. **Counted stock is a ledger.** How many are out is never a stored number: it is the sum of the `bulk_moves` rows
   ([Counted stock](/docs/catalog/counted-stock)).
4. **Plugins can refuse, never change custody.** `beforeBooking` and `beforeCheckout` run inside the transaction and may
   say no with a reason. The `after…` hooks run once it is saved and can never undo it.

## Services outside

Nothing is contacted until an administrator sets it up, with their own account and key. Keys are encrypted in the
database.

| Service, and its plugin | What for |
|---|---|
| Your SMTP server<br>core (`email.ts`) | Email |
| Postmark, EmailIt<br>`postmark`, `emailit` | Email through their API |
| Google<br>`google` | Sign-in; one Gmail mailbox for the program and people's own, if you allow it. Back to `/signin/with/google/back` |
| Microsoft Entra ID<br>`microsoft` | Sign-in; one Outlook mailbox for the program and people's own, if you allow it. Back to `/signin/with/microsoft/back` |
| People's own mail services<br>`mailbox` | Reading (IMAP) and sending (SMTP) somebody's own email, from the server they connected |
| Stripe<br>`stripe` | Paying an invoice on Stripe's page. Back to `/in/stripe/return`; signed posts to `/in/stripe/events` |
| PayPal<br>`paypal` | Paying an invoice on PayPal's page. Back to `/in/paypal/return` |
| Slack<br>`slack` | Alerts in a channel |
| Microsoft Teams<br>`teams` | Alerts in a channel |
| Any address you add<br>`webhooks` | Signed JSON when something happens |
| Brave Search or your SearXNG<br>`picture-search` | Finding a picture of gear |
| Any OpenAI-style model address<br>`assistant` | Drafting a booking from an email or a note |

An AI assistant connects the other way: the app answers it at `/api/v1/mcp` ([AI assistants (MCP)](/docs/developers/mcp)).

## Security and privacy

- **Passwords** are stored as scrypt hashes. A hash made at an older cost is made again at the next good sign-in.
- **Forms** are taken only from the app's own address (`ORIGIN`), and the Content Security Policy allows no inline script.
  [Deployment](/docs/hosting/overview) lists the headers.
- **Keys typed into Settings** are encrypted with `SECRET_KEY`. Without one, on SQLite, the server makes a key and keeps it in
  `secret.key` beside the database. They are never shown again.
- **The audit log** holds ids and counts, never a note, a message, a contact detail or a secret.
- **What is kept about people**, by the core and by each plugin, is in [What it keeps about people](/docs/hosting/privacy).

Next: [set up a copy to work on](/docs/developers/working-on-the-code), or [the conventions a change follows](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/CONTRIBUTING.md).
