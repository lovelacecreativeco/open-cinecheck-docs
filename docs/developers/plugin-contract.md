---
title: The plugin contract
description: "Every hook, page block and service a plugin can use."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/plugin-api.md
---

CineCheck's core does checkouts: items, models, kits, borrowers, bookings, scan out, scan in, who has what,
labels and setup. Everything else (rooms, lab check-in, time tracking, production numbers, agreements…) is a
**plugin**, installed with one press under **Settings → Plugins**. All of them ship with the app.
An administrator can also **upload their own** plugin file, if the server's owner allows it (see "Write your own").
Nothing is ever downloaded: no marketplace, no code fetched at run time.

Why it is built this way, and which part to use for what you want to change: [extending.md](/docs/developers/extending).

- **Start here:** [Rules](#rules), [Write your own](#write-your-own), [The bundled plugins](#the-bundled-plugins),
  [Installing and uninstalling](#installing-and-uninstalling).
- **Join in what the core does:** [The interface](#the-interface),
  [What a plugin can ask the core (`ctx.core`)](#what-a-plugin-can-ask-the-core-ctxcore),
  [Services plugins offer each other](#services-plugins-offer-each-other), [Permissions](#permissions-custom-roles).
- **Scanning and stock:** [Another way to scan (`scanWay`)](#another-way-to-scan-scanway),
  [Taking gear out of service](#taking-gear-out-of-service-optional-core-writes), [Counted stock and options](#counted-stock-and-options),
  [Stock lent for a time](#stock-lent-for-a-time), [Label stocks](#label-stocks-optional).
- **Pages:** [Pages as data (blocks)](#pages-as-data-blocks), [Kiosk pages](#kiosk-pages),
  [Pages people find](#pages-people-find-search-engines), [The program's front](#the-programs-front-home-page-menu-short-addresses),
  [Colors in a plugin's page](#colors-in-a-plugins-page), [Documents (PDFs)](#documents-pdfs).
- **Telling others:** [Notifications and the bell](#notifications-and-the-bell-optional), [Events](#events),
  [Webhooks: what is posted](#webhooks-what-is-posted),
  [Money and notices, said by whichever plugin has them](#money-and-notices-said-by-whichever-plugin-has-them).
- **The API:** [Adding to the API](#adding-to-the-api), [An API handler](#an-api-handler-optional-core-route),
  [Not built yet](#not-built-yet).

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
8. **Reach the core through `ctx.core`**, never by importing `src/lib/server`. It makes the same checks the app's own pages make.
   Every call is in [What a plugin can ask the core](#what-a-plugin-can-ask-the-core-ctxcore).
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
  // run once each, in order, when first switched on
  migrations: Array<{ name: string; sql: string; postgres?: string }>;
  // a form on its page under Settings → Plugins (text, textarea, number, boolean, monthday, date, secret, fields; text
  // with `options` is a select; `required: true` on a setting it can't work without, so Install says what
  // to add and its card shows it until filled (with `showWhen`, only while it shows); a number with
  // `decimals: N` refuses more places than N in words, never rounds them away; `showWhen: { field, value }`
  // on one that is only of use while another setting has that value)
  settings?: SettingField[];
  menu?: MenuEntry[];                                 // { label, href: '/p/<id>…' }, shown while on; `everyday: true`
                                                      // puts it among the first shortcuts on Home
  homeWidgets?: HomeWidget[] | ((ctx) => HomeWidget[]); // what staff may put on their Home (see home.md)
  // what it counts, what that can be told apart by, and reports made of it (see reports.md)
  figures?: Figure[]; dimensions?: Dimension[]; reports?: Report[];
  // offered by Webhooks as "<id>.<type>" (see Events)
  events?: Array<{ type: string; label: string; actions: string[]; about?: string; permission?: string; gives?: EventGives[] }>;
  autoEmails?: AutoEmail[];                           // emails it sends by itself (see Automatic emails)
  // values on models, kit models, items or borrowers (see Record fields)
  fields?: RecordField[];
  pages?: Record<string, PluginPage>;                 // '' is /p/<id>, 'sign' is /p/<id>/sign
  kioskModes?: KioskMode[];                           // choices it offers a kiosk's start screen (see Kiosk pages)
  gearColumns?: GearColumn[];                         // columns that name gear by a key (see Gear made one)
  hooks?: {
    // Each may be async (return a promise); the host awaits it.
    // ctx (HookContext): db, core, settings, now, staffId, zone, and (optional) terms (the program's
    // wording) and program (its name)
    // inside the transaction
    beforeBooking?(ctx: HookContext, e: NewBookingEvent): HookResult;
    afterBooking?(ctx: HookContext, e: BookingEvent): void;                // after commit
    beforeCheckout?(ctx: HookContext, e: CheckoutEvent): HookResult;
    // after commit, once per item; counted stock: once per count
    afterCheckout?(ctx: HookContext, e: OutEvent): void;
    // after commit (cancelled by staff, or dropped empty)
    afterCancel?(ctx: HookContext, e: BookingEvent): void;
    afterReopen?(ctx: HookContext, e: BookingEvent): void;                     // a cancelled booking is put back
    // the moment for an automatic email has come: 'taken' means you deal with it, and no email goes
    autoEmail?(ctx: HookContext, e: AutoEmailEvent): 'taken' | void;
    // somebody connected their own mailbox at a service: keep `refresh` sealed and answer true
    ownMailConnected?(ctx: HookContext, e: { provider: string; address: string; refresh: string }): boolean;
    // an email that a person sends with a button: send it your own way and say how it went, or null
    sendAs?(
      ctx: HookContext,
      e: { to: string; subject: string; text: string; kind: string; attachments: EmailAttachment[] }
    ): EmailResult | null;
    beforeTransfer?(ctx: HookContext, e: TransferEvent): HookResult;
    afterCheckin?(ctx: HookContext, e: CheckinEvent): void;
    // a cap; can only lower; e.borrowerId when known
    availabilityRules?(ctx: HookContext, e: AvailabilityEvent): number | null;
    // stock lent for set dates (see Stock lent for a time)
    stockSupply?(ctx: HookContext, e: { modelId: number }): StockSupply[];
    // read-only (see Label stocks)
    labelFormats?(ctx: HookContext): { stocks: LabelStock[]; manage?: { label, href } };
    // read-only: more a label can say; gear is null when only the names are wanted
    labelPieces?(ctx: HookContext, gear: { items, kits, models } | null): LabelPiece[];
    // read-only
    pdfSections?(
      ctx: HookContext,
      e: { kind: string; ref: number | null; fill: Record<string, string> }
    ): Array<{ heading?: string; text: string }>;
    latestReturn?(ctx: HookContext, e: { bookingId: number }): { at: string; reason: string } | null; // read-only
    bookingNotices?(ctx: HookContext, e: BookingLook): PluginNotice[];        // read-only
    // read-only: rates and a running total on New booking
    bookingPrice?(ctx: HookContext, e: PriceAsk): BookingPrice | null;
    // read-only: gear offered under one name on New booking (see Gear sets)
    gearSets?(ctx: HookContext): GearSet[];
    // inside the booking's transaction
    gearSetsBooked?(
      ctx: HookContext,
      e: { bookingId: number; sets: Array<{ id: number; qty: number; parts: GearSetPart[] }> }
    ): void;
    // read-only: where "Came back damaged?" goes
    problemLink?(
      ctx: HookContext,
      e: { itemId: number; itemCode: string; bookingId: number | null }
    ): BlockLink | null;
    // read-only: minutes past the return time before a scan back says "Late"
    lateGrace?(ctx: HookContext): number;
    bookingLinks?(ctx: HookContext, e: BookingEvent): BlockLink[];             // read-only
    // read-only: buttons on an item's or a kit's page
    recordLinks?(ctx: HookContext, e: GearRecord): BlockLink[];
    // read-only: buttons on any other record's page
    aboutLinks?(ctx: HookContext, e: AboutRecord): BlockLink[];
    // read-only: your own part of a model's, kit model's, item's, kit's, person's or booking's page
    // (see On the record it is about)
    recordParts?(ctx: StaffContext, e: PartOf): RecordPart | null;
    // read-only: more fields on records, for those that depend on what is set up now
    recordFields?(ctx: HookContext): RecordField[];
    // one of your fields is about to change, inside the change: a throw stops it
    fieldChanging?(ctx: HookContext, e: FieldChange): void;
    // read-only: something to do about a whole list in “Needs attention” on Home
    listLinks?(ctx: StaffContext, e: AttentionList): BlockLink[];
    // read-only: your own columns on Bookings and Who has what
    bookingColumns?(ctx: StaffContext, e: ListAsk): BookingColumn[];
    // read-only: what fits the words typed in Find
    find?(ctx: StaffContext, e: { words: string }): FoundHere | null;
    // read-only: buttons when a new booking is refused because gear isn't free
    notFree?(ctx: HookContext, e: NotFree): BlockLink[];
    // read-only: buttons under an answer at Scan that wasn't a check-in
    scanLinks?(ctx: HookContext, e: ScannedEvent): BlockLink[];
    // read-only: stop a tag that only says the gear is near
    beforeScan?(ctx: HookContext, e: TagScan): ScanStop | null;
    // pictures of gear on the web, for a model's page
    pictureSearch?(ctx: HookContext, e: { words: string }): PictureAnswer | null;
    // read-only: the group box on a person's form
    groupField?(ctx: HookContext): { label: string; hint: string; names: string[] } | null;
    // staff set a person's group by hand
    afterGroup?(ctx: HookContext, e: { borrowerIds: number[]; group: string }): void;
    borrowerNotices?(ctx: HookContext, e: BorrowerEvent): PluginNotice[];      // read-only
    // read-only: what somebody needs before they can book, in words for them
    bookingSteps?(ctx: HookContext, e: BorrowerEvent): BookingStep[];
    waiting?(ctx: HookContext & { staffRole: 'admin' | 'staff' }): Waiting | null; // read-only
    // somebody leaves the staff (see Somebody leaves the staff)
    staffHolds?(ctx: HookContext, e: StaffLeaver): StaffHold[];                // read-only
    staffLeaves?(ctx: HookContext, e: StaffLeaves): string[] | void;           // in your own transaction
    // somebody's details are to go (see Somebody asks to be forgotten)
    keepsPerson?(ctx: HookContext, e: { borrowerIds: number[]; before?: string }): PersonKept[]; // read-only
    forgetPerson?(ctx: HookContext, e: BorrowerEvent): void;                   // inside the core's transaction
    scanNotes?(ctx: HookContext, e: ScanDone): string[];                       // read-only
    tick?(ctx: HookContext): void;                                             // about once a minute
    paymentReceived?(ctx: HookContext, e: PaymentEvent): void;
    // read-only: somebody is about to pay this invoice
    mayPay?(ctx: HookContext, e: { invoiceId: number }): { refuse: string } | { until: Date } | void;
    // read-only (see Documents)
    billTo?(ctx: HookContext, e: BillToEvent): BillToAnswer | null;
    // inside the core's transaction
    beforeBookingChange?(ctx: HookContext, e: BookingChangeEvent): HookResult;
    // read-only
    extraCharges?(ctx: HookContext, e: { bookingId: number }): ExtraCharge[];
    // read-only
    bookingIncome?(ctx: HookContext, e: { bookingIds: number[] }): BookingSum[];
    // read-only
    bookingCosts?(ctx: HookContext, e: { bookingIds: number[] }): BookingCost[];
    // read-only
    bookingsBehind?(ctx: HookContext, e: { records: Array<{ kind: string; id: number }> }): number[];
  };
  email?: EmailProvider;                              // a way to send the program's email (Settings → Email)
  payments?: PaymentProvider;                         // a Pay button on invoices (Pricing)
  signIn?: SignInProvider;                            // a "Sign in with …" button for staff
  inbox?: InboxProvider;                              // a mailbox the program can read
  ownMail?: OwnMailProvider;                          // the way to people's own mailboxes at a service
  // pages anyone with the link opens, at /pub/<id>/<key>/<rest>; `index: true` for a shop window (see Pages
  // people find)
  public?: Record<string, PublicPage>;
  // indexable addresses for /sitemap.xml: under /pub/<id>/, or its own short ones
  sitemap?(ctx: PublicContext): Array<{ path: string; lastmod?: string }>;
  // short addresses for its public pages: { '/gear': 'shop' } (see The program's front)
  addresses?: Record<string, string>;
  scanCommands?: Array<{ code: string; label: string; says: string; href: string }>; // its codes on the command card
  siteMenu?(ctx: PublicContext): SiteLink[];          // its links in the menu of the home page and of those pages
  home?(ctx: PublicContext): HomePart | null;         // what it adds to the program's home page
  indexFiles?: string[];                              // publicFiles keys search engines may fetch (product photos)
  // services other plugins call through core.use(<id>, name, args)
  provides?: Record<string, (ctx: HookContext, args: unknown) => unknown>;
  incoming?: Record<string, IncomingHandler>;         // posts from other services, at /in/<id>/<key>
  // for its row and page on Settings → Plugins
  category?: string; bestFor?: PluginAudience[]; icon?: PluginIcon; adds?: string[];
  worksWith?: Array<{ id: string; line: string }>;  // partners, and what changes with both on
  pricedPapers?: boolean;                           // it makes invoices or quotes: Settings → Documents speaks of them
  // /p/<id>/files/<name>, staff only (`missing`: a 404 in words; a picture: `cache: 'private'`)
  files?: Record<string, { admin?: boolean; make(ctx: PageContext): PluginFileOut }>;
  // /pub/<id>/files/<key>/<rest>, anyone with the link (a picture: `cache: 'long'`)
  publicFiles?: Record<string, (ctx: PublicContext) => PluginFileOut | { missing: true }>;
}
interface HookContext {
  db: PluginDb; core: CoreApi; settings: Record<string, unknown>;
  now: Date; staffId: number | null; zone: string;
  terms?: Record<string, string>; program?: string;
}
interface MenuEntry { label: string; href: `/p/${string}`; admin?: boolean; group?: MenuGroup; icon?: PluginIcon }
interface Waiting { count: number; label: string; href: `/p/${string}` }
// every call is awaited; `?` parameters, never values in the text
interface PluginDb {
  all<T>(sql: string, ...params: unknown[]): Promise<T[]>;
  get<T>(sql: string, ...params: unknown[]): Promise<T | undefined>;
  run(sql: string, ...params: unknown[]): Promise<{ changes: number; lastInsertRowid: number }>;
  dialect(): Promise<'sqlite' | 'postgres'>;
}
type HookResult =
  | { ok: true }
  | { ok: false; reason: string; hold?: boolean; action?: PluginAction; field?: 'pickup' | 'return' };
interface PluginAction { label: string; href: string }
interface PluginNotice {
  /** On a booking's page: also in the strip on top, beside pickup and return, and then not said again below. For the one
   *  number somebody opens the booking to see: { label: 'Margin', value: '$352.00 (80%)', note: 'Agreed' }. */
  fact?: { label: string; value: string; note?: string };
  /** On a booking's page: one button under `fact`, which presses `action` on this plugin's page `page` ('' for the first)
   *  with these values. Answer with { redirect: '/bookings/12?pressed=<plugin id>' }
   *  to bring them back: the page then says your `fact` as it is now. For what is done many times a day. */
  press?: { label: string; page: string; action: string; values?: Record<string, string | number> };
  tone: 'ok' | 'info' | 'warn' | 'error'; title: string; text?: string; action?: PluginAction;
}
interface PluginPage {
  // PageContext: db, core, settings, url, staffId, staffRole, can(permission), now, zone, terms, program,
  // rowsAtATime (rows a long list shows at a time; tables are cut for you)
  load?(ctx: PageContext): Record<string, unknown> | Promise<…>;
  actions?: Record<string, (ctx: PageContext & { form: FormData }) => Record<string, unknown> | Promise<…>>;
}
```

### What a hook is told

`e` is the second thing a hook gets. A name with `?` is not always there.

| Hook | `e` has |
|---|---|
| `beforeBooking` (NewBookingEvent) | `borrowerId`, `pickupAt`, `returnAt`, `lines`, `byScan`, `reopens?` |
| `afterBooking`, `afterCancel`, `afterReopen`, `bookingLinks` (BookingEvent) | `bookingId`, `borrowerId`, `status` |
| `bookingNotices` (BookingLook) | `bookingId`, `borrowerId`, `status`, `viewer?` |
| `scanNotes` (ScanDone) | `way`, `bookingId`, `itemIds`, `kitId` |
| `beforeBookingChange` (BookingChangeEvent) | `bookingId`, `what`, `returnAt?`, `line?` |
| `beforeCheckout` (CheckoutEvent) | `bookingId`, `itemId`, `itemCode`, `modelId`, `kitId`, `qty?`, `optionId?` |
| `afterCheckout` (OutEvent) | `bookingId`, `borrowerId`, `itemId`, `itemCode`, `modelId`, `kitId`, `qty?`, `optionId?` |
| `afterCheckin` (CheckinEvent) | `bookingId`, `itemId`, `assignmentId`, `qty?`, `modelId?`, `optionId?`, `missing?`, `damaged?` |
| `beforeTransfer` (TransferEvent) | `bookingId`, `fromBorrowerId`, `toBorrowerId`, `gearOut` |
| `availabilityRules` (AvailabilityEvent) | `bookingId`, `borrowerId`, `modelId`, `kitModelId`, `optionId?`, `pickupAt`, `returnAt` |
| `borrowerNotices`, `bookingSteps`, `forgetPerson` (BorrowerEvent) | `borrowerId` |
| `recordLinks` (GearRecord) | `kind`, `id`, `code` |
| `aboutLinks` (AboutRecord) | `kind`, `id` |
| `recordParts` (PartOf) | `kind`, `id` |
| `fieldChanging` (FieldChange) | `kind`, `id`, `field`, `from`, `to` |
| `pageLinks` | `href` |
| `listLinks` (AttentionList) | `list`, `count`, `bookingIds` |
| `bookingColumns` (ListAsk) | `list`, `bookingIds`, `wanted?` |
| `find` | `words` |
| `notFree` (NotFree) | `bookingId?`, `may`, `borrowerId`, `from`, `to`, `lines` |
| `scanLinks` (ScannedEvent) | `found`, `id`, `code`, `tag`, `may` |
| `beforeScan` (TagScan) | `way`, `bookingId`, `found`, `id`, `code`, `tag` |
| `ownMailConnected` (what connecting gives) | `provider`, `address`, `refresh` |
| `sendAs` (the email) | `to`, `subject`, `text`, `kind`, `attachments` |
| `autoEmail` (AutoEmailEvent) | `id`, `label`, `on`, `first`, `to`, `subject`, `text`, `attachments`, `bookingId`, `data`, `secret` |
| `billTo` (BillToEvent) | `kind`, `ref`, `borrowerId` |
| `bookingPrice` (PriceAsk) | `borrowerId`, `pickupAt`, `returnAt`, `gear` |
| `staffHolds` (StaffLeaver) | `staffId`, `name`, `email` |
| `staffLeaves` (StaffLeaves) | `staffId`, `name`, `email`, `to`, `keys` |

- **Who is it for?** `beforeCheckout` and `afterCheckin` don't say. Ask: `(await ctx.core.booking(e.bookingId))?.borrower_id`.
- **Counted stock** has no single item: `itemId` is 0 and `qty` says how many. After a count back, `missing` and `damaged` do too.
- Hooks that aren't in the table show what they get in the code above.

### Somebody leaves the staff

Does your plugin name a staff member who still has something to do, like a shift or a delivery? Then answer both hooks.

- `staffHolds` says what they hold: a `key` of your own, `count`, a `label` with the number in it, and `then`. `give` goes to whoever is
  chosen. `end` is stopped, like a link turned off. `look` is only listed, for a person to decide.
- `ticked: false` leaves the box empty to begin with. Use it for what is over, and for what others may still use.
- `staffLeaves` gets the ticked `keys` and `to`, which is null when nobody was chosen. **Check it again where it goes:** the other person may be busy then.
  Answer with what somebody should know, like "1 shift has nobody".
- Leave records alone. Who did something is history, and it keeps their name.
- Both are also asked about people who left long ago. If yours throws, the page names your plugin, and the account is gone all the same.

### Somebody asks to be forgotten

Does your plugin keep something about a borrower? Their details can go by hand, or on a schedule ([What is kept](/docs/hosting/privacy)).

- `keepsPerson` answers who has to stay, as `{ borrowerId, why }`, with `why` in a few words: "an unpaid invoice". You get up to 500 people at once,
  so ask your tables once. With `before`, the schedule asks: somebody your plugin has seen since then stays too.
- `forgetPerson` clears what your own tables say about them: a note, a photo, an address. Keep what others need, like a count or a signed paper.
- Rows that go with the person by `ON DELETE CASCADE` are taken for you.
- If either throws, that person stays whole. Nothing is half removed.

### How each hook behaves

- **The database may be SQLite or Postgres.** Write SQL both understand (see [The database layer](/docs/developers/database): `lower(x)` rather than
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
  refusal, such as "Sign now". With `print: true` it is a paper to print, like a link's (below).
- `availabilityRules` results are combined with `Math.min` over the core's own figure. `e.borrowerId` is the person
  when it is known (a booking being made or changed), so a rule can be per person; it is `null` on the plain catalog.
- `stockSupply` (optional; nothing changes while no plugin answers it) is stock lent for a time, such as a
  subrental: `{ key, qty, optionId, start, end, itemIds }` for a labeled model. See **Stock lent for a time** below.
- `beforeBooking` is asked inside the booking's transaction, before anything is written. Every plugin is asked, after
  the core's own rules (Settings → Rules, [rules.md](/docs/settings/rules)), and every refusal is listed with the plugin's name (a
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
  check in"). With `print: true` it is a paper to print: the printer, in a tab of its own.
- `recordLinks` adds same-app links to an item's or a kit's page (Tags: “Add a tag”), beside “Print its label”.
- `aboutLinks` adds same-app links under **More for this page** on every other record's page: a person's, a model's, and each
  plugin page that names its `record`. `kind` is what the activity record calls it (`borrower`, `invoice`). Only staff who may
  open your plugin see them.
- `recordParts`, `recordFields` and `fieldChanging` are in [On the record it is about](#on-the-record-it-is-about).
- `pageLinks` adds the same under a plugin's page that shows no one record: the Calendar, the list of quotes, the cash drawer. `href` is
  the page's address without `/admin`, as `core.pluginPages` lists it.
- `listLinks` adds same-app buttons under a list in **Needs attention** on Home, for something that deals with all of it
  (Workflows: “Write to everybody who is late”). `list` is `overdue`, `dropped_off`, `short` or `not_collected`, `bookingIds` the first 200.
  Home waits for the answer, so keep it to a quick read. A `note` on a link stands beside its button: that it is
  already looked after (“It is on: next Mon, 9 AM”).
- `bookingColumns` adds columns to **Bookings** and **Who has what**: [Columns on lists](#columns-on-lists).
- `find` adds what your plugin has to **Find** (Ctrl K): answer `{ label, rows: [{ label, note, href, icon }] }`, the best first. Six
  are shown, only inside the app. `findSettings` in `src/lib/find-setting.ts` matches words the way the rest of Find does. Both get a
  `StaffContext`: `staffRole` and `can(permission)` for whoever is looking, who may already open your plugin.
- `notFree` adds same-app links under **What would work**, on a new booking that was refused because gear isn't free
  (Waitlist: “Put Ada Park on the waitlist for 1 × Tripod”). `lines` holds only what is short: `modelId`, `optionId` or
  `kitModelId`, `qty` and `name`. Ask `may` first. A booking that became short after it was made asks too, with its
  `bookingId` and how many are `free` on each line, and shows the links with what is missing (Suppliers and subrentals:
  “Subrent 1 × Tripod from a supplier”): give a link here instead of a notice that says the same again.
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
  keeps the one somebody picks ([pictures.md](/docs/plugins/picture-search)). The first answer is used.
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
- `bookingIncome` and `bookingCosts` say what comes in on a booking and what it costs, for **what a booking earns**. Answer
  `{ bookingId, label, cents }` for each sum, in whole cents before tax, and the core adds up every plugin's in one place:
  `core.bookingResults(bookingIds)`. Bookings, projects and reports all read that one result, so a plugin that answers is in
  all of them with no change to any.
  - **Answer with your strongest figure alone.** A bill stands in place of the order it is for. Never give both.
  - **`stage` says how sure it is**: `planned` (an estimate), `agreed` (settled, not billed) or `final` (it won't change).
  - **`missing: true` when nobody can say yet how much.** `label` says what is missing ("No cost typed for the tripod"). It is
    shown beside the margin. Never answer 0 for something you don't know.
  - **`permission`** on a row, when it says more than everybody may know. Whoever shows a result looks at its `permissions`
    first. **Job profit** asks for `profit.use` on what your own gear costs. So does **Time on bookings** for the
    hours of staff in it, so that a margin on a booking, a project and an order opens for the same people.
  - A plugin that fails, or gives a row that can't be read, is said to be missing. It is never left out in silence.
- `bookingsBehind` says which bookings your records are a part of, by the kind your `core.audit` names: the booking of an
  invoice, or of every line of an order. Whoever keeps results (**Job profit**) asks it about what the activity record says was
  changed, so a list is right the moment a bill comes in. When a change takes a record away from a booking, name that booking in
  the audit line's data, as `booking` or `was_booking`: nobody could find it afterwards.
- `waiting` says what waits for the signed-in person (requests for an administrator to decide). Its `count` is
  shown on Home before its `label` ("1" then "production to approve": don't put the number in the label too),
  and beside the menu link whose `href` is the same address. Return `null` when nothing waits.
- `homeWidgets` are what staff may put on their own Home: a figure, a list or a chart, in the sizes it comes in
  ([Home](/docs/developers/your-own-widget-or-figure#a-widget-of-your-own)). `waiting` is for what must be seen; a widget is for what somebody likes to see.
- `figures`, `dimensions` and `reports` are what the plugin counts. Reports, dashboards, goals, alerts, Home, the API and
  workflows all read them ([Reports](/docs/developers/your-own-widget-or-figure#a-figure-of-your-own)).
- `scanNotes` says something about gear that just went out or came back, under the answer to the scan ("service due").
  Each is one plain line. It never stops a scan: `beforeCheckout` does that.
- `ctx.core` is what the core does for a plugin, in hooks and on pages:
  [What a plugin can ask the core](#what-a-plugin-can-ask-the-core-ctxcore).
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
  Settings → Email lists it once the plugin is on; only the one chosen there sends. `cameBack(settings)` says whether the
  service tells the program which emails came back; without it Settings → Email says it can't be seen here. `send` also gets `db` and
  `core` (a mailbox plugin reads its own stored token).
- **`payments`** (`{ label, ready, start(ctx, request) }`) answers the address to send a borrower to. The payment
  counts only when the plugin calls `core.paymentReceived({ invoiceId, amountCents, currency, provider,
  providerRef })` after the provider itself confirmed it; every plugin's `paymentReceived` hook hears it, and
  Pricing records it once per `providerRef`, only in the invoice's own currency.
- **`public`** pages need no sign-in: their address must carry its own proof (a long random token in `rest`). `staffBack: { label, href }` in its answer names the staff page it belongs to ("the invoice"): signed-in staff get a line above the page with the way back, and nobody else is sent it. For an address that leads nowhere (a made-up token) `load` answers `{ missing: 'what to say' }`, which the core sends as a 404 with those words.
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
- **`ownMail`** (`{ label, ready, imap, smtp, keepsSent, token }`) lets each person reach their own mail at a service. Your plugin only
  knows the way there. Another one keeps whose mailbox it is and shows it: it sends the person to
  `/signin/with/<id>?purpose=own-mail&next=/p/<its page>`, and its `ownMailConnected` hook gets the lasting key.
- **Menu entries** join a part of the left bar with `group`. Operations: `counter` (At the counter), `planning`
  (Planning), `people` (People). Resources: `catalog` (Gear), `care` (Looking after gear), `spaces` (Spaces),
  `crew` (Your team). Finances: `finances` (Money in), `purchases` (Money out). Then `communication`, `reports` and
  `workflows` (which also holds `signals`, Alerts and connections), an area each. Settings: `program` (Set up, the default).
  `account` puts a link on a person's own Account page. An area shows once it holds something. `admin: true`
  hides the link from staff who aren't administrators. `icon` gives it its own icon when the plugin's would
  repeat a link beside it. A `label` may name the site's words in braces (`{borrower}`, `{borrowers}`, `{booking}`,
  `{bookings}`, `{gear}`, `{room}`, `{staff}`): `'{borrower} portal'` reads "Student portal" at a school.
- **What stands beneath an entry.** `sub` lists the pages and views under it (`MenuSub`), folded out by a chevron:
  `sub: [{ label: 'Open', href: '/p/pricing?status=open' }, { label: 'Document numbers', href: '/p/pricing/numbering' }]`.
  Give it the lists people switch between and the plugin's own sub pages, not things to do and not what the entry opens
  already. Labels are short, since they are read under the entry's own. Each is shown only to somebody who may open its
  page (that page's `admin` and `permission`), and `whileSetting` hides one while a setting is off. `sub` may be a
  function of the hook context, for what each person has (their dashboards). It is asked on every page, so keep it to one
  small read. `words` on an entry or on one of these are what else somebody may type in Find for it; they are never
  shown. The view on screen is lit by its query. They are found by Find, and can be shortcuts on Home.
- **`under`** puts an entry beneath another page of the menu, the program's or another plugin's:
  `under: '/bookings'` puts Long loans under Bookings, `under: '/labels'` puts Label stocks under Labels. Where a person has
  no such page, the entry stands by itself in its `group`.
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
- **Papers with prices** (`pricedPapers: true`): the plugin makes invoices or quotes. Settings → Documents then asks
  whether those are grouped like the lists, and its sample is an invoice. Without such a plugin that page never
  mentions prices.
- **Works with** (`worksWith`) lists the plugins it does more with, one plain line each of what changes when both are
  on: `{ id: 'rosters', line: 'pick the class on the form, and its students fill the crew' }`. Its page under Settings →
  Plugins shows them as "Works with Class rosters: …", with Install beside a partner that is off. Each must be a real
  crossing, a `core.use` call from one to the other (a test checks), and the plugin keeps working with the partner
  off: `core.use` answers null then, and the plugin falls back and says so where it matters.
- **Record fields** (`fields`) put a value of the plugin's on the core's own records: `model`, `kit_model`, `item`
  or `borrower` (`on`, one or more). Each is `{ key, on, label, type, options?, hint?, unitSetting?, aliases?, min?, max?,
  admin?, column?, default? }`; `type` is `money` (stored as whole cents), `number`, `text`, `date` (a day, stored as 2026-07-29), `yesno` or `select` (with
  `options`). The core shows them where people already edit those records: in the record's own Edit form (a
  fieldset named for the plugin), in its list's **Change several at once** bar (a blank box leaves each ticked row
  as it is; ticking "Empty" under it empties), and as columns of its spreadsheet (export, check, apply and Undo,
  where `-` empties a value). `column: true` adds it to the list too. `unitSetting` names one of the plugin's
  settings whose value is shown after the label ("Day rate (USD)"). `aliases` are other headings a spreadsheet may
  have for it ("daily rate"). `admin: true` means only administrators change
  it; everyone else sees it. `default: true`, on a `yesno`, means yes until somebody says no: a record nobody has answered for has no row,
  the form is ticked, and a no is kept as `'0'` (a yes said on purpose as `'1'`), so a query asks `value IS DISTINCT FROM '0'`. Storefront's On the shop
  is one. Values live in the core's `record_fields` table, read back with
  `SELECT value FROM record_fields WHERE plugin = '<id>' AND field = '<key>' AND entity = 'model' AND entity_id = ?`,
  and belong to the record that was there when they were set (its `created_at` is kept beside them), so a deleted
  record's id never hands its value to a new one. Saving them is audited as counts, never the values. Pricing's day
  rate is a record field (the value is the core's own Value field); anything a person would want to set on many records at once belongs
  here rather than on a page of the plugin's own.
- **`files`** are downloads (a CSV) at `/p/<id>/files/<name>`. Staff only; a file with `admin: true` is for
  administrators only. `make` returns the file name, its type and its text; put spreadsheet cells through a
  formula guard (a cell starting `=`, `+`, `-` or `@` gets a leading `'`). A picture about a person or their gear
  (a damage photo) is a staff file, never a public one: an `image/*` body with `cache: 'private'` (this browser
  only, an hour); one that isn't there (removed) answers `missing: 'words'`, a 404: a browser gets the app's own page with those words and a way back. `sniffImage` in
  `src/lib/images.ts` reads a picture's type and size from its bytes.
- **A page** may be `admin: true` (only administrators open it or post to it), `kiosk: true` (see Kiosk pages)
  and list `adminActions`: the actions on it only administrators may use (approve, change someone else's
  hours). The core checks both; the action needn't. When it shows one record, the one whose number is `id` in its address, say
  which kind: `record: { kind: 'invoice', name: 'An invoice' }`. Other plugins can then put a button on it (`aboutLinks`) and
  find it (`core.recordPages`). Add `named: namedBy('p_…_invoices', "'Invoice ' || number")` (from `src/plugins/kit.ts`) and lists that point
  at it call it by its name instead of its id (`core.recordNames`).
- `import { readSignature, sectionsOf } from 'plugin-api'` gives the shared sign-form reading (a tick per
  section, a typed name, a PNG drawing or "I can't draw") that the two agreement plugins use.

## On the record it is about

What your plugin knows about one model, kit model, item, kit, person or booking belongs on **that record's own page**. Nobody
looks for a model's cost on a page named after a plugin. Ask in this order, and stop at the first yes:

1. **Is it one value?** Make it a field (`fields`). It is then in the record's own Edit form, in the list as a column to add and
   a filter, in **Change several at once**, in the spreadsheet and in the API, and you write none of that.
2. **Is it one value, but which ones there are depends on what somebody set up?** `recordFields` answers with fields each time it is
   asked: a tick for each certification, a menu of the price lists there are now.
3. **Is it a short history, or something to do?** `recordParts` gives you a tray on the record: certificates with their days, what
   is being repaired, a hold and **Lift the hold**.
4. **Is it about no record?** Then it has a page of yours: a queue, a report, a plan, settings.

**A field lives in the database, whoever shows it.** Every value is in the core's one `record_fields` table. Your plugin only says
which fields there are. Switched off, they leave the record's page, the list, bulk edit and the spreadsheet, and the values stay; switched
on, they are all back.

### Fields that depend on what is set up

`recordFields(ctx)` returns the same shape as `fields`. Two members are made for it, and `fields` may use them too:

- `permission: 'profit.use'` shows the field only to staff who hold it, everywhere: page, list, bulk edit and spreadsheet.
- `long: true` makes a `text` a box of several lines, up to 4,000 characters (`max`).

Keep a field's `key` the same for as long as the thing it is about lasts (`need_12`, not the certification's name), or its values are lost.

`fieldChanging(ctx, { kind, id, field, from, to })` is asked before one of your own fields changes, wherever that happens: the page, a
list, a spreadsheet, the API. Values are as kept: whole cents, a tick as `'1'`, `null` for empty. Use it to keep a record of what it was, or
throw to refuse in words.

### A part of a record's page

```ts
recordParts: async (ctx, { kind, id }) => {
  if (kind !== 'item') return null;               // nothing to say here
  const due = await nextService(ctx.db, id);
  return {
    title: 'Service',
    page: '',                                     // which of your pages has the actions
    link: { label: 'All service', href: '/p/maintenance' },
    blocks: [
      { type: 'text', text: due ? `Next on ${due}.` : 'No service planned.' },
      { type: 'fold', title: 'Write down a service', blocks: [
        { type: 'form', action: 'log', submit: 'Save', fields: [{ name: 'note', label: 'What was done', type: 'text', required: true }] }
      ] }
    ]
  };
}
```

- It is a `RecordPart`: a `title`, `blocks`, and a `page` and a `link` if you need them. Say `null` when there is nothing to say or do, so nobody
  reads an empty tray.
- **A form presses an action of your own page.** The same action, the same right, the same refusal: nothing is written twice. Your
  action finds the record in `ctx.record` (`{ kind, id }`); answer with a `message`, and the person stays where they are.
- Only staff who may open your plugin see it. One that fails says so in its place, and the record's page still opens.
- Keep it short: how this one stands first, then the form in a fold. What goes on for pages has the `link`.

## Columns on lists

**Bookings** and **Who has what** are tables somebody sorts, narrows and downloads. A plugin puts what it knows about a booking
beside it: Pricing what it comes to and what is still owed, Class rosters the class and who teaches it, Projects the project.

```ts
bookingColumns: async (ctx, e) => {
  const rows = e.bookingIds.length ? await myRows(ctx.db, e.bookingIds) : [];
  return [{
    key: 'crew', label: 'Crew', kind: 'tags', shown: true, choices: await teamNames(ctx.db),
    cells: rows.map((r) => ({ bookingId: r.booking_id, tags: [r.team] }))
  }];
}
```

- **Answer with your columns even when `bookingIds` is empty.** That is how **Columns** knows what there is to choose.
- `e.list` is `bookings` or `out`. You are asked about at most 100 bookings at a time.
- `key` never changes: what people chose to show is kept by it. It is yours alone, so two plugins can both have a `total`.
- `kind` is `text`, `tags` (each in its own color) or `money` (to the right). `shown: true` puts it in sight; without it,
  it waits under **Columns**. Show what most people need, and leave the rest there.
- `choices` are the tags there can be. With them, the list can be narrowed to one.
- A cell is `text` or `tags`. `sort` is what it sorts by when that isn't the words: cents for money, a date for a day.
  `note` says what kind of figure it is ("estimate"), `href` is a page of this program, `tone` is `ok`, `warn` or `danger`.
- `e.wanted` has the columns somebody is looking at. Leave out the cells of the others when they take time to work out.
- Sorting or narrowing by your column asks about every booking that matches, up to 5,000. Keep it to a query or two.
- You get a `StaffContext`: leave out what this person may not see (`ctx.can('…')`).

The CSV file has the same columns. When the plugin is turned off they are gone, and what people chose is kept for when it is back.

## What a plugin can ask the core (`ctx.core`)

A plugin never writes to the core's own tables. It asks, and the core makes the same checks its pages make. Exact types and what each
one answers: `CoreApi` in [plugin-api.ts](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/plugin-api.ts).

Names that end in `?` are optional: a copy of the app without them leaves them out, so call them with `?.`.

### What comes back

Every call is awaited. One that changes something answers `{ ok: true }`, or `{ ok: false, message }` with words you can show. These answer more:

| Call | Answers |
|---|---|
| `booking` | `{ id, borrower_id, borrower, status, pickup_at, return_at, units_out, to_go? }`, or undefined. `to_go` is what is booked and hasn't gone out yet |
| `borrowers` | A list of `{ id, name, group_name }` |
| `staff` | A list of `{ id, name, role }` |
| `available` | A number |
| `createBooking` | `{ ok, id }` |
| `findOrCreateBorrower` | `{ ok, id, created }`, or `{ ok, message, field }` |
| `updateBorrower` | `{ ok, changed }`, or `{ ok, message, field }` |
| `removeDetails?` | `{ ok }`, or `{ ok, message }` |
| `findByStudentId` | `{ id, name }`, or null |
| `setStudentId` | `{ ok, hint }`: the last four characters |
| `findByCode` | `{ kind, id, optionId }`, or null |
| `scanOut` | `{ ok, message, notes, held, action }`. `notes`: what plugins say with it. `held`: it waits on something, like a signature |
| `scanIn` | `{ ok, message, bookingId, itemId }` |
| `tryScans` | A list of `{ code, ok, message, held, action }` |
| `dayAtCounter` | `{ pickups, back, late, dropped, keep }`: the first three each a list of `{ id, borrower, pickup_at, return_at, gear }`; `dropped` the same with `dropped_at`, left here and not scanned yet; `keep` what comes back and goes out again that day, `{ from, name, code, qty, to, at }` |
| `bookingList` | `{ kind, booking, late, groups, pieces, value_cents }`, or null when there is no such booking. A group is `{ name, rows, pieces }`; a row has `name`, `qty`, `codes`, `serial`, `value_cents`, `where`, `inside` (a kit's pieces) and `notes` |
| `gearGroups` | A list of `{ name, sort }`, one for each piece asked. An empty `name`: gear isn't grouped |
| `codesOf` | A list of `{ code, kind, added_at }` |
| `addCode` | `{ ok, code, already }` |
| `addItems` | `{ ok, ids }` |
| `stockFits` | `{ fits, holders }`: `holders` names the bookings |
| `itemValues`, `modelValues` | `{ values, known }`: cents by id, and whether any plugin values gear |
| `fieldsOf` | A list of `{ key, label, group, value, shown }` |
| `modelPictures` | `{ models, kitModels }`, each `{ src, alt, w, h, count }` by id |
| `gearPictures` | A list of `{ id, src, alt, w, h, from, from_url }`, or null |
| `pictureLinks` | A list of `{ id, model_id, kit_model_id, name, url, site, state, why, site_allowed, created_at }` |
| `addPictureLink` | `{ ok, link }`: null when it has that one already. Or `{ ok, message }` |
| `changeItem` | What is wrong, by field. Empty when it is saved |
| `extraCharges` | A list of `{ plugin, label, qty, unitCents }` |
| `bookingCosts` | A list of `{ plugin, bookingId, label, cents }`. Only what is known and what everybody may see: use `bookingResults` |
| `bookingResults` | A list of `{ bookingId, stage, income, costs, incomeCents, costCents, marginCents, marginPct, missing, permissions }`. `marginCents` is null while the income isn't known, `marginPct` while anything is missing |
| `document` | `{ ok, pdf }` |
| `labelsPdf` | `{ ok, pdf, count, lost }`: `lost` names each label that loses something, `{ code, words }`. Tell the person who prints |
| `saveLabelDesign` | `{ ok, id }`, or what was wrong: `{ ok, field, message }` |
| `sendEmail` | `{ ok, id }`, or `{ ok, error, waiting }`: `waiting` is kept and tried again by itself |
| `autoEmail` | `{ did, first }`: [Automatic emails](#automatic-emails) |
| `autoEmails` | A list of `{ id, plugin, label, when, to, on, subject, body, custom, placeholders, event }` |
| `changeAutoEmail` | `{ ok }`, or `{ ok, errors }`. `null` when there is no such email |
| `emailLog` | A list of `{ id, at, kind, to_email, subject, status, error, tries, next_at, booking_id, can_send_again }` |
| `home` | Four calls: `now()`, `offered()`, `widget(key, options)` and `arrange(step)`. `null` for somebody no longer on the staff |
| `notify` | `{ ok, delivered }` |
| `readInbox` | `{ ok, messages }`, or `{ ok, error }` |
| `ownMail` | A list of `{ id, label, imap, smtp, keepsSent, problem }` |
| `ownMailToken` | `{ token, refresh }`, or `{ token, refused }` with no token: `refused` when the person has to connect again |
| `payWays` | A list of `{ id, label, problem }` |
| `startPayment` | `{ ok, url }`, or `{ ok, error }` |
| `billTo` | `{ party, actions }` |

### People

| Call | What it does |
|---|---|
| `borrowers()`, `staff()` | Everyone, with id and name |
| `findOrCreateBorrower({ name, email, phone?, group?, studentId? })` | Finds the person with that email, or adds them. Someone already there is never changed |
| `updateBorrower(id, { name?, email?, phone?, group? })` | Changes only what is given. An email someone else has is refused |
| `removeDetails?.(id)` | Takes their details off for good; their bookings stay. Refused while something is open, with why |
| `findByStudentId(id)`, `setStudentId(borrowerId, id)` | Finds a person by student ID; gives them one, or clears it with `''` |
| `sealStudentId(id)`, `studentIdsProblem()` | Turns an ID into what is stored; says why IDs can't be stored here, or null |

- **Anyone can type someone else's email.** A public page that uses `findOrCreateBorrower` must not show anything about the person it
  finds. The Storefront shows why a booking was refused only for a person it just added.
- With `studentId` and an empty email, the person is found by that ID.
- `updateBorrower` is for a page that has proved who someone is, like the Customer portal. A new `group` becomes a group record, so rules can use
  it; `''` clears it.
- **A student ID is never kept readable**, only as a keyed hash and its last four characters ([student-ids.md](/docs/hosting/student-ids)). An ID
  is 3 to 40 letters and digits, and belongs to one person. For a list you keep a while, like a roster waiting to be imported, keep what `sealStudentId`
  answers; the other two take it in place of the ID.

### Bookings

| Call | What it does |
|---|---|
| `booking(id)` | Who, when, its status and how many are out |
| `available({ modelId or kitModelId, optionId?, from, to, borrowerId?, excludeBookingId? })` | How many are free, by the count a booking is checked against |
| `freeByDay?({ modelId, from, days })` | The fewest free on each day, from a day on (62 days at most) |
| `nextFree?({ modelId or kitModelId, optionId?, qty, from, to, borrowerId? })` | The next time that many are free for as long, at the same time of day; null when not in 60 days |
| `createBooking({ borrowerId, pickupAt, returnAt, lines?, sets?, note?, byScan? })` | Books, or says why not. With `byScan` it starts empty, for scanning |
| `setBookingLine(bookingId, { modelId, optionId? } or { kitModelId }, qty)` | Sets how many a booking holds |
| `changeReturn(bookingId, returnAt)` | Moves the return time. Refused: `why` is `gear` (other bookings have it by then) or `rule` |
| `setBookingNote?.(bookingId, note)` | Changes the note staff read at the top of a booking. Never show it to a borrower |
| `transferBooking(id, toBorrowerId)` | Passes it, and anything out on it, to someone else |
| `handOverSome?(id, toBorrowerId, codes)` | Passes only the items and whole kits with these labels: back from the first, out on a new booking (`bookingId`) of the other's, due at the same time |
| `cancelBooking(id, { told? })` | Cancels it, if nothing went out on it. `told`: you tell the borrower yourself, so the core's own email isn't sent |
| `droppedOff?(id, on?)` | Its gear was left here and isn't scanned yet: not late from now on, and each piece scanned later is recorded as back now. `on: false` takes it back |
| `reopenBooking?(id)` | Puts a cancelled one back while its return time is ahead: every rule is asked again, and the gear must still be free |
| `extraCharges(bookingId)`, `bookingCosts(bookingIds)` | The billable lines and the costs that installed plugins add |
| `bookingResults?(bookingIds)` | What bookings earn: income, costs, the margin and what is missing from it, from every installed plugin |
| `bookingsBehind?(records)` | The bookings whose sums these records (`{ kind, id }`) are a part of, from every installed plugin |

`available` counts stock in service, less live bookings and overdue gear, lowered by every plugin's `availabilityRules` (for that person,
with `borrowerId`). It is never negative. It answers 0 for a model that isn't there, or a `to` not after `from`. Leave `optionId` out for any option.

### Scanning

| Call | What it does |
|---|---|
| `findByCode?(code)` | What a code is: an item, a kit or counted stock |
| `scanOut?(bookingId, code)`, `scanIn?(code, { bookingId?, earlier? })` | Checks gear out or in, as the scan pages do |
| `countOut?({ … })`, `countIn?({ … })` | The same for counted stock on a booking's line |
| `setAside?(bookingId, { code } or { lineId, qty, optionId? })` | Gets gear ready before the pickup, without handing it over. Says how far the booking is: `ready` of `toGo` |
| `putBack?(bookingId, id)` | Takes one thing off that list (its `id` in `held_scans`) |
| `handOver?(bookingId)` | Hands over everything set aside or waiting, each checked as if scanned now. `message` when nothing was tried, and why |
| `tryScans?(on, codes)` | What scanning these would do, without doing it. Up to 500 |
| `codesOf?(of)`, `addCode?(of, code, kind?)`, `removeCode?(of, code)` | The other codes of an item or a kit |
| `dayAtCounter?(day)` | Who picks up, what comes back, what is late, what was dropped off and not scanned yet, and what to keep at the counter on a day |
| `bookingList?(bookingId, kind, { pdf?, table?, people? })` | A booking's gear in groups: to pull (`pull`), what went out (`out`), what is still out (`due`), all that is booked (`booked`). `pdf` adds the file, `table` a table for a document of your own, `people: false` leaves the borrower's name off |
| `gearGroups?(gear, on?)` | The group each piece of gear is listed under, by Settings → Documents. `on: 'invoice'` for a paper with prices |
| `placeLocation?(id, place)` | Puts a location at a place in the order staff walk them in |

### Gear

| Call | What it does |
|---|---|
| `addItems({ modelId, optionId?, count, serials?, note? })` | Adds 1 to 200 labeled items, each with its own code |
| `addCountedStock({ modelId, optionId?, qty })` | Adds to a counted model's stock on hand |
| `retireItems(itemIds, note)` | Retires items. Refused, with nothing changed, while one is out, in a kit or needed by a booking |
| `changeItem?(id, { status?, serial?, location?, notes? })` | Changes only what is given |
| `addModel?({ name, category?, tracking?, count? })`, `changeModel?(id, { name?, category?, description? })` | Adds a model with so many labeled pieces, or that many on hand when `tracking` is `bulk`; changes only what is given. A refusal names the `field` |
| `addKit?({ name, kind? })`, `changeKit?(id, { name?, status? })` | Makes an empty kit; changes its name or status by the rules of its page |
| `setStock?(modelId, { optionId?, onHand, inRepair })` | Sets what is counted on hand and in repair. Never below what is out or booked |
| `replaceItem?({ itemId, why, serial? })`, `moveItems?({ itemIds, modelId })`, `putInKit?({ kitId, itemId, move? })`, `takeOutOfKit?({ kitId, itemId })`, `breakUpKit?(kitId)` | Changes to gear in one step, by the rules of the pages: a new piece in an old one's place; pieces that belong to another model; a piece into a kit (out of the kit it is in with `move`) or out of it; a kit taken apart |
| `combinePreview?(kind, keepId, fromId)`, `combineGear?(kind, keepId, fromId, name?)` | What making a model or kit model part of another would move, or why it can't be done; and doing it. It can't be undone |
| `combinedInto?(kind, id, made?)` | The record that stands for a model, kit model, option or person that was made part of another, or `null`: for an old link or an id you kept. Numbers are given out again after a delete, so also give `made`, when the record you kept was made |
| `deleteRecord?(kind, id)` | Delete a model, item or person put in by mistake, by the page's own rules: `null` when done, else why not |
| `fieldList?(kind?)` | The details that can be kept on a kind of record, your own fields and the plugins' |
| `setField?(kind, id, field, value)` | Set one of them, checked as its page checks it |
| `sheet?(key, 'csv' \| 'xlsx')` | One of the app's spreadsheets as a file: `items`, `models`, `bookings` |
| `workbook?(name, header, rows)` | Your own rows as an Excel file, to attach or hand out |
| `shortages?(bookingId?)` | What reserved bookings can't be filled with any more, for one booking or all |
| `outNow?()` | Every piece that is out and who has it, and counted stock by how many, by when it is due: what **Who has what** shows |
| `waysOut?(bookingId)` | The same for one booking, with what is free instead and when there would be enough |
| `shortWithout?(itemId)` | Which bookings would be short if this item were not there |
| `kitContents?(kitModelId)`, `setKitContents?(kitModelId, lines)` | What a kit of this kind should hold, and what most of them hold now; saving it moves no gear |
| `checkKits?(kitIds)` | Each kit beside that list: `matches`, `short`, `extra`. One whose kind has no list isn't there |
| `setServiceStatus?({ … })`, `moveCounted?({ … })` | Takes gear out of service and back: [below](#taking-gear-out-of-service-optional-core-writes) |
| `stockFits(modelId)` | Does every live booking of it still fit its stock? |
| `itemValues(itemIds)`, `modelValues(modelIds)` | What gear is worth, in whole cents |
| `fieldsOf?(kind, id)` | The details kept on a record beyond its own columns |
| `fieldValues?(kind, ids, keys)` | Some of those details for up to 2,000 records at once, as shown: what a list or a filter needs |
| `modelPictures?({ modelIds, kitModelIds })`, `gearPictures?(of)` | The main picture of each model; every picture of one |
| `addGearPicture?(of, picture, about)`, `mainGearPicture?(of, id)`, `removeGearPicture?(of, id)` | Adds one (JPEG, PNG or WebP, up to 3 MB, 8 a model), makes it the main one, takes it off |
| `pictureSites?()`, `setPictureSites?(sites)` | The sites pictures may be fetched from by their links; sets that whole list |
| `pictureLinks?({ state, before, id, limit })`, `addPictureLink?(of, url)` | Pictures asked for by their links and what became of each; asks for one, fetched in the background |
| `retryPictureLink?(id)`, `forgetPictureLink?(id)` | Tries one that failed again; gives up on one |

`itemValues` answers each item's own Value, else its model's, else what a plugin with the `itemValues` hook says. `modelValues` does the same for one
piece of a counted model.

### Papers and labels

| Call | What it does |
|---|---|
| `document(spec)` | A PDF with the program's letterhead: [Documents](#documents-pdfs) |
| `documents?(specs)` | Several documents in one PDF, each on pages of its own (200 at most) |
| `documentSections?(spec)`, `letterheadNow?()`, `unprintable?(texts)` | For a record that must print the same later, and for characters a PDF can't draw |
| `labelQueue?()`, `queueLabels?({ items, kits })`, `dropLabels?({ items, kits })`, `labelsPrinted?(codes)` | The print list: what waits, putting labels on it, taking them off unprinted, and saying that they were printed somewhere else. `labelsPdf` notes its own |
| `blankLabels?(count)` | Codes for labels printed before the gear is in the list (1 to 300). `addItems` and `addKit` take them |
| `labelsPdf({ items, kits }, format, opts?)` | Labels as a PDF, up to 1,000. `format` is `sheet30`, `roll2x1` or the id of a plugin's stock. `opts` can hold `design` (a design's number, or a look like `look:classic`), `template` (a drawing for this once), `fit` (smaller letters), `skip` (labels already used) and `peek` (only to look: the print list stays) |
| `labelChoices?()` | What labels can be printed on, and every field a design can hold |
| `labelDesigns?()`, `saveLabelDesign?(id, input)`, `removeLabelDesign?(id)` | The designs people saved: list them, make one (`id` null) or change it, delete one. One of each kind prints by itself |
| `labelFormats()`, `labelTestPdf(format)` | Every format there is; one page of samples: [Label stocks](#label-stocks-optional) |
| `contactLines()` | The program's address and phone lines, from Settings → Documents |

### Email and notices

| Call | What it does |
|---|---|
| `autoEmail(id, input)` | Says that the moment for an [automatic email](#automatic-emails) has come. The program does the rest |
| `autoEmailReady(id)` | Would it go out now? Ask before costly work, like a PDF |
| `autoEmails()`, `changeAutoEmail(id, change)` | Every automatic email; its switch and words |
| `sendEmail({ to, subject, text, kind, bookingId?, attachments? })` | For an email a person asked for just now. Never throws |
| `activity?({ kind?, staff?, record?, before?, people?, may? })` | The activity record in words, 50 at a time: everything, one person's doing, or the history of one record. An event with a `permission` is left out unless `may` says yes to it |
| `emailLog?({ limit?, before?, status?, bookingId? })`, `sendEmailAgain?(id)`, `stopEmail?(id)` | What became of each email; sending one again, stopping one that waits |
| `emailCameBack?({ via, to, id?, subject?, spam?, why? })` | For a plugin that sends email: the service says one came back. The email log, the person's page and `borrower.email_came_back` say so |
| `emailReady()` | Can it send now? |
| `notify?({ … })` | Tells staff something happened: [Notifications](#notifications-and-the-bell-optional) |
| `inboxes()`, `readInbox(id, max)` | The connected mailboxes, and the newest messages in one |
| `ownMail?()` | The services people can connect their own mailbox through, and what each still needs |
| `ownMailToken?(id, refresh)` | A short-lived key to somebody's own mailbox, for the lasting one you kept |

### Money

| Call | What it does |
|---|---|
| `payWays()` | The payment plugins that are on, and what each still needs |
| `startPayment(id, payment)` | The page to send someone to, so they can pay |
| `mayPay?(invoiceId)` | Whether that invoice may be paid now, and until when. `startPayment` asks by itself; ask again before you take money that somebody agreed to earlier |
| `paymentReceived(event)` | Says that a provider confirmed a payment. `false` when no plugin takes payments: ask the provider to try again |
| `billTo(kind, ref, borrowerId)` | Who a document is billed to, when a plugin such as the CRM says |

### Other plugins and the program

| Call | What it does |
|---|---|
| `installed()` | The ids of the plugins that are on |
| `bookingSteps?(borrowerId)` | What somebody needs before they can book or pick up, from every plugin that is on. What is missing comes first |
| `use(pluginId, service, args)` | Calls a [service](#services-plugins-offer-each-other) of another plugin. `null` when it isn't installed |
| `pluginEvents()`, `kioskModes?()`, `apiParts?()` | What installed plugins add: events, kiosk choices, API addresses |
| `events?()` | Everything that can happen here, the core's events and installed plugins', with the audit actions that mean each. One with a `permission` is only for whoever has it |
| `operations?()` | Everything the program can be asked to do, as [the API](/docs/developers/api) lists it, installed or not |
| `operate?(op, args, staffId)` | Does one of them as a member of staff, by what their role allows today. Throws, in words, when it can't, and then nothing of it was done |
| `pluginPages?()` | The pages installed plugins have in the menu now: `label` and `href`, as `pageLinks` is asked about them |
| `recordPages?()` | Every kind of record that has a page now, with its name and the start of its address |
| `recordNames?(kind, ids)` | What some records of one kind are called, by their ids; one that isn't there is left out, and `null` when nobody can say for that kind |
| `staffMay?(staffId, permission)` | Whether a member of staff may do something, as their role stands now |
| `cause?()` | The cause `because` gave the work this runs in, or nothing |
| `because?(cause, fn)` | Puts a cause such as `workflows:12` on every audit line that `fn` writes, so a plugin can tell its own work from other people's |
| `home?(staffId)` | One member of staff's [Home](/docs/counter/home): what it shows, what they may add, one widget, arranging it |
| `reports?(staffId)` | The [reports](/docs/plugins/dashboards) as one member of staff may see them: sections, figures, one report, one figure by something. `null` for the id means everything, for a program's key that was given that right |
| `currency?()` | The currency prices are kept in here, like USD |
| `setupNow?(plugin?)`, `setupQuestions?()` | How the program is set up; the set-up guide's questions |
| `proposeSetup?({ … })`, `setupProposal?(id)` | Suggests changes to the set-up. Nothing changes until a person applies them |
| `apps?.code()`, `apps?.list()`, `apps?.end(ref)` | Phones and apps signed in as staff |
| `origin()` | The app's own address, for links in emails |

### Keeping things safe

| Call | What it does |
|---|---|
| `transaction(fn)` | Holds the write lock, so a check and its write can't mix with anyone else's |
| `seal(text)`, `unseal(value)`, `secretsProblem()` | Keeps a password or key encrypted; reads it back; says why it can't, or null |
| `audit(action, entity, id, data)` | Writes to the audit log. Ids, counts and short codes only: Webhooks sends these out |

## Services plugins offer each other

A plugin lists what others may ask of it in its `provides`. Another plugin calls it by name:

```ts
// The day rates of two models, or null when Pricing isn't installed.
const rates = await ctx.core.use('pricing', 'rates', { models: [3, 7] });
```

- Plain data goes in and comes out. The service runs with its own plugin's settings, inside your transaction when there is one.
- An error in the service reaches you.
- A service that hands out someone's records takes the ids you have already proved are theirs, and answers nothing for any other.

The exact shapes are beside each service, in `src/plugins/<id>/index.ts` (Pricing's are in `services.ts`, `charge.ts`, `lists.ts` and
`sample.ts`).

| Plugin, service (what to ask with) | What you get |
|---|---|
| **audits** `endOfTerm` (`from`) | Audits still open, or that nothing was counted. **Yours can answer it too:** when a term ends, Semesters asks every plugin what is still open, with `from`, `to` and `returnBy`. Answer `[{ count, label, href }]` |
| **audits** `openAudits` | The audits that are open |
| **audits** `wouldFind` (`audit`, `items`) | What scanning these would add, without recording it |
| **audits** `record` (`audit`, `items`) | Records many pieces at once |
| **certifications** `list` | Every certification |
| **certifications** `grantMany` (`certId`, `borrowerIds`, `on`, `until?`) | Grants one to many people; skips anyone who holds it |
| **certifications** `held` (`borrowerIds`) | What each person holds today |
| **certifications** `missing` (`people`, `bookingIds`) | What each lacks for the gear on these bookings, in words |
| **checkout-agreement** `signStep` (`bookingId`) | The sign page, and whether a signature is due |
| **checkout-agreement** `signedBookings` (`bookingIds`) | Which of these have a signed record |
| **checkout-agreement** `recordFor` (`bookingId`) | The signed PDF, or null |
| **crm** `billByDefault` (`invoiceId` or `quoteId`, `borrowerId?`, `fromQuote?`) | Bills a draft to the person's company; its name, or null |
| **crm** `companyScope` (`borrowerId`) | Whose records this person may see as part of their company |
| **crm** `companies` (`ids?`) | Companies by id and name |
| **crm** `company` (`id`) | One company and how to reach it. For staff pages only |
| **crm** `makeSample`, `removeSample` | The sample company of a new rental house |
| **crm** `mailAbout` (`emails`, `q`) | What an email from these addresses may be about: people, their companies and open deals |
| **crm** `mailMakes` | What an email can become: a contact, a deal |
| **crm** `mailMake` (`key`, `name`, `email`, `subject`) | Makes it. Somebody who is known already is used as they are |
| **mailbox** `conversations` (`about`) | The conversations people shared about these records |
| **mailbox** `writeTo` (`email`, `name?`, `subject?`) | A link to write to somebody from the own mailbox of whoever is looking, or null |
| **mailbox** `forgetAbout` (`about`) | Deletes what was shared about records that are deleted for good |
| **holds** `holdOf` (`borrowerId`) | The hold on a person, in words they may read, or null |
| **holds** `strikesOf` (`borrowerId`) | Their strikes and points, in words they may read; null when they aren't shown |
| **holds** `askAbout` (`borrowerId`, `strike`, `why`) | Asks to have a strike looked at again, once for each |
| **holds** `place` (`borrowerId`, `note`, `days?`) | Places a hold, unless there is one |
| **hours** `week` | The opening hours of a week |
| **hours** `front` | The same as a visitor reads it: open now or when next, closed days ahead |
| **hours** `checkTimes` (`pickupAt`, `returnAt`) | What is wrong with each time, in words for a customer |
| **hours** `collectBy` (`pickupAt`, `hours`, `toClosing`) | `{ at }`: until when somebody could still come, counting only open time; `at` is null when the room doesn't open again |
| **hours** `closeDays` (`days`) | Closes the room on these days |
| **incidents** `endOfTerm` | Lost and damaged gear still open |
| **incidents** `mayTell` (`borrowerId`) | What somebody may report about gear they have out, by booking; null while it is switched off |
| **incidents** `tell` (`borrowerId`, `bookingId`, `piece`, `kind`, `words`, `photo?`) | Opens an incident from the borrower, or adds a note to the one that piece has |
| **incidents** `supplierRepairs` | Open repair tickets that a supplier does |
| **incidents** `noteOrder` (`ticketId`, `orderRef`) | Writes the order's reference on a ticket |
| **insights** `cards`, `value` (`key`, and `days` or `from`, `to`, `was`, for `value`) | The cards there are; one card's figure |
| **insights** `reports`, `report` (`key`, and the same days, for `report`) | The reports there are; one as a CSV |
| **insurance** `validCertificate` (`borrowerId`) | Does this person, or their company, have one that hasn't expired? |
| **insurance** `checkCertificate`, `addCertificate` (the certificate) | Checks one without keeping it; keeps one |
| **insurance** `certificatesOf` (`borrowerIds`, `companyIds`) | Their certificates, without the files |
| **insurance** `certificateFile` (`id`, `borrowerIds`, `companyIds`) | One file, only when it is theirs |
| **maintenance** `endOfTerm` | Gear due for service |
| **maintenance** `logRepair` (`itemId`, `note`) | Writes a repair in the service log |
| **packages** `all` | Every package that can be booked, with its gear |
| **packages** `onBooking` (`bookingId`) | The packages on a booking, as booked |
| **packages** `prices` (`ids`) | Names and day prices |
| **packages** `onShop` | The packages on the shop, with their gear |
| **portal** `waitFor` (`key`, `qty`, `from`, `to`) | Where a customer waits for gear that isn't free, filled in; null when they can't |
| **portal** `sessionBorrower` (`sessionId`) | Who is signed in to this portal session |
| **portal** `sessionByToken` (`token`, `origins`) | Who is signed in on somebody's own website, by the token its page keeps, and only for those sites |
| **portal** `signInReady` | Whether the sign-in link can be emailed now |
| **portal** `gearOf` (`borrowerId`, `bookingId`) | What a customer's own rental had, to book it again; nothing for somebody else's |
| **portal** `takeHandoff` (`token`) | Gear passed from the portal to the shop. Works once |
| **pricing** `rates` (`models`, `kitModels`) | Day rates, and the program's currency |
| **pricing** `priceCart` (`lines` or `bookingId`, `pickupAt`, `returnAt`) | A cart priced as its invoice would be |
| **pricing** `waiver` | The damage waiver: its percent and its name |
| **pricing** `invoiceForBooking` (`bookingId`) | The booking's invoice, made if there is none |
| **pricing** `invoiceSummary` (`id` or `bookingId`) | An invoice's lines and totals, with nothing about the person |
| **pricing** `voidDraft` (`bookingId`) | Voids its invoice while it is a draft |
| **pricing** `chargeBooking` (`bookingId`, `kind`, `label`, `amountCents`, `itemId?`) | Adds one charge to the booking's draft, or to a new one |
| **pricing** `chargedFor` (`bookingId`, `itemId`) | The invoice that charges for that piece as lost or damaged, or null |
| **pricing** `customerDocuments` (`borrowerIds`, `invoiceIds?`) | Invoices and quotes that were sent, never a draft |
| **pricing** `acceptQuoteFor` (`borrowerIds`, `quoteId`) | Accepts a quote for a customer who has proved who they are |
| **pricing** `voidUnpaid` (`invoiceId`) | Voids an open or draft invoice nobody has paid any of |
| **pricing** `bookingIncome` (`bookingIds`) | What was invoiced before tax, refunded, paid and still in draft |
| **pricing** `rentedDays` (`bookingIds`) | How many days each booking is charged for, by the program's own rules |
| **pricing** `lateGear` (`bookingIds`) | What came back late, by booking line: pieces, and days past the return time and the grace period |
| **pricing** `paidRental` (`invoiceId`) | What an invoice charged for each piece of gear |
| **pricing** `priceListOf` (`companyId`) | The company's price list in words, or null |
| **pricing** `makeSample`, `sampleInvoices`, `removeSample` (`bookingId`) | The sample invoice of a new rental house |
| **productions** `instructorApproves` | Does the class's instructor approve? |
| **crew** `calendar` (`from`, `to`) | Who is on a booking and places nobody is on, for the Calendar |
| **crew** `busy` (`from`, `to`) | Jobs staff are on between two instants, as `BusyTime`. **Yours can answer it too:** Crew's plan shows what every plugin says keeps somebody, and `off: true` (they are away) stops them from being put on a job unless whoever plans says so |
| **productions** `calendar` (`from`, `to`) | Shoot days, for the Calendar |
| **projects** `projectOfBooking` (`bookingId`) | The project a booking is a job of, or null |
| **projects** `results` (`projectId`) | What a project earned and cost |
| **projects** `busy` (`from`, `to`) | Deliveries staff drive |
| **projects** `calendar` (`from`, `to`) | Deliveries and collections, for the Calendar |
| **rosters** `classes` | Every class, with its instructor and term |
| **rosters** `students` (`classId`) | Who is in a class |
| **rosters** `classesOf` (`borrowerId`) | The classes a person is in |
| **semesters** `periods` | The terms that have begun, with their days. **Yours can answer it too:** the Dashboard offers every plugin's |
| **semesters** `termNamed`, `termOn` (`name`; `day`) | A term by its name; the term a day is in |
| **staffing** `busy` (`from`, `to`) | Published shifts and approved time off, never what the time off is for |
| **staffing** `calendar` (`from`, `to`) | Shifts and time off, for the Calendar |
| **tasks** `calendar` (`from`, `to`) | Tasks on the day they are due, for the Calendar |
| **rooms** `calendar` (`from`, `to`) | Booked rooms, for the Calendar and its feed |
| **semesters** `calendar` (`from`, `to`) | A term's days, for the Calendar |
| **staffing** `endOfTerm` | Shifts that go on after the term |
| **storefront** `open` | Is anything on the shop? |
| **storefront** `targets` | What is on the shop, `m12` a model and `k3` a kit model; null while it is empty |
| **slack** `post` (`text`, `source`) | Posts a message to the channel, once for each `source`: `{ label }`, or `null` while there is no address that works |
| **storefront** `listSample`, `unlistSample` (`models`; `listed`) | Puts the sample gear on the shop; takes it off |
| **student-workers** `endOfTerm` (`to`) | Student workers whose last day is by then |
| **supply** `bookingCosts`, `projectCosts` (`bookingId`; `bookingIds`) | What gear rented in for these cost |
| **supply** `notOurs` (`bookingIds`) | How many pieces of each model on these bookings aren't yours: rented in, or an owner's |
| **supply** `suppliers` | Suppliers by id and name |
| **supply** `repairOrder` (`supplier`, `lines`, `ref`) | A draft purchase order for a repair, to the supplier of that name |
| **supply** `invoicePaid` (`invoiceId`) | Pricing says an invoice is paid, so what is owed to an owner is written down |
| **tags** `auditLink` (`audit`) | Where to record a whole shelf in an open audit |
| **teams** `post` (`text`, `source`) | The same as Slack’s, in Teams |
| **terms** `documents`, `text` (`id`, `version?` and `fill?`, for `text`) | Every live document; one document's words |
| **terms** `shown` (`kind`, `at`, `fill?`) | The terms a record signed now would keep. Writes nothing |
| **time-tracking** `clockedOut` (`shifts`) | For people (`{ staffId, at }`) at work at that moment, when they clocked out |
| **time-tracking** `worked` (`from`, `to`) | Finished shifts that began in these days: `{ staffId, in, out }` |
| **vehicles** `busy` (`from`, `to`) | Trips staff drive |
| **waitlist** `forPerson` (`borrowerId`) | What somebody waits for, whether they may join by themselves, and whether they are emailed |
| **waitlist** `selfJoin` | The gear people may wait for by themselves; null while they may not |
| **waitlist** `join`, `leave` (`borrowerId`, `key`, `qty`, `from`, `to`; `borrowerId`, `id`) | Somebody joins, or stops waiting for something of theirs |
| **terms** `pin` (`kind`, `ref`, `at`, `dry?`) | Keeps the terms that apply with a record: [Documents](#documents-pdfs) |
| **user-agreement** `signStep` (`bookingId`) | The person's sign page, and whether this period's signature is due |

Four rules that aren't plain from the table:

- **Asking to sign.** Show what `shown` answers, each document with its own tick, and send its `print` back with the form. Refuse the
  signature when `pin` answers another `print`: the words changed while they were reading.
- **Two agreements at once.** Each agreement's sign page asks the other's `signStep`, so a person signs both in one go.
- **`chargeBooking`** adds to the booking's draft invoice. When that invoice was already issued it starts a follow-up, and with no invoice a
  first draft. `kind` is `damage`, `loss` or `other`; the amount is whole cents, up to 1,000,000 dollars.
- **Taking the sample away** never removes an invoice that has a payment on it, and the numbers of removed invoices are never used again.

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
  one day's pick-ups, returns and what is late. `fieldsOf(kind, id)` reads the value, purchase, custom and plugin fields of a record,
  and `fieldValues(kind, ids, keys)` some of them for many records at once.
- `codesOf(of)`, `addCode(of, code, kind?)` and `removeCode(of, code)` read and change the other codes of an item or a kit (`{ itemId }` or
  `{ kitId }`), tags among them, by their own page's checks. `kind` is `'nfc'` or `'rfid'` for a tag's number.
- `gearPictures(of)`, `addGearPicture(of, bytes, { shows, from? })`, `mainGearPicture(of, id)` and `removeGearPicture(of, id)` read and
  change the pictures of a model or a kit model (`{ modelId }` or `{ kitModelId }`), by the rules of its page.
- `addPictureLink(of, url)` asks for a picture by its link. It is fetched in the background, only from a site an administrator allowed
  (`pictureSites()`, `setPictureSites(sites)`); a link to another one waits. `pictureLinks({ state?, before?, id?, limit? })` says how each went,
  `retryPictureLink(id)` tries a failed one again and `forgetPictureLink(id)` gives up on one.
- `tryScans({ way: 'out', bookingId } | { way: 'in', bookingId? }, codes)` answers what scanning each code in turn would do, at most 500,
  without doing it: the scans run in a transaction that is undone. Plugins' refusals count; nothing is sent.
- `apps` is signing in from a phone or app: `code()` for the signed-in person, `list(everyone?)` and `end(ref, everyone?)`.
- `setupNow(plugin?)`, `setupQuestions()`, `proposeSetup({ source, summary?, answers?, changes? })` and `setupProposal(id)` read
  how the program is set up and suggest changes, which only a person applies ([The set-up guide](/docs/settings/setup-guide)).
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

**The `repairOrder` service point.** Incidents and repairs asks every other installed plugin (Suppliers and
subrentals answers) for `repairOrder({ supplier, lines: [{ label, qty, unitCents }], ref, dueOn })` when staff press **Make a purchase
order** on a supplier's repair ticket. The first plugin that answers (`{ ok, number?, path?, message? }`) makes the
purchase order; `number` is kept on the ticket and `path` (a local path) is linked. With none installed the ticket
says so in words and keeps the estimate and parts as the record. A purchasing plugin can also read the open supplier
repairs (`core.use('incidents', 'supplierRepairs')`) and say one was ordered (`noteOrder`).

## Counted stock and options

Since counted stock and options ([Counted stock and options](/docs/catalog/counted-stock)), a model can be counted (no items, a quantity on hand) and can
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

## Gear made one

An administrator can make two models, or two kit models, one. Everything that names the one that goes must name the one that stays.

- A foreign key to `models`, `kit_models` or `model_options` is found by itself, and so is a whole-number column called `model_id`,
  `kit_model_id` or `option_id`. You have nothing to do.
- Anything else you say in `gearColumns`:

```ts
gearColumns: [
  // a key: m12, m12o3 (with an option), k5. Two rows that may not both stand add their qty up, to 500 at most
  { table: 'p_my_plugin_parts', column: 'target', as: 'target', add: { column: 'qty', most: 500 } },
  // a number, when another column says what kind it is
  { table: 'p_my_plugin_needs', column: 'entity_id', as: 'id', kind: { column: 'entity', model: 'model', kit_model: 'kit_model' }, made: 'made' },
  // a list kept as JSON, with modelId, optionId, kitModelId, target, key or line (a booking's line) in it
  { table: 'p_my_plugin_carts', column: 'lines', as: 'json' }
]
```

They are changed whether your plugin is on or off. Where a rule of yours allows only one row and there is no `add`, the kept record's row
stays. **Don't list what was printed or signed**: that stays as it was. To compare it with the gear now, ask `ctx.core.combinedInto`, or read
`combined_records` (`kind`, `old_id`, `new_id`).

## Stock lent for a time

A plugin that answers `stockSupply` lends a labeled model stock for set dates (the Suppliers and subrentals
plugin's subrentals). Each entry is a **lot**: `key` (a positive integer unique to the plugin), `qty` (1 to 999),
`optionId` (the option it stands in for, or null), `start` and `end` (ISO times) and `itemIds` (the items that have
arrived for it, made with `core.addItems`). The core counts a lot as its own bucket in the exact stock search
([Counted stock and options](/docs/catalog/counted-stock)): `qty` less the arrived items, plus those of its items still loose and in service. Outside its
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
`rows`, `cols`, `labelW`, `labelH`, `top`, `left`, `gapX`, `gapY` and `qr` (all inches), `dpi` when the printer is known
(codes and stripes are then drawn in whole dots), and `lines` (any of `code`, `name`, `serial`, printed in that order). **The core checks
every value with `checkStock` each time it offers or prints one**: sizes inside fixed limits, whole rows and
columns (at most 300 to a page), the labels fitting on the page, the QR inside the label (at least 0.25 in) with
room for the words. A stock that fails is left out (logged), never printed. Its id is `<plugin id>:<key>`; the
Labels page lists it, `core.labelsPdf(what, id)` prints on it, `core.labelFormats()` lists every format (a page
offering a choice), and `core.labelTestPdf(id)` makes one page of outlined sample labels
(TEST-1, TEST-2…). The core draws the grid (`gridSlots`) and each label: the QR holds the item's or kit's code, as on
the built-in formats. A format no longer offered (deleted, plugin uninstalled) is refused in words. `manage` is a
link to the plugin's own page, shown to administrators on the Labels page. No plugin answering: the two built-ins.

**A roll** without `rollW` is one label to a page, the page the label's size. With `rollW` (it may be empty, to have it worked out) a page is one row:
`cols` labels with `gapX` between them, `left` and `right` margins that add up to the roll's width, and `top` and `bottom`, the space above and below a
label. `feed` is `gap` (the printer finds the next label: the page is as long as the label) or `length` (it counts: the page has the space too).

### What a label can say

A plugin that answers **`labelPieces`** adds fields to the label designer, under its own name: a list of `{ key, label, items?, kits?, models? }`.
Each of the last three gives words by id. The core asks twice:

- with `gear` null, for the names alone (the designer's list);
- with the ids being printed, and only when a design uses one of the plugin's fields. Answer in one query for each kind.

A design keeps it as `{{<plugin id>.<key>}}`. For gear with nothing to say, or with the plugin off, it prints nothing. *Maintenance flags* answers
`next_service`.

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

**Who is looking.** `ctx.staff` is true in a public page's `load` when somebody of the staff has it open, so a plugin that notes when a
customer first opened something doesn't count your own look. It never says who.

## The program's front (home page, menu, short addresses)

Everything staff use is under `/admin`; the rest of the site is public. The main address `/` is the program's
[home page](/docs/settings/home-page), a core page. A plugin may add to it in three ways, each optional, and the core names no
plugin:

- **`addresses`** gives its public pages short addresses: `{ '/gear': 'shop', '/about': 'shop/about' }` opens
  `/pub/<id>/shop` at `/gear` and `/pub/<id>/shop/m12` at `/gear/m12`. One or two lower-case words. The app's own
  addresses and staff pages' old ones can't be taken, and the first plugin to name one has it. The long address goes on
  to the short one with its question. Bundled plugins only: an uploaded one keeps `/pub/<id>/`.
- **`scanCommands`** adds codes to the command card (Scan → Command card): scanned in any label box, one opens `href`, a
  page of the plugin (`/p/<id>/…`). A code is GO and 5 to 18 capital letters; the first plugin to name one has it.
- **`siteMenu`** answers links (`SiteLink`: `label`, `href`, `end` for the far end, `count` for a number beside it,
  `signIn` for the visitor's own sign-in or account, `drawer` to slide the page in over the one somebody is on, as the shop's
  cart does; without JavaScript it opens as a page) for the menu on top of the home page and of every page with a short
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

- What each one is for: [Plugins](/docs/plugins).
- How each one works inside, with its tables and what it asks of others: [plugins-inside.md](/docs/developers/plugins-inside).

Good ones to read before you write yours:

| To see | Read |
|---|---|
| Hooks that refuse a booking or lower what is free, in 70 lines | [borrowing-limits](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/plugins/borrowing-limits/index.ts) |
| A page with a form that makes a booking | [walk-in](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/plugins/walk-in/index.ts) |
| Tables of its own, a list, and a job every minute | [waitlist](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/plugins/waitlist/index.ts) |
| A service for other plugins, and a refusal at checkout | [maintenance](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/plugins/maintenance/index.ts) |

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
| `booking.changed` | Its gear, times or borrower changes, or a cancelled one is put back | `qty` when a line changed |
| `booking.cancelled` | A booking is cancelled | `told` when whoever cancelled it tells the borrower |
| `booking.ready` | Everything still to go out on a booking is set aside for its pickup | nothing |
| `gear.out` | An item or kit is scanned out, counted stock is handed over, or a scan-in is undone (the item is out again) | `item`, or `kit` and `items`; counted stock: `model` and `qty` |
| `gear.in` | An item comes back (scanned or marked by hand), or counted stock is counted back | `item`; counted stock: `model`, `back`, `missing` and `damaged` |
| `borrower.saved` | A borrower is added or changed | nothing |
| `borrower.email_came_back` | An email to them came back, or they marked it as spam (Postmark and EmailIt, once connected) | `email`, its number in the email log; `booking` when it was about one; `spam` |
| `borrower.details_removed` | Somebody’s details are taken off for good: take them out of your records too | nothing |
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

A page's `load(ctx)` returns `{ title, intro?, up?, blocks: Block[] }`. `up: { label, href }` is the page above this one when that isn't the
plugin's main page (a quote: Quotes): the link back at the top, and the entry lit in the menu. The core draws the blocks with its own components:
light and dark, phone width, accessible, and **without JavaScript** (every form is a plain POST). Nothing a plugin
returns becomes HTML: text is text, links are same-app paths only.

**A long table is cut for you.** Send every row: the page shows the first 25 with **Show more** under them. A table with sums
under it, and a document, are never cut.

**A table is a list for you too.** From two rows on, every heading sorts it; from eight, it has a search, filters and **Columns**, all
in the address and without JavaScript. You send the rows and do nothing else. The core reads what the cells say: “$1,200.00”, “Tue, Jan 5”,
“2 days late” and “45 min” sort as what they are, and “—” comes last. To help it:

- `sort` on a cell says what to sort by, when its words don't (`{ text: 'Soon', sort: 3 }`).
- `people: [0]` names the columns that hold people, so they also sort by last name. One headed Who, Student, Driver or what people are
  called here is known already.
- `tags` and a cell's `status` or `tone` make a column a filter. So do words that come back in several rows.
- `ordered: true` is for rows whose order means something: steps, a ranking, scenes, what the person moves up and down. They aren't sorted.
- A heading that stays the same keeps the columns a device chose, so don't put a count or a date in one.

A page that draws itself (`component`) can answer with `tables: Block[]` beside its own data, and gets them back as lists to draw with
`Blocks`.

Required fields are in **bold**; the rest may be left out.

| Block | Fields |
|---|---|
| `heading` | **`text`**, `level` 2 or 3 |
| `text` | **`text`**, `muted`, `wide` (a line of facts, such as dates • days • a discount: as wide as the page, not kept to a width that is good to read) |
| `notice` | **`tone`** ok/info/warn/error, **`title`**, `text`, `items` (points to check, a list of up to 30 lines), `action` { label, href } |
| `facts` | **`items`** [{ **label**, **value** }]; a line break in a value starts a new line (an address, two dates) |
| `stats` | **`items`** [{ **label**, **value**, hint, href }] (big numbers; with `href` the number links to what it counts, an address on this site such as `/p/productions#approved` for a section with that `id`) |
| `cards` | **`items`** [{ icon, **title**, text }], `label` (icons from `PLUGIN_ICONS`) |
| `bars` | **`title`**, **`items`** [{ **label**, **value** }], `note` (a line under the title: what is counted), `unit` (a word, or `[one, many]` such as `['checkout', 'checkouts']`; a bar chart drawn in SVG, the numbers always shown). **Numbers over time are `over: 'time'`**, never a table: the items are times in order, drawn as columns (up to 12) or a line, with their numbers and a CSV under it; `say` on an item is its whole date for the readout (“Dec 14 to Dec 20”). `spans(from, to, zone)` in `kit.ts` cuts dates into days, weeks or months |
| `table` | **`caption`**, **`columns`**, **`rows`** [{ **cells**, actions }], `empty`. A cell is text, a number, or { text, href, tone, status, note }; `status` is a booking's or an item's state (`out`, `overdue`, `reserved`, `in_service`), drawn in the color it has on every page, so use it instead of a `tone`; `note` is a quieter second line under it (an email under a name). A row action is { **label**, **action**, **values**, confirm, tone }: a button posting `values` to `action` (with `confirm`, behind a dialog). Send every row: past 25 (or the number the reader chose) the app shows the first ones with **Show more** under them. `first` starts it shorter (10, say), for one of several tables on a page. `figures` names the columns that hold figures, by their place from 0 (`[1, 2, 3, 4]` of Item, Qty, Days, Per day, Total): they stand at the right on every screen, and on a phone the last of them stands at the right of the row's first words. A table with `foot` or in a `paper` section is never cut. On a phone each row is a few lines, led by its first cell, so put the name there; a cell of `—`, or an empty one, is left out. `figures` are the columns of figures, set to the right; `tags` the columns that say what something is (a category, a class, a company, a project), each name in its own color. Both are positions: 0 is the first column. |
| `form` | **`action`**, **`submit`**, **`fields`**, `title`, `tone` (`danger`, or `quiet` for a form that isn't the page's main action), `inline`, `id`, `layout` (`pairs`, `groups` or `folds`), `submitCount` (`{ none, some }`: the button's words by how many boxes are ticked, with `{n}` for the number), `submitTop` (a long form: the button above the fields too), `method` (`get`) |
| `copy` | **`label`**, **`value`**, `hint`: a read-only box with a Copy button (with JavaScript), for a link someone is meant to pass on |
| `links` | **`items`** [{ **label**, **href**, current, primary, count, print }]; `print: true` is a paper to print (a delivery note, a sheet of labels): drawn with the printer, and opens in a tab of its own, so add `view=1` to its `/p/<id>/files/…` address; a paper to send is a plain link named “Download … (PDF)”; buttons by default (`primary`: the page's main action, a solid button); `style: 'choices'` with a `label` draws them as chips for views of one page (a date range), the `current` one marked, each with its `count` when given ("Open 3"; a page with counted chips needs no stat tiles repeating them); `style: 'plain'` is a line of text links; `style: 'list'` with a `label` is a short labeled list of text links ("Money": Quotes, Cash drawer…); `head: true` stands the row at the top right of the page, in its header, wherever it is in the list: what a person does or opens from this page, at most three, one of them `primary` |
| `later` | **`id`** (letters, numbers, `-`, `_`), **`title`**. A chart that reads a lot: the page opens with its title in a box and asks the page's own `later(ctx, id)` for its blocks when it comes near the screen, **one after another, never two at once**, so a page of charts opens fast and is easy on the database. `later` answers `Block[]` (charts and text, no forms), or null for an id it doesn't have; the same people may ask as may open the page, and `ctx.url` is the page's own address. On a page's top level, on staff pages. Without JavaScript a link on the page draws them all. A page with more than one chart that each run their own query uses this |
| `pictures` | **`label`** (names the grid for screen readers), **`items`** [{ **src**, **alt**, **w**, **h**, href, caption, actions }], `empty`. `src` and `href` are addresses on this site; `w` and `h` the picture's own size. A picture's actions are row actions, as in a table |
| `section` / `fold` | **`title`**, **`blocks`**, `note`, `id` (a fold starts closed unless `open`, and opens by itself for its forms' answers) |

A field is { **name**, **label**, **type**, value, options, hint, required, min, max, search, searchMin,
optionalText, hideLabel, group, suggest }, `type` one of text, textarea, number, date, datetime, time, email, select, checkbox, hidden, scan, file (with `accept`; the form posts multipart and the action reads a `File` from `ctx.form`; with `multiple: true` several at once, read with `ctx.form.getAll(name)`, skipping empty ones, and the hint says the server's total limit, `bodyLimitBytes` in `src/lib/images.ts`). A post over `BODY_SIZE_LIMIT` is answered on the page in words, never an error page.
`suggest: ['HDMI port', …]` offers words while somebody types in a `text` field, and takes any other.
A field that isn't `required` gets "(optional)" after its label unless it has `optionalText: false` (for one of
two fields that answer one question together). A select with `search: true` filters its options as letters are
typed (a long list of borrowers); with `searchMin: n` it lists nobody until `n` letters are typed. The names are
still in the page, though: a screen anyone can read (a kiosk) should look names up on the server instead, with a
form whose `method` is `get` (its fields go in the address and `ctx.url` reads them; `action` is ignored), as Lab
check-in's "Find my name" does. With `layout: 'folds'` each `group` of ticks lies behind a line that says how many of it are ticked. A form with
`layout: 'groups'` puts consecutive fields that share a `group` in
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
number, boolean, monthday, date (a calendar box; kept as `2027-01-01`), secret or fields. A `fields` setting is a list of the program's own fields to tick
(`on: ['model']` says whose), kept as their names with commas, for `core.fieldValues`. A `textarea` keeps its lines, up to `maxLength` characters (4,000 by default;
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
  // one or two plain sentences: what someone does there and what happens (the setup page)
  description: string;
  // one short line to the customer under the button: "Pick your dates, choose gear, see the price and book"
  prompt?: string;
  path: `/p/${string}`;        // one of this plugin's kiosk: true pages
  also?: Array<`/p/${string}`>;  // more of its kiosk pages the same choice moves between (find your name, then sign)
  icon?: PluginIcon;
  needs?: string[];            // other plugins it needs installed too, by id ("pricing")
  // one thing picked at setup (which lab), added to path as ?param=value
  choose?: { label: string; param: string; options(ctx: HookContext): Array<{ value; label }> };
  // installed but nothing to do yet (no gear has a day rate): why, or null
  unavailable?(ctx: HookContext): string | null;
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

### A plugin with a rule, whole

This one counts late returns, and refuses the next checkout after three. Save it as `late-returns.mjs` and upload it.

```js
export default {
  id: 'late-returns',
  name: 'Late returns',
  description: 'Refuses a checkout to someone who was late too often.',
  version: 1,
  migrations: [{
    name: '001_late',
    sql: `CREATE TABLE p_late_returns_late (
      booking_id INTEGER PRIMARY KEY, borrower_id INTEGER NOT NULL, at TEXT NOT NULL)`
  }],
  settings: [{ key: 'most', label: 'Late returns allowed in 30 days', type: 'number', default: 3, min: 1, max: 20 }],
  hooks: {
    // e says which booking, not who: ask the core.
    async afterCheckin(ctx, e) {
      const b = await ctx.core.booking(e.bookingId);
      const piece = await ctx.db.get('SELECT in_at FROM assignments WHERE id = ?', e.assignmentId);
      if (!b || !piece || piece.in_at <= b.return_at) return;
      await ctx.db.run(
        `INSERT INTO p_late_returns_late (booking_id, borrower_id, at) VALUES (?, ?, ?)
         ON CONFLICT (booking_id) DO NOTHING`,
        b.id, b.borrower_id, piece.in_at);
    },
    async beforeCheckout(ctx, e) {
      const b = await ctx.core.booking(e.bookingId);
      const since = new Date(ctx.now.getTime() - 30 * 86_400_000).toISOString();
      const late = await ctx.db.get(
        'SELECT count(*) AS n FROM p_late_returns_late WHERE borrower_id = ? AND at > ?',
        b.borrower_id, since);
      if (Number(late.n) < ctx.settings.most) return { ok: true };
      return { ok: false, reason: `${b.borrower} was late ${late.n} times in 30 days.` };
    }
  }
};
```

- **Two pieces of one booking** come back late: `booking_id` is the key, so it counts once.
- **Left in a drop box last night?** Staff can record a return at its real time, so the time comes from `in_at`, not from
  `ctx.now`.
- **Left here and not scanned yet?** `bookings.dropped_at` says since when. It isn't late from then on, so a plugin that
  looks for late gear itself leaves out bookings that have it (`dropped_at IS NULL`).
- **The reason is what the person at the counter reads**, in the red box where they scanned.
- **Off means off:** uninstall it and nobody is refused. Its table stays, so installing it again remembers.

### Uploading it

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
the totals together and numbers the pages. More than 2,000 rows is refused in words. Overpass's Latin, Latin Extended,
Cyrillic and Vietnamese subsets are embedded (each only when the document uses it) and picked per character, so
"Łukasz Dvořák-Şahin" prints as typed; a character none of them has (Greek, Chinese, Japanese) prints as "?".
`ctx.core.unprintable?.(texts)` (optional) answers those characters, so a page that offers a PDF can say so before it
is made (Pricing's invoice and quote pages do). `fromLines` (optional) are lines printed under the name when Settings
→ Documents has none of its own (Pricing passes its "Your address and tax number on invoices").

Other plugins add to any document through `pdfSections`, given its `kind`, `ref` and `fill` (business, borrower,
number, title, date: the document's own words). The Terms plugin is the example: an administrator writes terms
once, with placeholders, and chooses which kinds print them.

`parts` are more of the same, one under another, for a paper that isn't one table: each has a `heading` and any of small
gray `text`, `table`, `body` (words of somebody's own, line by line, as in an email), `lines` (names of things to write
in by hand, each before a line), and `codes` (QR codes in boxes, each with a label and what it does). A table with
`ruled: true` is a form: empty rows down to the foot of the sheet.

**What is for paper is a PDF.** Never print the page (`window.print()` is refused by a test): a printed page brings a
browser's own margins, address and page breaks. Make a file (`files`, or `publicFiles` for a page outside the sign-in)
that answers `ctx.core.document(…)`, and link to it with `print: true` in a `links` block, or with the `PaperLink`
component. Projects' run sheet, Mailbox's conversation and the Storefront's order are examples.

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
written with the kept time zone, word for a booking and contact (`asKept`). Signed records keep theirs on the signature row (`kept` column, migration
`004_kept` in the checkout agreement, `003_kept` in the user agreement; `KeptRecord` in `signoff-kit.ts`): the
program's terms as filled and shown on the sign page, the borrower's name as shown, the letterhead and the zone, read
with `readKeptRecord` and printed through `withKeptRecord` ("Agreed." after each of the terms). They also keep your word
for a borrower (`word`); a record signed before that was kept is laid out as it was then, with "Agreed." on a line of its own. New signatures add a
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
- **A plugin's own files** to be sent on a schedule (Reports and dashboards, Tracking): services `reports` (`[{ key, label }]`) and `report`
  (`{ key, days }` → `{ title, filename, csv }`, the CSV made with `csvCell`). Counts, never a person's figures.

## Automatic emails

An email nobody pressed a button for: a reminder, a confirmation, a receipt. Declare it, and say when its moment comes. The
program keeps the switch, the words, the queue and the record.

```ts
autoEmails: [{
  key: 'late', label: 'Overdue', when: 'Gear is past its return time', to: 'The borrower',
  subject: 'Overdue: {{booking}}', body: 'Hi {{name}},\n\n{{booking}} was due {{due}}.\n\n{{business}}',
  placeholders: [{ key: 'name', label: 'the borrower’s name' }, { key: 'booking', label: 'the booking' }, { key: 'due', label: 'when it was due' }]
}]

// when it is due, on every look: it is said once and sent once
await ctx.core.autoEmail!('my-plugin.late', { to: b.email, once: `${b.id}:${b.return_at}`, bookingId: b.id, values: { name, booking, due }, data: { booking_id: b.id } });
```

What happens, in this order:

1. **The event.** `my-plugin.late` is raised with `data`, once for each `once`, whether the email is on or off. Webhooks lists it.
   Put ids and numbers in `data`, never a name or an address.
2. **The `autoEmail` hook.** Any plugin may answer `'taken'`: it deals with this one, and no email goes. It is told the
   addresses, the subject, the words and the `data`. This is how a workflow tool takes emails over.
3. **The switch and the words**, from Settings → Email → Automatic emails. `{{business}}` is always there; a line with nothing to say is
   left out.
4. **The queue.** The email is kept, sent within a minute, and tried again when it can't be sent, until `until`.

`did` says how far it got: `queued`, `before`, `off`, `taken`, `no_address`, `email_off` or `refused`.

- An email that was off or had no way out is not marked as sent, so it goes once that is put right. The event isn't raised again.
- `on: false` starts it off. `setting` names a yes-or-no setting of yours that turns it off as well.
- `secret: true` is for a link that signs someone in: it is encrypted while it waits and can't be sent again by hand. Give it an `until`.
- Files can be a function, so they are only made when the email really goes.
- Never write your own switch, or remember for yourself that you sent it.

## Events

`events: [{ type, label, actions }]` names what a plugin does that other systems may want: `type` is prefixed with
the plugin's id ("borrowing-limits.reached"), and `actions` are the audit actions (`ctx.core.audit`) that mean it.
Webhooks lists them beside its own events while the plugin is installed. An action that is one of the core's own is
dropped, so nothing of the core's is sent under a plugin's name.

Give an event a `permission` when that it happened already tells something not everybody may know: **Job profit** says a
booking loses money, and asks for `profit.use`. Whoever doesn't have it isn't shown the event in the activity record, can't
start or try a workflow with it, and doesn't see which record such a run was about. Webhooks are set up by administrators and
get every event.

`gives: [{ key: 'minutes', label: 'How many minutes' }]` names what stands in the `data` of that audit line. The workflow editor
then offers it by that name, so somebody can ask for more than 60 minutes. Without it they only get the whole line.

## Permissions (custom roles)

`permissions: [{ key, label, hint?, admin? }]` declares what a plugin lets a role do; each key starts with the
plugin's id (others are dropped), at most 20. Every plugin also has `<id>.use` (its pages and menu) and `<id>.admin`
(its `admin` pages, `adminActions` and `admin` menu entries). A page or menu entry may name its own `permission`.
Pages get `ctx.can(permission)`; `ctx.staffRole` stays `'admin'` for someone holding `<id>.admin`. Guards run on the
server. See [Roles and permissions](/docs/settings/roles).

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
  `tool: false` on one assistants shouldn't be offered. `outside: true` on one that reaches another system (an email that goes
  now): it doesn't run in one transaction with what asked for it, so a workflow writes down that it began first, and never sends
  twice. `refuses: [422]` names a status it answers besides the usual ones, for the OpenAPI document. Two plugins can't have the same address or `op`: the first
  one has it, and the app's own always win.
- **`apiScopes`**: what a key can be ticked for, when none of the API's own fits. `permission` is what a person signed in from
  an app needs for the same thing; use one of your plugin's own (`loans.use`, `loans.admin`).
- **`apiSchemas`**: the shapes your addresses take and answer, as JSON Schema, by name.
- **`src/lib/api-kit.ts`** reads a request and refuses in the API's one shape: `fields`, `textField`, `intField`, `isoTime`,
  `page` and `paged` for lists, `ok`, `fault` and `notFound`. A mistake it finds is a 400 that names the field.
- A list takes `...PAGE` in its `query` and answers `{ data, next_after }`, with `updated_since`, so an app syncs yours as it
  syncs the rest.
- While your plugin isn't installed its addresses answer 404 `not_installed` with its name.
- Every address is a step in a workflow as well, and an event that names what it is `about` (`about: 'loan'`) brings the
  record along when a `getLoan` address reads it.

### Addresses for a visitor to somebody's own website

An address is for staff and their programs unless you say otherwise. With `visitor` a [website key](/docs/developers/shop-api) may call it too,
and that key stands in a public page. So hold such an address to what a public page of yours may show anybody:

- **`visitor: 'only'`**: it is for visitors. Staff, apps, assistants and workflows aren't offered it. `'too'`: for them as well.
- **`headers`**: the headers it reads, such as `x-cart`, written like `query` parameters. Their names start with `x-`. They reach
  `call.headers`, and no other header does. A token belongs in a header, never in an address: addresses are written down in logs.
- **`once: false`**: it takes no `Idempotency-Key`, because its answer holds a secret that would be kept for a day. Make sending it
  twice safe yourself.
- `call.network` is the visitor's network as a code, never its address. Count with it, so that one place can't try all day.
- `call.site` says which website asked, and every site its key is for. Send an emailed link nowhere else.

Never say whether an address or a number is on file. Somebody will try them all.

### The buttons of your pages

Most of what a plugin does is on its pages already. `withPageApi` (`src/lib/page-api.ts`) makes those buttons into addresses
without writing the rules twice: an address fills in the page's own form and runs the page's own action, so it refuses
what the page refuses, in the same words.

```ts
import { dayBox, idBox, textBox, type PageApi } from '../../lib/page-api.ts';

export const pageApi: PageApi = {
  scope: 'holds',
  scopes: [
    { key: 'holds:read', label: 'Read holds', hint: 'Who can’t book, and until when.', permission: 'holds.use' },
    { key: 'holds:manage', label: 'Place and lift holds', hint: 'Somebody on hold can’t book.', permission: 'holds.admin' }
  ],
  records: [
    {
      schema: 'Hold', word: 'hold', table: 'p_holds_holds', path: '/holds',
      fields: { borrower_id: ['t.borrower_id', S.id], until: ['t.until', nullable(S.time)], note: ['t.note', S.str] },
      list: { op: 'listHolds', summary: 'List holds' }, get: { op: 'getHold', summary: 'One hold' }
    }
  ],
  acts: [
    { op: 'placeHold', path: '/holds', page: '', action: 'hold', summary: 'Put somebody on hold', answers: 'Hold', which: 'made',
      takes: { borrower_id: idBox('borrower', '', true), until: dayBox('until'), note: textBox('note', 300) } },
    { op: 'liftHold', path: '/holds/{id}/lift', page: '', action: 'lift', id: 'id', summary: 'Lift a hold', answers: 'Hold', undoes: true }
  ]
};
// in index.ts: export const holds: Plugin = withPageApi({ id: 'holds', … }, pageApi);
```

- **`records`** are read straight from your tables by the columns you name, so nothing you didn't name leaves.
- **`acts`** say which page and which of its `actions`. `takes` names what a program sends and the box of the form it fills:
  `textBox`, `wholeBox`, `idBox`, `centsBox` (whole cents in, `250.00` in the box), `timeBox`, `dayBox`, `yesBox`, `oneBox`.
- **`papers`** are the plugin's own `files` that make a PDF, as addresses: `{ op: 'getPurchaseOrderPdf', path: '/purchase-orders/{id}/pdf',
  file: 'po.pdf', word: 'purchase order', summary }`. The answer is `Paper`: `filename` and `base64`. A workflow's email can carry
  each of them. `by` names the file's own query when it isn't `id`.
- The permission is the page's own: what an administrator does there takes `<scope>:manage`, the rest `<scope>:write`.
- `which: 'made'` answers 201 with the new record. `fill` puts back what a form would have shown and the program left out;
  `join` writes boxes that are made of more than one of the things it was sent.
- An action that sends an email answers `{ ok: false, waiting: true }` when it will go by itself later: that counts as done,
  so nobody sends it twice.
- Pricing's invoices are the bundled example: `src/plugins/pricing/api-invoices.ts`. An address, once released, keeps its
  name and its fields ([extending.md](/docs/developers/extending)).

## An API handler (optional core route)

`api?: (ctx: HookContext & ApiHost, req: ApiRequest) => ApiAnswer` (to add an address, use `apiRoutes` above instead) answers `/api/v1/…`: the core's route
(`src/routes/api/v1/[...path]`) hands every request to the first installed plugin with one, and answers 404 when none
is installed. The bundled API plugin also answers AI assistants there ([Connecting an AI assistant (MCP)](/docs/developers/mcp)). `req` is `{ method, path, query, headers, body, network }` (body at most 1 MB, `network` a keyed hash
of the address). The answer is `{ status, json, headers? }` (no `json`: no body); only `allow`, `retry-after`, `www-authenticate` and `x-ratelimit-*` headers pass,
and no CORS headers are ever sent. No cookie is read: the handler checks its own keys. An app's token (`cca_…`) is read by the core, which
hands the handler the person in `ctx.person` (what they may do is asked again on every request), with `ctx.origin`, `ctx.connect(code, device)` and
`ctx.signOut()` to sign an app in and out, `ctx.core.apiParts()` for what installed plugins add, and `ctx.runPart(op, call)` to run one. The bundled API
plugin ([The REST API](/docs/developers/api)) is the one user.

## Not built yet

A before-check-in hook, and plugin emails with their own templates.
