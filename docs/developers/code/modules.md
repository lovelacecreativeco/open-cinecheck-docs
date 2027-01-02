---
title: "Shared modules"
description: "What src/lib exports, for the server and the browser alike."
---

What `src/lib` exports. These files run on the server and in the browser alike, so nothing in them reads the database or a secret. The ones only the server may load are in [Server modules](/docs/developers/code/server-modules); what a page is drawn with is in [Shared components](/docs/developers/code/components). `now` means the same in every function: the time to reckon with, which is this moment when it is left out.

Written by `node scripts/api-docs.ts` from the code and the comments in it: change those, not this page. A type in short form, like `{ id, name }`, gives the names in an object whose type has no name of its own.

| File | What it is |
| --- | --- |
| [`activity.ts`](#activityts) | Settings → Activity: the audit log in words. |
| [`addresses.ts`](#addressests) | Where pages live. |
| [`api-kit.ts`](#api-kitts) | Small helpers for an API route ([opencinecheck.com/docs/developers/api](/docs/developers/api), [src/lib/plugin-api.md](/docs/developers/plugin-contract) "Adding to the API"): reading what was sent, refusing it in words in the API's one shape, and answering a page of a list. |
| [`auto-emails.ts`](#auto-emailsts) | Automatic emails: their words. |
| [`availability.ts`](#availabilityts) | Availability: the peak overlapping demand against capacity (pure, unit-tested). |
| [`busy.ts`](#busyts) | use:enhance={busy}: while a form's post is in flight its buttons are disabled and the form is aria-busy, so a double click can't make two checkouts or import a file twice. |
| [`cell-sort.ts`](#cell-sortts) | What a table's cells are sorted by, worked out from what they say: a plugin sends words, and "$1,200.00", "3 of 10", "2 h 15 min" and "Fri, Jan 1, 6 PM" still sort as an amount, a count, a length of time and a day. |
| [`chart.ts`](#chartts) | How the charts are drawn (Chart.svelte, and the bars in Blocks.svelte): pure geometry and color order, so a test can check it. |
| [`csv.ts`](#csvts) | Gear spreadsheet import, the pure half: read a CSV and work out what it would create. |
| [`custody-rules.ts`](#custody-rulests) | Custody rules as pure decisions: each function takes the facts a custody step read (inside its BEGIN IMMEDIATE transaction) and says whether the step may go ahead, and what the booking's status becomes. |
| [`device-name.ts`](#device-namets) | What to call a browser in a list of devices, from the line it sends about itself. |
| [`earlier.ts`](#earlierts) | A return that happened before it was recorded: the app was down, gear was left in the drop box, the line was too long to scan. |
| [`email-address.ts`](#email-addressts) | One rule for what counts as an email address, for every form, import and send. |
| [`enhance.ts`](#enhancets) | use:enhance, for every form of the app: sent without the page being loaded again, and the page stays where it is. |
| [`events.ts`](#eventsts) | What can happen here, as other programs and a plugin's own automations name it. |
| [`figure-names.ts`](#figure-namests) | What a figure's dimensions are called and what one leads to, read from a table ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)). |
| [`figures.ts`](#figurests) | The reports' arithmetic ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)): days gathered into weeks, months and quarters, totals, shares, the days before to hold them against, and how a figure is written. |
| [`find-booking.ts`](#find-bookingts) | Finding a booking by a few words, the same on the bookings page and in the API: every word has to be somewhere on it. |
| [`find-setting.ts`](#find-settingts) | "Find a setting" on Settings: the core's own pages with what is on them, and how typed words are matched. |
| [`fit-picture.ts`](#fit-picturets) | Making a picture fit before it is sent, in the browser (the server has no way to shrink one): a phone photo or a copied product shot is often over the 3 MB a picture of gear may be. |
| [`focus.ts`](#focusts) | Moving the keyboard to what just appeared. |
| [`follow-pointer.ts`](#follow-pointerts) | Dragging in a list or a grid (Home's boxes and its shortcuts) is the same three events on the handle: they are bound and let go of here, so a page only says what a move and the letting go mean. |
| [`form-answer.ts`](#form-answerts) | A page with several forms gets one answer back: the form it is for reads it, the others don't. |
| [`format.ts`](#formatts) | Dates and times as people read them, always in the program's time zone (Settings → Time zone), on the server and in the browser alike, so a page reads the same before and after JavaScript starts and wherever the browser is. |
| [`gear-order.ts`](#gear-orderts) | The order gear is listed in on every list, invoice and agreement: by group, then A to Z. |
| [`guides.ts`](#guidests) | The guides of src/lib/guides, read inside the app under Education: which there are, and which plugin brings one in. |
| [`hints.ts`](#hintsts) | How a field's hint shows (DESIGN.md, Hints): "Optional." moves into the label as "(optional)"; a hint of a few words stays on screen under the box; a longer one goes behind an ⓘ button beside it, so forms read as labels and boxes. |
| [`home.ts`](#homets) | The program's public front ([opencinecheck.com/docs/settings/home-page](/docs/settings/home-page)): the home page at /, the menu on top of it and of every page a plugin gives a short address (/gear, /cart, /account), and what plugins add to them. |
| [`images.ts`](#imagests) | Pictures people upload, checked by their bytes: JPEG, PNG or WebP, and how big they are. |
| [`in-turn.ts`](#in-turnts) | One thing at a time, in the order asked: a page's charts, so several never read the database at once. |
| [`item-code.ts`](#item-codets) | Six-character item and kit codes like K7QM4X: five random characters and a check character, from an alphabet without the letters people misread (0/O, 1/I/L, U/V). |
| [`item-where.ts`](#item-wherets) | Where an item is and who has it, in words: the first thing a person asks of any item. |
| [`job-result.ts`](#job-resultts) | What a booking earns: money in, what it cost and what is left, from what each plugin knows. |
| [`js-on.svelte.ts`](#js-onsveltets) | Whether this page has its scripts. |
| [`json.ts`](#jsonts) | JSON kept in the database, read back carefully: a row somebody's hand or an old version left broken never stops a page. |
| [`keep.ts`](#keepts) | How "keep it at the counter" is said, the same on Home, on the day's list and in the API. |
| [`label-dots.ts`](#label-dotsts) | A printer draws in dots. |
| [`label-fields.ts`](#label-fieldsts) | What a label's words can pull from the gear, written `{{name}}` in a design: the five every design has, the ones the program knows besides, your own fields and what plugins offer. |
| [`label-fonts.ts`](#label-fontsts) | The fonts a label can use, their weights, and the file each one is read from. |
| [`label-grid.ts`](#label-gridts) | Label stocks by their numbers (a plugin's `labelFormats` hook): the check every value goes through on the server, and the grid the PDF draws. |
| [`label-kinds.ts`](#label-kindsts) | What a label can be stuck on, and what a design is made for. |
| [`label-looks.ts`](#label-looksts) | Ready-made looks for a label: pick one, switch its parts on and off, and it is laid out for any size of label. |
| [`label-measure.ts`](#label-measurets) | How wide words are on a label, from the fonts' own numbers: the page and the print break and shrink text in the same places because both measure with these. |
| [`label-stripes.ts`](#label-stripests) | A striped barcode (Code 128) for older hand scanners, worked out here so no package is needed. |
| [`label-template.ts`](#label-templatets) | What goes on one label and how it is drawn, for the PDF and for the designer's preview. |
| [`left-bar.ts`](#left-barts) | The left bar: which areas there are, which groups each holds, and how links from the core and from plugins become the menu. |
| [`list.ts`](#listts) | A long list as a spreadsheet has it: columns a person turns on and off, on their own device. |
| [`md.ts`](#mdts) | Turns a guide's Markdown into blocks the page draws (src/lib/components/Markdown.svelte). |
| [`menu.ts`](#menuts) | A long menu (hundreds of people, models or places) gets a box over it that narrows it (LongMenu.svelte), so nobody scrolls a phone's picker past 700 names. |
| [`money.ts`](#moneyts) | Money typed by a person and money shown to one: the one parser and the one formatter every plugin uses (once Projects and Suppliers read "12,50" as 1,250.00 and Insurance and Incidents printed "$" whatever the currency). |
| [`more.ts`](#morets) | Long lists load in chunks (DESIGN.md, Lists): the first rows, then "Show 25 more". |
| [`motion.ts`](#motionts) | Small motion helpers on the browser's Web Animations: nothing is left behind, nothing moves with reduced motion. |
| [`names.ts`](#namests) | People's names, for a list in the order of first or of last names. |
| [`narrow.ts`](#narrowts) | What a long list can be narrowed to and sorted by, in its address: a plain form and plain links, so it works without JavaScript, and an address can be kept or sent to somebody. |
| [`no-end.ts`](#no-endts) | A loan with no end date: the camera a teacher keeps, a kit that lives in a studio. |
| [`operations/handlers.ts`](#operationshandlersts) | What each operation does ([opencinecheck.com/docs/developers/api](/docs/developers/api)): the API answers with these, and so does a plugin that asks `core.operate`. |
| [`operations/label-handlers.ts`](#operationslabel-handlersts) | Printing labels and looking after their designs: the work behind the addresses in label-routes.ts, by the same rules as the Labels page and the designer. |
| [`operations/label-routes.ts`](#operationslabel-routests) | The addresses that print labels and look after their designs ([opencinecheck.com/docs/developers/api](/docs/developers/api)). |
| [`operations/routes.ts`](#operationsroutests) | Everything the program can be asked to do, one row each ([opencinecheck.com/docs/developers/api](/docs/developers/api)). |
| [`operations/scopes.ts`](#operationsscopests) | What an API key can be allowed to do, and what a person needs for the same. |
| [`operations/shape.ts`](#operationsshapets) | What an operation takes and answers, as one JSON Schema, and its arguments as the query and body its address reads. |
| [`page-api.ts`](#page-apits) | What a person does on a plugin's page, as API addresses ([src/lib/plugin-api.md](/docs/developers/plugin-contract) "Adding to the API"). |
| [`palette.ts`](#palettets) | The program's colors, worked out from the one chosen in Settings, and whether words can be read on them. |
| [`passkey.ts`](#passkeyts) | Passkeys in the browser: asks the server for a question, the device for its answer, and gives back what a form posts. |
| [`per-place.ts`](#per-placets) | What a server keeps in memory (wrong tries, limits, what was looked up a moment ago) belongs to one program. |
| [`permissions.ts`](#permissionsts) | Roles and permissions ([opencinecheck.com/docs/settings/roles](/docs/settings/roles)). |
| [`picture-links.ts`](#picture-linksts) | Links to pictures as people give them (a spreadsheet's cell, the API), and the names of the sites they may come from. |
| [`plugin-api.ts`](#plugin-apits) | The only module a plugin imports from the core ([src/lib/plugin-api.md](/docs/developers/plugin-contract)). |
| [`plugin-sets.ts`](#plugin-setsts) | Starter sets (Settings → Plugins, and the first run's "Start with" question): plugins that work well together for one kind of program, installed with one press. |
| [`qr-read.ts`](#qr-readts) | Reads a QR code out of a picture, for browsers whose camera can't read labels by itself (Safari, Firefox and Chrome on Windows). |
| [`ready-roles.ts`](#ready-rolests) | Ready-made roles to start from: offered at setup and under Settings → Roles. |
| [`record-fields.ts`](#record-fieldsts) | Fields plugins add to core records (a day rate on a model): reading what was typed and showing what is stored. |
| [`rules.ts`](#rulests) | Checkout rules an administrator sets ([opencinecheck.com/docs/settings/rules](/docs/settings/rules)). |
| [`scan-commands.ts`](#scan-commandsts) | Counter commands (src/lib/guides/counter.md): codes on a printed card that do something instead of naming gear, so somebody with a scanner in one hand never reaches for the screen. |
| [`scan-sound.ts`](#scan-soundts) | The scan sounds: whoever scans is looking at the gear, not the screen. |
| [`seo.ts`](#seots) | Search-engine pieces for public pages that opt in (`index: true` on a plugin's public page; [src/lib/plugin-api.md](/docs/developers/plugin-contract), "Pages people find"). |
| [`setup-guide.ts`](#setup-guidets) | The set-up guide (Settings → Set-up guide, [opencinecheck.com/docs/settings/setup-guide](/docs/settings/setup-guide)): questions about how a place works, and what each answer would change. |
| [`sheet-limits.ts`](#sheet-limitsts) | The most a spreadsheet or a gear list may bring at once. |
| [`sheets.ts`](#sheetsts) | Spreadsheets for every table, the pure half ([opencinecheck.com/docs/reference/spreadsheet-columns](/docs/reference/spreadsheet-columns) is written from SHEETS by the unit test). |
| [`side-page.ts`](#side-pagets) | A page that slides in over the one somebody is on, so they can look at a cart without leaving the gear (SidePage.svelte draws it, the layout has it on every page). |
| [`signing.ts`](#signingts) | Signing an agreement at the counter, shared by every agreement plugin (pure, unit-tested). |
| [`stock.ts`](#stockts) | Counted stock and options, the pure half ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)). |
| [`student-id-rules.ts`](#student-id-rulests) | The shape of a student ID, shared by the core (which stores its keyed hash) and Class rosters (which checks a sheet before anything is stored), so the two always agree. |
| [`tag-number.ts`](#tag-numberts) | The number inside an NFC or RFID tag, in the ways readers write it. |
| [`templates.ts`](#templatests) | First-run templates: words, starter categories and a few starter models. |
| [`terms-blocks.ts`](#terms-blocksts) | Rental terms typed in a plain box, read as headings, paragraphs and points. |
| [`terms.ts`](#termsts) | Wording is data: every word for people and places comes from here, filled from the template and Settings. |
| [`text.ts`](#textts) | Small things done to words, in one place. |
| [`tints.ts`](#tintsts) | Category tints (tokens.css --tint-\*): a group's name picks one of eight hues, the same everywhere it shows, so "Lighting" is always the same color on Models, on the model page and on a calendar. |
| [`types/answers.ts`](#typesanswersts) | How a piece of work answers whoever asked: done, or a plain sentence saying why not. |
| [`types/booking.ts`](#typesbookingts) | A booking's status, said once for the database, the rules and the pages. |
| [`types/page-data.ts`](#typespage-datats) | What a plugin page's component gets, read from the function that loads it, so the two can't drift apart. |
| [`types/plugin-context.ts`](#typesplugin-contextts) | The parts of a plugin's context that its own functions ask for. |
| [`types/store.ts`](#typesstorets) | Which database it is. |
| [`wall.ts`](#wallts) | Wall-clock times in the program's zone: what somebody typed ("2026-12-05T15:00") as the instant it names. |
| [`widgets.ts`](#widgetsts) | Home, as each person arranges it ([opencinecheck.com/docs/counter/home](/docs/counter/home)): the sizes a widget has, one person's layout, and every change to it. |

## `activity.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/activity.ts). Settings → Activity: the audit log in words. Pure: what each recorded action is called, which heading it is under and where its record is. What the log keeps besides (numbers and keys) is never shown raw.

**`KINDS: { key, label }[]`**<br>
What Settings → Activity can be narrowed to, in the order the menu shows it. A kind stands for many actions, so a new action only has to join one.

**`type KindKey`**<br>
One of the kinds above, as it stands in the page's address.

```ts
type KindKey = (typeof KINDS)[number]['key'];
```

**`scanActions = SCANS`**<br>
The actions that move gear. Kept apart from the others because a scan is what an administrator looks for most.

**`entitiesOf(k: string): readonly string[]`**<br>
The kinds of record a filter covers.

- `k`: The kind as it came from the address, so anything: an unknown one covers nothing.

**`namedEntities = Object.values(ENTITIES).flat()`**<br>
Every kind of record one of the filters names. "Everything else" is what is not in here.

**`readOut(key: string): string`**<br>
What happened, in words: ours, or the recorded name read out ("invoice_issued": "Invoice issued").

**`actionWords(action: string): string`**<br>
An action from the audit log in words. One without words of its own (a plugin's, or one from an older version) is read out from its name, so a line is never blank.

**`recordHref(entity: string, id: number | null): string | null`**<br>
The record's page, for the ones the core has.

**`subject(data: string): { item?: number; kit?: number; model?: number; plugin?: string }`**<br>
The gear or plugin a line is about, by the ids the log kept beside it. Anything else it kept stays there.

**`changedWords(parts: readonly string[]): string`**<br>
Several changes in one line of the log, cut when there are very many: "Name: A → B. Logo: changed".

**`whatChanged(rows: readonly (readonly [label: string, was: unknown, now: unknown, quiet?: boolean])[]): { changed?: string }`**<br>
What a form of settings changed, for the audit log's data: only what is different now.

- `rows`: A name, what it was and what it is now. Without the last two said, only that it changed.

**`detail(data: string): string`**<br>
The one detail worth a line: what a change of settings changed; a return that was dated earlier says when it really was and why; the home page, that it was turned off or on or got another photo.

## `addresses.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/addresses.ts). Where pages live. Everything staff use is under /admin (src/routes/admin); the rest of the address space is public: the program's home page at /, the shop and customer accounts, files, and what other systems call (the API, webhooks, sign-in providers). Plugins name the app's pages without /admin ('/bookings/12', '/p/crm'), as they did before the move, and the app adds it where their links reach a page, a message or a redirect: at().

**`STAFF_PAGES: string[]`**<br>
The first part of every staff address: the folders of src/routes/admin (tests/unit/route-permissions.test.ts checks).

**`ADMIN = '/admin'`**<br>
Where the staff pages are. Everything outside it is public, so the two can never be mixed up.

**`sameApp(v: unknown): v is string`**<br>
A path in this app, never another site's: browsers read "//x" and "/\x" as another site, and drop a tab or a line break first, so "/&lt;tab>/x" is one too. The last check on every redirect and link a plugin hands back.

**`at(path: string): string`**<br>
An app path without /admin ('/bookings/12?x=1', '/' for Home) as the address it is opened at. Any other address comes back as it was, so it is safe to call twice.

**`inner(path: string): string | null`**<br>
The app path of a staff address ('/admin' is '/'), or null when it isn't one.

**`movedAddress(path: string): string | null`**<br>
Was this a staff address before they moved under /admin? '/' isn't: it is the home page now.

**`readPath(path: string): string | null`**<br>
A path as the router reads it: percent-encoded letters decoded, so /admin/%62ookings is /admin/bookings (%2F and the like stay, as they do there). Null when it can't be read, which no route matches either, and when it begins with two slashes: a browser reads "//x" as another site, so a form sent from such a page could lead there.

**`hrefOk(v: unknown): v is string`**<br>
A same-app path: starts with one slash, no scheme, no backslash, no line breaks.

**`safeLink(h: string | undefined, staff: boolean): string | undefined`**<br>
An address a plugin gave, if it is one of this app's own. On a staff page `/bookings/12` opens at `/admin/bookings/12`.

## `api-kit.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/api-kit.ts). Small helpers for an API route ([opencinecheck.com/docs/developers/api](/docs/developers/api), [src/lib/plugin-api.md](/docs/developers/plugin-contract) "Adding to the API"): reading what was sent, refusing it in words in the API's one shape, and answering a page of a list. Pure. The API plugin's own routes and every plugin's `apiRoutes` read their requests with these, so they all refuse the same mistake the same way.

**`MAX_ID = 2_000_000_000`**<br>
The largest id a database holds here.

**`mayAll(call: Pick<ApiCall, 'can' | 'may'>, permissions: readonly string[] | undefined): boolean`**<br>
Whether whoever asks may see something that takes these rights: a person by their role, a key by its scopes (`profit.use` is `profit:read` to a key, and any other right of a plugin its own scope: `booking-time.costs` is `booking-time-costs:read`).

**`fault(status: number, code: string, message: string, field?: string): ApiAnswer`**<br>
A refusal in the API's one shape.

**`ok(json: unknown, status?: number): ApiAnswer`**<br>
An answer that went well.

- `status`: 200, or 201 for something made.

**`notFound(what: string): ApiAnswer`**<br>
The answer for an id nothing has. It says what kind of thing was looked for.

- `what`: In words, after "No": "booking", "model".

**`class Bad`**<br>
What is wrong with a request, and which part of it. Thrown while reading one; `answered` makes it a 400.

**`answered(work: () => ApiAnswer | Promise<ApiAnswer>): Promise<ApiAnswer>`**<br>
Run a route, turning a mistake in the request into a 400 in words.

**`isId(x: unknown): x is number`**<br>
Is this a record's id, small enough for either database to hold? Checked before it reaches a query, so a wild number answers 404 and doesn't fail on Postgres.

**`intParam(q: URLSearchParams, name: string, min?: number, max?: number): number | null`**<br>
A whole number in the address, or null when it wasn't given.

- Throws Bad when it is there and isn’t a whole number from `min` to `max`.

**`oneOf<T extends string>(q: URLSearchParams, name: string, values: readonly T[]): T | null`**<br>
A parameter that is one of a few words.

- Throws Bad when it is there and isn’t one of them.

**`isoTime(v: unknown, field: string): Date`**<br>
An ISO 8601 time with a date, a time and a zone (Z or ±hh:mm).

- Throws Bad for anything else.

**`timeParam(q: URLSearchParams, name: string): string | null`**<br>
The same in the address, as UTC ISO text (the stored times compare as text), or null when it wasn't given.

**`fields(body: string, names: readonly string[]): Record<string, unknown>`**<br>
A body that is one JSON object with only the fields its address takes, and at least one of them.

- Throws Bad when it isn’t JSON, isn’t one object, holds a field that isn’t taken, or is empty.

**`textField(v: Record<string, unknown>, name: string, max: number, required?: boolean): string | undefined`**<br>
Reads a text out of a request's body, trimmed.

- `max`: The most characters.
- `required`: Refuse when it is missing or empty.
- Returns The text, or undefined when it wasn't sent and needn't be: "not sent" leaves what is stored, "" clears it.
- Throws Bad, which the API answers as a 400 that names the field.

**`intField<T>(v: Record<string, unknown>, name: string, min: number, max: number, other: T): number | T`**<br>
A whole number in a body; `other` when it was left out (or null).

- Throws Bad when it is there and isn’t a whole number from `min` to `max`.

**`page(q: URLSearchParams): { limit: number; after: number; since: string | null }`**<br>
`limit`, `after` and `updated_since`, which every list takes.

**`paged<T extends { id: number }>(rows: T[], limit: number): { data: T[]; next_after: number | null }`**<br>
One page of rows: ask for one more than the limit, so it knows whether there is a next page.

**`PAGE: ({ name, type, description } | { name, type, format, description })[]`**<br>
What every list takes, for a route's `query`.

**`like(q: string): string`**<br>
Letters typed to search by, for `LIKE ? ESCAPE '\'`.

**`S: { id, int, str, yes, time }`**<br>
The shapes most schemas are made of (OpenAPI 3.0).

**`nullable(x: Record<string, unknown>): { nullable: boolean; }`**<br>
The same schema for a field that may be null (for the API's own description).

**`listOf(x: Record<string, unknown>): { type: string; items: Record<string, unknown>; }`**<br>
The schema of a list of these.

**`shape(name: string): { $ref: string; }`**<br>
Points at a schema by its name, so each shape is described once.

**`UPDATED: { type: string; format: string; nullable: boolean; description: string; }`**<br>
The schema of `updated_at`, the same on every record that can be asked for by change.

## `auto-emails.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/auto-emails.ts). Automatic emails: their words. Pure. An email is written with placeholders ({{borrower}}, {{items}}), filled in when it is sent; an administrator may write their own words, with the same placeholders.

**`ALWAYS = [{ key: 'business', label: 'the program’s name' }] as const`**<br>
In every automatic email, whatever else it has.

**`strangers(text: string, known: readonly string[]): string[]`**<br>
The placeholders in a text that aren't in the list.

**`fillIn(text: string, values: Record<string, string>): string`**<br>
A text with its placeholders filled in.

- `text`: The words.
- `values`: What each placeholder says. One without a value says nothing.
- Returns The text. A paragraph left with nothing in it closes up.

**`dealtWith(a: { did: string }): boolean`**<br>
Whether an automatic email was dealt with (now or before): what a sender marks its own row "done" with.

**`serviceAgain(status: number): { later?: true; unsure?: true }`**<br>
Whether an answer from an email service is worth another try. Pure.

- `status`: The HTTP status it answered with.
- Returns `later` for a key it refused (somebody will put that right), too many at once, or a fault of its own; `unsure` when it gave up waiting and may have taken the email; neither when it said no to this email.

**`inTerms(text: string, terms?: Partial<Record<keyof Terms, string>> | Record<string, string>): string`**<br>
Our words in the program's own: "Checkout #12" at a school, "the equipment" where gear is called that. Never a placeholder's name; an administrator's own words are left as they wrote them.

**`wordsProblem(subject: string, body: string, known: readonly string[]): { subject?: string; body?: string }`**<br>
What is wrong with an administrator's own words. Pure.

- `known`: The placeholders this email has.
- Returns An error for each box that is wrong.

## `availability.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/availability.ts). Availability: the peak overlapping demand against capacity (pure, unit-tested). Bookable count for a model over a window = capacity − peak concurrent demand from overlapping bookings (a sweep over starts and ends, not a plain sum: two bookings that don't overlap each other don't add up). Gear that is out and overdue keeps holding stock until it comes back: nobody knows when that will be, so an overdue booking still out holds its units with no end, and nothing new can be booked onto them.

**`interface Demand`**<br>
Something that needs some of a model for a while: a booking's line, or gear that is out.

```ts
interface Demand {
	qty: number;
	start: Date;
	end: Date;
	/** The gear is out and not back yet. */
	out?: boolean;
	bookingId?: number;
	/** Minutes kept free after it comes back (Settings → Rules, Time between bookings). */
	gap?: number;
}
```

**`occupiedInterval(d: Demand, bufferMinutes: number, now: Date): { start: number; end: number }`**<br>
The time a demand really takes from the shelf. Gear that is out and overdue is taken until it comes back, whatever its return time said.

- `bufferMinutes`: Time kept free after a return, to check the gear in.
- Returns Milliseconds; `end` is Infinity while it is overdue.

**`peakConcurrentDemand(demands: Demand[], window: { start: Date; end: Date }, opts?: { bufferMinutes?: number; now?: Date; excludeBookingId?: number }): { peak: number; at: Date | null }`**<br>
Most held at any instant inside [window.start, window.end). Intervals are half-open.

- `demands`: What is held, how many and from when to when.
- `window`: The times asked about.
- `opts`: `bufferMinutes` keeps gear back after each return, `now` counts late gear as still out, `excludeBookingId` leaves one booking out: the one being changed.
- Returns The most held at once, and when that is first reached. `at` is null when nothing is held.
- Throws RangeError when the window ends before it starts.

**`available(capacity: number, demands: Demand[], window: { start: Date; end: Date }, opts?: { bufferMinutes?: number; now?: Date; excludeBookingId?: number }): number`**<br>
How many are left for a time, at the worst moment in it. Never below 0, even when gear was taken out of service under a booking.

- `capacity`: How many there are in service.
- `opts`: `excludeBookingId` leaves a booking out, so it can be changed without standing in its own way.

## `busy.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/busy.ts). use:enhance={busy}: while a form's post is in flight its buttons are disabled and the form is aria-busy, so a double click can't make two checkouts or import a file twice. The form data, with the button pressed, is already taken when this runs. A button with `data-busy` shows those words while it waits. Without JavaScript the server's post/redirect/get pattern does the same job.

**`busy({ formElement }: { action, formData, formElement, controller, submitter, cancel }): object`**<br>
For `use:enhance`: the form's buttons rest while its post is on the way, so a second press doesn't send it twice. A form with `data-keep` keeps what was typed; a button with `data-busy` says that text while it waits.

- `o`: The form being sent.
- Returns What `use:enhance` calls when the answer is there: it shows it, then wakes the buttons.

## `cell-sort.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/cell-sort.ts). What a table's cells are sorted by, worked out from what they say: a plugin sends words, and "$1,200.00", "3 of 10", "2 h 15 min" and "Fri, Jan 1, 6 PM" still sort as an amount, a count, a length of time and a day. A plugin that knows better says `sort` on the cell. Pure: the clock is handed in.

**`cellWords(c: Cell | undefined): string`**<br>
A cell's words, without the quieter line under them.

**`type ColumnKind`**<br>
What a column holds, when every cell that says something says it that way.

```ts
type ColumnKind = 'figures' | 'days' | 'times' | 'lengths' | 'words';
```

**`sortValues(cells: readonly (Cell | undefined)[], now?: Date): { kind: ColumnKind; values: SortValue[] }`**<br>
A column's cells as what they are sorted by.

- `cells`: The column, one cell for each row.
- Returns What it holds, and a value for each cell: nothing for one that says there is nothing.

## `chart.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/chart.ts). How the charts are drawn (Chart.svelte, and the bars in Blocks.svelte): pure geometry and color order, so a test can check it. Drawn as SVG on the server: no chart library, no inline styles, and it is there without JavaScript.

**`type Pt`**<br>
A point in the chart's own drawing space.

```ts
type Pt = readonly [x: number, y: number];
```

**`ticks(max: number, whole?: boolean): number[]`**<br>
Round numbers for the scale: 0 up to at least `max`, in at most five even steps. Counts (`whole`) never get a scale of 0.2 and 0.4: there is no fifth of a checkout.

**`scaleOf(min: number, max: number, whole?: boolean): number[]`**<br>
The scale for numbers that may go below zero: even steps, with zero one of them.

**`runs<T>(p: readonly (T | null)[]): T[][]`**<br>
The stretches of points that have a number: a share of nothing leaves a gap, never a drop to zero.

**`smooth(p: readonly Pt[], base?: number): string`**<br>
A smooth line through every point that never rises above or dips below its neighbors, so a curve can't show a number that isn't there (monotone cubic). With `base`, closed down to it: the soft fill under the line.

**`straight(p: readonly Pt[], base?: number): string`**<br>
The same points with straight lines between them: for a share, where a curve would show days there never were.

**`column(x: number, y: number, w: number, base: number, r?: number): string`**<br>
A column with a rounded end, square on the baseline. One below the baseline (a loss) hangs from it.

**`everyNth(count: number, width: number, labelWidth: number): number`**<br>
Which labels to write under the plot: every one when they fit, else every nth, always from the first.

**`SERIES = 5`**<br>
Categories take the chart colors in order, one each (--series-1…5 in tokens.css, ordered so neighbors stay apart for a color-blind reader); one that gathers the rest stays gray. The name and number always stand beside the color.

**`tones(labels: string[]): number[]`**<br>
Which of the series colors each label gets. "Other" and the like get 0, the gray, so the colors go to what has a name.

**`number(v: number): string`**<br>
A number as a chart writes it, with at most two decimals.

**`withUnit(v: number, unit?: string | [string, string]): string`**<br>
A number with its unit.

- `unit`: One word, or [one, many] when it changes with the number.

## `csv.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/csv.ts). Gear spreadsheet import, the pure half: read a CSV and work out what it would create. Nothing is written here.

**`detectDelimiter(text: string): ',' | ';' | '\t'`**<br>
The separator of the first line that has one, outside quotes: a tab (rows pasted from Excel or Sheets), a semicolon (CSV saved where the decimal mark is a comma) or a comma.

- `text`: The whole file, or what was pasted.
- Returns A comma when no line has any of them.

**`parseCsvFull(text: string, delimiter?: ',' | ';' | '\t'): { rows: string[][]; unclosed: number | null; numbers: number[] }`**<br>
Rows of cells. `unclosed` is the line a quote opened on and never closed (the rest of the file ran into it). `numbers[i]` is the spreadsheet row number of `rows[i]`: empty rows are left out of `rows` but still counted, so a blank row in the middle doesn't shift the numbers a problem is reported on.

- `text`: The whole file, or what was pasted.
- `delimiter`: Left out, it is worked out from the first line that has one.
- Returns The rows, the line of an open quote (null when every one was closed), and the row numbers.

**`parseCsv(text: string): string[][]`**<br>
The cells of a CSV text. For the lines they stood on, and a quote that never closes, use `parseCsvFull`.

**`COLUMNS = ['name', 'category', 'serial', 'quantity', 'kit'] as const`**<br>
The headings of the simple gear list, in the order the sample has them.

**`interface GearRow`**<br>
One line of the simple gear list, read and checked.

```ts
interface GearRow {
	line: number; // spreadsheet row number, header is 1
	name: string;
	category: string;
	serial: string;
	quantity: number;
	kit: string;
}
```

**`interface RowProblem`**<br>
Why a line was left out, with its number so it can be found in the spreadsheet.

```ts
interface RowProblem {
	line: number;
	message: string;
}
```

**`MAX_ROWS = 2000`**<br>
The most lines one gear list may have. Bigger lists go through Spreadsheets (sheets.ts).

**`MAX_QTY = 200`**<br>
The most items one line may make: a typing slip shouldn't make thousands of labels.

**`readGearCsv(text: string): { rows: GearRow[]; problems: RowProblem[]; columns?: { read: string[]; ignored: string[] } }`**<br>
Reads a simple gear list. A line that can't be read is left out and said; the others still count.

- `text`: The whole file, or what was pasted.
- Returns The good rows, a problem for each line left out, and which headings were read or not known.

**`kitModelName(kit: string): string`**<br>
"Camera kit 2" and "Camera kit B" are kits of the kit model "Camera kit".

**`interface ImportPlan`**<br>
What an import would make, for the page that asks before it does.

```ts
interface ImportPlan {
	categories: string[]; // new ones
	models: Array<{ name: string; category: string; items: number; isNew: boolean }>;
	kits: Array<{ name: string; kitModel: string; items: number; isNew: boolean }>;
	items: number;
}
```

**`planImport(rows: GearRow[], existing: { categories: string[]; models: string[]; kits: string[] }): ImportPlan`**<br>
Counts what these rows would add, without writing. Names are compared without case, as the write does.

- `rows`: The good rows of `readGearCsv`.
- `existing`: The names there are already, so the page can say which are new.
- Returns The categories, models and kits that are new, and how many items.

## `custody-rules.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/custody-rules.ts). Custody rules as pure decisions: each function takes the facts a custody step read (inside its BEGIN IMMEDIATE transaction) and says whether the step may go ahead, and what the booking's status becomes. No database, no clock: server/custody.ts reads the facts, asks here, and writes. verify/custody.mjs model-checks these same functions exhaustively, and verify/db-invariants.test.ts runs the real database steps at random.

**`freeUnits(capacity: number, demands: Demand[], window: { start: Date; end: Date }, opts: { now: Date; excludeBookingId?: number; /** Minutes kept free after a booking, this one too. */ gap?: number }): number`**<br>
Units free for a window: in-service capacity less the peak of overlapping live demand.

**`decideBookLine(free: number, qty: number): Decision`**<br>
One line of a new booking. `free` is what is free for its dates (after any plugin limit).

**`mergeLines<T extends { key: string; qty: number }>(lines: T[]): T[]`**<br>
Lines of a new booking with the same model or kit model are one line (the database holds one per target).

**`decideSetLine(f: { status: BookingStatus; lineQty: number; outNow: number; qty: number; free: () => number; returnAt?: Date; now?: Date }): Decision`**<br>
Change how many of a target a booking holds. `free` is only read when the number goes up.

**`decideCancel(status: BookingStatus, went?: boolean): Decision`**<br>
Only a booking nothing has gone out on can be cancelled; one whose gear went out and came back is closed instead.

**`decideScanOutBooking(f: { status: BookingStatus; pickupAt: Date; returnAt: Date; now: Date }): Decision`**<br>
The booking checks every scan out makes before it looks at the label.

**`interface UnitFacts`**<br>
What has to be known of one piece inside a kit before the kit can go out.

```ts
interface UnitFacts {
	/** Loose item: false. A kit's own label: true. */
	inService: boolean;
	/** The booking this unit (or a piece of it) is open on now, if any. */
	openOn: number | null;
}
```

**`type ScanOutRefusal`**<br>
Hand over one unit (a loose item, or a kit with every piece in it) on a booking. `line` is the booking's line for its model or kit model; `outOnLine` the units already out on that line. The caller supplies its own words for each refusal kind.

```ts
type ScanOutRefusal =
  | 'in_kit'
  | 'not_in_service'
  | 'already_here'
  | 'elsewhere'
  | 'not_on_booking'
  | 'line_full'
  | 'empty_kit'
  | 'piece_not_in_service'
  | 'piece_elsewhere';
```

**`decideScanOutUnit(f: { bookingId: number; kind: 'item' | 'kit'; inKit?: boolean; inService: boolean; openOn: number | null; pieces?: UnitFacts[]; line: { qty: number } | null; outOnLine: number; }): { ok: true } | { ok: false; why: ScanOutRefusal; index?: number }`**<br>
May this label go out on this booking? Facts in, answer out, so the rule can be tested without a database; custody.ts reads the facts inside the same transaction that writes.

- `f`: `openOn` is the booking the unit is out on now, `inKit` says a loose label belongs to a kit, `pieces` are a kit's own.
- Returns Yes, or the reason as a key the caller has words for. `index` is the piece of the kit that stands in the way.

**`statusAfterOut(s: BookingStatus): BookingStatus`**<br>
A booking's status after something went out on it.

**`statusAfterBack(s: BookingStatus, stillOpen: number, toGo?: number): BookingStatus`**<br>
A booking's status after something came back. With nothing open on it: reserved again while booked pieces are still to go out (`toGo`, counted only until its return time), else returned. So "out" always means something is out.

**`type ScanInRefusal`**<br>
Scan an item's own label in. `openOn` is the booking it is open on; `onlyBooking` limits it to one booking.

```ts
type ScanInRefusal = 'kit_label' | 'not_out' | 'other_booking';
```

**`decideScanIn(f: { kind: 'item' | 'kit'; openOn: number | null; onlyBooking?: number }): { ok: true } | { ok: false; why: ScanInRefusal }`**<br>
May this label come back? A kit comes back piece by piece, so its own label is refused.

- `f`: `onlyBooking` is the booking whose page the scan was made on.

**`cleanReason(reason: string): string`**<br>
Staff record an open assignment back without a scan: only with a reason of 3 characters or more.

**`decideHandBack(f: { reason: string; open: boolean }): Decision`**<br>
May this be marked back by hand? Only with a reason, because nobody saw the label.

**`backAt(now: Date, outAt: Date): Date`**<br>
When something comes back: never before it went out.

**`decideOutOfService(f: { out: boolean; retiring: boolean; free: number; countsNow: boolean; noun?: string }): Decision`**<br>
Take a unit out of service (an item to maintenance or retired, a kit the same, an item into a kit): refused while it is out, and refused when live bookings would then hold more than is left in service. `free` is what is free over every live booking of its model from now on, before the change.

**`decideRemove(f: { out: boolean; free: number; lost: number }): Decision`**<br>
Delete units for good (delete an item, undo an import) or take the last item out of a kit: refused while any of them is out, and refused when live bookings would then hold more than is left in service. `free` is what is free over every live booking of the target from now on, before the change; `lost` how many in-service units of that target go.

## `device-name.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/device-name.ts). What to call a browser in a list of devices, from the line it sends about itself.

**`deviceName(agent: string | null | undefined): string`**<br>
"Chrome on Windows", "Safari on an iPhone"; empty when the line says nothing known. No version, and nothing else of the line.

## `earlier.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/earlier.ts). A return that happened before it was recorded: the app was down, gear was left in the drop box, the line was too long to scan. It is recorded at the time it really came back, so nobody is late, charged or given a strike for the counter's bad day. Pure: the rule, the reasons and the words. The time it was typed in is kept too.

**`EARLIER_HOURS = 48`**<br>
How far back a return may be dated.

**`EARLIER_REASONS: { key, label }[]`**<br>
Reasons are picked, not typed: quick at the counter, and countable later.

**`type EarlierKey`**<br>
The key of a reason, as the page's address and the audit log hold it.

```ts
type EarlierKey = (typeof EARLIER_REASONS)[number]['key'];
```

**`interface Earlier`**<br>
A return at an earlier time: when it really came back, and why it wasn't scanned then.

```ts
interface Earlier { at: Date; why: EarlierKey }
```

**`earlierWords(why: EarlierKey): 'The app was down' | 'Dropped off, not scanned then' | 'The counter was busy' | 'Missed when it came back'`**<br>
The reason in words.

**`readEarlier(at: Date | null, why: string, now: Date): { ok: true; earlier: Earlier } | { ok: false; message: string }`**<br>
The time and reason as typed, or what is wrong with them. The time out is checked per piece (`earlierThanOut`).

**`earlierThanOut(e: Earlier, outAt: Date): string | null`**<br>
Refused when the piece went out after the time given: it can't have come back before it left.

**`KIT_REASONS: { key, label }[]`**<br>
Why a whole kit was checked in without scanning what is in it.

**`kitReason(key: string): null | { readonly key: 'looked'; readonly label: 'I opened it and everything is there'; } | { readonly key: 'labels'; readonly label: 'Labels are missing or won’t scan'; } | { readonly key: 'scanner'; readonly label: 'The scanner isn’t working'; } | { readonly key: 'sealed'; readonly label: 'It came back sealed, never opened'; }`**<br>
The way somebody knows a kit is whole, or null for a key that isn't one.

## `email-address.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/email-address.ts). One rule for what counts as an email address, for every form, import and send. It is a list of what may be in one, not of what may not: mail programs read commas, semicolons, brackets, quotes and parentheses as the punctuation of a list or a comment, so "1,ada@example.org" would be delivered to ada@example.org while the record says otherwise.

**`isEmailAddress(v: unknown): v is string`**<br>
Can mail be sent to this? One address, not a list and without a name, because it goes into a header as it is.

## `enhance.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/enhance.ts). use:enhance, for every form of the app: sent without the page being loaded again, and the page stays where it is. SvelteKit 3's own goes on to the address the form posted to, as a browser would, so a save on a list somebody filtered would lose the filter and jump to the top. Without JavaScript the address keeps what matters (actHere).

**`enhance(form: HTMLFormElement, submit?: SubmitFunction): { destroy(): void }`**

- `form`: The form.
- `submit`: As SvelteKit's own: called as the form is sent; what it returns is called with the answer.
- Returns What Svelte calls when the form goes away.

## `events.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/events.ts). What can happen here, as other programs and a plugin's own automations name it. Each stands for one or more lines of the audit log, which is written with the change itself, so nothing is said to have happened that was undone. The names are promises: they are only added to ([opencinecheck.com/docs/developers/extending](/docs/developers/extending)). Plugins declare theirs (`events`). Pure.

**`interface CoreEvent`**<br>
One thing that can happen: its name for programs, its words for people, and the audit actions that are it.

```ts
interface CoreEvent {
	type: string; actions: string[]; label: string;
	/** The kind of record its audit line is about (`booking`, `item`, `kit`, `model`, `borrower`, `invoice`), when it is always the same. */
	about?: string;
	/** The wider event these actions belong to as well. Webhooks sends the wider one only, so nobody is told twice. */
	part?: string;
}
```

**`EVENTS: CoreEvent[]`**<br>
What can happen in the core, for webhooks, workflows and any plugin that listens (`ctx.core.events`). Names stay as they are.

## `figure-names.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/figure-names.ts). What a figure's dimensions are called and what one leads to, read from a table ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)). For the program's own figures and for a plugin's: everything goes through the context it is given.

**`span(ctx: FigureContext): readonly [string, string]`**<br>
The days a figure is asked for, as a table keeps times: from this one, up to (not with) that one.

**`inParts<T>(ids: string[], ask: (part: number[], marks: string) => Promise<T[]>): Promise<T[]>`**<br>
Asks about many ids, a thousand at a time: a database takes only so many at once.

**`namesFrom(sql: string, href?: (id: string) => string): Dimension['names']`**<br>
Names and pages from one table, for a dimension of records with an `id`.

- `sql`: Reads `id` and `label` for ids that go in place of `(?)`.
- `href`: The page of one, if it has one.
- Returns What a dimension is given to look its names up.

**`leadFrom(sql: string): NonNullable<Dimension['lead']>`**<br>
What a record leads to, from one table: an item's model, an invoice's company.

- `sql`: Reads `id` and `v` for ids that go in place of `(?)`.
- Returns What a dimension is given to follow it to another.

## `figures.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/figures.ts). The reports' arithmetic ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)): days gathered into weeks, months and quarters, totals, shares, the days before to hold them against, and how a figure is written. Pure, so the page, the API, a file and an alert say the same number. Tested in tests/unit/figures.test.ts.

**`EVERY: { day, week, month, quarter, year }`**<br>
What a chart and its table count in.

**`type Every`**<br>
One of them.

```ts
type Every = keyof typeof EVERY;
```

**`WAS: { before, year, none }`**<br>
What the days are held against.

**`type Was`**<br>
One of them.

```ts
type Was = keyof typeof WAS;
```

**`SPANS: { 1, 7, 30, 90, 365, this_month, last_month, this_quarter, last_quarter, this_year, last_year }`**<br>
The stretches with a name, for the page's list; days typed by hand stand beside them.

**`type Span`**<br>
One of them.

```ts
type Span = keyof typeof SPANS;
```

**`addDays(day: string, n: number): string`**<br>
A day so many days later (or, below zero, earlier).

**`dayCount(from: string, to: string): number`**<br>
How many days from one to another, both counted.

**`addMonths(day: string, n: number): string`**<br>
The same day so many months away; the 31st of a shorter month is its last day.

**`startOf(day: string, every: Every): string`**<br>
The first day of the stretch a day is in. Weeks begin on Monday.

- `day`: The day, `2026-12-26`.
- `every`: Which stretch.

**`spanDays(span: Span, today: string): { from: string; to: string }`**<br>
The first and last day of a stretch with a name.

- `span`: Its key.
- `today`: The day it is.
- Returns Both days. One that isn’t over ends today.

**`usualEvery(from: string, to: string): Every`**<br>
Days up to a month, weeks up to half a year, months up to three years, then quarters.

**`interface Bucket`**<br>
One stretch of a chart: its first and last day counted (cut where the dates begin and end), and its names.

```ts
interface Bucket { from: string; to: string; label: string; say: string }
```

**`buckets(from: string, to: string, every: Every): Bucket[]`**<br>
The stretches from one day to another.

- `from`: The first day.
- `to`: The last day.
- `every`: What each one is.
- Returns Them in order, 400 at most: a longer question is counted in bigger ones by the caller.

**`type DayRow`**<br>
A row with its day in the program's own time.

```ts
type DayRow = FigureRow & { day: string | null };
```

**`dayIn(zone: string): (at: string) => string`**<br>
Writes times as days in one time zone, quickly: a figure can have tens of thousands of rows.

**`type Kind`**<br>
What the arithmetic needs to know of a figure: what it is in, and whether it is a share or an average.

```ts
type Kind = Pick<Figure, 'unit' | 'average'>;
```

**`total(rows: Array<Pick<FigureRow, 'value' | 'of'>>, f: Kind): number | null`**<br>
What rows come to: a sum, or, when they say what they are a part of, that share or average.

- `rows`: The figure's rows.
- `f`: The figure; a percent is of a hundred.
- Returns The number, or null for a share of nothing: “0% late” would be untrue when nothing came back.

**`series(rows: DayRow[], over: Bucket[], f: Kind): Array<number | null>`**<br>
The figure for each stretch, in order.

**`interface Part`**<br>
What one name in a list has. `key` is null for what has none (“No category”).

```ts
interface Part {
  key: string | null;
  value: number | null;
  share: number | null;
  was: number | null;
}
```

**`split(rows: DayRow[], before: DayRow[] | null, by: string, f: Kind): Part[]`**<br>
A figure by who or what it belongs to, the most first.

- `rows`: These days’ rows, each with its `in`.
- `before`: The rows of the days it is held against, or null.
- `by`: Which of `in` to go by.
- `f`: The figure.
- Returns Everything there is. `share` is the part of the whole, for a sum only.

**`changed(now: number | null, was: number | null): number | null`**<br>
How much a figure changed, as a share of what it was.

- Returns 0.12 for twelve percent more; null when there was nothing to hold it against.

**`isGood(f: Pick<Figure, 'good'>, by: number | null): boolean | null`**<br>
Whether a change is good news: up for income, down for late returns. Null when it is neither.

**`written(v: number | null, f: Kind, currency: string, short?: boolean): string`**<br>
A figure as it is written everywhere.

- `v`: The number; null is “None”.
- `f`: The figure: what it is in. Money is in cents.
- `currency`: For money.
- `short`: Leave the cents off a whole amount and shorten a large one, for a chart’s side.
- Returns The words: “$1,240.50”, “12 days”.

**`changeWords(by: number): string`**<br>
A change as it is written: “12%”, “more than ten times”.

## `find-booking.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/find-booking.ts). Finding a booking by a few words, the same on the bookings page and in the API: every word has to be somewhere on it.

**`FIND_MAX = 100`**<br>
Longest search anybody types; the rest is left out.

**`findBooking(q: string, people?: boolean): { sql: string; params: string[] } | null`**<br>
The SQL for a search over bookings (`b`) joined to their borrowers (`br`), with `?` where each value goes. Each word is looked for in the person's name, email and group, and in the gear booked; a number also finds the booking with that number, and a label's code the bookings that piece went out on.

- `q`: What was typed.
- `people`: False leaves the person out of it, for whoever may not read who borrows.
- Returns Null when nothing was typed: everything matches.

## `find-setting.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/find-setting.ts). "Find a setting" on Settings: the core's own pages with what is on them, and how typed words are matched. Pure. The plugins' settings and pages are added by the server (find-setting.ts in $lib/server), which knows what is installed.

**`interface Findable`**<br>
One thing a search can find: where it is, what it is called there, and other words people type for it.

```ts
interface Findable {
	/** Its name as it stands on its page. */
	label: string;
	/** The page it is on, in words: "Email", "Holds and strikes". */
	where: string;
	/** Its address, with the part of the page after a `#` when that part has one. */
	href: string;
	/** What else somebody might call it. Never shown. */
	words?: string;
	/** The permission its page needs. */
	perm: string;
}
```

**`CORE_SETTINGS: readonly Findable[]`**<br>
What is on the program's own settings pages, each with its place there. Tests check that each page and place is there.

**`findSettings<T extends Pick<Findable, 'label' | 'where' | 'words'>>(rows: readonly T[], typed: string): T[]`**<br>
What a search finds: every typed word starts a word of the thing's name, its page or its other words. Names first.

- `rows`: What there is to find.
- `typed`: What was typed. Only small words, or none: everything typed counts.
- Returns The matches, best first, in the list's own order when they are as good.

## `fit-picture.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/fit-picture.ts). Making a picture fit before it is sent, in the browser (the server has no way to shrink one): a phone photo or a copied product shot is often over the 3 MB a picture of gear may be. One that already fits goes as it is.

**`FITS = 3 * 1024 * 1024`**<br>
The most the server takes, and how large a picture that is made again gets.

**`within(w: number, h: number, side?: number): { w: number; h: number }`**<br>
The size a picture is drawn at so neither side is over `side`, its shape kept.

**`goesAsIs(type: string, size: number, w: number, h: number, max?: number, types?: string[]): boolean`**<br>
Whether it can go as it is: a kind the server takes, small enough.

**`interface Fitted`**<br>
A picture made small enough to send, and its size.

```ts
interface Fitted { file: File; w: number; h: number }
```

**`unread(given: Blob): Promise<{ heic: boolean; words: string }>`**<br>
What to say when a picture can't be read here.

- `given`: The file.
- Returns Whether it is an iPhone's HEIC, and the words for it.

**`fitPicture(given: Blob, how?: { max?: number; types?: string[] }): Promise<Fitted | null>`**<br>
The picture, ready to send; null when this browser can't read it as one.

- `given`: The file chosen, or a picture pasted.
- `how`: The most bytes it may be, and the kinds the server takes there.
- Returns The file to send, which is the same one when it fits already, with its width and height.

**`copiedFrom(html: string): string`**<br>
Where a copied picture says it is from, out of the HTML that came with it: a web address, but not a search engine's own small copy, or ''.

## `focus.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/focus.ts). Moving the keyboard to what just appeared.

**`focusOnMount(node: HTMLElement): void`**<br>
Svelte action: move focus to this element when it mounts (error summaries, success notices).

## `follow-pointer.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/follow-pointer.ts). Dragging in a list or a grid (Home's boxes and its shortcuts) is the same three events on the handle: they are bound and let go of here, so a page only says what a move and the letting go mean.

**`followPointer(e: PointerEvent, move: (m: PointerEvent) => void, end: (letGo: boolean) => void): void`**<br>
Follows the pointer that went down on a handle until it is let go, wherever it moves meanwhile.

- `e`: The press on the handle.
- `move`: Called for every move.
- `end`: Called once: true when it was let go, false when the browser took it back (a call came in, the page scrolled).

## `form-answer.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/form-answer.ts). A page with several forms gets one answer back: the form it is for reads it, the others don't.

**`interface FormAnswer`**<br>
What a form's action answered: whose it is, what is wrong by box, and what was typed.

```ts
interface FormAnswer {
  _form?: string;
  ok?: boolean;
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
}
```

**`formAnswer(answer: () => FormAnswer | null): { errs, val }`**<br>
Reads the answer for one form of a page.

- `answer`: The page's answer now, asked for each time so it stays true.
- Returns `errs(form)`: its mistakes by box, or null; `val(form, box, otherwise)`: what was typed, or what the box starts with.

## `format.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/format.ts). Dates and times as people read them, always in the program's time zone (Settings → Time zone), on the server and in the browser alike, so a page reads the same before and after JavaScript starts and wherever the browser is. The server's TZ is only the fallback until a zone is chosen.

**`validZone(tz: string | null | undefined): string | null`**<br>
The time zone under the name the platform knows, or null when there is no such zone. Settings only keep one that passes here.

**`setZone(tz: string | null | undefined): void`**<br>
Set the program's zone: once per request on the server (hooks), once on load in the browser (root layout).

**`currentZone(): string`**<br>
The program's time zone, as set at the start of the request.

**`calendarDays(a: Date, b: Date, tz?: string): number`**<br>
Calendar days from one instant to another in the program's zone: Monday 9 AM to Wednesday 3 PM is 2.

**`fromWall(y: number, mo: number, d: number, h: number, mi: number, tz?: string): Date`**<br>
The instant a wall-clock time names in the program's zone.

**`whenText(iso: string | Date): string`**<br>
"Sat, Dec 5, 3 PM": the minutes only when they aren't :00, so a date fits on one line on a phone.

**`whenYearText(iso: string | Date): string`**<br>
"Sat, Dec 5, 2026, 3 PM": with its year, for a paper that is signed and read again years later.

**`dayYearText(iso: string | Date): string`**<br>
"Tue, Dec 1, 2026", with its year.

**`timeText(iso: string | Date): string`**<br>
"3 PM", "3:30 PM", in the program's time zone.

**`dayText(iso: string | Date): string`**<br>
A day in a few words, "Tue, Dec 1", in the program's time zone.

**`dueBack(iso: string | Date): string`**<br>
"due back Tue, Dec 1, 3 PM", or "no end date", for the middle of a sentence.

**`spanText(from: string | Date, to: string | Date): string`**<br>
"Tue, Dec 1, 3 PM to Wed, Dec 2, 3 PM", or "Tue, Dec 1, 3 PM on, with no end date".

**`parseLocal(v: string | null | undefined): Date | null`**<br>
'YYYY-MM-DDTHH:mm' from a datetime-local input, read in the program's zone. Null when it isn't one.

**`toLocalInput(d: Date): string`**<br>
The value a datetime-local input wants, in the program's zone.

**`startOfDay(d: Date): Date`**<br>
Midnight at the start of that day in the program's zone.

**`dayAt(d: Date, addDays: number, h: number, mi?: number): Date`**<br>
That day plus n days, at h:mm in the program's zone.

**`zoneList(): string[]`**<br>
Every zone the runtime knows, for the time zone select.

**`STATUS_WORDS: Record<string, string>`**<br>
A booking's or an item's state as people read it.

**`STATUS_TONES: Record<string, 'neutral' | 'quiet' | 'ok' | 'warn' | 'danger' | 'blue' | 'teal' | 'gold'>`**<br>
The color of a state, by the names StatusBadge knows: one list, so Out is the same color wherever it stands. `quiet` is plain muted words, for gear that is as it should be: only an exception gets a color.

**`plural(n: number, one: string, many?: string): string`**<br>
A number with its word: "1 item", "3 items".

- `many`: The word for more than one, when it isn't `one` with an s.

## `gear-order.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/gear-order.ts). The order gear is listed in on every list, invoice and agreement: by group, then A to Z. One place, so the pull list, the invoice and the pages never disagree. Pure: the groups themselves come from src/lib/server/gear-groups.ts.

**`interface GearGroup`**<br>
A group a piece of gear belongs to (a category, a location, a department): its name and its place in the order. An empty name means no grouping.

```ts
interface GearGroup { name: string; sort: number }
```

**`OTHER = 'Other'`**<br>
A group somebody called Other: listed after the ones with a name.

**`LAST = 1_000_000`**<br>
The place of `OTHER`, and of gear with nothing in the chosen field: after every group there can be.

**`byName(a: string, b: string): number`**<br>
A to Z, without case, numbers read as numbers ("Lens 9" before "Lens 10").

**`interface InGroup`**<br>
Rows that stand together under one heading.

```ts
interface InGroup<T> { group: string; rows: T[] }
```

**`inGroups<T extends { name: string; group?: GearGroup | null }>(rows: readonly T[]): Array<InGroup<T>>`**<br>
Rows by group, each group A to Z inside.

- `rows`: The rows, each with its name and group. A row with no group is under an empty heading.
- Returns The groups in order. Rows of one name keep the order they came in.

## `guides.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/guides.ts). The guides of src/lib/guides, read inside the app under Education: which there are, and which plugin brings one in.

**`interface Guide`**<br>
A guide: its file in src/lib/guides, its name in the menu, and what somebody finds there.

```ts
interface Guide { id: string; label: string; icon: string; about: string }
```

**`GUIDES: readonly Guide[]`**<br>
Every guide, in reading order. A test checks that each file is there and none is left out.

## `hints.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/hints.ts). How a field's hint shows (DESIGN.md, Hints): "Optional." moves into the label as "(optional)"; a hint of a few words stays on screen under the box; a longer one goes behind an ⓘ button beside it, so forms read as labels and boxes. Plain data, no server code; Field, Blocks forms and plugin settings all use it.

**`SHORT_HINT = 28`**<br>
Hints this long or shorter stay on screen ("At least 10 characters.").

**`interface HintPlan`**<br>
How a field's hint is shown: on screen, or behind the ⓘ.

```ts
interface HintPlan {
	/** The hint said the field is optional. */
	optional: boolean;
	/** What is left to say, or '' for nothing. */
	text: string;
	/** Show `text` behind the ⓘ button rather than on screen. */
	tip: boolean;
}
```

**`planHint(hint: string | undefined | null, keep?: boolean): HintPlan`**<br>
`keep`: a rule a person needs while typing stays on screen whatever its length.

## `home.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/home.ts). The program's public front ([opencinecheck.com/docs/settings/home-page](/docs/settings/home-page)): the home page at /, the menu on top of it and of every page a plugin gives a short address (/gear, /cart, /account), and what plugins add to them. Pure: what a plugin answers is cleaned here, so a wrong answer costs its own part and never the page.

**`frontHref(v: unknown): string | null`**<br>
A link the front may carry: a public page of this site, never a staff page and never another site.

**`TAKEN: string[]`**<br>
Addresses the app itself answers: no plugin can take one.

**`shortProblem(address: string): string | null`**<br>
Why a plugin can't have this short address, or null when it can.

**`interface ShortAddress`**<br>
A short address, like /gear, and the plugin's page behind it.

```ts
interface ShortAddress { plugin: string; address: string; page: string }
```

**`shortAddresses(plugins: Array<{ id: string; addresses?: Record<string, string> }>): ShortAddress[]`**<br>
The short addresses of these plugins, in order: the first plugin to name one has it.

**`pageAt(path: string, all: ShortAddress[]): { plugin: string; key: string; rest: string } | null`**<br>
The plugin page a short address opens ('/gear/m12-camera' → shop, rest m12-camera), the longest one that fits.

**`shortFor(plugin: string, key: string, rest: string, all: ShortAddress[]): string | null`**<br>
The short address of a plugin's public page, or null when it has none.

**`cleanMenu(raw: unknown): SiteLink[]`**<br>
A plugin's links for the public menu, cut to what fits: at most 8, only addresses on this site, and nothing a visitor couldn't follow.

- `raw`: What the plugin gave, so anything.

**`cleanPart(raw: unknown): HomePart | null`**<br>
One plugin's part of the home page, or null when nothing of it can be shown.

- `raw`: What the plugin answered. Anything may be in it.
- Returns What it gave that can be shown, each text cut to length.

**`rowsOf(n: number, more: boolean): { across: number; closed: boolean }`**<br>
How many across, so a section's last row is full: its own cards, or with one more that leads to all of them.

**`interface Step`**<br>
One of the numbered steps on the home page.

```ts
interface Step { title: string; text: string }
```

**`cleanSteps(raw: unknown): Step[]`**<br>
At most three steps, each with a title. The same limits for a plugin's as for an administrator's own.

**`interface JoinedParts`**<br>
What the plugins add to the home page, put together: the first intro and dates offered, and every place, section and step.

```ts
interface JoinedParts {
	intro: HomePart['intro'] | null; places: NonNullable<HomePart['places']>; dates: HomePart['dates'] | null; sections: HomeSection[];
	steps: Step[] | null; hours: HomePart['hours'] | null
}
```

**`joinParts(parts: HomePart[]): JoinedParts`**<br>
Several plugins' parts as one: the first date picker, steps and hours; every section in order.

**`interface HomeWords`**<br>
The headline of the home page and the words under it.

```ts
interface HomeWords { headline: string; words: string }
```

**`defaultWords(t: Terms, program: string, online: boolean): HomeWords`**<br>
The headline and words until somebody writes their own.

- `online`: Can gear be reserved on the site? It changes what a visitor is told to do.

**`defaultSteps(t: Terms): Step[]`**<br>
How borrowing works, in three steps and in the program's own words.

**`telOf(v: string): string | null`**<br>
A phone number as a tel: link has it, or null.

**`heroPicture<P extends { src: string; w: number; h: number }>(pictures: P[], below?: string[]): P | null`**<br>
The one picture big enough to stand for a program with no photo of its own: wide enough to fill half a screen and lying on its side. Else the largest there is no use blowing up, so none. `below`: the pictures right under it on the page, passed over when there is another.

**`FIND_US = 'find-us'`**<br>
Where the home page says how to reach the program.

**`interface Ask`**<br>
What a visitor can press to ask, where nothing can be booked online: with an email, the part of the home page that says it (a mail link alone does nothing on a computer with no mail program), else a call.

```ts
interface Ask { label: string; href: string }
```

**`askOf(h: { email: string; phone: string }, t: Terms): Ask | null`**<br>
The button for a program that can't be booked online: to the email address if there is one, or else the phone. Null with neither, so there is no button that does nothing.

**`mailOf(v: string, subject?: string): string | null`**<br>
A `mailto:` link, or null for something that isn't an address: it is typed by a person and ends up in an `href`.

## `images.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/images.ts). Pictures people upload, checked by their bytes: JPEG, PNG or WebP, and how big they are. Shared by the shop's product photos (storefront) and damage photos on an incident (incidents).

**`sniffImage(b: Uint8Array): { type: 'image/jpeg' | 'image/png' | 'image/webp'; ext: string; w: number; h: number } | null`**<br>
A picture's type and size from its first bytes (never what the browser says): JPEG, PNG or WebP.

- `b`: The file. Only its first bytes are read.
- Returns Its type, the ending its name should have and its size in pixels; null for anything else.

**`HEIC_WORDS: string`**<br>
What to do with an iPhone's own kind of photo. An iPhone turns it into a JPEG by itself when it is chosen there.

**`isHeic(b: Uint8Array): boolean`**<br>
Whether a file is a HEIC or HEIF photo, by its first bytes.

- `b`: The file. Only its first bytes are read.

**`wrongKind(b: Uint8Array, otherwise: string): string`**<br>
Why a file that isn't one of the kinds asked for can't be kept.

- `b`: The file.
- `otherwise`: What to say when nothing more is known about it.
- Returns A sentence.

**`plainPicture(b: Uint8Array): Uint8Array`**<br>
The picture without what a camera hides in it: where and when it was taken, the phone, its owner's name, a small earlier version, a film clip after the end. Only the parts that draw it are kept (an allowlist), and which way up it is. For every picture anyone can open; a damaged one is kept as far as it can be read.

- `b`: A JPEG, PNG or WebP file.
- Returns A new file, or the same one when it is none of these.

**`bodyLimitBytes(text?: string | undefined): number | null`**<br>
The largest form post the server takes, in bytes: BODY_SIZE_LIMIT read the way the Node adapter reads it ("512K", "25M", "1G", plain bytes; unset is the adapter's 512K). null when there is no limit ("Infinity"). Several photos in one post must fit under it together, so a form's hint says it.

**`bytesWords(n: number): string`**<br>
Bytes in words: "10 MB", "512 KB".

## `in-turn.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/in-turn.ts). One thing at a time, in the order asked: a page's charts, so several never read the database at once.

**`line(): <T>(job: () => Promise<T>, signal?: AbortSignal) => Promise<T>`**<br>
A line to stand in: each job starts when the one before it has ended, however that ended. A job whose signal is aborted before its turn is never started.

**`inTurn = line()`**<br>
The one line every chart in this browser tab stands in.

## `item-code.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/item-code.ts). Six-character item and kit codes like K7QM4X: five random characters and a check character, from an alphabet without the letters people misread (0/O, 1/I/L, U/V). Random, never counting up. The check character catches any one mistyped character and any two swapped neighbors. Pure: shared by the server, the label printer and the tests.

**`ALPHABET = '23456789ABCDEFGHJKMNPQRSTWXYZ'`**<br>
The letters and digits in a label's code. Without 0, 1, I, L, O, U and V, which are misread or misheard.

**`CODE_LENGTH = 6`**<br>
How long a label's code is: short enough to type when it won't scan.

**`checkChar(body: string): string`**<br>
The check character for the first five: a weighted sum mod 29 (weights 1–5, all different and below 29).

**`makeItemCode(random: ArrayLike<number>): string`**<br>
A new code from five random numbers (pass crypto-random bytes; anything is reduced into the alphabet).

**`looksLikeItemCode(raw: string): boolean`**<br>
Six characters from the alphabet, any case: looks like one of our codes (it may still be mistyped).

**`isItemCode(raw: string): boolean`**<br>
A well-formed code whose check character is right.

**`shownCode(raw: string): string`**<br>
A scan as a message shows it: a tapped tag by its number, anything else as it is read.

**`normalizeScan(raw: string): string`**<br>
What a scanner or a person typed, made comparable: trimmed, upper case, and the code out of a link if it is one.

- `raw`: What came out of the box.
- Returns The code to look up. It may still be no code of ours.

## `item-where.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/item-where.ts). Where an item is and who has it, in words: the first thing a person asks of any item. The Items list, the item's page and their status pills all read it from here, so they can't disagree. Pure: the clock is handed in, and days are the program's (format.ts), so the server and the browser say the same.

**`interface Whereabouts`**<br>
What is known about where an item is, for the words that say it.

```ts
interface Whereabouts {
	/** The item's stored status: in_service, maintenance, retired or lost. */
	status: string;
	/** Who has it, and when it is due: only while it is out. */
	out_to?: string | null;
	return_at?: string | null;
	/** When it was left at the counter without a scan, if it was. */
	dropped_at?: string | null;
}
```

**`shownStatus(i: Whereabouts, now: Date): string`**<br>
The status a pill shows. Gear that is out says Out (or Overdue), never "In service", whatever is stored.

**`isLate(i: Whereabouts, now: Date): boolean`**<br>
Out past its return time, and not dropped off.

**`dueShort(returnAt: string, now: Date): string`**<br>
When it comes back, short enough for a list: "due 3 PM", "due tomorrow", "due Wed", "due Jan 4", "3 days late".

**`dueLong(returnAt: string, now: Date): string`**<br>
The same in full, for the item's own page: "Due back Wed, Dec 23, 3 PM, in 2 days"; "Was due Mon, Dec 21, 9 AM, 2 days late".

## `job-result.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/job-result.ts). What a booking earns: money in, what it cost and what is left, from what each plugin knows. This only adds. Which sum is the strongest (an invoice in place of a quote, a bill in place of an order) is for the plugin that knows it to say, once.

**`percentOf(part: number, whole: number): number | null`**<br>
A share in percent with one decimal, or null when there is nothing to share. A loss is rounded like a gain: a half away from zero.

**`addUp(bookingId: number, status: string, income: ResultRow[], costs: ResultRow[]): BookingResult`**<br>
Adds a booking up.

- `status`: The booking's status: `returned` and `cancelled` are over.

**`addUpAll(results: BookingResult[]): Pick<BookingResult, 'incomeCents' | 'costCents' | 'marginCents' | 'marginPct'> & { unknown: number; unfinished: number }`**<br>
The same for several bookings together: a project, a month. A booking whose income isn't known makes the sum's margin unknown too.

## `js-on.svelte.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/js-on.svelte.ts). Whether this page has its scripts. Every page works without them; a few controls (Copy, Print, a list that narrows as you type) only make sense with them, so they are drawn once this says so. The first drawing is the same as without scripts, and the page after it, opened by a link, has them from the start.

**`js = $state({ on: false })`**<br>
`on` is false on the server and until the page has started; the layout around every page turns it on.

## `json.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/json.ts). JSON kept in the database, read back carefully: a row somebody's hand or an old version left broken never stops a page.

**`readJson<T>(text: string | null | undefined, otherwise: T): T`**<br>
What a stored text holds, or `otherwise` when it is empty, null or not JSON.

## `keep.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/keep.ts). How "keep it at the counter" is said, the same on Home, on the day's list and in the API.

**`keepWords(k: { name: string; code: string; qty: number; to: number; at: string }): string`**<br>
"Keep 2 × C-stand here: out again at 3 PM on #15": gear due back today that is needed again before the day ends.

## `label-dots.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-dots.ts). A printer draws in dots. A square of a code two and a half dots wide comes out two here and three there, and a scanner reads the difference; so for a label stock whose printer is known, codes and stripes are drawn in whole dots. Pure.

**`minBarAt(dpi: number): number`**<br>
The thinnest bar for a printer whose dots are known, in inches: two of them, and never less than a hand scanner can see.

- `dpi`: Its dots in an inch.

**`wholeDots(v: number, dpi?: number): number`**<br>
A width in whole dots, never more than it was. Below one dot, or with the printer unknown, it stays as it is.

**`nearestDot(v: number, dpi?: number): number`**<br>
A place on the page moved to the nearest dot.

**`qrInDots(room: { x: number; y: number; size: number }, n: number, dpi?: number): { x: number; y: number; size: number }`**<br>
Where a QR code is drawn inside the room it has: in whole dots a square, in the middle.

- `room`: Its room, in inches.
- `n`: How many squares it is across.
- `dpi`: The printer's dots in an inch. Without it, or when a square would be a single dot, the code fills its room.

## `label-fields.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-fields.ts). What a label's words can pull from the gear, written `{{name}}` in a design: the five every design has, the ones the program knows besides, your own fields and what plugins offer. Pure: the server fills them in, the designer shows them.

**`ITEM_FIELDS: { name, code, serial, kit, program }`**<br>
What a text box can pull from the item, written `{{name}}` in its words.

**`type ItemField`**<br>
One of the five fields every label has.

```ts
type ItemField = keyof typeof ITEM_FIELDS;
```

**`FIELD_GROUPS: readonly ['This piece', 'Its model', 'Its kit', 'Where it lives', 'The program']`**<br>
The headings the fields are listed under, in this order; a plugin's come after, under the plugin's own name.

**`interface LabelField`**<br>
A field as the designer offers it.

```ts
interface LabelField {
	key: string;
	label: string;
	group: string;
}
```

**`CORE_LABEL_FIELDS: readonly LabelField[]`**<br>
The fields the program fills in by itself. Your own fields and the plugins' are added on the server.

**`interface FieldValues`**<br>
What the words of a label are filled from: the five, and the rest by their keys.

```ts
interface FieldValues extends Record<ItemField, string> {
	more?: Record<string, string>;
}
```

**`piecesIn(text: string): string[]`**<br>
The fields a text box uses, each once. What isn't a field is left out.

**`unknownIn(text: string, fields: readonly LabelField[]): string[]`**<br>
What stands in braces and is no field here: misspelled, or of a plugin that is off.

**`fieldsIn(text: string): ItemField[]`**<br>
The ones of the five that a text box uses.

**`fieldValue(key: string, item: FieldValues): string`**<br>
What one field says for this gear. Empty when it has nothing there.

**`fillText(text: string, item: FieldValues): string`**<br>
A text box's words for one item. Unknown `{{things}}` are dropped. A box whose every field is blank for this item prints nothing, so "Serial # {{serial}}" doesn't leave "Serial #" on an item without one.

**`withNames(text: string, fields: readonly LabelField[]): string`**<br>
The words of a text box with each field's name in place of its key: “Serial # ‹Serial number›”.

## `label-fonts.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-fonts.ts). The fonts a label can use, their weights, and the file each one is read from.

**`LABEL_FONTS: { outfit, inter, roboto-condensed, barlow-condensed, atkinson-hyperlegible, ibm-plex-mono }`**<br>
Fonts a label can use: easy to read, each with several weights. Each is an open font kept in the app itself (`@fontsource/<key>`): the page and the PDF read the same files, and nothing is fetched from Google. Adding one: install its package, add it here and to the imports in `LabelFonts.svelte`; `label-fonts.test.ts` checks the files exist.

**`type FontKey`**<br>
A font a label can use, by the name a design keeps.

```ts
type FontKey = keyof typeof LABEL_FONTS;
```

**`DEFAULT_FONT = 'outfit'`**<br>
The font of the built-in layout and of a new text.

**`WEIGHT_NAMES: Record<number, string>`**<br>
A font's weights as the designer names them.

**`isFont(v: unknown): v is FontKey`**<br>
Is this one of the fonts? A design comes from a form, so its font is checked here.

**`nearestWeight(font: FontKey, want: number): number`**<br>
The weight this font has that's nearest the one asked for.

**`fontFile(font: FontKey, weight: number): string`**<br>
Where a font's file is inside its package, for the PDF.

## `label-grid.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-grid.ts). Label stocks by their numbers (a plugin's `labelFormats` hook): the check every value goes through on the server, and the grid the PDF draws. Pure: no database, no PDF, so the Label stocks plugin, the core's renderer and the unit tests share one rule. Every length is in inches.

**`type LabelLine`**<br>
A line of text the built-in layout can print.

```ts
type LabelLine = 'name' | 'code' | 'serial';
```

**`LABEL_LINES = ['code', 'name', 'serial']`**<br>
The lines there are, in a fixed order whatever order a form sends them in.

**`interface LabelStock`**<br>
A sheet or roll of labels as a plugin offers it. Everything is in inches.

```ts
interface LabelStock {
	/** The plugin's own key for it (a number as text, say), unique within that plugin. */
	key: string;
	/** What staff see in the list of label stocks ("Avery 5163, 2 × 4 in"). */
	name: string;
	/**
	 * `sheet`: a page holding rows × columns of labels. `roll`: a page for every step of the printer. A roll that says how
	 * wide it is (`rollW`) can have several labels side by side, with margins and gaps; one that doesn't is one label to a
	 * page, the page the label's size.
	 */
	kind: 'sheet' | 'roll';
	pageW: number;
	pageH: number;
	rows: number;
	cols: number;
	labelW: number;
	labelH: number;
	/** From the page's top edge to the first row, and from its left edge to the first column. */
	top: number;
	left: number;
	/** Between columns, and between rows. */
	gapX: number;
	gapY: number;
	/** A roll's width, backing paper included. Left out: one label across, with no margins. */
	rollW?: number;
	/** A roll's right margin, and the space below its labels. `top` and `bottom` together are the space from one label to the next. */
	right?: number;
	bottom?: number;
	/** How the printer finds the next label on a roll. `gap`: by itself, at the gap or mark, so a page is as long as the label. `length`: it counts, so a page is the label and the space above and below it. */
	feed?: 'gap' | 'length';
	/** How many dots the printer makes in an inch. Codes and stripes are then drawn in whole dots. */
	dpi?: number;
	/** The QR code's side. */
	qr: number;
	/** The words beside the QR, top to bottom, in this order. */
	lines: LabelLine[];
}
```

**`LABEL_PAD = 0.06`**<br>
White space inside a label, around the QR and the words.

**`LIMITS: { page, labelW, labelH, rows, cols, perPage, margin, gap, dpi, qr, text, name }`**<br>
What a label stock may be. Wide enough for what is sold, tight enough that a slip (inches for millimeters) is caught.

**`type StockField`**<br>
The parts of a stock that can be wrong, so a form can say it beside the right box.

```ts
type StockField =
  | 'key'
  | 'name'
  | 'kind'
  | 'pageW'
  | 'pageH'
  | 'rows'
  | 'cols'
  | 'labelW'
  | 'labelH'
  | 'top'
  | 'left'
  | 'gapX'
  | 'gapY'
  | 'rollW'
  | 'right'
  | 'bottom'
  | 'dpi'
  | 'qr'
  | 'lines';
```

**`type StockCheck`**<br>
A stock that can print, or what is wrong with it, by field.

```ts
type StockCheck =
  | { ok: true; stock: LabelStock }
  | { ok: false; errors: Partial<Record<StockField, string>> };
```

**`round3(n: number): number`**<br>
To a thousandth.

**`checkStock(raw: unknown): StockCheck`**<br>
Read a stock from anything (a form, a database row, a plugin's answer) and check every value: a size inside the limits, whole rows and columns, the labels fitting on the page, the QR inside the label with room for the words. The answer is the cleaned stock, or what is wrong with each field in words.

- `raw`: What was typed, stored or answered.
- Returns The stock, or an error for each field, by the field's name.

**`interface Slot`**<br>
Where one label sits on its page, in inches from the top left.

```ts
interface Slot {
	x: number;
	y: number;
	w: number;
	h: number;
}
```

**`gridSlots(s: LabelStock): Slot[]`**<br>
Where each label sits on a page, in inches from the page's top-left corner, row by row.

**`perPage(s: LabelStock): number`**<br>
How many labels a page holds.

**`labelLayout(s: LabelStock): { qr: Slot; text: Slot | null }`**<br>
Where the QR and the words go inside one label, in inches from the label's top-left corner.

**`stockWords(s: LabelStock): string`**<br>
A one-line summary for lists: "Sheet of 30 (3 × 10), 2.625 × 1 in on 8.5 × 11 in".

## `label-kinds.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-kinds.ts). What a label can be stuck on, and what a design is made for. Pure.

**`type LabelKind`**<br>
What a label can be stuck on.

```ts
type LabelKind = 'item' | 'kit' | 'counted' | 'blank';
```

**`DESIGN_KINDS: { any, item, kit, counted, blank }`**<br>
What a design is made for, with the words the pages use. A design for every label gives way to one for its own kind.

**`type DesignKind`**<br>
One of them.

```ts
type DesignKind = keyof typeof DESIGN_KINDS;
```

**`isDesignKind(v: unknown): v is DesignKind`**<br>
Is this one of them? A design comes from a form or the API.

**`kindWords(k: DesignKind): string`**<br>
The kind inside a sentence: “prints by itself for kits”.

**`DESIGN_NAME_MAX = 60`**<br>
The longest name a design may have.

## `label-looks.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-looks.ts). Ready-made looks for a label: pick one, switch its parts on and off, and it is laid out for any size of label. The same steps make the picture on the page, a design that is saved and the one that is printed.

**`LOOKS: { classic, large, name, code, case, stripes }`**<br>
The looks, in the order they are offered.

**`type LookId`**<br>
One of the looks.

```ts
type LookId = keyof typeof LOOKS;
```

**`isLook(v: unknown): v is LookId`**<br>
Is this a look?

**`SWITCHES: { logo, name, code, serial, kit, program, qr }`**<br>
What can be switched on and off, with what the page calls it.

**`type Switch`**<br>
One of the switches.

```ts
type Switch = keyof typeof SWITCHES;
```

**`PLACES: { auto, right, left, under }`**<br>
Where the words stand next to the code to scan.

**`type Place`**<br>
One of the places.

```ts
type Place = keyof typeof PLACES;
```

**`CODE_SIZES: { readonly small: 'Small'; readonly medium: 'Medium'; readonly large: 'Large'; }`**<br>
How big the code to scan is.

**`type CodeSize`**<br>
One of the sizes.

```ts
type CodeSize = keyof typeof CODE_SIZES;
```

**`interface LookChoice`**<br>
A look with its switches: all that is needed to lay a label out again.

```ts
interface LookChoice {
	look: LookId;
	on: Record<Switch, boolean>;
	words: Place;
	size: CodeSize;
	/** Things were moved by hand since: the switches still work, the place and the size start the layout over. */
	hand?: boolean;
}
```

**`switchesOf(look: LookId): Switch[]`**<br>
The switches that mean something for a look: only stripes can have a QR code beside them.

**`startOf(look: LookId): LookChoice`**<br>
A look as it is before anybody changes a switch.

**`cleanChoice(raw: unknown): LookChoice | null`**<br>
Reads a stored or posted choice. Null when it names no look.

**`buildLook(size: Size, choice: LookChoice): { template: Template; left: Part[] }`**<br>
Lays a look out on a label of any size.

- `size`: The label.
- `choice`: The look, its switches, and where the words go.
- Returns The design, and the parts that were switched on and have no room on a label this small.

**`switchPart(t: Template, size: Size, part: Switch, on: boolean): Template`**<br>
Turns one part of a design on or off. A look as it came is laid out again; one that was moved by hand keeps everything where it is, and only that part goes or comes back.

**`looksFor(size: Size, kind: 'any' | 'item' | 'kit' | 'counted' | 'blank'): LookId[]`**<br>
The looks that make sense on a label of this size for this kind of gear, best first.

**`PART_WORD: Record<Part, string>`**<br>
What a part is called when it has no room.

**`applyChoice(t: Template, size: Size, choice: LookChoice): Template`**<br>
A design with other switches, places or sizes chosen. A different look, place or size lays the label out again; a switch alone leaves what was moved by hand where it is.

- `t`: The design as it is.
- `size`: The label.
- `choice`: What is chosen now.

## `label-measure.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-measure.ts). How wide words are on a label, from the fonts' own numbers: the page and the print break and shrink text in the same places because both measure with these. Pure.

**`LOOKALIKE: Record<string, string>`**<br>
Look-alikes the label fonts have, for marks they lack ("40″" would print as "40").

**`alike(text: string): string`**<br>
A text with the marks the fonts lack turned into the ones they have.

**`type Widths`**<br>
The width of every letter at 1 point, by `font/weight` and letter.

```ts
type Widths = Record<string, Record<string, number>>;
```

**`measureWith(widths: Widths, otherwise?: Measure): Measure`**<br>
Measures with a table of widths.

- `widths`: The table.
- `otherwise`: For a face that isn't in it.

## `label-stripes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-stripes.ts). A striped barcode (Code 128) for older hand scanners, worked out here so no package is needed. Pure.

**`QUIET = 10`**<br>
White on each side, in widths of the thinnest bar: a scanner needs it to find where the code starts.

**`MIN_BAR_ROLL = 0.0098`**<br>
The thinnest bar a label printer can be trusted with, in inches: two dots of a 203 dpi roll printer.

**`MIN_BAR_SHEET = 0.0075`**<br>
The same on a sheet from an office printer.

**`stripes(text: string): number[] | null`**<br>
A text as the stripes of a barcode.

- `text`: What a scanner should read: letters, digits and the marks on a keyboard.
- Returns The widths of its bars and gaps in turn, starting with a bar, in widths of the thinnest bar; null for a text that stripes can't say.

**`stripesWide(text: string): number | null`**<br>
How many of the thinnest bar a text takes, with the white on both sides. Null for one that stripes can't say.

## `label-template.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/label-template.ts). What goes on one label and how it is drawn, for the PDF and for the designer's preview.

Also passes on `ITEM_FIELDS`, `fieldsIn`, `fillText`, `ItemField` from `./label-fields.ts`.

**`interface Size`**<br>
A label's size in inches: all a template needs of its stock.

```ts
interface Size {
	w: number;
	h: number;
	/** The thinnest bar that prints well on it, for stripes. */
	bar?: number;
	/** The printer's dots in an inch, when they are known. */
	dpi?: number;
}
```

**`clamp(n: number, lo: number, hi: number): number`**<br>
Kept between two numbers.

**`trimIn(n: number): string`**<br>
Inches as text without a tail of zeros: 1.5, not 1.500.

**`PARTS: readonly ['qr', 'stripes', 'name', 'code', 'serial', 'kit', 'program', 'logo', 'contents']`**<br>
What a part of a label is for, so a switch can find it: turning the logo off takes the logo away and nothing else.

**`type Part`**<br>
One of them.

```ts
type Part = (typeof PARTS)[number];
```

**`interface QrEl`**<br>
The QR code on a label. Its content is set by the app, so a design can't make a label that opens something else.

```ts
interface QrEl extends Common {
	type: 'qr';
	x: number;
	y: number;
	size: number;
	/** The printer's dots in an inch. Set by the program, from the stock. */
	dpi?: number;
}
```

**`interface TextEl`**<br>
A text on a label.

```ts
interface TextEl extends Common {
	type: 'text';
	x: number;
	y: number;
	w: number;
	h: number;
	/** The words, with item fields written `{{name}}`, `{{code}}`, `{{serial}}`. */
	text: string;
	/** Largest size in points; text shrinks from here to fit its box. */
	size: number;
	font: FontKey;
	weight: number;
	align: 'left' | 'center' | 'right';
	/**
	 * Degrees the box is turned about its middle, counter-clockwise, in steps of 15 (0 to 345): 90 reads bottom to
	 * top, 270 top to bottom. `x`, `y`, `w` and `h` describe the box before it's turned.
	 */
	rot: number;
	/** `wrap` breaks onto more lines before shrinking. */
	fit: 'shrink' | 'wrap';
	/** White letters, for words on a filled box. */
	white?: boolean;
}
```

**`interface StripesEl`**<br>
A striped barcode (Code 128) of the item's own code. Like the QR, a design can't change what it says.

```ts
interface StripesEl extends Common {
	type: 'stripes';
	x: number;
	y: number;
	/** The room it takes up, the white on both sides included. */
	w: number;
	h: number;
	/** 90: the stripes stand one above the other, for a tall, narrow label. */
	rot: 0 | 90;
	/** The thinnest bar this label stock takes, in inches, and its printer's dots in an inch. Set by the program, from the stock. */
	bar: number;
	dpi?: number;
}
```

**`interface BoxEl`**<br>
A box or a rule on a label.

```ts
interface BoxEl extends Common {
	type: 'box';
	x: number;
	y: number;
	w: number;
	h: number;
	/** Line thickness in points. A box as thin as its line is a rule. */
	stroke: number;
	/** Black all over: a line when it is thin, a band to put white letters on when it isn't. */
	fill?: boolean;
}
```

**`interface ImageEl`**<br>
The program's logo (Settings → General), fitted inside its box without stretching.

```ts
interface ImageEl extends Common {
	type: 'image';
	x: number;
	y: number;
	w: number;
	h: number;
}
```

**`interface ItemsEl`**<br>
The list of what's inside a kit: one line per physical item, "• &lt;code> – &lt;name>", the code heavier than the name, wrapped lines indented under the code. It is filled only on a kit's label; on an item's label it prints nothing.

```ts
interface ItemsEl extends Common {
	type: 'items';
	x: number;
	y: number;
	w: number;
	h: number;
	/** Largest size in points; the list shrinks from here (to `MIN_TEXT_PT`) before it leaves items off. */
	size: number;
	font: FontKey;
	/** The item's name. */
	weight: number;
	/** The bullet and the code. Heavier than `weight` makes the code stand out ("bold code"). */
	codeWeight: number;
	/** How far a wrapped line starts in from the bullet, in inches (a hanging indent). */
	indent: number;
	/** Line height as a multiple of the size. */
	spacing: number;
	/**
	 * `shrink`: smaller until every item fits, then, at the smallest size, whole items are left off and the last line
	 * says "+N more". `cut`: stays at its size and leaves items off with "+N more". `line`: one line per item (a long
	 * name ends with "…"), smaller until they fit, then "+N more": the most items on a crowded label.
	 */
	fit: 'shrink' | 'cut' | 'line';
}
```

**`type El`**<br>
Anything a label's design can hold.

```ts
type El = QrEl | StripesEl | TextEl | BoxEl | ImageEl | ItemsEl;
```

**`interface Template`**<br>
A label's design: its parts, from the back to the front.

```ts
interface Template {
	elements: El[];
	/** The look and the switches it was made with (label-looks.ts). A design drawn from nothing has none. */
	from?: LookChoice;
}
```

**`ROT_STEP = 15`**<br>
A text turns in steps of this many degrees.

**`cleanRot(v: unknown): number`**<br>
A turn snapped to the nearest step, 0 to 345.

**`elBox(e: El): { x: number; y: number; w: number; h: number }`**<br>
The upright rectangle an element takes up on the label: for turned text, the box around the turned box.

**`turn(px: number, py: number, cx: number, cy: number, deg: number): [number, number]`**<br>
A point turned about a middle, counter-clockwise as it looks on the label (y runs down).

**`MAX_ELEMENTS = 40`**<br>
The most parts one label may have.

**`SPACING = [1, 2] as const`**<br>
The line spacings offered.

**`ITEMS_DEFAULTS: { size, weight, codeWeight, indent, spacing, fit }`**<br>
Small type on tight lines, wrapped lines a little in: a full kit fits a 2 × 1 in label.

**`MIN_TEXT_PT = 4`**<br>
The smallest text that can still be read in print. Text shrinks to this and is then cut.

**`MIN_QR_IN = 0.2`**<br>
Below this a QR with our links stops scanning reliably off a thermal label.

**`MAX_WORDS = 240`**<br>
The most letters one text may have, its fields written out.

**`MIN_STRIPES = { w: 0.5, h: 0.15 } as const`**<br>
The least room for stripes, in inches: shorter ones are missed by a scanner held at a slant.

**`canScan(t: Template): boolean`**<br>
Can a scanner read this label at all? One without a code is of no use, so it is never saved or printed.

**`cleanTemplate(raw: unknown, stock: Size): Template`**<br>
Keep only what a template may hold, with every number inside the label. Never trusts stored or posted JSON.

- `raw`: The stored or posted design.
- `stock`: The label it has to fit on.
- Returns Always a design. What can't be kept is left out, without a word.

**`starterTemplate(stock: Size, header?: string): Template`**<br>
A sensible first layout for any stock, so a new size prints the moment it's added. Wide labels get the QR on the left and the words beside it; tall labels get the QR on top and the words under it; a tiny label gets the QR and the code. The program's name only appears where there's room for it.

- `stock`: The label it is for.
- `header`: The line at the top.
- Returns A design that `cleanTemplate` has been over.

**`interface KitLine`**<br>
One item inside a kit, as its line on the kit's label.

```ts
interface KitLine {
	/** The item's own label code . */
	code: string;
	/** Its model's name. */
	name: string;
}
```

**`interface LabelData`**<br>
What one label says: the five fields every label has, and the others by their keys in `more` (label-fields.ts).

```ts
interface LabelData extends FieldValues {
	/** What the QR holds. Set by the app, never by a template. */
	url: string;
	/** What's inside, when this is a kit's label. An item's label has none, and the item list prints nothing. */
	contents?: KitLine[];
}
```

**`type Measure`**<br>
How wide `text` is at `sizePt`, in points. The PDF gives real font widths; a preview can estimate.

```ts
type Measure = (text: string, font: FontKey, weight: number, sizePt: number) => number;
```

**`type Op`**<br>
One thing to draw. The PDF and the picture on the screen both draw this list, so what is shown is what prints.

```ts
type Op =
	| { op: 'qr'; x: number; y: number; size: number; url: string; dpi?: number }
	/** `x`,`y`: where the baseline starts, in inches from the label's top-left. */
	| {
	  op: 'text';
	  x: number;
	  y: number;
	  size: number;
	  font: FontKey;
	  weight: number;
	  rot: number;
	  text: string;
	  white?: boolean;
	}
	/** Bars in inches, one after another. */
	| { op: 'bars'; bars: Array<{ x: number; y: number; w: number; h: number }> }
	| { op: 'box'; x: number; y: number; w: number; h: number; stroke: number; fill?: boolean }
	| { op: 'image'; x: number; y: number; w: number; h: number }
	/** A left-pointing arrow drawn as a shape (the fonts have no arrow): `x` is its right end, `y` its middle. */
	| { op: 'arrow'; x: number; y: number; size: number };
```

**`fitText(text: string, el: Pick<TextEl, 'size' | 'font' | 'weight' | 'fit'>, wPt: number, hPt: number, measure: Measure): { lines: string[]; size: number; fits: boolean }`**<br>
The lines and the size that fit a box `wPt` wide and `hPt` tall, starting from `size` and never below the smallest readable size. `fits` is false when it's still too big at that smallest size.

**`interface ItemRow`**<br>
One line of a kit's item list: its pieces of text, each with where it starts (points from the box's left).

```ts
interface ItemRow {
	runs: Array<{ x: number; text: string; weight: number }>;
	/** Which item it belongs to (-1 for the "+N more" line). */
	item: number;
}
```

**`ellipsize(text: string, maxPt: number, width: (t: string) => number): string`**<br>
`text` cut to fit `maxPt`, ending "…" when anything was cut. Never splits a surrogate pair.

**`fitItems(list: KitLine[], el: ItemsEl, measure: Measure): { rows: ItemRow[]; size: number; more: number; fits: boolean }`**<br>
How a kit's item list fits its box: shrunk (with `fit: 'shrink'`) until every line fits, never below the smallest size; then whole items are left off from the end and the last line says "+N more". `fits` is false only when even that runs past the box's width (a code too long for it).

- `list`: What is in the kit, a line for each kind.
- `el`: The box, with its font, size and what to do when it is too small.
- `measure`: How wide a text is in a font.
- Returns The lines to print, their size, and how many items were left off.

**`interface Fit`**<br>
How one text box came out for one item: the size it was set to and the size it had to print at.

```ts
interface Fit {
	/** The element's place in the template. */
	i: number;
	want: number;
	size: number;
	/** `ok`: printed at its size. `shrunk`: made smaller to fit. `over`: too big even at the smallest size, so it is cut with "…" (a kit's list leaves items off instead). */
	state: 'ok' | 'shrunk' | 'over';
	/** A kit's item list: how many items were left off ("+N more"). */
	more?: number;
	/** Stripes: `size` and `want` are the thinnest bar, in inches, and `over` means a printer can't make it. `never`: letters stripes can't say. */
	stripes?: 'thin' | 'never';
}
```

**`layout(template: Template, item: LabelData, measure: Measure, fits?: Fit[]): Op[]`**<br>
Turns a design and one item into things to draw.

- `template`: The design.
- `item`: The words and code of one label.
- `measure`: How wide a text is in a font: the PDF measures with the real font, the browser with a table.
- `fits`: Filled with how each text fitted, for the designer's warnings.
- Returns What to draw, in order: the QR, words, boxes and pictures, in inches from the label's top left.

**`worstFits(template: Template, items: LabelData[], measure: Measure): Map<number, Fit>`**<br>
The worst a text box does across several items (the sample, the longest name…), for the "too big" flag.

**`templateWarnings(template: Template, stock: Size): string[]`**<br>
What a template can't do well on this stock, for the stocks page and the designer.

- `template`: What is drawn.
- `stock`: The label's size, its thinnest bar and its printer's dots.
- Returns Each in plain words; empty when there is nothing to say.

## `left-bar.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/left-bar.ts). The left bar: which areas there are, which groups each holds, and how links from the core and from plugins become the menu. Pure, so the layout, "Find" and the shortcuts on Home all read one menu ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Menu entries").

**`interface MenuLink`**<br>
One page in the menu, as the layout draws it, with the pages and views beneath it.

```ts
interface MenuLink {
	href: string; label: string; icon: string; group: MenuGroup; place?: 'first' | 'last' | null; everyday?: boolean; sub?: SubLink[]; words?: string
}
```

**`interface SubLink`**<br>
One link beneath another. Its address may carry a query: `/admin/bookings?show=out`.

```ts
interface SubLink { href: string; label: string; words?: string }
```

**`MENU_AREAS: ({ key, label, icon } | { key, label, icon, foot })[]`**<br>
The areas of the left bar, in order. `foot` ones stand at its foot.

**`type AreaKey`**<br>
An area's key.

```ts
type AreaKey = (typeof MENU_AREAS)[number]['key'];
```

**`AREA_OF: Record<MenuGroup, AreaKey>`**<br>
The area each group stands in, in the order groups stand there. A new group must be placed here (the type says so).

**`areaOf(group: string | null | undefined): AreaKey`**<br>
The area something belongs to, by its group (a menu entry's or a widget's): its icon wears that area's color. What belongs to none, like a note on Home, is Home's.

**`areaOfPlugin(p: { menu?: ReadonlyArray<{ group?: string }> }): AreaKey`**<br>
The area a plugin belongs to: where its first page stands in the menu. One with no page is a setting.

**`interface MenuSection`**<br>
Links under one heading.

```ts
interface MenuSection { key: string; label: string; links: MenuLink[] }
```

**`interface MenuArea`**<br>
One area of the left bar with what it holds. `links` is every link, in order.

```ts
interface MenuArea {
  key: AreaKey;
  label: string;
  icon: string;
  foot: boolean;
  sections: MenuSection[];
  links: MenuLink[];
}
```

**`FOLD_AT = 12`**<br>
An area with more links than this folds the sections nobody is in.

**`menuOf(links: readonly MenuLink[]): MenuArea[]`**<br>
Every link in its area, under its group's heading. A group's own `first` and `last` links keep their places; the rest stay in the order they came, the core's before the plugins'.

- `links`: What this person may open.
- Returns The areas that hold something, in order.

**`sectionOpen(area: MenuArea, section: MenuSection, busy: (l: MenuLink) => boolean): boolean`**<br>
Whether a section shows its links or only its heading: a long area opens the section somebody is in (else its first) and any with something waiting or just added.

- `area`: The area.
- `section`: One of its sections.
- `busy`: Whether a link has to stay in sight: the page somebody is on, something waiting, just added.
- Returns True for open.

**`beneath(l: MenuLink): SubLink[]`**<br>
What stands beneath a link, named so that it says enough alone ("Bookings: Overdue"). The link's own page isn't repeated.

**`menuPlace(links: readonly MenuLink[], path: string, search?: string): { href: string; sub: string | null } | null`**<br>
Which link of the menu a page belongs to, and which one beneath it: the longest address the page falls under. A view (an address with a query) counts only when the page shows that view; a link without one that has views of the same page beside it counts only when none of them was chosen.

- `links`: Every link in the menu.
- `path`: The page's address, without its query.
- `search`: The page's query.
- Returns The link's address and the one beneath it, or null for a page in no menu.

**`placeUnder(links: readonly MenuLink[], path: string, search: string, above?: string): ReturnType<typeof menuPlace>`**<br>
The same for a page that says which page is above it (a quote says Quotes): that one's place, unless the page has a nearer one of its own in the menu. A plugin that only stands under Settings has counter work too (signing for a booking): that stands with the page it names.

- `links`: Every link in the menu.
- `path`: The page's address, without its query.
- `search`: The page's query.
- `above`: The address of the page above it, if it names one.
- Returns As menuPlace gives it.

**`type Folds`**<br>
What a person folded open or shut in the menu on this device: a link's address or a heading's key, and whether it is open.

```ts
type Folds = Record<string, boolean>;
```

**`FOLDS_MOST = 60`**<br>
How many are remembered: the latest ones.

**`readFolds(text: string | null | undefined): Folds`**<br>
Reads them from the cookie `cc_menu` (`+/admin/bookings,-/admin/labels`). Anything else in it is left out.

**`writeFolds(f: Folds): string`**<br>
Writes them as the cookie's value.

## `list.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/list.ts). A long list as a spreadsheet has it: columns a person turns on and off, on their own device. Pure, so the page, the CSV file and the tests agree on which columns there are.

**`interface ListColumn`**<br>
One column of a list. `P` is what a cell is read from.

```ts
interface ListColumn {
	key: string;
	label: string;
	/** Its heading sorts the list. */
	sort?: boolean;
	/** What is in it, for how it is drawn: figures and money stand to the right, tags have their colors, a state is a pill. */
	kind?: 'text' | 'code' | 'number' | 'money' | 'tags' | 'category' | 'status';
	/** The one the list is about: it can't be turned off. */
	always?: boolean;
	/** Not shown until somebody turns it on. */
	off?: boolean;
	/** Where it stands in a phone's two lines: first, at the end of the first, in the second, or not at all. Left out: in the second with its name. */
	phone?: 'lead' | 'end' | 'info' | 'hide';
	/** The plugin it is from, by name. */
	from?: string;
	/** People's names are in it: its heading sorts by first name or by last name (`person.last` in the address). */
	people?: boolean;
}
```

**`interface ListCell`**<br>
What one row has in one column.

```ts
interface ListCell {
	text?: string;
	/** Before the words, quieter: "3 ×". */
	pre?: string;
	/** After them, quieter: "estimate". */
	note?: string;
	/** The note needs a look: late. */
	noteTone?: 'danger';
	/** Only for a screen reader, where the row's other cells say it to everybody else: ", #12". */
	aside?: string;
	href?: string;
	tags?: string[];
	/** States, by the name StatusBadge knows. */
	status?: string[];
	tone?: 'ok' | 'warn' | 'danger';
	/** What a spreadsheet gets, when it isn't the words. */
	csv?: string;
	/** What it sorts by, when it isn't the words. */
	sort?: SortValue;
	/** A small picture before it; without one, its category's own mark. */
	thumb?: { picture?: { src: string } | null; category?: string | null; kit?: boolean };
	/** A second, quieter line under it. */
	line?: string;
	/** A short word that needs a look, as a pill after the rest: "Short 2". */
	flag?: { text: string; tone: 'warn' | 'neutral' };
}
```

**`interface ListRow`**<br>
One row: its cells by column, and what it stands under when the list is in groups.

```ts
interface ListRow {
  id: string;
  /** What its tick box is called, when it can be ticked: "Tick Camera kit 3". */
  tick?: string;
  cells: Record<string, ListCell | undefined>;
  under?: { label: string; note: string; href?: string };
}
```

**`COLUMN_KEY = /^[a-z][a-z0-9_.-]{0,60}$/`**<br>
A column's key as an address or a cookie may hold it.

**`columnsCookie(list: string): string`**<br>
The cookie with what this device shows of a list.

**`readColumns(raw: string | null | undefined): Record<string, boolean>`**<br>
What was turned on (`+owed`) and off (`-pickup`) on a device. Anything else in it is left out.

**`columnsOn<C extends ListColumn>(all: readonly C[], chosen: Record<string, boolean>): C[]`**<br>
The columns to draw. Only a choice against the usual is kept, so a column a plugin adds later shows without anybody looking for it, and one from a plugin that is off is simply gone.

- `all`: Every column there is now.
- `chosen`: From `readColumns`.

**`keepColumns(offered: ReadonlyMap<string, boolean>, ticked: ReadonlySet<string>, before: string | null | undefined): string`**<br>
What to keep of the boxes somebody ticked.

- `offered`: Every column the form had, with whether it usually shows.
- `ticked`: The ones that were ticked.
- `before`: What the device had. A column that wasn't offered (its plugin is off now) keeps what was chosen.
- Returns The cookie's text; empty when everything is as usual.

**`type SortValue`**<br>
What rows are sorted by: a figure, words, or nothing.

```ts
type SortValue = string | number | null | undefined;
```

**`sortRows<T>(rows: readonly T[], sort: string, value: (row: T, key: string) => SortValue): T[]`**<br>
Rows in the order an address asks for (`due`, `-due`). A row with nothing in that column is last either way: the rows with an answer are what somebody sorts for. Rows alike stay as they were.

**`sortOf(p: URLSearchParams, keys: readonly string[], name?: string): { sort: string; by: string }`**<br>
The order an address asks for, when it is one of these columns.

- `name`: What the address calls it.
- Returns `sort` as it stands in the address (`-due`) and `by`, the column; both empty for any other.

**`listSheet(columns: readonly ListColumn[], rows: readonly ListRow[], words: (status: string) => string): { header: string[]; rows: string[][] }`**<br>
What a list shows, as a spreadsheet: the same columns in the same order. A column of money with words beside its figures ("estimate") gets a second column for them, so the figures stay figures.

- `words`: A state in words.

**`LAST = '.last'`**<br>
A people column in the order of last names, as an address has it.

**`sortKey(sort: string): string`**<br>
A sort without its direction and without which part of a name: the column it is about.

**`ordersOf(columns: readonly ListColumn[]): Array<{ value: string; label: string }>`**<br>
The orders a list can be put in, both ways for each column, as a box to choose from.

## `md.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/md.ts). Turns a guide's Markdown into blocks the page draws (src/lib/components/Markdown.svelte). Only what src/lib/guides use: headings, paragraphs, lists, tables, code, notes and pictures. No HTML is ever passed through, so nothing here needs {@html}: every piece of text goes to the page as text.

**`interface Bit`**<br>
A run of words: plain, bold, code, or a link.

```ts
interface Bit { text: string; bold?: boolean; code?: boolean; href?: string }
```

**`type MdBlock`**<br>
One block of a guide.

```ts
type MdBlock =
	| { type: 'heading'; level: 2 | 3; id: string; bits: Bit[] }
	| { type: 'text'; bits: Bit[] }
	| { type: 'list'; ordered: boolean; items: Bit[][] }
	| { type: 'table'; head: Bit[][]; rows: Bit[][][] }
	| { type: 'code'; text: string };
```

**`slug(text: string): string`**<br>
A heading's own anchor, as GitHub makes it, so a guide's own links work in both places.

**`bitsOf(line: string, link: (href: string) => string | null): Bit[]`**<br>
Bold, code and links in one line of text. Anything else is text as it stands.

- `line`: The line.
- `link`: Turns a link's address in the file into one that works in the app; null leaves only its words.
- Returns The runs, in order.

**`readMd(source: string, link: (href: string) => string | null): { title: string; blocks: MdBlock[] }`**<br>
Reads a guide.

- `source`: The file, as it is.
- `link`: As in `bitsOf`.
- Returns Its title and its blocks. The contents list at the top is left out: the page makes its own.

**`partsOf(blocks: readonly MdBlock[]): Array<{ id: string; heading: string; text: string }>`**<br>
The words of a guide, for its search: each heading with what stands under it.

## `menu.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/menu.ts). A long menu (hundreds of people, models or places) gets a box over it that narrows it (LongMenu.svelte), so nobody scrolls a phone's picker past 700 names. Pure: the drawing is in the component.

**`interface MenuOption`**<br>
One choice in a menu.

```ts
interface MenuOption { value: string | number; label: string }
```

**`interface MenuGroup`**<br>
Choices under one heading, or with no heading.

```ts
interface MenuGroup { label?: string; options: MenuOption[] }
```

**`LONG_MENU = 40`**<br>
A menu with more choices than this has a box to find one in. The day's half hours (34) stay a plain menu.

**`countOf(groups: MenuGroup[]): number`**<br>
How many choices there are in all: a long menu gets a box to search in.

**`holds(groups: MenuGroup[], value: string): boolean`**<br>
Is this value one of the choices? A value that isn't has to be added, or the browser would silently pick the first.

**`findIn(groups: MenuGroup[], typed: string, min?: number): MenuGroup[]`**<br>
The choices that hold every word typed (in the choice or its group's name, any case, accents aside; “#12” is that number and not #120), in the menu's own order; empty groups left out. Fewer than `min` letters typed with a `min`: none. Nothing typed: all of them.

**`shownIn(groups: MenuGroup[], typed: string, chosen: string, min?: number): MenuGroup[]`**<br>
What the menu holds while something is typed: the matches, and first the one already chosen when it isn't among them, so typing never drops a choice unseen.

## `money.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/money.ts). Money typed by a person and money shown to one: the one parser and the one formatter every plugin uses (once Projects and Suppliers read "12,50" as 1,250.00 and Insurance and Incidents printed "$" whatever the currency). Amounts are whole hundredths ("cents") of the currency. Pure, unit-tested in tests/unit/money.test.ts.

**`MONEY_MAX_CENTS = 99_999_999_999`**<br>
The most any typed amount may be unless the caller says otherwise: 999,999,999.99.

**`isCurrencyCode(v: string): boolean`**<br>
Whether three letters are a real ISO 4217 currency code (any case): "eur" yes, "off" and "pcs" no.

**`parseMoney(v: unknown, maxCents?: number): number | null`**<br>
An amount typed by a person as whole cents, or null when it isn't one (negative, a formula, an exponent, more than two decimals, over `maxCents`). Read:
- a point or a comma as the decimal mark: "12.50", "12,50", "0,5", ".50";
- a comma or a point before groups of exactly three digits as thousands: "1,234.56", "1.234,56", "1,234";
- a space (any kind) or an apostrophe between groups of three as thousands: "1 234,56", "1'234.56";
- a currency symbol or a real three-letter currency code before or after: "$85", "€85,00", "85,00 €", "EUR 12.50" ("100 off" and "5 pcs" are refused).

- `v`: What was typed.
- `maxCents`: The most it may be.
- Returns Whole cents, or null.

**`formatMoney(cents: number, currency?: string): string`**<br>
Whole cents in the currency's own way of writing them: 125050 → "$1,250.50", or "€1,250.50" for EUR. An unknown code prints "1250.50 XYZ".

**`moneyInputText(cents: number | null): string`**<br>
Whole cents as an amount to put back in a box: 1250 → "12.50" (no symbol, no thousands); null → ''.

## `more.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/more.ts). Long lists load in chunks (DESIGN.md, Lists): the first rows, then "Show 25 more". How many at a time is each person's choice, kept on their device (src/lib/server/more.ts). The rows wanted are in the address (`?more=75`), so it is a plain link: it works without JavaScript, and Back or a reload brings the same rows. The server sends only the rows shown.

**`SIZES = [10, 25, 50, 100] as const`**<br>
Rows at a time, to choose from, and what everyone starts with.

**`SIZE = 25`**<br>
How many rows a long list starts with.

**`sizeOf(v: string | null | undefined): number`**<br>
The size asked for, or the usual one when it isn't one of the choices.

**`ALL_UP_TO = 500`**<br>
A total up to this also gets "Show all".

**`MOST = 5000`**<br>
The most rows one page ever draws; past it, a search finds the rest.

**`interface More`**<br>
A long list's state: how much of it is shown and what a press adds.

```ts
interface More {
	/** The address parameter that holds how many are shown (`more`, or `more-waiting` for one of several lists). */
	key: string;
	first: number;
	/** How many a press adds. */
	step: number;
	shown: number;
	total: number;
	/** This list also offers how many at a time: the page's main one, so the choice stands once on a page. */
	pick?: boolean;
	/** Someone pressed for more, so the end of the list says it is the end. */
	asked?: boolean;
}
```

**`moreOf(url: URL, total: number, key?: string, first?: number, step?: number): More`**<br>
How much of a list to draw, from the address. A made-up number shows the first rows.

**`cut<T>(url: URL, rows: T[], key?: string, first?: number, step?: number): { rows: T[]; more: More }`**<br>
The first rows of a list already in memory, and how much of it that is.

**`nextShown(m: More): number`**<br>
How many are shown after the next press.

**`moreId(i: number, m: More | undefined): string | undefined`**<br>
The id of row `i` where a press can have added it as the first new one, so the press can land there.

**`actHere(url: Address, now?: Record<string, string | undefined>, action?: string): string`**<br>
Where a form on a page with a question in its address (dates, a search) posts to: the action, with the question kept, so what comes back is the same page. `now`: what holds whatever the address says.

**`moreHref(url: Address, m: More, shown: number): string`**<br>
The address with this many shown, landing on the first new row.

## `motion.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/motion.ts). Small motion helpers on the browser's Web Animations: nothing is left behind, nothing moves with reduced motion.

**`pulse(node: HTMLElement): void`**<br>
A notice that arrives after a post: a soft settle into place.

## `names.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/names.ts). People's names, for a list in the order of first or of last names. A name is one box, as people write it, so which part is the last name is worked out here and nowhere else. Pure.

**`lastFirst(name: string): string`**<br>
A name as a list by last name has it: "Cruz, Ana". "Cruz, Ana" stays as it is, and a name of one word is that word.

## `narrow.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/narrow.ts). What a long list can be narrowed to and sorted by, in its address: a plain form and plain links, so it works without JavaScript, and an address can be kept or sent to somebody.

**`type Address`**<br>
The part of an address a list reads: a `URL`, or the page's own (`page.url`), which can only be read.

```ts
type Address = Pick<URL, 'pathname' | 'search'>;
```

**`interface NarrowChoice`**<br>
One filter: its name in the address, what it is called, what is chosen now ('' for any) and what can be.

```ts
interface NarrowChoice {
	name: string; label: string; value: string; options: Array<{ value: string; label: string }>;
	/** A day to pick instead of a list, as YYYY-MM-DD. */
	date?: true;
	/** The first choice's words, when they aren't "Any". */
	none?: string;
}
```

**`chosenWords(c: NarrowChoice): string`**<br>
What is chosen, in words: the choice's own, or the day ("Dec 3, 2026").

**`dayIn(v: string | null): string`**<br>
A day as an address may hold it, or ''.

**`listOf(url: Address): URLSearchParams`**<br>
The address without what a form left in it, and without how many rows are shown: what the list itself is.

**`sortHref(url: Address, key: string, name?: string): string`**<br>
Where a column's heading leads: sorted by it, then the other way round, then as it was.

- `key`: The column's name in `sort`.
- `name`: What the address calls this list's order, where a page has more than one list.

**`sortedAs(sort: string, key: string): 'ascending' | 'descending' | undefined`**<br>
How a column is sorted now, for its heading (`aria-sort`).

## `no-end.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/no-end.ts). A loan with no end date: the camera a teacher keeps, a kit that lives in a studio. It is kept as a return time further off than any real one, so everything that asks "is it late?" or "is it free then?" answers right without knowing. Once everything is back, the booking gets the time it came back as its end (custody.ts).

**`NO_END = '9999-12-31T00:00:00.999Z'`**<br>
The return time that means "no end date". The odd last digits are ones no date box can send.

**`NO_END_WORDS = 'No end date'`**<br>
What stands where a return time would.

**`NO_END_MAIL = 'whenever you are done with it (no end date)'`**<br>
The same in an email, after “due back” or “Return by:”.

**`isNoEnd(at: string | Date | null | undefined): boolean`**<br>
Whether a return time means "no end date".

## `operations/handlers.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/operations/handlers.ts). What each operation does ([opencinecheck.com/docs/developers/api](/docs/developers/api)): the API answers with these, and so does a plugin that asks `core.operate`. Reads go straight to the core's tables with bound parameters; writes go through `ctx.core`, so every rule the app's own pages apply applies here too.

**`interface Call`**<br>
One request, let in: with a key, or by the person signed in from an app.

```ts
interface Call {
	ctx: HookContext & ApiHost;
	id: number | null;
	query: URLSearchParams;
	body: string;
	key: { id: number; name: string; scopes: readonly string[] } | null;
	/** People can sign in from an app here (this plugin's setting). */
	apps: boolean;
	may(scope: string): boolean;
	/** Who did it, for the audit log: the key's id, or that it came from a person's app. */
	by: Record<string, number | boolean>;
}
```

**`type Answer`**<br>
What an address answers: a status and JSON.

```ts
type Answer = ApiAnswer;
```

**`type Handler`**<br>
The work behind one address.

```ts
type Handler = (c: Call) => Promise<Answer>;
```

**`personOut(p: ApiPerson): { id: number; name: string; role: string; device: string; permissions: string[]; }`**<br>
Who is signed in, as `GET /me` says it.

**`readNewBooking(body: string): { borrowerId: number; pickupAt: Date; returnAt: Date; note: string; lines: Array<{ modelId?: number; kitModelId?: number; optionId?: number | null; qty: number }> }`**<br>
Read a new booking's body: borrower, times and 1 to 50 lines, each one model (an option of it) or one kit model.

- `body`: The JSON as it was sent.
- Returns What to book, checked as far as the words themselves go.
- Throws `Bad` for the first field that isn't right.

**`HANDLERS: Record<OpId, Handler>`**<br>
Every address of the core and the work behind it: `ROUTES` in routes.ts names them.

- Throws A field that is missing or can't be, with its name.

**`run(h: Handler, c: Call): Promise<Answer>`**<br>
Run a handler, turning a mistake in the request into a 400 in words.

## `operations/label-handlers.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/operations/label-handlers.ts). Printing labels and looking after their designs: the work behind the addresses in label-routes.ts, by the same rules as the Labels page and the designer.

**`LABEL_HANDLERS: Record<(typeof LABEL_ROUTES)[number]['op'], Handler>`**<br>
What each of them does.

- Throws A field that is missing or can't be, with its name.

## `operations/label-routes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/operations/label-routes.ts). The addresses that print labels and look after their designs ([opencinecheck.com/docs/developers/api](/docs/developers/api)). Part of `ROUTES`; the work behind them is in label-handlers.ts. Pure.

**`LABEL_ROUTES: ({ op, method, path, scope, permission, summary, description, ok } | { op, method, path, scope, permission, writes, summary, description, body, ok } | { op, method, path, scope, permission, summary, description, idOf, query, ok } | { op, method, path, scope, permission, writes, undoes, summary, description, idOf, body, ok } | { op, method, path, scope, permission, writes, undoes, summary, description, idOf, ok })[]`**<br>
The rows.

**`LABEL_SCHEMAS: { LabelChoices, PrintLabels, LabelsPdf, LabelDesign, LabelDesigns, NewLabelDesign, LabelDesignChanges, LabelDesignGone }`**<br>
Their shapes.

## `operations/routes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/operations/routes.ts). Everything the program can be asked to do, one row each ([opencinecheck.com/docs/developers/api](/docs/developers/api)). The API's dispatcher matches requests against it, the handlers are a record keyed by its `op` (so a route without a handler doesn't compile), and the OpenAPI document is written from it: the three can't drift apart. Plugins add rows of their own (`apiRoutes`), which come after these. Pure.

**`type Route`**<br>
A row of the table: the core's own, or (with `plugin`) one a plugin added.

```ts
type Route = Omit<ApiRoute, 'run'> & { plugin?: string };
```

**`ITEM_STATUSES = ['in_service', 'maintenance', 'retired', 'lost'] as const`**<br>
How an item or a kit stands.

**`BOOKING_STATUSES: readonly ['draft', 'reserved', 'out', 'returned', 'cancelled']`**<br>
How a booking stands.

**`WHERE = ['out', 'overdue', 'in'] as const`**<br>
Where an item is now.

**`LISTS = ['pull', 'out', 'due', 'booked'] as const`**<br>
The lists a booking has.

**`TAG_KINDS = ['nfc', 'rfid'] as const`**<br>
The kinds of tag a piece can carry beside its label.

**`DELETED_KINDS: readonly ['model', 'kit_model', 'kit', 'item', 'borrower', 'booking']`**<br>
The records `GET /deleted` tells of.

**`ACTIVITY_KINDS = KINDS.map((k) => k.key)`**<br>
The kinds of thing `GET /activity` can be narrowed to.

**`LINK_STATES = ['waiting', 'done', 'failed'] as const`**<br>
What became of a picture asked for by its link.

**`EMAIL_STATUSES = ['sent', 'waiting', 'failed', 'unsure', 'stopped'] as const`**<br>
What became of an email.

**`EARLIER_WHY = ['app_down', 'drop_off', 'busy', 'missed'] as const`**<br>
The reasons a return may be dated back (src/lib/earlier.ts, a test holds the two together).

**`ROUTES: ({ op, method, path, scope, summary, description, ok } | { op, method, path, scope, summary, ok } | { op, method, path, scope, summary, description, body, ok } | { op, refuses, method, path, scope, summary, description, undoes, tool, ok } | { op, refuses, method, path, scope, tool, summary, description, ok } | { op, refuses, method, path, scope, tool, summary, description, query, ok } | { op, method, path, scope, writes, undoes, tool, summary, description, body, ok } | { op, method, path, scope, summary, description, query, ok } | { op, method, path, scope, summary, query, ok } | { op, method, path, scope, writes, summary, description, body, ok } | { op, method, path, scope, writes, undoes, summary, description, body, ok } | { op, method, path, scope, writes, summary, description, idOf, body, ok } | { op, method, path, scope, writes, undoes, summary, description, idOf, body, ok } | { op, method, path, scope, summary, description, idOf, query, ok } | { op, method, path, scope, permission, writes, undoes, summary, description, idOf, body, ok } | { op, method, path, scope, summary, description, idOf, ok } | { op, method, path, scope, writes, tool, summary, description, idOf, body, ok } | { op, method, path, scope, writes, undoes, summary, idOf, body, ok } | { op, method, path, scope, writes, undoes, summary, idOf, query, ok } | { op, method, path, scope, permission, writes, summary, idOf, ok } | { op, method, path, scope, permission, writes, undoes, summary, description, idOf, ok } | { op, method, path, scope, writes, undoes, summary, description, idOf, ok } | { op, method, path, scope, writes, undoes, summary, description, idOf, query, ok } | { op, method, path, scope, permission, summary, description, ok } | { op, method, path, scope, permission, writes, summary, description, body, ok } | { op, method, path, scope, permission, writes, undoes, summary, description, query, ok } | { op, method, path, scope, permission, writes, undoes, summary, description, body, ok } | { op, method, path, scope, permission, summary, description, idOf, query, ok } | { op, method, path, scope, writes, summary, description, ok } | { op, method, path, scope, writes, undoes, summary, description, ok } | { op, method, path, scope, permission, writes, summary, description, body, ok, idOf } | { op, method, path, scope, permission, writes, undoes, summary, description, body, ok, idOf } | { op, method, path, scope, permission, writes, summary, description, ok, idOf } | { op, method, path, scope, summary, description, query, tool, ok } | { op, method, path, scope, writes, summary, description, ok, idOf } | { op, method, path, scope, writes, undoes, summary, ok, idOf } | { op, refuses, method, path, scope, writes, undoes, summary, description, body, ok } | { op, refuses, method, path, scope, summary, description, query, ok })[]`**<br>
Every address of the core: what it is for, what it takes and answers, and who may use it.

**`type OpId`**<br>
The name of one of the core's addresses.

```ts
type OpId = (typeof ROUTES)[number]['op'];
```

**`match(method: string, path: string, routes?: ReadonlyArray<{ method: string; path: string }>): { route: Route; id: number | null } | { miss: 'path' | 'method' }`**<br>
The route a request names, with its path id, or why none matches (`method` when the path exists another way).

**`allRoutes(parts: ApiParts | null): Route[]`**<br>
Every address answered now: the core's, then what plugins add. The core's win, so a plugin can't take one over.

**`allSchemas(parts: ApiParts | null): Record<string, Record<string, unknown>>`**<br>
Every shape there is now, plugins' too. The core's win.

**`HOME_STEPS: string[]`**<br>
The steps of arranging a Home, on the page and here.

**`SCHEMAS: Record<string, Record<string, unknown>>`**<br>
The shapes the core's addresses take and answer, as JSON Schema, by name.

**`openApi(origin: string, version: string, parts?: ApiParts | null): { openapi, info, servers, security, components, paths }`**<br>
The OpenAPI 3.0 document, from ROUTES and SCHEMAS.

- `origin`: This installation's address.
- `version`: The API's version, `1`.
- `parts`: What installed plugins add.
- Returns The document.

## `operations/scopes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/operations/scopes.ts). What an API key can be allowed to do, and what a person needs for the same. Pure.

**`SCOPES: ({ key, label, hint } | { key, label, hint, permission })[]`**<br>
What a key can be ticked for in the core.

**`type Scope`**<br>
One of them.

```ts
type Scope = (typeof SCOPES)[number]['key'];
```

**`rightsOf(person: ApiPerson, scopes: readonly ApiScope[]): { may(scope: string): boolean; mayUse(r: Pick<ApiRoute, 'scope' | 'permission' | 'visitor'>): boolean }`**<br>
What a member of staff may do through an operation: what their role gives, by the same rules as on the pages.

- `person`: Who.
- `scopes`: Every scope there is now.
- Returns `may` for one scope inside an operation, `mayUse` for a whole one.

## `operations/shape.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/operations/shape.ts). What an operation takes and answers, as one JSON Schema, and its arguments as the query and body its address reads. The MCP server's tools and a workflow's steps are both made from this. Pure.

**`type Schemas`**<br>
Shapes as JSON Schema, by name.

```ts
type Schemas = Record<string, Record<string, unknown>>;
```

**`toolName(op: string): string`**<br>
createBooking → create_booking

**`jsonSchema(x: unknown, schemas?: Schemas): unknown`**<br>
An OpenAPI 3.0 schema as JSON Schema: references written out, `nullable` as a type.

**`inputOf(r: Route, schemas?: Schemas): { type: 'object'; properties: Json; required?: string[]; additionalProperties: false }`**<br>
What it takes: its id, its query and its body in one object.

- `r`: The operation.
- `schemas`: The shapes it may name.
- Returns A JSON Schema that allows nothing else.

**`outputOf(r: Route, schemas?: Schemas): Json`**<br>
What it answers, with every shape it names written out; a list is `{ data: […] }`.

**`readArgs(r: Route, args: Json, schemas?: Schemas): { id: number | null; query: URLSearchParams; body: string }`**<br>
A tool's arguments as the query and body its address takes.

- `r`: The address the tool stands for.
- `args`: What the model sent.
- `schemas`: The answers' and bodies' shapes, the plugins' among them.
- Returns The record's number, when the address names one, the query, and the body as JSON.
- Throws `Bad` in words a model can act on.

**`areaOf(path: string): string`**<br>
The part of the program one of the core's operations belongs to.

## `page-api.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/page-api.ts). What a person does on a plugin's page, as API addresses ([src/lib/plugin-api.md](/docs/developers/plugin-contract) "Adding to the API"). An address made here reads JSON, fills in the page's own form and runs the page's own action, so a program, an assistant and a workflow are held to the same rules and hear the same words as the person who presses the button. Lists and single records are read straight from the plugin's tables, by the columns it names. A plugin describes both and `withPageApi` adds them.

**`interface Box`**<br>
One thing an address takes: which box of the page's form it fills, what it may hold, and how it is written there.

```ts
interface Box {
  box: string;
  schema: Json;
  required?: boolean;
  write(v: unknown, name: string, zone: string): string;
}
```

**`textBox(form: string, max: number, description?: string, required?: boolean): Box`**<br>
Text, at most `max` characters.

**`wholeBox(form: string, min: number, max: number, description?: string, required?: boolean): Box`**<br>
A whole number from `min` to `max`.

**`idBox(form: string, description?: string, required?: boolean, before?: string): Box`**<br>
The id of a record. `before` is what the page's own box puts in front of it (`m12` for a model).

**`centsBox(form: string, description?: string, required?: boolean): Box`**<br>
Money, in whole cents.

**`timeBox(form: string, description?: string, required?: boolean): Box`**<br>
A moment, ISO 8601 with a time zone.

**`dayBox(form: string, description?: string, required?: boolean): Box`**<br>
A day, YYYY-MM-DD.

**`yesBox(form: string, description?: string, value?: string): Box`**<br>
Yes or no: `no` leaves the box unticked.

**`oneBox(form: string, values: readonly string[], description?: string, required?: boolean): Box`**<br>
One of a few words.

**`interface PageRecord`**<br>
A kind of record an address answers with, and the two addresses that read it.

```ts
interface PageRecord {
	/** The name of its shape (`Incident`). */
	schema: string;
	/** In words, after "No": "incident". */
	word: string;
	table: string;
	/** Each field: how it is read (SQL on the table called `t`) and what it holds. `id` is always there. */
	fields: Record<string, [sql: string, schema: Json]>;
	/** Rows that are there to be read (SQL on `t`). */
	where?: string;
	/** Fields that take another look, filled in for the rows of one answer. */
	more?: { fields: Record<string, Json>; read(ctx: HookContext, rows: Row[]): Promise<void> };
	/** Reads one another way, for a record whose shape and addresses the plugin has already (then `fields` is empty). */
	one?(ctx: HookContext, id: number): Promise<Row | undefined>;
	/** The addresses: `GET path` and `GET path/{id}`. */
	path: string;
	list?: {
	  op: string;
	  summary: string;
	  description?: string;
	  only?: Record<string, { sql: string; param: Omit<ApiParam, 'name'> }>;
	};
	get?: { op: string; summary: string; description?: string };
	/** Whose scope: `invoices` for `invoices:read`. Left out: the plugin's. */
	scope?: string;
	/** The right to read it, when the plugin's own page asks for more than using the plugin: `staffing.admin`. */
	permission?: string;
}
```

**`interface PageAct`**<br>
One button of a page, as an address.

```ts
interface PageAct {
	op: string;
	path: string;
	method?: 'POST' | 'PATCH' | 'DELETE';
	/** The page (`''` for the first) and the name of its action. */
	page: string;
	action: string;
	summary: string;
	description?: string;
	/** What it takes, by the name a program sends. */
	takes?: Record<string, Box>;
	/** The form's box for `{id}`. */
	id?: string;
	idOf?: string;
	/** What the form holds for what was left out: what is there now, or a tick the address itself stands for. */
	fill?(ctx: HookContext, id: number | null, sent: Json): Json | Promise<Json>;
	/** Boxes made from more than one of the things it was sent, written last. */
	join?(sent: Json): Json;
	/** The shape it answers with, one of the plugin's records; left out, the page's own words (`Said`). */
	answers?: string;
	/** Which record that is: the new one, or found from the id in the address. Left out: the address's own. */
	which?: 'made' | ((ctx: HookContext, id: number | null) => Promise<number | null>);
	/** Look at the page's answer first: an answer of its own, or null for the usual one. */
	look?(answer: Json, ctx: HookContext): ApiAnswer | null;
	undoes?: boolean;
	/** It emails at once, or waits for another system (`ApiRoute.outside`). */
	outside?: true;
	scope?: string;
}
```

**`interface PagePaper`**<br>
One of the plugin's PDFs (`files`), as an address that answers with the shape `Paper`. A workflow's email can carry it.

```ts
interface PagePaper {
	op: string;
	/** With `{id}` in it. */
	path: string;
	summary: string;
	/** In words, after "No": "invoice". */
	word: string;
	/** Its name in the plugin's `files`, and what the id is called in its address (`id` when left out). */
	file: string;
	by?: string;
	/** Whose scope: `invoices` for `invoices:read`. Left out: the plugin's. */
	scope?: string;
}
```

**`interface PageApi`**<br>
Everything `withPageApi` adds: the plugin's scopes, the records it answers with, the buttons that become addresses and its papers.

```ts
interface PageApi {
  scope: string;
  scopes: ApiScope[];
  records?: PageRecord[];
  acts?: PageAct[];
  papers?: PagePaper[];
}
```

**`withPageApi(plugin: Plugin, api: PageApi): Plugin`**<br>
Add addresses for a plugin's pages to the plugin.

- `plugin`: The plugin, with its pages.
- `api`: Its scopes, the records it answers with, and which buttons and papers become addresses.
- Returns The same plugin, with them added to its own `apiScopes`, `apiSchemas` and `apiRoutes`.
- Throws When an address names a page, an action or a file the plugin doesn't have.

## `palette.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/palette.ts). The program's colors, worked out from the one chosen in Settings, and whether words can be read on them.

**`type Harmony`**<br>
How the second and third color follow from the main one.

```ts
type Harmony = 'calm' | 'contrast' | 'split';
```

**`HARMONIES: Record<Harmony, { label: string; hint: string; turn: number }>`**<br>
The three harmonies: their names, and how far around the color wheel each one turns.

**`isHarmony(s: unknown): s is Harmony`**<br>
Is this one of the harmonies? It comes from a form or a stored setting.

**`DEFAULT_ACCENT = '#1e5bc6'`**<br>
The main color of a new program.

**`isHex(s: unknown): s is string`**<br>
Is this a color as `#rrggbb`? Checked before it is written into a style sheet.

**`interface PaletteChoice`**<br>
What an administrator chose under Settings → Colors.

```ts
interface PaletteChoice {
	base: string;
	harmony: Harmony;
	/** A hand-picked second or third color, or null for the generated one. */
	secondary: string | null;
	tertiary: string | null;
	/** dark: the standard near-black main buttons in light (the accent in dark); brand: the main color in both. */
	buttons: 'dark' | 'brand';
	/** Tint the canvas, sidebar and lines a little toward the main color. */
	tint: boolean;
}
```

**`DEFAULT_CHOICE: PaletteChoice`**<br>
The colors of a new program.

**`interface Palette`**<br>
The choice with every color worked out.

```ts
interface Palette extends PaletteChoice {
	primary: string;
	generatedSecondary: string;
	generatedTertiary: string;
	/** The colors used: hand-picked when chosen, generated otherwise. */
	second: string;
	third: string;
}
```

**`toOklch(hex: string): { l: number; c: number; h: number }`**<br>
A color as lightness, chroma and hue, where equal steps look equal, so a color can be made lighter without changing its character.

**`fromOklch(l: number, c: number, h: number): string`**<br>
An OKLCH color as hex, its chroma lowered until it fits in sRGB (so the hue holds instead of clipping).

**`luminance(hex: string): number`**<br>
How bright a color is, as the contrast rules of WCAG count it.

**`contrast(a: string, b: string): number`**<br>
The contrast between two colors, from 1 to 21. Text needs 4.5.

**`onColor(hex: string): string`**<br>
Near-black or white text on a color, whichever reads better.

**`readableOn(hex: string, background: 'light' | 'dark'): string`**<br>
Darken (light theme) or lighten (dark theme) until the color reads as text at 4.5:1 on every surface.

**`generateSecondary(base: string): string`**<br>
The second color: the main hue, quieter (less chroma) and mid-dark, so it tints without shouting.

**`generateTertiary(base: string, harmony: Harmony): string`**<br>
The third color: the main hue turned by the harmony, at a lightness and strength that read as a highlight.

**`makePalette(choice: PaletteChoice): Palette`**<br>
All the colors from one choice. Anything wrong in it falls back to the default, so a bad setting never leaves a page without colors.

- `choice`: The main color and what was chosen with it, as stored.
- Returns Every color with what it was made from, so the settings page can show the same choice again.

**`paletteVars(p: Palette): Record<string, string>`**<br>
The custom properties /theme.css sets (and the preview sets on its own box).

- `p`: From `makePalette`.
- Returns Values by property name, for light and dark.

**`paletteCss(p: Palette): string`**<br>
The style sheet with these colors, served as its own file.

**`paletteNotes(p: Palette): string[]`**<br>
Words for choices that will look different from what was picked, or that may be misread.

- `p`: From `makePalette`.
- Returns A sentence for each. Empty when nothing needs saying.

## `passkey.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/passkey.ts). Passkeys in the browser: asks the server for a question, the device for its answer, and gives back what a form posts. The server checks all of it (src/lib/server/passkeys.ts).

**`canPasskey(): boolean`**<br>
Can this browser do passkeys on this page?

**`usePasskey(what: 'in' | 'add'): Promise<string>`**<br>
Makes a new passkey on this device, or signs in with one.

- `what`: `add` makes one, `in` signs in.
- Returns What the form posts, as text.
- Throws When the person said no, the time ran out or the device has none; `passkeyWords` puts it in words.

**`passkeyWords(e: unknown, what: 'in' | 'add'): string`**<br>
What went wrong with a passkey, in words.

## `per-place.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/per-place.ts). What a server keeps in memory (wrong tries, limits, what was looked up a moment ago) belongs to one program. On a demo server (DEMO=on, [opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)) every visitor has a program of their own, so each needs its own of these too. Whatever is kept in memory about somebody's data is made with `perPlace`; on any other server it is one thing, as if this weren't here.

**`placeFrom(f: () => object | null): void`**<br>
Says how to find whose turn it is. Only the server sets it (src/lib/server/place.ts).

**`perPlace<T extends object>(make: () => T): T`**<br>
Something kept in memory, one for each program this server runs.

- `make`: Makes an empty one: a Map, a list, or an object holding a few values.
- Returns It reads and changes like the thing itself. It goes when its program goes.

## `permissions.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/permissions.ts). Roles and permissions ([opencinecheck.com/docs/settings/roles](/docs/settings/roles)). Pure: what a permission is, what each role holds, and which permission a core address or action needs. The hook (src/hooks.server.ts) and every route ask `can`, never a role's name.  Two roles are built in and can't be edited: Administrator (every permission, always) and Staff (every permission that isn't marked `admin`). Administrators add their own roles from the list below, plus what each installed plugin declares (`<id>.use` to open its pages, `<id>.admin` for its administrator pages and actions, and any it names in its manifest's `permissions`).

**`interface Permission`**<br>
Something a role can allow, as the role form shows it.

```ts
interface Permission {
	key: string;
	label: string;
	hint?: string;
	/** Only Administrator holds it unless a role names it (Staff doesn't). */
	admin?: boolean;
	/** Heading it is listed under on the role form. */
	group: string;
}
```

**`CORE_GROUP = 'The counter and the catalog'`**<br>
The heading the core's own permissions stand under.

**`CORE_PERMISSIONS: readonly Permission[]`**<br>
The core's own permissions. A plugin adds its own, as `<plugin>.<name>`.

**`interface DeclaredPermission`**<br>
What a plugin declares in its manifest (`permissions`). Keys must start with `<id>.`; anything else is dropped.

```ts
interface DeclaredPermission { key: string; label: string; hint?: string; admin?: boolean }
```

**`pluginPermissions(p: { id: string; name: string; permissions?: readonly DeclaredPermission[] }): Permission[]`**<br>
Every permission a plugin brings: use and manage, then what it declares (prefixed with its id, at most 20). One that declares its own `<id>.use` says who that is for: with `admin: true`, nobody has it until an administrator gives it.

- `p`: The plugin, or as much of its manifest as says what it declares.
- Returns The permissions, its own two first.

**`interface Holder`**<br>
What a signed-in person holds: every permission (Administrator), or a list.

```ts
interface Holder { all: boolean; perms: readonly string[] }
```

**`can(h: Holder | null | undefined, perm: string): boolean`**<br>
The one guard: does this person hold this permission.

**`mayOpen(h: Holder | null | undefined, href: string): boolean`**<br>
May this person open this page of the staff's? For links on pages everybody sees: nobody is offered a page that refuses them.

**`grantFor(role: 'admin' | 'staff', custom: readonly string[] | null, known: readonly Permission[]): Holder`**<br>
What a role gives, from the permissions known now. `custom` is a role's own list (null for the built-in ones).

**`cleanPermissions(posted: readonly string[], known: readonly Permission[]): string[]`**<br>
A role's permissions as posted: known keys only, each once, in the order they are listed.

**`roleNameProblem(name: string): string | null`**<br>
A role's name: 1 to 40 characters, not one of the built-in names. Answers the problem in words, or null.

**`roleChangeProblem(target: { role: 'admin' | 'staff' }, to: 'admin' | 'staff' | number, admins: number): string | null`**<br>
May this change of someone's role go ahead? The last administrator always stays one (nobody can lock everyone out of Settings). `admins` counts accounts with the Administrator role now, the target included.

**`actionOf(search: URLSearchParams): string`**<br>
The form action an address names (`?/scan`), or `default`.

**`OPEN_ADMIN: string[]`**<br>
The staff addresses that open without signing in, as app paths: signing in, choosing a password by link, and the first run, which closes once there is an administrator. Every other page under /admin needs a sign-in (gate, below); nothing outside it does (files, public pages, incoming posts, the API with its own keys).

**`ANY_STAFF: Record<string, string>`**<br>
Routes any signed-in staff member may open, each placed here on purpose with why. A route routePermission doesn't name and isn't listed here fails tests/unit/route-permissions.test.ts. For a route with writes, its reads only: the writes are named by routePermission.

**`OWN_GUARD: Record<string, string>`**<br>
Routes with a guard of their own instead of routePermission: plugin pages check `<id>.use` / `<id>.admin`.

**`REFUSED: 'Your role doesn’t allow this. Ask an administrator if you need it.'`**<br>
What a refusal says, from the hook and from each route's own check.

**`routePermission(path: string, method: string, action: string): string | null`**<br>
Which permission a core page or action needs, or null when anyone signed in may. The hook refuses the rest. `path` is the app path (addresses.ts, inner()) of the address as the router reads it (readPath()). Plugin pages (/p/&lt;id>) are checked by their own route against `<id>.use` and `<id>.admin`. A route still checks its own finer rules (a password change for someone else needs `staff`).

- `path`: Without `/admin` in front.
- `method`: The request's method.
- `action`: The form's action, or an empty text for the default one.
- Returns The permission's key.

**`type Gate`**<br>
What the hook does with a request, from its address and who is asking. `open`: go on. `setup`: there is no administrator yet. `signin`: staff only, and nobody is signed in. `home`: the first run is over. `refuse`: their role doesn't allow it. `missing`: a staff route reached by an address that isn't a staff one. The router's own choice of route decides with the address, so no spelling of an address opens a staff page as if it were public.

```ts
type Gate = 'open' | 'setup' | 'signin' | 'home' | 'refuse' | 'missing';
```

**`gate(r: { pathname: string; routeId: string | null; method: string; action: string; ready: boolean; staff: Holder | null }): Gate`**<br>
What to do with a request before any page runs. The server hook asks this for every address, so a new page under /admin is closed to strangers without anybody remembering to close it.

- `r`: `routeId` is the route SvelteKit found, `ready` whether there is an administrator yet.
- Returns `open` lets it through; `setup`, `signin` and `home` send the person there; `refuse` is a 403; `missing` a 404.

**`pluginPagePermission(pluginId: string, page: { admin?: boolean; permission?: string }): string`**<br>
What a plugin page needs: its own `permission`, else `<id>.admin` for an administrator page, else `<id>.use`.

**`pluginRole(h: Holder | null | undefined, pluginId: string): 'admin' | 'staff'`**<br>
The role a plugin sees (`ctx.staffRole`): administrator of that plugin when the person holds `<id>.admin`.

**`lacking(actor: Holder, want: Holder): string[]`**<br>
The permissions in `want` that `actor` doesn't hold (none for an administrator). `want.all` is Administrator.

**`ONLY_ADMIN_MAKES_ADMIN = 'Only an administrator can make someone an administrator.'`**<br>
Why somebody who may manage staff can't make an administrator: they would give away more than they have.

**`NOT_OWN_ROLE = 'You can’t change your own role. Ask an administrator.'`**<br>
Why nobody changes their own role: it could only be to get more, or to lock themselves out.

**`ONLY_ADMIN_TOUCHES_ADMIN: 'Only an administrator can change an administrator’s password, role or account.'`**<br>
Why somebody who may manage staff can't change an administrator: with a new password they would be one.

**`grantProblem(actor: Holder, grant: Holder, known: readonly Permission[]): string | null`**<br>
May `actor` give this role (to themselves or anyone)? Answers the problem in words, or null.

**`targetProblem(actor: Holder, target: Holder, known: readonly Permission[]): string | null`**<br>
May `actor` change this person's password, role or account? Their current grant must be within the actor's.

**`roleEditProblem(actor: Holder, perms: readonly string[], was: readonly string[] | null, known: readonly Permission[]): string | null`**<br>
May `actor` save a role holding `perms`, replacing what it held (`was`, for a role being changed)?

## `picture-links.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/picture-links.ts). Links to pictures as people give them (a spreadsheet's cell, the API), and the names of the sites they may come from. Pure: what is fetched, and when, is lib/server/picture-links.ts.

**`SITES_MAX = 200`**<br>
The most sites the list can hold.

**`siteName(host: string): string`**<br>
A site's name as it is kept and compared: small letters, without “www.”.

**`readSite(raw: string): string | null`**<br>
A site as somebody typed it: `example.com`, `*.example.com`, or a whole address copied from it.

- `raw`: What was typed.
- Returns Its name, or null when it isn't a site on the public internet (a number, a name without a dot).

**`siteAllowed(list: readonly string[], host: string): boolean`**<br>
Whether a site is on the list: one there covers itself and every name under it (`example.com` covers `images.example.com`).

**`linksIn(cell: string): string[]`**<br>
The addresses in one cell. Several are told apart by where the next one starts, so a comma or a space inside an address stays in it.

- `cell`: What the cell holds.
- Returns Each piece as an address to try, in order; one with no `https://` in front gets it when it looks like an address.

**`creditFor(url: string): { text: string; url: string }`**<br>
What is said beside a picture of where it came from: its site, and its address without what follows a question mark, which is often a key that lets the picture out.

- `url`: The link it was fetched by.
- Returns The words and the address; no address when it is too long to keep.

## `plugin-api.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/plugin-api.ts). The only module a plugin imports from the core ([src/lib/plugin-api.md](/docs/developers/plugin-contract)). Types and small helpers, nothing else.

**`interface PluginDb`**<br>
The database as a plugin sees it: SQL text with bound parameters, the same on SQLite and Postgres.

```ts
interface PluginDb {
	/** Read rows. Parameters are bound with ?, never put into the SQL text. Every call is awaited: the database may be
	 *  SQLite or Postgres. Write SQL both understand (lower(x) rather than COLLATE NOCASE, ISO text for times). */
	all<T>(sqlText: string, ...params: unknown[]): Promise<T[]>;
	get<T>(sqlText: string, ...params: unknown[]): Promise<T | undefined>;
	run(sqlText: string, ...params: unknown[]): Promise<{ changes: number; lastInsertRowid: number }>;
	/** Which database this is, for the rare query that has to differ. */
	dialect(): Promise<'sqlite' | 'postgres'>;
}
```

**`interface HookContext`**<br>
What a hook is handed.

```ts
interface HookContext {
	/** The core's open transaction: hooks run inside the custody write, so a refusal rolls it back. */
	db: PluginDb;
	core: CoreApi;
	settings: Record<string, unknown>;
	now: Date;
	staffId: number | null;
	/** The program's time zone (IANA name), for anything that depends on the local date. */
	zone: string;
	/** The program's wording (borrower, booking…), as on a page. Optional: an older core leaves it out. */
	terms?: Record<string, string>;
	/** The program's name. Optional: an older core leaves it out. */
	program?: string;
}
```

**`interface StaffContext`**<br>
A hook that answers for one member of staff: what they are in this plugin, and what their role holds.

```ts
interface StaffContext extends HookContext {
  staffRole: 'admin' | 'staff';
  can(permission: string): boolean;
}
```

**`interface ListAsk`**<br>
Rows of a list of bookings, asked about together (the `bookingColumns` hook): Bookings (`bookings`) or Who has what (`out`), at most 100.

```ts
interface ListAsk {
	list: 'bookings' | 'out'; bookingIds: number[];
	/** The columns somebody looks at, by your own `key`. The others can come back without cells: leave out what takes time. Not given: all of them. */
	wanted?: string[]
}
```

**`interface BookingCell`**<br>
One cell of a plugin's column: words, or tags in their colors. `sort` is what the column sorts by, when it isn't the words.

```ts
interface BookingCell {
	bookingId: number; text?: string; tags?: string[]; sort?: string | number; /** Small, after the words: what kind of figure it is ("estimate"). */ note?: string;
	href?: string; tone?: 'ok' | 'warn' | 'danger'
}
```

**`interface BookingColumn`**<br>
A column a plugin puts on the lists of bookings ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Columns on lists"). People turn it on and off under Columns, sort by it, and have it in the CSV; it is gone while the plugin is off.

```ts
interface BookingColumn {
	/** Its name here, a to z, digits and dashes. It never changes: people's choices are kept by it. */
	key: string;
	label: string;
	/** `money` stands to the right. */
	kind?: 'text' | 'tags' | 'money';
	/** In sight until somebody turns it off. Left out: waiting under Columns. */
	shown?: boolean;
	/** The tags there can be: the list can then be narrowed to one of them. */
	choices?: string[];
	/** One for each booking that has something to say. */
	cells: BookingCell[];
}
```

**`interface AttentionList`**<br>
One of the lists in “Needs attention” on Home (the `listLinks` hook), and the bookings on it: the first 200.

```ts
interface AttentionList {
  list: 'overdue' | 'dropped_off' | 'short' | 'not_collected';
  count: number;
  bookingIds: number[];
}
```

**`interface FoundHere`**<br>
What a plugin found for Find (the `find` hook). `icon` is the plugin's own when it is left out.

```ts
interface FoundHere {
  label: string;
  rows: Array<{ label: string; note?: string; href: string; icon?: PluginIcon }>;
}
```

**`interface PluginAction`**<br>
A link a plugin offers next to its words: "Sign now", "Open the form". `href` is inside the app.

```ts
interface PluginAction { label: string; href: string }
```

**`type HookResult`**<br>
`field` (beforeBooking only): the time the refusal is about, so the booking form shows it under that box.

```ts
type HookResult =
  | { ok: true }
  | {
    ok: false;
    reason: string;
    hold?: boolean;
    action?: PluginAction;
    field?: 'pickup' | 'return';
  };
```

**`interface PluginNotice`**<br>
Something a plugin wants staff to see on a booking or a borrower's page. Words always, never color alone.

```ts
interface PluginNotice {
	tone: 'ok' | 'info' | 'warn' | 'error'; title: string; text?: string; action?: PluginAction;
	/** On a booking's page: also in the strip on top, beside pickup and return, where it links to `action`. For the one number
	 *  somebody opens the booking to see: “Margin”, “$352.00”, and a few small words under it. It isn't said again below. */
	fact?: { label: string; value: string; note?: string };
	/** On a booking's page: only for staff with this right (`profit.use`), when it says more than everybody may know. */
	permission?: string;
	/** On a booking's page: one button under `fact`, which presses `action` on this plugin's page `page` ('' for the first) with
	 *  these values. Answer with `{ redirect: '/bookings/12?pressed=<plugin id>' }` to bring them back: the page then says `fact` as
	 *  it is now. For what is done many times a day. */
	press?: { label: string; page: string; action: string; values?: Record<string, string | number> };
}
```

**`interface BookingStep`**<br>
One thing somebody needs before they can book or pick up. `for` when it is only for some gear or one part: "Gear that needs training"; left out, nothing can go out to them without it.

```ts
interface BookingStep { done: boolean; label: string; text?: string; for?: string }
```

**`interface CheckoutEvent`**<br>
One labeled item, or (counted stock, [opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)) `qty` pieces of a counted model: then `itemId` is 0 and `itemCode` is the model's (or its option's) label code. `optionId` is the item's or the pieces' option, or null.

```ts
interface CheckoutEvent {
  bookingId: number;
  itemId: number;
  itemCode: string;
  modelId: number;
  kitId: number | null;
  qty?: number;
  optionId?: number | null;
}
```

**`interface TransferEvent`**<br>
Gear is about to go from one person to another without coming back first.

```ts
interface TransferEvent {
  bookingId: number;
  fromBorrowerId: number;
  toBorrowerId: number;
  gearOut: boolean;
}
```

**`interface CheckinEvent`**<br>
An item back, or (counted stock) pieces counted back: then `itemId` and `assignmentId` are 0 and `qty`, `modelId` and `missing`/`damaged` say what was counted.

```ts
interface CheckinEvent {
  bookingId: number;
  itemId: number;
  assignmentId: number;
  qty?: number;
  modelId?: number;
  optionId?: number | null;
  missing?: number;
  damaged?: number;
}
```

**`interface BookingEvent`**<br>
A booking that was made or changed.

```ts
interface BookingEvent { bookingId: number; borrowerId: number; status: string }
```

**`interface BookingLook`**<br>
Somebody of the staff looks at a booking; `viewer` is who, when it is known.

```ts
interface BookingLook { bookingId: number; borrowerId: number; status: string; viewer?: number }
```

**`interface NewBookingEvent`**<br>
A booking about to be made: what is asked for, before anything is written.

```ts
interface NewBookingEvent {
	borrowerId: number; pickupAt: Date; returnAt: Date;
	lines: Array<{
	  modelId: number | null;
	  kitModelId: number | null;
	  /** The option asked for, or null for any option (or a model without options). */
	  optionId?: number | null;
	  qty: number;
	}>;
	byScan: boolean; reopens?: number
}
```

**`interface OutEvent`**<br>
Counted stock ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)): one event for the pieces counted out, `itemId` 0 and `qty` how many.

```ts
interface OutEvent {
  bookingId: number;
  borrowerId: number;
  itemId: number;
  itemCode: string;
  modelId: number;
  kitId: number | null;
  qty?: number;
  optionId?: number | null;
}
```

**`interface BorrowerEvent`**<br>
A person whose record was made or changed.

```ts
interface BorrowerEvent { borrowerId: number }
```

**`interface GearRecord`**<br>
An item's or a kit's page, for `recordLinks`. `code` is what its label holds.

```ts
interface GearRecord { kind: 'item' | 'kit'; id: number; code: string }
```

**`interface PartOf`**<br>
The record a plugin's part stands on (`recordParts`).

```ts
interface PartOf {
  kind: 'model' | 'kit_model' | 'item' | 'kit' | 'borrower' | 'booking';
  id: number;
}
```

**`interface RecordPart`**<br>
A plugin's own part of a record's page: what it knows about this one, and the forms to change it, on a tray the core draws ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "On the record it is about").

```ts
interface RecordPart {
	title: string; blocks: Block[];
	/** Which of your pages has the actions its forms name ('' for the first). The answer is shown on the record. */
	page?: string;
	/** One link beside the title, to where there is more ("All service"). */
	link?: BlockLink
}
```

**`interface FieldChange`**<br>
A field of a record about to change, for `fieldChanging`. Both are as kept: money in whole cents, a tick as '1', one that starts on and is off as '0'.

```ts
interface FieldChange {
  kind: RecordKind;
  id: number;
  field: string;
  from: string | null;
  to: string | null;
}
```

**`interface AboutRecord`**<br>
A record's own page that isn't an item's or a kit's (those have `recordLinks`), for `aboutLinks`: a person, a model, or what a plugin's page shows (`PluginPage.record`).

```ts
interface AboutRecord { kind: string; id: number }
```

**`interface ShortLine`**<br>
Gear a booking is short of: a model, one option of it, or a kit model. `qty` is what was asked for. `free` is how many of them there are, given for a booking that is made already (`NotFree.bookingId`).

```ts
interface ShortLine {
  modelId: number | null;
  optionId: number | null;
  kitModelId: number | null;
  qty: number;
  name: string;
  free?: number;
}
```

**`interface NotFree`**<br>
A booking refused because some of its gear isn't free, for `notFree`: who it was for, when, and only what is short. `may` asks what the person booking may do. `bookingId` when the booking is made already and became short since: its page shows the links with what is missing, so a plugin says it there and not in a notice of its own.

```ts
interface NotFree {
  bookingId?: number;
  may: (permission: string) => boolean;
  borrowerId: number;
  from: Date;
  to: Date;
  lines: ShortLine[];
}
```

**`interface ScanDone`**<br>
Gear that just went out or came back by a scan, for `scanNotes`: the items (a kit's are all there) and the kit, if one.

```ts
interface ScanDone { way: 'out' | 'in'; bookingId: number; itemIds: number[]; kitId: number | null }
```

**`interface ScannedEvent`**<br>
Something scanned at Scan that wasn't a check-in, for `scanLinks`: a kit or an item, or a number nothing here has (`found` null; `tag` says it reads as an NFC or RFID tag's). `may` asks what the person scanning may do.

```ts
interface ScannedEvent {
  found: 'item' | 'kit' | null;
  id: number | null;
  code: string;
  tag: 'nfc' | 'rfid' | null;
  may: (permission: string) => boolean;
}
```

**`interface TagScan`**<br>
A tag's number at a scan box, or sent by a program as one scan, before it checks anything out or in, for `beforeScan`. `bookingId` is null where the box stands on no booking.

```ts
interface TagScan {
  way: 'out' | 'in';
  bookingId: number | null;
  found: 'item' | 'kit';
  id: number;
  code: string;
  tag: 'nfc' | 'rfid';
}
```

**`interface ScanStop`**<br>
Nothing is done with that scan. `list` is where these numbers are looked at together first: it opens with them, after `heard=`, with commas between.

```ts
interface ScanStop { verdict: string; message: string; list?: BlockLink }
```

**`interface GearCode`**<br>
One of the other codes of an item or a kit: a printed code (`kind` ''), or the number in an NFC or RFID tag.

```ts
interface GearCode { code: string; kind: '' | 'nfc' | 'rfid'; added_at: string | null }
```

**`interface TriedScan`**<br>
What one scan would do, as `core.tryScans` answers it. `code` is as it was sent.

```ts
interface TriedScan {
  code: string;
  ok: boolean;
  message: string;
  held?: boolean;
  action?: BlockLink;
}
```

**`interface BillToEvent`**<br>
Who a document is billed to (`core.billTo`): an invoice of Pricing's, say. `borrowerId` is the borrower on it.

```ts
interface BillToEvent { kind: string; ref: number; borrowerId: number }
```

**`interface BillToAnswer`**<br>
A plugin's answer to `billTo`: the party that replaces the borrower under "Bill to" (a company: name, address lines, tax ID), and a same-app link to change it ("Bill a company instead"). Either may be left out.

```ts
interface BillToAnswer { party?: { label?: string; lines: string[] }; action?: PluginAction }
```

**`interface StockSupply`**<br>
Stock lent to the program for a time (a subrental from a supplier): `qty` units of a labeled model (one option, or null when the model has none) from `start` to `end` (ISO). `itemIds` are the items made for them once they arrived (each counts while it is in service and loose; the rest of `qty` counts as on its way). Only a booking whose whole time is inside `start`–`end` can be given them: the core holds them outside the dates. `key` is a positive id, unique among the plugin's lots (the subrental's id). See [src/lib/plugin-api.md](/docs/developers/plugin-contract), "Stock lent for a time".

```ts
interface StockSupply {
  key: number;
  qty: number;
  optionId: number | null;
  start: string;
  end: string;
  itemIds: number[];
}
```

**`interface LabelDesignRow`**<br>
A label design as `core.labelDesigns` gives it. `template` is null when it can't be read any more: the built-in layout prints. `look` is the ready-made look it came from.

```ts
interface LabelDesignRow {
	id: number; name: string; format: string; kind: 'any' | 'item' | 'kit' | 'counted' | 'blank'; isDefault: boolean; updatedAt: string; look: string | null;
	template: { elements: unknown[] } | null; warnings: string[]
}
```

**`interface LabelDesignInput`**<br>
What to make or change on a label design: a ready-made `look` with its switches, or a `template` drawn piece by piece.

```ts
interface LabelDesignInput {
  name?: string;
  kind?: string;
  isDefault?: boolean;
  look?: import('./label-looks.ts').LookChoice;
  template?: unknown;
}
```

**`interface LabelFormatsAnswer`**<br>
Label stocks a plugin offers beside the two built-in formats (the `labelFormats` hook). Each stock is checked by the core (`checkStock` in src/lib/label-grid.ts) every time it is offered or printed: one that fails is left out. `manage`, when given, is shown to administrators on the Labels page ("Add or change label stocks").

```ts
interface LabelFormatsAnswer {
  stocks: import('./label-grid.ts').LabelStock[];
  manage?: { label: string; href: `/p/${string}` };
}
```

**`interface LabelPiece`**<br>
Something else a label can say (the `labelPieces` hook): its `key` within the plugin (small letters, digits and `_`), what the label designer calls it, and what it says for each item, kit and counted model asked about, by id. A design keeps it as `{{<plugin id>.<key>}}`; for gear with nothing to say, or with the plugin off, it prints nothing.

```ts
interface LabelPiece {
  key: string;
  label: string;
  items?: Record<number, string>;
  kits?: Record<number, string>;
  models?: Record<number, string>;
}
```

**`interface AvailabilityEvent`**<br>
A count of what is free is being made, and a plugin may lower it.

```ts
interface AvailabilityEvent {
	bookingId: number | null; borrowerId: number | null; modelId: number | null; kitModelId: number | null; optionId?: number | null;
	pickupAt: Date; returnAt: Date
}
```

**`interface BookingChangeEvent`**<br>
A change to a booking already made, asked before it is written (`beforeBookingChange`): `lines` (gear added, removed or a quantity changed, scan-to-build included), `return` (its return time moved) or `pickup` (a reservation for a later day handed over now: its pickup moves to now). With `return`, `returnAt` is the time asked for.

```ts
interface BookingChangeEvent {
	bookingId: number; what: 'lines' | 'return' | 'pickup'; returnAt?: Date;
	line?: {
	  modelId: number | null;
	  optionId: number | null;
	  kitModelId: number | null;
	  from: number;
	  to: number;
	}
}
```

**`interface GearSet`**<br>
Gear offered under one name, booked as one line of New booking (Packages): its name, a line of words and what is in it.

```ts
interface GearSet { id: number; name: string; line: string; parts: GearSetPart[] }
```

**`interface GearSetPart`**<br>
One line of what is inside a set (a package).

```ts
interface GearSetPart {
  modelId: number | null;
  /** One option of the model, or null for any. */
  optionId: number | null;
  kitModelId: number | null;
  name: string;
  qty: number;
}
```

**`interface ExtraCharge`**<br>
A billable line another plugin adds to a booking's quote and invoice (a service: a technician day, delivery). `unitCents` is whole cents for one; the amount is qty × unitCents.

```ts
interface ExtraCharge { label: string; qty: number; unitCents: number }
```

**`type SumStage`**<br>
How sure a sum on a booking is. `planned`: an estimate. `agreed`: settled but not billed (an accepted quote, an order). `final`: it won't change (an invoice, a supplier's bill, a job that is done).

```ts
type SumStage = 'planned' | 'agreed' | 'final';
```

**`interface BookingSum`**<br>
A sum a plugin knows of on a booking, for what the booking earns ([src/lib/plugin-api.md](/docs/developers/plugin-contract)). Before tax, whole cents, never negative. A plugin answers with its strongest figure alone: the invoice, and not also the quote it came from.

```ts
interface BookingSum {
	bookingId: number; label: string; cents: number;
	/** Left out: `agreed`. */
	stage?: SumStage;
	/** Nobody can say yet how much: `label` says what is missing ("No cost typed for the tripod"), and `cents` isn't read. */
	missing?: boolean;
	/** The page it comes from. */
	href?: string;
	/** Its currency, when it may be another one than the program's. It is then said and not counted. */
	currency?: string;
	/** Only for staff with this right (`profit.use`). */
	permission?: string;
}
```

**`type BookingCost`**<br>
A cost a plugin knows of on a booking (a subrental, a courier), for job results.

```ts
type BookingCost = BookingSum;
```

**`interface ResultRow`**<br>
One sum in a booking's result, or, with `missing`, words for a sum nobody knows yet.

```ts
interface ResultRow {
	/** Who said it: a plugin's id. */
	plugin: string;
	/** Its name, as people know it. */
	from: string;
	label: string;
	/** Whole cents before tax; 0 when it is missing. */
	cents: number;
	stage: SumStage;
	missing: boolean;
	/** Where it comes from, in the program. */
	href?: string;
	/** The right somebody needs to see it. */
	permission?: string;
}
```

**`type ResultStage`**<br>
How far a result is: `planned` while its price is an estimate, `agreed` once that is settled, `final` once it is over and nothing is left to come.

```ts
type ResultStage = SumStage;
```

**`interface BookingResult`**<br>
What a booking earns.

```ts
interface BookingResult {
	bookingId: number;
	stage: ResultStage;
	income: ResultRow[];
	costs: ResultRow[];
	incomeCents: number;
	costCents: number;
	/** Income less costs; null while nobody can say what comes in, which is not the same as nothing. */
	marginCents: number | null;
	/** Of the income, in percent with one decimal; null with no margin, no income, or something missing: 100% with a cost nobody has said yet would be wrong. */
	marginPct: number | null;
	/** What isn't in it, in words. With anything here the margin is not the whole story, and a page says so. */
	missing: string[];
	/** The rights somebody needs to see all of it. */
	permissions: string[];
}
```

**`PLUGIN_CATEGORIES: string[]`**<br>
The headings on Settings → Plugins.

**`PLUGIN_AUDIENCES: { everyone, education, high-school, higher-ed, rental }`**<br>
Who a plugin is best for, as tags on its card and the filter buttons on Settings → Plugins. `education` covers schools of every kind; `high-school` and `higher-ed` narrow it. A plugin with none is shown as Everyone.

**`type PluginAudience`**<br>
Who a plugin is for, which decides where it is offered first.

```ts
type PluginAudience = keyof typeof PLUGIN_AUDIENCES;
```

**`interface SettingField`**<br>
One setting of a plugin. The core draws the form, checks it and stores it.

```ts
interface SettingField {
	key: string;
	label: string;
	hint?: string;
	/** `secret`: a password or API key. Stored encrypted (SECRET_KEY), never shown back; the plugin gets the plain
	 *  value in `ctx.settings` on the server only. */
	/** `textarea`: several lines (terms, a note to borrowers), up to `maxLength` (default 4000) characters. */
	/** `fields`: which of the program's own fields (Settings → Custom fields), ticked from a list. Kept as their names with commas,
	 *  as `core.fieldValues` takes them; one removed since stays in the value and has no gear. `on` says whose. */
	type: 'text' | 'textarea' | 'number' | 'boolean' | 'monthday' | 'date' | 'secret' | 'fields';
	/** For `fields`: fields of these kinds of record are offered. */
	on?: readonly RecordKind[];
	/** For text and textarea: the most characters saved (text 500, textarea 4000 by default). Longer is refused. */
	maxLength?: number;
	default: string | number | boolean;
	/** For a number: the smallest and largest value saved (the form says so and refuses others). */
	min?: number;
	max?: number;
	/** For a number: how many places after the point it takes (a tax of 8.25 is 2). Without it, whole numbers only. */
	decimals?: number;
	/** For text: the only values allowed, offered as a select (a currency code). Anything else is refused. */
	options?: Array<{ value: string; label: string }>;
	/** For text: a shape the value must have when it is filled in, and what to say when it doesn't (an Azure ID). */
	shape?: { pattern: string; message: string };
	/** The plugin does nothing until this is filled in (a payment provider's key). The Plugins page says so on its
	 *  card and after Install, and opens its settings. Saving it empty is still allowed. With `showWhen`, only while it shows. */
	required?: boolean;
	/** Only of use while the setting `field` is `value` (the speed of a serial port, for a reader on one). With JavaScript
	 *  its box shows only then; without, it always shows. What was saved in it stays either way. */
	showWhen?: { field: string; value: string };
}
```

**`type SetupChange`**<br>
One change to how the program is set up (`core.proposeSetup`). Never a removal, a password or a key.

```ts
type SetupChange =
	| { kind: 'install'; plugin: string }
	| { kind: 'setting'; plugin: string; key: string; value: string | number | boolean }
	| { kind: 'word'; word: string; value: string }
	| {
		kind: 'program';
		key: 'name'
			| 'time_zone'
			| /** What gear is grouped by on lists and invoices: `none`, `category`, `location` or `field:<key>`. */ 'gear_group'
			| /** Group invoices, quotes and contracts too: yes or no. */ 'gear_group_invoices'
			| /** Values on checkout and still-out lists: yes or no. */ 'list_values';
		value: string
	};
```

**`type SetupCheck`**<br>
A change the setup guide would make, checked: what it is now and what it would be. Nothing is written.

```ts
type SetupCheck =
  | { ok: true; label: string; from: string; to: string; same: boolean }
  | { ok: false; message: string };
```

**`interface SetupProposal`**<br>
A suggestion waiting on Settings → Set-up guide, or what became of it.

```ts
interface SetupProposal {
	id: number; source: string; summary: string; status: 'open' | 'applied' | 'dismissed'; result: string; created_at: string; decided_at: string | null; decided_by: string | null;
	/** `label`, `from`, `to` and `same` while it is open; `problem` when the change can't be made any more. */
	changes: Array<{
	  n: number;
	  change: SetupChange;
	  label?: string;
	  from?: string;
	  to?: string;
	  same?: boolean;
	  problem?: string;
	  about?: string;
	}>;
}
```

**`interface SetupNow`**<br>
How the program is set up now, as the helper that fills in the setup guide sees it. No people and no secrets.

```ts
interface SetupNow {
	program: {
		name: string; time_zone: string; template: string; gear_group?: string; gear_group_invoices?: string; list_values?: string
	};
	words: Record<string, string>;
	plugins: Array<{
		id: string; name: string; description: string; category: string; best_for: string[]; installed: boolean; needs: string[];
		settings?: Array<Pick<SettingField, 'key' | 'label' | 'hint' | 'type' | 'options' | 'min' | 'max'> & { value: string | number | boolean }>
	}>;
}
```

**`interface MenuEntry`**<br>
A menu link while the plugin is on. `admin` hides it from staff who aren't administrators.

```ts
interface MenuEntry {
	/** The link's words. May name the site's words in braces, `{borrower}`, `{borrowers}`, `{booking}`, `{bookings}`,
	 *  `{gear}`, `{room}` or `{staff}`: "{borrower} portal" reads "Student portal" at a school. */
	label: string;
	href: `/p/${string}`;
	admin?: boolean;
	/** The menu group it joins: next to the core's own links of that kind. Leave it out for "Set up", under Settings. */
	group?: MenuGroup;
	/** Its own icon, when the plugin's icon would repeat a link beside it. */
	icon?: PluginIcon;
	/** Shown only while this yes-or-no setting of the plugin is on. */
	whileSetting?: string;
	/** Where it stands among the links plugins add to its group: the main thing first, set-up pages last. */
	place?: 'first' | 'last';
	/** A page staff open every day: it is among the shortcuts on Home until a person chooses their own. */
	everyday?: boolean;
	/** The pages and views under this one, folded out beneath it: the lists people switch between, and the page's own
	 *  sub pages. A function is asked on every page, so keep it to one small read; one that fails shows nothing. */
	sub?: MenuSub[] | ((ctx: HookContext) => MenuSub[] | Promise<MenuSub[]>);
	/** Another menu page this one belongs beneath, by its address: the core's (`/bookings`, `/labels`) or a plugin's
	 *  (`/p/<id>`). While this person has no such page in the menu, the link stands by itself in its `group`. */
	under?: `/${string}`;
	/** Other words somebody types for this page in Find: "token website shop". Never shown. */
	words?: string;
}
```

**`interface MenuSub`**<br>
One link beneath a menu entry.

```ts
interface MenuSub {
	/** Its words, short: they are read under the entry's own. May name the site's words, like the entry's label. */
	label: string;
	/** A page of the plugin, or a view of one: `/p/pricing?status=open`. */
	href: `/p/${string}`;
	admin?: boolean;
	/** Shown only while this yes-or-no setting of the plugin is on. */
	whileSetting?: string;
	/** Other words somebody types for it in Find. Never shown. */
	words?: string;
}
```

**`MENU_GROUPS: { counter, planning, people, catalog, care, spaces, crew, finances, purchases, communication, reports, workflows, signals, program, account }`**<br>
The groups of the staff menu, each with its heading, so a plugin's page stands with the pages it belongs to. Which area of the left bar holds a group is the app's to say (`AREA_OF` in src/lib/left-bar.ts); released names only grow.

**`type MenuGroup`**<br>
One of those headings.

```ts
type MenuGroup = keyof typeof MENU_GROUPS;
```

**`interface StaffHome`**<br>
One person's Home, for an app that draws it itself. `core.home(staffId)` answers it.

```ts
interface StaffHome {
	/** The widgets in order with what each shows now, and the shortcuts. `own` is false while it is the one everybody starts from. */
	now(): Promise<{
		own: boolean;
		widgets: Array<{
		  id: string;
		  key: string;
		  title: string;
		  size: WidgetSize;
		  choice: string | null;
		  text: string;
		  body: WidgetBody | null;
		  failed: boolean;
		}>;
		shortcuts: Array<{ href: string; label: string; icon: string }>
	}>;
	/** What this person may add, and the pages they may make a shortcut to. */
	offered(): Promise<{
		widgets: Array<{
		  key: string;
		  title: string;
		  about: string;
		  group: WidgetGroup;
		  icon: string;
		  sizes: WidgetSize[];
		  choices?: Array<{ key: string; label: string }>;
		}>;
		pages: Array<{ href: string; label: string; icon: string }>
	}>;
	/** What one widget shows, on their Home or not. Null when they may not have it. */
	widget(key: string, o?: { choice?: string | null; size?: string | null }): Promise<{
	  title: string;
	  body: WidgetBody | null;
	  failed: boolean;
	} | null>;
	/** One step of arranging it: the same steps as Home's own form (`do`, and what that step needs). */
	arrange(step: Record<string, string>): Promise<{ ok: true; id: string } | {
	  ok: false;
	  message: string;
	}>;
}
```

**`REPORT_SECTIONS: { bookings, sales, money, purchases, profit, gear, care, people, staff, places }`**<br>
The sections reports are sorted into, in the order the Reports page shows them. A name may hold the program's words.

**`type ReportSection`**<br>
A section's key.

```ts
type ReportSection = keyof typeof REPORT_SECTIONS;
```

**`type FigureUnit`**<br>
What a figure is written in. Money is in whole cents, a percent comes from `value` out of `of`.

```ts
type FigureUnit = 'number' | 'money' | 'percent' | 'hours' | 'days';
```

**`interface FigureRow`**<br>
One thing a figure counts: when, how much, and what it belongs to.

```ts
interface FigureRow {
	/** When: an ISO time, or a day. Left out for a figure that says how things are now. */
	at?: string;
	value: number;
	/** What `value` is a part of, for a share or an average: 1 for one late return, 0 for one on time, each `of: 1`. */
	of?: number;
	/** What it belongs to, by dimension: `{ borrower: 12, booking: 7 }`. Only what `ctx.by` asks for has to be there. */
	in?: Record<string, string | number | null | undefined>;
}
```

**`interface FigureContext`**<br>
What a figure is asked with.

```ts
interface FigureContext extends HookContext {
	/** From this moment, up to (not with) that one. */
	from: Date; to: Date;
	/** The dimensions somebody wants it by now, so a join nobody needs can be left out. */
	by: string[];
}
```

**`interface Figure`**<br>
One number with one written meaning. Every report, dashboard, target, alert, the API and a workflow read it from here, so it is the same everywhere. Its full name is `<plugin>.<key>` (`core.<key>` for the program's own).

```ts
interface Figure {
	/** Short and never changed: dashboards, targets and alerts name it. */
	key: string;
	/** A few words, which may hold the program's: '{bookings} picked up'. */
	label: string;
	/** What exactly is counted, in a sentence or two: people read it beside the number. */
	about: string;
	section: ReportSection;
	unit?: FigureUnit;
	/** An average, not a sum: every row then says what it is `of`. A percent always is one. */
	average?: true;
	/** Which way is good news: more income, fewer late returns. Left out when it is neither. */
	good?: 'up' | 'down';
	/** How things stand now, whatever days are chosen. */
	now?: true;
	/** Who may see it, besides `reports`: a permission of the program's or of a plugin's. */
	permission?: string;
	/** The dimensions its rows say in `in`. What those lead to (a model's category) comes by itself. */
	by?: string[];
	/** The rows from `ctx.from` to `ctx.to`. Left out for one made of others. */
	load?(ctx: FigureContext): Promise<FigureRow[]>;
	/** Made of others, each this many times: income less costs is `[['invoiced', 1], ['costs', -1]]`. One that isn't
	 *  installed is left out. */
	sum?: Array<[figure: string, times: number]>;
	/** As a share of another figure: `unit: 'percent', over: 'pricing.invoiced'` is how much of the income it is. */
	over?: string;
	/** Another figure without which this one says nothing: a margin with no cost written down would read 100%, so it reads
	 *  "None" on days when `needs: 'costs'` is empty. */
	needs?: string;
	/** Money that came in from the work, or that the work cost. The program's own “Profit” is every installed figure that
	 *  says `income`, less every one that says `cost`, so a new plugin's costs are in it by themselves. */
	counts?: 'income' | 'cost';
}
```

**`interface Dimension`**<br>
Something figures can be told apart by: a person, a model, a room.

```ts
interface Dimension {
	key: string;
	/** For one ('Category'); may hold the program's words. */
	label: string;
	/** Who may see it by name, besides whoever sees the figure. */
	permission?: string;
	/** It follows from another one: a category from the model, a company from the invoice. `lead` says which. */
	through?: string | string[];
	/** `from` is which of `through` the keys are of. */
	lead?(ctx: HookContext, keys: string[], from: string): Promise<Record<string, string | number | null | undefined>>;
	/** What each is called, and its page. */
	names(ctx: HookContext, keys: string[]): Promise<Record<string, { label: string; href?: string }>>;
}
```

**`interface ReportList`**<br>
A list in a report which isn't a figure by something: gear nobody took out, people who stopped coming.

```ts
interface ReportList {
	key: string; title: string; columns: string[];
	/** Said when it is empty. */
	empty: string;
	/** What is in it, in a sentence. */
	about?: string;
	permission?: string;
	/** All its rows, 5,000 at most: the page shows the first and a file has them all. Money is a cell's `cents`. */
	load(ctx: FigureContext): Promise<Array<Array<string | number | {
	  text: string;
	  href?: string;
	} | { cents: number }>>>;
}
```

**`interface Report`**<br>
One report: a few figures over the same days, the first of them drawn, then who and what they belong to. Every report has the same page, so a plugin only says what is in it. Its full name is `<plugin>.<key>`.

```ts
interface Report {
	key: string;
	section: ReportSection;
	title: string;
	/** One line: the question it answers. */
	about: string;
	/** More words somebody might look for it by. */
	words?: string;
	/** The figures on top, the first one drawn. A name without a dot is the plugin's own; one that isn't installed, or that
	 *  the reader may not see, is left out. Without the first one there is no report. */
	figures: string[];
	/** The figures by something: “Invoiced by company”. */
	parts?: Array<{ title: string; figure: string; by: string }>;
	lists?: ReportList[];
	/** What isn't counted yet, in a sentence with full words, or null: said above the figures, on paper and to a program, so nobody
	 *  takes a sum that is still being worked out for the whole one. */
	unfinished?(ctx: FigureContext): Promise<string | null>;
	/** Another section or report of an installed plugin adds to this one: `of: 'core.gear'` puts these parts and lists under it. */
	of?: string;
}
```

**`interface ReportAsk`**<br>
The days a report counts and how: every one may be left out.

```ts
interface ReportAsk {
	/** A stretch with a name (`30`, `this_month`), or a first and last day. */
	span?: string; from?: string; to?: string;
	/** What those two days are called: “Fall 2026”. */
	name?: string;
	/** What to hold it against: `before`, `year` or `none`. */
	was?: string;
	/** Days with a name to hold it against instead: the term before. */
	wasDays?: { from: string; to: string; name: string };
	/** What the chart counts in: `day`, `week`, `month`, `quarter`, `year`. */
	every?: string;
	/** Only what belongs to these: `{ category: '3' }`. */
	only?: Record<string, string>;
	/** Which figure is drawn. */
	figure?: string;
	/** How many names a list by something shows. 10 when left out, 1000 at most. */
	top?: number;
}
```

**`interface FigureNow`**<br>
A figure worked out.

```ts
interface FigureNow {
	key: string; label: string; about: string; unit: FigureUnit; now: boolean; section: ReportSection;
	value: number | null;
	/** The value as it is written: “$1,200.00”. */
	shown: string;
	was: number | null; was_shown: string | null;
	/** The change as a share (0.12 is 12% more), and whether that is good news. */
	change: number | null; good: boolean | null;
	/** One number for each stretch of the days. Empty for a figure of how things are now. */
	series: Array<number | null>;
	was_series: Array<number | null>;
	/** What it can be told apart by. */
	by: string[];
}
```

**`interface ReportDays`**<br>
The days that were counted.

```ts
interface ReportDays {
	from: string; to: string;
	/** How to say them: “last 30 days”, a term's name, or the dates; and the dates always. */
	words: string; dates: string;
	/** What they are held against, or null. */
	was: {
	  from: string;
	  to: string;
	  words: string;
	  stretches: Array<{ from: string; to: string; say: string }>;
	} | null;
	every: string;
	stretches: Array<{ from: string; to: string; label: string; say: string }>;
}
```

**`interface ReportPart`**<br>
Who or what a figure belongs to, the most first.

```ts
interface ReportPart {
	title: string; figure: string; unit: FigureUnit; by: string; by_label: string;
	rows: Array<{
		key: string | null; label: string; href: string | null; value: number | null; shown: string; share: number | null; was: number | null;
		was_shown: string | null; change: number | null; good: boolean | null
	}>;
	/** How many more there are, and what they come to (null for an average). */
	more: { count: number; value: number | null; shown: string | null } | null;
}
```

**`interface ReportNow`**<br>
A report worked out.

```ts
interface ReportNow {
	key: string; title: string; about: string; section: ReportSection; section_label: string;
	at: string;
	days: ReportDays;
	figures: FigureNow[];
	/** The figure that is drawn. */
	drawn: string | null;
	parts: ReportPart[];
	lists: Array<{
	  key: string;
	  title: string;
	  about: string;
	  columns: string[];
	  empty: string;
	  rows: Array<Array<{ text: string; href?: string; figure?: true }>>;
	  count: number;
	}>;
	/** What isn't counted yet, in words; null when everything is. */
	unfinished: string | null;
	/** What it can be narrowed to, and what it is now. */
	filters: Array<{
	  by: string;
	  label: string;
	  chosen: string | null;
	  options: Array<{ key: string; label: string }>;
	}>;
}
```

**`interface StaffReports`**<br>
The reports as one member of staff may see them (`ctx.core.reports(staffId)`).

```ts
interface StaffReports {
	/** What money is in. */
	currency: string;
	/** A number as this figure is written: “$1,200.00”. */
	write(figure: string, value: number | null): string;
	sections(): Array<{
	  key: ReportSection;
	  label: string;
	  icon: string;
	  reports: Array<{ key: string; title: string; about: string; words: string }>;
	}>;
	figures(): Array<{
		key: string; label: string; about: string; section: ReportSection; section_label: string; unit: FigureUnit; average: boolean;
		now: boolean; good: 'up' | 'down' | null; by: Array<{
		  key: string;
		  label: string;
		}>; report: string | null
	}>;
	/** The lists reports have, each by the report's full name and its own: `core.idle.idle`. */
	lists(): Array<{
	  key: string;
	  title: string;
	  about: string;
	  section: ReportSection;
	  report: string;
	}>;
	/** Null when there is no such report, or not for them. */
	report(key: string, ask?: ReportAsk): Promise<ReportNow | null>;
	/** A few figures over the same days. One they may not see is left out. */
	read(keys: string[], ask?: ReportAsk): Promise<{ days: ReportDays; figures: FigureNow[] }>;
	/** One of the lists, `top` rows of it. */
	list(key: string, ask?: ReportAsk): Promise<{
	  days: ReportDays;
	  list: ReportNow['lists'][number];
	} | null>;
	/** One figure by something. */
	part(figure: string, by: string, ask?: ReportAsk): Promise<{
	  days: ReportDays;
	  part: ReportPart;
	} | null>;
}
```

**`type WidgetSize`**<br>
The sizes a widget on Home comes in, small to large: 2, 3, 4, 6 and 12 of its twelve columns. A phone shows them one under another, the two smallest side by side.

```ts
type WidgetSize = 'sixth' | 'quarter' | 'third' | 'half' | 'full';
```

**`type WidgetGroup`**<br>
The heading a widget is under when somebody adds one: `general`, or a group of the menu.

```ts
type WidgetGroup = 'general' | MenuGroup;
```

**`interface WidgetRow`**<br>
One line of a widget's list. `when` is a time or a day in a column before the words, `ref` a number or code before them, `value` a figure at the right, `marks` lines under it that must not be missed, `print` a paper to print from the row.

```ts
interface WidgetRow {
	text: string; href?: string; ref?: string; when?: string; note?: string; value?: string;
	/** `status`: a booking's or an item's state (`out`, `overdue`, `in_service`), which picks the color it has everywhere. */
	badge?: {
	  text: string;
	  tone: 'ok' | 'info' | 'warn' | 'error';
	  status?: string;
	}; marks?: string[]; print?: { href: string; label: string }
}
```

**`interface WidgetBody`**<br>
What a widget shows, as data: the page draws it. Give what it has, and `empty` for when there is nothing.

```ts
interface WidgetBody {
	/** In place of the widget's own title: "Picking up tomorrow (3)". */
	title?: string;
	/** One figure, large. */
	number?: { value: string | number; hint?: string; tone?: 'ok' | 'warn' | 'error'; href?: string };
	/** Several figures side by side. */
	tiles?: Array<{
	  label: string;
	  value: string | number;
	  href?: string;
	  tone?: 'ok' | 'warn' | 'error';
	}>;
	rows?: WidgetRow[];
	/** Several lists, each with a heading and a color of its own. */
	parts?: Array<{
	  title: string;
	  tone: 'info' | 'warn' | 'error';
	  text?: string;
	  rows: WidgetRow[];
	  links?: Array<{ label: string; href: string; note?: string }>;
	}>;
	/** Figures over time (`over`), or one bar for each thing counted. */
	chart?: {
		items: Array<{
		  label: string;
		  value: number | null;
		  say?: string;
		  shown?: string;
		  href?: string;
		}>; over?: 'time'; unit?: string | [string, string]; whole?: number;
		/** The numbers are a figure's: money in cents, a percent, hours. Written so in place of `unit`. */
		figure?: { unit: FigureUnit; average?: boolean; currency: string };
		/** The days before, point for point, drawn quietly behind. */
		was?: { name: string; now: string; items: Array<{ value: number | null; say?: string }> };
		view?: 'line' | 'bars' | 'area';
	};
	/** Words: a line of prose, line breaks kept. */
	text?: string;
	/** What it says when there is nothing in it, with a place to start. */
	empty?: string;
	/** Where the rest is: links at its foot, the first one "View all". */
	links?: Array<{ label: string; href: string; print?: boolean }>;
	/** Nothing to say now: it leaves itself out of Home until there is, but stays where it was put. */
	away?: boolean;
}
```

**`interface WidgetContext`**<br>
What a widget is asked with. `choice` is the one of its `choices` this person picked, `rows` how many lines fit its size.

```ts
interface WidgetContext extends HookContext {
  staffId: number;
  staffRole: 'admin' | 'staff';
  can(permission: string): boolean;
  choice: string | null;
  rows: number;
}
```

**`interface HomeWidget`**<br>
Something a person can put on their Home ([opencinecheck.com/docs/counter/home](/docs/counter/home)). It is offered while the plugin is installed, to people who may open the plugin or hold `permission`. Each person places it once, in any of its `sizes` (the first is the usual one).

```ts
interface HomeWidget {
	/** Short and never changed: people's layouts name it. */
	key: string;
	/** May hold the program's words in braces: '{bookings} to invoice'. */
	title: string;
	/** One line for "Add a widget": what it shows. */
	about: string;
	group?: WidgetGroup;
	icon?: PluginIcon;
	sizes?: WidgetSize[];
	permission?: string;
	/** Views to choose from in its corner (Today, Tomorrow). The first is the usual one. */
	choices?: Array<{ key: string; label: string }>;
	/** It reads a lot (a chart over months): Home opens first and asks for it after, one at a time. */
	slow?: boolean;
	load(ctx: WidgetContext): Promise<WidgetBody | null> | WidgetBody | null;
}
```

**`interface Waiting`**<br>
Something waiting for the signed-in person (a request to approve): a count, a few words, and where to act.

```ts
interface Waiting { count: number; label: string; href: `/p/${string}` }
```

**`interface PersonKept`**<br>
Somebody whose details stay (the `keepsPerson` hook), and why, in a few words: "an unpaid invoice".

```ts
interface PersonKept { borrowerId: number; why: string }
```

**`interface StaffHold`**<br>
Something that still names somebody who leaves the staff (the `staffHolds` hook), as the page that removes them lists it.

```ts
interface StaffHold {
	/** The plugin's own short key: `staffLeaves` gets the ticked ones back by it. */
	key: string;
	/** How many, and what it is in a few words with that number in: "3 shifts a week". */
	count: number; label: string;
	/** `give`: goes to whoever is chosen, or is left without anyone. `end`: stopped (a link turned off). `look`: a
	 *  person has to decide; only listed, never handed to `staffLeaves`. */
	then: 'give' | 'end' | 'look';
	/** False: not ticked to begin with (last year's classes; a link others may use). */
	ticked?: boolean;
	/** One line more: what happens, or why to look first. */
	hint?: string;
	href?: `/p/${string}`;
}
```

**`interface StaffLeaver`**<br>
Who leaves (or left) the staff: their number, name, and the email they signed in with.

```ts
interface StaffLeaver { staffId: number; name: string; email: string }
```

**`interface StaffLeaves`**<br>
What is given on: who left, the ticked `keys` of this plugin, and who gets them (null: nobody for now).

```ts
interface StaffLeaves {
  staffId: number;
  name: string;
  email: string;
  to: { id: number; name: string } | null;
  keys: string[];
}
```

**`interface Bell`**<br>
The bell in the staff top bar (a notifications plugin's `bell` hook): how many unread notifications this person has and where they are read. The first installed plugin that answers is shown; none, no bell.

```ts
interface Bell { count: number; href: `/p/${string}`; label: string }
```

**`interface NotifyInput`**<br>
A notification a plugin asks for through `core.notify` ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Notifications"). Who: `staffIds`, or a `role` ("admin" for administrators, "staff" for everyone on staff). `title` is a short line (at most 140 characters), `href` a same-app path, `kind` a short key ("&lt;plugin id>.&lt;name>") each person can switch on or off. Nothing else: never a borrower's note or a person's details beyond what the title says.

```ts
interface NotifyInput {
  staffIds?: number[];
  role?: 'admin' | 'staff';
  title: string;
  href: string;
  kind: string;
}
```

**`PLUGIN_ICONS: string[]`**<br>
The icons a plugin may use (the app's own icon family; a plugin can't bring its own pictures).

**`type PluginIcon`**<br>
An icon a plugin may name.

```ts
type PluginIcon = (typeof PLUGIN_ICONS)[number];
```

**`interface BlockLink`**<br>
A link or button a plugin adds.

```ts
interface BlockLink {
	label: string; href: string; beside?: 'checkout' | 'checkin'; current?: boolean; count?: number; primary?: boolean; print?: boolean;
	/** For `listLinks`: words that stand beside the button, for what isn't a press ("It is on: next Monday, 10 AM"). */
	note?: string
}
```

**`type Cell`**<br>
A table cell: text, a number, or text with a link or a tone, `status` (a booking's or an item's state, `out` or `overdue`, drawn in the color it has everywhere: use it in place of a tone), and `note`, a quieter second line under it (a person's email under their name, so a narrow table keeps fewer columns). A table sorts by what its cells say, money, days and lengths of time included; `sort` is for a cell whose words don't say it ("Soon"): a number or words to sort by.

```ts
type Cell =
  | string
  | number
  | {
    text: string;
    href?: string;
    tone?: 'ok' | 'warn' | 'danger' | 'info';
    status?: string;
    /** Smaller, under the text; a line break starts a new line. */
    note?: string;
    sort?: string | number;
  };
```

**`interface RowAction`**<br>
A button on one row of a plugin's table.

```ts
interface RowAction {
	label: string; action: string; values: Record<string, string | number>; confirm?: string; tone?: 'danger'; name?: string
}
```

**`interface FieldBlock`**<br>
One field in a plugin's form.

```ts
interface FieldBlock {
	name: string;
	label: string;
	/** `file`: one upload (the form posts multipart); the action reads it as a `File` from `ctx.form`. Use `accept`. */
	type: 'text' | 'textarea' | 'number' | 'date' | 'datetime' | 'time' | 'email' | 'select' | 'checkbox' | 'hidden' | 'scan' | 'file';
	/** For `file`: the types offered, as the input's accept attribute ("application/pdf,image/*"). */
	accept?: string;
	/** For `file`: several files may be chosen at once; the action reads them all with `ctx.form.getAll(name)` (a field
	 *  left empty sends one empty file: skip files of size 0). They travel in one post, so say the server's total limit
	 *  in the hint (BODY_SIZE_LIMIT, `bodyLimitBytes` in src/lib/images.ts). */
	multiple?: boolean;
	value?: string | number | boolean;
	options?: Array<{ value: string | number; label: string }>;
	hint?: string;
	required?: boolean;
	min?: number;
	max?: number;
	/** A box that narrows the options as you type. Any menu past 40 choices has one; this asks for it on a shorter one. */
	search?: boolean;
	/** For `text`: words offered while somebody types (what was written here before). Any other text is taken too. */
	suggest?: string[];
	/** With `search`: list nobody until this many letters are typed (a kiosk shouldn't show the whole roster). */
	searchMin?: number;
	/** A follow-up: with JavaScript it shows only once the field named `field` has `value`; without JavaScript it always
	 *  shows (say in its hint when it applies), and the action ignores it when it doesn't. */
	showWhen?: { field: string; value: string };
	/** Don't add "(optional)" after the label: for one of two fields that together answer one question. */
	optionalText?: false;
	/** The label is read out but not drawn: for a small box beside a field that already names the thing (a position beside its tick). */
	hideLabel?: boolean;
	/** With the form's `folds` layout: each group is folded, with how many of its boxes are ticked. With its `groups` layout: fields with the same group sit together under it as a fieldset, so each label can be short ("Per day" under "Tripod"). */
	group?: string;
}
```

**`type Block`**<br>
One piece of a plugin's page. Data, not HTML: the core draws it, so a plugin's page works on a phone, in the dark and without JavaScript, and can't break another.

Its 63 lines are in the file.

**`KNOWN_BLOCKS: string[]`**<br>
Every block type the app draws (a block of any other type is left out of the page).

**`interface BlocksPage`**<br>
A whole page made of blocks.

```ts
interface BlocksPage {
	title: string; intro?: string; blocks: Block[]; up?: { label: string; href: string }
}
```

**`interface DocumentTable`**<br>
A business document as data (an invoice, a quote, a signed record): `ctx.core.document(spec)` turns it into a PDF with the program's letterhead, page numbers and type. The plugin never draws.

```ts
interface DocumentTable {
	columns: Array<{
		label: string; align?: 'left' | 'right'; width?: number; check?: true
	}>;
	/** One string per column; long text wraps, rows continue onto the next page under a repeated header. A row with small
	 *  lines under it, and a heading over the rows that follow, are written as DocumentRow and DocumentGroup. */
	rows: Array<string[] | DocumentRow | DocumentGroup>;
	/** Under the table, right: Subtotal, Tax (8.25%), Total… `strong` marks the one that matters. */
	totals?: Array<{ label: string; value: string; strong?: boolean }>;
	/** Empty boxes to write in by hand under the rows, down to the foot of the page: a form for the counter. */
	ruled?: true;
}
```

**`interface DocumentRow`**<br>
A row with more to say: small lines under its first words (the codes, what differs), or a piece inside the row above.

```ts
interface DocumentRow {
  cells: string[];
  /** Small, quiet lines under the first column that isn't a tick box. */
  sub?: string[];
  /** A piece of the kit above it: set in. */
  inside?: boolean;
}
```

**`interface DocumentGroup`**<br>
A heading over the rows that follow ("Camera"), with a figure at its right (3 pieces, $450.00). It stays with its first row, and is said again at the top of a page it runs onto.

```ts
interface DocumentGroup { group: string; value?: string }
```

**`interface DocumentPart`**<br>
One headed part of a report on paper.

```ts
interface DocumentPart {
	heading?: string;
	/** A quiet line or two under the heading. */
	text?: string;
	/** Words to read, in full ink, line by line as they are: an email, a note. */
	body?: string;
	/** What to write by hand ("Name", "Due back"): each with a line after it, two beside each other. */
	lines?: string[];
	/** Codes to scan, two beside each other, each with its name and what it does. */
	codes?: Array<{ code: string; label: string; says?: string }>;
	/** Numbers over time: `now` in the program's color, `was` (the days before) gray and dashed. `scale` is what stands at the
	 *  side, from the lowest to the highest, each with its words. */
	chart?: {
	  labels: string[];
	  now: Array<number | null>;
	  was?: Array<number | null>;
	  names?: { now: string; was: string };
	  scale: Array<{ at: number; label: string }>;
	};
	table?: DocumentTable;
}
```

**`interface DocumentSpec`**<br>
A business document as data. The core makes the PDF, so every document has the same letterhead.

Its 45 lines are in the file.

**`interface PluginFileOut`**<br>
A file a plugin hands out: text (CSV) or bytes (a PDF).

```ts
interface PluginFileOut {
	filename: string;
	/** One of text/csv, text/plain, text/calendar, application/json, application/xml, application/pdf, or a picture:
	 *  image/jpeg, image/png, image/webp (shown in the browser, never downloaded). application/octet-stream is any other file, always saved,
	 *  never opened. Anything else is sent as plain text. */
	type: string;
	body: string | Uint8Array;
	/** `long`: the file never changes at this address (its name carries a hash of its bytes), so browsers and caches may
	 *  keep it a year. Only for a public file that holds nothing about a person (a product photo). `private`: a staff
	 *  picture that never changes at its address (a damage photo by its id): only the signed-in browser may keep it, for
	 *  an hour, never a shared cache. Without either, nothing keeps a copy. */
	cache?: 'long' | 'private';
	/** For a staff file (`files`): it isn't there (a removed photo). The answer is a 404 with these words, and nothing
	 *  else of this answer is sent. */
	missing?: string;
}
```

**`interface BookingListPiece`**<br>
A piece on a booking's list: inside a kit, or the start of a line.

```ts
interface BookingListPiece {
	name: string;
	qty: number;
	/** The label codes it covers: on a pull list, a few that are on the shelf. */
	codes: string[];
	serial: string;
	/** What it is worth, all of the line together. Null when nothing says, or the program leaves values off lists. */
	value_cents: number | null;
}
```

**`interface BookingListRow`**<br>
One line of a booking's list.

```ts
interface BookingListRow extends BookingListPiece {
	kit: boolean;
	/** Counted stock: its pieces have no label each. */
	counted: boolean;
	/** Where it is kept, in the order to walk there. Only on a pull list. */
	where: string;
	/** What is in the kit. On a pull list only when every kit to choose from holds the same. */
	inside: BookingListPiece[];
	/** What to know about this line, in words: too few on the shelf and what comes back first, or pieces already back. */
	notes: string[];
}
```

**`interface BookingList`**<br>
One of a booking's lists (`core.bookingList`): what to get ready, what went out, what is still out, or all of what is booked.

```ts
interface BookingList {
	kind: 'pull' | 'out' | 'due' | 'booked';
	booking: {
	  id: number;
	  status: string;
	  borrower: string;
	  pickup_at: string;
	  return_at: string;
	  /** The booking's note, for staff. Printed on the pull list only. */
	  note?: string;
	};
	/** Past its return time with something still out. */
	late: boolean;
	/** What the gear is grouped by, in words ("Category"). */
	grouped_by: string;
	/** The groups in order, each A to Z. One group with an empty name when gear isn't grouped. */
	groups: Array<{ name: string; rows: BookingListRow[] }>;
	/** Whether that is the place it is kept. */
	by_location: boolean;
	/** How many pieces are on it, the ones inside kits included. On a pull list a kit counts as one. */
	pieces: number;
	/** On a checkout list: how many that are booked haven't gone out yet, a kit as one. 0 on the others. */
	to_go: number;
	/** How many of those are kits. */
	kits_to_go: number;
	/** What it is all worth, when the program keeps values and shows them on lists. */
	/** On a checkout list: how many of `pieces` are back already. */
	pieces_back?: number;
	/** What it is worth in cents; on a checkout list, what hasn't come back. */
	value_cents: number | null;
	/** False when something on it has no value kept, so `value_cents` is what the rest is worth. */
	value_complete: boolean;
}
```

**`interface EventGives`**<br>
One thing an event tells beside the record it is about: its key in the audit line's `data`, and what a person calls it.

```ts
interface EventGives { key: string; label: string }
```

**`interface CoreApi`**<br>
What a plugin may do with the core's records. Every write goes through the core's own checks and its audit log.

Its 494 lines are in the file.

**`interface GearColumn`**<br>
One of `gearColumns`. `as`: 'target' for a key (`m12`, `m12o3` with an option, `k5`), 'id' for a number whose kind is said by another column, 'json' for a list with `modelId`, `optionId`, `kitModelId`, `target` or `key` (a key), or `line` (a booking's line) in it. `kind` (with 'id') is that column and its word for each kind. `made` is a column that keeps the record's created_at. `add` is a count to add up, to at most `most`, where a table may have only one row of each.

```ts
interface GearColumn {
	table: string; column: string; as: 'target' | 'id' | 'json'; kind?: {
	  column: string;
	  model?: string;
	  kit_model?: string;
	}; made?: string;
	add?: { column: string; most?: number }
}
```

**`interface KitContent`**<br>
So many of one model, in a kit or missing from it.

```ts
interface KitContent { modelId: number; model: string; qty: number }
```

**`interface KitCheck`**<br>
A kit beside the list on its kind: what it lacks, and what is in it that isn't on the list.

```ts
interface KitCheck { matches: boolean; short: KitContent[]; extra: KitContent[] }
```

**`type ServiceStatusAnswer`**<br>
What `core.setServiceStatus` answers. `short`: live bookings of that model or kit type that can't be filled now.

```ts
type ServiceStatusAnswer =
	| { ok: true; changed: boolean; message: string; short: ShortBooking[] }
	| {
	  ok: false;
	  message: string;
	  /** The bookings that would be short (empty when refused for another reason). */
	  short: ShortBooking[];
	  /** It is out now: check it in first. */
	  out?: boolean;
	};
```

**`interface Shortage`**<br>
A line of a reserved booking that can't be filled with what there is. `soon`: its pickup is within a day.

```ts
interface Shortage {
	lineId: number; bookingId: number; borrowerId: number; borrower: string; what: string; needs: number; free: number; modelId: number | null; optionId: number | null;
	kitModelId: number | null; pickupAt: string; returnAt: string; soon: boolean;
}
```

**`interface OutPiece`**<br>
Something that is out: one item, or `qty` of a counted model (then `itemId` is null). `droppedAt`: left at the counter then, and not scanned in yet, so it isn't late.

```ts
interface OutPiece {
	bookingId: number; borrowerId: number; borrower: string; group: string; itemId: number | null; code: string; serial: string; modelId: number; name: string;
	categoryId: number | null; category: string | null; kit: string | null; kitCode: string | null; qty: number; outAt: string; dueAt: string; droppedAt: string | null
}
```

**`interface ShortBooking`**<br>
A booking that is short of gear, and by how much.

```ts
interface ShortBooking {
  bookingId: number;
  borrower: string;
  what: string;
  needs: number;
  free: number;
  pickupAt: string;
  returnAt: string;
}
```

**`interface PageContext`**<br>
What a plugin page gets. `terms` is the program's wording (borrower, booking…); `zone` its time zone.

```ts
interface PageContext {
	db: PluginDb; url: URL; settings: Record<string, unknown>; staffId: number; staffRole: 'admin' | 'staff'; terms: Record<string, string>;
	zone: string; now: Date; rowsAtATime?: number; core: CoreApi; can?: (permission: string) => boolean; kiosk?: string | null;
	program?: string;
	/** The record whose page a part's form was pressed on (`recordParts`): answer with a message, and the person stays there. */
	record?: PartOf
}
```

**`interface KioskMode`**<br>
One thing a plugin can show on a kiosk (the Kiosks plugin asks what each kiosk shows from these): a check-in screen, a sign page, a rental counter. Plain data, read even while the plugin is uninstalled (the choice is shown grayed with "Install … to use this"); only `choose.options` runs, and only while it is installed.

```ts
interface KioskMode {
	/** Letters, digits and dashes, unique in this plugin. */
	key: string;
	/** What a person presses on the start screen ("Rent gear"). */
	label: string;
	/** One or two plain sentences: what someone does there and what happens. For the administrator (the setup page). */
	description: string;
	/** One short line written to the customer, under the button on the start screen ("Pick your dates, choose gear,
	 *  see the price and book"). Left out: the button shows its label alone, never `description`. */
	prompt?: string;
	/** The page it opens: one of this plugin's `kiosk: true` pages, `/p/<id>/<page>`. */
	path: `/p/${string}`;
	/** More of this plugin's kiosk pages the same choice moves between (find your name, then sign). */
	also?: Array<`/p/${string}`>;
	icon?: PluginIcon;
	/** Other plugins it needs installed too, by id ("pricing"). */
	needs?: string[];
	/** One thing to pick when a kiosk is set up (which lab): `param` is added to `path` with the picked value. */
	choose?: {
	  label: string;
	  param: string;
	  options(ctx: HookContext): Array<{
	    value: string | number;
	    label: string;
	  }> | Promise<Array<{ value: string | number; label: string }>>;
	};
	/** Installed, but nothing to do there yet (no gear has a day rate): why, in words for the setup page, or null when
	 *  it can show. Asked only while ready; a choice it blocks is left off the start screen. */
	unavailable?(ctx: HookContext): string | null | Promise<string | null>;
}
```

**`interface KioskOffer`**<br>
A kiosk choice as `core.kioskModes()` answers it: every bundled or uploaded plugin's, installed or not.

```ts
interface KioskOffer {
	plugin: string;
	pluginName: string;
	key: string;
	label: string;
	description: string;
	/** The customer's short line (`prompt`), or '' when the plugin gave none. */
	prompt: string;
	path: string;
	also: string[];
	icon: PluginIcon;
	/** Ready, but `unavailable` says why it can't show now; null when it can. */
	blocked: string | null;
	/** The plugin and everything in `needs` are installed. */
	ready: boolean;
	/** What to install first, by name (the plugin itself first when it is off). Empty when ready. */
	missing: string[];
	/** With `choose`: its label, parameter and the options now (empty while not ready). */
	choose: { label: string; param: string; options: Array<{ value: string; label: string }> } | null;
}
```

**`interface BusyTime`**<br>
A time somebody on staff is taken, as the service `busy` answers it (`{ from, to }`, two instants): a shift, a delivery, a trip, time off. `off` is for days they are away altogether. Never why. A plugin that plans people asks every other one.

```ts
interface BusyTime {
  staffId: number;
  start: string;
  end: string;
  /** In a few words: "Counter", "Drives the Sprinter". */
  what: string;
  off?: boolean;
  bookingId?: number;
  href?: string;
}
```

**`interface PluginPage`**<br>
A plugin's page for staff: what it shows and what its forms do.

```ts
interface PluginPage {
	/** Optional page title (for the tab and the heading the core draws nothing of: the page draws its own). */
	load?(ctx: PageContext): Record<string, unknown> | BlocksPage | Promise<Record<string, unknown> | BlocksPage>;
	/** The blocks a `later` block stands for (a chart), asked for after the page has opened; null for an id it doesn't
	 *  have. The same people as the page, the same address in `ctx.url`. Charts and text, no forms. */
	later?(ctx: PageContext, id: string): Block[] | null | Promise<Block[] | null>;
	/** This page shows one record, the one whose number is `id` in its address: its `kind`, as the activity record says
	 *  it ("invoice"), and its `name` in a sentence ("An invoice"). Other plugins may then put links on it
	 *  (`aboutLinks`) and find it (`core.recordPages`). `named` says what some of them are called, by their ids ("Quote
	 *  Q-2026-0001", "Westside Expendables"), for lists that point at them; one that isn't there is left out. */
	record?: {
	  kind: string;
	  name: string;
	  named?(ctx: Pick<HookContext, 'db'>, ids: number[]): Promise<Array<{
	    id: number;
	    name: string;
	  }>>;
	};
	/** Only administrators may open it (and post to it). */
	admin?: boolean;
	/** Staff may lock a browser to this page as a kiosk (a check-in screen by a door): menu hidden, password to leave. */
	kiosk?: boolean;
	/** With `kiosk`: the other kiosk pages a lock on this page also opens (a start screen and the choices it leads to).
	 *  Each answer must itself be a `kiosk: true` page of an installed plugin, `/p/<id>/<page>` with an optional query,
	 *  or it is left out; at most 20. Asked on every request of a locked browser: keep it quick. */
	kioskPaths?(ctx: {
	  db: PluginDb;
	  url: URL;
	  settings: Record<string, unknown>;
	  core: CoreApi;
	  now: Date;
	}): string[] | Promise<string[]>;
	/** Actions on this page only administrators may use (approve, edit someone else's hours). Checked by the core. */
	adminActions?: string[];
	/** The permission that opens this page, one of this plugin's (`<id>.…`, see `Plugin.permissions`). Left out:
	 *  `<id>.admin` for an `admin` page, else `<id>.use`. Checked by the core (opencinecheck.com/docs/settings/roles). */
	permission?: string;
	/** Return `{ redirect: '/somewhere' }` to send the browser on (a same-app path only). */
	actions?: Record<string, (ctx: PageContext & { form: FormData }) => Record<string, unknown> | Promise<Record<string, unknown>>>;
}
```

**`interface EmailAttachment`**<br>
A file sent with an email (an invoice's PDF). At most 3, 5 MB together; the type is from a fixed list.

```ts
interface EmailAttachment {
  filename: string;
  type: 'application/pdf' | 'text/csv' | 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  content: Uint8Array;
}
```

**`interface OutgoingEmail`**<br>
An email for a plugin that delivers mail.

```ts
interface OutgoingEmail {
  to: string;
  from: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  attachments?: EmailAttachment[];
}
```

**`interface AutoEmail`**<br>
An email a plugin sends by itself. Settings → Email → Automatic emails lists every one, with a switch and its words to change. Its moment is also an event ("&lt;plugin id>.&lt;key>") that Webhooks passes on, whether the email is on or off. Send it with `core.autoEmail('<plugin id>.<key>', …)`, never with `sendEmail`, which is for a button a person presses.

```ts
interface AutoEmail {
	/** Lower-case letters, digits and _: "overdue". */
	key: string;
	label: string;
	/** What makes it go, in words: "Gear is still out after its return time". */
	when: string;
	/** Who gets it, in words: "The borrower". */
	to: string;
	/** Our words, with {{placeholders}}. "booking" and "gear" are put in the program's own words. */
	subject: string;
	body: string;
	/** What may stand in the words. {{business}} is always there. */
	placeholders: Array<{ key: string; label: string }>;
	/** Off until somebody turns it on. On when not said. */
	on?: boolean;
	/** The plugin's own yes-or-no setting that is its switch (several emails may share one). Leave it out: the list keeps the switch. */
	setting?: string;
	/** What stops working while it is off, said beside its switch: "Nobody can sign in to their account without it." */
	without?: string;
	/** The event that already means this moment ("waitlist.free"): the plugin says it itself, and none is added. */
	event?: string;
	/** The heading it is listed under. The plugin's name when not said. */
	group?: string;
}
```

**`interface AutoEmailRow`**<br>
An automatic email as it stands now: what the list shows.

```ts
interface AutoEmailRow {
	id: string; /** Null for the core's. */ plugin: string | null; plugin_name: string; /** The heading it is listed under. */ group: string; label: string; when: string; to: string; on: boolean; without: string | null;
	subject: string; body: string; /** Somebody wrote their own words. */ custom: boolean; placeholders: Array<{
	  key: string;
	  label: string;
	}>; /** The event Webhooks calls it by. */ event: string;
}
```

**`interface EmailLogRow`**<br>
A line of the email log.

```ts
interface EmailLogRow {
	id: number; at: string; kind: string; to_email: string; subject: string; status: 'sent' | 'failed' | 'waiting' | 'unsure' | 'stopped';
	/** It went and came back: `bounced`, or `spam` when somebody marked it as such. Empty for the rest. The reason is in `error`. */
	came_back?: '' | 'bounced' | 'spam';
	error: string; tries: number; next_at: string | null; booking_id: number | null; can_send_again: boolean
}
```

**`interface CameBack`**<br>
An email the service that sends it says came back (`core.emailCameBack`).

```ts
interface CameBack {
	/** Your plugin's id: only what was sent through it is looked at. */
	via: string;
	/** Who it went to. */
	to: string;
	/** The number your `send` answered with, when the service gives it back. */
	id?: string;
	/** Its subject, to find it by when the number doesn't fit. */
	subject?: string;
	/** Somebody marked it as spam. */
	spam?: boolean;
	/** Why, in the service's words. */
	why?: string;
}
```

**`interface AutoEmailInput`**<br>
What an automatic email is sent with.

```ts
interface AutoEmailInput {
	/** The address, or a few. '' when there is none: the event is raised all the same. */
	to: string | string[];
	/** What it is about, so it is said and sent once: "12:2026-12-01T09:00:00Z". Leave it out for one that may go again. */
	once?: string;
	/** What each placeholder says. A function is asked only when the email is written. */
	values: Record<string, string> | (() => Promise<Record<string, string>>);
	attachments?: EmailAttachment[] | (() => Promise<EmailAttachment[]>);
	bookingId?: number | null;
	/** The record the event is about, when it isn't the booking. */
	about?: { entity: string; id: number };
	/** More for the event: ids, counts and short codes only, never a name or an address. */
	data?: Record<string, number | string | boolean>;
	/** Worth sending until then: a reminder of a time that has passed is given up. */
	until?: Date;
	/** It holds a link that signs somebody in: kept encrypted while it waits, and gone as soon as it isn't. */
	secret?: boolean;
	/** What the email log calls it. The id when not said. */
	kind?: string;
}
```

**`interface AutoEmailAnswer`**<br>
What became of it: written and on its way, said and sent before, taken over by a plugin, or why no email goes.

```ts
interface AutoEmailAnswer {
	did: 'queued' | 'before' | 'taken' | 'off' | 'no_address' | 'email_off' | 'refused' | 'unknown'; first: boolean; message?: string
}
```

**`interface AutoEmailEvent`**<br>
An automatic email a plugin may take over (`hooks.autoEmail`).

```ts
interface AutoEmailEvent {
	id: string; label: string; on: boolean; first: boolean; to: string[]; subject: string; text: string; attachments: EmailAttachment[];
	bookingId: number | null; data: Record<string, unknown>; secret: boolean
}
```

**`type EmailResult`**<br>
Sent, or why not, in words for the list under Settings → Email.

```ts
type EmailResult = { ok: true; id?: string } | {
	ok: false; error: string;
	/** Nothing went out, and another try later may work (busy, down, a key it refused): the program keeps the email and tries again. */
	later?: boolean;
	/** It may have gone (no answer came back): never tried again by itself. */
	unsure?: boolean;
	/** Said by `core.sendEmail`: it is kept, and sent by itself once it can be. */
	waiting?: boolean;
};
```

**`interface EmailProvider`**<br>
A way to send email (Postmark, EmailIt). Chosen under Settings → Email; only one sends at a time.

```ts
interface EmailProvider {
	/** Shown in Settings → Email ("Postmark"). */
	label: string;
	/** Why it can't send yet (no key), or null. Read with the plugin's settings. */
	ready(settings: Record<string, unknown>): string | null;
	/** Whether the service is set to tell the program which emails came back. Settings → Email says so either way. Left
	 *  out for a way that can't: the notice then comes to the From address as an email. */
	cameBack?(settings: Record<string, unknown>): boolean;
	send(ctx: {
	  settings: Record<string, unknown>;
	  fetch: typeof fetch;
	  db: PluginDb;
	  core: CoreApi;
	}, msg: OutgoingEmail): Promise<EmailResult>;
}
```

**`interface SignInRequest`**<br>
What the core asks a sign-in provider to start (the state, nonce and PKCE challenge are the core's).

```ts
interface SignInRequest {
  redirectUri: string;
  state: string;
  nonce: string;
  challenge: string;
  purpose: SignInPurpose;
}
```

**`type SignInPurpose`**<br>
What somebody goes to the other service for: to sign in, to connect the program's one mailbox (an administrator), or to connect a mailbox of their own (`own-mail`), which another plugin keeps (`hooks.ownMailConnected`).

```ts
type SignInPurpose = 'signin' | 'mailbox' | 'own-mail';
```

**`type SignInResult`**<br>
Who the other service says this is, or why it can't say.

```ts
type SignInResult =
  | {
    ok: true;
    email: string;
    name?: string;
    /** For `own-mail`: the lasting key to that person's mail. */
    refresh?: string;
  }
  | { ok: false; error: string };
```

**`interface SignInProvider`**<br>
Staff sign in with an outside account (Google Workspace, Microsoft Entra). Only an existing staff account with the same email is signed in; nobody is made an account by signing in.

```ts
interface SignInProvider {
	/** "Google" on the button "Sign in with Google". */
	label: string;
	/** Why it can't be used yet (no client id), or null. */
	ready(settings: Record<string, unknown>): string | null;
	/** Where to send the person. `purpose: 'mailbox'` also asks for mail access (an administrator connecting one), and so
	 *  does `own-mail` (anybody on the staff, their own). */
	authorizeUrl(settings: Record<string, unknown>, r: SignInRequest): string;
	/** Exchange the code from the provider's own server and say whose account it is (checked: issuer, audience,
	 *  expiry, nonce, the organization). For 'mailbox' the plugin also keeps the mailbox's offline token itself. */
	finish(
		ctx: {
		  settings: Record<string, unknown>;
		  fetch: typeof fetch;
		  db: PluginDb;
		  core: CoreApi;
		  staffId: number | null;
		},
		r: { code: string; redirectUri: string; nonce: string; verifier: string; purpose: SignInPurpose }
	): Promise<SignInResult>;
}
```

**`interface MailServer`**<br>
A mail server and how the connection to it is protected.

```ts
interface MailServer { host: string; port: number; secure: 'tls' | 'starttls' | 'none' }
```

**`interface OwnMailProvider`**<br>
Lets each person reach their own mail through this service, over the ways mail programs use. The plugin only knows the way; a plugin with a mail page keeps whose mailbox it is and reads it (Mailboxes).

```ts
interface OwnMailProvider {
	/** "Gmail" on the button that connects one. */
	label: string;
	/** Why nobody can connect one yet, or null. */
	ready(settings: Record<string, unknown>): string | null;
	imap: MailServer; smtp: MailServer;
	/** What is sent through it lands in the Sent folder by itself. */
	keepsSent: boolean;
	/** A short-lived key from the lasting one, and a new lasting one when the service gave one. */
	token(ctx: {
	  settings: Record<string, unknown>;
	  fetch: typeof fetch;
	}, refresh: string): Promise<{ token: string; refresh?: string } | { token: null; refused: boolean }>;
}
```

**`interface OwnMailWay`**<br>
A service people can connect their own mailbox through, as `core.ownMail` lists it.

```ts
interface OwnMailWay extends Pick<OwnMailProvider, 'label' | 'imap' | 'smtp' | 'keepsSent'> {
  id: string;
  /** Why it can't be used yet, or null. */
  problem: string | null;
}
```

**`interface InboxMessage`**<br>
One email from a connected mailbox, as plain text.

```ts
interface InboxMessage { id: string; from: string; subject: string; at: string; text: string }
```

**`interface InboxProvider`**<br>
A mailbox the program can read (the AI helper's inbox).

```ts
interface InboxProvider {
	label: string;
	/** Why it can't be read yet (not connected), or null. */
	ready(ctx: {
	  settings: Record<string, unknown>;
	  db: PluginDb;
	  core: CoreApi;
	}): Promise<string | null>;
	/** The newest messages in the inbox, at most `max`. */
	list(ctx: {
	  settings: Record<string, unknown>;
	  fetch: typeof fetch;
	  db: PluginDb;
	  core: CoreApi;
	}, o: { max: number }): Promise<InboxMessage[]>;
}
```

**`interface PublicContext`**<br>
What a public page or an incoming endpoint gets: no one is signed in. `rest` is the address after its key.

```ts
interface PublicContext {
	db: PluginDb; core: CoreApi; settings: Record<string, unknown>; url: URL; rest: string; now: Date; zone: string; terms: Record<string, string>; program: string;
	/** This plugin's own cookies on this browser (public pages and their actions only): a cart's token, say. Names are
	 *  letters, digits and _ (at most 30); the core stores them as `pc_<plugin>_<name>`, httpOnly, SameSite Lax, Secure on
	 *  https, for `/pub/<plugin>/` only (for the whole site when the plugin has short addresses). A value is at most 200 characters of letters, digits, `-` and `_`. Never put
	 *  anything about a person in one: keep a random token and look it up. */
	cookies?: {
	  get(name: string): string | null;
	  set(name: string, value: string, days: number): void;
	  delete(name: string): void;
	};
	/** The visitor's network as a key to count with (public pages, their actions and public files): an HMAC of the
	 *  address with the server's secret, 32 hex characters, never the address itself. For a plugin's own limits per
	 *  network (sign-in emails asked for from one place). */
	network?: string;
	/** Somebody of the staff is looking (a public page's `load` only): their look is no visitor's. Never who. */
	staff?: boolean;
}
```

**`interface PublicHead`**<br>
What a public page that opts into search (`index: true`) says about itself in the page's head. Text only; the core escapes all of it and caps the lengths.

```ts
interface PublicHead {
	/** The page's title, before " • <name>" (at most 70 characters are kept). The name is the one on top of the page, so
	 *  leave it out here. */
	title?: string;
	/** The meta description search engines show (at most 300 characters). */
	description?: string;
	/** The page's own address, a path inside this plugin's public pages (`/pub/<id>/…`, no query): made absolute with
	 *  ORIGIN for the canonical link and og:url. Left out: no canonical link. */
	canonical?: string;
	/** A picture for link previews (og:image): a path inside this plugin's public files (`/pub/<id>/files/…`). */
	image?: string;
	/** og:type: `website` (default) or `product`. */
	type?: 'website' | 'product';
	/** Structured data (schema.org) as plain objects, each written as a `<script type="application/ld+json">` data
	 *  block with `<`, `>`, `&` and line separators escaped (never executed, so the CSP holds). At most 20. */
	jsonLd?: Array<Record<string, unknown>>;
	/** The name and home the page's top bar shows in place of the program's (a shop's own name, linking to its home): a
	 *  path inside this plugin's public pages. The program's name stays in the footer. */
	brand?: { name: string; href: string };
	/** This one page stays out of search even on an indexable key (an empty search, a page of nothing). */
	noindex?: boolean;
}
```

**`interface PublicPage`**<br>
A page anyone can open without signing in, at /pub/&lt;id>/&lt;key>/&lt;rest>: a borrower's invoice with Pay buttons. Its address must carry its own proof (a long random token in `rest`); the core rate-limits it. Blocks only.

```ts
interface PublicPage {
	/** A shop window, not a private link: the page may be indexed by search engines (no `noindex`), its address needs
	 *  no token, and its load may return `head` (see PublicHead). Only for what is public by design (a catalog, an
	 *  about page): never anything about a person or a booking. Rate-limited more loosely than private pages. */
	index?: boolean;
	/** Answer `{ missing: 'what to say' }` for an address that leads nowhere (a made-up token): a 404 with those words.
	 *  Answer `{ redirect: '/pub/<this id>/…' }` to send the browser on to another of this plugin's own public pages
	 *  (a signed-in portal's sign-in page, a one-time handoff that has just set a cookie); anything else is an error.
	 *  `staffBack` is the staff page this one belongs to: said to signed-in staff only, in a line above the page.
	 */
	load(ctx: PublicContext): ((BlocksPage | Record<string, unknown>) & {
	  head?: PublicHead;
	  staffBack?: { label: string; href: string };
	})
		| { missing: string }
		| { redirect: string }
		| Promise<((BlocksPage | Record<string, unknown>) & {
		  head?: PublicHead;
		  staffBack?: { label: string; href: string };
		}) | { missing: string } | { redirect: string }>;
	actions?: Record<string, (ctx: PublicContext & { form: FormData }) => Record<string, unknown> | Promise<Record<string, unknown>>>;
}
```

**`interface IncomingAnswer`**<br>
A post from another service (a payment provider's confirmation, inbound mail) at /in/&lt;id>/&lt;key>. The raw body and headers come in, so it can check the sender's signature first; answer with a status. Rate-limited, no sign-in.

```ts
interface IncomingAnswer {
	status: number; body?: string; type?: string; location?: string
}
```

**`type IncomingHandler`**<br>
Answers a post from another service at /in/&lt;plugin>/&lt;key>. Nobody is signed in: the handler checks the sender's signature itself.

```ts
type IncomingHandler =
  | (ctx: PublicContext & {
    method: string;
    body: string;
    headers: Record<string, string>;
  }) => Promise<IncomingAnswer>
  | IncomingAnswer;
```

**`interface PaymentRequest`**<br>
`reference` is this invoice's own proof (from its secret link): the provider keeps it with the payment and hands it back, so an event about some other checkout on the same account never pays this invoice.

```ts
interface PaymentRequest {
	invoiceId: number; number: string; amountCents: number; currency: string; description: string; email: string; returnUrl: string;
	cancelUrl: string; reference: string; until?: Date
}
```

**`interface PaymentProvider`**<br>
A way to pay an invoice (Stripe, PayPal). The money goes to the administrator's own account.

```ts
interface PaymentProvider {
	label: string;
	ready(settings: Record<string, unknown>): string | null;
	/** Start paying: answer the provider's page to send the borrower to. Marked paid only by `incoming`, once the
	 *  provider confirms, through `ctx.core.paymentReceived`. */
	start(ctx: {
	  settings: Record<string, unknown>;
	  fetch: typeof fetch;
	  core: CoreApi;
	}, p: PaymentRequest): Promise<{ ok: true; url: string } | { ok: false; error: string }>;
}
```

**`interface PaymentEvent`**<br>
A confirmed payment, passed to every plugin's `paymentReceived` (Pricing records it once per provider reference).

```ts
interface PaymentEvent {
	invoiceId: number; amountCents: number; currency: string; provider: string; providerRef: string; reference: string
}
```

**`RECORD_KINDS = ['model', 'kit_model', 'item', 'borrower'] as const`**<br>
A record a plugin can add fields to.

**`type RecordKind`**<br>
A kind of record that can have more fields.

```ts
type RecordKind = (typeof RECORD_KINDS)[number];
```

**`interface FoundPicture`**<br>
One picture a search found, for `pictureSearch`: the page it is on, the whole picture, a small one to show first (or nothing) and its size when the search says. Https addresses; an http one is asked for over https.

```ts
interface FoundPicture {
  title: string;
  page: string;
  image: string;
  thumb?: string;
  w?: number;
  h?: number;
}
```

**`interface PictureAnswer`**<br>
What a picture search found, or why it couldn't look.

```ts
interface PictureAnswer { from: string; results?: FoundPicture[]; problem?: string }
```

**`interface PictureLink`**<br>
A link to a picture and what became of it, for `core.pictureLinks`. One of `model_id` and `kit_model_id` is null.

```ts
interface PictureLink {
  id: number;
  model_id: number | null;
  kit_model_id: number | null;
  name: string;
  url: string;
  site: string;
  state: 'waiting' | 'done' | 'failed';
  why: string;
  site_allowed: boolean;
  created_at: string;
}
```

**`interface GearPicture`**<br>
A picture on a model or a kit model, for `core.gearPictures`. The first is the main one.

```ts
interface GearPicture {
  id: number;
  src: string;
  alt: string;
  w: number;
  h: number;
  from: string;
  from_url: string;
}
```

**`type PictureOf`**<br>
The gear a picture is for.

```ts
type PictureOf = { modelId: number } | { kitModelId: number };
```

**`interface ModelPicture`**<br>
A model's main picture, as `core.modelPictures` answers it. `src` is an address on this site.

```ts
interface ModelPicture {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** How many pictures the model has (the gallery on its page). */
  count?: number;
}
```

**`interface ModelPictures`**<br>
`core.modelPictures`' answer: the main picture of each model and kit model that has one, by id.

```ts
interface ModelPictures {
  models: Record<number, ModelPicture>;
  kitModels: Record<number, ModelPicture>;
}
```

**`interface RecordField`**<br>
A field a plugin adds to a record. The core draws it, saves it, and puts it in the spreadsheet and the API.

```ts
interface RecordField {
	/** Letters, digits and underscores; the sheet's column is this key. */
	key: string;
	on: RecordKind[];
	label: string;
	/** `money`: typed as 25.00, kept as whole cents. `number`: a whole number. `date`: a day, kept as 2026-07-29.
	 *  `yesno`: a tick. */
	type: 'money' | 'number' | 'text' | 'date' | 'yesno' | 'select';
	/** For `yesno`: it starts on. A record nobody changed reads as yes and has no row; taking the tick off keeps '0'. So your
	 *  own SQL reads a missing row as yes. */
	default?: boolean;
	options?: Array<{ value: string; label: string }>;
	hint?: string;
	/** Shown after the label in brackets: the value of this plugin setting (`currency` → "Day rate (USD)"). */
	unitSetting?: string;
	/** Other headings a spreadsheet may have for it ("daily rate"), read as this field. */
	aliases?: string[];
	min?: number;
	max?: number;
	/** Only administrators change it (anyone on staff sees it). */
	admin?: boolean;
	/** For `text`: a box of several lines, for words people read (a description). `max` is then the most characters, up to 4,000. */
	long?: boolean;
	/** Only staff with this right see it at all (`profit.use`): on the record, in the list, in bulk edit and in the spreadsheet. */
	permission?: string;
	/** A column in the record's list. */
	column?: boolean;
}
```

**`interface SiteLink`**<br>
A link in the menu on top of the home page and of a plugin's own short addresses (`siteMenu`). `end`: at the far end, where people look for a cart and their account. `count` shows beside it ("Cart 2"). `signIn`: this is where a visitor signs in, so the page needn't offer the staff sign-in in its place. `drawer`: a press on it slides that page in over the one somebody is on, so a cart can be looked at without leaving the gear; without JavaScript it opens the page. The page's component is then given `drawer`, to draw itself narrow.

```ts
interface SiteLink {
  label: string;
  href: string;
  end?: boolean;
  count?: number;
  signIn?: boolean;
  drawer?: boolean;
}
```

**`interface HomePicture`**<br>
A picture on the home page: an address under `/pictures/` or this plugin's own public files.

```ts
interface HomePicture { src: string; alt: string; w: number; h: number }
```

**`interface HomeCard`**<br>
One card: a name, with a page to open, a line of words, a short note ("$45.00 a day") and up to four pictures.

```ts
interface HomeCard {
  title: string;
  href?: string;
  text?: string;
  note?: string;
  pictures?: HomePicture[];
}
```

**`interface HomeSection`**<br>
A titled group on the home page: `cards` (at most 6) for things worth reading about, `tiles` (at most 12) for ways in.

```ts
interface HomeSection {
  title: string;
  text?: string;
  look?: 'cards' | 'tiles';
  items: HomeCard[];
  more?: { label: string; href: string };
}
```

**`interface HomePart`**<br>
What a plugin adds to the program's home page (`home`). Everything is optional; the core draws it, cuts what is too long and drops a link that leaves the site or leads to a staff page.

```ts
interface HomePart {
	/** A pick-up and return date form: it opens `href` with `?from=…&to=…`. The first plugin's is shown. */
	dates?: {
	  href: string;
	  title?: string;
	  hint?: string;
	  button?: string;
	  today: string;
	  from?: string;
	  to?: string;
	};
	sections?: HomeSection[];
	/** Exactly three steps in place of the core's ("How it works"). An administrator's own words come before either. */
	steps?: Array<{ title: string; text: string }>;
	/** The program's front in this plugin's own words, until an administrator writes theirs: a headline, a line under
	 *  it, and the name on top when it isn't the program's. */
	intro?: { headline?: string; words?: string; name?: string };
	/** Where to find it, until an administrator gives an address. */
	places?: Array<{ name: string; lines: string[]; phone?: string }>;
	/** Opening hours, beside the address: whether it is open now, a row a day, and days it is closed soon. */
	hours?: {
	  now?: string;
	  rows: Array<{
	    label: string;
	    value: string;
	    /** Today's row: it stands out. */
	    today?: boolean;
	  }>;
	  notes?: string[];
	};
}
```

**`interface Plugin`**<br>
A plugin. Only the first five are needed; every hook is optional and does nothing while the plugin is off. [src/lib/plugin-api.md](/docs/developers/plugin-contract) explains each.

Its 306 lines are in the file.

**`interface GroupField`**<br>
A choice that means something for a whole group of people (a class), shown where groups are.

```ts
interface GroupField { label: string; hint: string; names: string[] }
```

**`interface PriceAsk`**<br>
A booking being made, for `bookingPrice`: everything on its list, with how many are chosen (0 for none).

```ts
interface PriceAsk {
	borrowerId: number | null; pickupAt: Date; returnAt: Date;
	gear: Array<{
	  key: string;
	  name: string;
	  modelId?: number;
	  kitModelId?: number;
	  /** A gear set (`gearSets`), by its plugin's id. */
	  setId?: number;
	  qty: number;
	}>
}
```

**`interface BookingPrice`**<br>
Words ready to show: `rates` by the gear's key ("$45.00 a day"), `total` ("$312.00", null while nothing is chosen or priced), `text` beside it ("for 3 days, with tax ($24.00)", or why there is no total) and a note (which price list).

```ts
interface BookingPrice {
  rates: Record<string, string>;
  total: string | null;
  text: string;
  note: string;
}
```

**`interface ApiParam`**<br>
A parameter of an API address, for its check and its description.

```ts
interface ApiParam {
  name: string;
  type: 'integer' | 'string';
  description: string;
  required?: boolean;
  format?: 'date-time' | 'date';
  values?: readonly string[];
}
```

**`interface ApiRoute`**<br>
One address of the API, said once: how it is reached, who may use it and what it takes and answers.

Its 44 lines are in the file.

**`interface ApiScope`**<br>
What a key may do, ticked when it is made. `permission`: what a person signed in from an app needs for the same.

```ts
interface ApiScope {
	key: string; label: string; hint: string; permission?: string;
	/** The part of the left bar it is about, in words. The program fills it in. */
	area?: string
}
```

**`interface ApiCall`**<br>
One request, already let in. `may` asks for a finer scope inside a route; `by` is who did it, for `core.audit`.

```ts
interface ApiCall {
	id: number | null; query: URLSearchParams; body: string; may(scope: string): boolean; by: Record<string, number | boolean>;
	can?(permission: string): boolean; headers?: Record<string, string>; network?: string;
	site?: { origin: string; origins: readonly string[] }
}
```

**`interface Operation`**<br>
Something the program can be asked to do (`core.operations`). `input` and `output` are JSON Schemas with nothing left to look up. `area` is the part of the program it is about; `undoes` says it takes away or changes what was there.

```ts
interface Operation {
	op: string; summary: string; description: string; area: string; plugin?: string; writes: boolean; undoes: boolean; outside?: true;
	allowed(can: (permission: string) => boolean): boolean; input: Record<string, unknown>; output: Record<string, unknown>
}
```

**`interface ApiPerson`**<br>
A person signed in from an app: what they may do is asked again on every request.

```ts
interface ApiPerson {
  id: number;
  name: string;
  role: string;
  device: string;
  session: string;
  permissions: readonly string[];
  can(permission: string): boolean;
}
```

**`interface ApiParts`**<br>
What installed plugins add to the API. `off`: the addresses of plugins that aren't installed, so a refusal can say so.

```ts
interface ApiParts {
	routes: Array<Omit<ApiRoute, 'run'> & { plugin: string }>;
	scopes: ApiScope[];
	schemas: Record<string, Record<string, unknown>>;
	off: Array<{ method: string; path: string; plugin: string }>;
}
```

**`interface ApiHost`**<br>
What the core hands the plugin that answers the API, beside a hook's context.

```ts
interface ApiHost {
	origin: string;
	/** Who a valid app token signs in (`ctx.staffId` is them too), or null. */
	person: ApiPerson | null;
	/** Run a route another plugin added, with that plugin's own settings. */
	runPart(op: string, call: ApiCall): Promise<ApiAnswer>;
	/** Exchange a code from "Connect a phone" for a token, once. Null when the code is wrong, used or too old. */
	connect(code: string, device: string): Promise<{
	  token: string;
	  expires: Date;
	  person: ApiPerson;
	} | null>;
	/** Sign this app out. */
	signOut(): Promise<void>;
}
```

**`interface ApiRequest`**<br>
A request to /api/v1/&lt;path>. `path` is what follows /api/v1/ (no leading slash); `body` at most 1 MB of text.

```ts
interface ApiRequest {
	method: string; path: string; query: URLSearchParams; headers: Record<string, string>; body: string; network: string
}
```

**`interface ApiAnswer`**<br>
The answer: a status and a JSON body. Leave `json` undefined for an answer with no body. `headers` may only carry `allow`, `retry-after`, `www-authenticate`, `x-ratelimit-*`, `vary` and those that let another site's page read it (`access-control-*`).

```ts
interface ApiAnswer { status: number; json: unknown; headers?: Record<string, string> }
```

**`type ApiHandler`**<br>
Answers one API address.

```ts
type ApiHandler = (ctx: HookContext & ApiHost, req: ApiRequest) => ApiAnswer | Promise<ApiAnswer>;
```

Also passes on `readSignature`, `sectionsOf`, `SIGNATURE_MAX_BYTES`, `Section`, `SignatureInput` from `./signing.ts`.

## `plugin-sets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/plugin-sets.ts). Starter sets (Settings → Plugins, and the first run's "Start with" question): plugins that work well together for one kind of program, installed with one press. Each stays its own plugin: any can be uninstalled afterwards, and each works without the others ([opencinecheck.com/docs/developers/notes/plugin-crossings](/docs/developers/notes/plugin-crossings)).

**`interface PluginSet`**<br>
`kind`: the kind of program it is for (src/lib/templates.ts audienceOf): Settings → Plugins puts that kind's sets first and folds the others away. `settings`: values a set chooses for a plugin it installs, applied only while that setting was never saved (the School set has the class's instructor approve productions, since it installs Class rosters with them). `next`: the first things to do once the set is on, shown after it installs; a step about one plugin (`plugin`) shows only when this press installed it, so a second set doesn't repeat steps already done.

```ts
interface PluginSet {
	id: string; name: string; line: string; plugins: string[]; kind: 'school' | 'rental'; settings?: Record<string, Record<string, string>>;
	next?: Array<{ label: string; href: string; plugin?: string }>
}
```

**`PLUGIN_SETS: PluginSet[]`**<br>
The starter sets offered at setup and on Settings → Plugins, each a list of plugins that work well together.

**`DEMO_PLUGINS: Record<PluginSet['kind'], string[]>`**<br>
On a demo server ([opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)), what a sample program has on top of its set, so that a visitor sees more of what there is.

**`DEMO_SETTINGS = { 'booking-time': { guess_min: '45' } }`**<br>
Choices of those plugins that a place would make in its first week.

**`DEMO_LATER = ['checkout-agreement', 'user-agreement']`**<br>
Of a set, what goes on once the sample's bookings are made: they ask for a signature before gear goes out.

**`DEMO_WITHOUT = ['user-agreement']`**<br>
Of those, what stays off: it would stop every booking until the borrower has signed, and a visitor came to book something.

**`DEMO_TRY: Record<PluginSet['kind'], Array<{ label: string; href: string }>>`**<br>
What a visitor is pointed to first.

## `qr-read.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/qr-read.ts). Reads a QR code out of a picture, for browsers whose camera can't read labels by itself (Safari, Firefox and Chrome on Windows). No library and nothing fetched from elsewhere: CameraScan loads this file only when it is needed. The steps are the standard's (ISO/IEC 18004): dark and light, the three corner squares, the grid between them, the mask, the error correction and the text.

**`interface Gray`**<br>
A picture as brightness, 0 (black) to 255 (white), row by row.

```ts
interface Gray { data: Uint8Array | Uint8ClampedArray; width: number; height: number }
```

**`grayOf(rgba: Uint8ClampedArray, width: number, height: number): Gray`**<br>
A canvas's pixels as brightness.

- `rgba`: Four bytes a pixel, as `getImageData` gives them.

**`readQr(img: Gray): string | null`**<br>
The text of the QR code in a picture.

- Returns Null when there is none, or none that can be read whole: nothing is ever guessed.

**`decodeGrid(g: Grid): string | null`**<br>
The text a whole grid holds.

- `g`: The code's squares, row by row, 1 for dark, without its white edge.
- Returns The text, or null when it isn't a code or too much of it is damaged.

## `ready-roles.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/ready-roles.ts). Ready-made roles to start from: offered at setup and under Settings → Roles. Once made, one is a role like any other, to change or remove. Plain data; what each permission means is in permissions.ts, and a test checks that each one exists.

**`interface ReadyRole`**<br>
A role to start from. `use` and `admin` name plugins; `all` is every plugin's own pages.

```ts
interface ReadyRole {
	key: string; name: string; line: string; for: Audience[];
	/** Counts as a manager when setup asks who needs a second step. */
	manages?: boolean;
	core: string[]; use: string[] | 'all'; admin?: string[];
	/** Permissions a plugin names itself. */
	more?: string[];
}
```

**`READY_ROLES: ReadyRole[]`**<br>
All of them, in the order they are offered.

**`readyRolesFor(kind: Audience): { first: ReadyRole[]; rest: ReadyRole[] }`**<br>
The ready-made roles for this kind of place first, then the others.

**`readyPermissions(x: ReadyRole, plain: readonly string[]): string[]`**<br>
Every permission a ready-made role gives, of plugins that aren't installed too: installing one later brings its pages.

- `plain`: What each plugin gives the built-in Staff role (`<id>.use` and the like), for a role that has them all.

## `record-fields.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/record-fields.ts). Fields plugins add to core records (a day rate on a model): reading what was typed and showing what is stored. Pure, so the pages, the bulk bars and the sheets read a value the same way. Stored values are text: money as whole cents ("2500"), a number as digits, a tick as "1", a choice as its value.

**`FIELD_KEY = /^[a-z][a-z0-9_]{0,39}$/`**<br>
What a field's key may look like: it is a form's name and a sheet's heading.

**`TEXT_MAX = 500`**<br>
The most characters in a text field.

**`textMax(f: Pick<RecordField, 'type' | 'long' | 'max'>): number`**<br>
The most characters in this one: a box of several lines may say its own.

**`FIELD_TYPES = ['text', 'number', 'money', 'date', 'yesno', 'select']`**<br>
The kinds of field there are.

**`dayOf(v: string): string | null`**<br>
A typed day as 2026-07-29, or null: 2026-07-29, 2026/7/29, or 7/29/2026 (month first, as in the US).

**`dayText(stored: string): string`**<br>
A stored day as people read it: Jul 29, 2026.

**`usableField(f: RecordField): boolean`**<br>
A declared field the core can use: a sane key, known records, options for a choice. Others are left out.

**`moneyCents(v: string): number | null`**<br>
Typed money ("25", "$1,250.00", ".50", "12,50", "1 234,56") as cents through the shared parser in money.ts.

**`centsText(c: number): string`**<br>
Whole cents as money is typed: 2500 is "25.00".

**`type Read`**<br>
What a box says to do with a field: set it, empty it, leave it as it is, or why it can't be read.

```ts
type Read = { set: string } | { clear: true } | { leave: true } | { error: string };
```

**`startOf(f: Pick<RecordField, 'type' | 'default'>): string | undefined`**<br>
What a record nobody changed has: a tick that starts on is on.

**`emptied(f: Pick<RecordField, 'type' | 'default'>): string | null`**<br>
What emptying keeps. Nothing, but for a tick that starts on: an emptied tick is a no, and that has to be written down.

**`readValue(f: RecordField, raw: string, blankClears: boolean): Read`**<br>
What a typed value means. `blankClears`: on a record's own page an empty box empties it; in a bulk bar or a sheet an empty box leaves it alone and a dash (or the Clear tick) empties it.

- `f`: The field, which says what kind of value it takes.
- `raw`: What was typed.
- `blankClears`: An empty box empties the field.
- Returns One of four: `set` it to this, `clear` it, `leave` it as it is, or an `error` in words.

**`inputText(f: RecordField, kept: string | undefined): string`**<br>
The value as typed into a box (and written to a sheet): 25.00, 3, yes, the choice's value, the text.

**`shownText(f: RecordField, kept: string | undefined, unit?: string): string`**<br>
The value as read on a page or in a list: $25.00 (with the unit), Yes, the choice's label.

**`interface FieldView`**<br>
One field as a page draws it (built on the server; the browser never sees a plugin object).

```ts
interface FieldView {
	name: string;
	label: string;
	type: RecordField['type'];
	options?: Array<{ value: string; label: string }>;
	hint?: string;
	value: string;
	shown: string;
	/** A box of several lines, and the most characters in it. */
	long?: boolean; max?: number;
	/** Only administrators change it, and this person isn't one. */
	locked: boolean;
	plugin: string;
	pluginName: string;
}
```

**`formName(plugin: string, key: string): string`**<br>
A field's name in a form. With the plugin in it, so two plugins can both have a `rate`.

**`labelWithUnit(f: RecordField, unit: string): string`**<br>
A field's label with what it is counted in, "Day rate (USD)".

**`KIND_WORD: Record<RecordKind, string>`**<br>
The four kinds of record in words.

**`fieldFacts(fields: ReadonlyArray<{ label: string; shown: string }>): Array<{ label: string; value: string; row?: boolean }>`**<br>
A record's fields as facts: each one that is filled in, and the names of those that aren't in one, so a record with many fields doesn't say "Not set" many times. Sentences come after the short ones, each across the whole width.

## `rules.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/rules.ts). Checkout rules an administrator sets ([opencinecheck.com/docs/settings/rules](/docs/settings/rules)). Pure: what each rule is, which value counts for one line of one booking, and every rule a booking breaks, in words. The server (src/lib/server/rules.ts) reads the rows and the facts; nothing here touches the database.  How a value is chosen: each rule has a default for everyone, and exceptions for a group, a category or a model. An exception that applies replaces the default. When several apply (the borrower's group and the gear's category), the strictest counts. No value means no limit.

**`type Scope`**<br>
What a rule's value is for. An exception for a group, a category or a model wins over the value for everybody; where several fit, the strictest one counts.

```ts
type Scope = 'all' | 'group' | 'category' | 'model';
```

**`SCOPES = ['all', 'group', 'category', 'model']`**<br>
The four scopes, from the widest to the closest.

**`interface RuleDef`**<br>
A rule as Settings → Rules shows it.

```ts
interface RuleDef {
	key: string;
	label: string;
	/** What the number counts, said after it ("2 days"). Empty for an on/off rule. */
	unit: '' | 'days' | 'hours' | 'minutes' | 'items' | 'each';
	/** One plain sentence: what the rule does. */
	help: string;
	/** Which exceptions make sense for it (the default always does). */
	scopes: readonly Exclude<Scope, 'all'>[];
	/** An on/off rule (1 on, 0 or nothing off). */
	toggle?: boolean;
	/** The larger number is the stricter one (time to keep free), and blank means none, not no limit. */
	least?: boolean;
	/** The most the number may be. */
	max: number;
}
```

**`CEILING_DAYS = 366`**<br>
A checkout can never run longer than this, whatever the rules say.

**`RULES: readonly RuleDef[]`**<br>
The rules there are. A plugin that needs one of its own uses `beforeBooking` instead.

**`LENT_ONLY = 'lent_only'`**<br>
The key of the question "who may borrow it", which is groups, not a number ([opencinecheck.com/docs/settings/rules](/docs/settings/rules)).

**`ruleDef(key: string): RuleDef | undefined`**<br>
A rule by its key, or undefined.

**`interface RuleRow`**<br>
One stored row. value null: no limit (or off).

```ts
interface RuleRow { rule: string; scope: Scope; scopeId: number | null; value: number | null }
```

**`interface LineFacts`**<br>
What a line is, for choosing its value: the borrower's group, the gear's category and model (a kit has neither).

```ts
interface LineFacts { groupId: number | null; categoryId: number | null; modelId: number | null }
```

**`interface Resolved`**<br>
Where the value that counts came from, so the page can say why.

```ts
interface Resolved {
	value: number | null; from: Scope; scopeId: number | null; lost?: Array<{
	  scope: Scope;
	  scopeId: number | null;
	  value: number | null;
	}>
}
```

**`resolve(rows: readonly RuleRow[], rule: string, f: LineFacts): Resolved`**<br>
The value that counts for one rule and one line.

- `rows`: Every rule as set in Settings → Rules.
- `rule`: The rule's key.
- `f`: The model, its category and the borrower's group, which decide which exceptions count.
- Returns The strictest exception that counts, whose it is, and in `lost` the ones it beats, so the page can say why. The value for everyone when there is none.

**`isOn(rows: readonly RuleRow[], rule: string): boolean`**<br>
Is this on/off rule switched on for everybody?

**`interface LentOnly`**<br>
Who gear is lent to: the groups named for its model, or else for its category.

```ts
interface LentOnly {
  scope: 'model' | 'category';
  scopeId: number;
  groups: ReadonlyArray<{ id: number; name: string }>;
}
```

**`interface CheckLine`**<br>
One line of a booking being checked.

```ts
interface CheckLine extends LineFacts {
  name: string;
  qty: number;
  /** Lent only to these groups. None: to everyone. */
  only?: LentOnly | null;
}
```

**`namesIn(names: readonly string[]): string`**<br>
"Seniors", "Seniors and Staff", "Juniors, Seniors and Staff".

**`interface BookingFacts`**<br>
A booking as the rules look at it. Only facts, so the same check runs for the counter, the shop and the API.

```ts
interface BookingFacts {
	pickupAt: Date;
	returnAt: Date;
	now: Date;
	/** Made by staff at the counter (notice is asked only when counter_notice is on). */
	byStaff: boolean;
	lines: readonly CheckLine[];
	groupId: number | null;
	/** A change that adds gear: only the added lines are asked the time rules (longest, how far ahead); default all. */
	timeLines?: readonly CheckLine[];
	/** The program's time zone, for counting calendar days (default: the zone set for this request). */
	zone?: string;
}
```

**`interface Broken`**<br>
One rule a booking breaks: the rule, what it says, and where the limit came from.

```ts
interface Broken {
  rule: string;
  label: string;
  message: string;
  field?: 'pickup' | 'return' | 'gear';
  from: Scope;
  scopeId: number | null;
}
```

**`type Namer`**<br>
Names for where a value came from ("for Seniors"), given by the server.

```ts
type Namer = (scope: Scope, id: number | null) => string;
```

**`isOff(rows: readonly RuleRow[], rule: string): boolean`**<br>
A rule turned off on Settings → Rules: its numbers are kept, and it is not asked. Stored as `<rule>_off` = 1.

**`checkBooking(allRows: readonly RuleRow[], b: BookingFacts, name?: Namer, what?: 'all' | 'return' | 'lines'): Broken[]`**<br>
Every rule this booking breaks, each with its reason in words. An empty list means it may be made.

- `allRows`: Every rule as set.
- `b`: Who, when and what, as it would be.
- `name`: Says which model or group a value came from, for the reason.
- `what`: Only part of the rules, when only part of the booking changes: a new return time, or new gear.
- Returns The reasons, ready to show.

**`minutesWords(n: number): string`**<br>
Minutes as people say them ("45 minutes", "2 hours", "1 hour 30 minutes", "3 days").

**`parseValue(def: RuleDef, raw: string): { ok: true; value: number | null } | { ok: false; message: string }`**<br>
A value typed on the Rules page: a whole number in range, blank for no limit.

**`valueWords(def: RuleDef, v: number | null): string`**<br>
A value in words, for the page ("2 days", "No limit", "On").

## `scan-commands.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/scan-commands.ts). Counter commands (src/lib/guides/counter.md): codes on a printed card that do something instead of naming gear, so somebody with a scanner in one hand never reaches for the screen. Letters only: every scanner types those the same, whatever keyboard it thinks it is. All start with GO and are longer than a label's code, so none is ever a label.

**`interface ScanCommand`**<br>
One code on the card.

```ts
interface ScanCommand { code: string; label: string; says: string; href: string }
```

**`UNDO = 'GOUNDOLAST'`**<br>
Undo has no page of its own: the last check-in of whoever scans it.

**`COMMAND_SHAPE = /^GO[A-Z]{5,18}$/`**<br>
What a command's code looks like, a plugin's too.

**`COMMANDS: readonly ScanCommand[]`**<br>
The program's own commands. Plugins add theirs with `scanCommands`.

## `scan-sound.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/scan-sound.ts). The scan sounds: whoever scans is looking at the gear, not the screen. Three short tones that can't be mistaken for one another: yes (one high), no (two low), and "look at the screen" (a rising three: it goes out again today, or a label is waiting). Drawn by the browser, no files. Off or on is kept on this device (off until someone turns it on).

**`type ScanTone`**<br>
Went well, refused, or somebody should look at the screen.

```ts
type ScanTone = 'ok' | 'no' | 'look';
```

**`TONES: Record<ScanTone, ReadonlyArray<{ hz: number; at: number; for: number }>>`**<br>
The three sounds. They differ in number and pitch, so they can be told apart across a noisy room.

**`toneFor(r: { ok: boolean; held?: boolean; again?: boolean; calm?: boolean }): ScanTone`**<br>
Which tone an answer gets: a check-in that has to go straight back out asks for a look, not a plain yes.

**`soundOn(): boolean`**<br>
Is the sound on for this device? Off until somebody turns it on, and when the browser keeps nothing.

**`setSound(on: boolean): void`**<br>
Turns the sound on or off for this device.

**`play(tone: ScanTone): void`**<br>
Plays a sound. A browser that won't play one is left alone: the answer is on the screen too.

- `tone`: `ok`, `no`, or `look` for an answer that has to be read.

## `seo.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/seo.ts). Search-engine pieces for public pages that opt in (`index: true` on a plugin's public page; [src/lib/plugin-api.md](/docs/developers/plugin-contract), "Pages people find"). Pure and unit-tested (tests/unit/storefront.test.ts): what a plugin says about its page is cleaned here, and structured data is written so that nothing in it can close the data block it sits in.

**`interface CleanHead`**<br>
What goes into a public page's head, checked and cut to length.

```ts
interface CleanHead {
	title: string;
	description: string;
	canonical: string | null;
	image: string | null;
	type: 'website' | 'product';
	/** Each a full `<script type="application/ld+json">…</script>`, safe to write into the page as it is. */
	jsonLd: string[];
	noindex: boolean;
	brand: { name: string; href: string } | null;
}
```

**`jsonForHtml(value: unknown): string`**<br>
JSON for a data block in HTML: `<`, `>` and `&` as \u escapes (no `</script>` or `<!--` can appear), and the two line separators JavaScript reads as line ends. Only plain data survives (functions and the like are dropped).

**`ownPath(v: unknown, prefix: string): string | null`**<br>
A path inside `prefix` (no scheme, no `//`, no `..`, no query), or null.

**`cleanHead(head: PublicHead | undefined | null, o: { plugin: string; origin: string; fallbackTitle: string; /** Is this short address one of the plugin's own? */ short?: (path: string) => boolean }): CleanHead`**<br>
What a page's `head` comes to: lengths capped, links kept inside the plugin's own addresses and made absolute with the app's origin (none without one), structured data serialized safely.

- `head`: What the plugin's page gave. Nothing is fine.
- `o`: Whose page it is, the app's address, and the title when it gave none.
- Returns What goes in the page's head, all of it safe to print.

**`sitemapXml(origin: string, entries: Array<{ path: string; lastmod?: string }>): string`**<br>
/sitemap.xml: each path made absolute with the origin, escaped, at most 5,000, no repeats.

**`robotsTxt(origin: string, allow: string[], sitemap: boolean): string`**<br>
/robots.txt: everything stays out of search except the indexable public pages installed plugins name; the sitemap is named when there is an origin and anything to list.

## `setup-guide.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/setup-guide.ts). The set-up guide (Settings → Set-up guide, [opencinecheck.com/docs/settings/setup-guide](/docs/settings/setup-guide)): questions about how a place works, and what each answer would change. Plain data and pure functions: the page asks them, and so does an assistant connected over the API, so both suggest the same things. An answer only ever adds or sets something; nothing here removes a plugin.

**`interface GuideOption`**<br>
One answer, and what it would change.

```ts
interface GuideOption { value: string; label: string; changes: SetupChange[] }
```

**`interface GuideQuestion`**<br>
One question of the setup guide.

```ts
interface GuideQuestion {
  id: string;
  ask: string;
  hint?: string;
  /** Several answers may be ticked. */
  many?: boolean;
  options: GuideOption[];
}
```

**`type GuideAnswers`**<br>
The answers so far, by question.

```ts
type GuideAnswers = Record<string, string | string[]>;
```

**`GUIDE: GuideQuestion[]`**<br>
The questions of the setup guide, in order. Each answer carries its own changes, so nothing has to be worked out afterwards.

**`changeKey(c: SetupChange): string`**<br>
What a change is about: a later one about the same thing takes the earlier one's place.

**`mergeChanges(list: SetupChange[]): SetupChange[]`**<br>
Each thing once, as it was last said, in the order it first came up.

**`changesFor(answers: GuideAnswers): { ok: true; changes: SetupChange[] } | { ok: false; message: string }`**<br>
The changes a set of answers asks for, or which answer isn't one of the guide's. A question left out changes nothing.

- `answers`: By the question's id.
- Returns One list. When two answers set the same thing, it is in it once.

## `sheet-limits.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/sheet-limits.ts). The most a spreadsheet or a gear list may bring at once. One big file is read in one go, and everybody else waits meanwhile.

**`MAX_SHEET_ROWS = 20000`**<br>
The most lines one sheet may have.

**`MAX_SHEET_BYTES = 20_000_000`**<br>
The largest file a sheet takes (the server's BODY_SIZE_LIMIT must be above it: 25M in the Docker image).

**`sheetLimits: { rows: number; bytes: number; labeled: number; }`**<br>
What this server takes: those two, and the most labeled pieces that lines of several may add. A demo server takes less ([opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)).

## `sheets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/sheets.ts). Spreadsheets for every table, the pure half ([opencinecheck.com/docs/reference/spreadsheet-columns](/docs/reference/spreadsheet-columns) is written from SHEETS by the unit test). A sheet is a list of columns with their rules; the same list makes the template, the export's header, the spec shown in the app and the reader. Nothing here touches the database.

**`SHEET_KEYS: readonly ['categories', 'models', 'kit_models', 'kits', 'items', 'borrowers', 'bookings']`**<br>
The seven sheets, in the order they have to be brought in: a model before its items, people before their bookings.

**`type SheetKey`**<br>
One of the seven sheets.

```ts
type SheetKey = (typeof SHEET_KEYS)[number];
```

**`isSheetKey(x: unknown): x is SheetKey`**<br>
Is this one of the sheets? It comes from an address or a form.

**`PEOPLE_SHEETS = ['borrowers', 'bookings']`**<br>
The ones with people's details in them: only administrators export these.

**`type ColumnKind`**<br>
What a cell of the column has to hold.

```ts
type ColumnKind = 'text' | 'long' | 'status' | 'when' | 'email' | 'qty' | 'id';
```

**`interface Column`**<br>
One column of a sheet: what it is called, what it takes, and what it says about itself on the page.

```ts
interface Column {
	key: string;
	label: string;
	kind: ColumnKind;
	/** Needed on a row that adds something. */
	required?: boolean;
	/** The format in a few words (shown in the spec). */
	format: string;
	/** What it means, one sentence. */
	about: string;
	/** Other headings read as this column (a heading is read case and space blind). */
	aliases?: string[];
	max?: number;
	/** For kind status: the values allowed. */
	values?: readonly string[];
	/** A dash (-) in this column empties it. */
	clearable?: boolean;
	/** Read on the way in only: an export leaves it out (each item is its own row there). */
	importOnly?: boolean;
	/** Gives its names up to a field of the same name: a column added to a sheet later never takes over somebody's own field. */
	yields?: boolean;
}
```

**`interface Sheet`**<br>
One sheet: its columns, and the words the page uses for it.

```ts
interface Sheet {
	key: SheetKey;
	title: string;
	/** "item", "items" */
	one: string;
	many: string;
	about: string;
	/** How a row finds the record it is about. */
	match: string;
	/** What a sheet never does here. */
	never?: string;
	columns: Column[];
	/** Made-up example rows for the template. `{next}` and `{past}` are filled with real dates when it is made. */
	examples: Array<Record<string, string>>;
}
```

**`ITEM_STATUSES = ['in_service', 'maintenance', 'retired', 'lost'] as const`**<br>
The states an item can have in a sheet.

**`STATUS_WORDS: Record<string, string>`**<br>
What other systems call a gear status, where only one of ours can be meant. "Checked out" isn't here: a file can't hand gear out, so the check asks.

**`BOOKING_STATUSES: readonly ['draft', 'reserved', 'out', 'returned', 'cancelled']`**<br>
Every state a booking can have in an export.

**`NOTE_MAX = 2000`**<br>
One limit for a note or description, on a sheet and on its page's box.

**`MAX_LINE_QTY = 9999`**<br>
The most of one thing on a line.

**`KEPT = ['items', 'counted'] as const`**<br>
How a model is kept, as a sheet writes it ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)): each piece labeled, or counted.

**`YES_NO = ['yes', 'no'] as const`**<br>
What a yes/no column takes.

**`MAX_COUNTED = 100000`**<br>
The most a counted model (or one of its options) holds, as on its page.

**`countOf(v: string | undefined): number | null`**<br>
A count cell: a whole number from 0, or null when it isn't one.

**`readOptions(v: string): { label: string; options: Array<{ name: string; count: number | null }> } | null`**<br>
A model's options as one cell: "Mount: PL, EF", or for counted stock "Mount: PL = 10, EF = 5" (on hand each). The part before the colon is what the options are of; with no colon it is "Option". Null when it can't be read.

- `v`: The cell.
- Returns `count` is null where none was given.

**`optionsCell(label: string, options: Array<{ name: string; count?: number | null }>): string`**<br>
A model's options as one cell: "Length: 10 ft = 4, 25 ft = 2". It reads back the same.

- `label`: What the options are ("Length"), or empty.

**`DASH = '-'`**<br>
What a sheet writes to empty a cell.

**`CLEAR = '\u0000clear'`**<br>
A cell that asked to be emptied, once read (never a value anyone types: a stored lone dash exports as '-).

**`SHEETS: Sheet[]`**<br>
The sheets themselves. [opencinecheck.com/docs/reference/spreadsheet-columns](/docs/reference/spreadsheet-columns), the samples, the export and the import are all made from this list.

**`sheetFor(k: SheetKey): Sheet`**<br>
The sheet with this key.

**`csvCell(v: string | number | null | undefined): string`**<br>
One cell for a CSV file: quoted when it has to be, and a leading = + - @ made inert for spreadsheet apps. A lone dash (the "empty it" mark) stays as it is.

**`uncell(s: string): string`**<br>
A cell read back: the guard quote taken off.

**`toCsv(header: string[], rows: string[][]): string`**<br>
A CSV file's text, with Windows line ends. Cells that a spreadsheet would run as a formula are made harmless.

**`templateCsv(k: SheetKey, now?: Date): string`**<br>
The template: the header and made-up rows. Bookings get dates around `now` so the reserved one is still ahead.

**`decodeSheet(bytes: Uint8Array): string`**<br>
A file as text: UTF-8, or (when that leaves broken characters, as Excel's Windows “CSV” does) Windows-1252.

**`columnAt(k: SheetKey, header: string[], key: string): number`**<br>
Where a column is in a sheet's header row, read the way readSheet reads it (-1 when it isn't there).

**`sheetLooksLike(k: SheetKey, text: string): SheetKey | null`**<br>
A file checked on the wrong tab: the sheet whose columns its header fits, when that is clearly another one (it has every column that sheet needs to add a row, and more of its columns than this sheet). Null when it fits here or nothing fits better.

- `k`: The sheet it was checked as.
- `text`: The file.
- Returns The other sheet, or null.

**`interface SheetRow`**<br>
One line that was read: its number, and its cells by column key.

```ts
interface SheetRow { line: number; cells: Record<string, string> }
```

**`interface Problem`**<br>
Something wrong on a line. Line 1 is about the whole file.

```ts
interface Problem { line: number; message: string }
```

**`interface ReadSheet`**<br>
A sheet as it was read, before anything is compared with the records there are.

```ts
interface ReadSheet {
	rows: SheetRow[]; problems: Problem[];
	columns: {
		read: string[]; ignored: string[]; counts?: string[];
		guessed?: Array<{
		  said: string;
		  key: string;
		  /** Matched by an administrator in an earlier file. */
		  kept?: boolean;
		}>
	};
	unknown?: Record<string, string[]>
}
```

**`FIRST_NAME: string[]`**<br>
`extra`: columns plugins add to this sheet (a day rate on Models), read like the sheet's own.

**`LAST_NAME: string[]`**<br>
The headings other systems use for a last name of its own, so it can be joined to the first.

**`interface SheetMatch`**<br>
What an administrator matched in an earlier file from the same place (the matching step): a heading the sheet doesn't know read as one of its columns (`col:<key>`), added to notes, or left out quietly; a status word read as one of the column's own. Headings and words are kept as headKey and lower case.

```ts
interface SheetMatch {
	headings: Record<string, string>;
	words: Record<string, Record<string, string>>;
}
```

**`matchKey = headKey`**<br>
A heading or word as it is compared: without case, spaces and marks.

**`keepAs(text: string, kept: Record<string, 'items' | 'counted'>, extra?: Column[], match?: SheetMatch): string`**<br>
The same Items file with these models kept as said ("counted" or "items"): its Kept as column is filled in, or added. Rows keep their numbers, so a problem still names the row in the person's own file.

- `text`: The file.
- `kept`: What to write, by the model's name in small letters.
- `extra`: Columns that plugins and custom fields add.
- `match`: What the person said a heading or word stands for.
- Returns The file as it was when it can't be read.

**`countLine(line: string): { name: string; qty: number }`**<br>
"12 C-stands", "12x C-stand", "C-stand x12", "C-stand (12)", "C-stand - 12": how many of what. No count is one.

- `line`: One line of a list.
- Returns The name without the number.

**`priceIn(line: string): { rest: string; said: string; amount: string; day: boolean } | null`**<br>
"C-stand $8/day", "2 Tripods @ $12.50": a line and the price written at the end of it, with its currency sign. `day` when it says it is for a day.

**`plainList(text: string, knows: (heading: string) => string | null): string | null`**<br>
A gear list the way people write one, with no heading row: a thing on each line, with how many before or after it, or in a second column, and a serial number after a comma where it has one. Given back as a sheet with a heading row, each line one row lower than it was; null when any line is more than that, or the first row names columns. `knows`: whether a heading is one of the sheet's.

- `text`: What was pasted.
- `knows`: Answers with a column's key for a heading that is one, else null.
- Returns The sheet as CSV.

**`isPlainList(text: string): boolean`**<br>
Was this made from a pasted list ("4 Tripods")? Then its lines were read by listRows, not by headings.

**`listLines(text: string): { name: string; qty: number; }[]`**<br>
What a plain list was read as, for the page to show.

**`listPrices(text: string): Array<{ name: string; said: string }>`**<br>
A plain list's lines whose price didn't say it is for a day: it is in their notes, and the page asks what it is.

**`pricesToRates(text: string, names: string[]): string`**<br>
The same list with these lines' prices read as day rates, not kept in the notes.

- `text`: The list, as `plainList` gave it.
- `names`: The names of the lines.
- Returns The list again.

**`listTitles(text: string, cats?: string[]): string[]`**<br>
The lines of a pasted list that look like headings and not gear, so the page can ask.

- `cats`: The categories there are: a line that is one of them is a heading.

**`maybeTitles(text: string, cats?: string[]): string[]`**<br>
The headings that are only a guess: a first line with no count ("Dolly" above lines that have one) may be gear, so the page asks with the tick off.

**`titleCategory(name: string): string`**<br>
The category a heading names: "GRIP:" is Grip, "LED LIGHTS" is LED Lights. "Gear list" names the list, so none.

**`untitled(text: string, names?: string[], cats?: string[]): string`**<br>
The same list with these headings (all of them, when not said) read as headings: they are no gear, and name the category of the lines under them. The others keep their line numbers.

- `text`: The list, as `plainList` gave it.
- `names`: The headings, by name.
- `cats`: The categories on file, so that a heading is written as one of them is.
- Returns The list again.

**`nameKey(name: string): string`**<br>
A name as the same thing written another way would have it: "C-stands", "c stand" and "C-Stand" are one.

**`tailCount(name: string): { name: string; qty: number } | null`**<br>
"C-stand 6" on a line of its own: a name and a number after it, which may be how many. Null when it isn't that.

**`uncountedLines(text: string): Set<string>`**<br>
The lines of a plain list that gave no count and no serial, by their names in small letters.

**`renameModels(text: string, to: Record<string, string>, qty?: Record<string, number>): string`**<br>
An Items file with some of its model names written as others (`to`, by name in small letters). `qty`: for a plain list, how many a line renamed is ("C-stand 6" is 6 of C-stand).

- `text`: The file.
- `to`: The new names.
- `qty`: How many, by the line's old name.
- Returns The file again.

**`readSheet(k: SheetKey, text: string, extra?: Column[], match?: SheetMatch): ReadSheet`**<br>
Reads a sheet's text against its columns. It checks each cell alone; whether a name exists is checked later, against the database.

- `k`: Which sheet.
- `text`: The file, or what was pasted.
- `extra`: Columns that plugins and custom fields add.
- `match`: What the person said a heading or word stands for.
- Returns The rows by column, which headings were read and which not, and the problems by line.

**`readWhen(v: string): { y: number; mo: number; d: number; h: number; mi: number } | { at: Date } | null`**<br>
"2027-03-14 09:30" (or with a T, or with seconds) as wall-clock parts. An ISO time with Z or an offset is an instant and comes back as `at`.

- `v`: The cell.
- Returns Null when it is neither.

**`specMarkdown(): string`**<br>
The written spec of every sheet, as Markdown ([opencinecheck.com/docs/reference/spreadsheet-columns](/docs/reference/spreadsheet-columns)).

- Returns The whole document.

## `side-page.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/side-page.ts). A page that slides in over the one somebody is on, so they can look at a cart without leaving the gear (SidePage.svelte draws it, the layout has it on every page). It is the same page that its address opens: without JavaScript, or opened in another tab, that is what somebody gets. Back closes it.

**`interface Side`**<br>
The page that is over this one: its address in this program, and what stands on top of it.

```ts
interface Side { href: string; title: string }
```

**`openSide(side: Side): Promise<void>`**<br>
Slides a page in over this one. A second one takes the first one's place.

**`sideways(title: string): (e: MouseEvent & { currentTarget: HTMLAnchorElement; }) => void`**<br>
For `onclick` on a link: slides its page in instead of going there. A press with a key held, and a link to the page somebody is on already, do what links do.

- `title`: What stands on top of it.

## `signing.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/signing.ts). Signing an agreement at the counter, shared by every agreement plugin (pure, unit-tested). An agreement's text is sections: a line starting "## " opens one, the lines after it are its body. The borrower ticks each section, types their name, and draws a signature (or says they can't draw). Nothing here touches the database.

**`interface Section`**<br>
One part of an agreement, agreed to on its own.

```ts
interface Section { heading: string; body: string }
```

**`sectionsOf(text: string): Section[]`**<br>
Split an agreement's text into sections. Text before the first heading becomes an untitled first section.

- `text`: The agreement as typed in Settings.
- Returns In order. Empty when nothing was typed.

**`textProblem(text: string): string | null`**<br>
Problems with an agreement's text as an admin writes it, or null.

**`SIGNATURE_MAX_BYTES = 150_000`**<br>
A drawn signature is a PNG as a data URL, at most this many bytes once decoded.

**`cleanDrawing(v: unknown): string | null`**<br>
A data URL that really is a PNG under the size limit, or null.

**`interface SignatureInput`**<br>
A signature as it was given: the typed name, the drawing if there is one, and how many parts were ticked.

```ts
interface SignatureInput { name: string; drawing: string | null; noDraw: boolean; ticks: number }
```

**`type SignatureRead`**<br>
A signature that counts, or what is missing, with what was already given so nobody starts again.

```ts
type SignatureRead =
  | { ok: true; value: SignatureInput }
  | {
    ok: false;
    errors: Record<string, string>;
    kept: { name: string; ticked: number[]; drawing: string | null; noDraw: boolean };
  };
```

**`readSignature(form: FormData, sections: number, nameOnFile?: string): SignatureRead`**<br>
Read the sign form: `agree_<i>` = yes for every section, `name`, and `drawing` or `no_draw` = yes.

- `form`: The posted form.
- `sections`: How many there are to agree to.
- `nameOnFile`: What the typed name has to match.
- Returns The signature; or errors, with what was filled in so nobody has to do it twice.

**`sameName(a: string, b: string): boolean`**<br>
The typed name matches the name on file, ignoring case, accents, spaces and punctuation.

## `stock.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/stock.ts). Counted stock and options, the pure half ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)). No database and no clock: server/custody.ts reads the facts, asks here, and writes. Unit-tested in tests/unit/stock.test.ts, with a property test that compares the option check below with an exhaustive search over 1,000 random sets of bookings.  Stock of a model sits in buckets: one per option (its id), and NO_OPTION for stock that has none (items from before the options were added, counted stock not yet given one). A booking line names one option, or none ("any option"). A line for an option can only take stock of that option; an "any" line can take stock of any bucket, and a line of several may be split across buckets. What decides availability is whether every live line can be given stock for its whole time at once, each "any" line keeping the same split from pickup to return (a piece that went out with it stays with it): checking each instant on its own is not enough (an "any" line could need a PL lens in the morning and an EF lens in the afternoon), so the check below searches the splits.

**`NO_OPTION = 0`**<br>
Stands for "no option" in a key, because null isn't equal to itself in a database.

**`interface StockDemand`**<br>
What a live line holds of one model.

```ts
interface StockDemand {
	/** Units the line still holds (booked less what came back). */
	qty: number;
	/** The option's id, NO_OPTION is never asked for by a line; null: any option. */
	option: number | null;
	/** For an "any" line: units already out, by bucket (part of qty). They stay where they are. */
	fixed?: Record<number, number>;
	start: Date;
	end: Date;
	/** Out and not back: held with no end once overdue. */
	out?: boolean;
	bookingId?: number;
	lineId?: number;
	/** Minutes kept free after it comes back. */
	gap?: number;
}
```

**`KIN = Symbol.for('cinecheck.stock.kin')`**<br>
Stock lent for a time ([src/lib/plugin-api.md](/docs/developers/plugin-contract), `stockSupply`): each such lot is a bucket of its own with a negative id, and `caps[KIN]` says which bucket it stands in for (NO_OPTION, or the option it is). A line for that option may take it as well as its own; an "any" line may take any bucket. Outside its dates the lot is held by a demand fixed to its bucket, so only a line whose whole time is inside the dates can use it. A symbol: Object.keys/values/entries never see it, and `{ ...caps }` keeps it.

**`type Caps`**<br>
Units in service per bucket.

```ts
type Caps = Record<number, number> & { [KIN]?: Record<number, number> };
```

**`poolOf(caps: Caps, option: number): number[]`**<br>
The buckets a line for `option` may take: its own and every lot standing in for it.

**`SEARCH_BUDGET = 1_000_000`**<br>
The search gives up past this much work (one bucket looked at for one stretch of time is 1) and answers "doesn't fit", never a double booking. Every loop of it is counted, so one question always ends in well under a second, however much stock is lent and booked.

**`type Verdict`**<br>
May this many go out: yes, no, or it can't be told because the counts are not known.

```ts
type Verdict = 'yes' | 'no' | 'unknown';
```

**`stockFits(caps: Caps, demands: StockDemand[], now: Date, budget?: number): Verdict`**<br>
Does every live line of a model fit its stock?

- `caps`: How many are in service, by option.
- `demands`: The live lines of bookings for this model.
- `budget`: How many steps the search may take.
- Returns `unknown` when it ran out of steps before it could tell.

**`addFits(caps: Caps, base: StockDemand[], add: StockDemand[], now: Date): boolean`**<br>
Do these new lines fit on top of `base`? Exact: every line connected to them must still fit (stockFits). The search answering "unknown" counts as not fitting, so nothing is ever double-booked. When the stock around them is short already (gear lost), each new line is held to the old per-instant count instead, as for a model without options: a booking can't be blamed for a shortfall that was there before it.

**`stockFree(caps: Caps, demands: StockDemand[], req: { option: number | null; start: Date; end: Date; fixed?: Record<number, number>; out?: boolean; gap?: number }, now: Date): number`**<br>
How many more units of `option` (null: any) fit from start to end on top of `demands` (addFits, searched).

**`changeFits(before: { caps: Caps; demands: StockDemand[] }, after: { caps: Caps; demands: StockDemand[] }, now: Date): boolean`**<br>
Would this change of stock or lines still fit? Refused only when what is booked now fits and the change breaks it: a change can't be blamed for a shortfall that was there before it (gear lost).

**`interface LineRoom`**<br>
A line of a booking and how many more it can take.

```ts
interface LineRoom {
  id: number;
  option: number | null;
  /** How many more can go out on it. */
  room: number;
}
```

**`pickLine(lines: LineRoom[], bucket: number): { ok: true; line: LineRoom } | { ok: false; why: 'not_on_booking' | 'line_full' | 'wrong_option'; wanted?: number[] }`**<br>
A piece of bucket `bucket` scanned onto a booking: a line for its own option with room first, then an "any" line with room. Otherwise why not: no line of the model, every line full, or only lines for other options.

**`decideCountOut(f: { qty: number; toGo: number; name: string }): Decision`**<br>
Count pieces out on a line. `toGo` is what the line still has room for.

**`decideCountBack(f: { out: number; back: number; missing: number; damaged: number; name: string }): Decision`**<br>
Count pieces back. `out` is what is out on the line in that option now; back + missing + damaged can't be more.

**`stockAfterBack(s: { onHand: number; inRepair: number }, c: { missing: number; damaged: number }): { onHand: number; inRepair: number }`**<br>
What a model's stock becomes after a check-in: missing pieces leave what is on hand, damaged ones go to repair.

**`decideStock(f: { onHand: number; inRepair: number }): Decision`**<br>
Set what is on hand and in repair by hand (a stocktake). In repair can't be more than on hand.

**`decideConvert(f: { from: 'serial' | 'bulk'; to: 'serial' | 'bulk'; liveLines: number; out: number; inKits: number; onHand: number }): Decision`**<br>
Change how a model is tracked: never while it is booked ahead or out; items inside kits stay items.

**`MAX_CONVERT = 500`**<br>
The most labeled items that can be turned into a count in one go.

**`optionWords(label: string, name: string): string`**<br>
How an option reads: "Mount: PL", or "Option: PL" when the model's options have no group name.

**`lineWords(model: string, label: string, option: string | null, hasOptions: boolean): string`**<br>
A line's gear in words: "Prime lens (Mount: PL)", "Prime lens (any mount)", or the name alone without options.

**`problemHref(itemId: number, bookingId?: number | null, what?: 'damaged' | 'missing' | null): string`**<br>
Where to say an item came back damaged, or didn't.

## `student-id-rules.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/student-id-rules.ts). The shape of a student ID, shared by the core (which stores its keyed hash) and Class rosters (which checks a sheet before anything is stored), so the two always agree. Pure: no server code.

**`normalizeStudentId(raw: string): string`**<br>
The ID as typed, made one shape: spaces and dashes out, letters in capitals ("s-1001 " → "S1001"). Never cut short: an ID over 40 characters is refused, not trimmed into someone else's.

**`studentIdOk(raw: string): boolean`**<br>
Is this a usable ID once normalized: 3 to 40 letters and digits?

## `tag-number.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/tag-number.ts). The number inside an NFC or RFID tag, in the ways readers write it. A tag holds bytes; one reader types 04A22B6A115C80, another 04:A2:2B:6A:11:5C:80, another the bytes back to front, and some desk readers the first four as a 10-digit number. All of those are one tag here. Pure: shared by the server, the pages and the tests.  Two texts are the same tag when `tagKey` gives them the same key, so "the same tag" can never lead from one tag to another by way of a third.

**`tagBytes(text: string): string | null`**<br>
The tag's bytes as hex in the order written, or null when the text isn't a tag's number.

**`tagKey(text: string): string | null`**<br>
One key for every way of writing one tag's number, or null when the text isn't one.

**`tagForms(text: string): string[]`**<br>
Every way this tag's number may have been written down, itself first; empty when the text isn't one.

- `text`: The number as one reader wrote it.
- Returns Forms to look for in the codes on file.

**`plainlyTag(text: string): boolean`**<br>
Written so that it can only be a tag's number: with a letter A to F, or with colons. Eight or fourteen plain digits are a shop barcode as easily, so those are only read as a tag where a person said they are one.

**`tagKindOf(text: string): '' | 'nfc' | 'rfid'`**<br>
What a number that can only be a tag's is, whoever kept it (a page's box, a sheet, a program): a long one is an RFID tag's, one of an NFC tag's own lengths an NFC tag's. '' where it could as well be another code: eight letters and digits are an old label as easily.

**`readKind(text: string): 'nfc' | 'rfid'`**<br>
What a number that was read as a tag is, by its length: the best guess, which a person can put right.

**`eitherKind(text: string): boolean`**<br>
Could this number be either kind of tag? A long one is always an RFID tag's. RFID numbers come in whole two-byte words, so an NFC tag's 7 bytes are never one.

**`saidKind(text: string, said: 'nfc' | 'rfid'): 'nfc' | 'rfid'`**<br>
The kind of a number somebody says is a tag's (a sheet's heading, a word before it): what they say, where it can be.

**`sayWord(text: string): { number: string; said: 'nfc' | 'rfid' } | null`**<br>
A word before a number that says what it is: `rfid:…`, `epc: …`, `nfc:…`. Null when there is none, or no tag's number after it.

**`readsAsTag(text: string): boolean`**<br>
Is this what a tag gives, when it is read at a desk where barcodes are read too? Of a length tags have, and no barcode.

**`changesEachTap(text: string): boolean`**<br>
Four bytes that start with 08 are made up fresh on every tap (phones and bank cards do it), so they name nothing. A reader that writes a number back to front, or as ten digits, says the same ones another way.

**`keepTag(text: string): string`**<br>
How a tag's number is kept: its bytes as plain hex, or ten digits as they were typed.

**`tapText(number: string, written?: string): string`**<br>
What a tapped tag puts in the scan box: its number and what is written on it. The server decides what it means, so an old page and a new tag still work together.

**`splitTap(raw: string): { number: string; written: string } | null`**<br>
The two halves of a tap, or null when the text is an ordinary scan.

**`tagPath(code: string): string`**<br>
The address on a tag: opened by any phone, it finds the piece by its label's code (src/routes/g).

## `templates.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/templates.ts). First-run templates: words, starter categories and a few starter models. Plain data.

**`interface Template`**<br>
What a new program starts with for one kind of place: its words, its categories and a few models.

```ts
interface Template {
	key: 'high_school' | 'college' | 'theater' | 'music' | 'rental' | 'library' | 'empty';
	label: string;
	hint: string;
	terms: Terms;
	categories: string[];
	models: Array<{ name: string; category: string }>;
}
```

**`TEMPLATES: Template[]`**<br>
The kinds of place offered at setup.

**`templateFor(key: string): Template | undefined`**<br>
The kind of place with this key, or undefined.

**`type Audience`**<br>
Who the program is for, from its first-run template: a school, a rental house, or other (a library, an empty start). Plugins' starter sets and the words some pages use follow it.

```ts
type Audience = 'school' | 'rental' | 'other';
```

**`audienceOf(template: string): Audience`**<br>
School, rental house or other: which plugins and examples to show first.

**`interface Goal`**<br>
First-run "What do you want to do?" ticks: each turns on one or two plugins once the program is made, so the menu starts with what this program came for. `for` says which kinds see it without opening the fold; every one stays a plugin that can be uninstalled from Settings → Plugins. `menu` is what it adds to the menu, for the preview.

```ts
interface Goal {
  id: string;
  label: string;
  hint: string;
  plugins: string[];
  for: Audience[];
  menu: string[];
}
```

**`GOALS: Goal[]`**<br>
What a new program can tick under "What do you need?", and the plugins each one turns on.

**`goalsFor(template: string): string[]`**<br>
What a template usually wants: shown first in the first run, the rest folded. Nothing is ticked for anyone.

## `terms-blocks.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/terms-blocks.ts). Rental terms typed in a plain box, read as headings, paragraphs and points.

**`type TermsBlock`**<br>
A heading, a paragraph or a point of a list.

```ts
type TermsBlock = { kind: 'h' | 'p' | 'li'; text: string };
```

**`termsBlocks(text: string): TermsBlock[]`**<br>
Splits typed terms into headings, paragraphs and points, the way people type them in a plain box.

- `text`: The words as typed.
- Returns In order: a heading (`h`), a paragraph (`p`) or a point (`li`).

## `terms.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/terms.ts). Wording is data: every word for people and places comes from here, filled from the template and Settings.

**`interface Terms`**<br>
The words the program uses for people, bookings and places, so a school reads "Student" and a rental house "Customer".

```ts
interface Terms {
	borrower: string; // "Student"
	borrowers: string; // "Students"
	staff: string; // "Teacher"
	room: string; // "Media room"
	booking: string; // "Booking"
	bookings: string;
	/** What the program lends, as one word for all of it: "Gear", "Equipment", "Props", "Instruments". Used like
	 * "gear": a mass or plural noun, so sentences that use it never say "is" or "this" before it. */
	gear: string;
}
```

**`DEFAULT_TERMS: Terms`**<br>
The words when nobody has chosen any.

**`TERM_LABELS: Record<keyof Terms, string>`**<br>
What each word stands for, as Settings asks for it.

**`cleanTerms(raw: unknown): Terms`**<br>
The program's words from a stored setting or a form, with the default for each one that is missing or empty.

**`lower(s: string): string`**<br>
Lower-case a term for use inside a sentence ("a student"), unless it looks like a name (all caps).

**`lowerLabel(s: string): string`**<br>
A setting's label inside a sentence ("Needs its client ID"): names keep their capital ("its Slack webhook address", "its API key").

**`sayTerms(message: string, t: Pick<Terms, 'booking' | 'bookings'> & Partial<Pick<Terms, 'gear'>>): string`**<br>
Custody messages are written with "booking"; this puts the program's own word in (wording is data).

**`GEAR_WORDS: string[]`**<br>
Ready words for what a program lends (Settings suggests them; any word of up to 40 characters works).

**`siteWords(text: string, t: Partial<Record<keyof Terms, string>>): string`**<br>
Our own wording in the site's words: booking, borrower and gear (each case, one or many) become the program's terms, "a booking’s" included. Never used on what an administrator typed. Two words that come out the same ("customers and customers") are said once.

**`fillTerms(s: string, t: Partial<Record<keyof Terms, string>>): string`**<br>
A plugin's menu label may name the site's words in braces: "{borrower} portal" reads "Student portal" at a school.

**`takeVerb(t: Partial<Record<keyof Terms, string>>): 'rent' | 'borrow'`**<br>
The verb for taking gear: a rental house rents, everyone else borrows.

**`groupLabel(t: Partial<Record<keyof Terms, string>>): 'Class or group' | 'Company or group' | 'Group'`**<br>
The borrower's group field: a class at a school, a company at a rental house, a group anywhere else.

## `text.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/text.ts). Small things done to words, in one place.

**`oneLine(v: unknown, max: number): string`**<br>
One line of plain text from anything: no control characters, single spaces, at most `max` letters.

**`capital(s: string): string`**<br>
With a capital first letter.

**`escapeHtml(v: string): string`**<br>
Words put into HTML or SVG as words.

**`fileSize(bytes: number): string`**<br>
A file's size as people read it: "48 KB", "2.1 MB".

**`described(...ids: Array<string | false | null | undefined>): string | undefined`**<br>
The ids a box is described by, or nothing when there are none.

## `tints.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/tints.ts). Category tints (tokens.css --tint-\*): a group's name picks one of eight hues, the same everywhere it shows, so "Lighting" is always the same color on Models, on the model page and on a calendar. Plain data, no server code.

**`TINTS: readonly ['sky', 'emerald', 'amber', 'violet', 'rose', 'teal', 'orange', 'indigo']`**<br>
The eight hues. Their colors are in tokens.css.

**`type Tint`**<br>
One of them.

```ts
type Tint = (typeof TINTS)[number];
```

**`tintsFor(names: readonly string[]): Record<string, Tint>`**<br>
Tints for names that stand side by side (the categories), so no two share one while there are enough: each keeps its own unless an earlier one has it, then takes the next that is free.

- `names`: In an order that doesn't change as more are added: the oldest first.

**`tintOf(name: string, known?: Record<string, Tint>): Tint`**<br>
The tint for a name: case and spaces at the ends don't change it. `known`: the ones `tintsFor` gave.

## `types/answers.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/types/answers.ts). How a piece of work answers whoever asked: done, or a plain sentence saying why not. One shape each, so a page, the API and a workflow read them alike.

**`type Decision`**<br>
Yes, or no with why.

```ts
type Decision = { ok: true } | { ok: false; message: string };
```

**`type Answer`**<br>
Done or not, each with what to say.

```ts
type Answer = { ok: true; message: string } | { ok: false; message: string };
```

**`type Saved`**<br>
What was saved, or the box that is wrong and why.

```ts
type Saved = { ok: true; id: number } | { ok: false; field: string; message: string };
```

**`type BlockAnswer`**<br>
What a plugin's page answers to a post: shown on the form it came from (`_form`), or at the top of the page.

```ts
type BlockAnswer = {
	ok?: boolean; message?: string; errors?: Record<string, string>; values?: Record<string, string>; _form?: string;
	action?: { label: string; href: string; print?: boolean };
	reveal?: {
	  label: string;
	  value: string;
	  hint?: string;
	  /** The same thing for a phone's camera. */
	  qr?: { path: string; n: number };
	}
} | null;
```

## `types/booking.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/types/booking.ts). A booking's status, said once for the database, the rules and the pages.

**`type BookingStatus`**<br>
Where a booking is: from put together to brought back.

```ts
type BookingStatus = 'draft' | 'reserved' | 'out' | 'returned' | 'cancelled';
```

## `types/page-data.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/types/page-data.ts). What a plugin page's component gets, read from the function that loads it, so the two can't drift apart.

**`type PageData`**<br>
What `load` answers when there is a page to draw: without its redirects and its "not here".

```ts
type PageData<Load extends (...args: never[]) => Promise<unknown>> = Exclude<Awaited<ReturnType<Load>>, { missing: string } | { redirect: string } | null | undefined>;
```

## `types/plugin-context.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/types/plugin-context.ts). The parts of a plugin's context that its own functions ask for. A function that takes one of these can be called from a page, a hook, the API and a test alike.

**`type WorkContext`**<br>
The database, the core, the clock and who asks.

```ts
type WorkContext = Pick<HookContext, 'db' | 'core' | 'now' | 'zone' | 'staffId'>;
```

**`type SetContext`**<br>
The same with the plugin's settings.

```ts
type SetContext = Pick<HookContext, 'db' | 'core' | 'now' | 'zone' | 'staffId' | 'settings'>;
```

**`type PlainContext`**<br>
Without the time zone, for work that writes no day.

```ts
type PlainContext = Pick<HookContext, 'db' | 'core' | 'now' | 'staffId'>;
```

**`type Posted`**<br>
A page's action, with what was posted.

```ts
type Posted = PageContext & { form: FormData };
```

**`type ApiContext`**<br>
An API address's context: a hook's, and the program's own address for links.

```ts
type ApiContext = HookContext & { origin: string };
```

## `types/store.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/types/store.ts). Which database it is.

**`type Dialect`**<br>
SQLite in one file, or Postgres.

```ts
type Dialect = 'sqlite' | 'postgres';
```

## `wall.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/wall.ts). Wall-clock times in the program's zone: what somebody typed ("2026-12-05T15:00") as the instant it names. Pure; the core and the plugins (through src/plugins/kit.ts) read times the same way.

**`parts(d: Date, tz: string): { y: number; mo: number; d: number; h: number; mi: number; s: number; }`**<br>
A moment as the clock on the wall shows it.

**`wall(y: number, mo: number, d: number, h: number, mi: number, tz: string): Date`**<br>
The instant a wall-clock time names in a zone.

**`parseWall(v: string | null | undefined, tz: string): Date | null`**<br>
A datetime-local value ("2026-12-05T15:00") read in the zone, or null.

**`parseDay(v: string | null | undefined, tz: string): Date | null`**<br>
A date value ("2026-12-05") as the start of that day in the zone, or null.

**`toWall(d: Date, tz: string): string`**<br>
The value a datetime-local box shows for an instant, in the zone.

**`isDay(d: string): boolean`**<br>
Is this a day of the calendar, written 2027-01-01?

**`toDay(d: Date, tz: string): string`**<br>
The day an instant falls on, in the zone (YYYY-MM-DD).

## `widgets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/widgets.ts). Home, as each person arranges it ([opencinecheck.com/docs/counter/home](/docs/counter/home)): the sizes a widget has, one person's layout, and every change to it. Pure, so the page, the API and the tests share one set of rules. What a widget shows is in src/lib/server/widgets.ts.

**`interface Place`**<br>
Where a grid of widgets stands: who answers one widget, draws them all, opens the arranging, and takes a change.

```ts
interface Place { from: string; all: string; edit: string; act: string }
```

**`HOME_PLACE: Place`**<br>
Home's own addresses.

**`SIZES: Record<WidgetSize, { columns: number; label: string }>`**<br>
The sizes, small to large: how many of the twelve columns each takes, and what it is called.

**`ROWS_AT = { sixth: 3, quarter: 4, third: 5, half: 6, full: 10 }`**<br>
How many rows a list starts with at each size.

**`GROUPS: Record<WidgetGroup, string>`**<br>
The headings of the "Add a widget" list, in order: the everyday ones, then the menu's own groups.

**`interface Placed`**<br>
One widget on somebody's Home. `id` tells two of the same kind apart (notes).

```ts
interface Placed {
  id: string;
  key: string;
  size: WidgetSize;
  /** Which of its choices ("Tomorrow"). */
  choice?: string;
  /** A note's words, or a heading's. */
  text?: string;
}
```

**`interface HomeLayout`**<br>
One person's Home. `shortcuts` is null while they never chose any: the usual ones show.

```ts
interface HomeLayout { widgets: Placed[]; shortcuts: string[] | null }
```

**`type Offered`**<br>
A widget somebody may add: what a plugin or the core declares, with its full key ("pricing.unpaid").

```ts
type Offered = Pick<HomeWidget, 'title' | 'about' | 'choices' | 'slow'> & {
	key: string; group: WidgetGroup; icon: string; sizes: WidgetSize[]; words?: {
	  label: string;
	  max: number;
	  lines?: boolean;
	}
};
```

**`MOST_WIDGETS = 40`**<br>
The most widgets and shortcuts one Home holds.

**`MOST_SHORTCUTS = 24`**<br>
The most widgets and shortcuts one Home holds.

**`MOST_WORDS = 1000`**<br>
The longest note.

**`FIRST_HOME: HomeLayout`**<br>
What a person sees before they change anything, unless an administrator chose another start.

**`readLayout(v: unknown): HomeLayout | null`**<br>
Reads a layout from anywhere (the database, a request): what isn't one is dropped, never passed on.

- `v`: Anything.
- Returns The layout, or null when there is none in it.

**`type Change`**<br>
One change to a Home.

```ts
type Change =
	| { do: 'add'; key: string; size?: string; text?: string }
	| { do: 'remove'; id: string }
	| { do: 'earlier' | 'later'; id: string }
	/** Puts it before another one, or at the end. */
	| { do: 'place'; id: string; before: string | null }
	| { do: 'size'; id: string; size: string }
	| { do: 'choose'; id: string; choice: string }
	| { do: 'words'; id: string; text: string };
```

**`change(l: HomeLayout, offered: readonly Offered[], c: Change, place?: 'your Home' | 'this dashboard'): { ok: true; layout: HomeLayout; id: string } | { ok: false; message: string }`**<br>
Makes one change. Widgets of plugins that are switched off stay in the layout, in their place, and are stepped over: they come back where they were.

- `l`: The layout now. It isn't changed.
- `offered`: What this person may have on their Home.
- `c`: The change.
- `place`: What it is called in what a person is told: a dashboard is arranged by the same rules.
- Returns The new layout and the widget it was about, or what to tell the person.

**`choiceOf(o: Pick<Offered, 'choices'>, w: Pick<Placed, 'choice'>): string | null`**<br>
Which of its choices a widget shows: the one saved while it still has it, else its first.

**`greeting(now: Date, zone: string): string`**<br>
"Good morning" by the clock where the program is.
