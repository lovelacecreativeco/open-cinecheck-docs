---
title: The REST API
description: "Keys, scopes, addresses, errors and limits. Read the catalog, make bookings, and check gear out and in from another program, through JSON."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api.md
---

Other programs and phone apps read the catalog, bookings, borrowers and invoices, make and change bookings, check gear out
and in, and add borrowers, through JSON at `/api/v1/`. AI assistants use the same addresses as tools ([Connecting an AI assistant (MCP)](/docs/developers/mcp)).
**[Every address with a real request and answer](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api/rest.md)** has pages of its own.

There are three ways in. A **program** uses a key an administrator makes. A **person** signs in from an app and can do there
what their role allows here. And **your own website** can show your shop and take orders with a key that may stand in a public page:
[The shop on your own website](/docs/developers/shop-api). Installed plugins can add addresses of their own.

It is the **API** plugin: while the plugin is uninstalled every address answers 404, and no key works. Uninstalling turns every key off for good and signs every app out: installing it again brings none back, so make new keys.

## Keys

An administrator installs the API plugin under Settings → Plugins, then presses **Open** on its card there (or on its card on Settings) to reach **API keys** (`/admin/p/api`; not in the menu, to keep it short). A key has a
name and one or more scopes:

| Scope | Lets the key |
| --- | --- |
| `catalog:read` | Read models, items, kits, kit models and availability |
| `catalog:remove` | Delete an item that never went out, or a model that was never booked |
| `catalog:write` | Add models, items and kits; change an item's status, serial number and location; add and remove its codes and tags, a kit's too; add and remove pictures and choose the main one |
| `bookings:read` | Read bookings and their gear |
| `bookings:write` | Make, change and cancel bookings |
| `details:read` | Read what is kept on a model or item beyond the basics: value, purchase, your own fields and plugins’ fields |
| `custody:write` | Check gear out and in, by its label code or by number |
| `custody:backdate` | Record a return at its earlier time (scans kept while offline) |
| `borrowers:read` | Read borrowers: name, email, phone and group, what the borrowers list shows (never notes) |
| `borrowers:write` | Add borrowers and change their name, email, phone and group |
| `borrowers:remove` | Take somebody's details off for good, when they ask to be forgotten |
| `emails:read` | Read who was emailed, the subject and whether it went (never the words), and the automatic emails with their words |
| `pictures:sites` | Choose the sites pictures may be fetched from when they are given by a link |
| `emails:write` | Turn automatic emails on or off and change their words; send a failed email again, or stop one that is waiting |
| `activity:read` | Read who did what and when, in the words of the Activity page (names of borrowers only with `borrowers:read`) |
| `staff:read` | Read who is on the staff: name and role, never an email address |
| `setup:suggest` | Read how the program is set up (never a password or key) and suggest changes, which an administrator applies ([The set-up guide](/docs/settings/setup-guide)) |
| `shifts:read`, `shifts:clock` | Read who worked when; clock people in and out with their own number and PIN (while Time tracking is installed) |
| `waitlist:read`, `waitlist:write` | Read who waits for gear; put people on the waitlist, book it for them, take them off (while the Waitlist is installed) |
| `more-time:read`, `more-time:write` | Read who asks to keep a rental longer; say yes, which moves the return time, or no (while the Customer portal is installed) |
| `owed:read`, `owed:write`, `owed:manage` | Read who pays for lost and damaged gear; write it down, record a payment; settle it another way or give money back (while Incidents and repairs is installed) |
| `checkout-agreement:read`, `checkout-agreement:write` | Read signed checkout agreements, with the signatures on them; make the link a borrower signs one with on their own phone (while Checkout agreement is installed) |
| `profit:read`, `profit:manage` | Read what bookings earn and what a day of gear costs; write down costs (while Job profit is installed) |
| `long-loans:read`, `long-loans:write` | Read who keeps gear for months and when each was last heard of; ask one of them, or say the gear was seen (while Long loans is installed) |
| `shift-notes:read`, `shift-notes:write` | Read what staff leave for the next person; leave a note, tick one done (while Shift notes is installed) |
| `label-stocks:read`, `label-stocks:manage` | Read the label sheets and rolls you described; add, change and delete them (while Label stocks is installed) |
| `group-email:write` | Write to everyone on a list. Give it only to a program you trust with that (while Group email is installed) |
| `hours:read`, `hours:write`, `hours:manage` | Read the days you are closed; say you are back in a moment; close and open days (while Opening hours and closures is installed) |
| `handoff:read`, `handoff:write`, `handoff:manage` | Read handoffs; ask for one and hand over; approve or turn down (while Equipment handoff is installed) |
| `holds:read`, `holds:manage` | Read holds and strikes; place and lift holds, add and remove strikes (while Holds, strikes and no-shows is installed) |
| `shop:read`, `shop:write`, `shop:manage` | Read the shop’s orders; answer them; change what the shop shows (while Storefront is installed) |
| `certifications:read`, `certifications:write`, `certifications:manage` | Read certifications; grant and revoke certifications; add certifications (while Training and certifications is installed) |
| `productions:read`, `productions:write` | Read productions; decide on productions (while Productions is installed) |
| `audits:read`, `audits:write` | Read audits and what they found; start, scan into and close one, and count something regularly (while Inventory audits is installed) |
| `rooms:read`, `rooms:write`, `rooms:manage` | Read rooms and their bookings; ask for a room; say yes or no to rooms, and add them (while Room bookings is installed) |
| `vehicles:read`, `vehicles:write`, `vehicles:manage` | Read vehicles, their papers and trips; write trips, papers, costs and days off the road; add and change vehicles (while Vehicles is installed) |
| `crew:read`, `crew:write`, `crew:manage` | Read places on bookings, who is on them and the crew list; answer a question for a job; add places, ask, put people on and change the list (while Crew on jobs is installed) |
| `crew-costs:read`, `crew-costs:write` | Read what crew get and what is billed for them; change it (while Crew on jobs is installed) |
| `schedule:read`, `schedule:manage` | Read the staffing schedule; change the staffing schedule (while Staffing schedule is installed) |
| `service:read`, `service:write` | Read flags and the service log; flag gear and log service (while Maintenance flags is installed) |
| `invoices:write`, `invoices:manage` | Make and issue invoices; void invoices and write credit notes (while Pricing and invoices is installed) |
| `payments:write` | Write down payments (while Pricing and invoices is installed) |
| `quotes:read`, `quotes:write`, `quotes:manage` | Read quotes and contracts; make and send quotes and contracts; void contracts (while Pricing and invoices is installed) |
| `packages:read`, `packages:write`, `packages:manage` | Read packages; put packages on bookings; make and change packages (while Packages is installed) |
| `crm:read`, `crm:write`, `crm:manage` | Read companies, contacts and deals; add and change companies, contacts and deals; delete companies and contacts, name the stages of a deal (while CRM is installed) |
| `mail:read`, `mail:write` | Read conversations people shared out of their mailboxes; send and sort one’s own mail, for a person signed in from an app: a key has no mailbox (while Mailboxes is installed) |
| `projects:read`, `projects:write`, `projects:manage` | Read projects; make and change projects; reopen closed projects (while Projects and jobs is installed) |
| `insurance:read`, `insurance:write` | Read insurance certificates; add and remove insurance certificates (while Insurance certificates is installed) |
| `supply:read`, `supply:write`, `supply:manage` | Read suppliers, subrentals and orders; add suppliers, subrentals and orders; mark orders paid and cancel them (while Suppliers and subrentals is installed) |
| `incidents:read`, `incidents:write`, `incidents:manage` | Read incidents and repairs; report and follow up incidents; delete one opened by mistake (while Incidents and repairs is installed) |
| `booking-time:read`, `booking-time:write` | Read who worked on a booking and how long; start and stop timers and write time down (while Time on bookings is installed) |
| `booking-time-costs:read`, `booking-time-costs:write` | Read what an hour of each person costs; say it |
| `reports:read`, `reports:write`, `reports:manage` | Read every report, money and names included (but not what bookings earned: that takes `profit:read` too); make dashboards and alerts (a person signed in from an app only); set goals and schedule reports (while Reports and dashboards is installed) |
| `workflows:read`, `workflows:write`, `workflows:manage` | Read workflows; draft and start workflows; turn workflows on and off (while Workflows is installed) |
| `tasks:read`, `tasks:write` | Read tasks; add, change, finish and remove tasks (while Tasks is installed) |
| `keywords:read`, `keywords:write`, `keywords:manage` | Read keywords and what has them; make them and put them on records; rename and delete them (while Keywords is installed) |
| `time-off:read`, `time-off:write`, `time-off:manage` | Read who is away and what vacation is left; ask for time off and take it back; approve and decline it (while Staffing schedule is installed) |
| `portal:read`, `portal:write` | See who may sign in to the portal; invite somebody, shut them out, let them in and sign them out (while Customer portal is installed) |
| `ai:use` | Ask the AI model you connected. What you send goes to that model (while AI booking helper is installed) |
| `details:write` | Set your own fields and the plugins’ details on models, items and kit models |
| `sheets:read`, `sheets:people` | Get a whole spreadsheet: models, kits, items and categories; and the ones with people in them, borrowers and bookings |
| `invoices:read` | Read invoices: number, status, dates, totals in cents, borrower, booking and lines (Pricing adds this one; it is there while Pricing is installed) |

The key (`cck_<12 hex>_<48 hex>`) is shown once. The server keeps only the SHA-256 of its secret, compared in
constant time. **Turn off** stops a key from its next request and can't be undone; the page shows when each key was
last used (to the minute).

Send it on every request:

```
Authorization: Bearer cck_0123456789ab_…
```

## A person signs in from an app

A phone app shouldn't hold a key: a key belongs to a program, and whoever has the phone would have it. A person signs in
as themselves instead.

1. An administrator turns on **People can sign in from an app** under Settings → Plugins → API. It is off to begin with.
2. The person opens **Phones and apps** in the menu and presses **Make a code**. It works once, for 10 minutes, and is shown
   as text and as a QR code. The QR code is this server's API address with the code after `#connect=`.
3. The app sends it:

   ```
   POST /api/v1/connect
   { "code": "7KQMR-2XWPA", "device": "Sam’s phone" }
   ```

   and gets `{ "token": "cca_…", "expires_at": "…", "person": { "id", "name", "role", "device", "permissions" } }`. Keep the
   token where the phone keeps passwords. Send it as a key is sent: `Authorization: Bearer cca_…`.

What the person may do is asked again on every request, so a role changed now counts now. Hide what isn't in
`permissions`; the server refuses it anyway. What they do is in Activity under their name.

It ends when the app hasn't been used for 90 days, when the person signs it out there or under **Phones and apps**, when an
administrator does, and with everything that ends their other sign-ins (a new password, being removed). `POST /sign-out`
ends it from the app. Every one of these is a 401 on the next request: show the sign-in screen.

## Building a phone app on it

- **Start** with `GET /api/v1`, which needs no key: the program's name, words and time zone, and whether people can sign in from an app.
  Use the program's words on screen. A school says "student", a rental house says "customer".
- **The first screen** is `GET /today`: who picks up, what comes back and what is late, each with its gear in words.
- **A scan** is `GET /lookup?code=`: an item (by its label or one of its other codes), a kit, or counted stock. It changes
  nothing. `POST /bookings/{id}/check-out` and `POST /check-in` do.
- **A refusal** has a `message` for a person to read, and sometimes a `url`: the page here where they can finish it (a
  signature, say). Open it in the phone's browser.
- **Offline**, keep the scans with their times and an `Idempotency-Key` for each, and send them when there is a connection.
  `came_back_at` with `why` records a return at the time it happened, up to 48 hours back. Sent twice, it is done once.
- **A copy on the phone**: see "Keeping a copy" below.
- **Pictures** come as an address on this server that needs no key and never changes, so a phone can keep them.

## What stays the same

An app on a phone can't be changed the day the server is. So within `/api/v1`:

- An address, a field, a scope and an error code, once released, keeps its name and its meaning. None is taken away.
- New addresses, new fields in answers and new optional parameters can come at any time. **Ignore what you don't know.**
- A new word can join a list of them (a status, a kind). Have an answer for one you haven't seen.
- The words in `message` can change. Decide on `code`, never on `message`.

A test compares the API with a list of everything released (`tests/api-contract.txt`) and fails when something is gone. A
change that can't keep to this would be `/api/v2`, beside this one.

## Addresses

The full list, with every parameter and shape, is the OpenAPI 3 document at `/api/v1/openapi.json` (no key needed).
It is written from the same route table the server dispatches on (`src/lib/operations/routes.ts`), with what installed
plugins add, and a unit test fails when a route is missing from it.

[Address by address](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api/rest.md) shows each one with its parameters, fields and statuses, a real request and the real answer to it.

| Method and path | Scope | What |
| --- | --- | --- |
| `GET /` | none | What this address is: the program's name, words and time zone, and whether people can sign in from an app |
| `POST /connect` | none | Sign a person in from an app (above) |
| `POST /sign-out` | any | Sign this app out |
| `GET /me` | any | The key's name and scopes, or the person and what their role allows; the program's name, words and time zone; the time now |
| `GET /home`, `PATCH /home` | any | The person's own [Home](/docs/counter/home), with what each widget shows now; arrange it one step at a time. A key has none (409) |
| `GET /home/widgets`, `GET /home/widget` | any | What they may put on it, and what one widget shows: for a phone's own home screen, say |
| `GET /lookup?code=` | catalog:read | What a scanned code is: an item, a kit or counted stock |
| `GET /models`, `GET /models/{id}` | catalog:read | Models, with their picture, options and how many are in service; `q` filters by name, `category_id` by category |
| `GET /models/{id}/details`, `GET /items/{id}/details` | details:read | Value, purchase, your own fields and plugins' fields |
| `POST /items/{id}/replace` | catalog:write | A new item in an old one’s place: its model, option, location and kit. `why` is `retired` or `lost`; the old one keeps its history. Answers the new item |
| `POST /models`, `PATCH /models/{id}` | catalog:write | Add a model, with `count` items of it or, `tracking` `bulk`, that many on hand; change its name, category, description or, for counted stock, `location` |
| `POST /models/{id}/new-items`, `POST /models/{id}/stock` | catalog:write | Add items, how many or by `serials`; for counted stock, set how many are on hand and in repair |
| `POST /kits`, `PATCH /kits/{id}` | catalog:write | Make an empty kit; change its name, status or `location` (put on every item in it) |
| `POST /models/{id}/items` | catalog:write | Move `item_ids` that were put in under the wrong model to this one, all of them or none |
| `POST /kits/{id}/items`, `DELETE /kits/{id}/items?item_id=` | catalog:write | Put an item in a kit (with `move`, out of the kit it is in), or take it out |
| `POST /kits/{id}/break-up` | catalog:write | Its pieces are loose items again and the kit is retired |
| `GET /label-queue` | catalog:read | The print list: labels still to be printed, at most 1,000. An app’s person needs `labels`, here and below |
| `POST /label-queue`, `DELETE /label-queue?item_id=` | catalog:write | Put some on it (`item_ids`, `kit_ids`), or take one off (`item_id` or `kit_id`) without printing it |
| `POST /label-queue/blank` | catalog:write | Codes for `count` blank labels, stuck on before the gear is in the list. Send them as `codes` when you add items, or `code` for a kit |
| `POST /label-queue/printed` | catalog:write | These `codes` were printed on a printer of your own: they come off the list |
| `GET /label-formats` | catalog:read | What labels can be printed on, the ready-made looks, and every field a design's words can hold |
| `POST /labels` | catalog:write | Labels as a PDF: `item_ids` and `kit_ids`, or `waiting` for the print list. `lost` names each label that loses something ([more](#printing-labels)) |
| `GET /items/{id}/label`, `GET /kits/{id}/label` | catalog:read | One label as a PDF, to look at or send on. It stays on the print list |
| `GET /label-designs` | catalog:read | The designs people saved |
| `POST /label-designs`, `PATCH /label-designs/{id}`, `DELETE /label-designs/{id}` | catalog:write | Make a design, from a `look` or a drawing; change it; delete it. An app’s person needs `settings` |
| `GET /label-stocks`, `GET /label-stocks/{id}`, `GET /label-stocks/{id}/test-page` | label-stocks:read | The sheets and rolls you described; one of them; its test page as a PDF |
| `POST /label-stocks`, `PATCH /label-stocks/{id}`, `DELETE /label-stocks/{id}` | label-stocks:manage | Add a sheet or a roll by its numbers, change it, delete it |
| `GET /models/{id}/combine?with=`, `GET /kit-models/{id}/combine?with=` | catalog:read | What making another one part of this one would move, and `problem` when it can’t be done |
| `POST /models/{id}/combine`, `POST /kit-models/{id}/combine` | catalog:write | Do it: for gear that is in the catalog twice. **It can’t be undone.** An app’s person needs `settings` |
| `GET /models/{id}/pictures`, `GET /kit-models/{id}/pictures` | catalog:read | Its pictures, the main one first, with what each shows and where it came from |
| `POST /models/{id}/pictures`, `POST /kit-models/{id}/pictures` | catalog:write | Add one (below). Answers with the pictures there now, as do the next two |
| `PATCH /models/{id}/pictures`, `PATCH /kit-models/{id}/pictures` | catalog:write | Choose the `main` one |
| `DELETE /models/{id}/pictures?picture=`, `DELETE /kit-models/{id}/pictures?picture=` | catalog:write | Take one off |
| `GET /picture-sites` | catalog:read | The sites pictures may be fetched from by their links |
| `PATCH /picture-sites` | pictures:sites | Set that whole list (`sites`). `example.com` covers every address under it |
| `GET /picture-links` | catalog:read | Pictures asked for by their links, newest first, and what became of each: `waiting`, `done` or `failed` with `why` |
| `POST /picture-links` | catalog:write | Ask for one: `url`, and `model_id` or `kit_model_id`. Fetched in the background, once its site is allowed |
| `POST /picture-links/{id}/retry`, `DELETE /picture-links/{id}` | catalog:write | Try a failed one again, or give up on one. An app’s person needs `settings` |
| `PATCH /models/{id}/details` | details:write | Set a detail of a model |
| `DELETE /models/{id}` | catalog:remove | Delete a model that was never booked |
| `GET /sheets` | sheets:read | A spreadsheet of everything |
| `GET /detail-fields` | any | The details that can be kept on a record |
| `GET /categories`, `GET /locations` | catalog:read | The lists gear is filed under |
| `PATCH /locations/{id}` | catalog:write | Put a location at another `place` in the order staff walk them in |
| `GET /items`, `GET /items/{id}` | catalog:read | Items: status, location, kit, and while one is out its `booking_id` and `due_at`. `q` finds by code, serial or model; `where` is out, overdue or in; `status` and `model_id` filter |
| `PATCH /items/{id}` | catalog:write | Change `status`, `serial` or `location`; only what is sent changes |
| `POST /items/{id}/codes`, `DELETE /items/{id}/codes?code=` | catalog:write | Add a maker's barcode or a tag's number (`code`, with `kind` nfc or rfid for a tag), or take one off. A code is one thing's only: a taken one is a 409 that says whose |
| `GET /kits`, `GET /kits/{id}` | catalog:read | Kits (`q` finds by code or name), one with its items |
| `POST /kits/{id}/codes`, `DELETE /kits/{id}/codes?code=` | catalog:write | The same for a kit |
| `GET /kit-models` | catalog:read | Kit models and how many kits are in service |
| `GET /kit-models/{id}/contents` | catalog:read | What a kit of this kind should hold, and what most of them hold now (`usual`) |
| `POST /kit-models/{id}/contents` | catalog:write | Save that list, whole. It moves no gear. `GET /kits/{id}` then says in `check` what each kit lacks |
| `GET /kit-models/{id}/details` | details:read | A kit model's other details |
| `PATCH /kit-models/{id}/details` | details:write | Set a detail of a kit model |
| `GET /availability?model_id=&from=&to=` | catalog:read | How many are free, counted as a booking is checked (`kit_model_id` or `option_id` too) |
| `GET /availability/days?model_id=` (or `kit_model_id=`), `&option_id=&from=&days=` | catalog:read | The fewest free on each day, for a calendar: 14 days from today unless you say, 62 at most |
| `GET /today` | bookings:read | A day at the counter: pick-ups, returns, what is late, and in `dropped_off` what was left here and isn't scanned yet; `date` for another day. Pick-ups from days before that never went out stay on it |
| `GET /bookings`, `GET /bookings/{id}` | bookings:read | Bookings with their lines; `status`, `borrower_id` and dates filter |
| `GET /bookings/{id}/gear` | bookings:read | What went out, what is back, and what waits on something |
| `GET /bookings/{id}/list` | bookings:read | A list to work from, in groups: `kind=pull` to get ready, `out` what went, `due` what is still out, `booked` all of it. `file=pdf` adds the PDF |
| `POST /bookings` | bookings:write | Make a booking (below) |
| `PATCH /bookings/{id}` | bookings:write | Change `return_at`, the `note`, or both; `no_end: true` in place of `return_at` takes the end date away |
| `POST /bookings/{id}/lines` | bookings:write | Set how many of a model or kit model are on it (`qty` 0 takes it off) |
| `POST /bookings/{id}/check-out` | custody:write | Check one thing out by its `code` (below) |
| `POST /check-in` | custody:write | Check one thing in by its `code` |
| `POST /bookings/{id}/count-out`, `POST /bookings/{id}/count-in` | custody:write | The same for counted stock, by number (below) |
| `POST /bookings/{id}/dropped-off` | custody:write | Its gear was left here and isn't scanned yet: not overdue from now on, and each piece checked in later is recorded as back now. `on` false takes it back |
| `POST /bookings/{id}/ready`, `POST /bookings/{id}/put-back` | custody:write | Set gear aside before the pickup, by its `code`, or by `line_id` and `qty`; take something off that list |
| `POST /bookings/{id}/hand-over` | custody:write | Hand over everything set aside, in one call, on the pickup day |
| `POST /bookings/{id}/reopen` | bookings:write | Put a cancelled one back, if its gear is still free |
| `POST /bookings/{id}/cancel` | bookings:write | Cancel one, by the core's rules (gear out can't be cancelled) |
| `GET /borrowers`, `GET /borrowers/{id}` | borrowers:read | Borrowers; `q` filters by name or email |
| `GET /borrowers/{id}/booking-steps` | borrowers:read | What somebody still needs before they can book, from every plugin that is on, in words for them |
| `POST /borrowers`, `PATCH /borrowers/{id}` | borrowers:write | Add one (409 `exists` when the email is on file), or change one |
| `POST /borrowers/{id}/remove-details` | borrowers:remove | Take somebody's details off for good. Their bookings stay, without the name. 409 `refused` while something is open, with why. `details_removed_at` on a borrower says when it was done, so take them out of your own records too |
| `GET /borrowers/{id}/details` | borrowers:read | A borrower's other details |
| `PATCH /borrowers/{id}/details` | borrowers:write | Set a detail of a borrower |
| `DELETE /borrowers/{id}` | borrowers:remove | Delete a borrower with no history |
| `GET /shop/info` | website key | The shop itself: its name, times, places and rules |
| `POST /shop/cart`, `GET /shop/cart`, `PATCH /shop/cart` | website key | A cart: start it, read it with prices, change its days and gear |
| `POST /shop/checkout`, `POST /shop/confirm`, `GET /shop/order` | website key | Place the order, confirm it from the emailed link, see how it stands |
| `POST /shop/sign-in`, `POST /shop/session`, `DELETE /shop/session` | website key | A customer signs in with an emailed link, and out (Customer portal adds these and the next ones) |
| `GET /shop/me`, `PATCH /shop/me`, `POST /shop/me/email` | website key | Who is signed in; change their name or phone; ask to use another email |
| `GET /shop/me/rentals`, `POST /shop/me/rentals/{id}/more-time`, `DELETE /shop/me/rentals/{id}/more-time` | website key | Their rentals; ask to keep one longer; take that back |
| `GET /shop/me/documents`, `POST /shop/me/quotes/{id}/accept` | website key | Their invoices and quotes; accept a quote |
| `GET /shop/me/certificates`, `POST /shop/me/certificates` | website key | Their certificates of insurance; send one |
| `GET /shop/products` | catalog:read | What the shop shows (Storefront adds this one; a website key reads it too): packages and gear with words, pictures and day prices; `kind` filters, and with `from` and `to` (days) how many are free. Days the shop is closed are refused with the next open day |
| `GET /shop-orders`, `GET /shop-orders/{id}` | shop:read | Orders from the shop and the kiosk, and how each stands (Storefront adds these) |
| `POST /shop-orders/{id}/confirm`, `POST /shop-orders/{id}/decline` | shop:write | Answer an order that waits for your yes |
| `POST /shop-orders/{id}/keep`, `POST /shop-orders/{id}/sorted` | shop:write | Keep the gear though the deposit isn’t paid; say a payment that came too late is sorted out |
| `GET /shop-requests`, `GET /shop-requests/{id}` | shop:read | Requests with nothing booked yet |
| `POST /shop-requests/{id}/book`, `POST /shop-requests/{id}/refuse` | shop:write | Book one, or turn it down |
| `POST /shop-listing`, `POST /shop-listing/remove` | shop:manage | Put gear on the shop or change its words; take it off |
| `GET /shop-people`, `GET /shop-places` | shop:read | Who and where the shop’s pages show |
| `GET /shop-searches` | shop:read | What visitors searched for and didn’t find: the words and how many looked, never who |
| `POST /shop-people`, `POST /shop-people/{id}/remove` | shop:manage | Add somebody to the About page; take them off |
| `POST /shop-places`, `POST /shop-places/{id}/remove` | shop:manage | Add a place to the Locations page; take it off |
| `GET /invoices`, `GET /invoices/{id}` | invoices:read | Invoices with their lines; `status`, `borrower_id` and `booking_id` filter |
| `POST /tag-reads` | custody:write | Send every tag a reader saw (Tags adds these six). The answer sorts them; nothing changes yet ([below](#a-whole-case-at-once)) |
| `GET /tag-reads`, `GET /tag-reads/{id}` | custody:write | The lists waiting to be confirmed, and one as it stands now |
| `POST /tag-reads/{id}/check-out`, `POST /tag-reads/{id}/check-in` | custody:write | Confirm one: what is ready goes out or comes in, each piece by the rules of an ordinary scan. A key may only when the plugin's settings allow it |
| `GET /shifts` | shifts:read | Who worked when, for the pay run (Time tracking adds these) |
| `POST /shifts/approve` | shifts:manage | Approve hours |
| `POST /shifts/reopen` | shifts:manage | Open approved hours again |
| `POST /clock` | shifts:clock | Clock somebody in or out by their `number` and `pin`, as the shared clock does |
| `GET /waitlist` | waitlist:read | Who waits for gear, and how it ended for those who did (the Waitlist adds these) |
| `POST /waitlist` | waitlist:write | Put somebody on: `borrower_id`, `model_id` or `kit_model_id`, `qty`, `from`, `to` |
| `POST /waitlist/{id}/book`, `POST /waitlist/{id}/remove` | waitlist:write | Book what they wait for, by the usual rules; or take them off |
| `GET /more-time` | more-time:read | Who asks for more time and waits for an answer (the Customer portal adds these) |
| `POST /more-time/{id}/give`, `POST /more-time/{id}/refuse` | more-time:write | Yes, until the time asked for or another `until`; or no, with an `answer` they read |
| `GET /portal-access/{id}` | portal:read | Whether a borrower may use the portal (Customer portal adds these) |
| `POST /portal-access/{id}/invite` | portal:write | Invite a borrower to the portal |
| `POST /portal-access/{id}/shut-out` | portal:write | Shut a borrower out of the portal |
| `POST /portal-access/{id}/let-in` | portal:write | Let a borrower into the portal again |
| `POST /portal-access/{id}/sign-out` | portal:write | Sign a borrower out of the portal everywhere |
| `GET /owed` | owed:read | What is owed for lost and damaged gear (Incidents and repairs adds these) |
| `POST /incidents/{id}/owed` | owed:write | Write down who pays for an incident, how much and by when |
| `POST /owed/{id}/payments` | owed:write | Record a payment, whole or in part |
| `POST /owed/{id}/settle`, `POST /owed/{id}/give-back`, `POST /owed/{id}/reopen` | owed:manage | Settle it another way; money that goes back; open it again |
| `GET /long-loans` | long-loans:read | Loans with no end date and long ones, the one longest unheard of first (Long loans adds these) |
| `POST /long-loans/{id}/ask`, `POST /long-loans/{id}/seen` | long-loans:write | Ask whoever has it by email; or say the gear was seen, by the booking's id |
| `GET /shift-notes` | shift-notes:read | The notes for the next person at the counter that are up now (Shift notes adds these) |
| `POST /shift-notes` | shift-notes:write | Leave one: `text`, how long it stays up, and the booking it is about |
| `POST /shift-notes/{id}/done`, `POST /shift-notes/{id}/read` | shift-notes:write | Tick one done; say you have read one (a person, never a key) |
| `GET /group-emails` | group-email:write | The last 50 messages to a group (Group email adds these) |
| `POST /group-emails` | group-email:write | Write one to a list. Nothing is sent: the answer says how many people it is for |
| `POST /group-emails/{id}/send`, `POST /group-emails/{id}/stop` | group-email:write | Send it to them; stop the rest |
| `POST /tag-reads/{id}/record` | custody:write | Record one in its audit |
| `GET /closures` | hours:read | List the days you are closed (Opening hours and closures adds these) |
| `POST /closures`, `DELETE /closures/{id}` | hours:manage | Close on a day; open again on a day |
| `POST /back-in-a-moment` | hours:write | Say on the home page that you are back in a moment |
| `GET /holds`, `GET /holds/{id}` | holds:read | List holds; one hold (Holds, strikes and no-shows adds these) |
| `GET /strikes` | holds:read | List strikes |
| `POST /holds`, `POST /holds/{id}/lift` | holds:manage | Put somebody on hold; lift a hold |
| `POST /strikes`, `POST /strikes/{id}/remove` | holds:manage | Add a strike; remove a strike |
| `GET /handoffs`, `GET /handoffs/{id}` | handoff:read | List handoffs; one handoff (Equipment handoff adds these) |
| `POST /handoffs`, `POST /handoffs/{id}/hand-over`, `POST /handoffs/{id}/cancel` | handoff:write | Ask to pass a booking on, or with `codes` only some of what is out; hand it over now; cancel it |
| `POST /handoffs/{id}/approve`, `POST /handoffs/{id}/deny` | handoff:manage | Approve it, or turn it down: not one you asked for yourself |
| `GET /certifications` | certifications:read | List certifications (Training and certifications adds these) |
| `GET /certification-grants` | certifications:read | List who was granted what |
| `POST /certifications` | certifications:manage | Add a certification |
| `POST /certification-grants`, `POST /certification-grants/{id}/revoke` | certifications:write | Grant somebody a certification; revoke a certification |
| `GET /productions`, `GET /productions/{id}` | productions:read | List productions; one production (Productions adds these) |
| `POST /productions/{id}/approve`, `POST /productions/{id}/send-back` | productions:write | Approve a production; send a production back |
| `GET /audits`, `GET /audits/{id}`, `GET /audit-results`, `GET /audit-plans` | audits:read | List audits, open or closed; one audit; what closed ones found, by audit or state; what is counted regularly (Inventory audits adds these) |
| `POST /audits`, `POST /audits/{id}/scan`, `POST /audits/{id}/close` | audits:write | Start an audit; scan a label into it; close it |
| `POST /audit-plans`, `POST /audit-plans/{id}/start`, `POST /audit-plans/{id}/stop` | audits:write | Count something regularly; start it; stop reminding |
| `GET /rooms` | rooms:read | List rooms (Room bookings adds these) |
| `GET /room-bookings`, `GET /room-bookings/{id}` | rooms:read | List room bookings and requests; one room booking |
| `POST /room-bookings`, `POST /room-bookings/{id}/cancel` | rooms:write | Ask for a room; cancel a room booking |
| `POST /room-bookings/{id}/approve`, `POST /room-bookings/{id}/deny` | rooms:manage | Say yes to a room request; turn a room request down |
| `POST /rooms` | rooms:manage | Add a room |
| `GET /rooms/{id}` | rooms:read | One room |
| `PATCH /rooms/{id}` | rooms:manage | Change a room's name or notes |
| `POST /rooms/{id}/in-use` | rooms:manage | Take a room out of use, or put it back |
| `DELETE /rooms/{id}` | rooms:manage | Delete a room nobody ever booked |
| `GET /vehicles`, `GET /vehicles/{id}` | vehicles:read | List vehicles; one vehicle (Vehicles adds these) |
| `GET /vehicle-trips`, `GET /vehicle-trips/{id}` | vehicles:read | List trips, by vehicle or booking; one trip |
| `GET /vehicle-papers`, `GET /vehicle-costs`, `GET /vehicle-blocks` | vehicles:read | Papers and the day each runs out; services, fuel and other costs; times off the road |
| `POST /vehicle-trips` | vehicles:write | Who drives, and what the dial says |
| `POST /vehicles/{id}/papers`, `DELETE /vehicle-papers/{id}` | vehicles:write | Write a paper with its last day; remove it |
| `POST /vehicles/{id}/costs`, `POST /vehicles/{id}/blocks`, `DELETE /vehicle-blocks/{id}` | vehicles:write | Write down a service or a cost; keep one off the road; let it be booked again |
| `POST /vehicles`, `PATCH /vehicles/{id}`, `DELETE /vehicles/{id}`, `DELETE /vehicle-costs/{id}` | vehicles:manage | Add, change and stop keeping a vehicle; remove a line of its log |
| `POST /vehicles/{id}/loadouts`, `POST /vehicles/{id}/loadouts/stop` | vehicles:manage | Offer a package as a loadout; stop offering it |
| `GET /crew-places`, `GET /crew-places/{id}` | crew:read | List places on bookings, by booking or by person; one place with who is on it (Crew on jobs adds these) |
| `GET /crew`, `GET /crew/{id}`, `GET /crew-asks`, `GET /crew-away` | crew:read | The crew list; who was asked and what they said; days away |
| `POST /crew-asks/{id}/yes`, `POST /crew-asks/{id}/no`, `POST /crew-places/{id}/leave` | crew:write | Answer a question for somebody; say they can't come after all |
| `POST /crew-places`, `PATCH /crew-places/{id}`, `DELETE /crew-places/{id}` | crew:manage | Add places to a booking, change one, take it off |
| `POST /crew-places/{id}/ask`, `POST /crew-asks/{id}/stop` | crew:manage | Ask somebody for a place; take the question back |
| `POST /crew-places/{id}/person`, `DELETE /crew-places/{id}/person` | crew:manage | Put somebody on; take them off |
| `POST /bookings/{id}/crew/move`, `POST /bookings/{id}/crew/keep` | crew:manage | After the booking moved: move its places along, or keep them where they are |
| `POST /crew`, `POST /crew/staff`, `PATCH /crew/{id}`, `DELETE /crew/{id}` | crew:manage | Add a freelancer or a company, add somebody on staff, change them, take them off the list |
| `POST /crew/{id}/away`, `DELETE /crew-away/{id}` | crew:manage | Write down days somebody is away; remove them |
| `GET /crew-costs`, `GET /crew-costs/{id}`, `GET /crew-pay` | crew-costs:read | What each place costs and is billed at; what each person usually gets |
| `PATCH /crew-costs/{id}`, `PATCH /crew-pay/{id}` | crew-costs:write | Change either |
| `GET /schedule` | schedule:read | List the published schedule (Staffing schedule adds these) |
| `POST /schedule`, `DELETE /schedule/{id}`, `POST /schedule/publish` | schedule:manage | Put a shift on the schedule; take a shift off the schedule; publish the schedule |
| `POST /schedule/{id}/give` | schedule:manage | Give a shift to somebody else |
| `POST /staff/{id}/availability` | schedule:manage | Say when somebody can work |
| `GET /staff/{id}/availability` | schedule:read | When somebody can work |
| `GET /time-off/balances` | time-off:read | How many days of vacation everybody has left |
| `GET /time-off` | time-off:read | List time off |
| `GET /time-off/{id}` | time-off:read | One request for time off |
| `POST /time-off` | time-off:write | Ask for time off |
| `POST /time-off/{id}/approve` | time-off:manage | Approve time off |
| `POST /time-off/{id}/decline` | time-off:manage | Decline time off |
| `POST /time-off/{id}/cancel` | time-off:write | Take time off back |
| `GET /services` | service:read | List what was serviced (Maintenance flags adds these) |
| `GET /gear-flags` | service:read | List flagged items |
| `POST /items/{id}/flag`, `POST /items/{id}/flag/clear` | service:write | Flag an item; clear an item’s flag |
| `PATCH /items/{id}/details` | details:write | Set a detail of an item |
| `GET /items/{id}/short-without` | catalog:read | Which bookings would be short without an item |
| `POST /items/{id}/duplicate` | catalog:write | Add more items like one |
| `DELETE /items/{id}` | catalog:remove | Delete an item that never went out |
| `POST /services` | service:write | Log a service or repair |
| `POST /service-intervals` | service:write | Set how often a model is serviced |
| `GET /quotes`, `GET /quotes/{id}` | quotes:read | List quotes; one quote, with its lines (Pricing and invoices adds these) |
| `GET /contracts`, `GET /contracts/{id}` | quotes:read | List contracts; one contract |
| `GET /quotes/{id}/pdf`, `GET /contracts/{id}/pdf` | quotes:read | A quote or a contract as the PDF the customer gets, in base64 |
| `GET /invoices/{id}/pdf`, `GET /invoices/{id}/proforma-pdf`, `GET /bookings/{id}/delivery-note` | invoices:read | An invoice, a proforma or a booking's delivery note as a PDF. The first delivery note takes its number |
| `GET /bookings/{id}/checkout-agreement`, `GET /bookings/{id}/checkout-agreement-to-sign` | checkout-agreement:read | The signed checkout agreement as a PDF; the same to sign on paper (Checkout agreement adds these) |
| `POST /bookings/{id}/checkout-agreement/link` | checkout-agreement:write | A link the borrower signs it with on their own phone, good for 30 minutes and once |
| `POST /invoices`, `POST /invoices/{id}/charges`, `POST /invoices/{id}/charges/remove`, `POST /invoices/{id}/recalculate` | invoices:write | Make a booking’s invoice; add a charge to a draft invoice; take a charge off a draft invoice; work out a draft invoice again |
| `POST /invoices/{id}/issue`, `POST /invoices/{id}/email`, `POST /invoices/{id}/proforma` | invoices:write | Issue an invoice; email an open invoice to the customer; make a proforma of a draft invoice |
| `POST /invoices/{id}/payments` | payments:write | Write down a payment |
| `POST /invoices/{id}/credit`, `POST /invoices/{id}/void` | invoices:manage | Write a credit note; void an open invoice |
| `POST /invoices/{id}/payments/remove` | invoices:manage | Take a payment written down by mistake off an invoice |
| `GET /receipts` | invoices:read | List counter receipts |
| `GET /receipts/{id}/pdf` | invoices:read | A counter receipt's PDF |
| `GET /payment-methods` | invoices:read | List the ways to pay at the counter |
| `POST /quotes`, `POST /quotes/{id}/lines`, `POST /quotes/{id}/lines/remove`, `POST /quotes/{id}/send` | quotes:write | Make a quote; add a line to a draft quote; take a line off a draft quote; send a quote |
| `POST /quotes/{id}/email`, `POST /quotes/{id}/invoice` | quotes:write | Email a sent quote to the customer; make the invoice of an accepted quote |
| `PATCH /quotes/{id}` | quotes:write | Change a draft quote's dates and note |
| `POST /quotes/{id}/accept` | quotes:write | Say a customer accepted a quote |
| `POST /quotes/{id}/decline` | quotes:write | Say a customer declined a quote |
| `POST /quotes/{id}/change-asked/done` | quotes:write | Say a change asked for on a quote is dealt with |
| `POST /quotes/{id}/booking` | quotes:write | Link an accepted quote to a booking |
| `POST /contracts` | quotes:write | Make a contract |
| `POST /contracts/{id}/void` | quotes:manage | Void a contract |
| `POST /contracts/{id}/signature` | quotes:write | Write down that a customer signed a contract on paper |
| `POST /contracts/{id}/change-asked/done` | quotes:write | Say a change asked for on a contract is dealt with |
| `GET /packages`, `GET /packages/{id}` | packages:read | List packages; one package, with its gear (Packages adds these) |
| `POST /packages`, `POST /packages/{id}/gear`, `POST /packages/{id}/gear/remove`, `DELETE /packages/{id}` | packages:manage | Make a package; set how many of something are in a package; take gear out of a package; remove a package |
| `POST /bookings/{id}/packages`, `POST /bookings/{id}/packages/remove` | packages:write | Put a package on a booking; take a package off a booking |
| `GET /companies`, `GET /companies/{id}` | crm:read | List companies; one company (CRM adds these) |
| `GET /contacts`, `GET /contacts/{id}` | crm:read | List contacts; one contact |
| `GET /crm-notes` | crm:read | List notes about companies and contacts |
| `POST /companies`, `PATCH /companies/{id}`, `POST /companies/{id}/notes` | crm:write | Add a company; change a company; write a note about a company |
| `POST /contacts`, `PATCH /contacts/{id}`, `POST /contacts/{id}/notes` | crm:write | Add a contact; change a contact; write a note about a contact |
| `DELETE /companies/{id}` | crm:manage | Delete a company for good |
| `DELETE /contacts/{id}` | crm:manage | Delete a contact for good |
| `GET /deals`, `GET /deals/{id}`, `GET /deal-notes`, `GET /deal-stages` | crm:read | List deals; one deal; notes about deals; the stages a deal goes through |
| `POST /deals`, `PATCH /deals/{id}`, `POST /deals/{id}/move`, `POST /deals/{id}/notes` | crm:write | Add a deal; change a deal; move it to another stage; write a note about it |
| `DELETE /deals/{id}` | crm:manage | Delete a deal for good |
| `POST /deals/{id}/links` | crm:write | Put a record on a deal |
| `GET /deal-links` | crm:read | List what came of deals |
| `DELETE /deal-links/{id}` | crm:write | Take a record off a deal |
| `POST /deal-stages`, `PATCH /deal-stages/{id}`, `DELETE /deal-stages/{id}` | crm:manage | Add a stage; rename or move one; delete one with nothing in it |
| `GET /mailboxes`, `GET /mailboxes/{id}/conversations`, `GET /mail/{id}`, `GET /mail/{id}/about` | mail:read | The mailboxes of the person signed in; the conversations in one; one conversation; what it may be about (Mailboxes adds these). A key is refused: it has no mailbox |
| `GET /shared-mail`, `GET /shared-mail/{id}` | mail:read | Conversations people shared; one, with its emails. A key may read these |
| `POST /mailboxes/{id}/send`, `POST /mail/{id}/answer`, `POST /mail/{id}/do`, `POST /mail/{id}/share`, `DELETE /shared-mail/{id}` | mail:write | Send an email; answer one; archive, star, label or move a conversation; share it; stop sharing. For a person signed in, not a key |
| `GET /projects`, `GET /projects/{id}` | projects:read | List projects; one project, with its jobs (Projects and jobs adds these) |
| `GET /deliveries`, `GET /deliveries/{id}` | projects:read | List deliveries and collections; one delivery |
| `GET /project-services` | projects:read | List the services a project can have |
| `POST /project-services`, `POST /project-services/{id}/price` | projects:manage | Add a service to that list; change its price |
| `POST /projects`, `PATCH /projects/{id}`, `POST /projects/{id}/status`, `POST /projects/{id}/jobs` | projects:write | Make a project; change a project; change a project’s status; book gear for a project |
| `POST /projects/{id}/bookings`, `POST /projects/{id}/bookings/take-off`, `POST /projects/{id}/services`, `POST /projects/{id}/costs` | projects:write | Put a booking on a project; take a booking off a project; add a service to a project; write down a cost of a project |
| `POST /projects/{id}/close` | projects:write | Close and lock a project |
| `POST /bookings/{id}/deliveries` | projects:write | Plan a delivery or a collection |
| `GET /bookings/{id}/short` | bookings:read | What a booking is short of, and what would work |
| `GET /out` | bookings:read | What is out now, who has it, and how late it is |
| `GET /shortages` | bookings:read | What reserved bookings are short of |
| `POST /deliveries/{id}/done`, `POST /deliveries/{id}/cancel` | projects:write | Mark a delivery done; take a delivery off the plan |
| `POST /projects/{id}/reopen` | projects:manage | Reopen a closed project |
| `GET /projects/{id}/result` | projects:read | What a project brought in and what it cost |
| `GET /job-results`, `GET /job-results/{id}` | profit:read | What bookings earn; what one does, by its id, with every sum and what isn't known (Job profit adds these) |
| `GET /gear-costs` | profit:read | What a day of gear costs |
| `POST /gear-costs`, `POST /gear-costs/fill` | profit:manage | Say what a day of a model or a kind of kit costs; give what has none a share of its day rate |
| `GET /booking-time`, `GET /booking-time/{id}` | booking-time:read | Staff time on bookings; one stretch of it (Time on bookings adds these) |
| `POST /booking-time/start`, `POST /booking-time/stop` | booking-time:write | Start somebody's timer on a booking; stop it |
| `POST /booking-time`, `PATCH /booking-time/{id}`, `DELETE /booking-time/{id}` | booking-time:write | Write time down after the work; put it right; take it off |
| `GET /staff-costs` | booking-time-costs:read | What an hour of each person costs |
| `POST /staff-costs` | booking-time-costs:write | Say what somebody costs |
| `GET /job-costs`, `GET /job-costs/{id}` | profit:read | Costs written on bookings by hand; one of them |
| `POST /job-costs`, `DELETE /job-costs/{id}` | profit:manage | Write another cost on a booking; take one off |
| `POST /job-results/{id}/todays-costs` | profit:manage | Give a booking today's gear costs |
| `GET /insurance-certificates`, `GET /insurance-certificates/{id}` | insurance:read | List insurance certificates; one insurance certificate (Insurance certificates adds these) |
| `POST /insurance-certificates`, `DELETE /insurance-certificates/{id}` | insurance:write | Add an insurance certificate; remove an insurance certificate |
| `GET /suppliers`, `GET /suppliers/{id}` | supply:read | List suppliers; one supplier (Suppliers and subrentals adds these) |
| `GET /subrentals`, `GET /subrentals/{id}` | supply:read | List gear rented from others; one subrental |
| `GET /purchase-orders`, `GET /purchase-orders/{id}` | supply:read | List purchase orders; one purchase order, with its lines |
| `GET /purchase-orders/{id}/pdf` | supply:read | A purchase order as a PDF, in base64 |
| `POST /suppliers`, `PATCH /suppliers/{id}` | supply:write | Add a supplier; change a supplier |
| `POST /subrentals`, `POST /subrentals/{id}/receive`, `POST /subrentals/{id}/return`, `POST /subrentals/{id}/cancel` | supply:write | Rent gear from a supplier; take a subrental in; send a subrental back; cancel a subrental |
| `POST /purchase-orders`, `POST /purchase-orders/{id}/lines`, `POST /purchase-orders/{id}/lines/remove`, `POST /purchase-orders/{id}/send` | supply:write | Start a purchase order; add a line to a purchase order; take a line off a purchase order; mark a purchase order sent |
| `POST /purchase-orders/{id}/lines/booking` | supply:write | Say which booking a line of an order is for, and whether you keep it |
| `POST /purchase-orders/{id}/receive` | supply:write | Take a purchase order in |
| `POST /purchase-orders/{id}/paid`, `POST /purchase-orders/{id}/cancel` | supply:manage | Mark a purchase order paid; cancel a purchase order |
| `POST /purchase-orders/{id}/approve` | supply:manage | Approve a purchase order |
| `POST /purchase-orders/{id}/reopen` | supply:manage | Open an approved purchase order again |
| `POST /purchase-orders/{id}/receive-part` | supply:write | Take part of a purchase order in |
| `POST /purchase-orders/{id}/close` | supply:write | Say the rest of a purchase order isn't coming |
| `GET /supplier-bills` | supply:read | List bills from suppliers |
| `GET /supplier-bills/{id}` | supply:read | One bill from a supplier |
| `GET /supplier-bills/{id}/paper` | supply:read | The paper kept with a supplier's bill: a PDF, JPEG or PNG |
| `POST /supplier-bills` | supply:write | Write a supplier's bill down |
| `PATCH /supplier-bills/{id}` | supply:write | Change a supplier's bill |
| `POST /supplier-bills/{id}/approve` | supply:manage | Approve a supplier's bill |
| `POST /supplier-bills/{id}/payments` | supply:manage | Write down that a supplier's bill was paid |
| `POST /supplier-bills/{id}/void` | supply:manage | Void a supplier's bill |
| `DELETE /supplier-bills/{id}` | supply:write | Delete a supplier's bill that is still a draft |
| `GET /incidents`, `GET /incidents/{id}` | incidents:read | List incidents; one incident (Incidents and repairs adds these) |
| `GET /repairs`, `GET /repairs/{id}` | incidents:read | List repair tickets; one repair ticket |
| `POST /incidents`, `POST /incidents/{id}/status`, `POST /incidents/{id}/part`, `POST /incidents/{id}/notes`, `POST /incidents/{id}/repairs` | incidents:write | Report damage, a loss or a problem; change an incident’s status; add a note to an incident; open a repair ticket |
| `POST /incidents/{id}/assign` | incidents:write | Say who follows an incident up |
| `POST /incidents/{id}/booking` | incidents:write | Say which booking an incident happened on |
| `DELETE /incidents/{id}` | incidents:manage | Delete an incident opened by mistake |
| `PATCH /repairs/{id}`, `POST /repairs/{id}/status`, `POST /repairs/{id}/charge` | incidents:write | Change a repair ticket; move a repair ticket on; put a repair on the booking’s invoice |
| `GET /repairs/{id}/pdf` | incidents:read | A repair ticket on paper, to go with the gear |
| `POST /repairs/{id}/quote` | incidents:write | Make a quote from a repair ticket |
| `POST /repairs/{id}/order` | incidents:write | Make a purchase order from a repair ticket |
| `GET /reports`, `GET /report`, `GET /report-file` | reports:read | Every report; one report, over any days; a report or a dashboard as a PDF or a CSV (Reports and dashboards adds these) |
| `GET /figures`, `GET /figure` | reports:read | Every figure there is; one figure, over any days |
| `GET /dashboards`, `GET /dashboard`, `GET /dashboard-widgets` | reports:read | The dashboards; one of them, with what each widget shows; what a dashboard can hold |
| `GET /goals`, `GET /figure-alerts` | reports:read | The goals, and how each stands; the alerts on figures |
| `POST /reports/star` | reports:write | Star a report, or take its star off |
| `POST /dashboards`, `PATCH /dashboards/{id}`, `POST /dashboards/{id}/arrange`, `POST /dashboards/first`, `DELETE /dashboards/{id}` | reports:write | Make a dashboard; rename or share it; take one step in arranging it; choose the one that opens first; delete one |
| `POST /figure-alerts`, `POST /figure-alerts/{id}/pause`, `POST /figure-alerts/{id}/resume`, `DELETE /figure-alerts/{id}` | reports:write | Be told when a figure crosses a line; pause that; turn it on again; take it away |
| `POST /goals`, `DELETE /goals/{id}` | reports:manage | Set a goal; take it away |
| `GET /report-sends`, `POST /report-sends` | reports:manage | The reports that are sent by themselves; send one every day, week or month |
| `POST /report-sends/{id}/send`, `POST /report-sends/{id}/pause`, `POST /report-sends/{id}/resume`, `DELETE /report-sends/{id}` | reports:manage | Send one now; pause it; turn it on again; take it away |
| `GET /workflows`, `GET /workflows/{id}`, `GET /workflows/{id}/versions` | workflows:read | Every workflow; one workflow, with its draft; what was published before (Workflows adds these) |
| `POST /workflows`, `PATCH /workflows/{id}`, `POST /workflows/{id}/take-version`, `POST /workflows/{id}/try` | workflows:write | Make a workflow; change a workflow’s draft, name or purpose; put an earlier version in place of the draft; try a draft |
| `POST /workflows/{id}/start` | workflows:write | Start a workflow by hand |
| `POST /workflows/{id}/publish`, `POST /workflows/{id}/pause`, `POST /workflows/{id}/resume`, `POST /workflows/{id}/archive` | workflows:manage | Publish a draft and turn it on; turn a workflow off; turn a workflow on again; archive a workflow |
| `POST /workflows/{id}/restore`, `DELETE /workflows/{id}`, `POST /workflows/{id}/secret` | workflows:manage | Bring an archived workflow back; delete an archived workflow; a new secret for the address another system posts to |
| `GET /workflow-runs`, `GET /workflow-runs/{id}` | workflows:read | How runs went; one run, step by step |
| `POST /workflow-runs/{id}/answer` | workflows:write | Answer what a workflow asks |
| `POST /workflow-runs/{id}/stop`, `POST /workflow-runs/{id}/retry`, `POST /workflow-runs/{id}/settle` | workflows:manage | Stop a run; go on with a run that failed; say whether a call that broke off got there |
| `GET /workflow-parts` | workflows:read | What a workflow can be made of |
| `GET /workflow-templates` | workflows:read | The ready-made workflows |
| `GET /deleted` | any | What was deleted, for a program that keeps a copy |
| `GET /emails` | emails:read | What became of each email, newest first; `status` filters, `before` gives the next page |
| `POST /emails/{id}/send-again`, `POST /emails/{id}/stop` | emails:write | Send one again that wasn't sent, or stop one that is waiting |
| `GET /auto-emails` | emails:read | Every email the program sends by itself: when, to whom, its words, and whether it is on |
| `PATCH /auto-emails` | emails:write | Turn one on or off (`id` and `on`), or change its `subject` and `body`. Its event is raised either way |
| `GET /activity` | activity:read | What was done, by whom and when, newest first; `entity` and `entity_id` give the history of one record |
| `GET /staff` | staff:read | Who is on the staff now |
| `GET /setup`, `GET /setup/questions` | setup:suggest | How the program is set up, and the set-up guide's questions |
| `POST /setup/suggestions`, `GET /setup/suggestions/{id}` | setup:suggest | Suggest changes, and see what became of them |
| `GET /openapi.json` | none | This list for programs, with every parameter and shape |
| `POST /mcp` | any key | For AI assistants ([Connecting an AI assistant (MCP)](/docs/developers/mcp)) |
| `GET /tasks` | tasks:read | List tasks (Tasks adds these) |
| `GET /tasks/{id}` | tasks:read | One task |
| `POST /tasks` | tasks:write | Add a task |
| `PATCH /tasks/{id}` | tasks:write | Change a task, or give it to somebody |
| `POST /tasks/{id}/done` | tasks:write | Tick a task done |
| `POST /tasks/{id}/reopen` | tasks:write | Open a task again |
| `DELETE /tasks/{id}` | tasks:write | Remove a task |
| `GET /keywords` | keywords:read | List keywords (Keywords adds these) |
| `GET /keywords/{id}` | keywords:read | One keyword |
| `POST /keywords` | keywords:write | Make a keyword |
| `PATCH /keywords/{id}` | keywords:manage | Change a keyword, or put it in a set |
| `DELETE /keywords/{id}` | keywords:manage | Delete a keyword |
| `POST /keywords/put` | keywords:write | Put a keyword on a record |
| `POST /keywords/take` | keywords:write | Take a keyword off a record |
| `GET /keyword-uses` | keywords:read | What has a keyword, or which keywords a record has |
| `POST /ai/ask` | ai:use | Ask the AI. It waits for the AI model, so allow it a minute (AI booking helper adds these) |
| `POST /ai/check` | ai:use | Is it true? Ask the AI. It waits for the AI model, so allow it a minute |
| `POST /ai/classify` | ai:use | Sort some words with the AI. It waits for the AI model, so allow it a minute |
| `POST /ai/find-gear` | ai:use | Find the gear some words ask for. It waits for the AI model, so allow it a minute |
| `POST /ai/drafts` | ai:use | Draft a booking from what somebody wrote. It waits for the AI model, so allow it a minute |

Times are ISO 8601 with a time zone (`2026-12-10T09:00:00-08:00`). Opening hours are the program's own, in the `time_zone` that
`GET /api/v1` gives: 9:00 with a `Z` is 1:00 in the morning in Los Angeles, and is refused.

### Making a booking

```
POST /api/v1/bookings
{ "borrower_id": 4, "pickup_at": "2026-12-10T09:00:00-08:00", "return_at": "2026-12-11T17:00:00-08:00",
  "lines": [{ "model_id": 2, "qty": 1 }, { "kit_model_id": 1, "qty": 1 }], "note": "Optional" }
```

It goes through the core's `createBooking`, the same as the booking page: what is free for those times and every
installed plugin's rules (opening hours, borrowing limits, holds). A refusal is a 409 with the reason in words and
books nothing. The answer is the booking (201).

### Checking out and in

```
POST /api/v1/bookings/12/check-out
{ "code": "CAM-0012" }
```

The same as scanning the label on the booking's page, with the same rules. The answer has a `message` in words. Gear that
isn't on the booking, is out elsewhere or isn't in service is a 409 `refused`. When something has to happen first (an
agreement signed, say) the answer is a 409 `held`, and a person finishes it on the page in `url`.

Counted stock has no labels to scan one by one. Say which of the booking's `lines` and how many:

```
POST /api/v1/bookings/12/count-in
{ "line_id": 31, "back": 8, "damaged": 1, "note": "One stand bent" }
```

### A whole case at once

With the Tags plugin, an RFID reader's app sends every tag it read in one go: `POST /tag-reads`. The answer says what can go out or
come in, what is missing and what is unknown, and nothing changes until a person confirms it ([tags.md](/docs/plugins/tags)). A tag is put on an item or a
kit with `POST /items/{id}/codes` or `/kits/{id}/codes`.

### Adding a picture

```
POST /api/v1/models/2/pictures
{ "picture": "<the file in base64>", "shows": "Side view, lens on", "from": "https://www.maker.example/camera" }
```

A JPEG, PNG or WebP up to 3 MB, at most 8 on each. `shows` is read out to people who can't see it; `from` may be left out. The
model's `updated_at` changes, so a program keeping a copy hears of it. Searching the web for one is only on the page
([pictures.md](/docs/plugins/picture-search)).

### Printing labels

```
POST /api/v1/labels
{ "item_ids": [12, 13], "kit_ids": [3], "format": "sheet30", "try": true }
```

The answer has the PDF in `base64`, and in `lost` each label that loses something, with its code and what it loses. Look at that first; `fit`
prints smaller letters where something would be cut. With `try` nothing comes off the print list. Leave it out when you print.

`design` picks how they look: `usual` (what prints by itself for each kind of gear), a design's id, or `look:` and a ready-made look: `classic`,
`large`, `name`, `code`, `case`, `stripes`. `skip` leaves the first places of a sheet or a row empty.

A design made from a look needs no drawing: `{ "name": "Cables", "kind": "item", "look": "code", "is_default": true }`. For one of your own, send
`template.elements`. Each has a `type` and its place `x` and `y` in inches, from the label's top left corner:

| `type` | What else it takes |
|---|---|
| `qr` | `size` |
| `stripes` | `w`, `h`, `rot` (0 or 90) |
| `text` | `text` (fields like `{{name}}`), `w`, `h`, `size` in points, `font`, `weight`, `align`, `rot` in degrees |
| `box` | `w`, `h`, `stroke` or `fill` |
| `image` | `w`, `h`: your logo |
| `items` | `w`, `h`, `size`: what is in the kit |

`when` with a field's key prints a piece (not a code) only when there is something in that field. What doesn't fit the label is moved onto it.

### Doing a thing once

Send an `Idempotency-Key` header (any name of yours, up to 200 characters with no spaces) with a write. If the answer is
lost and you send the same request with the same key within a day, you get the first answer and nothing is done twice.
A refusal isn't kept, so the same request can be sent again once it can be done. The same key with a different request is a
409 `key_reused`. A 409 `under_way` means the first is still running or stopped part way: look before trying with a new key.

### Invoices

Invoices are the Pricing plugin's own addresses, added the way any plugin can ([Writing a plugin](/docs/developers/plugin-contract), "Adding to the API"). They
are worked out the way its pages and PDFs are; while Pricing isn't installed both addresses answer 404 with
the code `not_installed` and a sentence saying so. Each invoice has `number` (null on a draft), `status` (draft, open,
paid or void), `created_at`, `issued_at`, `due_on`, `paid_at`, `updated_at`, `currency`, `borrower_id`, `booking_id`,
and whole cents: `subtotal_cents`, `tax_cents`, `total_cents`, `paid_cents`, `credited_cents` (refunded by credit
notes) and `owed_cents` (0 on a draft or a void invoice). Its `lines` have `kind`, `label`, `qty`, `unit_cents`,
`amount_cents` and `suggested` (a charge suggested on a draft and not kept yet, left out of the totals). Never the
pay link's token, a payment's reference or a note.

## Lists

Lists answer `{ "data": [...], "next_after": 42 }`, oldest first by id. `limit` is 1 to 200 (50 by default); pass
`next_after` as `after` for the next page. `next_after` is null on the last page.

### Keeping a copy

Every list takes `updated_since`, an ISO 8601 time with a time zone: only records changed at or after it (compared
with the record's `updated_at`, which every answer carries). Note the time before you read the first page, read every
page, and pass that time next run; a record changed while you were paging comes again next time.

`GET /deleted?updated_since=` lists what was deleted: the `kind` and the `record_id`, and in `replaced_by` the one it was made part of,
when two records of the same thing were combined. **Take those away first, then read what
changed**: on SQLite an id can be used again by a newer record. Deletions are kept from version 0.27 on, so read everything
afresh once if your copy is older.

What counts as a change: the record's own row, and what the API answers with it: a booking's lines and its gear going
out or coming back; an item going out or back; a model's options, and its items' status, model or kit; a kit's items;
a kit model's kits; a category renamed (its models); an invoice's lines, payments and credit notes. `updated_at` is
kept by database triggers (core migration `017_updated_at`, SQLite and Postgres; Pricing's `010_updated_at`), so every
write path keeps it, the core, sheets, imports and plugins alike; rows made before it start with their `created_at`
(an invoice with its latest of paid, issued and created).

## Errors

**Send JSON as `content-type: application/json`.** curl's own `-d` sends a form type, which is refused before the API sees it, with
a page (403, "Wrong address") instead of JSON:

```bash
curl https://your-address/api/v1/bookings -H 'authorization: Bearer cck_…' \
  -H 'content-type: application/json' -d '{ "borrower_id": 4 }'
```

Every refusal of the API itself is JSON in one shape:

```
{
  "error": {
    "code": "bad_request",
    "message": "No borrower has that `borrower_id`.",
    "field": "borrower_id"
  }
}
```

`field` is there only when one field is at fault. Decide on `code`:

| Status | `code` | Meaning |
| --- | --- | --- |
| 400 | `bad_request` | A parameter or the body is wrong |
| 400 | `code_wrong` | An app's sign-in code is wrong, used or too old |
| 401 | `no_key` | No key, a mistyped one or one turned off. The answer doesn't say which |
| 401 | `signed_out` | The app's token, or a customer's session on your website, has ended: show the sign-in screen |
| 403 | `scope` | The key lacks the scope that `message` names, or the address isn't for that kind of key |
| 403 | `site` | A website key was used from a site it isn't for |
| 403 | `not_allowed` | The person's role doesn't allow it |
| 403 | `apps_off` | People can't sign in from an app here |
| 403 | `origin` | Another site's page called an address that isn't for it |
| 404 | `not_found` | No such record or address |
| 404 | `no_cart` | That cart isn't here any more. Start a new one |
| 404 | `not_installed` | The address belongs to a plugin that is off here |
| 404 | `api_off` | The API plugin itself is off |
| 405 | `method_not_allowed` | The address exists for another method |
| 409 | `refused` | The program's rules say no. `message` says why |
| 409 | `shop_closed` | Nothing can be ordered online right now |
| 409 | `held` | The scan is kept and waits, for a signature say |
| 409 | `exists` | Someone with that email is on file already |
| 409 | `key_reused` | That `Idempotency-Key` was used for something else |
| 409 | `under_way` | The first request with that `Idempotency-Key` hasn't finished |
| 413 | `too_large` | A body over 1 MB (4.5 MB when adding a picture or a certificate) |
| 422 | `invalid` | Understood, but it can't be done with what was sent, such as a list of tags that can't be read: `field` says which |
| 429 | `too_many` | Over the limit: wait `Retry-After` seconds |
| 502 | `model` | The AI model didn't answer, or answered something that can't be used. Nothing was changed: ask again |
| 500 | `server_error` | Something failed here. The server's log says what |

## Limits and safety

- 120 requests a minute per key or signed-in app (`X-RateLimit-Limit`, `X-RateLimit-Remaining`), and 30 a minute per network for
  requests with no valid key. A website key: 120 a minute per visitor's network, 3,000 for the key. The counts are kept in memory, so a
  restart resets them.
- A web page on another site can read an answer only with a **website key** and from a site that key is for (CORS). Every other key belongs
  in a server's settings, never in a page.
- A sign-in cookie is never read here, and an app's token never opens a page: each is good for its own place only.
- Every write is in the audit log (`api_booking_created`, `api_checked_out`, `api_item_changed` and so on) with the key's
  row id, never the key, or the person whose app it was. Making and turning off keys are logged as `api_key_made` and
  `api_key_revoked`; signing an app in and out as `app_connected` and `app_signed_out`.

## Not yet

- **Borrowers signing in where there is no shop.** Customers can, on your own website ([The shop on your own website](/docs/developers/shop-api)).
- **Notices sent to a phone.** An app asks `/today`, or a program listens with the Webhooks plugin.
- Signing in to connect an assistant (OAuth).
- Adding and deleting models and items, and writes to invoices.
