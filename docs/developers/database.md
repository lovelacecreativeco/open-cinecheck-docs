---
title: The database layer
description: "How SQLite and Postgres sit behind one store, and how custody is kept right."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/database.md
---

## Two databases, one store

CineCheck runs on **SQLite** (the default: one file, no server) or **Postgres** (`DATABASE_URL=postgres://…`).
Both sit behind one async store in `src/lib/server/db.ts`; nothing else opens a connection.

| Where it runs | Database | How it starts |
|---|---|---|
| Docker / Node, a laptop | SQLite file | `DATABASE_PATH=data/cinecheck.db` (the default) |
| A bigger install, a district | Postgres 16 (14 and later should work, but hasn't been tried) | `DATABASE_URL=postgres://user:password@host:5432/cinecheck` |

Every query is a Kysely `sql` template (parameters are always bound, never pasted into the text), compiled for
the store's dialect and run through four helpers: `all`, `get`, `run` and `immediate` (one transaction holding the
write lock). Each returns a promise. Inside `immediate`, every helper call on that store runs inside the open
transaction without being handed it (AsyncLocalStorage), so custody code reads like straight-line code.

- **SQLite:** better-sqlite3. Writes and transactions use one write connection behind an in-process queue and
  start with `BEGIN IMMEDIATE`, so other processes on the same file wait too. Plain reads use a second, read-only
  connection, so a page never sees another request's half-done transaction.
- **Postgres:** the `postgres` package. Every transaction first takes one advisory lock
  (`pg_advisory_xact_lock(4242)`): the same "one writer at a time" SQLite gives, so an availability check and its
  write can't interleave across connections or app processes. Counts come back as numbers. A per-model lock would
  be a later speed-up; a school never needs it.

**Write SQL both understand.** `lower(x)` to compare or sort without case (never `COLLATE NOCASE`),
`lower(x) LIKE lower(?)` to search, `CASE WHEN … THEN 1 ELSE 0 END` to count a condition (Postgres can't sum a
boolean), an alias on every subquery in `FROM`, no `group_concat`. A condition read back (`x IS NULL AS loose`) is
0/1 in SQLite and true/false in Postgres: test it for truth, never `=== 1`. An `INSERT` reports its new id either
way (`lastInsertRowid`; on Postgres the store adds `RETURNING *`).

**No Cloudflare D1**: its free tier's limits aren't worth it, and it has no interactive transactions,
which custody's check-then-write needs.

## Types and time

- Times are stored as **ISO 8601 UTC text** (`2026-12-04T17:00:00.000Z`). Text in that format sorts and compares
  correctly in both databases, so `pickup_at < ?` works without functions.
- Ids are `INTEGER PRIMARY KEY` (SQLite's rowid) or an identity column (Postgres).
- Booleans are `INTEGER` 0/1 in both.
- JSON (settings, terms) is `TEXT` read with `JSON.parse`; never queried inside.

## Custody: the invariants, and how each is held

The app must always know who has what. Each invariant is held by the database where SQL can, and by one
transaction where it can't.

1. **An item is out on at most one booking.** A partial unique index:
   ```sql
   CREATE UNIQUE INDEX assignments_one_open ON assignments(item_id) WHERE in_at IS NULL;
   ```
   A second open assignment for the same item fails at `INSERT`, whatever the code does.
2. **An assignment can't come back before it went out, and can't come back twice.**
   `CHECK (in_at IS NULL OR in_at >= out_at)`, and check-in is `UPDATE … SET in_at = ? WHERE id = ? AND in_at IS NULL`
   (zero rows changed = refused).
3. **Statuses are a closed list.** `CHECK (status IN (...))` on items and bookings.
4. **No model is booked past its in-service units for overlapping dates.** This one is not expressible as a
   constraint, so every write that adds demand (adding a line, changing dates, changing quantity) does
   *check then write* inside one `BEGIN IMMEDIATE` transaction:
   - read capacity (`items` in service with that model) and demand (lines of live bookings overlapping the
     range) — one query each;
   - compute the peak overlapping demand (a sweep, `src/lib/availability.ts`: overlapping
     bookings that don't overlap *each other* don't add up);
   - write the line only if `capacity − peak ≥ requested`.
   Gear that is out past its return time holds its units with no end until it is checked in, so nothing new is
   booked onto it.
   Counted stock and options ([Counted stock and options](/docs/catalog/counted-stock)) use the same transaction with an exact check instead of the sweep:
   capacity is on hand less in repair per option, and a model whose lines can say "any option" is checked by a
   search over how those lines split between options (`src/lib/stock.ts`), never per instant alone.
5. **Counted pieces out are a ledger, never a stored number.** `bulk_moves` rows (`out`, `back`, `missing`,
   `damaged`, each `CHECK (qty > 0)`); what is out is the sum. Counting back more than is out is refused in the same
   transaction, and the ledger check (`verifyLedger`) reports any line whose sum goes below zero, any counted gear
   out on a booking that isn't out, and more out than is on hand.

## Why one write lock

A plain transaction starts as a reader: two requests can both read "one camera left", then both write. On SQLite,
`BEGIN IMMEDIATE` takes the write lock **before the read**, so the check and the write are one serialized step:
the second booking waits (`busy_timeout`), then reads the first booking's line and is refused. On Postgres the
advisory lock does the same across connections and processes. The checks in `verify/` and the unit tests run
several processes against one database at once, on both, to show it.

## Durability and backups

SQLite: `journal_mode = WAL` with `synchronous = FULL`: a commit is on disk before the counter is told it
happened. With WAL the data lives in two files (`cinecheck.db` and `cinecheck.db-wal`) until a checkpoint, so never
back up by copying one file: use Settings → Download a backup, which writes one consistent copy with SQLite's
backup API. The server's own key, `secret.key` beside the database, isn't in that copy: keep one copy of it somewhere
safe (unless you set `SECRET_KEY`), since saved passwords and student IDs can't be read without it.

Postgres: back up with `pg_dump` (`pg_dump -Fc "$DATABASE_URL" > cinecheck.dump`), and restore with `pg_restore`.
On Postgres, Settings → Backup shows these two lines and a link here instead of a download.

## Running the tests on Postgres

Point the tests at a Postgres server they may create databases on (each test gets a new, empty one):

```bash
TEST_PG=postgres://postgres:password@localhost:5432/postgres npx vitest run
TEST_PG=postgres://postgres:password@localhost:5432/postgres npx vitest run --config verify/vitest.config.ts
E2E_PG=postgres://postgres:password@localhost:5432/postgres npm run test:e2e
```

The browser tests start their server with a Unix command: on Windows, run them in WSL or with `npm run ci:local`.

## Audit

`audit_log (at, staff_id, action, entity, entity_id, data)`: `data` is JSON with ids and counts only, never a
name, note or address.
