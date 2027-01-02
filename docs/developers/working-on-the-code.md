---
title: "Working on the code"
description: "Set it up, run it, test it, and every variable the tests and scripts read."
---

Set up a copy on your computer, change something, and check it. To put it on a server, see [Deployment](/docs/hosting/overview).

## What you need

| | |
|---|---|
| **Node** | 22.18 or later (`node -v`). The scripts and tests run TypeScript directly, which older versions can't |
| **npm** | The one that comes with Node. The lock file is npm's, so pnpm and bun aren't tested |
| **Chromium** | For the browser tests: `npx playwright install chromium`, once |
| **Docker** | Only for `npm run ci:local`, the full check before a pull request |

No database to install: SQLite comes with the packages, for Windows, macOS and Linux.

## Set up

```bash
git clone https://github.com/lovelacecreativeco/open-cinecheck.git
cd open-cinecheck
npm install --ignore-scripts
npm run dev
```

Open <http://localhost:5173/admin>. The first visit asks five questions and makes the first administrator.

`--ignore-scripts` is there because npm otherwise tries to compile the SQLite driver, although the package has it ready
made. Without a C++ compiler that attempt fails. If your system isn't one of the ready-made ones, install a compiler and
run plain `npm install`.

## Every day

| Command | What it does |
|---|---|
| `npm run dev` | The development server at port 5173. A saved file shows at once. `npm run dev -- --port 4173` picks another port |
| `npm run check` | Types, in TypeScript and Svelte. 0 errors and 0 warnings is the standard |
| `npm run lint` | Mistakes the types can’t see: a promise nobody waits for, a value never read, a list without keys. The rules, and why some are off, are in `eslint.config.js`. The first run takes a few minutes, later ones seconds |
| `npm test` | The unit tests |
| `npx vitest run tests/unit/rules.test.ts` | One test file |
| `npm run test:e2e` | Builds, then the browser tests |
| `npm run build` | The production build, in `build/` |
| `npm start` | Runs that build. Set `ORIGIN` to the address you open |
| `npm run verify` | Checks a database: nothing out twice, nothing booked past what is in service |
| `npm run ci:local` | Everything, on Linux, on both databases. Needs Docker |

**Your data** is in `data/` (never in git): the SQLite file `cinecheck.db`, and `secret.key`, which opens saved
passwords. To start over, stop the server and delete that folder. To keep several sets, start with another file:

```bash
DATABASE_PATH=data/try.db npm run dev
```

In PowerShell, set the variable first: `$env:DATABASE_PATH = 'data/try.db'`, then `npm run dev`.

**A change to the database** is a new file with the next number, like `043_phones.sql`, in both `migrations/sqlite` and
`migrations/postgres`, and the column in `src/lib/server/schema.ts`. Never change one that has run. They run when the server starts, so
restart it.

## Sample records

Two made-up programs, a rental house and a school, with people, gear and bookings. The scripts fill a **fresh** site: one
that still shows the setup page.

```bash
npm run build
ORIGIN=http://localhost:3000 DATABASE_PATH=data/sample.db npm start
```

Then, in a second terminal, one of:

```bash
node scripts/seed-rental.mjs http://localhost:3000
```

```bash
node scripts/seed-demo.mjs http://localhost:3000
node scripts/seed-plugins.mjs http://localhost:3000
```

Sign in at `/admin` as `owner@example.org` (rental) or `teacher@example.org` (school), password `correct horse battery`.
What each one contains is in [A test site](/docs/hosting/test-site).

## Environment variables

**All of them are private to the server.** There are no `PUBLIC_*` variables, and the code doesn't use SvelteKit's `$env`
modules: it reads `process.env`, so no value can end up in a page's script by accident.

**A `.env` file is read by Docker Compose, not by `npm run dev` or `npm start`.** To use one with Node:

```bash
node --env-file=.env start.mjs
```

You need none of them to develop. [Configuration](/docs/hosting/configuration) says what each one does and what it is when left
out. These are all of them.

| For | Variables |
|---|---|
| The server | `ORIGIN`, `HOST`, `PORT`, `BODY_SIZE_LIMIT`, `ADDRESS_HEADER`, `XFF_DEPTH`, `TZ`, `SOURCE_URL`, `SECRET_KEY` |
| The database | `DATABASE_PATH`, `DATABASE_URL`, `BACKUP_DIR`, `PG_POOL_MAX`, `MIGRATIONS_DIR`, `PG_MIGRATIONS_DIR` |
| Email | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_SECURITY`, `EMAIL_FROM` |
| Plugins and jobs | `PLUGIN_UPLOADS`, `PLUGIN_DIR`, `WEBHOOKS_ALLOW_HTTP`, `JOBS`, `SLOW_MS` |
| A demo server | `DEMO`, `DEMO_MINUTES`, `DEMO_VISITORS`, `DEMO_NOTE` |
| Stand-ins for tests | `STRIPE_API_URL`, `PAYPAL_API_URL`, `POSTMARK_API_URL`, `EMAILIT_API_URL`, `GOOGLE_AUTH_URL`, `GOOGLE_TOKEN_URL`, `GOOGLE_GMAIL_URL`, `MICROSOFT_LOGIN_URL`, `MICROSOFT_GRAPH_URL`, `SLACK_API_URL`, `TEAMS_API_URL`, `BRAVE_API_URL`, `PICTURES_TEST_ORIGIN` |
| The tests themselves | `TEST_PG`, `TEST_CACHE_DIR`, `CC_TEST_TMP`, `E2E_PG`, `E2E_PORT`, `E2E_STUB_PORT`, `E2E_DB`, `UPDATE_CONTRACT`, `UPDATE_DOCS`, `BENCH`, `LIVE_MODEL_URL`, `LIVE_MODEL` |
| The checks in `verify/` | `SEEDS`, `STEPS`, `MAX_STATES`, `MAX_DEPTH`, `CUSTODY_REMOVE`, `CUSTODY_BOOKINGS` |
| The docs | `DOCS_DIR` (where their repository is, when it isn't beside the app's) |
| The picture scripts | `ONLY`, `SHOTS_DIR`, `BARE` (a folder for the README's windows one by one, without the phone in front), `GEAR_PHOTOS`, `GALLERY_DATA`, `SAMPLES` (a folder to keep the filled samples in), `STAY` (leaves them running) |
| `npm run ci:local` | `GIT` (where the Git program is, when it isn't on the path); for two runs at once, `CI_LOCAL_NAME` and `CI_LOCAL_CPUS` (such as `4-7`). Words after `--` pick steps by name: `npm run ci:local -- Postgres` |

A new variable gets a line in [Configuration](/docs/hosting/configuration), in `.env.example` and in this table. A test checks that nothing the code
reads is missing here.

## Types and formatting

- **Types:** `strict` TypeScript, checked by `npm run check` (`svelte-check`). Plain `.ts` files that a script or a test
  runs with Node directly can't use syntax Node has to rewrite: no `enum`, no parameter properties, no `<T>value` casts.
- **Imports:** a file in `src/lib/server` or `src/plugins` names its neighbors with the ending (`./db.ts`), so Node can
  run it without the build. Routes and components use `$lib/…`.
- **Formatting:** `npm run lint` looks for mistakes, not looks, and no formatter is set up. Match the file you are in: tabs, single quotes, semicolons. The
  rest of the style is in [CONTRIBUTING.md](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/CONTRIBUTING.md).

## Tests

| Tests | Run |
|---|---|
| Unit, in `tests/unit` | `npm test` |
| Browser, in `tests/e2e` | `npm run test:e2e` |
| Rules that must always hold, in `verify` | `npx vitest run --config verify/vitest.config.ts` |

**Unit tests** each get a new, empty database. Some read these docs, so run them after changing a page here too.

**Browser tests** run one after another, in the order of their numbers, against one server and one database. The first
makes the administrator and a borrower that the later ones use, so a new file takes the next number. They check every page
with axe in light and dark at 320 px. The server command in `playwright.config.ts` is written for a Unix shell: on
Windows, run them with `npm run ci:local` or in WSL.

**Nothing outside is called.** Plugins that talk to a service are pointed at a stand-in with the variables above.

**On Postgres:** the three commands are at the end of [The database layer](/docs/developers/database#running-the-tests-on-postgres).

**Before a pull request:** `npm run ci:local`. It runs what `.github/workflows/test.yml` runs, in Docker, with your files as
they are now. The first run fetches Node, Postgres and Chromium; later ones start in seconds.

## Two repositories

| Repository | What is in it |
|---|---|
| [`open-cinecheck`](https://github.com/lovelacecreativeco/open-cinecheck) | The app, its tests, the README, and the two texts the app itself shows: the guides under Learn (`src/lib/guides`) and [the plugin contract](/docs/developers/plugin-contract) (`src/lib/plugin-api.md`) |
| `open-cinecheck-docs` | This site: every other page, and the pictures |

Keep them side by side in one folder. The app's tests then hold this site's pages to the code: an address, a form field, a
setting, a permission or a command that changed is named, with the page that still has it the old way. A docs folder
somewhere else is named by `DOCS_DIR`. Without it those tests are skipped and say so.

A change people would notice changes its page here too, as a second pull request.

## Files that are made from the code

A test fails when one of these no longer matches the code. The command writes it again, from the app's folder; read the
difference before you commit it.

| What | Made from | Command |
|---|---|---|
| [Spreadsheet columns](/docs/reference/spreadsheet-columns) | `src/lib/sheets.ts` | `UPDATE_DOCS=1 npx vitest run tests/unit/sheets.test.ts` |
| [Shared modules](/docs/developers/code/modules), [Server modules](/docs/developers/code/server-modules), [Shared components](/docs/developers/code/components) | The code and comments in `src/lib` | `node scripts/api-docs.ts` |
| [The REST API, address by address](/docs/developers/rest/) | What the API answers, run on made-up records | `UPDATE_DOCS=1 npx vitest run tests/unit/api-examples.test.ts` |
| `tests/api-contract.txt` | The API's own list | `UPDATE_CONTRACT=1 npx vitest run tests/unit/api-contract.test.ts` |
| `tests/workflow-words.txt` | The steps, boxes and choices a saved workflow holds | `UPDATE_CONTRACT=1 npx vitest run tests/unit/workflow-words.test.ts` |

A line that disappears from `tests/api-contract.txt` is a promise broken to someone's program, and one from
`tests/workflow-words.txt` breaks somebody's workflow. Additions are fine.

Each plugin's facts and settings, [every plugin setting](/docs/reference/settings) and [the permissions](/docs/reference/permissions)
are written by this site's own tools, `tools/plugins.mjs` and `tools/reference.mjs`.

## Pictures

**The README's** are taken by a script in the app's repository. It needs ImageMagick (`magick`):

```bash
npm run build
node scripts/readme-pictures.ts
```

It starts a rental house and a school on free ports with made-up records, takes every picture in `.github/readme/`, and
stops them again. `ONLY=gear,papers` takes just those.

**This site's** are taken by the docs repository's own tools, from three running copies of the app. Its README says how.

All of them are taken the same way, so they stay sharp:

- **Four of each:** a computer's window and a phone's, each in light and dark. Readers get the one that fits.
- **More dots than the page has:** two for each on a computer, three on a phone. A picture is never enlarged afterwards.
- **The whole window,** scrolled to the part the text is about.
- **WebP with nothing lost,** so small letters keep their edges.

**Photos on the gear:** `GEAR_PHOTOS=some/folder` puts a photo on each model that has one in that folder, named like the model:
`camcorder.jpg` for the Camcorder. Keep that folder outside the repository unless the photos are yours to give away. Without it the
gear wears the drawings in `samples/gear`.
