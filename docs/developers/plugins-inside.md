---
title: "How each plugin works inside"
description: "Each plugin’s rules, its tables and what it asks of others."
---

For someone who changes a plugin or writes one like it: its rules, its tables, and what it asks of the core and of other plugins.

- What each one is for, in a line: [Plugins](/docs/plugins). With pictures: [the gallery](/docs/plugins).
- How to write one: [Plugins: the contract](/docs/developers/plugin-contract).

[AI booking helper](#ai-booking-helper) · [API](#api) · [Borrowing limits](#borrowing-limits) · [Calendar](#calendar) ·
[Checkout agreement](#checkout-agreement) · [Class rosters](#class-rosters) · [Counter screen](#counter-screen) · [CRM](#crm) ·
[Customer portal](#customer-portal) · [Reports and dashboards](#reports-and-dashboards) ·
[Equipment handoff](#equipment-handoff) · [Google Workspace sign-in](#google-workspace-sign-in) ·
[Group email](#group-email) · [Holds, strikes and no-shows](#holds-strikes-and-no-shows) · [Incidents and repairs](#incidents-and-repairs) ·
[Insights](#insights) · [Insurance certificates](#insurance-certificates) · [Inventory audits](#inventory-audits) ·
[Kiosks](#kiosks) · [Lab check in and out](#lab-check-in-and-out) · [Label stocks](#label-stocks) ·
[Maintenance flags](#maintenance-flags) · [Morning list](#morning-list) · [Microsoft Entra sign-in](#microsoft-entra-sign-in) ·
[Microsoft Teams alerts](#microsoft-teams-alerts) · [Notifications](#notifications) ·
[Opening hours and closures](#opening-hours-and-closures) · [Packages](#packages) · [PayPal payments](#paypal-payments) ·
[Picture search](#picture-search) · [Postmark email, EmailIt email](#postmark-email-emailit-email) ·
[Pricing and invoices](#pricing-and-invoices) · [Productions](#productions) · [Projects and jobs](#projects-and-jobs) ·
[Quick checkout](#quick-checkout) · [Reminders](#reminders) · [Room bookings](#room-bookings) · [Semesters](#semesters) ·
[Job profit](#job-profit) · [Long loans](#long-loans) · [Shift notes](#shift-notes) · [Slack alerts](#slack-alerts) · [Staffing schedule](#staffing-schedule) · [Storefront](#storefront) ·
[Stripe payments](#stripe-payments) · [Student workers](#student-workers) · [Suppliers and subrentals](#suppliers-and-subrentals) ·
[Tags (NFC and RFID)](#tags-nfc-and-rfid) · [Tasks](#tasks) · [Keywords](#keywords) · [Terms](#terms) · [Time on bookings](#time-on-bookings) · [Time tracking](#time-tracking) ·
[Training and certifications](#training-and-certifications) · [User agreement](#user-agreement) · [Waitlist](#waitlist) ·
[Walk-in checkout](#walk-in-checkout) · [Webhooks](#webhooks) · [Workflows](#workflows) · [Mailboxes](#mailboxes) ·
[Crew on jobs](#crew-on-jobs) ·
[Vehicles](#vehicles)

## AI booking helper

`src/plugins/assistant`

- Staff type a request, or pick an email from a connected inbox (Google or Microsoft with Email features) or one
  Postmark forwarded to `/in/assistant/postmark` (Basic auth with the plugin's inbound password), and a model on any
  OpenAI-style endpoint (Ollama, vLLM, a hosted one with your key) drafts a booking.
- Only catalog ids survive, quantities are capped, times checked; the borrower list never goes to the model (names and
  emails are matched here).
- Every field of the draft is editable, and nothing is booked until a person presses **Make this booking**, through
  the core's availability checks, once.
- **In the API and in workflows** (`api.ts`): ask, yes or no, sort, find gear, and draft a booking. Each is one call to the model that is
  set, at most 60 a minute. They run outside a transaction, and a run that broke off there isn't repeated by itself.
  An answer that can't be read is an error, never a guess. A draft is only a draft: a person books it.

## API

`src/plugins/api`

- JSON at `/api/v1/` for other programs: [API reference](/docs/developers/code/pages-and-forms). `handlers.ts` answers, `routes.ts` says what each address takes and
  gives, and the reference inside the app is made from it.
- **Keys** (`keys.ts`): an administrator makes one with a name and what it may do. It is shown once, and only the SHA-256 of its secret is kept.
  Requests are counted per key, and every write is audited with the key's row id.
- **People** can sign in from an app instead. The core keeps those sessions, and what they may do is their role's, asked again on every
  request.
- **For an AI assistant** the same addresses are tools at `/api/v1/mcp` (`mcp.ts`, [AI assistants (MCP)](/docs/developers/mcp)).
- **Other plugins** add addresses with `apiRoutes`: [Adding to the API](/docs/developers/plugin-contract#adding-to-the-api).

## Borrowing limits

`src/plugins/borrowing-limits`

- The worked example of the booking hooks: at most N bookings one person holds at once (`beforeBooking`), at most M of
  one model per person over the same days (`availabilityRules` with `borrowerId`), and a webhook event when someone
  reaches their limit (`afterBooking`, `events`).

## Calendar

`src/plugins/calendar`

- A week of pick-ups and returns for staff (`/p/calendar?week=YYYY-MM-DD`, previous and next week, an optional model
  filter; times in the program's zone, status in words).
- Private calendar feeds: a staff member makes a link (`/pub/calendar/files/feed/<48-hex token>.ics`, a `publicFiles`
  file served as `text/calendar`), shown once; only the SHA-256 of the token is kept; the maker or an administrator
  turns it off, and a revoked or unknown token answers the same 404.
- The feed is reserved and out bookings from 30 days back to 180 days ahead, one event each (UID
  `booking-<id>@<host>`, SUMMARY "<borrower>: <model, or N items>"), built by the pure `ics.ts` (escaped, folded at 75
  octets, CRLF, UTC).
- Audited `calendar_feed_made`, `calendar_feed_revoked` (ids only).

## Checkout agreement

`src/plugins/checkout-agreement`

- The borrower signs for the gear on a booking before the first item goes out. Change the gear, or hand the booking to
  someone else, and they sign again (the signature covers who and what).
- Staff sign off too: at checkout (optionally required before the first scan, with an optional drawn countersignature)
  and at return (how it came back, with a note when something was wrong); sign-offs can't be changed or deleted.
- The signed record is a PDF (the gear, the text as signed, every signature and sign-off, and a fingerprint of the
  text, gear, name and drawing, printed on the page and the PDF) and is emailed to the borrower when they sign and
  when the return is signed off, while email is set up.
- The gear is the same table as on the booking's lists (`core.bookingList`), grouped as Settings → Documents says. It
  is kept with the signature and is in its fingerprint, so a later rename or another grouping changes neither.
  Signatures made before the table was kept have the fingerprint they had.
- Signed on paper: `/p/checkout-agreement/paper?booking=N` gives `blank.pdf`, the agreement with a line for initials at each
  part and room to sign, and records it as signed with where the paper is kept (`how` = `paper`, `reason`). The paper
  has a code made from its gear and text; when either changes the code changes, and the old paper can't be recorded.
- Signed on the borrower's own phone: **Sign on their own phone** shows a code for `/pub/checkout-agreement/sign/<token>`, the
  same page held to the same checks. It opens that booking only, for 30 minutes; a new code ends the one before, and only
  the token's hash is kept (`p_checkout_agreement_links`). The counter's page looks every four seconds and says when it is
  signed. Such a signature has no staff member on it. A code shows the phone was at the counter, not whose phone it was.

## Class rosters

`src/plugins/rosters`

- `p_rosters_classes` (name unique in any case, instructor, term) and `p_rosters_members` (class,
  borrower).
- A CSV import read with the core's parser (`parseCsvFull`, its line numbers): `readHeader` maps usual column names;
  `sealSheet` turns each student ID into a sealed token (`core.sealStudentId`) before the checked file waits in
  `p_rosters_drafts` under a random token for a day, so nothing readable waits; `planRoster` checks rows (with
  `matchBy` 'id', the default, a student ID is required) and matches by student ID first, then email, without writing
  (a row whose ID is one person's and email another's is left out, naming both; a person found by ID with a new email
  or name is listed, and Import updates them unless the email is someone else's; the same email with two IDs in one
  sheet is a problem; with Productions' instructor rule, instructors no staff account matches are listed); Import
  applies it in one transaction: `core.findByStudentId`, else `core.findOrCreateBorrower` (by email) then
  `core.setStudentId`, and `core.updateBorrower({ group })` with the `groupFromClass` setting.
- `borrowerNotices` names a student's classes; `tick` moves IDs an older version kept on memberships to the person,
  then wipes them. Services: `classes`, `students({ classId })`, `classesOf({ borrowerId })`.
- With Training and certifications, a class page grants one to everyone (`grantClass`). Files: `template.csv`,
  `roster.csv?class=` (the ID's last four).

## Counter screen

`src/plugins/counter-screen`

- A kiosk page (`/p/counter-screen/screen`, `kiosk: true`, a Svelte page) for a screen in the office: picking up today
  (as on Home: reserved with gear, or partly out, picked up by the end of today and not yet past its return), due
  back today and overdue, each a count and the first N names (a setting, 0–20; first names only with another) with
  booking numbers and times.
- Every 60 seconds the data is fetched again in place with JavaScript (`refreshAll`); without it, a meta refresh
  inside `<noscript>` reloads the page (a live meta refresh fails axe's timing rule and would fire on the next page of
  a session that moved on).
- Names and booking numbers only.

## CRM

`src/plugins/crm`

- Companies (billing address, tax ID, phone, email, website, notes) and contacts (role, phone, email, notes, an
  optional company, and optionally one borrower: one borrower is one contact).
- A timeline per company and per contact: the linked borrowers' bookings, their invoices and payments while Pricing is
  installed (it works without it), and dated notes staff add. Search across both.
- A linked borrower's page and bookings link to their contact.
- With Pricing, a draft invoice or quote can be billed to a company (`billTo`): its name, billing address and tax ID
  print under Bill to, with the borrower as "Attn:"; an issued invoice and a sent quote keep what they printed.
- A new invoice or quote of a borrower who is a contact at a company starts billed to that company (`billByDefault`),
  and the draft offers **Bill <person> instead, or another company**; an invoice made from a quote, and a quote's next
  version, are billed as the quote was.
- Administrators import and export companies and contacts as CSV (formula cells start with `'`), export one contact
  (JSON or CSV) and delete one for good (the contact and its notes; nothing of them stays in `p_crm_*`).
- Deals (`deals.ts`): a name, a company, a contact or both, what it is worth, the day hoped for, whose it is, and a stage. The
  stages are the administrator's own; each means open, won or lost for good. Every move is kept (`p_crm_deal_log`), so a report can say
  how long one took. Deals made with a contact alone go when the contact is deleted.
- `mailAbout`, `mailMakes` and `mailMake` tell a plugin with email what an email may be about, and make a contact or a deal of one.
- Contact details are never in the audit log (ids and counts only). See [What it keeps about people](/docs/hosting/privacy).
- **What came of a deal** (`deal-links.ts`): the quotes, projects and bookings that belong to it. Making one from the deal links it.

## Customer portal

`src/plugins/portal`

- A customer portal at `/account` (sign-in at `/account/signin`), noindex and never stored by the browser.
- **Sign in by email, no password**: a typed address that is on file gets a link (`/pub/portal/link/<48 hex>`), only
  its SHA-256 kept, single use, 15 minutes; the page answers the same words whether or not the address is on file (and
  whether or not its limit was reached); 3 links an hour per address (counted under a hash) and 10 per network
  (`ctx.network`).
- Opening the link changes nothing (mail scanners); its button signs in.
- The session is the portal's own httpOnly cookie (`ps_portal_session`, a hash kept), never a staff session, 30 days,
  ended by **Sign out**, **Sign out everywhere** or staff.
- Pages: **Your rentals** (out now, coming up, past; dates, gear, status in words; the signed checkout record's PDF
  through the Checkout agreement; **Book again** with the Storefront), **Invoices and quotes** (with Pricing: lines,
  tax, total, deposit, paid, balance, PDFs, credit notes, a Pay button to Pricing's pay page, Accept on a sent quote),
  **Insurance** (with Insurance: expiry in words, upload a renewal through `addCertificate`), **Your details** (name
  and phone; a new email address is used only once a link sent to it is pressed, and the old one is told), **Download
  your records** (JSON, their own record only).
- With the CRM, a contact at a company also sees colleagues' rentals and invoices billed to the company, and the page
  says so.
- Every record, page and file is checked against the signed-in customer (`mayOpen`); another's is the same 404 as one
  that doesn't exist.
- **Waiting for gear** (`waiting.ts`): with the Waitlist and its **Let people join by themselves**, what they wait for, a
  form for anything on the shop, and a link from a gear page or a cart that is short, kept through the sign-in. Ten joins
  an hour each; whose booking is in the way is never said.
- **Ask for more time** (setting `more_time`, off by default; `more-time.ts`, table `p_portal_asks`): about their own
  rental that isn't over. The core is asked for real and taken back (`changeReturn` in a transaction that is undone), so
  what they are told is what the booking page would say. Other bookings have the gear (`why: 'gear'`): refused at once,
  never saying whose, with the latest day that works (up to 14 days back from the one asked for). A rule says no
  (`why: 'rule'`): it still waits for staff, who may allow it once on the booking's page. One open ask a rental, 8 an hour
  a person. Staff answer at `/p/portal/more-time` (on Home, and a notice on the booking), with the `bookings` permission;
  yes goes through `core.changeReturn`. A return moved that far on the booking's own page is a yes, a booking that is over
  closes the ask, both within a minute. Emails `more_time_given` and `more_time_refused`.
- **Can I book?** (`core.bookingSteps`, the `bookingSteps` hook of every plugin): what they still need, first, and what is
  done. **Report a problem** (Incidents' `mayTell` and `tell`): on a rental that is out, twenty an hour a person.
- Staff: a notice on each borrower's page (used it or not, last sign-in, devices signed in) and **Sign them out
  everywhere** at `/p/portal?borrower=<id>`. See [What it keeps about people](/docs/hosting/privacy).
- **Who may sign in** (`access.ts`): staff can invite somebody (an email that says where to sign in, not a link that signs them in), and shut somebody out: their sessions end,
  and a link they ask for isn't sent, in the same words as for an address nobody has.

## Reports and dashboards

`src/plugins/dashboards`

- The place to look at figures. It counts nothing itself: `ctx.core.reports(staffId)` answers every installed plugin's figures and
  reports, by what that person may see ([Reports](/docs/plugins/dashboards)). A program's key sees every report but those a plugin keeps to
  administrators (`admin: true` on its permission): each of them takes that plugin's own scope too, `profit:read` for margins.
- **Pages:** Reports (`all`), one report (`report?name=`), Dashboards (the main page, `?board=`) and Tracking. The first version's
  addresses (`default`, `reports`, `figures.csv`) still answer.
- **The days counted** (`src/plugins/report-days.ts`): days with a name come from any plugin's `periods` service
  (`[{ name, from, to }]`; Semesters gives its terms). Days that aren't over are held against as many days before, up to the same
  time of day; a term, against the term before.
- **Dashboards** (`p_dashboards_boards`) keep a list of widgets as Home does, and are arranged by the same rules
  (`src/lib/widgets.ts`). The ready-made ones are in `boards.ts` and in no table.
- **Goals and alerts** (`p_dashboards_goals`, `p_dashboards_alerts`) name a figure. An alert counts with the rights of whoever set
  it, is looked at about once an hour, and is claimed first, so two servers tell people once.
- **Sent by itself** (`p_dashboards_schedules`): a report, a shared dashboard, or a file a plugin makes through the services
  `reports` (`[{ key, label }]`) and `report` (`{ key, days }` → `{ title, filename, csv }`). It goes to staff accounts from a list,
  never to a typed address, and each gets what they may see themselves.
- The minute job works out the run owed (`dueSlot`) and claims it (`p_dashboards_runs`, unique per schedule and run) before sending.
- Audited with ids, counts and figures, never with a person's name.

## Equipment handoff

`src/plugins/handoff`

- Pass a booking (and what's out on it) to another borrower on a planned day: asked, approved by an administrator,
  handed over in one press. With the checkout agreement on, the new borrower signs again.
- Or some of what is out, ticked by label (`core.handOverSome`): those pieces are back from the first at that moment, by
  hand and said so, and out on a new booking of the other's. All of them or none.

## Google Workspace sign-in

`src/plugins/google`

- Sign in with Google Workspace (your OAuth client; optionally one Workspace domain only). Only an existing staff
  account with the same email signs in; nobody is given an account.
- With **Email features** ticked, an administrator connects one Gmail mailbox (read and send scopes, offline token
  stored encrypted): it becomes a choice under Settings → Email and an inbox the AI helper can read.

## Group email

`src/plugins/group-email`

- A message is a draft with its people written down (`p_group_email_people`): what the preview shows is who gets it, however the
  list changes afterwards. A draft over an hour old has to be looked over again; one nobody sent goes after a week.
- One address gets one copy, however many records have it. People without one are listed and counted.
- One [automatic email](/docs/developers/plugin-contract#automatic-emails), `group-email.message`, for each person: `once` is the message and the person.
  `tick` hands 30 a minute to the email queue. Switched off part of the way, the rest wait and go on when it is back.
- The `{name}` in a message is put in by the plugin, before the email's own `{{placeholders}}`.
- [Addresses](/docs/developers/api) with the scope `group-email:write`: draft, send, stop, and the last 50.

## Holds, strikes and no-shows

`src/plugins/holds`

- Holds, strikes and no-shows: an administrator puts someone on hold (until a date or until lifted; the note is admins
  only and never audited), which refuses booking (`beforeBooking`) and checkout (`beforeCheckout`).
- On a person's page (`recordParts`): why they are held, **Lift the hold**, their latest strikes, and a hold or a strike by hand.
  That they are held, and their points, stays at the top of that page (`borrowerNotices`).
- Late returns past a grace period and bookings nobody collected add weighted strikes; enough points place a hold.
  Uncollected bookings are let go through `core.cancelBooking` once nobody could have come any more: Opening hours says
  until when (`collectBy`), so closed days never count. `afterReopen` takes the strike back, and a hold it placed. Events `holds.hold_placed`, `holds.strike_added`.
- A strike can stop counting after a number of days (`strikes_last`, 0 for good): it stays listed and adds no points.
- With `show_strikes` on (off by default) the Customer portal lists somebody's strikes (`strikesOf`) and lets them ask
  about each one once (`askAbout`). It waits on the plugin's page and under Home's waiting list; **Take it back** goes
  through the same `takeBack` as a put-back booking, **Keep it** answers that it stays.
- Emails, each off until turned on: `holds.strike`, `holds.held`, `holds.answered` and `holds.let_go`. The staff note on
  a hold is in none of them.

## Incidents and repairs

`src/plugins/incidents`

- Report damage, a loss or a problem on an item, a kit or counted stock (scan a code or choose
  counted stock), linked to its booking and borrower (given, or the booking it came back on in the last week).
- On the gear's own page (`recordParts`, `on-gear.ts`): what is open, what was settled before, and the same report, answered there.
  An item shows what is wrong with its kit, a kit what is wrong with a piece in it, a model what is wrong with any of its pieces.
  A report on a model is only for counted stock.
- **Which part** (`part`, migration `005_part`) is a word or two, offered again from earlier incidents on the same model, changed on
  the incident, and counted without regard to capitals in the report *Incidents by part*.
- One open incident per item or kit. A loss sets the item or kit to `lost`, anything else to `maintenance`. Lost gear that is scanned
  in after all closes its incident.
- **What is owed** (`owed.ts`, `p_incidents_owed` and `p_incidents_owed_moves`, migration `003_owed`): one debt an incident, with who,
  how much, by when, payments in parts, receipts (`files/receipt`), and how it ended (`paid`, `replaced`, `waived`, `turned_up`). Not
  written down while an invoice charges for the same gear (Pricing's `chargedFor`), and a repair isn't charged while it is written down
  here. Letting it go and giving money back need `incidents.admin`. `scanNotes` and the owed page say when gear that somebody pays for is
  back. `beforeBooking` refuses while a payment is late when the setting `owed_blocks` is on.
- The gear goes out of service at once through `core.setServiceStatus` (an item in a kit takes its kit out too;
  counted pieces go to repair through `core.moveCounted`; reported while it is out, when it is checked in, by
  `afterCheckin`), so it can't be booked or scanned out (`beforeCheckout` refuses it too).
- When that would leave bookings short the report names them and is refused unless staff tick to take it out anyway;
  then each short booking is flagged (`p_incidents_flags`, a warning on its page through `bookingNotices`) until the
  incident stops blocking.
- Statuses open, investigating, waiting on repair, resolved (back in service), written off (retired, or counted pieces
  off what is on hand); a list, a board by status, staff-only follow-up notes (never audited).
- From a booking, **Report damage on returned gear** lists what came back (and counted pieces counted back damaged,
  already in repair) with one press each; a return signed off with issues (Checkout agreement) says so on the booking
  with that link.
- Repair tickets: in house or a supplier, estimated and actual cost, parts, due date, statuses; **Done** resolves the
  incident, puts the gear back and logs a repair in Maintenance's service log; **Add it to their invoice** charges the
  actual cost (else the estimate) on the booking's invoice through Pricing's `chargeBooking`, once per ticket; **Make
  a purchase order** through another plugin's `repairOrder`.
- **Damage photos** (`p_incidents_photos`, migration `002_photos`): JPEG, PNG or WebP checked by their bytes
  (`sniffImage`), at most 10 MB each, 6 to an upload, 24 to an incident, each side under 10,000 pixels
  (`PHOTO_LIMITS`, rules.ts), with one optional caption; added with the report, from **Report damage with photos** on
  the returned page, or **Add photos** on the incident; shown there as a grid (`pictures` block), each opening the
  full picture, served only to signed-in staff at `/p/incidents/files/photo?id=N` (`cache: 'private'`); **Remove** for
  its uploader or an incidents administrator; the booking's notice says how many ("Incident #4: damage, open — 2
  photos").
- Audited with ids, statuses and counts only (photos added: how many; removed: the photo's id; never a caption).
- **Followed up** (`follow.ts`): an incident is given to somebody, put on a booking, quoted (Pricing) or ordered (Suppliers) from its repair
  ticket, and deleted when it was opened by mistake. One with a repair or money on it stays.

## Insights

`src/plugins/insights`

- The count cards Home and a CSV sent by email show (services `cards`, `value`, `reports`, `report`): bookings,
  checkouts, items out, overdue, most borrowed, by weekday, and lab, hours, room and production cards when those are
  installed. Also gear nobody took out, the share of the time each category is out, and what the gear is worth.
- A count comes with the one before it (`before`), unless the program wasn't in use yet then: "0 before" would read as
  growth.
- No page or menu link of its own (it was the Dashboard under a second name); its old per-person tables stay, unused.
  Counts only.

## Insurance certificates

`src/plugins/insurance`

- Certificates of insurance for borrowers, and companies through the CRM (insurer, policy, coverage, expiry, the PDF
  or picture). A person's are added and removed on their own page (`recordParts`), a company's on `/p/insurance`, which
  lists everybody's.
- With the setting on, checkout is refused without a valid one, or when coverage is below the gear on the booking
  (values through `core.itemValues`, from a plugin that answers `itemValues`).
- An email before a certificate expires, claimed once.

## Inventory audits

`src/plugins/audits`

- Inventory audits by model, kit, category or everything: scan labels and see found, not scanned (missing once closed)
  and turned up.
- Tick items, or every one not scanned, to put their labels on the program's print list (`core.queueLabels`). An audit changes
  no item. The page that held its own queue before 0.31.0 says where the list is now.
- `regular.ts`: what is counted regularly (`p_audits_plans`). On its day `tick` says it once (`audits.due`, an email off at
  first), `waiting` counts it on Home, and closing the audit started from it moves `next_on` to its next day.
- In the API: `page-api.ts`, by the pages' own buttons.

## Kiosks

`src/plugins/kiosks`

- Named self-service screens (Kiosks, menu Program).
- An administrator adds a kiosk, ticks what it offers from every plugin's `kioskModes` (each with what it does; one
  from a plugin not installed reads **Install X to use this**), sets their order and copies its address,
  `/p/kiosks/open?k=<id>`.
- Several choices make a start screen of big buttons; one opens straight to it once locked.
- Staff open the address on the device, press **Lock this screen as a kiosk**, and the lock opens the start screen and
  its choices' pages only (`kioskPaths`).
- Its own choice, **Find my booking**: a booking number and the email on it (posted, never in the address; the same
  words for a wrong number and a wrong email; 8 wrong tries per 10 minutes) answer its state, dates, how much gear and
  what is owed.
- Created, changed, removed and each press are audited by kiosk and choice only. Uninstalling stops every kiosk (a
  locked screen goes back to the sign-in) and keeps them.

## Lab check in and out

`src/plugins/lab-checkin`

- Labs with their own rules (icon, title, line: shown as cards). People check in at a kiosk, agreeing to the rules,
  and out when they leave. Who's in each lab now.

## Label stocks

`src/plugins/label-stocks`

- An administrator describes the label sheets and rolls the program buys by their numbers: page size, rows, columns, label size, margins and
  gaps. A roll has its own form (`stocks.ts`): its width, labels side by side, the space around them, the printer's dots per inch. They also pick what prints on labels without a design.
- The same in the API (`page-api.ts`), by the page's own checks.
- Every stock is offered beside the two built-in formats wherever labels are printed, through the `labelFormats` hook.
- The core checks every number again (`checkStock`) and draws the grid. The QR holds the item's own code, as on every label.
- Audited with ids and counts only. Its page stands beneath Labels in the menu.

## Maintenance flags

`src/plugins/maintenance`

- Flag an item; a flagged item can't go out until the flag is cleared. Service intervals per model (every N checkouts
  or days, two record fields on the model and the kit model), a Service due list and a service log. The next service by days can
  stand on a label (`labelPieces`).
- On an item's and a kit's page (`recordParts`): the last service, the next (`serviceOf`), **Log a service or repair**, and for an
  item the flag. The Service due page lists the intervals, each leading to its model.

## Microsoft Entra sign-in

`src/plugins/microsoft`

- The same for Microsoft Entra ID, one tenant (its directory ID is required: no "common"). Email features connect one
  Outlook mailbox through Microsoft Graph (Mail.Read, Mail.Send).

## Microsoft Teams alerts

`src/plugins/teams`

- The same events, cursor, queue (`p_teams_messages`), backoff and once-per-source claim as `slack`, from the file both
  share (`src/plugins/chat-alerts.ts`: this plugin says only how Teams is asked and how a message looks), posted as an
  Adaptive Card (one `TextBlock` and an Open it `Action.OpenUrl` when ORIGIN is set) to a Teams webhook address (a
  `secret` setting; only https on `*.logic.azure.com`, `*.api.powerplatform.com` (Workflows) or `*.webhook.office.com`
  (an older Incoming Webhook); `TEAMS_API_URL` stands in for the host in tests, keeping the path and its `sig`).
- Markdown in names is escaped.

## Notifications

`src/plugins/notify`

- A bell in the top bar (the `bell` hook) with the unread count in words, a page listing the signed-in person's
  notifications with Mark read and Mark all read, and **Choose what you get**: per kind, under the bell and by email
  (to their staff address, claimed before sending).
- It reads the audit log past a cursor for fixed actions only (`booking_created` with no staff: made online;
  `incident_opened`; `invoice_payment`; `email_came_back`), by id, and never tells the person who did it; checks overdue gear once per
  return time; and is the service behind `core.notify`.
- Kept 60 days.

## Opening hours and closures

`src/plugins/hours`

- Opening hours and closures: weekly hours (Monday–Friday 9–5 when installed), holidays and part-day closures.
- A pick-up or return outside them is refused in words (`beforeBooking`; a checkout started by scanning is picked up
  at the counter, so its pick-up isn't checked); a return due on a day shut all day moves to the next open day's
  closing time (`afterBooking`, and when a whole-day closure is added or the week changes, through
  `core.changeReturn`).
- A booking due back while closed says so on its page.
- `away` keeps one time (`p_hours_away`): the home page and `front` say "Back at 2:40 PM" until then, only while it is open. Nobody has to end it.

## Packages

`src/plugins/packages`

- Gear that rents together under one name and one day price (/p/packages): administrators name a package, list its
  gear (models, options, kit models, how many of each), price it and, with the Storefront, put it on the shop; a new
  one can start as a copy of another.
- On New booking (the `gearSets` hook) and in the shop it is one line that opens to show what is inside and can’t be
  changed; other gear goes beside it. It is offered only as many times as all its gear is free.
- Booked, its gear is ordinary lines, scanned as always; the booking keeps the name, price and gear it was booked
  with.
- A line can’t go below what came with a package (`beforeBookingChange`); its Packages page adds one or takes it off
  whole. Services: `onBooking`, `prices`, `onShop`, `all`.

## PayPal payments

`src/plugins/paypal`

- A Pay button on open invoices through PayPal (Orders v2), with the admin's own client ID and secret, sandbox until
  switched to live.
- The order is captured from the server on the way back (`/in/paypal/return`) and counts only when PayPal answers
  COMPLETED. Once per order.

## Picture search

`src/plugins/picture-search`

- Finds pictures of gear on the web for a model's page (`pictureSearch`).
- The search is picked in its settings: Brave (a `secret` key) or a SearXNG (an address, and a user name and password
  if it has them); each is one entry in `sources.ts`, and `BRAVE_API_URL` stands in for Brave in tests.
- `p_picture_search_months` counts paid searches per month, taken in one write before asking, so a limit holds when
  several people search at once. Its page tests the search. See [Picture search](/docs/plugins/picture-search).

## Postmark email, EmailIt email

`src/plugins/postmark`, `src/plugins/emailit`

- Send the program's email through that service with your own key (stored encrypted). Chosen under Settings → Email.
- An email that came back or was marked as spam is posted to `/in/postmark/bounces` (Basic auth with a password of yours,
  since Postmark signs nothing) or `/in/emailit/events` (signed with the webhook's secret, at most five minutes old).
  `core.emailCameBack` finds it in the email log by the service's number, or by address and subject within five days.
  Out-of-office answers and tries that go on aren't kept. EmailIt doesn't say why one came back.

## Pricing and invoices

`src/plugins/pricing`

- A day rate on each model and kit model, and loss charges from the core's Value (record fields: the model's page, the
  Models and Kit models lists' bulk bar, and their spreadsheets), rules (a week counts as N days, weekends count or
  not, at least N days, a grace period, late fee as a percent of the day rate for each piece that came back late,
  tax), and invoices made from a booking: rental and late lines worked out, damage charges suggested from the
  Maintenance plugin's flags for staff to keep or drop, numbered `INV-<year>-0001` when issued, emailed with a link to
  a public page (`/pub/pricing/invoice/<token>`, 48 hex characters) where it can be paid.
- Payments taken at the counter are recorded by hand.
- **Quotes** (`/p/pricing/quotes`): from a booking (its gear priced as its invoice would be) or from scratch (a
  borrower, optional dates, lines of description, quantity, days and rate, catalog gear or not), numbered
  `Q-<year>-0001` when sent, good until a day, with a PDF (document kind `quote`) and a public page
  (`/pub/pricing/quote/<token>`) where the borrower accepts or declines; the day is checked at the press inside a
  transaction, so an expired quote is refused in words and a second press accepts nothing more.
- Accepting a quote with dates and catalog gear books that gear (`core.createBooking`), else staff link a booking.
- **Make the invoice** copies its lines, tax rate and deposit, so the totals are the quote's (one sum function,
  `totals.ts`).
- **Deposits** on a quote or a draft invoice, an amount or a percent of the total: the borrower's page offers Pay
  buttons for the deposit alone (a partial payment through the same providers), then the rest.
- **Credit notes** (administrators): refund all or part of what was paid, a reason required, never more than was paid
  less earlier credit notes, numbered `CN-<year>-0001` with its own PDF (kind `credit-note`); the refund shows in the
  payments list, the invoice says Refunded or Partly refunded, and nothing is sent to the payment provider (refund in
  its dashboard, then record it).
- Webhook events `pricing.quote.sent`, `pricing.quote.accepted`, `pricing.credit_note.issued` (ids and amounts).
- **Documents for rental houses**: **Document numbers** (`/p/pricing/numbering`, administrators): a rule per kind
  (invoice `INV`, quote `Q`, credit note `CN`, proforma `PF`, counter receipt `RC`, contract `CT`, delivery note
  `DN`): prefix, next number, yearly reset (the year in the number) or running on; every number is claimed inside its
  document's transaction and written to one register (`p_pricing_numbers`, the number its primary key), so a number is
  never handed out twice, even after its document is voided or "next" is set lower (`numbering.ts`).
- **Quote versions**: a draft quote takes up to five versions (A to E, each its own lines and totals, **Add another
  version** copies the lines); they are sent together (`Q-<year>-0004-A`, `-B`) and the customer's link shows them
  side by side with **Choose version X**: one transaction accepts that version and marks the others not chosen; an
  expired or decided quote can't be chosen (`chooseProblem`, `rental-docs.ts`).
- **Contracts** (`/p/pricing/contract`): made from an accepted quote or a booking (its invoice's lines and totals when it has
  one, else its accepted quote's, else priced by the rules), with a Terms version chosen through Terms' `text`; a snapshot that never changes, whose first
  party is the program by name with its letterhead lines (address, tax ID), kept with it so a rename never changes a
  contract made or signed; the customer signs on `/pub/pricing/contract/<token>` (typed name, a tick, the shared
  signature pad: a bundled Svelte page), then staff countersign; signatures are append-only rows (triggers refuse a
  change or delete); the PDF (kind `contract`) carries a fingerprint of the contract and both signatures
  (`fingerprint`, signoff-kit.ts); administrators void one to make it again.
- **What a contract, and a rental billed in parts, add up to** (`wholeOf`, `documents.ts`): what the booking's invoice says
  (`mainInvoice`). Issued, a proforma, or made from a quote, its own lines and sums; a draft that follows the booking is
  priced again and keeps its waiver, its tax and every line staff added. With no invoice yet, the accepted quote, else the
  rules with the waiver a new invoice would have. An invoice changed after the contract was made can't change it: the
  contract's page then says both totals, unless the difference is a late fee, a repair or gear that never came back.
- **Proformas**: a draft invoice made a proforma gets a `PF` number (never one of the invoice sequence), prints as
  "Proforma invoice" (kind `proforma`) and can't be changed while it is one; issuing it converts it into the invoice.
- **Billing in parts** (`/p/pricing/parts?booking=N`): a share (50%), a period of the rental, or what is left; the
  whole is fixed with the first part (accepted quote, else the rules); each part is an ordinary invoice with one line,
  which names the gear it is for, and a fixed tax (`fixed_tax_cents`), and the parts never add up to more than the whole, the last billing exactly
  what is left (`planPart`, `partial.ts`, property-tested).
- **Counter receipts**: every payment recorded by hand gets an `RC` number and a short PDF (kind `receipt`), kept as it
  was handed over. When the payment is taken off again, the receipt is void, not gone: it still prints, says so, and
  stays listed on the invoice. A receipt from before 0.30.0 is kept from the first time it is printed again.
- **Delivery notes**: `/p/pricing/files/delivery.pdf?booking=N` (kind `delivery-note`), one `DN` number per booking:
  the same grouped table as the checkout list (`core.bookingList`), what isn't picked yet, when it was printed, and four signature lines.
- Booking pages link to all three.
- **Payment methods and the cash drawer** (`cash.ts`, `cash-rules.ts`): administrators list the methods payments are
  recorded with (`/p/pricing/methods`: cash, card at the counter, bank transfer, check and other to start; add,
  rename, switch off; cash stays on); Stripe and PayPal are recorded by themselves.
- Every payment and credit-note refund carries one.
- The counter's **cash drawer** (`/p/pricing/cash`, any staff): opened with a float, one open at a time (a unique
  flag), each cash payment and cash refund in its currency counts in it (`drawer_id`), closed with what was counted:
  expected (float + cash in − cash out, `drawerCount`), counted, the difference (Short, Over, Balanced) and who;
  closed drawers are a history table, and a payment counted in a closed drawer can't be removed.
- **Payments by method** for a date range on the same page, and `payments-by-method.csv` (administrators, csv-safe
  cells).
- **`paidRental`** service: `{ invoiceId }` → the invoice's rental lines with the gear each is for (`m<id>`/`k<id>`,
  `p_pricing_lines.target`), quantity and amount, the discount and other lines' totals, `days`, `paid`.
- When an invoice becomes paid in full Pricing calls the service **`invoicePaid`** (`{ invoiceId }`) on every other
  installed plugin that provides it, in the payment's transaction (a convention, not a new hook: a plugin without it
  answers null; one that throws is logged and skipped).
- Audited with ids and counts only.
- **What customers answer** (`answers.ts`): the first time a quote, contract or invoice is opened by its link is kept
  (`p_pricing_seen`), and never when it is staff looking. A customer can ask for a change (`p_pricing_asks`), or turn a contract down.
  Both raise an event, stand under the bell, and can be emailed (off until chosen).
- **A payment written down by mistake** comes off again whoever wrote it, a person or a key. Stripe's and PayPal's never do.

## Productions

`src/plugins/productions`

- Productions sent for approval get a number (never in sequence). Optionally nothing goes out on a booking until an
  approved production is linked: the scan waits with a link.
- The form is the plugin's own page (`/p/productions/form`, administrators): questions in `p_productions_questions` of
  seven kinds (`yesno`, `one`, `many`, `text`, `long`, `date`, `number`; `form.ts`), each asked once (`production`) or
  for each scene (`scene`), required or not, a follow-up of a yes-or-no or pick-one question (`followOf`,
  `followWhen`), and an answer that flags the production (`flagWhen`, `flagNote`); three ready-made sets (`PRESETS`).
- A production is a draft (`p_productions_drafts`) until it has its scenes and is sent; it keeps the questions it was
  sent with (`form`, a snapshot), its scenes, flags, class and crew (migration `003_form`).
- Who approves (setting `approvers`): anyone with **Approve productions** (`productions.approve`), or the class's
  instructor through Class rosters' `classes` (matched to a staff name or email; otherwise it falls back and says
  why); `twoForFlagged` makes a flagged one need two people (`p_productions_approvals`), and a flagged one needs the
  reviewed tick.
- Settings also: who is told when one is sent, whether the sender is emailed the decision, whether an approver's own
  unflagged production is approved as they send it, which details are required.
- Services: `calendar` (shoot days), `instructorApproves` (whether the class's instructor approves). Uses Class
  rosters (`classes`, `students`), Training and certifications (`missing`).

## Projects and jobs

`src/plugins/projects`

- Projects group several bookings as jobs (prep, shoot, wrap) for a customer, and a CRM company when the CRM is
  installed, with a type and statuses administrators list in order (Settings → Plugins; the last is the closed one).
- A job is made from the project (a new booking through `core.createBooking`) or a booking already made is added from
  its page.
- **Deliveries and collections** per booking: address, a window inside the booking's times, a driver from staff (never
  two windows at once), a cost; the **Run sheet** lists a day's in time order, printable.
- **Services** (administrators: name, priced by the hour, day or each, a price and an internal cost) are added to the
  project or one of its jobs; a job's go on its quote and invoice through `extraCharges`.
- **Job results**: each job's from `core.bookingResults`, plus services and cost lines on the project itself. What isn't known
  yet is listed under "Not in it yet". Hidden from staff who may not see a part of it (`permissions`).
- **Close and lock** freezes the results and refuses the jobs' gear and return-time changes (`beforeBookingChange`)
  and the project's own changes until an administrator reopens it. Audited with ids and counts only.
- Events `projects.closed`, `projects.reopened`.

## Quick checkout

`src/plugins/quick-checkout`

- A short checkout built by scanning, at most N items (a kit is one) and back within N days. A scan past the limit is
  refused inside the checkout's transaction.

## Reminders

`src/plugins/reminders`

- Emails borrowers before a pick-up, before gear is due, once it is overdue (never for gear more than a week late, so
  installing it sends no burst) and a thank-you when everything is back (`afterCheckin`).
- `overdue_every` sends the overdue email again every so many days while something is out, ten times at most. The key is the
  booking, its return time and which time it is, so a server that was off for a week sends one and not three.
- Four [automatic emails](/docs/developers/plugin-contract#automatic-emails). `once` is the booking and the time it is about, so each goes once per
  booking and time, and a moved return is reminded again.
- The overdue email says only what is still out, and carries the Still out list as a PDF (`attach_list`, on to start).
- Wording and on/off under Settings → Email → Automatic emails; timing in its settings; **Send what's due now**.
  Nothing while email is off or the borrower has no address.

## Morning list

`src/plugins/morning-list`

- One [automatic email](/docs/developers/plugin-contract#automatic-emails), `morning-list.day`, at the chosen hour or within six hours after it:
  a list for the morning is no use at dinner. `once` is the day and the address, so each address gets it once.
- What is overdue, going out (with its gear) and due back today, from the bookings. Names and booking numbers, never a phone
  number. An empty day sends nothing unless `quiet_days` is on.
- Its page shows the same list, with **Send it now**.

## Room bookings

`src/plugins/rooms`

- Rooms booked for a time; staff requests wait for an administrator; two approved bookings never overlap in one room.
- `told.ts` says each moment (asked, approved, denied, cancelled) to whoever should know: an email of its own switch
  (`rooms.to_decide`, `.yes`, `.no`, `.off`, all off at first) and the bell. The events are the plugin's own.
- `calendar` gives the Calendar its booked rooms.
- A room can be renamed, put out of use, and deleted when nobody ever booked it. Each raises an event.

## Semesters

`src/plugins/semesters`

- Terms (`p_semesters_terms`: name, first and last day, last day out, back-by day, longest checkout in days, classes
  only) and their breaks (`p_semesters_breaks`).
- `beforeBooking` refuses a checkout that starts in a term and would come back after its back-by day, start after its
  last day out, last longer than the longest, or start or end in a break (not with Opening hours on: its closures say
  so), each with the box it is about (`field`); `latestReturn` holds a later return change to the same day.
- `bookingNotices` says the back-by day; `tick` emails each person with gear out once, `remindDays` before, and with
  `holdAfter` asks Holds and strikes to `place` a hold on anyone still out after (`p_semesters_told` keeps it once).
- Near its end, the term's page lists what is left to close: its own bookings, and every installed plugin's `endOfTerm` lines. `waiting` counts its
  own part on Home once everything was due back.
- Services: `termNamed`, `termOn`, `calendar`, `periods`. Uses Opening hours (`week`, `closeDays`), Class rosters (`classesOf`)
  and Holds (`place`).

## Job profit

`src/plugins/profit`

- What a booking earns is the core's sum of every plugin's `bookingIncome` and `bookingCosts` (`src/lib/job-result.ts`). This
  plugin adds what a day of your own gear costs, and costs typed on a booking.
- **A cost a day is copied onto the booking** (`p_profit_kept`) when it is made, or the first time somebody writes the cost down.
  Changing the cost later leaves old bookings alone, unless you say it was written down wrong. **Use today's costs** does it for
  one booking.
- Our own gear costs its day, times the days Pricing charges (`rentedDays`), times the pieces, and the days that pieces came back
  late (`lateGear`), charged or not. Live, that is what was booked; once
  back, what went out. Pieces that aren't yours (`notOurs` of Suppliers) are left out. A kit counts by its own cost.
- **Results are kept** in `p_profit_results` for the lists and reports. `tick` counts them again for at most half a second a
  minute: live ones every ten minutes, one that is over every day, and one that is final and 90 days old every week. A booking's
  own page and the rows on screen are always worked out then and there.
- **What changed is counted at once.** The activity record says what was changed since the last look (`p_profit_seen`); every
  plugin is asked which bookings that was for (`core.bookingsBehind`), and those are counted again before a list, a report or the
  widget is shown. After a second the rest is left, and the page says how many are still being counted. The news of a loss is
  always said by the minute job, never in the name of whoever opened a list.
- **One rule says what is too little** (`isLow`, and `LOW` for a query): the booking's page, the list, the widget and the event
  `profit.low` all ask it. An estimate counts. A booking part of whose income isn't known doesn't: what is missing may make it good.
- A booking that was called off counts only what was paid on it. While an invoice of its is open, that is a thing not known: paid or
  voided, it is settled. Reports leave called-off bookings out.
- `profit.use` is only for administrators until you give it to a role. It is on every row, notice and figure here.
- [Addresses](/docs/developers/api) with the scopes `profit:read` and `profit:manage`; events `profit.final` and `profit.low` (once each for a
  booking, and never about one that was over a week before), `profit.cost_added`, `profit.cost_removed`, `profit.gear_cost`. All
  of them are only for `profit.use`: in the activity record, in workflows and in their runs.
- The history says that a cost changed, never the amount.

## Time on bookings

`src/plugins/booking-time`

- A row in `p_booking_time_spent` is one person's stretch of work on one booking: a `timer`, `typed` minutes or a `scan` estimate. A
  partial index lets one timer run for each person. Rows taken off are marked and kept.
- **The cost an hour is copied onto the row** the first time it is known. A new cost leaves it, unless **Their time from before takes
  it too** is ticked.
- **Scans are one line of moments for each person** (`scans.ts`), whatever bookings they were for: gear set aside, handed over, taken
  back. The time up to a scan belongs to what was scanned. A wait longer than the setting is a break. A scan isn't
  counted when a timer of theirs ran then (on any booking), when they typed prep, pulling or checking in for that day afterwards
  (`written_at`), or when the estimate it was in was changed or taken off (a removed `scan` row, up to its `ended_at`). Every
  other scan is: a timer for one job never hides another.
- `tick` keeps the estimates. The hook `bookingCosts` only reads: it works the last minute's scans out as it is asked. An estimate
  is left alone a week after the booking's last scan.
- `bookingCosts` names nobody beside a sum. While Job profit is installed every row asks for `profit.use`, so a margin opens for the
  same people on a booking, a project and an order; without it, for `booking-time.costs`. A booking that was over before the plugin
  was put to use (`p_booking_time_use`) has no row until somebody writes time on it.
- What is still to come is what a piece took on that side in bookings that came back in the last half year, times the pieces, less
  what is done already. It needs five of them.
- The timer's button on a booking's page is `press` on its notice (`bookingNotices`).
- Uses Time tracking: `clockedOut` to stop a timer, `worked` for the hours people clocked.
- [Addresses](/docs/developers/api) with the scopes `booking-time:read`, `booking-time:write`, `booking-time-costs:read` and `booking-time-costs:write`; events
  `booking-time.started`, `.stopped`, `.added`, `.changed`, `.removed`, `.forgotten` and `.cost_set`. The history says whose time it was, how long, and what it was before, and never an amount of
  money.
- More than 12 hours in one day for one person is asked about first (`long`, in the API `really_that_long`).

## Long loans

`src/plugins/long-loans`

- Looks after loans that are out with no end date (`isNoEnd`, `src/lib/no-end.ts`) or run longer than its setting, 60 days unless you change it.
- A row in `p_long_loans_asks` is one question: when, what became of its email, the answer. "Last heard of" is the last yes or **Seen**, or else
  the day the gear went out; the next question counts from there.
- The page behind the email (`/pub/long-loans/still/<token>`) says nothing by being opened, because mail programs open links to check them.
  A press answers. The token is kept as a hash, and a newer question or gear that is back settles the link.
- On the booking (`recordParts`): when it was last heard of, **Seen today** and **Ask now by email**.
- `waiting` and `bookingNotices` say what needs somebody. `tick` asks at most 50 in one minute.
- [Addresses](/docs/developers/api) with the scopes `long-loans:read` and `long-loans:write`; events `long-loans.answered` and `long-loans.seen`.

## Shift notes

`src/plugins/shift-notes`

- A note has a time it ends (midnight in the site's zone, today, tomorrow or a week on) or none, and then waits to be ticked done.
- `waiting` counts, for each person, the notes they haven't read or written, and every thing still to do.
- Taking a note down early is its writer's or an administrator's. A thing to do is anybody's to tick.
- `bookingNotices` shows a note on its booking; `bookingLinks` starts one from there. At most 50 are up at once; ended ones are
  deleted after 90 days.
- [Addresses](/docs/developers/api) with the scopes `shift-notes:read` and `shift-notes:write`. A key can't say it has read one.

## Slack alerts

`src/plugins/slack`, and `src/plugins/chat-alerts.ts` which it shares with Microsoft Teams alerts

- A Slack incoming-webhook address (a `secret` setting; only `https://hooks.slack.com/services/…`, `SLACK_API_URL`
  stands in for the host in tests) and a tick per event: `booking_created`, `scan_out`/`count_out` and
  `scan_in`/`marked_back_by_hand`/`count_back` (grouped per booking in one run), overdue bookings (claimed once per
  booking, only those overdue since it was installed and in the last week), `invoice_payment` and `incident_opened`.
- Read from the audit log past a cursor in the minute job, queued in `p_slack_messages` (one per source, unique),
  posted in order and retried after 1, 5, 30, 120 and 360 minutes. With no working address nothing is queued.
- Booking numbers only unless names are ticked; `<`, `>` and `&` escaped.

## Staffing schedule

`src/plugins/staffing`

- A repeating week of shifts covering the counter, and each active lab while Lab check in and out is installed.
- Staff tick the half hours they can work (7 am to 11 pm, the days set in its settings) and the hours they'd like;
  administrators set each person's most hours a week and what each place needs (by hand, or from busy times: the last
  year's pick-ups and returns per half hour, and lab visits, averaged per weekday; counts only, and it says when a
  weekday has fewer than 4 weeks of history).
- **Suggest shifts** fills the busiest half hour first (its busy-times average; then the one asking for the most
  people; then the one fewest people can take), so a busy hour gets its extra people before a quiet hour gets its
  first, with whoever is furthest under their wished hours, never past their most, never two places at once, never 5
  hours without a 30-minute break, never under 2 hours unless the need is, only inside their availability; every half
  hour left uncovered says why.
- Nothing is written until an administrator accepts (each shift checked again in one transaction); staff see their
  shifts once the week is published.
- The schedule says when the needs were last set from busy times (`p_staffing_needs.from_busy`) and offers the button
  there too. CSV of the week.
- The most hours a week lives in `p_staffing_people.max_minutes` only; Student workers reads and writes that same
  column.
- **Time off** (`leave.ts`): somebody asks, an administrator answers. A yes takes their shifts off those days and names the ones
  nobody covers. Vacation days a year is a setting; what is left is worked out, never kept.
- **A shift goes to somebody else** by `moveShift`, by the same rules as adding it.

## Storefront

`src/plugins/storefront`

- What is on the shop and its words there are record fields of models and kit models (`online`, yes until somebody says no, and
  `shop_description`). Gear with no answer is on it while there is some to rent; an update from before that kept what was off, off. A
  picture only the shop shows is added on their page (`recordParts`) and kept in `p_storefront_pictures`.
  `p_storefront_products` is a view of them.
- A public rental website (`/gear`, `/packages`, `/about`, `/locations` and `/cart`, with its dates, packages and
  kinds of gear on the home page): a catalog with a pick-up and return date picker and how many are free
  (`core.available`, less what is already in the cart, never more; never who has the rest), a page per product with
  its picture, description and day rate (Pricing), an about page (founders and staff, with photos) and locations
  (address, phone, hours; LocalBusiness data with the Opening hours plugin's `week`, shown as its `front` says).
- Indexable, with titles, descriptions, canonical links, Product, Organization, ItemList and LocalBusiness data and a
  sitemap.
- A cart kept on the server behind a random token in a cookie (`ps_storefront_cart`, its SHA-256 kept); checkout takes
  name, email, phone and company, and a damage waiver (a percent of the rental: Pricing's one waiver setting, through
  its `waiver` service; with it at 0 the choice reads "No damage waiver") or the customer's own certificate of
  insurance (kept through Insurance's `addCertificate`, refused in words without it).
- One transaction: `core.findOrCreateBorrower`, `core.createBooking` (its refusals in words; Opening hours'
  `checkTimes` first), the certificate, and Pricing's `invoiceForBooking` with the waiver line and a deposit (a
  percent of the total, a setting), issued so its pay page opens.
- The confirmation (`/pub/storefront/order/<48 hex>`, noindex) shows rental, waiver, tax, total, the deposit due now
  and the balance, and **Pay the deposit** opens Pricing's pay page.
- Optionally staff confirm each order first (the booking holds the gear; the pay link is emailed on confirming;
  declining cancels it and voids the draft invoice).
- A hidden box stops robots; each cart gets 10 checkout tries an hour on top of the core's per-address limit.
- **An email already on file is held**: nothing is booked or invoiced; the order (gear, dates, insurance choice, a
  certificate's file) waits in `p_storefront_held` and a link goes to that address (`/pub/storefront/confirm/<48
  hex>`, 24 hours, once; opening it changes nothing, its button books inside one transaction and re-checks the dates
  and what is free).
- A cart that came from the Customer portal (`/pub/storefront/cart/portal/<token>`, one use, 10 minutes) carries the
  portal session, and an order whose email is that signed-in customer's books at once (`wayFor` in `guard.ts`).
- **What stands behind an order** (`guard.ts`): a new email with a deposit to pay online books at once and is let go when it isn't paid in time
  (`hold_minutes`, 30; the `tick` does it, and `mayPay` keeps a payment page from opening after that). With nothing to pay online a new email
  confirms by a link too, and without email set up the order waits for staff (accept, refuse). Limits per person and per network, in
  `p_storefront_tries`. A payment for an order that was let go is flagged on the staff page (**Sorted**).
- **Searches that found nothing** (`missed.ts`, `p_storefront_missed`): the words, the day and how many places looked; `keepable` leaves out
  what reads like a person's details, at most 100 different a day, gone after 90 days.
- **For somebody's own website** (`visitor.ts`, [A shop on your own website](/docs/developers/shop-api)): the same functions behind API addresses a website key may call.
- **At a counter kiosk** (`/p/storefront/kiosk`, a kiosk page, offered to Kiosks as **Rent gear**): dates, then the
  gear list with what is free, then the invoice (both insurance choices side by side), then name, email, phone,
  insurance (the damage waiver, or their own certificate shown at pick-up: no upload on a shared screen) and, with
  Terms installed, its rental terms with a tick (their print kept on the order).
- The same `checkoutCart` and `placeOrder` as the website; the order says Kiosk.
- The cart's token rides in the page's address (a staff session carries no shop cookie); a kiosk cart untouched for 20
  minutes goes, and its page goes back to the dates after 3 quiet minutes.
- Done shows the booking number, the invoice, and a code to scan that opens Pricing's pay page on the customer's own
  phone (when a pay way is ready and the app's address is set), else **Pay at the counter**.
- An email on file is held as on the website. The audit log has ids and counts only; no address carries anything about
  a person.

## Stripe payments

`src/plugins/stripe`

- A Pay button on open invoices through Stripe Checkout, with the admin's own secret key (stored encrypted).
- Paid only when Stripe says so: on the way back (`/in/stripe/return`, the session is fetched from Stripe) or from
  Stripe's signed `checkout.session.completed` post to `/in/stripe/events`. Once per session.

## Student workers

`src/plugins/student-workers`

- Needs Time tracking and Staffing schedule (its page says so until both are installed).
- An administrator marks staff as student workers; each worker fills in their type (a list in its settings), student
  ID number, assignment or position, assignment number and dates, and administrators also set the most hours a week
  (Staffing's number).
- What is left to fill in is listed per worker.
- Weekly hours from Time tracking's shifts, in and out rounded to the nearest 15 minutes (7 down, 8 up); a shift never
  clocked out, or over 12 hours and not explained, is shown apart and not counted until fixed in Time tracking.
- The weekly time card as a PDF (`core.document`, with boxes for the worker's and the supervisor's signatures) and a
  CSV. Administrators print everybody's in one PDF (`core.documents`).
- The student ID is shown to the worker and administrators only, never audited, and is only in the administrators'
  list of workers (CSV), not in a time card CSV.

## Suppliers and subrentals

`src/plugins/supply`

- **Suppliers**: name, contact, email, phone, payment terms (pay within N days) and notes, optionally linked to a CRM
  company (`crm`'s `companies`), and their documents (PDF, JPEG or PNG, at most 5 MB, read by their bytes).
- **Subrentals** of labeled gear: a supplier, a model (and option), how many, from and to, the cost in whole cents, an
  optional booking. They count through `stockSupply` only inside their dates.
- On a booking that is short of gear, **Subrent N × the model from a supplier** stands with what is missing (`notFree` with
  a `bookingId`); **Subrent gear for this booking** (a booking link) can also raise the
  booking's line by `core.setBookingLine`, all or nothing.
- On arrival each piece gets an item with its own label (`core.addItems`, note says from whom and when it goes back),
  printed through `core.labelsPdf`; they go out and come back by scan like any item, and `beforeCheckout` refuses one
  on a booking that runs outside the dates.
- **Back to the supplier** retires its items (`core.retireItems`: refused while one is out or a booking relies on
  them). Shortening, lowering or cancelling is refused while bookings rely on it, naming them.
- Its cost shows on the booking (with Pricing in the same currency: income, costs and margin) and is offered as
  `bookingCosts`/`projectCosts`.
- **What suppliers cost on a booking** (`costs.ts`, the `bookingCosts` hook) is one figure for each thing: the approved bill in
  place of the order, the order in place of the cost that was typed. An order's bills are shared over its lines, to the cent.
  A repair's order is left out: the repair says what it cost.
- **A line of an order can be for a booking** (`booking_id`), and either used up on it or `ours` to keep. What is kept is never a
  cost of that booking. Gear from the catalog starts as kept, anything typed as used up. Both can be changed at any time.
- **Purchase orders** `PO-<year>-0001`: lines of gear or anything else in whole cents, totals from one function
  (`poTotals`) for the page, the PDF (`core.document`, kind `purchase-order`) and the tests; draft, sent, received,
  paid, cancelled.
- **Received** adds every gear line to the catalog in one transaction (items with labels, or counted pieces on hand)
  or nothing. Pay and cancel are administrators'. Due-back subrentals count on Home (`waiting`).
- **Consignments** (`consign.ts`, `consign-rules.ts`, Consignments tab): an owner (a supplier `s<id>` or a CRM company
  `c<id>`) consigns labeled items by their codes, or some of a counted model's pieces on hand, with a share (a percent
  of rental income in basis points, or a fixed amount a day for each piece), a start and an optional end.
- On an item's and a counted model's page (`recordParts`, `consign-part.ts`): whose it is and their share, **Change their share**
  (`changeShare`: from now on, what paid invoices owe already stays), or a way to consign it from today.
- They are ordinary stock.
- Its `invoicePaid` service reads Pricing's `paidRental` and records each owner's share once per consignment and line
  (`p_supply_consign_owed`, unique): the invoice's discount is spread over its lines by amount, each owner's part of a
  line is its units' share of the line, the share is rounded down and never more than that part, the remainder stays
  with the house (`consignShares`, property-tested).
- Labeled items count when scanned out on the booking inside the consignment's dates; counted pieces count as the
  owner's part of what is on hand.
- **Statement** per owner and period (`/p/supply/consignor?owner=&from=&to=`, and `statement.pdf`, kind
  `consignor-statement`): owed before, income, their share, paid out, owed at the end (`statementTotals`).
- **Record a payout** is administrators' (never more than is owed).
- **End** returns or retires its items (`core.retireItems`) or takes counted pieces off hand (`core.moveCounted`),
  refused while one is out or a booking relies on them, naming the bookings. Audited with ids and counts only.
- **Bills** (`bills.ts`): a draft, then approved, then paid in one go or in parts. An approved one can't be changed, only voided.
  The day it is due comes from the supplier's terms. `supply.bill_due` says so once (its email is off until chosen).
- **Orders**: with *Orders need a yes* on, one can't be sent before an administrator approves it. One can arrive in parts:
  each part's gear is added once, and closing the order gives the rest up.
- **`repairOrder`** makes the purchase order of a repair for Incidents and repairs: a draft, to the supplier of that name.

## Tags (NFC and RFID)

`src/plugins/tags`

- A tag's number is one of an item's or a kit's other codes, kept by the core (`core.addCode`), so a tag scans like a label.
- **Tapping** (`nfc.ts`, `TapTags.svelte`): **Tap tags** beside every scan box, through `scanWay`, on an Android phone with Chrome.
- **Readers** (`readers.ts`): the kind of RFID reader is picked in the settings.
- **A whole list** (`reads.ts`, `read-page.ts`): what a reader heard is kept as a read and compared with the booking by `core.tryScans`. Nothing
  changes until a person confirms it, unless `keys_confirm` lets a program with a key confirm its own.
- **Audits**: one walk records a shelf, through Inventory audits' `openAudits`, `wouldFind` and `record`.
- **API** (`api.ts`): a reader app sends a list and asks what it would do. How to use it: [Tags (NFC and RFID)](/docs/plugins/tags).

## Terms

`src/plugins/terms`

- Administrators write terms (rental terms, cancellations, house rules) in a plain text box (a line starting "- " is a
  list item, "## " a smaller heading; not the rich editor) with placeholders ({{business}} or {{program}},
  {{borrower}}, {{number}}, {{booking}}, {{invoice}}, {{due}}, {{title}}, {{date}}; one a document doesn't have prints
  nothing, so {{due}} is blank except on invoices) and choose which documents print them: invoices, quotes, refunds,
  signed agreements.
- Every change is a new version (the rows can't be changed or deleted); each prints with "Version N" beside its
  heading; a sample PDF shows them under the letterhead.
- Drafts print the newest version; an invoice issued, a quote sent, a credit note made or an agreement signed keeps
  the versions pinned to it then (`p_terms_records`, `p_terms_pins`, append-only), and a signature's fingerprint
  includes them.
- Works through `pdfSections` and its `pin` service.

## Time tracking

`src/plugins/time-tracking`

- Student workers (staff accounts) clock in and out. Administrators see hours per person for any dates, download a
  CSV, and fix a shift with a reason.
- **The shared clock** (`shared.ts`, `/p/time-tracking/clock`, a kiosk page and a choice for the Kiosks plugin): a number
  and a PIN each, in `p_time_tracking_numbers`. The PIN is kept as a salted scrypt hash; an unknown number, a wrong PIN
  and somebody who has left get the same answer. A try is counted before the PIN is looked at; five shut the number
  for five minutes.
- When somebody leaves the staff, `staffLeaves` clocks them out: they can't any more.
- **Forgotten shifts** (`shifts.ts`): the `tick` ends a shift open longer than the setting. It ends as it began, marked
  `forgot_at`, so every sum counts 0 for it until an administrator puts in when they left.
- `api.ts`: `GET /shifts` and `POST /clock`. Audited with ids only: in, out, forgotten, a number shut, a PIN set or
  cleared, each an event for webhooks.
- **Approving hours** (`approve.ts`): the finished shifts of the chosen days, for the pay run. One nobody clocked out of, or one
  over 16 hours that nobody explained, waits until it is fixed. Changing an approved shift takes its approval off. Nobody approves their own while there is another administrator.

## Training and certifications

`src/plugins/certifications`

- An administrator names certifications (each valid for 1 to 120 months, or for good). Each is a yes or no record field on
  models and kit models (`recordFields`, `needs_<id>`); `p_certifications_needs` is a view of those fields. A kit model
  also needs what any part in its kits needs, which its page says (`recordParts`).
- Staff grant one on the borrower's own page (`recordParts`; the day, the staff member, a note; it
  expires that many months later, kept in the month) and revoke it (marked revoked with who and when, never deleted).
- `beforeCheckout` refuses gear that needs one the borrower doesn't hold on the day, or holds expired, naming the
  person, the gear ("Drone kit (its DJI Mavic)" for a part) and the certification, with a Grant link.
- `beforeBooking` refuses only with the setting **Refuse the booking too**; otherwise `bookingNotices` says what is
  missing on the booking's page. `borrowerNotices` warns of one that has run out. `/p/certifications/borrower?borrower=<id>`
  opens the person's page, or its own for staff who may not see people. Audited with ids only.

## User agreement

`src/plugins/user-agreement`

- Each borrower signs once per period, at the counter or recorded "signed on paper". Each signature has a PDF with its
  fingerprint, emailed to the borrower when they sign.

## Waitlist

`src/plugins/waitlist`

- Staff put a borrower on a waitlist for a model, one option of it or a kit model, a quantity and dates. The entries and
  their rules are in `entries.ts`, the API in `api.ts`.
- The `tick` checks each open entry oldest first through `core.available` (what an older entry was told is free isn't
  offered to a newer one for the same days); once enough are free it is marked free now and the borrower is emailed
  once by the automatic email `waitlist.free` (it can be turned off, or taken over by another plugin).
- **Hours each person is first in line** ends a turn: the next person is told, and the first keeps a place behind them.
  0 (as it comes) holds until staff book it or take them off.
- `notFree` puts a filled-in link under a booking that was refused. With **Let people join by themselves**, the Customer
  portal shows **Waiting for gear** through the services `forPerson`, `selfJoin`, `join` and `leave`: at most five at
  once, only what isn't free, never whose booking is in the way.
- Nothing is booked by itself: **Book it** books through `core.createBooking` and closes the entry. Entries whose
  return has passed close as expired; one whose person got a booking for enough of it another way closes as booked.
- Borrower and booking pages say "On the waitlist for …" (`borrowerNotices`, `bookingNotices`); free entries count on
  Today (`waiting`). Audited with ids and counts only.

## Walk-in checkout

`src/plugins/walk-in`

- Choose who; picked up now, due back the next day at a set hour; straight to scanning.

## Webhooks

`src/plugins/webhooks`

- Post bookings, checkouts, returns, borrower and catalog changes (and invoices, with Pricing) to other systems as
  JSON, signed with each endpoint's secret (`X-CineCheck-Signature: t=<unix>,v1=<hex HMAC-SHA256 of "t.body">`),
  retried after 1, 5, 30, 120 and 360 minutes, with a delivery log.
- Ids and counts only unless an endpoint asks for names and emails. Events, sample bodies and code to check the
  signature: [Webhooks: what is posted](/docs/developers/plugin-contract#webhooks-what-is-posted).

## Mailboxes

`src/plugins/mailbox`

- Each row of `p_mailbox_boxes` is one person's. Every read asks for that person's own, so nobody has a page, an address or a file
  with somebody else's. The password or the sign-in's lasting key is sealed with `SECRET_KEY`.
- Kept here: who wrote, to whom, the subject, the date and the first words, for the list. The words themselves stay at the mail
  service and are fetched when a conversation is opened (`sync.ts`).
- It starts with the last 30 days, 2,000 emails at most, and looks for new ones every two minutes (a setting).
- `imap.ts` and `mime.ts` speak to the mail server and read what it sends, with limits on both. nodemailer sends.
- A server has to be on the internet, on a usual port, with encryption. An administrator names any other in the settings.
- An email is shown as words. Its HTML never reaches the page, and nothing in it is loaded.
- Sharing (`share.ts`) copies one conversation for the team. What comes in later on it is copied too. Stopping deletes the copy.
- Sending asks a one-time key, so a form sent twice sends one email. Answers carry the headers that keep a conversation together.
- A wrong password, or a sign-in taken back, stops the mailbox and says so on its page and on Home. It doesn't keep trying.
- `sendAs` sends an invoice or a quote from the presser's own address, when they ticked that. Automatic emails never go this way.

## Crew on jobs

`src/plugins/crew`

- A **place** (`p_crew_places`) is one person a booking needs: what they do, from when to when, and where. Two grips are two places. Its state is
  never stored, it is read: somebody on it, somebody asked, or nobody.
- **Crew** (`p_crew_people`) are staff, freelancers and companies. A freelancer has no sign-in. Somebody on staff keeps one name and one email: their
  account's.
- Somebody is put on by staff, or is **asked** (`p_crew_asks`). Several may be asked for one place and the first yes has it. The others are told
  that it is taken. An answer is given under a private link (`/pub/crew/ask/<48-hex token>`), or by somebody on staff on their own page. Opening the
  link changes nothing: mail programs open links by themselves.
- Nobody is on two bookings at the same time. It is checked in the transaction that writes, whoever asks: a page, the API, a link, a person who
  leaves the staff. A company may be on any number.
- What else keeps somebody is asked of every plugin that is on (the service `busy`): time off, shifts, deliveries, trips. Approved time off, and
  days written on a person's own page, refuse until staff say "anyway". The rest is only said.
- What a yes was given for is kept beside it. When the times change after that, the place says so until they are asked again or put on again.
- A cancelled booking holds nobody, and each of them is told. When it comes back, somebody who is on another booking by then is taken off it.
- What a place costs (`bookingCosts`) is what the person on it gets, or what was planned while nobody is on it. A cost nobody wrote is said to be
  missing, never zero. With Time on bookings installed the staff's cost comes from there, and never from both.
- What a customer pays for a place is a line of its own on the bill (`extraCharges`).
- Rates are seen with `crew.costs` only. Planning takes `crew.admin`. `crew.use` sees the plan and answers for oneself.

## Vehicles

`src/plugins/vehicles`

- A vehicle is a kit (`p_vehicles_cars.kit_id`). The kit has the label, the load and the bookings, so the core's own rules keep
  it out of two bookings at once. Adding one makes the kit, with the vehicle itself in it as an item.
- A booking asks for a kind. A kind with one vehicle is that vehicle. With several, the trip page says which one goes, and the
  scan has the last word: what was planned moves to the van that left.
- A trip (`p_vehicles_trips`, one for a vehicle and a booking) opens with the scan out and closes when the last piece is back.
  Its cost is the distance at the vehicle's rate, and the fixed part. It is a cost in reports and in a job's results, never on a bill.
- Days off the road (`p_vehicles_away`) lower what is free through `availabilityRules`. One that comes back each week keeps its
  hour when the clocks change. One that a booking needs is refused, and the booking is named.
- Papers warn `warn_days` ahead, once for each last day: the event `vehicles.due`, the bell, and an email that is off until chosen.
  A service at a known distance sets when the next one is due.
- The kit's own page has the plate, the next paper to run out, the dial and the next service (`recordParts`).
- Loadouts are packages: `p_vehicles_loadouts` keeps only which ones are offered with which vehicle.

## Tasks

`src/plugins/tasks`

- One table, `p_tasks_tasks`. What a task is about is a kind and a number, with the record's own `created_at` beside them: SQLite gives
  a deleted record's number out again, and a task must not move to a stranger.
- What it can be about is asked of the core (`core.recordPages`), so a new plugin's records are there by themselves.
- One that repeats makes its next when it is done, once, on the day after the old one's by its own rhythm.
- `tasks.due` is raised once for a task and its day: the bell, and an email that is off until chosen.
- On the Calendar by its `calendar` service, which the Calendar asks of every plugin.
- Done ones are kept a year.

## Keywords

`src/plugins/keywords`

- `p_keywords_words` has the words and their sets, `p_keywords_on` what each is on (kind, number and the record's `created_at`).
- A word is the same word whatever its capitals, and there is one of each: renaming one to another that is there is refused.
- On a model's, kit model's, item's, kit's, person's and booking's page they are a tray of their own (`recordParts`). On what another
  plugin's page shows they are a link (`aboutLinks`) to the `put` page.
- Its words follow a model that was combined into another, and a person who was merged.
- Anybody on the staff puts a word on something. Changing or deleting one, which changes it everywhere, needs `keywords.admin`.

## Workflows

`src/plugins/workflows`

- A flow is one JSON document: what starts it, then steps, each with its boxes and, for a step that branches, its arms (`flow.ts`).
  A draft (`p_workflows_flows`) is changed one small edit at a time (`p_workflows_edits`, for Undo); publishing copies it to a
  version that never changes (`p_workflows_versions`).
- `machine.ts` says which step comes next and is pure. `walk.ts` does one step through `Acts`, the hands: a real run gets hands that
  work (`engine.ts`), a try gets hands that only say what they would do (`tryout.ts`). So a try and a run can't drift apart.
- `reach.ts` says who may start a workflow by way of another one, or renew its secret: whoever may do all it does. It looks
  through every step, and through the workflows those start in their turn.
- Steps come from `core.operations()`: each API address is one, with boxes made from its input's schema (`steps.ts`). A new address in
  any plugin is a new step without a line here. What it does goes through `core.operate(op, args, who)`, as whoever published it.
- What happens comes from the audit log, read once a minute from where it stopped (`collect`), never from memory: nothing is missed
  while the program was down.
- **Never twice.** A run is claimed with a lease, a step and its line are written in one transaction, and a run has a `once_key`, so
  the same cause starts it once. A web request can't be in a transaction: its line says *begun* first, and one that was cut off is
  `unsure` and waits for a person.
- Secrets are sealed with `SECRET_KEY`, belong to one step and one host, and leave as `kept`.
- [Addresses](/docs/developers/api) with the scopes `workflows:read`, `workflows:write` and `workflows:manage`; events `workflows.published` and
  `workflows.paused`; the address other systems call is `/in/workflows/start`.
