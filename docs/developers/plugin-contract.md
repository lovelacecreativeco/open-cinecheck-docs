---
title: The plugin contract
description: Every hook, page block and service a plugin can use.
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/plugins.md
---

CineCheck's core does checkouts: items, models, kits, borrowers, bookings, scan out, scan in, who has what,
labels and setup. Everything else (rooms, lab check-in, time tracking, production numbers, agreements…) is a
**plugin**, installed with one press under **Settings → Plugins**. The plugins listed below ship with the app.
An administrator can also **upload their own** plugin file, if the server's owner allows it (see "Write your own").
Nothing is ever downloaded: no marketplace, no code fetched at run time.

Why it is built this way, and which part to use for what you want to change: [extending.md](/developers/extending).

## Rules

1. **The core never imports a plugin.** Plugins import types from `src/lib/plugin-api.ts`. The app's entry
   (`src/hooks.server.ts`) hands the build's list (`src/plugins/registry.ts`, `PLUGINS`) to the host with
   `setPluginSource(() => PLUGINS)`; the host (`src/lib/server/plugins.ts`) is the only core module that calls a
   plugin. With no source set (unit tests of the core) every hook is a no-op.
2. **A plugin is a folder** under `src/plugins/<id>/`:
   - `index.ts` exports its `Plugin` object (below), including its migrations as plain SQL strings;
   - `Page.svelte` (optional) draws its page; `src/plugins/components.ts` maps `<id>` to it.
   Its pages are served at `/admin/p/<id>` and `/admin/p/<id>/<sub>` (a plugin writes `/p/<id>`, and the app adds `/admin`)
   by the core's route `src/routes/admin/p/[plugin]/[[sub]]`, which
   404s while it is off. Most pages are **data** ("blocks", below) that the core draws; a page that blocks can't draw
   (the signature pad) may have a Svelte component instead.
3. **Switched off means invisible and inert.** Its menu entries, page and hooks are skipped. Its tables stay
   (switching it on again keeps its data).
4. **Hooks can refuse, never change custody.** `beforeCheckout` returns `{ ok: false, reason }` to stop a
   checkout; the reason is shown to staff as it is. Hooks may not write `assignments`, `bookings` or `items`.
5. **Everything is awaited, and hooks get `ctx.db`**, a small handle (`all`, `get`, `run` with `?` parameters, and
   `dialect()`) on the same connection, SQLite or Postgres. `beforeCheckout` and `availabilityRules` run **inside the core's BEGIN IMMEDIATE
   transaction**, so what they read is consistent with the custody write and a refusal leaves nothing behind.
   So does `beforeBooking`. `afterBooking`, `afterCheckout`, `afterCheckin` and `afterCancel` run **after commit**
   (inside a nested transaction, after the outermost one commits; never after a rollback); a throw there is logged
   and never undoes anything.
6. **Parameters, always.** Values go in `?` parameters; table names are fixed strings prefixed `p_<id>_`.
7. **Audit with ids and counts only** (the host audits `plugin_on` / `plugin_off` itself).
8. **Reach the core through `ctx.core`**, never by importing `src/lib/server`: `borrowers()`, `staff()`,
   `booking(id)`, `createBooking(...)` (the core's own availability checks), `transferBooking(id, to)`,
   `installed()`, `transaction(fn)` (one write transaction: a check and its write can't interleave),
   `sendEmail({ …, attachments })`, `emailReady()`, `contactLines()` (the program's address and phone lines from Settings → Documents), `audit(...)`, `document(spec)` (a PDF, see Documents),
   `cancelBooking(id)` (by the core's rules), `itemValues(itemIds)` (what items are worth: each one's own Value, else its model's, both core fields; then plugins that answer the `itemValues` hook for the rest), `modelValues(modelIds)` (the same per piece of a counted model: its Value, then the `modelValues` hook), `available({ modelId | kitModelId, optionId?, from, to, borrowerId? })` (how many are free for those times, by the count booking uses), `labelsPdf({ items, kits }, format)` (labels as a PDF, the same layouts as Labels; `format` is `sheet30`, `roll2x1` or a plugin stock's id), `labelFormats()` and `labelTestPdf(format)` (see Label stocks), `modelPictures({ modelIds, kitModelIds })` (the main picture of each model and kit model, `{ src, alt, w, h, count }` by id: the core's pictures of gear, which the Storefront and its kiosk show when a product has no picture of its own), `pluginEvents()`, payments (`payWays`, `startPayment`, `paymentReceived`), `kioskModes()` (every plugin's kiosk choices, see Kiosk pages), `inboxes()`/`readInbox()`, `seal`/`unseal`, and the two optional service writes below (`setServiceStatus`, `moveCounted`).
9. **Roles.** `ctx.staffRole` is `admin` or `staff`. A page with `admin: true` is for administrators only; actions
   named in a page's `adminActions` are refused for anyone else by the core before the plugin runs.
10. **Money is whole cents, read and shown by one pair of functions** (`src/lib/money.ts`, pure, unit-tested):
    `parseMoney(text, maxCents?)` reads what a person types (a decimal point or comma, thousands as commas, points, spaces
    or apostrophes, a symbol or code before or after: "12,50", "€85,00", "1 234,56", "1,234.56") and refuses anything
    else; `formatMoney(cents, currency)` shows it in that currency. A plugin that takes or shows money uses these, with
    the program's currency (Pricing's `rates` service answers it), never its own parser or a written "$".

## The interface

The source of truth is `src/lib/plugin-api.ts`. In short:

```ts
interface Plugin {
  id: string; name: string; description: string; version: number;
  migrations: Array<{ name: string; sql: string; postgres?: string }>; // run once each, in order, when first switched on
  settings?: SettingField[];                          // a form on its page under Settings → Plugins (text, textarea, number, boolean, monthday, secret; text with `options` is a select; `required: true` on a setting it can't work without, so Install says what to add and its card shows it until filled (with `showWhen`, only while it shows); a number with `decimals: N` refuses more places than N in words, never rounds them away; `showWhen: { field, value }` on one that is only of use while another setting has that value)
  menu?: MenuEntry[];                                 // { label, href: '/p/<id>…' }, shown while on
  events?: Array<{ type: string; label: string; actions: string[] }>; // offered by Webhooks as "<id>.<type>" (see Events)
  fields?: RecordField[];                             // values on models, kit models, items or borrowers (see Record fields)
  pages?: Record<string, PluginPage>;                 // '' is /p/<id>, 'sign' is /p/<id>/sign
  kioskModes?: KioskMode[];                           // choices it offers a kiosk's start screen (see Kiosk pages)
  hooks?: {
    // Each may be async (return a promise); the host awaits it.
    // ctx (HookContext): db, core, settings, now, staffId, zone, and (optional) terms (the program's wording) and program (its name)
    beforeBooking?(ctx: HookContext, e: NewBookingEvent): HookResult;      // { borrowerId, pickupAt, returnAt, lines, byScan }; inside the transaction
    afterBooking?(ctx: HookContext, e: BookingEvent): void;                // after commit
    beforeCheckout?(ctx: HookContext, e: CheckoutEvent): HookResult;
    afterCheckout?(ctx: HookContext, e: OutEvent): void;                   // after commit, once per item: { bookingId, borrowerId, itemId, itemCode, modelId, kitId, optionId? }; counted stock: once per count, itemId 0 and qty
    afterCancel?(ctx: HookContext, e: BookingEvent): void;                 // after commit (cancelled by staff, or dropped empty)
    beforeTransfer?(ctx: HookContext, e: TransferEvent): HookResult; // { bookingId, fromBorrowerId, toBorrowerId, gearOut }
    afterCheckin?(ctx: HookContext, e: CheckinEvent): void;
    availabilityRules?(ctx: HookContext, e: AvailabilityEvent): number | null; // a cap; can only lower; e.borrowerId when known
    stockSupply?(ctx: HookContext, e: { modelId: number }): StockSupply[];    // stock lent for set dates (see Stock lent for a time)
    labelFormats?(ctx: HookContext): { stocks: LabelStock[]; manage?: { label, href } }; // read-only (see Label stocks)
    pdfSections?(ctx: HookContext, e: { kind: string; ref: number | null; fill: Record<string, string> }): Array<{ heading?: string; text: string }>; // read-only
    latestReturn?(ctx: HookContext, e: { bookingId: number }): { at: string; reason: string } | null; // read-only
    bookingNotices?(ctx: HookContext, e: BookingEvent): PluginNotice[];        // read-only
    bookingPrice?(ctx: HookContext, e: PriceAsk): BookingPrice | null;         // read-only: rates and a running total on New booking
    gearSets?(ctx: HookContext): GearSet[];                                    // read-only: gear offered under one name on New booking (see Gear sets)
    gearSetsBooked?(ctx: HookContext, e: { bookingId: number; sets: Array<{ id: number; qty: number; parts: GearSetPart[] }> }): void; // inside the booking's transaction
    problemLink?(ctx: HookContext, e: { itemId: number; itemCode: string; bookingId: number | null }): BlockLink | null; // read-only: where "Came back damaged?" goes
    lateGrace?(ctx: HookContext): number;                                      // read-only: minutes past the return time before a scan back says "Late"
    bookingLinks?(ctx: HookContext, e: BookingEvent): BlockLink[];             // read-only
    recordLinks?(ctx: HookContext, e: { kind: 'item' | 'kit'; id: number; code: string }): BlockLink[]; // read-only: buttons on an item's or a kit's page
    scanLinks?(ctx: HookContext, e: { found: 'item' | 'kit' | null; id: number | null; code: string; tag: 'nfc' | 'rfid' | null; may: (permission: string) => boolean }): BlockLink[]; // read-only: buttons under an answer at Scan that wasn't a check-in
    beforeScan?(ctx: HookContext, e: { way: 'out' | 'in'; bookingId: number | null; found: 'item' | 'kit'; id: number; code: string; tag: 'nfc' | 'rfid' }): { verdict: string; message: string; list?: BlockLink } | null; // read-only: stop a tag that only says the gear is near
    pictureSearch?(ctx: HookContext, e: { words: string }): { from: string; results?: { title: string; page: string; image: string; thumb?: string; w?: number; h?: number }[]; problem?: string } | null; // pictures of gear on the web, for a model's page
    groupField?(ctx: HookContext): { label: string; hint: string; names: string[] } | null; // read-only: the group box on a person's form
    afterGroup?(ctx: HookContext, e: { borrowerIds: number[]; group: string }): void; // staff set a person's group by hand
    borrowerNotices?(ctx: HookContext, e: BorrowerEvent): PluginNotice[];      // read-only
    waiting?(ctx: HookContext & { staffRole: 'admin' | 'staff' }): Waiting | null; // read-only
    tick?(ctx: HookContext): void;                                             // about once a minute
    paymentReceived?(ctx: HookContext, e: PaymentEvent): void;
    billTo?(ctx: HookContext, e: { kind: string; ref: number; borrowerId: number }): { party?: { label?: string; lines: string[] }; action?: PluginAction } | null; // read-only (see Documents)
    beforeBookingChange?(ctx: HookContext, e: { bookingId: number; what: 'lines' | 'return' | 'pickup'; returnAt?: Date; line?: { modelId, optionId, kitModelId, from, to } }): HookResult; // inside the core's transaction
    extraCharges?(ctx: HookContext, e: { bookingId: number }): Array<{ label: string; qty: number; unitCents: number }>; // read-only
    bookingCosts?(ctx: HookContext, e: { bookingIds: number[] }): Array<{ bookingId: number; label: string; cents: number }>; // read-only
  };
  email?: EmailProvider;                              // a way to send the program's email (Settings → Email)
  payments?: PaymentProvider;                         // a Pay button on invoices (Pricing)
  signIn?: SignInProvider;                            // a "Sign in with …" button for staff
  inbox?: InboxProvider;                              // a mailbox the program can read
  public?: Record<string, PublicPage>;                // pages anyone with the link opens, at /pub/<id>/<key>/<rest>; `index: true` for a shop window (see Pages people find)
  sitemap?(ctx: PublicContext): Array<{ path: string; lastmod?: string }>; // indexable addresses for /sitemap.xml: under /pub/<id>/, or its own short ones
  addresses?: Record<string, string>;                 // short addresses for its public pages: { '/gear': 'shop' } (see The program's front)
  siteMenu?(ctx: PublicContext): SiteLink[];          // its links in the menu of the home page and of those pages
  home?(ctx: PublicContext): HomePart | null;         // what it adds to the program's home page
  indexFiles?: string[];                              // publicFiles keys search engines may fetch (product photos)
  provides?: Record<string, (ctx: HookContext, args: unknown) => unknown>; // services other plugins call through core.use(<id>, name, args)
  incoming?: Record<string, IncomingHandler>;         // posts from other services, at /in/<id>/<key>
  category?: string; bestFor?: PluginAudience[]; icon?: PluginIcon; adds?: string[];  // for its row and page on Settings → Plugins
  worksWith?: Array<{ id: string; line: string }>;  // partners, and what changes with both on
  files?: Record<string, { admin?: boolean; make(ctx: PageContext): PluginFileOut }>;       // /p/<id>/files/<name>, staff only (`missing`: a 404 in words; a picture: `cache: 'private'`)
  publicFiles?: Record<string, (ctx: PublicContext) => PluginFileOut | { missing: true }>; // /pub/<id>/files/<key>/<rest>, anyone with the link (a picture: `cache: 'long'`)
}
interface HookContext { db: PluginDb; core: CoreApi; settings: Record<string, unknown>; now: Date; staffId: number | null; zone: string }
interface MenuEntry { label: string; href: `/p/${string}`; admin?: boolean; group?: MenuGroup; icon?: PluginIcon }
interface Waiting { count: number; label: string; href: `/p/${string}` }
interface PluginDb {                                  // every call is awaited; `?` parameters, never values in the text
  all<T>(sql: string, ...params: unknown[]): Promise<T[]>;
  get<T>(sql: string, ...params: unknown[]): Promise<T | undefined>;
  run(sql: string, ...params: unknown[]): Promise<{ changes: number; lastInsertRowid: number }>;
  dialect(): Promise<'sqlite' | 'postgres'>;
}
type HookResult = { ok: true } | { ok: false; reason: string; hold?: boolean; action?: { label: string; href: string }; field?: 'pickup' | 'return' };
interface PluginNotice { tone: 'ok' | 'info' | 'warn' | 'error'; title: string; text?: string; action?: { label: string; href: string } }
interface PluginPage {
  load?(ctx: PageContext): Record<string, unknown> | Promise<…>;   // PageContext: db, url, settings, staffId, terms, zone, now, rowsAtATime (rows a long list shows at a time; tables are cut for you), program (the program's name; optional)
  actions?: Record<string, (ctx: PageContext & { form: FormData }) => Record<string, unknown> | Promise<…>>;
}
```

- **The database may be SQLite or Postgres.** Write SQL both understand (see `database.md`: `lower(x)` rather than
  `COLLATE NOCASE`, `lower(x) LIKE lower(?)`, ISO text for times). A migration's `sql` runs on both unless it gives
  a `postgres` text too; give one when the two differ (an id that numbers itself, triggers). The agreement plugins'
  `agreement-kit.ts` has `idColumn(d)` and append-only triggers for each.
- Inside a hook, `ctx.db` runs inside the core's open transaction, so a hook's reads see the scan being made.
- `beforeCheckout` is called once per item inside the checkout transaction, including each item of a kit scanned
  out by its label. A refusal rolls the whole scan back.
- **A refusal that only waits** (`hold: true`, say for a signature) keeps the scanned label on the booking under
  "Waiting to go out". Once the wait is over, staff press one button and each waiting label is scanned again, in
  its own transaction, through every check. A plain refusal (no `hold`) beats a wait. `action` is a same-app link
  shown as a button beside the refusal ("Sign now").
- `beforeTransfer` is asked before a live booking passes to another borrower (Equipment handoff), inside the same
  transaction. Use it for a rule about the person (User agreement holds it while `gearOut` and the new borrower
  hasn't signed); a refusal or hold leaves the booking with the first borrower. A rule about the booking itself is
  asked again afterwards in the usual way (the checkout agreement goes stale and asks them to sign).
- An action's answer may carry `action: { label, href }` (a same-app link), drawn beside its message: the way to fix a
  refusal, such as "Sign now".
- `availabilityRules` results are combined with `Math.min` over the core's own figure. `e.borrowerId` is the person
  when it is known (a booking being made or changed), so a rule can be per person; it is `null` on the plain catalog.
- `stockSupply` (optional; nothing changes while no plugin answers it) is stock lent for a time, such as a
  subrental: `{ key, qty, optionId, start, end, itemIds }` for a labeled model. See **Stock lent for a time** below.
- `beforeBooking` is asked inside the booking's transaction, before anything is written. Every plugin is asked, after
  the core's own rules (Settings → Rules, [rules.md](/settings/rules)), and every refusal is listed with the plugin's name (a
  hold means nothing here); its reason is shown as it is. Staff holding `allow_once` may make the booking anyway, with
  a reason that is kept on record, so a refusal here is a rule, not a lock. A refusal about a time gives `field: 'pickup'` or
  `field: 'return'`, and the booking form shows it under that box instead of over the gear list (Opening hours does).
  The worked example is `src/plugins/borrowing-limits`.
- Notices are shown on the booking and borrower pages, run through the program's wording (Settings → Wording).
  Warn and error notices lead the page; ok and info ones sit in the side column.
- A page action may return `{ redirect: '/path' }`; only a path inside this app is followed.
- `latestReturn` is read whenever a booking's return time changes: a later time than the one it gives is refused
  with its `reason`. `null` means no limit.
- `lateGrace` answers how many minutes past the return time gear may come back before it is late (Pricing's grace
  period), so the answer to a scan and the late fee agree. The longest answer counts.
- `bookingLinks` adds same-app links to a booking's page ("Pass it to someone else"). With `beside: 'checkout'` or
  `'checkin'` the link stands beside that scan box while it shows: for another way to do the same thing ("Read tags to
  check in").
- `recordLinks` adds same-app links to an item's or a kit's page (Tags: “Add a tag”), beside “Print its label”.
- `scanLinks` adds same-app links under an answer at Scan that wasn't a check-in: a case with nothing out (Tags: “Read this
  case”) or a number on nothing (`found` is null, and `tag` says what kind of tag it reads as). Ask `may` before offering what
  the person can't do.
- `beforeScan` is asked when a tag's number (never a label, never a tap that only opens a page) is about to check gear out or in
  from a scan box, or by a program's one scan. Answer `{ verdict, message, list? }` to stop it: nothing is done, and `list`
  is the link to where these numbers are looked at together; the scan box adds them after `heard=`. Tags stops an RFID
  reader's tags this way, since a reader hears the next shelf too. `null` lets the scan through.
- `pictureSearch` looks for pictures of gear for a model's page. Answer `from` (where you look, "Brave") with `results`, or a
  `problem` in words; `null` while you aren't set up. With no `words` the page only asks whether to offer the search: answer
  `from` and look for nothing. Say where the pictures are and no more: the core fetches them, from public addresses only, and
  keeps the one somebody picks ([pictures.md](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/pictures.md)). The first answer is used.
- `beforeBookingChange` is asked inside the core's transaction before a booking's gear lines change (`what:
  'lines'`: adding, lowering or scanning out more than booked, with `line` the gear and its number `from` and `to`: Packages refuses to take a package apart) or its return time moves (`what: 'return'`, with `returnAt` the new time: Opening hours refuses one when the room is closed) or a reservation for a later day is handed over now (`what:
  'pickup'`: its pickup moves to now). The first
  `{ ok: false, reason }` refuses the change with `reason` shown to staff; a plugin that throws refuses it too, in
  words. Projects uses it for Close and lock. Leave it out and nothing changes.
- `bookingPrice` puts prices on New booking: given who, when and how many of each thing, answer words ready to show
  (`{ rates: { <key>: '$45.00 a day' }, total: '$312.00', text: 'for 3 days', note: '' }`). It is asked again each time
  one of them changes, so keep it quick. The first plugin that answers is shown; with none, the page has no prices.
- `gearSets` offers gear under one name on New booking (Packages): `{ id, name, line, parts: [{ modelId, optionId,
  kitModelId, name, qty }] }`. The first plugin that answers is used. Chosen, a set's gear becomes ordinary booking
  lines, checked together with everything else asked for, and `gearSetsBooked` is told inside the same transaction
  which sets are on the booking and with what gear: keep it, or throw to undo the booking. Another plugin books sets
  with `core.createBooking({ …, sets: [{ id, qty }] })`. `bookingPrice` is given a set as a row with `setId`.
- `groupField` and `afterGroup` are for a plugin that keeps the groups people belong to (the CRM's companies, where
  people are called customers): the first gives the box on a person's form its label, hint and suggestions, the second
  hears when staff set it. An import or a web order never calls `afterGroup`: nobody on staff said yes to it.
- `extraCharges` adds billable lines that aren't gear to a booking (a technician day). Pricing reads them through
  `core.extraCharges(bookingId)` and puts them on the booking's first invoice (as automatic `service` lines, so
  Recalculate makes them again) and on a quote made from the booking. Whole quantities and integer cents only:
  label up to 200 characters, quantity 1 to 9,999, at most 50 a booking; anything else is dropped. Without Pricing
  nothing reads them.
- `bookingCosts` says what a booking costs the program beyond its own gear (a subrental, a courier), for job
  results: `core.bookingCosts(bookingIds)` answers each plugin's lines for the ids asked, integer cents only. This is
  the point a subrentals plugin plugs into: answer `{ bookingId, label, cents }` for the bookings it filled and
  Projects counts them as costs, by job, with no change to Projects.
- `waiting` says what waits for the signed-in person (requests for an administrator to decide). Its `count` is
  shown on Today before its `label` ("1" then "production to approve": don't put the number in the label too),
  and beside the menu link whose `href` is the same address. Return `null` when nothing waits.
- `ctx.core` (in hooks and pages) is what the core lets a plugin do through its own checks, never around them:
  `borrowers()`, `staff()`, `booking(id)`, `createBooking(…)`, `transferBooking(id, to)`, `installed()` (the ids
  switched on now) and `transaction(fn)`, one transaction holding the write lock, so a check and the write that
  depends on it (two shifts or two room bookings that mustn't overlap) can't interleave with anyone else's. Also
  `seal(text)`, `unseal(v)` and `secretsProblem()` (keep a key or a secret encrypted with the server's
  `SECRET_KEY`), `sendEmail({ to, subject, text, kind })` (through Settings → Email; off until it is set up, never
  throws) and `audit(action, entity, id, data)` (ids, counts and short codes only: Webhooks posts audit entries).
  `available({ modelId, from, to, borrowerId })` (or `kitModelId`) answers how many are free from `from` to `to` by
  the same count a booking is checked against: in-service stock, less live bookings and overdue gear, lowered by
  every plugin's `availabilityRules` (for that person when `borrowerId` is given). For a model with options, pass
  `optionId` for one option; left out it answers for any option (see Counted stock and options below). Read-only, never negative, 0 for an
  unknown model or a `to` not after `from`. The Waitlist plugin asks it once a minute per open entry.
  `findOrCreateBorrower({ name, email, phone?, group?, studentId? })` (with `studentId` and an empty email, by that ID) finds the borrower with that email (any case) or adds one,
  for a plugin whose own page takes people in (a shop's checkout). It checks what comes in as the Add borrower form
  does, plus a required email and a phone of phone characters, and answers `{ ok, id, created }` or `{ ok: false,
  message, field }`. An existing borrower is never changed; a new one is audited `borrower_created` with the id
  only. Anyone who types an existing email books under that borrower, so a public page must not show anything about
  them (the Storefront shows a booking refusal's words only for a borrower it just made).
  `use(pluginId, service, args)` calls a service another installed plugin `provides`: plain data in, plain data out,
  run with that plugin's own settings, inside the caller's transaction when there is one. It answers `null` when that
  plugin isn't installed or offers no such service (never one of an object's built-in names), so the caller says so
  in words; a throw in the service reaches the caller. Pricing provides `rates`, `priceCart`, `waiver` (the one damage
  waiver, `{ pct, label }`, that the Storefront charges), `invoiceForBooking`,
  `invoiceSummary`, `voidDraft`, `customerDocuments`, `acceptQuoteFor` (`src/plugins/pricing/services.ts`), `priceListOf`
  (`{ companyId }` → the company's price list in words and where to change it, null while there are no lists;
  `src/plugins/pricing/lists.ts`) and `chargeBooking`
  (`src/plugins/pricing/charge.ts`: `{ bookingId, kind: damage|loss|other, label, amountCents, itemId? }` adds one line to
  the booking's draft invoice, else a follow-up draft when its invoice is issued, else a first draft; whole cents,
  1 to 1,000,000 dollars; audited `invoice_charge_added` without the amount; answers `{ ok, invoiceId, number, followUp, path }`);
  Maintenance `logRepair` (`{ itemId, note }`: a repair in its service log, which restarts the service count);
  Incidents and repairs `supplierRepairs` (open repair tickets a supplier does: estimate, actual, due, order reference)
  and `noteOrder` (`{ ticketId, orderRef }`);
  Terms provides `documents` (each live document at its newest version: id, version, title), `text` (one document's
  title and body at its newest or a given version, placeholders filled from `fill`), which Pricing's contracts print,
  and `pin` (`{ kind, ref, at, dry? }`: keep the versions that apply to a record being fixed; see "A fixed record");
  `shown` (`{ kind, at, fill }`: the versions a record signed at `at` would pin, each `{ id, version, heading, text }`
  filled as its PDF fills them, and their `print`; writes nothing): the agreement plugins show these on the page to
  sign, each with its own tick, pass the print back with the form and refuse the signature when `pin` answers another;
  Insurance `checkCertificate`, `addCertificate`, `certificatesOf`, `certificateFile` and `validCertificate`
  (`{ borrowerId }` → true when they or their CRM company have an unexpired certificate; Pricing's damage waiver asks); Opening hours `week`, `front` (the week as a visitor reads it: open now or when next, today marked, closed days coming up) and
  `checkTimes` (`{ pickupAt, returnAt }` → `{ problem, pickup, return }`: what is wrong with each time in words for a customer, or null); the CRM `companyScope`, `companies` (`{ ids? }` → `[{ id, name }]`) and `billByDefault` (`{ invoiceId | quoteId, borrowerId?, fromQuote? }`: Pricing calls it when it makes a draft, which the CRM bills to the borrower's company when they are a contact at one, or as the quote it came from; returns the company's name or null); Pricing also `bookingIncome`
  (`{ bookingIds }` → per booking what was invoiced before tax, refunded and still in draft); Projects
  `projectOfBooking` and `results`; the Checkout agreement `signedBookings`, `recordFor` and `signStep` (and the User agreement's own `signStep`: each
  agreement's locked sign page goes on to the other when both are due); the Customer portal
  `sessionBorrower` and `takeHandoff`; the CRM also `company`; Suppliers and subrentals
  `bookingCosts` (`{ bookingId }`), `projectCosts` (`{ bookingIds }`) and `suppliers`. For a new rental house's sample
  (`src/lib/server/sample.ts`, Setup → Rental house → "Start with sample gear, one company and one open invoice"),
  Pricing provides `makeSample` (`{ bookingId }`: that booking's invoice, issued), `sampleInvoices` (`{ bookingId }` →
  `{ invoices }`, each with its total, what was paid and how many payments, read only, for the page that asks first)
  and `removeSample` (`{ bookingId }`: its invoices with their lines and credits, quotes, delivery note and billing
  plan; an invoice with a payment recorded on it stays, with its payments, and then so do the quotes, note and plan;
  refused when a contract was made on it; the numbers of invoices removed stay spent), and the CRM `makeSample` (`{ borrowerId, name, contact }`: one
  company with that borrower as its contact) and `removeSample` (`{ companyId, contactId }`), and the Storefront
  `open` (`{ open }`: is anything on the shop, so its pages are public),
  `listSample` (`{ models: [{ id, blurb }] }`: each model not on the shop yet, listed; answers `{ listed }`) and
  `unlistSample` (`{ listed }`: each listing off the shop while it is as the sample wrote it, same words and no picture).
  For gear that comes and goes: `addItems({ modelId, optionId?, count, serials?, note? })` adds labeled items
  (1 to 200, each with its own label code), `addCountedStock({ modelId, optionId?, qty })` adds to a counted model's
  stock on hand, `retireItems(itemIds, note)` retires items (refused while one is out or in a kit, or while bookings
  ahead would be short, naming them; nothing changes then), `stockFits(modelId)` says whether every live booking of
  a model still fits (`{ fits, holders }`), `setBookingLine(bookingId, { modelId, optionId? } | { kitModelId }, qty)`
  sets a booking line by the same checks as the booking page, and `available({ …, excludeBookingId })` leaves a
  booking's own lines out (how much of what it holds is still covered). A service that hands out someone's records takes the ids the caller has already
  proved are theirs (`borrowerIds`) and answers nothing for any other.
- **`updateBorrower(id, { name?, email?, phone?, group? })`** changes a borrower's details (a `group` new to the
  program becomes a group record, so rules can use it; `''` clears it), checked as
  `findOrCreateBorrower` checks them; an email another borrower has is refused (`field: 'email'`). For a page that has
  proved who someone is (the Customer portal). Audited `borrower_saved` with the fields that changed, never values.
- **`findByStudentId(id)`**, **`setStudentId(borrowerId, id)`**, **`sealStudentId(id)`** and **`studentIdsProblem()`**: a student ID is kept
  as a keyed hash (HMAC-SHA256 with a key made from `SECRET_KEY`) plus its last four characters, never readable
  ([How student IDs are kept](/hosting/student-ids)). `findByStudentId` answers the person or null; `setStudentId` gives one (or clears it with
  `''`), refused in words when another person holds it, when it isn't 3 to 40 letters and digits, or without
  `SECRET_KEY` (`studentIdsProblem` says so first). `sealStudentId` turns an ID into what is stored (`#k:<hash>:<last
  four>`), for a list kept a while (a roster waiting to be imported); the other two take it in place of the ID. Audited
  with the borrower's id only.
- **`tick`** runs about once a minute while the plugin is on, outside any transaction (webhook deliveries,
  reminders). Keep it short; a failure is logged and the next minute runs again. `JOBS=off` stops the timer.
- **`beforeUninstall({ db, settings })`** answers a sentence saying what stops while the plugin is uninstalled ("3 open
  invoices stop opening for their borrowers…"), or null. Write it with "borrower", "booking" and "gear": Settings →
  Plugins puts the site's own words in. With a sentence, Settings → Plugins asks first, with
  **Uninstall anyway** and **Keep it**. Records are kept either way.
- **`onUninstall({ db, now })`** (optional; nothing by default) runs when the plugin is uninstalled, in the same
  transaction as switching it off: turn off what must not come back to life by itself on a later install (the API
  turns off every key). A throw stops the uninstall.
- **`email`** makes the plugin a way to send email: `{ label, ready(settings), send({ settings, fetch }, msg) }`.
  `ready` says what is missing (a key) or null; `send` answers `{ ok: true, id }` or `{ ok: false, error }` in words.
  Settings → Email lists it once the plugin is on; only the one chosen there sends. `send` also gets `db` and
  `core` (a mailbox plugin reads its own stored token).
- **`payments`** (`{ label, ready, start(ctx, request) }`) answers the address to send a borrower to. The payment
  counts only when the plugin calls `core.paymentReceived({ invoiceId, amountCents, currency, provider,
  providerRef })` after the provider itself confirmed it; every plugin's `paymentReceived` hook hears it, and
  Pricing records it once per `providerRef`, only in the invoice's own currency.
- **`public`** pages need no sign-in: their address must carry its own proof (a long random token in `rest`). For an address that leads nowhere (a made-up token) `load` answers `{ missing: 'what to say' }`, which the core sends as a 404 with those words.
  They are rate-limited, `no-store` and `noindex`; blocks, or for a bundled plugin a Svelte component named in
  `PUBLIC_PAGES` (`src/plugins/components.ts`). A public page and its actions get `ctx.cookies` (`get`, `set(name,
  value, days)`, `delete`): the plugin's own httpOnly, SameSite Lax cookies for `/pub/<id>/` only, a value of at most
  200 letters, digits, `-` and `_` (keep a random token and look it up; never anything about a person). A load's
  `head.brand` ({ name, href }) puts the plugin's own name in the top bar (a shop's name, linking to its home). **`incoming`** handlers get the raw body and
  lowercase headers (at most 1 MB, rate-limited) and must check the sender's signature before believing anything;
  an answer with `location` sends the browser on (a path in this app, or https).
- **`signIn`** (`{ label, ready, authorizeUrl(settings, request), finish(ctx, answer) }`): the core makes the
  state, nonce and PKCE verifier, seals them into a ten-minute cookie for this browser and checks the state on the
  way back. `finish` exchanges the code at the provider's own token endpoint and checks the ID token's issuer,
  audience, expiry and nonce (`sso-kit.ts` has `claimsOf` and `claimsProblem`), then answers the email. Only an
  existing staff account with that email signs in. `purpose: 'mailbox'` is an administrator connecting a mailbox;
  only the administrator who started finishes it, and the plugin keeps the offline token sealed itself.
- **`inbox`** (`{ label, ready(ctx), list(ctx, { max }) }`) is read through `core.inboxes()` and
  `core.readInbox(id, max)` (plain text, newest first).
- **Menu entries** join a group of the core's menu with `group`: `counter` (At the counter), `catalog` (Catalog),
  `people` (People), `spaces` (Spaces), `reports` (Reports) or `program` (Program, the default). `admin: true`
  hides the link from staff who aren't administrators. `icon` gives it its own icon when the plugin's would
  repeat a link beside it. A `label` may name the site's words in braces (`{borrower}`, `{borrowers}`, `{booking}`,
  `{bookings}`, `{gear}`, `{room}`, `{staff}`): `'{borrower} portal'` reads "Student portal" at a school. The
  `program` group reads "Shop" at a rental house.
- **The site's words.** A plugin's `description`, `adds` and settings labels and hints are shown in the program's
  words (`siteWords` in `src/lib/terms.ts`: booking, borrower and gear, any case, one or many; never a code like
  `booking.created` or a `{{placeholder}}`). On its own pages `ctx.terms` has the words; `inSiteWords(pages)` in
  `kit.ts` does the same to each page's title, intro and blocks' words and each action's message, never a table's
  cells, a fact's value or a field's value: for pages that show only the plugin's own wording.
- **Icons** (`icon` on the plugin, a menu entry or a card) are one of `PLUGIN_ICONS`: door, key, food, quiet,
  phone, safety, trash, calendar, film, star, chart, swap, bolt, hands, light, mic, clock, camera, people, alert,
  info, ok, check, box, gear, scan, plug, bookings, checkin, checkout, chat, receipt, bell, who (two people) and
  list (a list of names). A plugin can't bring its own pictures.
- **Its row on Settings → Plugins** shows its `category` (one of Checkout, Spaces, People,
  Reports, Agreements, Gear care, Business, Connections, Other), installed ones first, links to its own page, and
  lists `adds`: what installing it adds, one short line each (in the site's words, above). `icon` marks its menu links.
- **Best for** (`bestFor`) tags its row and its page with who it suits, from `PLUGIN_AUDIENCES`: `everyone`,
  `education`, `high-school`, `higher-ed`, `rental` (shown as Everyone, Education, High school, Higher ed, Rental
  house). A school plugin lists `education` and, when it suits only one kind, `high-school` or `higher-ed` too. The
  buttons at the top of Settings → Plugins filter by them (`?for=education`). A plugin with none counts as Everyone.
- **Works with** (`worksWith`) lists the plugins it does more with, one plain line each of what changes when both are
  on: `{ id: 'rosters', line: 'pick the class on the form, and its students fill the crew' }`. Its page under Settings →
  Plugins shows them as "Works with Class rosters: …", with Install beside a partner that is off. Each must be a real
  crossing, a `core.use` call from one to the other (a test checks), and the plugin keeps working with the partner
  off: `core.use` answers null then, and the plugin falls back and says so where it matters.
- **Record fields** (`fields`) put a value of the plugin's on the core's own records: `model`, `kit_model`, `item`
  or `borrower` (`on`, one or more). Each is `{ key, on, label, type, options?, hint?, unitSetting?, aliases?, min?, max?,
  admin?, column? }`; `type` is `money` (stored as whole cents), `number`, `text`, `date` (a day, stored as 2026-07-29), `yesno` or `select` (with
  `options`). The core shows them where people already edit those records: in the record's own Edit form (a
  fieldset named for the plugin), in its list's **Change several at once** bar (a blank box leaves each ticked row
  as it is; "Empty it on all of them" empties), and as columns of its spreadsheet (export, check, apply and Undo,
  where `-` empties a value). `column: true` adds it to the list too. `unitSetting` names one of the plugin's
  settings whose value is shown after the label ("Day rate (USD)"). `aliases` are other headings a spreadsheet may
  have for it ("daily rate"). `admin: true` means only administrators change
  it; everyone else sees it. Values live in the core's `record_fields` table, read back with
  `SELECT value FROM record_fields WHERE plugin = '<id>' AND field = '<key>' AND entity = 'model' AND entity_id = ?`,
  and belong to the record that was there when they were set (its `created_at` is kept beside them), so a deleted
  record's id never hands its value to a new one. Saving them is audited as counts, never the values. Pricing's day
  rate is a record field (the value is the core's own Value field); anything a person would want to set on many records at once belongs
  here rather than on a page of the plugin's own.
- **`files`** are downloads (a CSV) at `/p/<id>/files/<name>`. Staff only; a file with `admin: true` is for
  administrators only. `make` returns the file name, its type and its text; put spreadsheet cells through a
  formula guard (a cell starting `=`, `+`, `-` or `@` gets a leading `'`). A picture about a person or their gear
  (a damage photo) is a staff file, never a public one: an `image/*` body with `cache: 'private'` (this browser
  only, an hour); one that isn't there (removed) answers `missing: 'words'`, a 404. `sniffImage` in
  `src/lib/images.ts` reads a picture's type and size from its bytes.
- **A page** may be `admin: true` (only administrators open it or post to it), `kiosk: true` (see Kiosk pages)
  and list `adminActions`: the actions on it only administrators may use (approve, change someone else's
  hours). The core checks both; the action needn't.
- `import { readSignature, sectionsOf } from 'plugin-api'` gives the shared sign-form reading (a tick per
  section, a typed name, a PNG drawing or "I can't draw") that the two agreement plugins use.

## Another way to scan (`scanWay`)

`scanWay: 'Tap tags'` puts a button with those words beside “Use camera” on every scan box, for signed-in staff, while the plugin is
installed. The button itself is a Svelte component named in `src/plugins/scan-ways.ts` (so a bundled plugin only): it gets `label`, and
`onscan(text)` for each thing it reads, which goes through the box as if it had been typed. It is fetched only where the
plugin is installed. Draw nothing where the device can't do it. `src/plugins/tags/TapTags.svelte` is the worked example.

## Taking gear out of service (optional core writes)

Two small optional members of `ctx.core`, added for Incidents and repairs (`src/lib/server/service-status.ts`). A copy
of the core without them leaves them `undefined`; a plugin checks before calling and says so in words.

- `changeItem(id, { status?, serial?, location?, notes? })` changes only what is given of one item, with its own page's
  checks; answers what is wrong by name, empty when saved.
- `scanOut(bookingId, code)` and `scanIn(code)` check gear out and in by its label code, by the scan pages' own rules
  (`held`: it waits on something and hasn't gone out).
- `scanIn(code, { bookingId?, earlier? })` takes the booking being checked in and, for a scan sent late, `earlier: { at, why }`
  (up to 48 hours back, by the core's own rule). `countOut({ bookingId, lineId, qty, optionId? })` and
  `countIn({ bookingId, lineId, optionId?, back, missing?, damaged?, note?, earlier? })` do the same for counted stock.
  When a person has to finish something first, `scanOut` and `countOut` answer `held: true` with an `action` (`{ label, href }`).
- `findByCode(code)` says what a label is: `{ kind: 'item' | 'kit' | 'model', id, optionId }`, or null. `dayAtCounter(day)` is
  one day's pick-ups, returns and what is late. `fieldsOf(kind, id)` reads the value, purchase, custom and plugin fields of a record.
- `codesOf(of)`, `addCode(of, code, kind?)` and `removeCode(of, code)` read and change the other codes of an item or a kit (`{ itemId }` or
  `{ kitId }`), tags among them, by their own page's checks. `kind` is `'nfc'` or `'rfid'` for a tag's number.
- `gearPictures(of)`, `addGearPicture(of, bytes, { shows, from? })`, `mainGearPicture(of, id)` and `removeGearPicture(of, id)` read and
  change the pictures of a model or a kit model (`{ modelId }` or `{ kitModelId }`), by the rules of its page.
- `tryScans({ way: 'out', bookingId } | { way: 'in', bookingId? }, codes)` answers what scanning each code in turn would do, at most 500,
  without doing it: the scans run in a transaction that is undone. Plugins' refusals count; nothing is sent.
- `apps` is signing in from a phone or app: `code()` for the signed-in person, `list(everyone?)` and `end(ref, everyone?)`.
- `setupNow(plugin?)`, `setupQuestions()`, `proposeSetup({ source, summary?, answers?, changes? })` and `setupProposal(id)` read
  how the program is set up and suggest changes, which only a person applies ([setup guide](/settings/setup-guide)).
- `setServiceStatus({ itemId | kitId, to: 'in_service' | 'maintenance' | 'retired' | 'lost', force? })` sets an item's or a
  kit's status by the core's own rules, inside the caller's transaction. Anything but `in_service` takes it out of
  what availability counts, so it can't be booked or scanned out. Refused while the item or kit is out with
  someone (`out: true`; it changes when it is checked in), and a retired one never comes back. When the change
  would leave live bookings short (worked out per booking with the same count booking uses, after the write),
  it is refused and nothing changes, unless `force` is true; either way the answer lists them as
  `short: ShortBooking[]` (`{ bookingId, borrower, what, needs, free, pickupAt, returnAt }`), so the caller can name
  them, never overbook silently. Only bookings left short by this change are listed. Audited `item_saved` /
  `kit_status` with `{ status, via: 'plugin' }`.
- `moveCounted({ modelId, optionId?, repair?, gone? })` moves counted stock: `repair` adds (or with a minus,
  takes back) pieces in repair, `gone` takes pieces off what is on hand for good; through the same `setStock` as
  the model page, so its rules (never more in repair than on hand) hold.

**The `repairOrder` service point.** Incidents and repairs asks every other installed plugin for
`repairOrder({ supplier, lines: [{ label, qty, unitCents }], ref, dueOn })` when staff press **Make a purchase
order** on a supplier's repair ticket. The first plugin that answers (`{ ok, number?, path?, message? }`) makes the
purchase order; `number` is kept on the ticket and `path` (a local path) is linked. With none installed the ticket
says so in words and keeps the estimate and parts as the record. A purchasing plugin can also read the open supplier
repairs (`core.use('incidents', 'supplierRepairs')`) and say one was ordered (`noteOrder`).

## Counted stock and options

Since counted stock and options ([stock](/catalog/counted-stock)), a model can be counted (no items, a quantity on hand) and can
have options (PL, EF). Old plugins keep working: every new field is optional, and a call without it means what it
meant before.

- **Targets.** A model target may carry `optionId` (`{ modelId, optionId }`): one option, or `null`/left out for any
  option. `core.createBooking` lines and `core.available` take it; an option that isn't the model's is refused.
  `NewBookingEvent.lines[].optionId` and `AvailabilityEvent.optionId` say what was asked for.
- **Counted handovers.** Pieces counted out reach `beforeCheckout` and `afterCheckout` once per count with
  `itemId: 0`, `itemCode` the model's (or option's) label code, `modelId`, `optionId` and `qty`. Counting back
  reaches `afterCheckin` with `itemId: 0`, `assignmentId: 0`, `qty` (all of it), `modelId`, `optionId`, `missing`
  and `damaged`. A plugin that keys anything on `itemId` must skip 0 (Maintenance's flags simply find nothing).
- **Values.** `core.modelValues(modelIds)` answers what one piece of each counted model is worth, from plugins that
  answer the `modelValues` hook, after the model's own Value (a core field), as `itemValues` does for items.
- **Reading the tables.** What is out on a booking is `assignments` with `in_at IS NULL` **plus** the sum of its
  `bulk_moves` (`out` adds, `back`/`missing`/`damaged` take away). A query that counts gear out must read both.

Plugins checked against this change: Pricing (counted lines priced per piece, missing and damaged proposed as loss
lines, `modelValues`), Insurance (counted pieces count toward the coverage needed), Audits (a counted label says to
count it on its model's page), Holds (a counted booking is never a no-show once counted out; counted pieces late
count), Maintenance (unchanged: flags are per item), Storefront (a product with options says which there are and
books any), Calendar, Reminders and email (line names carry the option), Waitlist (any option), Insights (counted
pieces in checkouts, items out, top models and weekdays), Quick checkout (counted pieces count toward its limit),
Borrowing limits (a model's limit counts all its option lines), Checkout agreement (the signed list names the
option), Walk-in and Handoff (unchanged: they book and move whole bookings through the core).

## Stock lent for a time

A plugin that answers `stockSupply` lends a labeled model stock for set dates (the Suppliers and subrentals
plugin's subrentals). Each entry is a **lot**: `key` (a positive integer unique to the plugin), `qty` (1 to 999),
`optionId` (the option it stands in for, or null), `start` and `end` (ISO times) and `itemIds` (the items that have
arrived for it, made with `core.addItems`). The core counts a lot as its own bucket in the exact stock search
([stock](/catalog/counted-stock)): `qty` less the arrived items, plus those of its items still loose and in service. Outside its
dates the lot is held by two fixed demands (from the beginning of time to `start`, and from `end` on), so **only a
booking whose whole time is inside the dates can be given a lent unit**, and two bookings that each stick out of the
dates are never both counted on one unit (a per-hour count would do that; `tests/unit/supply.test.ts` compares the
search with a brute force over 1,000 random sets). A lent item scanned out on a booking that runs outside the dates
is refused in words; one taken by a booking inside them is moved to the lot's bucket. Nothing is written to the
catalog to make lent stock count: a lot stops counting the moment the plugin stops answering for it (or is
uninstalled). A plugin that shortens or ends a lot checks `core.stockFits` before and after inside one
`core.transaction` and undoes it when bookings would be left short. Counted models aren't lent yet.

## Label stocks (optional)

A plugin that answers **`labelFormats`** offers label stocks beside the core's two formats (`sheet30`, `roll2x1`):
`{ stocks: LabelStock[], manage?: { label, href } }`. A `LabelStock` (`src/lib/label-grid.ts`) is `key` (1 to 40
lowercase letters, digits or dashes, unique in the plugin), `name`, `kind` (`sheet` or `roll`), `pageW`, `pageH`,
`rows`, `cols`, `labelW`, `labelH`, `top`, `left`, `gapX`, `gapY` and `qr` (all inches; a roll is one label to a page,
the page the label's size), and `lines` (any of `code`, `name`, `serial`, printed in that order). **The core checks
every value with `checkStock` each time it offers or prints one**: sizes inside fixed limits, whole rows and
columns (at most 300 to a page), the labels fitting on the page, the QR inside the label (at least 0.25 in) with
room for the words. A stock that fails is left out (logged), never printed. Its id is `<plugin id>:<key>`; the
Labels page lists it, `core.labelsPdf(what, id)` prints on it, `core.labelFormats()` lists every format (a page
offering a choice, like the reprint queue), and `core.labelTestPdf(id)` makes one page of outlined sample labels
(TEST-1, TEST-2…). The core draws the grid (`gridSlots`) and each label: the QR holds the item's or kit's code, as on
the built-in formats. A format no longer offered (deleted, plugin uninstalled) is refused in words. `manage` is a
link to the plugin's own page, shown to administrators on the Labels page. No plugin answering: the two built-ins.

## Pages people find (search engines)

A public page marked `index: true` is a shop window: public by design (a catalog, an about page), never anything
about a person or a booking, and its address needs no token. The core then:

- **leaves out `noindex`** (header and meta) and keeps it `private, no-cache` (a page may differ per browser: a cart
  count), rate-limited more loosely than a private link (300 a minute per address; posts stay at 60);
- **writes the head its load returns** as `head` (`PublicHead`): `title` (70 characters), `description` (300),
  `canonical` and `image` (paths inside the plugin's own `/pub/<id>/` and `/pub/<id>/files/`, or a short address of
  its own for `canonical`, made absolute with
  `ORIGIN`; anything else, or no `ORIGIN`, is dropped), `type` (`website` or `product`, for Open Graph), `jsonLd`
  (up to 20 schema.org objects, each written as a `<script type="application/ld+json">` data block with `<`, `>`, `&`
  and the two line separators escaped as `\u` sequences, so nothing in it can close the block; a data block never
  runs, so the CSP is untouched) and `noindex` (one page of an indexable key kept out: a catalog with dates in its
  address). `src/lib/seo.ts` does all of it, unit-tested in `tests/unit/storefront.test.ts`;
- **lists the plugin's `sitemap`** in `/sitemap.xml` (paths under `/pub/<id>/` or its own short addresses only, at most 5,000, absolute with
  `ORIGIN`) and **allows its indexable keys** (and its `indexFiles`) in `/robots.txt`, which disallows everything else.

Both files are core routes at the root (`src/routes/robots.txt`, `src/routes/sitemap.xml`), not `publicFiles`:
crawlers read robots.txt only at the root of a site, and a sitemap only covers addresses under its own folder, so a
plugin's `/pub/<id>/files/…` couldn't serve either. They are open without sign-in (`OPEN` in `hooks.server.ts`).

**Pictures** for indexable pages are `publicFiles` answering an `image/jpeg`, `image/png` or `image/webp` body: shown
inline, `nosniff`, with `cache: 'long'` kept a year (`immutable`), so put a hash of the bytes in the address. There
is no image library in the core (sharp isn't a dependency): a plugin checks the type from the first bytes and caps
the size itself (the Storefront: JPEG, PNG or WebP, at most 2 MB and 6000 pixels a side, required alt text).

**A plugin's own cookies and network key.** `ctx.cookies` (public pages, their actions and, since the Customer
portal, public files) are httpOnly, SameSite Lax, named `pc_<id>_<name>` and sent only to `/pub/<id>/`; another
plugin can't read them. A plugin with short addresses has them named `ps_<id>_<name>` and sent to the whole site, since its
pages and its links in the menu are all over it. `ctx.network` is the visitor's network as a 32-hex HMAC with the server's secret, never the
address, for a plugin's own per-network limits. A public page's `load` may answer `{ redirect: '/pub/<id>/…' }` to
send the browser on within the same plugin, or home with `'/'` (a signed-in portal's sign-in page; a one-time handoff that set a cookie);
anything else is an error.

## The program's front (home page, menu, short addresses)

Everything staff use is under `/admin`; the rest of the site is public. The main address `/` is the program's
[home page](/settings/home-page), a core page. A plugin may add to it in three ways, each optional, and the core names no
plugin:

- **`addresses`** gives its public pages short addresses: `{ '/gear': 'shop', '/about': 'shop/about' }` opens
  `/pub/<id>/shop` at `/gear` and `/pub/<id>/shop/m12` at `/gear/m12`. One or two lower-case words. The app's own
  addresses and staff pages' old ones can't be taken, and the first plugin to name one has it. The long address goes on
  to the short one with its question. Bundled plugins only: an uploaded one keeps `/pub/<id>/`.
- **`siteMenu`** answers links (`SiteLink`: `label`, `href`, `end` for the far end, `count` for a number beside it,
  `signIn` for the visitor's own sign-in or account) for the menu on top of the home page and of every page with a short
  address. It is asked on each of those pages, so keep it quick.
- **`home`** answers a `HomePart`: a pick-up and return date form (`dates`), titled `sections` of cards or tiles,
  three `steps`, an `intro` (headline, words, name), `places` and opening `hours` (mark today's row with `today`). Of dates, steps, intro, places and
  hours the first plugin's is shown; every plugin's sections are. An administrator's own words come before a plugin's.

What they answer is cleaned (`src/lib/home.ts`): links and pictures stay on this site and off `/admin`, text is cut,
and a plugin that throws costs its own part only. Anyone can open these pages: say nothing about a person, a booking or
how many of something there are. `tests/unit/home.test.ts` does all of it with a made-up plugin.

**Staff addresses in a plugin** (`menu`, `waiting`, links in blocks and emails) are written without `/admin`:
`/p/<id>`, `/bookings/12`. The app adds it where the link reaches a page.

## The bundled plugins

| Plugin | What it does |
|---|---|
| `quick-checkout` | A short checkout built by scanning, at most N items (a kit is one) and back within N days. A scan past the limit is refused inside the checkout's transaction. |
| `picture-search` | Finds pictures of gear on the web for a model's page (`pictureSearch`). The search is picked in its settings: Brave (a `secret` key) or a SearXNG (an address, and a user name and password if it has them); each is one entry in `sources.ts`, and `BRAVE_API_URL` stands in for Brave in tests. `p_picture_search_months` counts paid searches per month, taken in one write before asking, so a limit holds when several people search at once. Its page tests the search. See [pictures.md](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/pictures.md). |
| `walk-in` | Choose who; picked up now, due back the next day at a set hour; straight to scanning. |
| `handoff` | Pass a booking (and what's out on it) to another borrower on a planned day: asked, approved by an administrator, handed over in one press. With the checkout agreement on, the new borrower signs again. |
| `productions` | Productions sent for approval get a number (never in sequence). Optionally nothing goes out on a booking until an approved production is linked: the scan waits with a link. The form is the plugin's own page (`/p/productions/form`, administrators): questions in `p_productions_questions` of seven kinds (`yesno`, `one`, `many`, `text`, `long`, `date`, `number`; `form.ts`), each asked once (`production`) or for each scene (`scene`), required or not, a follow-up of a yes-or-no or pick-one question (`followOf`, `followWhen`), and an answer that flags the production (`flagWhen`, `flagNote`); three ready-made sets (`PRESETS`). A production is a draft (`p_productions_drafts`) until it has its scenes and is sent; it keeps the questions it was sent with (`form`, a snapshot), its scenes, flags, class and crew (migration `003_form`). Who approves (setting `approvers`): anyone with **Approve productions** (`productions.approve`), or the class's instructor through Class rosters' `classes` (matched to a staff name or email; otherwise it falls back and says why); `twoForFlagged` makes a flagged one need two people (`p_productions_approvals`), and a flagged one needs the reviewed tick. Settings also: who is told when one is sent, whether the sender is emailed the decision, whether an approver's own unflagged production is approved as they send it, which details are required. Services: `calendar` (shoot days), `instructorApproves` (whether the class's instructor approves). Uses Class rosters (`classes`, `students`), Training and certifications (`missing`). |
| `rooms` | Rooms booked for a time; staff requests wait for an administrator; two approved bookings never overlap in one room. |
| `lab-checkin` | Labs with their own rules (icon, title, line: shown as cards). People check in at a kiosk, agreeing to the rules, and out when they leave. Who's in each lab now. |
| `time-tracking` | Student workers (staff accounts) clock in and out. Administrators see hours per person for any dates, download a CSV, and fix a shift with a reason. |
| `staffing` | A repeating week of shifts covering the counter, and each active lab while Lab check in and out is installed. Staff tick the half hours they can work (7 am to 11 pm, the days set in its settings) and the hours they'd like; administrators set each person's most hours a week and what each place needs (by hand, or from busy times: the last year's pick-ups and returns per half hour, and lab visits, averaged per weekday; counts only, and it says when a weekday has fewer than 4 weeks of history). **Suggest shifts** fills the busiest half hour first (its busy-times average; then the one asking for the most people; then the one fewest people can take), so a busy hour gets its extra people before a quiet hour gets its first, with whoever is furthest under their wished hours, never past their most, never two places at once, never 5 hours without a 30-minute break, never under 2 hours unless the need is, only inside their availability; every half hour left uncovered says why. Nothing is written until an administrator accepts (each shift checked again in one transaction); staff see their shifts once the week is published. The schedule says when the needs were last set from busy times (`p_staffing_needs.from_busy`) and offers the button there too. CSV of the week. The most hours a week lives in `p_staffing_people.max_minutes` only; Student workers reads and writes that same column. |
| `student-workers` | Needs Time tracking and Staffing schedule (its page says so until both are installed). An administrator marks staff as student workers; each worker fills in their type (a list in its settings), student ID number, assignment or position, assignment number and dates, and administrators also set the most hours a week (Staffing's number). What is left to fill in is listed per worker. Weekly hours from Time tracking's shifts, in and out rounded to the nearest 15 minutes (7 down, 8 up); a shift never clocked out, or over 12 hours and not explained, is shown apart and not counted until fixed in Time tracking. The weekly time card as a PDF (`core.document`, with boxes for the worker's and the supervisor's signatures) and a CSV. The student ID is shown to the worker and administrators only, never audited, and is only in the administrators' list of workers (CSV), not in a time card CSV. |
| `insights` | The count cards Dashboards and scheduled reports show (services `cards`, `value`, `reports`, `report`): bookings, checkouts, items out, overdue, most borrowed, by weekday, and lab, hours, room and production cards when those are installed. No page or menu link of its own (it was the Dashboard under a second name); its old per-person tables stay, unused. Counts only. |
| `dashboards` | Dashboards and scheduled reports. A Dashboard page (menu, Reports) of Insights cards (Insights has no page of its own) each staff member adds, removes and orders with plain buttons (owner 0 is the default an administrator arranges at `/p/dashboards/default`). Cards come from Insights' services `cards` and `value`. **Scheduled reports** (`/p/dashboards/reports`, administrators): a report any installed plugin offers through the services `reports` (`[{ key, label }]`) and `report` (`{ key, days }` → `{ title, filename, csv }`; Insights offers every card and each card), every day or every week at an hour (program time zone), to staff accounts ticked from a list (never a typed address). The minute job works out the run owed (`dueSlot`) and claims it (`p_dashboards_runs`, unique per schedule and run) before sending, so each run is emailed once with the CSV attached; **Send now** claims a run per person per minute. Audited with ids and counts only. |
| `notify` | Notifications. A bell in the top bar (the `bell` hook) with the unread count in words, a page listing the signed-in person's notifications with Mark read and Mark all read, and **Choose what you get**: per kind, under the bell and by email (to their staff address, claimed before sending). It reads the audit log past a cursor for fixed actions only (`booking_created` with no staff: made online; `incident_opened`; `invoice_payment`), by id, and never tells the person who did it; checks overdue gear once per return time; and is the service behind `core.notify`. Kept 60 days. |
| `counter-screen` | Counter screen. A kiosk page (`/p/counter-screen/screen`, `kiosk: true`, a Svelte page) for a screen in the office: picking up today (as on Today: reserved with gear, or partly out, picked up by the end of today and not yet past its return), due back today and overdue, each a count and the first N names (a setting, 0–20; first names only with another) with booking numbers and times. Every 60 seconds the data is fetched again in place with JavaScript (`invalidateAll`); without it, a meta refresh inside `<noscript>` reloads the page (a live meta refresh fails axe's timing rule and would fire on the next page of a session that moved on). Names and booking numbers only. |
| `incidents` | Incidents and repairs. Report damage, a loss or a problem on an item, a kit or counted stock (scan a code or choose counted stock), linked to its booking and borrower (given, or the booking it came back on in the last week). One open incident per item or kit. The gear goes out of service at once through `core.setServiceStatus` (an item in a kit takes its kit out too; counted pieces go to repair through `core.moveCounted`; reported while it is out, when it is checked in, by `afterCheckin`), so it can't be booked or scanned out (`beforeCheckout` refuses it too). When that would leave bookings short the report names them and is refused unless staff tick to take it out anyway; then each short booking is flagged (`p_incidents_flags`, a warning on its page through `bookingNotices`) until the incident stops blocking. Statuses open, investigating, waiting on repair, resolved (back in service), written off (retired, or counted pieces off what is on hand); a list, a board by status, staff-only follow-up notes (never audited). From a booking, **Report damage on returned gear** lists what came back (and counted pieces counted back damaged, already in repair) with one press each; a return signed off with issues (Checkout agreement) says so on the booking with that link. Repair tickets: in house or a supplier, estimated and actual cost, parts, due date, statuses; **Done** resolves the incident, puts the gear back and logs a repair in Maintenance's service log; **Add it to their invoice** charges the actual cost (else the estimate) on the booking's invoice through Pricing's `chargeBooking`, once per ticket; **Make a purchase order** through another plugin's `repairOrder`. **Damage photos** (`p_incidents_photos`, migration `002_photos`): JPEG, PNG or WebP checked by their bytes (`sniffImage`), at most 10 MB each, 6 to an upload, 24 to an incident, each side under 10,000 pixels (`PHOTO_LIMITS`, rules.ts), with one optional caption; added with the report, from **Report damage with photos** on the returned page, or **Add photos** on the incident; shown there as a grid (`pictures` block), each opening the full picture, served only to signed-in staff at `/p/incidents/files/photo?id=N` (`cache: 'private'`); **Remove** for its uploader or an incidents administrator; the booking's notice says how many ("Incident #4: damage, open — 2 photos"). Audited with ids, statuses and counts only (photos added: how many; removed: the photo's id; never a caption). |
| `maintenance` | Flag an item; a flagged item can't go out until the flag is cleared. Service intervals per model (every N checkouts or days), a Service due list and a service log. |
| `hours` | Opening hours and closures: weekly hours (Monday–Friday 9–5 when installed), holidays and part-day closures. A pick-up or return outside them is refused in words (`beforeBooking`; a checkout started by scanning is picked up at the counter, so its pick-up isn't checked); a return due on a day shut all day moves to the next open day's closing time (`afterBooking`, and when a whole-day closure is added or the week changes, through `core.changeReturn`). A booking due back while closed says so on its page. |
| `reminders` | Emails borrowers before a pick-up, before gear is due, once it is overdue (never for gear more than a week late, so installing it sends no burst) and a thank-you when everything is back (`afterCheckin`). Each is claimed in `p_reminders_sent` (booking, kind, the time it is about) before it is sent, so it goes once per booking and time, and a moved return is reminded again. Wording per reminder with placeholders and a reset; timing and on/off in its settings; **Send what's due now**. Nothing while email is off or the borrower has no address. |
| `audits` | Inventory audits by model, kit, category or everything: scan labels and see found, not scanned (missing once closed) and turned up. Tick items, or every one not scanned, to put them in a reprint queue, printed as one PDF through `core.labelsPdf` (30 to a sheet or a 2 × 1 roll), then emptied. An audit changes no item. |
| `holds` | Holds, strikes and no-shows: an administrator puts someone on hold (until a date or until lifted; the note is admins only and never audited), which refuses booking (`beforeBooking`) and checkout (`beforeCheckout`). Late returns past a grace period and bookings nobody collected add weighted strikes; enough points place a hold. Uncollected bookings are let go through `core.cancelBooking`. Events `holds.hold_placed`, `holds.strike_added`. |
| `supply` | Suppliers and subrentals. **Suppliers**: name, contact, email, phone, payment terms (pay within N days) and notes, optionally linked to a CRM company (`crm`'s `companies`), and their documents (PDF, JPEG or PNG, at most 5 MB, read by their bytes). **Subrentals** of labeled gear: a supplier, a model (and option), how many, from and to, the cost in whole cents, an optional booking. They count through `stockSupply` only inside their dates. From a booking, a reserved line short of stock now (`core.available` with `excludeBookingId`) is a notice **Short by N** with **Subrent N from a supplier**; **Subrent gear for this booking** (a booking link) can also raise the booking's line by `core.setBookingLine`, all or nothing. On arrival each piece gets an item with its own label (`core.addItems`, note says from whom and when it goes back), printed through `core.labelsPdf`; they go out and come back by scan like any item, and `beforeCheckout` refuses one on a booking that runs outside the dates. **Back to the supplier** retires its items (`core.retireItems`: refused while one is out or a booking relies on them). Shortening, lowering or cancelling is refused while bookings rely on it, naming them. Its cost shows on the booking (with Pricing in the same currency: income, costs and margin) and is offered as `bookingCosts`/`projectCosts`. **Purchase orders** `PO-<year>-0001`: lines of gear or anything else in whole cents, totals from one function (`poTotals`) for the page, the PDF (`core.document`, kind `purchase-order`) and the tests; draft, sent, received, paid, cancelled. **Received** adds every gear line to the catalog in one transaction (items with labels, or counted pieces on hand) or nothing. Pay and cancel are administrators'. Due-back subrentals count on Today (`waiting`). **Consignments** (`consign.ts`, `consign-rules.ts`, Consignments tab): an owner (a supplier `s<id>` or a CRM company `c<id>`) consigns labeled items by their codes, or some of a counted model's pieces on hand, with a share (a percent of rental income in basis points, or a fixed amount a day for each piece), a start and an optional end. They are ordinary stock. Its `invoicePaid` service reads Pricing's `paidRental` and records each owner's share once per consignment and line (`p_supply_consign_owed`, unique): the invoice's discount is spread over its lines by amount, each owner's part of a line is its units' share of the line, the share is rounded down and never more than that part, the remainder stays with the house (`consignShares`, property-tested). Labeled items count when scanned out on the booking inside the consignment's dates; counted pieces count as the owner's part of what is on hand. **Statement** per owner and period (`/p/supply/consignor?owner=&from=&to=`, and `statement.pdf`, kind `consignor-statement`): owed before, income, their share, paid out, owed at the end (`statementTotals`). **Record a payout** is administrators' (never more than is owed). **End** returns or retires its items (`core.retireItems`) or takes counted pieces off hand (`core.moveCounted`), refused while one is out or a booking relies on them, naming the bookings. Audited with ids and counts only. |
| `insurance` | Certificates of insurance for borrowers, and companies through the CRM (insurer, policy, coverage, expiry, the PDF or picture). With the setting on, checkout is refused without a valid one, or when coverage is below the gear on the booking (values through `core.itemValues`, from a plugin that answers `itemValues`). An email before a certificate expires, claimed once. |
| `certifications` | Training and certifications. An administrator names certifications (each valid for 1 to 120 months, or for good) and, on a certification's page, the models and kit models that need it (its own table, keyed by the record's id and created time, as record fields are, so a need never passes to a later record with the same id); a kit model also needs what any part in its kits needs. Staff grant one to a borrower on `/p/certifications/borrower?borrower=<id>` (the day, the staff member, a note; it expires that many months later, kept in the month) and revoke it (marked revoked with who and when, never deleted). `beforeCheckout` refuses gear that needs one the borrower doesn't hold on the day, or holds expired, naming the person, the gear ("Drone kit (its DJI Mavic)" for a part) and the certification, with a Grant link. `beforeBooking` refuses only with the setting **Refuse the booking too**; otherwise `bookingNotices` says what is missing on the booking's page. `borrowerNotices` lists what they hold and when each expires. Audited with ids only. |
| `calendar` | A week of pick-ups and returns for staff (`/p/calendar?week=YYYY-MM-DD`, previous and next week, an optional model filter; times in the program's zone, status in words). Private calendar feeds: a staff member makes a link (`/pub/calendar/files/feed/<48-hex token>.ics`, a `publicFiles` file served as `text/calendar`), shown once; only the SHA-256 of the token is kept; the maker or an administrator turns it off, and a revoked or unknown token answers the same 404. The feed is reserved and out bookings from 30 days back to 180 days ahead, one event each (UID `booking-<id>@<host>`, SUMMARY "<borrower>: <model, or N items>"), built by the pure `ics.ts` (escaped, folded at 75 octets, CRLF, UTC). Audited `calendar_feed_made`, `calendar_feed_revoked` (ids only). |
| `waitlist` | Staff put a borrower on a waitlist for a model, a quantity and dates. The `tick` checks each open entry oldest first through `core.available` (what an older entry was told is free isn't offered to a newer one for the same days); once enough are free it is marked free now and the borrower is emailed once through `core.sendEmail` (claimed before sending). Nothing is booked by itself: **Book it** books through `core.createBooking` and closes the entry. Entries whose return has passed close as expired. Borrower and booking pages say "On the waitlist for …" (`borrowerNotices`, `bookingNotices`); free entries count on Today (`waiting`). Audited with ids and counts only. |
| `borrowing-limits` | The worked example of the booking hooks: at most N bookings one person holds at once (`beforeBooking`), at most M of one model per person over the same days (`availabilityRules` with `borrowerId`), and a webhook event when someone reaches their limit (`afterBooking`, `events`). |
| `terms` | Administrators write terms (rental terms, cancellations, house rules) in a plain text box (a line starting "- " is a list item, "## " a smaller heading; not the rich editor) with placeholders ({{business}} or {{program}}, {{borrower}}, {{number}}, {{booking}}, {{invoice}}, {{due}}, {{title}}, {{date}}; one a document doesn't have prints nothing, so {{due}} is blank except on invoices) and choose which documents print them: invoices, quotes, refunds, signed agreements. Every change is a new version (the rows can't be changed or deleted); each prints with "Version N" beside its heading; a sample PDF shows them under the letterhead. Drafts print the newest version; an invoice issued, a quote sent, a credit note made or an agreement signed keeps the versions pinned to it then (`p_terms_records`, `p_terms_pins`, append-only), and a signature's fingerprint includes them. Works through `pdfSections` and its `pin` service. |
| `checkout-agreement` | The borrower signs for the gear on a booking before the first item goes out. Change the gear, or hand the booking to someone else, and they sign again (the signature covers who and what). Staff sign off too: at checkout (optionally required before the first scan, with an optional drawn countersignature) and at return (how it came back, with a note when something was wrong); sign-offs can't be changed or deleted. The signed record is a PDF (the gear, the text as signed, every signature and sign-off, and a fingerprint of the text, gear, name and drawing, printed on the page and the PDF) and is emailed to the borrower when they sign and when the return is signed off, while email is set up. |
| `user-agreement` | Each borrower signs once per period, at the counter or recorded "signed on paper". Each signature has a PDF with its fingerprint, emailed to the borrower when they sign. |
| `postmark`, `emailit` | Send the program's email through that service with your own key (stored encrypted). Chosen under Settings → Email. |
| `webhooks` | Post bookings, checkouts, returns, borrower and catalog changes (and invoices, with Pricing) to other systems as JSON, signed with each endpoint's secret (`X-CineCheck-Signature: t=<unix>,v1=<hex HMAC-SHA256 of "t.body">`), retried after 1, 5, 30, 120 and 360 minutes, with a delivery log. Ids and counts only unless an endpoint asks for names and emails. Events, sample bodies and code to check the signature: [Webhooks: what is posted](#webhooks-what-is-posted). |
| `slack` | Slack alerts. A Slack incoming-webhook address (a `secret` setting; only `https://hooks.slack.com/services/…`, `SLACK_API_URL` stands in for the host in tests) and a tick per event: `booking_created`, `scan_out`/`count_out` and `scan_in`/`marked_back_by_hand`/`count_back` (grouped per booking in one run), overdue bookings (claimed once per booking, only those overdue since it was installed and in the last week), `invoice_payment` and `incident_opened`. Read from the audit log past a cursor in the minute job, queued in `p_slack_messages` (one per source, unique), posted in order and retried after 1, 5, 30, 120 and 360 minutes. With no working address nothing is queued. Booking numbers only unless names are ticked; `<`, `>` and `&` escaped. |
| `teams` | Microsoft Teams alerts. The same events, cursor, queue (`p_teams_messages`), backoff and once-per-source claim as `slack`, posted as an Adaptive Card (one `TextBlock` and an Open it `Action.OpenUrl` when ORIGIN is set) to a Teams webhook address (a `secret` setting; only https on `*.logic.azure.com`, `*.api.powerplatform.com` (Workflows) or `*.webhook.office.com` (an older Incoming Webhook); `TEAMS_API_URL` stands in for the host in tests, keeping the path and its `sig`). Markdown in names is escaped. |
| `semesters` | Terms (`p_semesters_terms`: name, first and last day, last day out, back-by day, longest checkout in days, classes only) and their breaks (`p_semesters_breaks`). `beforeBooking` refuses a checkout that starts in a term and would come back after its back-by day, start after its last day out, last longer than the longest, or start or end in a break (not with Opening hours on: its closures say so), each with the box it is about (`field`); `latestReturn` holds a later return change to the same day. `bookingNotices` says the back-by day; `tick` emails each person with gear out once, `remindDays` before, and with `holdAfter` asks Holds and strikes to `place` a hold on anyone still out after (`p_semesters_told` keeps it once). Services: `termNamed`, `termOn`, `calendar`. Uses Opening hours (`week`, `closeDays`), Class rosters (`classesOf`) and Holds (`place`). |
| `rosters` | Class rosters. `p_rosters_classes` (name unique in any case, instructor, term) and `p_rosters_members` (class, borrower). A CSV import read with the core's parser (`parseCsvFull`, its line numbers): `readHeader` maps usual column names; `sealSheet` turns each student ID into a sealed token (`core.sealStudentId`) before the checked file waits in `p_rosters_drafts` under a random token for a day, so nothing readable waits; `planRoster` checks rows (with `matchBy` 'id', the default, a student ID is required) and matches by student ID first, then email, without writing (a row whose ID is one person's and email another's is left out, naming both; a person found by ID with a new email or name is listed, and Import updates them unless the email is someone else's; the same email with two IDs in one sheet is a problem; with Productions' instructor rule, instructors no staff account matches are listed); Import applies it in one transaction: `core.findByStudentId`, else `core.findOrCreateBorrower` (by email) then `core.setStudentId`, and `core.updateBorrower({ group })` with the `groupFromClass` setting. `borrowerNotices` names a student's classes; `tick` moves IDs an older version kept on memberships to the person, then wipes them. Services: `classes`, `students({ classId })`, `classesOf({ borrowerId })`. With Training and certifications, a class page grants one to everyone (`grantClass`). Files: `template.csv`, `roster.csv?class=` (the ID's last four). |
| `pricing` | A day rate on each model and kit model, and loss charges from the core's Value (record fields: the model's page, the Models and Kit models lists' bulk bar, and their spreadsheets), rules (a week counts as N days, weekends count or not, at least N days, a grace period, late fee as a percent of the day rate for each piece that came back late, tax), and invoices made from a booking: rental and late lines worked out, damage charges suggested from the Maintenance plugin's flags for staff to keep or drop, numbered `INV-<year>-0001` when issued, emailed with a link to a public page (`/pub/pricing/invoice/<token>`, 48 hex characters) where it can be paid. Payments taken at the counter are recorded by hand. **Quotes** (`/p/pricing/quotes`): from a booking (its gear priced as its invoice would be) or from scratch (a borrower, optional dates, lines of description, quantity, days and rate, catalog gear or not), numbered `Q-<year>-0001` when sent, good until a day, with a PDF (document kind `quote`) and a public page (`/pub/pricing/quote/<token>`) where the borrower accepts or declines; the day is checked at the press inside a transaction, so an expired quote is refused in words and a second press accepts nothing more. Accepting a quote with dates and catalog gear books that gear (`core.createBooking`), else staff link a booking. **Make the invoice** copies its lines, tax rate and deposit, so the totals are the quote's (one sum function, `totals.ts`). **Deposits** on a quote or a draft invoice, an amount or a percent of the total: the borrower's page offers Pay buttons for the deposit alone (a partial payment through the same providers), then the rest. **Credit notes** (administrators): refund all or part of what was paid, a reason required, never more than was paid less earlier credit notes, numbered `CN-<year>-0001` with its own PDF (kind `credit-note`); the refund shows in the payments list, the invoice says Refunded or Partly refunded, and nothing is sent to the payment provider (refund in its dashboard, then record it). Webhook events `pricing.quote.sent`, `pricing.quote.accepted`, `pricing.credit_note.issued` (ids and amounts). **Documents for rental houses** (Dec 9): **Document numbers** (`/p/pricing/numbering`, administrators): a rule per kind (invoice `INV`, quote `Q`, credit note `CN`, proforma `PF`, counter receipt `RC`, contract `CT`, delivery note `DN`): prefix, next number, yearly reset (the year in the number) or running on; every number is claimed inside its document's transaction and written to one register (`p_pricing_numbers`, the number its primary key), so a number is never handed out twice, even after its document is voided or "next" is set lower (`numbering.ts`). **Quote versions**: a draft quote takes up to five versions (A to E, each its own lines and totals, **Add another version** copies the lines); they are sent together (`Q-<year>-0004-A`, `-B`) and the customer's link shows them side by side with **Choose version X**: one transaction accepts that version and marks the others not chosen; an expired or decided quote can't be chosen (`chooseProblem`, `rental-docs.ts`). **Contracts** (`/p/pricing/contract`): made from an accepted quote or a booking (its accepted quote's totals, else priced by the rules), with a Terms version chosen through Terms' `text`; a snapshot that never changes, whose first party is the program by name with its letterhead lines (address, tax ID), kept with it so a rename never changes a contract made or signed; the customer signs on `/pub/pricing/contract/<token>` (typed name, a tick, the shared signature pad: a bundled Svelte page), then staff countersign; signatures are append-only rows (triggers refuse a change or delete); the PDF (kind `contract`) carries a fingerprint of the contract and both signatures (`fingerprint`, signoff-kit.ts); administrators void one to make it again. **Proformas**: a draft invoice made a proforma gets a `PF` number (never one of the invoice sequence), prints as "Proforma invoice" (kind `proforma`) and can't be changed while it is one; issuing it converts it into the invoice. **Billing in parts** (`/p/pricing/parts?booking=N`): a share (50%), a period of the rental, or what is left; the whole is fixed with the first part (accepted quote, else the rules); each part is an ordinary invoice with one line and a fixed tax (`fixed_tax_cents`), and the parts never add up to more than the whole, the last billing exactly what is left (`planPart`, `partial.ts`, property-tested). **Counter receipts**: every payment recorded by hand gets an `RC` number and a short PDF (kind `receipt`). **Delivery notes**: `/p/pricing/files/delivery.pdf?booking=N` (kind `delivery-note`), one `DN` number per booking: each item handed out with its code, counted stock with its code and number, what isn't picked yet, and four signature lines. Booking pages link to all three. **Payment methods and the cash drawer** (`cash.ts`, `cash-rules.ts`): administrators list the methods payments are recorded with (`/p/pricing/methods`: cash, card at the counter, bank transfer, check and other to start; add, rename, switch off; cash stays on); Stripe and PayPal are recorded by themselves. Every payment and credit-note refund carries one. The counter's **cash drawer** (`/p/pricing/cash`, any staff): opened with a float, one open at a time (a unique flag), each cash payment and cash refund in its currency counts in it (`drawer_id`), closed with what was counted: expected (float + cash in − cash out, `drawerCount`), counted, the difference (Short, Over, Balanced) and who; closed drawers are a history table, and a payment counted in a closed drawer can't be removed. **Payments by method** for a date range on the same page, and `payments-by-method.csv` (administrators, csv-safe cells). **`paidRental`** service: `{ invoiceId }` → the invoice's rental lines with the gear each is for (`m<id>`/`k<id>`, `p_pricing_lines.target`), quantity and amount, the discount and other lines' totals, `days`, `paid`. When an invoice becomes paid in full Pricing calls the service **`invoicePaid`** (`{ invoiceId }`) on every other installed plugin that provides it, in the payment's transaction (a convention, not a new hook: a plugin without it answers null; one that throws is logged and skipped). Audited with ids and counts only. |
| `kiosks` | Named self-service screens (Kiosks, menu Program). An administrator adds a kiosk, ticks what it offers from every plugin's `kioskModes` (each with what it does; one from a plugin not installed reads **Install X to use this**), sets their order and copies its address, `/p/kiosks/open?k=<id>`. Several choices make a start screen of big buttons; one opens straight to it once locked. Staff open the address on the device, press **Lock this screen as a kiosk**, and the lock opens the start screen and its choices' pages only (`kioskPaths`). Its own choice, **Find my booking**: a booking number and the email on it (posted, never in the address; the same words for a wrong number and a wrong email; 8 wrong tries per 10 minutes) answer its state, dates, how much gear and what is owed. Created, changed, removed and each press are audited by kiosk and choice only. Uninstalling stops every kiosk (a locked screen goes back to the sign-in) and keeps them. |
| `packages` | Gear that rents together under one name and one day price (/p/packages): administrators name a package, list its gear (models, options, kit models, how many of each), price it and, with the Storefront, put it on the shop; a new one can start as a copy of another. On New booking (the `gearSets` hook) and in the shop it is one line that opens to show what is inside and can’t be changed; other gear goes beside it. It is offered only as many times as all its gear is free. Booked, its gear is ordinary lines, scanned as always; the booking keeps the name, price and gear it was booked with. A line can’t go below what came with a package (`beforeBookingChange`); its Packages page adds one or takes it off whole. Services: `onBooking`, `prices`, `onShop`. |
| `storefront` | A public rental website (`/gear`, `/packages`, `/about`, `/locations` and `/cart`, with its dates, packages and kinds of gear on the home page): a catalog with a pick-up and return date picker and how many are free (`core.available`, less what is already in the cart, never more; never who has the rest), a page per product with its picture, description and day rate (Pricing), an about page (founders and staff, with photos) and locations (address, phone, hours; LocalBusiness data with the Opening hours plugin's `week`, shown as its `front` says). Indexable, with titles, descriptions, canonical links, Product, Organization, ItemList and LocalBusiness data and a sitemap. A cart kept on the server behind a random token in a cookie (`ps_storefront_cart`, its SHA-256 kept); checkout takes name, email, phone and company, and a damage waiver (a percent of the rental: Pricing's one waiver setting, through its `waiver` service; with it at 0 the choice reads "No damage waiver") or the customer's own certificate of insurance (kept through Insurance's `addCertificate`, refused in words without it). One transaction: `core.findOrCreateBorrower`, `core.createBooking` (its refusals in words; Opening hours' `checkTimes` first), the certificate, and Pricing's `invoiceForBooking` with the waiver line and a deposit (a percent of the total, a setting), issued so its pay page opens. The confirmation (`/pub/storefront/order/<48 hex>`, noindex) shows rental, waiver, tax, total, the deposit due now and the balance, and **Pay the deposit** opens Pricing's pay page. Optionally staff confirm each order first (the booking holds the gear; the pay link is emailed on confirming; declining cancels it and voids the draft invoice). A hidden box stops robots; each cart gets 10 checkout tries an hour on top of the core's per-address limit. **An email already on file is held**: nothing is booked or invoiced; the order (gear, dates, insurance choice, a certificate's file) waits in `p_storefront_held` and a link goes to that address (`/pub/storefront/confirm/<48 hex>`, 24 hours, once; opening it changes nothing, its button books inside one transaction and re-checks the dates and what is free). A cart that came from the Customer portal (`/pub/storefront/cart/portal/<token>`, one use, 10 minutes) carries the portal session, and an order whose email is that signed-in customer's books at once (`orderRoute` in `shop.ts`). A new email books as before. **At a counter kiosk** (`/p/storefront/kiosk`, a kiosk page, offered to Kiosks as **Rent gear**): dates, then the gear list with what is free, then the invoice (both insurance choices side by side), then name, email, phone, insurance (the damage waiver, or their own certificate shown at pick-up: no upload on a shared screen) and, with Terms installed, its rental terms with a tick (their print kept on the order). The same `checkoutCart` and `placeOrder` as the website; the order says Kiosk. The cart's token rides in the page's address (a staff session carries no shop cookie); a kiosk cart untouched for 20 minutes goes, and its page goes back to the dates after 3 quiet minutes. Done shows the booking number, the invoice, and a code to scan that opens Pricing's pay page on the customer's own phone (when a pay way is ready and the app's address is set), else **Pay at the counter**. An email on file is held as on the website. The audit log has ids and counts only; no address carries anything about a person. |
| `portal` | A customer portal at `/account` (sign-in at `/account/signin`), noindex and never stored by the browser. **Sign in by email, no password**: a typed address that is on file gets a link (`/pub/portal/link/<48 hex>`), only its SHA-256 kept, single use, 15 minutes; the page answers the same words whether or not the address is on file (and whether or not its limit was reached); 3 links an hour per address (counted under a hash) and 10 per network (`ctx.network`). Opening the link changes nothing (mail scanners); its button signs in. The session is the portal's own httpOnly cookie (`ps_portal_session`, a hash kept), never a staff session, 30 days, ended by **Sign out**, **Sign out everywhere** or staff. Pages: **Your rentals** (out now, coming up, past; dates, gear, status in words; the signed checkout record's PDF through the Checkout agreement; **Book again** with the Storefront), **Invoices and quotes** (with Pricing: lines, tax, total, deposit, paid, balance, PDFs, credit notes, a Pay button to Pricing's pay page, Accept on a sent quote), **Insurance** (with Insurance: expiry in words, upload a renewal through `addCertificate`), **Your details** (name and phone; a new email address is used only once a link sent to it is pressed, and the old one is told), **Download your records** (JSON, their own record only). With the CRM, a contact at a company also sees colleagues' rentals and invoices billed to the company, and the page says so. Every record, page and file is checked against the signed-in customer (`mayOpen`); another's is the same 404 as one that doesn't exist. Staff: a notice on each borrower's page (used it or not, last sign-in, devices signed in) and **Sign them out everywhere** at `/p/portal?borrower=<id>`. See [docs/privacy.md](/hosting/privacy). |
| `projects` | Projects group several bookings as jobs (prep, shoot, wrap) for a customer, and a CRM company when the CRM is installed, with a type and statuses administrators list in order (Settings → Plugins; the last is the closed one). A job is made from the project (a new booking through `core.createBooking`) or a booking already made is added from its page. **Deliveries and collections** per booking: address, a window inside the booking's times, a driver from staff (never two windows at once), a cost; the **Run sheet** lists a day's in time order, printable. **Services** (administrators: name, priced by the hour, day or each, a price and an internal cost) are added to the project or one of its jobs; a job's go on its quote and invoice through `extraCharges`. **Job results**: income (Pricing's issued invoices, else an estimate of the gear at its day rates plus services; services on the project at their price) against costs (services' internal cost, deliveries, cost lines staff add, other plugins' `bookingCosts`). **Close and lock** freezes the results and refuses the jobs' gear and return-time changes (`beforeBookingChange`) and the project's own changes until an administrator reopens it. Audited with ids and counts only. Events `projects.closed`, `projects.reopened`. |
| `crm` | Companies (billing address, tax ID, phone, email, website, notes) and contacts (role, phone, email, notes, an optional company, and optionally one borrower: one borrower is one contact). A timeline per company and per contact: the linked borrowers' bookings, their invoices and payments while Pricing is installed (it works without it), and dated notes staff add. Search across both. A linked borrower's page and bookings link to their contact. With Pricing, a draft invoice or quote can be billed to a company (`billTo`): its name, billing address and tax ID print under Bill to, with the borrower as "Attn:"; an issued invoice and a sent quote keep what they printed. A new invoice or quote of a borrower who is a contact at a company starts billed to that company (`billByDefault`), and the draft offers **Bill <person> instead, or another company**; an invoice made from a quote, and a quote's next version, are billed as the quote was. Administrators import and export companies and contacts as CSV (formula cells start with `'`), export one contact (JSON or CSV) and delete one for good (the contact and its notes; nothing of them stays in `p_crm_*`). Contact details are never in the audit log (ids and counts only). See [docs/privacy.md](/hosting/privacy). |
| `stripe` | A Pay button on open invoices through Stripe Checkout, with the admin's own secret key (stored encrypted). Paid only when Stripe says so: on the way back (`/in/stripe/return`, the session is fetched from Stripe) or from Stripe's signed `checkout.session.completed` post to `/in/stripe/events`. Once per session. |
| `paypal` | A Pay button on open invoices through PayPal (Orders v2), with the admin's own client ID and secret, sandbox until switched to live. The order is captured from the server on the way back (`/in/paypal/return`) and counts only when PayPal answers COMPLETED. Once per order. |
| `google` | Sign in with Google Workspace (your OAuth client; optionally one Workspace domain only). Only an existing staff account with the same email signs in; nobody is given an account. With **Email features** ticked, an administrator connects one Gmail mailbox (read and send scopes, offline token stored encrypted): it becomes a choice under Settings → Email and an inbox the AI helper can read. |
| `microsoft` | The same for Microsoft Entra ID, one tenant (its directory ID is required: no "common"). Email features connect one Outlook mailbox through Microsoft Graph (Mail.Read, Mail.Send). |
| `assistant` | The AI booking helper. Staff type a request, or pick an email from a connected inbox (Google or Microsoft with Email features) or one Postmark forwarded to `/in/assistant/postmark` (Basic auth with the plugin's inbound password), and a model on any OpenAI-style endpoint (Ollama, vLLM, a hosted one with your key) drafts a booking. Only catalog ids survive, quantities are capped, times checked; the borrower list never goes to the model (names and emails are matched here). Every field of the draft is editable, and nothing is booked until a person presses **Make this booking**, through the core's availability checks, once. |

Signatures and agreement texts are rows the database refuses to change or delete (triggers). A new wording is a
new version; a signature keeps the version it signed.

## Webhooks: what is posted

Webhooks (its link on Settings, once it is installed) posts one JSON body per event to each endpoint that wants it,
within a minute of the event. Every body has the same envelope:

```json
{ "id": "evt_412", "type": "booking.created", "at": "2026-12-05T17:02:11.000Z", "data": { "booking_id": 37, "lines": 2, "units": 3 } }
```

`data` always holds the record's id (`booking_id`, `borrower_id`, `model_id`, `invoice_id`, `import_id`), then the
counts saved with the event. With **Include names and emails** ticked on the endpoint, booking events also carry
`data.booking`: `{ "status", "pickup_at", "return_at", "borrower": { "id", "name", "email" } }`.

| Type | When | `data` besides the id |
|---|---|---|
| `booking.created` | A booking is made (on its page, by the helper or at the counter; bookings brought in on the Bookings spreadsheet are one `catalog.changed` with `sheet: "bookings"` instead, so an import of 500 old bookings is one post, not 500) | `lines`, `units` |
| `booking.changed` | Its gear, return time or borrower changes | `qty` when a line changed |
| `booking.cancelled` | A booking is cancelled | nothing |
| `gear.out` | An item or kit is scanned out, counted stock is handed over, or a scan-in is undone (the item is out again) | `item`, or `kit` and `items`; counted stock: `model` and `qty` |
| `gear.in` | An item comes back (scanned or marked by hand), or counted stock is counted back | `item`; counted stock: `model`, `back`, `missing` and `damaged` |
| `borrower.saved` | A borrower is added or changed | nothing |
| `catalog.changed` | Gear is added or changed, or a spreadsheet is imported | `items` for added items; `sheet`, `added`, `changed`, `problems` for an import |
| `invoice.created` | An invoice is made (Pricing) | `booking`, and `followup: true` for a second invoice |
| `invoice.paid` | An invoice is paid in full (Pricing) | `total_cents` |
| `pricing.quote.sent` | A quote is sent (Pricing) | `total_cents` |
| `pricing.quote.accepted` | A quote is accepted on the borrower's page (Pricing) | `booking` (0 when nothing was booked) |
| `pricing.credit_note.issued` | A credit note (a refund) is issued on an invoice (Pricing) | `credit_note`, `amount_cents` |
| `test` | **Send a test** on the page | `message` |

**The same event can arrive twice** (a receiver that answered after the time-out, or a server restarted in the middle
of a send). Keep the `id` of what you have handled and ignore a repeat. Deliveries to one endpoint go in order; different
endpoints are sent at the same time, so a receiver that is down doesn't hold up the others. A post that doesn't answer
2xx within 10 seconds is tried again after 1, 5, 30, 120 and 360 minutes, then marked failed in the log. Redirects are
not followed.

**Check the signature** before you trust a body. `X-CineCheck-Signature` is `t=<unix seconds>,v1=<hex>`, where `<hex>`
is the HMAC-SHA256 of `<t>.<the raw body>` with the endpoint's secret (`whsec_…`, shown once when it is added). In Node:

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verified(rawBody, header, secret, toleranceSeconds = 300) {
	const t = Number(/(?:^|,)t=(\d+)/.exec(header ?? '')?.[1]);
	const v1 = /(?:^|,)v1=([0-9a-f]{64})/.exec(header ?? '')?.[1];
	if (!t || !v1 || Math.abs(Date.now() / 1000 - t) > toleranceSeconds) return false;
	const want = createHmac('sha256', secret).update(`${t}.${rawBody}`).digest();
	return timingSafeEqual(want, Buffer.from(v1, 'hex'));
}
```

Use the body exactly as it arrived (not parsed and written out again).

**Addresses.** An endpoint must be https, except `localhost` and `127.x` on the server itself. A receiver on your own
network with no certificate (n8n at `http://n8n:5678/…`, Home Assistant at `http://192.168.1.20:8123/…`) needs the server
started with `WEBHOOKS_ALLOW_HTTP=1`, which allows plain http to 10.x, 172.16–31.x, 192.168.x and names with no dots,
and nothing else. The cloud metadata address (169.254.169.254 and its IPv6 forms) is always refused.

## Installing and uninstalling

Settings → Plugins lists every plugin, one row each: what it adds and an **Install** / **Uninstall** button. Each
plugin also has a page of its own, `/admin/settings/plugins/<id>`, with the same buttons, **Open**, and its settings form
(administrators only). Every installed plugin has a card under **Plugins** on the Settings page, so its settings are
one click from there; installing one that needs a key opens its page. Installing runs the plugin's migrations not yet run and switches it on, in one
transaction, so a failing migration leaves it off. Uninstalling switches it off and **keeps its tables**: installing
again brings everything back.

Page actions: SvelteKit needs action names when the route loads, so pages made of blocks (and every uploaded
plugin) post to one action, `act`, with a hidden `_action` naming the plugin's action. Svelte pages of bundled
plugins keep their own named actions. Each checks again that the plugin is on and the page has that action.

**Migrations after an update.** At start-up, and when an uploaded file is replaced, each installed plugin runs the
migrations it hasn't run yet, in one transaction. One that fails switches that plugin off (its tables stay) and
its row says why; the others carry on. Fix it and press **Install** again.

## Pages as data (blocks)

A page's `load(ctx)` returns `{ title, intro?, blocks: Block[] }`. The core draws it with its own components:
light and dark, phone width, accessible, and **without JavaScript** (every form is a plain POST). Nothing a plugin
returns becomes HTML: text is text, links are same-app paths only.

Required fields are in **bold**; the rest may be left out.

| Block | Fields |
|---|---|
| `heading` | **`text`**, `level` 2 or 3 |
| `text` | **`text`**, `muted` |
| `notice` | **`tone`** ok/info/warn/error, **`title`**, `text`, `items` (points to check, a list of up to 30 lines), `action` { label, href } |
| `facts` | **`items`** [{ **label**, **value** }] |
| `stats` | **`items`** [{ **label**, **value**, hint, href }] (big numbers; with `href` the number links to what it counts, an address on this site such as `/p/productions#approved` for a section with that `id`) |
| `cards` | **`items`** [{ icon, **title**, text }], `label` (icons from `PLUGIN_ICONS`) |
| `bars` | **`title`**, **`items`** [{ **label**, **value** }], `unit` (a word, or `[one, many]` such as `['checkout', 'checkouts']`; a bar chart drawn in SVG, the numbers always shown). **Numbers over time are `over: 'time'`**, never a table: the items are times in order, drawn as columns (up to 12) or a line, with their numbers and a CSV under it; `say` on an item is its whole date for the readout (“Dec 14 to Dec 20”). `spans(from, to, zone)` in `kit.ts` cuts dates into days, weeks or months |
| `table` | **`caption`**, **`columns`**, **`rows`** [{ **cells**, actions }], `empty`. A cell is text, a number, or { text, href, tone, note }; `note` is a quieter second line under it (an email under a name). A row action is { **label**, **action**, **values**, confirm, tone }: a button posting `values` to `action` (with `confirm`, behind a dialog). Send every row: past 25 (or the number the reader chose) the app shows the first ones with **Show more** under them. `first` starts it shorter (10, say), for one of several tables on a page. A table with `foot` or in a `paper` section is never cut. On a phone each row is a few lines, led by its first cell, so put the name there; a cell of `—`, or an empty one, is left out. |
| `form` | **`action`**, **`submit`**, **`fields`**, `title`, `tone` (`danger`, or `quiet` for a form that isn't the page's main action), `inline`, `id`, `layout` (`pairs` or `groups`), `submitTop` (a long form: the button above the fields too), `method` (`get`) |
| `copy` | **`label`**, **`value`**, `hint`: a read-only box with a Copy button (with JavaScript), for a link someone is meant to pass on |
| `links` | **`items`** [{ **label**, **href**, current, primary, count }]; buttons by default (`primary`: the page's main action, a solid button); `style: 'choices'` with a `label` draws them as chips for views of one page (a date range), the `current` one marked, each with its `count` when given ("Open 3"; a page with counted chips needs no stat tiles repeating them); `style: 'plain'` is a line of text links; `style: 'list'` with a `label` is a short labeled list of text links ("Money": Quotes, Cash drawer…) |
| `later` | **`id`** (letters, numbers, `-`, `_`), **`title`**. A chart that reads a lot: the page opens with its title in a box and asks the page's own `later(ctx, id)` for its blocks when it comes near the screen, **one after another, never two at once**, so a page of charts opens fast and is easy on the database. `later` answers `Block[]` (charts and text, no forms), or null for an id it doesn't have; the same people may ask as may open the page, and `ctx.url` is the page's own address. On a page's top level, on staff pages. Without JavaScript a link on the page draws them all. A page with more than one chart that each run their own query uses this |
| `pictures` | **`label`** (names the grid for screen readers), **`items`** [{ **src**, **alt**, **w**, **h**, href, caption, actions }], `empty`. `src` and `href` are addresses on this site; `w` and `h` the picture's own size. A picture's actions are row actions, as in a table |
| `section` / `fold` | **`title`**, **`blocks`**, `note`, `id` (a fold starts closed unless `open`, and opens by itself for its forms' answers) |

A field is { **name**, **label**, **type**, value, options, hint, required, min, max, search, searchMin,
optionalText, hideLabel, group }, `type` one of text, textarea, number, date, datetime, time, email, select, checkbox, hidden, scan, file (with `accept`; the form posts multipart and the action reads a `File` from `ctx.form`; with `multiple: true` several at once, read with `ctx.form.getAll(name)`, skipping empty ones, and the hint says the server's total limit, `bodyLimitBytes` in `src/lib/images.ts`). A post over `BODY_SIZE_LIMIT` is answered on the page in words, never an error page.
A field that isn't `required` gets "(optional)" after its label unless it has `optionalText: false` (for one of
two fields that answer one question together). A select with `search: true` filters its options as letters are
typed (a long list of borrowers); with `searchMin: n` it lists nobody until `n` letters are typed. The names are
still in the page, though: a screen anyone can read (a kiosk) should look names up on the server instead, with a
form whose `method` is `get` (its fields go in the address and `ctx.url` reads them; `action` is ignored), as Lab
check-in's "Find my name" does. A form with `layout: 'groups'` puts consecutive fields that share a `group` in
one fieldset with the group as its legend, a row on a wide screen, so each label can be short.

A select's `options` are `[{ value, label }]`, for example
`options: [{ value: 1, label: 'Studio A' }, { value: 2, label: 'Studio B' }]`. Plain text, `['Studio A', 'Studio B']`,
is taken as both the value and the label. Everything a page or an action returns must be plain data (text, numbers,
true or false, lists and objects of them): a function or a class is dropped, and a `Date` is drawn as its ISO text,
so format dates yourself. An action's `message` is text.

Each block is checked before it is drawn (`src/lib/server/blocks-clean.ts`): missing lists become empty and
nulls are dropped. A block that still can't be drawn (an unknown `type`, a required field missing) is replaced,
for administrators, by a notice naming the block and what is wrong; other staff don't see it.

A setting (`settings`) is { key, label, type, default, hint, min, max, maxLength }, `type` one of text, textarea,
number, boolean, monthday or secret. A `textarea` keeps its lines, up to `maxLength` characters (4,000 by default;
a text setting 500), and a longer one is refused, never cut. A number setting with `min` or `max` says so on the form, and a value outside them is refused. A
`secret` (a password or an API key) is a password box: it is stored encrypted with the server's `SECRET_KEY`, never
shown again (the form only says whether one is set), and your plugin reads the plain value in `ctx.settings` on the
server. Without `SECRET_KEY` a server on SQLite uses a key of its own; on Postgres the form refuses to save it and says how
to set it.

An action gets `ctx.form` and returns `{ ok, message, errors?: { field: words }, values?: { field: typed } }`,
shown on the form that sent it (errors under their fields, what was typed kept), or `{ redirect: '/a/path' }`.
`reveal: { label, value, hint?, qr? }` shows a value this once at the top of the page with Copy (a new secret, a feed
link); it is never shown again, so keep only a hash of it. With `qr` (text) it also draws a QR code of that text for a phone
to scan.

## Kiosk pages

A page marked `kiosk: true` (the lab check-in screen is one) shows **Lock this screen as a kiosk** to staff. A locked
browser opens only that page, its own forms included, and goes back to it from any other address; other forms are
refused (403). The menu, Sign out and the theme switch are hidden. **Staff: unlock this screen** at the foot of the
page asks for the password of the account signed in on that browser (ten wrong tries wait 15 minutes). Locking and
unlocking are in the audit log as `kiosk_locked` and `kiosk_unlocked`. Uninstalling the plugin releases the lock.
The lock keeps passers-by on the page; it isn't a boundary against someone who clears the browser's cookies, and the
unlock page says so. Code: `src/lib/server/kiosk.ts`, the check in `src/hooks.server.ts`, the page `src/routes/kiosk`.

The agreement plugins' sign pages are kiosk pages too: their button reads **Lock this screen, then hand it over** and
comes before the agreement. A locked page's action that would send the browser elsewhere (back to the rental) stays
on the page with `done=1` instead, so the page can thank the signer. When a borrower has both agreements to sign
for the same booking, the locked page of the first goes straight on to the second (each sign page's `kioskPaths`
opens the other), so staff hand the screen over and unlock it once. A checkout agreement already signed for the
booking's gear shows the thanks only, and a second signature is refused.

**One lock, several pages.** A kiosk page may answer `kioskPaths(ctx)` (`{ db, url, settings, core, now }`): the other
kiosk pages a lock on it also opens, at most 20. Each must itself be a `kiosk: true` page of an installed plugin, or it
is left out; it is asked on every request of a locked browser, so keep it quick. A locked browser on one of those pages
sees **Start over** (back to the page it was locked to) and goes back there by itself after 3 quiet minutes (10 without
JavaScript); `ctx.kiosk` is the page it is on (a lab's check-in reads its lab from it), and an action's redirect may go
to any page of the lock. A page's `load` may answer `{ redirect: '/…' }` to send the browser on (a same-app path; under
a lock, only to a page the lock opens). A page that draws its own top row with a Start over of its own answers
`kioskHeader: true` in its data, and the core's Start over is left out (the Storefront's rental counter does: its
Start over also ends the customer's list). Kiosk pages are sent with `Cache-Control: no-store`, so the browser's Back
button asks the server again instead of showing the last customer's page. A locked screen's footer has no links out.

**Kiosk choices (`kioskModes`).** A plugin offers what a kiosk can do as a list of choices, readable while it is not
installed (so the Kiosks plugin can gray them out):

```ts
interface KioskMode {
  key: string;                 // letters, digits and dashes, unique in this plugin
  label: string;               // what a person presses: "Rent gear"
  description: string;         // one or two plain sentences: what someone does there and what happens (the setup page)
  prompt?: string;             // one short line to the customer under the button: "Pick your dates, choose gear, see the price and book"
  path: `/p/${string}`;        // one of this plugin's kiosk: true pages
  also?: Array<`/p/${string}`>;  // more of its kiosk pages the same choice moves between (find your name, then sign)
  icon?: PluginIcon;
  needs?: string[];            // other plugins it needs installed too, by id ("pricing")
  choose?: { label: string; param: string; options(ctx: HookContext): Array<{ value; label }> }; // one thing picked at setup (which lab), added to path as ?param=value
  unavailable?(ctx: HookContext): string | null; // installed but nothing to do yet (no gear has a day rate): why, or null
}
```

`core.kioskModes()` answers every plugin's choices as `KioskOffer`s: `ready` (the plugin and its `needs` are
installed), `missing` (names to install first, the plugin's own first), `choose` with its options now (empty while
not ready), `prompt` ('' when none) and `blocked` (what `unavailable` answered while ready, else null). The start
screen shows a choice's label and `prompt`, never its `description`, which is for the setup page; a `blocked` choice
is left off the start screen and the setup page says why. **Rent gear** is blocked while no gear on the shop has a
day rate. A path that isn't one of the plugin's own pages is left out. Offered now: `storefront` **Rent gear** (needs
`pricing`), `lab-checkin` **Check in to a lab** (picks the lab), `user-agreement` **Sign the user agreement** (find your
name, then the sign page), and `kiosks` **Find my booking**. A counter screen for customers could offer one the same
way. The Kiosks plugin (below) is what uses them.

## Write your own



An uploaded plugin is **one `.mjs` file** that `export default`s a plugin object, with pages as blocks only (no
Svelte, no imports from the app). The worked example is `examples/plugins/notice-board.mjs`: a table of notices,
a form to post one, a confirmed row action to take one down, its own table in both databases.

- The server's owner turns uploads on with **`PLUGIN_UPLOADS=on`**. Files are kept in `PLUGIN_DIR` (default:
  `plugins` next to the SQLite file, else `data/plugins`), one `<id>.mjs` each; nothing else is ever loaded.
- **An uploaded plugin runs inside CineCheck with all of its rights.** It can read and change every record. There
  is no sandbox. Upload only code you wrote or have read. That is why the switch is the server owner's, not a button.
- Only administrators upload. The file is checked before it is kept: an id of lowercase letters, digits and dashes
  that isn't a bundled plugin's, a name and description, migrations that only touch tables starting `p_<id>_`
  (dashes as underscores), menu links to its own pages. A file with the same id replaces the old one.
- It loads at once, no restart. Press **Install** on its row. **Delete file** (behind a confirmation) uninstalls it
  and removes the file; its tables stay.

## Colors in a plugin's page

A bundled plugin with Svelte pages (the Storefront, kiosks) draws with the tokens in `src/lib/styles/tokens.css`,
never a color of its own, so the program's palette (Settings → Colors) carries through:

| Token | For |
|---|---|
| `--accent-ink` | links, the current item, focus: the main color, readable as text in light and dark |
| `--btn`, `--btn-text` | the page's main button (near-black or the main color, as the program chose) |
| `--selected`, `--secondary-ink` | a selected row, chip or tab: the second color |
| `--tertiary-ink`, `--tertiary-bg` | tags and small highlights (audience tags, shop prices): the third color |
| `--ok`, `--warn`, `--err` (and `-bg`) | status only; these never follow the palette |

Every `*-ink` is already checked at 4.5:1 on each surface, in both themes. Pages made of blocks get all of this
without doing anything.

## Documents (PDFs)

A plugin never draws a PDF. It hands `ctx.core.document(spec)` a `DocumentSpec` (`src/lib/plugin-api.ts`): a kind
("invoice", "quote", "checkout-record"…), a title and number, an optional stamp (Paid, Void, Signed), up to two
parties, facts (label and value pairs), a table (columns with alignment and width, rows, totals), sections in the
agreement editor's small markdown, signature boxes (a PNG drawing or a typed name, with a time and a note) and an
optional footer. The core lays it out on Letter paper with the program's letterhead (Settings → Documents: name,
accent, logo and up to five lines), wraps long text, carries the table across pages under a repeated header, keeps
the totals together and numbers the pages. More than 500 rows is refused in words. Overpass's Latin, Latin Extended,
Cyrillic and Vietnamese subsets are embedded (each only when the document uses it) and picked per character, so
"Łukasz Dvořák-Şahin" prints as typed; a character none of them has (Greek, Chinese, Japanese) prints as "?".
`ctx.core.unprintable?.(texts)` (optional) answers those characters, so a page that offers a PDF can say so before it
is made (Pricing's invoice and quote pages do). `fromLines` (optional) are lines printed under the name when Settings
→ Documents has none of its own (Pricing passes its "Your address and tax number on invoices").

Other plugins add to any document through `pdfSections`, given its `kind`, `ref` and `fill` (business, borrower,
number, title, date: the document's own words). The Terms plugin is the example: an administrator writes terms
once, with placeholders, and chooses which kinds print them.

**A fixed record keeps what applied when it was fixed**. A document spec may carry `fixedAt`
(ISO time): the moment the record became final (an invoice issued, a quote sent, a credit note made, an agreement
signed). It reaches `pdfSections` as `fixedAt` (null on a draft), and the document's `{{date}}` is that day. A plugin
whose sections can change (Terms) prints what applied to that record then, so a PDF downloaded again a year later says
what it said the day it was fixed. The Terms plugin's `pin` service (`{ kind, ref, at }`, `at` the same time as
`fixedAt`) keeps the terms versions that apply now with the record, inside the fixing transaction; it answers
`{ docs: [{ id, version }], print }`, where `print` is a SHA-256 of those versions' words as written, for a
signature's fingerprint (`dry: true` answers the same without keeping anything, for a record whose id comes from the
row about to be written). A record fixed before pins were kept prints the versions in force at its `fixedAt`. Pricing
pins on issue, send and credit note; the checkout and user agreements pin at signing (and paper records) and put
`print` in the signature's fingerprint (`terms_print`; older signatures verify as before). Contracts already hold a
snapshot of their terms. A new kind of fixed document passes `fixedAt` and calls `pin` the same way.

**What printed stays printed, plugins or not**. `ctx.core.documentSections?.(spec)`
(optional) answers what every installed plugin's `pdfSections` would add to a spec now, with the same filled words
`document` uses. The owner of a fixed record keeps that, with whatever else it printed, and passes it back later as
the spec's `keptSections`: when that is an array, `document` prints it and asks no plugin, so uninstalling Terms (or
any plugin with `pdfSections`) leaves the record as it was. Pricing keeps, on issue, send and credit note, the first
party as printed (the borrower's name, email and group, or the CRM company's bill-to), its own address lines
(`fromLines`) and those sections, in a `kept` JSON column on the record (`readKept` reads only the shapes it may
hold); later PDFs of anything but a draft print them (`withKept`). Records fixed before `kept` existed have none and
print today's values (no back-fill guess).

**The letterhead and the zone stay too**. `ctx.core.letterheadNow?.()` (optional) answers
the program's name and Settings → Documents' lines as they print now. A fixed record keeps them and passes them back as
the spec's `keptHead` (`{ name, lines }`), which `document` prints in place of today's name and lines (header and
footer), so renaming the program or changing Settings → Documents never changes an issued or signed record. Pricing
keeps `head` (Settings → Documents' lines, else its own address) and `zone` in `kept`, and a fixed record's dates are
written in the kept zone (`keptZone`). Signed records keep theirs on the signature row (`kept` column, migration
`004_kept` in the checkout agreement, `003_kept` in the user agreement; `KeptRecord` in `signoff-kit.ts`): the
program's terms as filled and shown on the sign page, the borrower's name as shown, the letterhead and the zone, read
with `readKeptRecord` and printed through `withKeptRecord` ("Agreed." under each of the terms). New signatures add a
hash of the kept terms and name to their fingerprint (`keptExtra`); older rows have none, so their fingerprint is
unchanged.

**Who an invoice is billed to** (`billTo`). A document's first party is normally the borrower. A plugin that knows
better (the CRM: a company with its billing address and tax ID) answers the `billTo` hook for `{ kind, ref,
borrowerId }` with a `party` (`{ label?, lines }`) and, optionally, an `action` (a link to change it). The document's
owner asks `ctx.core.billTo(kind, ref, borrowerId)`, which returns `{ party, actions }`: the first installed
plugin's party with lines wins (at most 8 lines of 200 characters), every plugin's action is kept, and a plugin that
throws is skipped. Pricing asks for `'invoice'` on the PDF, the staff invoice page (a "Billed to" fact and the
actions as links) and the public page, and falls back to the borrower when the party is null, so Pricing never names
the CRM and works the same with the CRM off. A new kind of document billed to someone asks the same way.

Serve a PDF as a staff file (`files`) or, for a link a borrower opens signed out, `publicFiles`: the key in the
address must find the record (the Pricing invoice's 48-hex token), or answer `{ missing: true }` for a 404.
A file's `type` is one of `application/pdf`, `text/csv`, `text/plain`, `text/calendar` or `application/json`
(anything else is sent as plain text).

## Notifications and the bell (optional)

- **`ctx.core.notify?.({ staffIds | role, title, href, kind })`** tells staff something happened. `role` is `admin`
  (administrators) or `staff` (everyone on staff); `title` is one short line (at most 140 characters), `href` a path
  inside the app, `kind` `"<plugin id>.<name>"`. It answers `{ ok, delivered, message? }`. The Notifications plugin
  (`notify`) stores one per person who wants that kind (each person chooses under the bell and by email) and emails
  those who chose email. Without it installed nothing happens (`delivered: 0`), so call it as optional. Put nothing in
  the title a staff member shouldn't see on a shared screen: never a borrower's note or contact details.
- **`hooks.bell(ctx & { staffRole })`** answers `{ count, href, label }` for the bell in the staff top bar: the first
  installed plugin that answers is drawn (the count in words beside it, never a bare dot). It is asked on every staff
  page, so keep it quick; it may tidy its own tables (Notifications catches up on the audit log there).
- **A plugin's reports** for Dashboards and scheduled reports: services `reports` (`[{ key, label }]`) and `report`
  (`{ key, days }` → `{ title, filename, csv }`, the CSV made with `csvCell`). Counts, never a person's figures.

## Events

`events: [{ type, label, actions }]` names what a plugin does that other systems may want: `type` is prefixed with
the plugin's id ("borrowing-limits.reached"), and `actions` are the audit actions (`ctx.core.audit`) that mean it.
Webhooks lists them beside its own events while the plugin is installed. An action that is one of the core's own is
dropped, so nothing of the core's is sent under a plugin's name.

## Permissions (custom roles)

`permissions: [{ key, label, hint?, admin? }]` declares what a plugin lets a role do; each key starts with the
plugin's id (others are dropped), at most 20. Every plugin also has `<id>.use` (its pages and menu) and `<id>.admin`
(its `admin` pages, `adminActions` and `admin` menu entries). A page or menu entry may name its own `permission`.
Pages get `ctx.can(permission)`; `ctx.staffRole` stays `'admin'` for someone holding `<id>.admin`. Guards run on the
server. See [roles](/settings/roles).

A menu entry may also say where it stands among the links plugins add to its group (`place: 'first' | 'last'`) and be
shown only while one of the plugin's yes-or-no settings is on (`whileSetting: 'apps'`).

## Money and notices, said by whichever plugin has them

- `currency(settings)` answers the currency this program keeps its prices in (`USD`). The first installed plugin with an
  answer says it for the core's own money fields too. Pricing is the bundled one.
- `deliverNotice(ctx, { staffIds | role, title, href, kind })` delivers what `ctx.core.notify` sends. The first installed
  plugin with it has the job; with none, notices go nowhere. Notifications is the bundled one.

## Adding to the API

A plugin gives its own records addresses under `/api/v1/` by listing them. Nothing else has to be changed: while the API
plugin is installed they are answered, appear in the OpenAPI document, and are tools for assistants.

```ts
import { fields, notFound, ok, S, textField } from '../../lib/api-kit.ts';

apiScopes: [{ key: 'loans:write', label: 'Close loans', hint: 'Close a long loan.', permission: 'loans.admin' }],
apiSchemas: {
  Loan: { type: 'object', properties: { id: S.id, note: S.str } },
  LoanNote: { type: 'object', required: ['note'], properties: { note: S.str } }
},
apiRoutes: [
  {
    op: 'closeLoan', method: 'POST', path: '/loans/{id}/close', scope: 'loans:write', writes: true,
    summary: 'Close a loan', body: 'LoanNote', ok: { status: 200, schema: 'Loan' },
    async run(ctx, { id, body, by }) {
      const note = textField(fields(body, ['note']), 'note', 500, true);
      const r = await ctx.db.run('UPDATE p_loans_loans SET note = ?, closed_at = ? WHERE id = ?', note, ctx.now.toISOString(), id);
      if (!r.changes) return notFound('loan');
      await ctx.core.audit('loan_closed', 'loan', id, by);
      return ok({ id, note });
    }
  }
]
```

- **`apiRoutes`**: one row for each address. `run` gets this plugin's own context (its settings and tables) and the call:
  `{ id, query, body, may, by }`. The key or the person, the limits, `Idempotency-Key` and the scope are dealt with
  before it runs. `writes: true` on one that changes something, `undoes: true` on one that takes something away,
  `tool: false` on one assistants shouldn't be offered. Two plugins can't have the same address or `op`: the first
  one has it, and the app's own always win.
- **`apiScopes`**: what a key can be ticked for, when none of the API's own fits. `permission` is what a person signed in from
  an app needs for the same thing; use one of your plugin's own (`loans.use`, `loans.admin`).
- **`apiSchemas`**: the shapes your addresses take and answer, as JSON Schema, by name.
- **`src/lib/api-kit.ts`** reads a request and refuses in the API's one shape: `fields`, `textField`, `intField`, `isoTime`,
  `page` and `paged` for lists, `ok`, `fault` and `notFound`. A mistake it finds is a 400 that names the field.
- A list takes `...PAGE` in its `query` and answers `{ data, next_after }`, with `updated_since`, so an app syncs yours as it
  syncs the rest.
- While your plugin isn't installed its addresses answer 404 `not_installed` with its name.
- Pricing's invoices are the bundled example: `src/plugins/pricing/api-invoices.ts`. An address, once released, keeps its
  name and its fields ([extending.md](/developers/extending)).

## An API handler (optional core route)

`api?: (ctx: HookContext & ApiHost, req: ApiRequest) => ApiAnswer` (to add an address, use `apiRoutes` above instead) answers `/api/v1/…`: the core's route
(`src/routes/api/v1/[...path]`) hands every request to the first installed plugin with one, and answers 404 when none
is installed. The bundled API plugin also answers AI assistants there ([AI assistants (MCP)](/developers/mcp)). `req` is `{ method, path, query, headers, body, network }` (body at most 1 MB, `network` a keyed hash
of the address). The answer is `{ status, json, headers? }` (no `json`: no body); only `allow`, `retry-after`, `www-authenticate` and `x-ratelimit-*` headers pass,
and no CORS headers are ever sent. No cookie is read: the handler checks its own keys. An app's token (`cca_…`) is read by the core, which
hands the handler the person in `ctx.person` (what they may do is asked again on every request), with `ctx.origin`, `ctx.connect(code, device)` and
`ctx.signOut()` to sign an app in and out, `ctx.core.apiParts()` for what installed plugins add, and `ctx.runPart(op, call)` to run one. The bundled API
plugin ([The REST API](/developers/api)) is the one user.

## Not built yet

A before-check-in hook, and plugin emails with their own templates.
