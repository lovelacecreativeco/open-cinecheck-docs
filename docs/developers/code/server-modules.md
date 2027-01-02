---
title: "Server modules"
description: "What src/lib/server exports: the database, the rules and the jobs."
---

What `src/lib/server` exports. SvelteKit refuses to send these files to a browser.

Three names mean the same in every function, so the comments don't explain them again:

- `s` is the store: the transaction you are in. Leave it out to use the database itself.
- `now` is the time to reckon with. Leave it out for this moment.
- `staffId` is who is doing it, for the audit log. It is null when nobody is signed in (a public page, a job).

Written by `node scripts/api-docs.ts` from the code and the comments in it: change those, not this page. A type in short form, like `{ id, name }`, gives the names in an object whose type has no name of its own.

| File | What it is |
| --- | --- |
| [`activity.ts`](#activityts) | The Activity page's rows: the audit log said in words, a page at a time, for the kind, person or booking asked for. |
| [`app-codes.ts`](#app-codests) | The six numbers an authenticator app shows (TOTP, RFC 6238, with what every such app understands: SHA-1, six digits, a new code each 30 seconds). |
| [`app-icon.ts`](#app-iconts) | The picture for a phone's home screen: the program's own logo when it is square and big enough, else a plain mark. |
| [`app-sign-in.ts`](#app-sign-ints) | Signing in from a phone or another app ([opencinecheck.com/docs/developers/api](/docs/developers/api), "A person signs in"). |
| [`auth.ts`](#authts) | Passwords, staff sessions and the limit on wrong tries. |
| [`auto-emails.ts`](#auto-emailsts) | Automatic emails (Settings → Email → Automatic emails): every email the program sends by itself, in one list, each with its own switch and its own words. |
| [`backups.ts`](#backupsts) | A copy of the whole database every night, kept in a folder on the server ([opencinecheck.com/docs/hosting/overview](/docs/hosting/overview), "Backups"). |
| [`blocks-clean.ts`](#blocks-cleants) | A plugin's page as data, checked before it is drawn. |
| [`blocks-cut.ts`](#blocks-cutts) | A plugin's long tables and picture lists are sent in chunks (src/lib/more.ts), whatever the plugin returned: the page draws the first rows and "Show 25 more". |
| [`blocks-list.ts`](#blocks-listts) | Every table a plugin sends is a list like the program's own (DESIGN.md, Lists): its headings sort it, and a long one is searched, narrowed and shows the columns this device chose. |
| [`body.ts`](#bodyts) | Reading what a request sends without holding more of it than allowed. |
| [`booking-changes.ts`](#booking-changests) | Bookings from their making to their end: new, other times, another quantity, cancelled, opened again, closed. |
| [`booking-emails.ts`](#booking-emailsts) | Emails to the borrower when staff change, cancel or pass on a booking (automatic emails, off until chosen). |
| [`booking-gear.ts`](#booking-gearts) | What New booking lists, in its order: kits, then models by category, with a row per option ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)). |
| [`booking-lists.ts`](#booking-liststs) | The two lists of bookings a day is run from: Bookings, one row each, and Who has what, one row for each thing that is out. |
| [`booking-results.ts`](#booking-resultsts) | What bookings earn, asked of every plugin that is on: each says what it knows comes in and what it knows is spent, and src/lib/job-result.ts adds it up. |
| [`borrowers.ts`](#borrowersts) | Checking a person's name, email, phone and group, from a form or from the API. |
| [`breathe.ts`](#breathets) | Long work lets others go first. |
| [`catalog.ts`](#catalogts) | Adding gear and taking it away: names made once and found again, imports and their undo, and what stops a delete. |
| [`codes.ts`](#codests) | New label codes that nothing else has. |
| [`combine-gear.ts`](#combine-gearts) | Two records of the same gear made one: a model typed two ways, or two kinds of kit that are one kind. |
| [`combined.ts`](#combinedts) | What became of a record that was made part of another (combine-gear.ts, merge-people.ts), so an old link, an old spreadsheet and a program that kept its id find the one that stands for it. |
| [`core-emails.ts`](#core-emailsts) | The core’s automatic emails as an administrator sees them: when each goes, to whom, and its first wording. |
| [`core-fields.ts`](#core-fieldsts) | The fields every install keeps ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins), steps 5 and 6): who makes it, what gear is worth and how it was bought. |
| [`core-figures.ts`](#core-figurests) | The program's own figures, what they can be told apart by, and its own reports ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)), written to the same contract as a plugin's (Figure, Dimension and Report in plugin-api.ts). |
| [`counter-papers.ts`](#counter-papersts) | The papers of the counter itself, each a PDF with the program's letterhead: the day's list, the two forms to fill in by hand while the app is down, the card of codes beside the scanner, and somebody's backup codes. |
| [`cross-site.ts`](#cross-sitets) | Which writes may come from another site. |
| [`custody.ts`](#custodyts) | Custody: bookings, availability, scan out, scan in. |
| [`custom-fields.ts`](#custom-fieldsts) | Custom fields an administrator adds to models, kit models, items and borrowers ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)). |
| [`day-sheet.ts`](#day-sheetts) | A day on paper (/paper): who picks up, what comes back and what is late, each with its gear, so the counter can run from a printout while the app is down. |
| [`db.ts`](#dbts) | The one database module ([opencinecheck.com/docs/developers/database](/docs/developers/database)). |
| [`demo/copies.ts`](#democopiests) | The visitors' copies on a demo server ([opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)). |
| [`demo/door.ts`](#demodoorts) | The door of a demo server ([opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)): it finds whose copy a request is for and lets the program answer it there. |
| [`demo/no-way-out.ts`](#demono-way-outts) | Nothing leaves a demo server. |
| [`demo/sample.ts`](#demosamplets) | What a visitor to a demo server finds: a rental house or a school in the middle of a working day, every date counted from today. |
| [`document-pdf.ts`](#document-pdfts) | The business documents a program sends: invoices, quotes, credit notes, signed records, time cards. |
| [`documents.ts`](#documentsts) | What every business document shares: the letterhead (Settings → Documents). |
| [`earlier.ts`](#earlierts) | "It came back earlier" on the check-in pages: the time and the reason travel in the page's address (?came=…&why=…), so every scan after them is recorded at that time, with or without JavaScript, until it is turned off. |
| [`email-queue.ts`](#email-queuets) | Email that waits to be sent. |
| [`email.ts`](#emailts) | Sending email (Settings → Email). |
| [`figures.ts`](#figurests) | The reports, worked out ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)): every installed plugin's figures, dimensions and reports together with the program's own, what one member of staff may see of them, and one report, figure or list by something over some days. |
| [`file-response.ts`](#file-responsets) | How a plugin's file goes to the browser: text (CSV, JSON, XML, an iCalendar feed), a PDF or a picture. |
| [`find-setting.ts`](#find-settingts) | What "Find a setting" on Settings, and Find anywhere (Ctrl K), look through: the core's pages and what is on them, every automatic email, every installed plugin's settings and pages, and the plugins that could be installed. |
| [`find.ts`](#findts) | "Find" (the box above the areas, Ctrl K): one box for a page, a person, gear, a booking's number, a label, a setting or a guide. |
| [`forms.ts`](#formsts) | Small helpers for reading form posts. |
| [`free-days.ts`](#free-daysts) | "Is it free next week?": how many of a model or kit model are free on each day, and which bookings hold the rest. |
| [`free-now.ts`](#free-nowts) | What is free, now and between two times: what is in service, less what is out, promised or set aside. |
| [`gear-changes.ts`](#gear-changests) | Changes to gear that took several forms before: a new piece in an old one's place, a kit taken apart, pieces moved to another model. |
| [`gear-groups.ts`](#gear-groupsts) | Which group a piece of gear is listed under on lists, invoices and agreements (Settings → Documents, "Group gear by"): its category, where it is kept, or a field the program added itself (Department). |
| [`gear-list.ts`](#gear-listts) | The program's own public list of gear at /gear ([opencinecheck.com/docs/settings/home-page](/docs/settings/home-page)), for one without a shop: names and pictures by kind, never how many there are, where they are or who has them. |
| [`gear-lists.ts`](#gear-liststs) | The lists a counter works from, for one booking: the pull list (what to get ready and where it lives), the checkout list (every piece that went out, for the person who takes it) and the still-out list (what is not back yet), and all of what is booked, which an agreement is signed for. |
| [`gear-narrow.ts`](#gear-narrowts) | What the Items and Models lists show, from what their address asks for (a search, a category, a location, a field of your own, an order). |
| [`gear-records.ts`](#gear-recordsts) | Adding gear and changing what a model or a kit is called: the same rules for the staff pages, the API and a workflow. |
| [`guides.ts`](#guidests) | The guides as the app shows them: src/lib/guides, built into the app, so they are there without the internet. |
| [`hand-over.ts`](#hand-overts) | Gear passed straight to somebody else, without coming back to the counter in between. |
| [`item-codes.ts`](#item-codests) | The other codes of an item or a kit ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins), step 6): what it also scans as besides its own label, such as a maker's barcode, an old label from another system, or the number in an NFC or RFID tag (`kind`). |
| [`item-edit.ts`](#item-editts) | Saving part of an item. |
| [`jobs.ts`](#jobsts) | What runs by itself, and when it last worked. |
| [`kiosk.ts`](#kioskts) | Kiosk lock ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Kiosk pages"). |
| [`kit-contents.ts`](#kit-contentsts) | What a kit should hold (the list on its kind), and how each kit compares: matches, short or extra. |
| [`label-blanks.ts`](#label-blanksts) | Blank labels: printed ahead, stuck on gear as it is unpacked, and scanned when the gear is added. |
| [`label-cards.ts`](#label-cardsts) | What the Labels page offers to print with: a picture for each way, drawn from the labels that were chosen, and what each way would lose. |
| [`label-data.ts`](#label-datats) | Which labels to print, and what each one says. |
| [`label-design.ts`](#label-designts) | Labels drawn from designs, as a PDF. |
| [`label-designs.ts`](#label-designsts) | Label designs with names: made in the designer (Labels → Design labels), kept for one size of label and one kind of gear, and checked again with `cleanTemplate` on every read. |
| [`label-faces.ts`](#label-facests) | The label fonts' files: read once, put into a PDF, and asked how wide a letter is and whether they have it. |
| [`label-form.ts`](#label-formts) | A design as the designer's form sends it: what is drawn, and the look's boxes. |
| [`label-formats.ts`](#label-formatsts) | The label formats offered wherever labels are printed: the two built-ins, then the stocks installed plugins offer (`labelFormats`, checked by `checkStock`). |
| [`label-grids.ts`](#label-gridsts) | The label stocks as grids: how big a label is, and how thin a bar a printer can put on it. |
| [`label-pieces.ts`](#label-piecests) | The other things a label can say, besides the five every label has: what the program knows of the gear, your own fields, and what installed plugins offer (`labelPieces`). |
| [`label-print.ts`](#label-printts) | Which design each label gets, what doesn't fit on it, and the file to print. |
| [`label-queue.ts`](#label-queuets) | The print list: which labels still have to be printed. |
| [`label-samples.ts`](#label-samplests) | What a design is tried with in the designer: the labels that were chosen to print, made-up ones, and the hardest ones in the catalog (the longest name, the fullest kit), so words that won't fit show before anything is printed. |
| [`labels.ts`](#labelsts) | Printable QR labels. |
| [`leaving.ts`](#leavingts) | When somebody leaves the staff: what still names them, asked of every installed plugin with the same question, and taking them off the staff with each chosen part given to somebody else or stopped. |
| [`left-bar.ts`](#left-barts) | What the left bar holds for one person: the core's pages and every installed plugin's, each only when they may open it. |
| [`list-file.ts`](#list-filets) | A list as it is on screen, as a CSV file: the same columns, filters and order, and every row of it. |
| [`locations.ts`](#locationsts) | Locations ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)): one flat list of where gear lives. |
| [`merge-people.ts`](#merge-peoplets) | Two records of one person made one (an old email, a name typed twice). |
| [`missing.ts`](#missingts) | A file somebody at the counter opened and that isn't there (an invoice's PDF, a list): the program's own page that says so, with its menu and a way back. |
| [`more.ts`](#morets) | How many rows at a time this person chose (a cookie on their device, set by /rows), for every long list. |
| [`old-records.ts`](#old-recordsts) | What is kept, and for how long: old emails, old activity, and people who have had nothing here for a long time. |
| [`operate.ts`](#operatets) | Asking the program to do something by the name of an operation ([opencinecheck.com/docs/developers/api](/docs/developers/api)), as a member of staff: what the API answers from outside, for a plugin inside. |
| [`out-sql.ts`](#out-sqlts) | How much of a booking’s line is out or back, as parts of a query. |
| [`passkeys.ts`](#passkeysts) | Passkeys (WebAuthn): what a browser sends back when a person makes one or signs in with it, checked with node's own crypto. |
| [`password-links.ts`](#password-linksts) | A link that lets somebody on the staff choose their own password, once: for a new person, or one who is locked out. |
| [`picture-actions.ts`](#picture-actionsts) | The Pictures section's form actions, shared by a model's and a kit model's page: add, look on the web, keep one found, make main, remove. |
| [`picture-links.ts`](#picture-linksts) | Pictures by their address ([opencinecheck.com/docs/plugins/picture-search](/docs/plugins/picture-search)): a spreadsheet's Picture link column and the API put addresses in a queue, and the pictures are fetched in the background, a few at a time, so a file of a thousand links is brought in at once. |
| [`pictures.ts`](#picturests) | Pictures of gear: up to 8 for each model and kit model, the first the main one, shown as a thumbnail wherever gear is listed or picked (the gear list, a model's page, booking lines, the shop and its kiosk). |
| [`place.ts`](#placets) | Whose program a piece of work is for. |
| [`plugin-api-parts.ts`](#plugin-api-partsts) | The API addresses plugins add, and running one. |
| [`plugin-core.ts`](#plugin-corets) | What plugins may do to the core (CoreApi in plugin-api.ts), always through the core's own functions and checks. |
| [`plugin-gear.ts`](#plugin-gearts) | What plugins say about gear: sets, prices, worth, limits, more stock, labels, pictures. |
| [`plugin-page.ts`](#plugin-pagets) | A plugin's page and what its loader is handed, shared by the page itself (/p/&lt;id>/&lt;sub>) and by the blocks it fetches afterwards (/p/&lt;id>/later/&lt;block>/&lt;sub>): the same permission is checked for both. |
| [`plugin-sets.ts`](#plugin-setsts) | Installing a starter set (src/lib/plugin-sets.ts), from Settings → Plugins or the first-run question ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins), step 7): each of its plugins not yet on is installed in order, one that fails is skipped and named, and the set's own choices are made for the plugins this press installed, where nobody chose yet. |
| [`plugin-settings.ts`](#plugin-settingsts) | A plugin’s settings: read from a form or the API, checked, saved. |
| [`plugin-state.ts`](#plugin-statets) | Which plugins there are, which are on, their settings as saved, and their migrations. |
| [`plugin-uploads.ts`](#plugin-uploadsts) | Plugins an administrator uploads ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Write your own"). |
| [`plugin-view.ts`](#plugin-viewts) | A plugin as Settings shows it: its description and what it adds in the site's own words (Student, Checkout; Customer, Rental), its settings with their values (a secret only says whether it is set), and its Open link only for someone its main page lets in, the same check the page itself makes. |
| [`plugins.ts`](#pluginsts) | The plugin host ([src/lib/plugin-api.md](/docs/developers/plugin-contract)). |
| [`problem.ts`](#problemts) | Gear that came back damaged or never came back, said at the counter in one step (/checkin/problem): the piece comes off the booking if it is still on it, leaves service so nobody is handed it, and its notes say what happened. |
| [`public-context.ts`](#public-contextts) | What a public page, public file or sitemap of a plugin gets (PublicContext): no one is signed in. |
| [`public-fetch.ts`](#public-fetchts) | Fetching a picture from an address somebody else chose (a search result): only from the public internet, whatever the address says or leads to. |
| [`public-page.ts`](#public-pagets) | A plugin's public page ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Public pages"), at /pub/&lt;id>/&lt;key>/&lt;rest> or at a short address the plugin names (/gear, /account). |
| [`qr.ts`](#qrts) | A QR code for a page: one SVG path, drawn on the server so the browser loads nothing for it. |
| [`rate.ts`](#ratets) | A small in-memory rate limit for the pages anyone can reach (public plugin pages, incoming posts): at most `max` hits per key in `windowMs`. |
| [`read-post.ts`](#read-postts) | Reading a plugin form's post. |
| [`ready-email.ts`](#ready-emailts) | The email that says a booking's gear is ready to pick up (automatic, off until chosen: src/lib/server/booking-emails.ts has its words). |
| [`record-fields.ts`](#record-fieldsts) | Fields plugins add to models, kit models, items and borrowers: which apply now, their values, and saving one record (its page) or many (a list's bulk bar). |
| [`record-lists.ts`](#record-liststs) | The lists of what a program keeps: models, items, kits, kinds of kit, and people. |
| [`record-part.ts`](#record-partts) | A plugin's part of a record's page (the `recordParts` hook): its forms are pressed there and answered there, by the same action, and the same rights, as on the plugin's own page. |
| [`roles.ts`](#rolests) | Roles ([opencinecheck.com/docs/settings/roles](/docs/settings/roles)): the permissions known now, each account's grant, and the writes an administrator makes. |
| [`rules.ts`](#rulests) | Checkout rules and borrower groups, read from and written to the database ([opencinecheck.com/docs/settings/rules](/docs/settings/rules)). |
| [`sample-pictures.ts`](#sample-picturests) | The drawn pictures sample gear comes with, and giving them to models named like them. |
| [`sample.ts`](#samplets) | The sample a new rental house can start with (Setup → Rental house → "Start with sample gear, one company and one open invoice"). |
| [`scan-commands.ts`](#scan-commandsts) | What the scan boxes do with a code from the command card (src/lib/scan-commands.ts), and with somebody's ID card. |
| [`scan-in.ts`](#scan-ints) | Gear coming back: a scan at check-in, counted stock by number, a piece marked back by hand, and the check of the whole record. |
| [`scan-out.ts`](#scan-outts) | Gear going out: a scan at check-out, counted stock by number, what was got ready ahead, and a piece set aside or put back. |
| [`scan.ts`](#scants) | The Scan page (At the counter → Scan): one box for whatever is put in front of it. |
| [`schema.ts`](#schemats) | Kysely's view of the tables in migrations/sqlite. |
| [`second-step.ts`](#second-stepts) | The second step at sign-in: who needs one, what each person has, and whether what they gave is right. |
| [`secrets.ts`](#secretsts) | Secrets an administrator types into Settings (an SMTP password, an API key) are kept encrypted: AES-256-GCM with a key made from the server's key (server-key.ts: SECRET_KEY, or the server's own). |
| [`server-key.ts`](#server-keyts) | The key that encrypts passwords in Settings and scrambles student IDs. |
| [`service-status.ts`](#service-statusts) | Taking gear out of service for a plugin (core.setServiceStatus, core.moveCounted): the same checks as the item, kit and model pages, plus the bookings a change leaves short, named, so a caller that must take damaged gear out anyway (Incidents and repairs) never overbooks silently. |
| [`settings.ts`](#settingsts) | The program's settings: its name, words, time zone, colors and logo, read together and saved one by one. |
| [`setup-changes.ts`](#setup-changests) | Changing how the program is set up from a list: install a plugin, change one of its settings, one of the program's words, its name, its time zone or how it lists gear. |
| [`setup-proposals.ts`](#setup-proposalsts) | Suggestions for how the program is set up, kept until someone who may change Settings decides ([opencinecheck.com/docs/settings/setup-guide](/docs/settings/setup-guide)). |
| [`sha256.ts`](#sha256ts) | A secret that is only compared is kept as its fingerprint: whoever reads the database can't use it. |
| [`sheet-file.ts`](#sheet-filets) | One of the spreadsheets as a file, for the Spreadsheets page, the API and an email a workflow sends. |
| [`sheet-matches.ts`](#sheet-matchests) | The import's matching step ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)): a file's headings the sheet doesn't know, and status words it doesn't use, matched once by an administrator. |
| [`sheet-rows.ts`](#sheet-rowsts) | A spreadsheet’s rows as they are written out, and what a row says about its model and your own fields. |
| [`sheet-undo.ts`](#sheet-undots) | The spreadsheets brought in lately, and taking one back. |
| [`sheet-walk-gear.ts`](#sheet-walk-gearts) | The walks for models, kits and counted stock, and what every walk shares. |
| [`sheet-walk-items.ts`](#sheet-walk-itemsts) | The walk for items, one row a piece. |
| [`sheet-walk-people.ts`](#sheet-walk-peoplets) | The walks for borrowers and bookings. |
| [`sheet-walk.ts`](#sheet-walkts) | Walks a spreadsheet that is brought in, row by row, one walk per kind of sheet. |
| [`sheets.ts`](#sheetsts) | Spreadsheets for every table, the database half ([opencinecheck.com/docs/reference/spreadsheet-columns](/docs/reference/spreadsheet-columns)). |
| [`shortages.ts`](#shortagests) | Reserved bookings that can't be filled any more: a lamp went to maintenance, something is late coming back, a piece is lost. |
| [`site.ts`](#sitets) | The program's public front ([opencinecheck.com/docs/settings/home-page](/docs/settings/home-page)): what the home page says (settings), the short addresses of plugins' public pages, the menu on top of them, and what plugins add to the home page. |
| [`slow-pages.ts`](#slow-pagests) | Pages that took long, for whoever runs the server: a line in the log, and a count on System status. |
| [`source.ts`](#sourcets) | Where this copy's source code is (the AGPL asks anyone who runs a changed copy on a network to offer it), and how its data is backed up, which depends on the database. |
| [`sso.ts`](#ssots) | Staff sign-in through a sign-in plugin (Google Workspace, Microsoft Entra). |
| [`status.ts`](#statusts) | Settings → System status: what an administrator would ask before the counter opens. |
| [`stock.ts`](#stockts) | Counted stock and options, the catalog side ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)): a model's options, what is counted on hand and in repair, and changing how a model is tracked. |
| [`student-ids.ts`](#student-idsts) | Student IDs, kept so nobody can read them back. |
| [`trouble-email.ts`](#trouble-emailts) | The email that says a part of the program stopped working (automatic, off until chosen: auto-emails.ts has its words). |
| [`try-scans.ts`](#try-scansts) | What would happen if these were scanned, one after another, without anything happening: each code goes through the very functions a scan does (custody.ts), inside one transaction that is then rolled back. |
| [`turnaround.ts`](#turnaroundts) | Gear that comes back and goes out again on the same day: when the shelf has too few for today's pickups, the pieces due back today are the ones to keep at the counter. |
| [`web-pictures.ts`](#web-picturests) | Finding a picture of gear on the web ([opencinecheck.com/docs/plugins/picture-search](/docs/plugins/picture-search)). |
| [`what-else.ts`](#what-elsets) | "It isn't free then": what would work instead. |
| [`who-has.ts`](#who-hasts) | Who has what, and whether a piece may be taken out of service, lost or removed while somebody has it or counts on it. |
| [`widgets.ts`](#widgetsts) | Home's widgets ([opencinecheck.com/docs/counter/home](/docs/counter/home)): the core's own, written to the same contract as a plugin's (HomeWidget in plugin-api.ts), what each person may add, what each one shows, and each person's layout in the database. |
| [`xlsx.ts`](#xlsxts) | An Excel workbook of one sheet, written here so no package is needed: a few XML parts in a ZIP. |

## `activity.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/activity.ts). The Activity page's rows: the audit log said in words, a page at a time, for the kind, person or booking asked for.

**`PAGE = 50`**<br>
How many lines of the activity list are shown at a time.

**`interface ActivityAsk`**<br>
What the activity list is narrowed to.

```ts
interface ActivityAsk {
	kind?: string; staff?: number | null; booking?: number | null; record?: {
	  entity: string;
	  id: number;
	}; before?: number | null;
	people?: boolean;
	/** What whoever asks may see. An event a plugin keeps to a permission is left out without it. */
	may?: (permission: string) => boolean
}
```

**`closedActions(may?: (permission: string) => boolean, s?: Store): Promise<string[]>`**<br>
The audit actions this person isn't shown: those of a plugin's event with a permission they don't have.

**`activity(ask: ActivityAsk, s?: Store): Promise<{ kind, rows, more }>`**<br>
One page of the log, newest first. `more` is where the next page starts.

- `ask`: Which kind of thing, whose doing or which booking, where the page starts (`before`), and whether borrowers may be named.
- Returns The rows in words.

## `app-codes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/app-codes.ts). The six numbers an authenticator app shows (TOTP, RFC 6238, with what every such app understands: SHA-1, six digits, a new code each 30 seconds). Pure: what is kept and who may try is second-step.ts.

**`newAppKey(): string`**<br>
A new key for an app, in the letters an app asks for: 160 bits.

**`appCode(key: string, step: number): string`**<br>
The code of one 30 second step.

**`stepAt(now: Date): number`**<br>
Which 30 second step a moment is in.

**`stepOfCode(key: string, typed: string, now: Date, after?: number): number | null`**<br>
Which step a typed code belongs to: this one, the one before or the one after, since clocks differ a little.

- `after`: The step of the last code that was used. A code works once, and none from before it does.
- Returns The step, or null when the code is wrong or used.

**`appAddress(key: string, program: string, email: string): string`**<br>
What the QR says to an app: whose key it is and for which program.

## `app-icon.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/app-icon.ts). The picture for a phone's home screen: the program's own logo when it is square and big enough, else a plain mark.

**`appIcon(s?: Store): Promise<{ type: string; bytes: Buffer; size: number; own: boolean }>`**<br>
The icon's bytes, what kind of picture it is and how many pixels wide.

## `app-sign-in.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/app-sign-in.ts). Signing in from a phone or another app ([opencinecheck.com/docs/developers/api](/docs/developers/api), "A person signs in"). Someone signed in on the web asks for a code; the app sends it once and gets a token of its own. The token is a session in the same table as the browser's, so everything that ends a person's sessions (removing them, a new password, "sign out my other devices") ends it too. A browser's session never opens the API and an app's token is never a cookie: each is looked up as what it is.

**`CODE_MINUTES = 10`**<br>
How long a code may be typed, and how long an app stays signed in without being used.

**`APP_DAYS = 90`**<br>
How many days a phone app stays signed in.

**`APP_TOKEN = /^cca_[A-Za-z0-9_-]{43}$/`**<br>
What an app's token looks like. Anything else is turned away before the database is asked.

**`makeAppCode(staffId: number, now?: Date, s?: Store): Promise<{ code: string; minutes: number }>`**<br>
A new code for this person. The one they asked for before stops working.

**`connectApp(code: string, device: string, now?: Date, s?: Store): Promise<{ token: string; expires: Date; staffId: number } | null>`**<br>
Exchange a code for a token, once. Null for a code that is wrong, used or too old, without saying which.

- `code`: As typed, dashes or not.
- `device`: What the app calls itself, for the list a person turns apps off in.
- Returns The token, which is kept only as a hash and can't be shown again.

**`staffForApp(token: string, now?: Date, s?: Store): Promise<ApiPerson | null>`**<br>
Who an app's token signs in, with what they may do now (a role changed a minute ago counts at once), or null. Being used puts its end off again.

- `token`: What came in the `Authorization` header.
- Returns The person and their permissions; null for a token that is wrong, too old or signed out.

**`staffPerson(id: number, s?: Store): Promise<ApiPerson | null>`**<br>
Somebody on the staff with what they may do now, for work done as them; null when they are no longer on it.

**`interface ConnectedApp`**<br>
An app that is signed in, for the list its person can sign it out from. The token itself is never in it.

```ts
interface ConnectedApp {
  ref: string;
  staffId: number;
  person: string;
  device: string;
  connected_at: string;
  seen_at: string;
}
```

**`connectedApps(staffId: number | null, now?: Date, s?: Store): Promise<ConnectedApp[]>`**<br>
The apps signed in now: one person's, or everyone's (null). The last used first.

**`endApp(ref: string, owner: number | null, by: number | null, s?: Store): Promise<boolean>`**<br>
Sign one app out: one of this person's own, or anyone's (`owner` null).

**`endAllApps(s?: Store): Promise<void>`**<br>
Sign every app out and forget codes not used yet: the API is being uninstalled.

## `auth.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/auth.ts). Passwords, staff sessions and the limit on wrong tries.

Also passes on `networkKey` from `./rate.ts`.

**`PASSWORD_MAX = 1000`**<br>
The longest password read, so nobody can make the server hash a whole upload.

**`passwordProblem(pw: string): 'Use at least 10 characters.' | 'Keep it under 1000 characters.' | null`**<br>
What is wrong with a new password, in words, or null.

**`hashPassword(pw: string): Promise<string>`**<br>
Turns a password into what is stored: scrypt, with a salt of its own. The cost is stored with it, so it can be raised later without locking anybody out.

**`oldHash(stored: string): boolean`**<br>
Was this hash made at less than today's cost?

**`verifyPassword(pw: string, stored: string | null): Promise<boolean>`**<br>
Is this the password? No account (`null`), an account with no usable hash, and an older, cheaper hash all take the time a current one does, so how long the answer takes never says who has an account.

**`SESSION_COOKIE = 'cc_session'`**<br>
The cookie that holds a sign-in.

**`createSession(staffId: number, s?: Store, device?: string, passed?: boolean): Promise<{ token: string; expires: Date; waits: Waits | null }>`**<br>
Signs somebody in. Only a hash of the token is stored, so a copy of the database opens no session.

- `device`: What it was made on, as `deviceName` says it; their own list of devices shows it.
- `passed`: Their second step was given already: with a passkey, or a moment ago.
- Returns The token for the cookie, when it ends, and what it still waits for: such a session opens nothing but the page that asks for the second step, and ends after a quarter of an hour.

**`afterSignIn(waits: Waits | null, next: string): string`**<br>
Where a sign-in goes next: on, or to the page that asks for the second step.

**`whoWaits(token: string | undefined, s?: Store): Promise<{ id: number; name: string; email: string; waits: Waits } | null>`**<br>
Whose session waits for a second step, and for what. Null for one that is signed in, or ended.

**`keptStep(token: string, s?: Store): Promise<void>`**<br>
The second step is set up and its backup codes are on the screen: this session goes on when they say they kept them.

**`signedInAt(token: string | undefined, s?: Store): Promise<Date | null>`**<br>
When this session was started, for what asks to have signed in just now.

**`askAgain(token: string, waits: Waits, s?: Store): Promise<void>`**<br>
Puts a session that was signed in back to waiting: a kiosk is unlocked by somebody who still owes a second step.

**`letIn(token: string, from: Waits, s?: Store): Promise<{ id: number; token: string; expires: Date } | null>`**<br>
The second step was right: a new session takes the place of the one that waited, with a token of its own.

- `from`: What it has to have been waiting for.
- Returns Null when it ended in the meantime.

**`staffForSession(token: string | undefined, s?: Store): Promise<null | { id, name, email, role, kiosk, role_id, role_name, role_perms }>`**<br>
Who a cookie's token belongs to, with their role and the page their screen is locked to.

- `token`: What the cookie holds.
- Returns Null when it ended, was signed out, still waits for a second step, belongs to an app, or its person was removed.

**`interface SignedInOn`**<br>
A browser somebody is signed in on. `ref` names it on a page and opens nothing; `here` is the one that asks.

```ts
interface SignedInOn {
  ref: string;
  device: string;
  since: string;
  seen_at: string;
  kiosk: boolean;
  here: boolean;
}
```

**`browsersOf(staffId: number, token?: string, s?: Store): Promise<SignedInOn[]>`**<br>
The browsers this person is signed in on now, this one first, then the last used.

- `token`: The cookie of the browser that asks, which marks its row.
- Returns At most 100, without the apps connected to the account.

**`endBrowser(staffId: number, ref: string, s?: Store): Promise<boolean>`**<br>
Signs this person out of one of their browsers. False when it is signed out already, or isn't theirs.

**`setSessionKiosk(token: string | undefined, target: string | null, s?: Store): Promise<void>`**<br>
Lock this session to a kiosk page, or unlock it (null). Kept on the server, so no cookie can undo it.

**`endSession(token: string | undefined, s?: Store): Promise<void>`**<br>
Signs a session out.

**`hasAdmin(s?: Store): Promise<boolean>`**<br>
Is there an administrator? Until there is one, every page leads to setup.

**`tooManyTries(key: string): boolean`**<br>
Has this browser typed too many wrong passwords in the last while?

- `key`: This browser's own mark (the cookie `cc_try`) and the email, as the sign-in page puts them together.

**`noteFailure(key: string): void`**<br>
Counts a wrong password against this browser.

**`forgiveTry(key: string): void`**<br>
A try is counted when it starts and taken back when the password was right: counted at the end, a hundred sent at once would all be answered before the first one counted.

**`line(key: string, step: number, now: number): number | null`**<br>
A line for one key: each answer `step` ms after the one before it; null when the line is over 10 s.

**`networkWaitMs(net: string, now?: number): number | null`**<br>
How long this network's next try waits: 0 until it has had thirty wrong passwords, then 3 s after the one before.

**`slowdownMs(email: string, now?: number): number | null`**<br>
When this email's next sign-in may be answered: each wrong password so far (past three) adds 300 ms, at most 3 s, after the one before it, so parallel tries queue. Null when the queue is over 10 s: refuse instead of waiting.

**`KNOWN_COOKIE = 'cc_known'`**<br>
The cookie that says a browser has signed in here before. A known browser still gets in while somebody else is guessing at the account.

**`knownMark(email: string): string`**<br>
The mark in that cookie for one email. It is signed with the server's key, so it can't be made up, and it names nobody.

**`knownBrowser(cookie: string | undefined, email: string): boolean`**<br>
Is this browser known for this email? The cookie holds up to five marks, joined by dots.

**`withKnown(cookie: string | undefined, email: string): string`**<br>
The cookie after a good sign-in: this email's mark first, at most five kept.

**`clearTries(email: string): void`**<br>
Forgets the wrong tries for an email, after the right password or a new one.

**`endOtherSessions(staffId: number, keepToken?: string, s?: Store): Promise<number>`**<br>
Sign someone out everywhere else: every session of theirs but this one (none kept when it is someone else's). A screen locked as a kiosk under their name is one of them. Answers how many ended.

**`setPassword(staffId: number, pw: string, keepToken?: string, s?: Store): Promise<void>`**<br>
Change a password and end that person's other sessions.

## `auto-emails.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/auto-emails.ts). Automatic emails (Settings → Email → Automatic emails): every email the program sends by itself, in one list, each with its own switch and its own words. The core has a few; each installed plugin names its own (`autoEmails`).  Nothing here is an email first. Something happens or falls due, and that is raised as an event (a line in the audit log, which Webhooks passes on) whether or not an email follows. Then the email is one thing that may hear it: it is written only when its switch is on, and a plugin may take it over (`hooks.autoEmail`) and do something else instead. So a program can turn all of them off and let another tool, such as a workflow builder, answer the events.

**`eventAction(id: string): string`**<br>
The audit action that says an automatic email's moment came.

**`autoEmails(s?: Store): Promise<AutoEmailRow[]>`**<br>
Every automatic email there is now: the core's, then each installed plugin's.

**`interface AutoEmailChange`**<br>
What to change on one: its switch, its words, or back to ours (`reset`).

```ts
interface AutoEmailChange { on?: boolean; subject?: string; body?: string; reset?: boolean }
```

**`changeAutoEmail(id: string, c: AutoEmailChange, staffId: number | null, s?: Store): Promise<{ ok: true } | { ok: false; errors: { subject?: string; body?: string } } | null>`**<br>
Turns one on or off, or changes its words.

- `id`: Which, like `reminders.overdue`.
- `c`: What to change. Words go together: a subject and a body.
- Returns Refused with an error for each box, or null when there is no such email.

**`autoEmail(id: string, e: AutoEmailInput, staffId: number | null, s?: Store): Promise<AutoEmailAnswer>`**<br>
An automatic email's moment came. Raises its event, then sends the email when it is on and nobody took it over. Called again for the same thing (`once`), it says the event only the first time, and sends the email when it hasn't yet: one switched on a little late still goes.

- `id`: Which, like `reminders.overdue`.
- `e`: Who to, what its placeholders say, and what it is about. `values` and `attachments` may be functions, asked only when they are needed.
- Returns What became of it.

**`autoEmailReady(id: string, s?: Store): Promise<boolean>`**<br>
Would this one be sent now: it is on, and email is set up. For a page that says "we've emailed you".

## `backups.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/backups.ts). A copy of the whole database every night, kept in a folder on the server ([opencinecheck.com/docs/hosting/overview](/docs/hosting/overview), "Backups"). Each copy is opened and checked before it counts, and the oldest go once there are enough. Only on SQLite: Postgres is copied outside the program with pg_dump. The server's key is never in a copy.

**`KEEP = { min: 2, max: 90, usual: 14 }`**<br>
The fewest and the most copies that can be kept, and how many when nobody chose.

**`USUAL_HOUR = 3`**<br>
The hour of the night when nobody chose one.

**`interface Copy`**<br>
One copy in the folder.

```ts
interface Copy { name: string; at: string; bytes: number }
```

**`interface BackupPlan`**<br>
How the nightly copy is set, and where it goes.

```ts
interface BackupPlan {
	on: boolean; hour: number; keep: number;
	/** The folder on the server. */
	dir: string;
	/** Whether the server's owner named the folder (BACKUP_DIR). */
	named: boolean;
}
```

**`backupPlan(s?: Store, env?: NodeJS.ProcessEnv): Promise<BackupPlan | null>`**<br>
How the nightly copy is set. It is on when the server's owner named a folder for it (`BACKUP_DIR`) and nobody turned it off, or when an administrator turned it on.

- Returns null when the database isn't one file: then it is copied outside the program.

**`onAnotherDisk(dir: string, env?: NodeJS.ProcessEnv): boolean`**<br>
Whether the copies are on another disk than the database: one on the same disk is lost with it.

- Returns false when it can't be told, such as before the folder is there.

**`copiesIn(dir: string): Copy[]`**<br>
The copies in a folder, newest first. None when the folder isn't there.

**`copyPath(name: string, s?: Store): Promise<string | null>`**<br>
The full path of one copy.

- `name`: As the list gives it. Anything else, such as a path, is nothing.

**`makeCopy(staffId: number | null, now?: Date, s?: Store): Promise<Copy | null>`**<br>
Makes a copy now, opens and checks it, and removes the oldest ones past the number to keep. Nothing is removed when the new one didn't work.

- `staffId`: Who asked, or null for the nightly one.
- Returns The copy. Null when one is being made already.
- Throws When there is no room, the folder can't be written, or the copy is damaged. Nothing half made is left.

**`due(last: string | null, hour: number, now: Date, zone: string): boolean`**<br>
Pure: whether a copy is due: the last time the clock said that hour, there was none since. A server that was off then makes it when it is back.

**`nightly(now?: Date, s?: Store): Promise<boolean>`**<br>
The nightly copy, when it is due. Looked at every minute; one that failed is tried again an hour later, and System status and Home say so until one works.

- Returns Whether a copy was made.

**`savePlan(p: { on: boolean; hour: number; keep: number }, staffId: number | null, s?: Store): Promise<string | null>`**<br>
Saves how the nightly copy is made.

- `keep`: How many copies stay. Fewer than now takes the oldest away with the next copy, not at once.
- Returns What is wrong, or null when it is saved.

## `blocks-clean.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/blocks-clean.ts). A plugin's page as data, checked before it is drawn. Built-in plugins are typed, but an uploaded one is plain JavaScript: a table with no rows or a null field would otherwise be an Error 500. Each block is cleaned to the shape Blocks.svelte draws (lists default to [], nulls dropped, text made text). A block that still can't be drawn is replaced, for administrators, by a notice naming it and what is wrong; staff don't see it.

**`plain(x: unknown): unknown`**<br>
Plain data only: functions, symbols and undefined dropped, a Date as its ISO text, a bigint as text. SvelteKit can't send anything else to the browser, and an uploaded plugin is plain JavaScript. A value that can't be made plain (a loop) comes back as undefined.

**`cleanAnswer(out: unknown): Record<string, unknown>`**<br>
What an action answered, made safe to send: plain data, `message` as text, `errors` and `values` as text maps.

**`cleanBlocks(raw: unknown[], admin: boolean): Block[]`**<br>
Every block cleaned; a wrong one becomes a named notice for administrators and is left out for staff.

- `raw`: What the plugin's page gave.
- `admin`: Is an administrator looking?
- Returns Blocks the page can draw.

**`cleanPage(out: unknown, fallbackTitle: string, admin: boolean): BlocksPage | null`**<br>
A page's answer as a blocks page, or null when it isn't one (a bundled plugin's own Svelte page data).

## `blocks-cut.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/blocks-cut.ts). A plugin's long tables and picture lists are sent in chunks (src/lib/more.ts), whatever the plugin returned: the page draws the first rows and "Show 25 more". Never cut: a document (an invoice's sheet), a table with sums under it (they would be the sums of rows nobody sees), and cards (a lab's rules someone agrees to).

**`type Cut`**<br>
What a long block gets when it is cut: how much is shown and how much more there is.

```ts
type Cut = { more?: More };
```

**`slugger(): (name: string) => string`**<br>
Names for a page's lists, from their titles, no two alike: what their rows, order and search are called in the address.

**`cutBlocks(page: BlocksPage, url: URL, step?: number): BlocksPage`**<br>
Cuts a plugin page's long tables and picture lists to the first rows, so no plugin has to think of it.

- `page`: The page as the plugin made it, cleaned.
- `url`: The page's address: it says how many rows of which list were asked for.
- `step`: How many rows a list starts with.
- Returns The same page. A list that was cut says how many there are and where the next rows are.

## `blocks-list.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/blocks-list.ts). Every table a plugin sends is a list like the program's own (DESIGN.md, Lists): its headings sort it, and a long one is searched, narrowed and shows the columns this device chose. It is done here, to the rows the plugin returned and before they are cut to the first few, so no plugin has to think of it and it works without JavaScript.

**`interface Listed`**<br>
What a table is as a list: what it can be sorted by, narrowed to and made to show, and what is chosen.

```ts
interface Listed {
	/** The names in the address of this table's order and of its search. */
	sortBy: string; find: string;
	sort: string; q: string;
	/** Its columns, by the place of each in `columns`, and every one there is. */
	on: ListColumn[]; all: ListColumn[];
	narrow: NarrowChoice[];
	/** The name its columns are kept under on this device. */
	name: string;
	/** Long enough for a search, filters and columns; a short one only sorts. */
	tools: boolean;
	/** The page has a search of its own. */
	searched?: boolean;
	/** How many rows there were before it was narrowed. */
	of: number;
}
```

**`type WithList`**<br>
Drawn with a table that is a list.

```ts
type WithList = { list?: Listed };
```

**`interface ListOptions`**<br>
What a page's tables are worked out from.

```ts
interface ListOptions {
	/** The page's address: it says what is sorted by what, looked for and narrowed to. */
	url: URL;
	/** The page's name, for the columns this device keeps: `crm`, `crew-people`. */
	page: string;
	/** What this device chose to see of a list, by the list's name. */
	chosen: (list: string) => Record<string, boolean>;
	/** What people are called here ("Student"): a column named so sorts by last name too. */
	people?: string[];
	now?: Date;
}
```

**`listBlocks(page: BlocksPage, o: ListOptions): BlocksPage`**<br>
A plugin page with each of its tables made a list. Left as they are: a document, a table with sums under it or in groups, one whose rows stand in an order that means something (`ordered`), and one with a single row.

- `page`: The page as the plugin made it, cleaned, before `cutBlocks`.
- `o`: Its address and name, and what this device chose.
- Returns The same page. A fold with something chosen in it is open.

## `body.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/body.ts). Reading what a request sends without holding more of it than allowed.

**`class Gather`**<br>
Bytes from outside, gathered up to `max`: each piece is copied into one buffer and let go, since a piece kept takes many times its size in memory. `add` says false when it is too much, and then nothing more is kept.

**`readCapped(req: Request, max: number): Promise<string | null>`**<br>
The body as text, read only up to `max` bytes: a body sent with no length (or a wrong one) is stopped there, not read whole first. Null when it is longer, or comes in too many pieces.

## `booking-changes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/booking-changes.ts). Bookings from their making to their end: new, other times, another quantity, cancelled, opened again, closed. Every change runs in one transaction ([opencinecheck.com/docs/developers/database](/docs/developers/database)). One of the parts of custody.ts.

**`interface AllowOnce`**<br>
Allowed once (Settings → Rules): the reason, and the refusals the person was shown. Only those are allowed: a refusal they never saw (the gear or times changed, or nothing was shown yet) is shown first.

```ts
interface AllowOnce { reason: string; seen?: readonly string[] }
```

**`refusalKey(r: { source: string; message: string }): string`**<br>
A refusal as the "seen" list names it.

**`WENT: RawBuilder<unknown>`**<br>
Something has gone out on a booking (`b`), back since or not.

**`type BookResult`**<br>
The new booking's id, or each thing that stands in its way.

```ts
type BookResult =
  | { ok: true; id: number }
  | { ok: false; problems: Array<{ target: Target; message: string }> };
```

**`MAX_BOOKING_DAYS = 366`**<br>
The longest a checkout may run.

**`bookingTimesProblem(pickupAt: Date, returnAt: Date, now?: Date): string | null`**<br>
A checkout whose return time has passed, or that runs past MAX_BOOKING_DAYS, is refused.

**`NOTE_MAX = 500`**<br>
The longest note a booking keeps.

**`setNote(bookingId: number, note: string, staffId: number | null, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Changes a booking's note, on a closed one too: what staff want the next person at the counter to know.

- `note`: The whole new note. Empty takes it off.
- Returns What to say, or why it wasn't saved.

**`createBooking(asked: { borrowerId: number; pickupAt: Date; returnAt: Date; lines: LineInput[]; /** Gear sets booked whole, their gear beside the lines (openSets). */ sets?: Array<{ id: number; qty: number }>; note?: string; staffId: number | null; /** Built by scanning: may start with no lines. */ byScan?: boolean; /** Made though rules refused it: by staff who hold "Allow a refused checkout once" (the route checks), with a reason. */ allowOnce?: AllowOnce; }, s?: Store): Promise<BookResult>`**<br>
Makes a booking. What is free is counted inside the same transaction that writes, so two people can't book the last one.

- `asked`: Who, when, what and how many, and who lets it through although a rule refuses.
- Returns Every problem, not just the first, so somebody can put them right in one go.
- Throws Refusal, with words for the page, when the times make no sense, nothing was chosen, something was removed, or a rule says no.

**`refusalsFor(input: { borrowerId: number; pickupAt: Date; returnAt: Date; lines: LineInput[]; staffId: number | null; byScan?: boolean; reopens?: number }, s?: Store): Promise<RuleRefusal[]>`**<br>
Every refusal a new booking would get, core's rules and each plugin's, without making it (read only).

- `input`: The booking as it would be asked for. `reopens` is one that is brought back, which doesn't count against itself.
- Returns Empty when nothing says no.

**`gapBroken(lines: readonly LineInput[], pickupAt: Date, returnAt: Date, opts: { excludeBookingId?: number; excludeLineId?: number; borrowerId?: number; now?: Date }, s?: Store): Promise<Broken[]>`**<br>
Gear that is on the shelf for these times, but not with the time that Settings → Rules keeps free after each return. A rule like the others: refused in words, and somebody with the permission can allow it once.

- `lines`: The gear and how many of each.
- `pickupAt`: When it would go out.
- `returnAt`: When it would come back.
- `opts`: The booking being changed, left out of the count.
- Returns One refusal for each thing that is too close; none when it keeps the time.

**`linesForRules(bookingId: number, s?: Store): Promise<RuleLine[]>`**<br>
A booking's lines as rules count them (what each line still holds).

**`EMPTY_DROP_MIN = 120`**<br>
A checkout started by scanning holds nothing until its first label goes in. Left empty for this long, it is cancelled (nothing was promised and nothing went out, so decideCancel allows it).

**`dropEmptyCheckouts(now?: Date, s?: Store): Promise<number>`**<br>
Takes away bookings that were started for scanning and never got anything. The minute job does this.

- Returns How many went.

**`emptyCheckoutOf(borrowerId: number, now?: Date, s?: Store): Promise<number | null>`**<br>
An empty checkout this borrower started by scanning a moment ago: pressing Start scanning again goes back to it instead of leaving another empty one behind.

**`refusedChange(bookingId: number, what: string, broken: ReadonlyArray<{ label: string; message: string }>, staffId: number | null, s?: Store): Promise<void>`**<br>
A change rules refused: kept on the booking's record (Settings → Rules lists the latest).

**`changeReturn(bookingId: number, returnAt: Date, staffId: number | null, now?: Date, s?: Store, allowOnce?: AllowOnce): Promise<{ ok: true; message: string } | { ok: false; message: string; refused?: RuleRefusal[]; why?: 'gear' | 'rule' }>`**<br>
Gives a booking another return time, if the gear is free until then and the rules allow it.

- `bookingId`: The booking.
- `returnAt`: The new time.
- `allowOnce`: Somebody with that permission lets it through although a rule refuses, and says why.
- Returns What to say. `refused` lists rules that somebody with the permission may let it through in spite of.

**`pickupNow(bookingId: number, staffId: number | null, now?: Date, s?: Store): Promise<{ ok: true; message: string } | { ok: false; message: string }>`**<br>
Hand a reservation for a later day over now ("can I take it this afternoon?"): the pickup moves to now, after the same free-gear check a new booking makes, from now to its return, in one transaction. Then it scans out.

**`movePickup(bookingId: number, at: Date | null, staffId: number | null, now?: Date, s?: Store): Promise<{ ok: true; message: string } | { ok: false; message: string }>`**<br>
Move a reservation's pickup, earlier or later, while nothing on it has gone out: the gear is checked again from the new time to its return, and an earlier pickup is asked the rules (a later one is asked how far ahead it is), as is every plugin that has a say about pickup times (opening hours, terms). `at` null is now.

- `bookingId`: The booking.
- `at`: The new time.
- Returns What to say, or everything that is in the way.

**`setLine(bookingId: number, t: Target, qty: number, staffId: number | null, s?: Store, allowOnce?: AllowOnce): Promise<{ ok: true } | { ok: false; message: string; refused?: RuleRefusal[] }>`**<br>
Set how many of a model or kit model a booking holds (adds the line if it isn't there).

- `bookingId`: The booking.
- `t`: The model, option or kit model.
- `qty`: How many in all. 0 takes the line off.
- `allowOnce`: Somebody with that permission lets it through although a rule refuses, and says why.
- Returns `refused` lists rules that may be let through; otherwise `message` is all there is to say.

**`backOnLine(lineId: number, s?: Store): Promise<number>`**<br>
Handovers on a line that are over (BACK_ON_LINE).

**`openOnLine(lineId: number, model: boolean, s?: Store): Promise<number>`**<br>
Units out now on a line: items for a model line, kits for a kit line.

**`cancelBooking(bookingId: number, staffId: number | null, s?: Store, told?: boolean): Promise<{ ok: boolean; message: string }>`**<br>
Cancels a booking. One whose gear ever went out can't be: that would hide who had it.

- `bookingId`: The booking.
- `told`: Its borrower is told by whoever cancelled it, so the core doesn't email them too.
- Returns What to say.

**`reopenBooking(bookingId: number, staffId: number | null, now?: Date, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Puts a cancelled booking back, as it was: cancelled by mistake, or let go because nobody came and they came after all. Every rule and plugin is asked as for a new booking, and the gear must still be free. A pickup time that has passed becomes now.

- `bookingId`: The booking.
- Returns What to say, or everything that is in the way.

**`closeRest(bookingId: number, staffId: number | null, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Close a booking that is waiting for the rest of its gear to go out, when no more will: everything that went out is back, so it is Returned now and not at its return time.

- `bookingId`: Which one.
- Returns What happened, in words for the page.

**`interface HeldScan`**<br>
A label that was scanned for a booking and waits, because a plugin asked for something first (a signature).

```ts
interface HeldScan {
	id: number; code: string; label: string; held_at: string; ready: boolean; line_id: number | null; option_id: number | null;
	qty: number | null
}
```

**`heldScans(bookingId: number, s?: Store): Promise<HeldScan[]>`**<br>
What waits on a booking, in the order it was scanned.

**`openOnBooking(bookingId: number, s?: Store): Promise<number>`**<br>
Items out on a booking plus counted pieces not back yet.

**`droppedOff(bookingId: number, on: boolean, staffId: number | null, now?: Date, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Its gear was left here and nobody has scanned it yet: the booking isn't late from now on. The gear still counts as out until each piece is scanned, and is then recorded as back at this time.

- `bookingId`: The booking.
- `on`: `false` takes it back: something wasn't there after all, so what is still out is late again.
- Returns What to say. Refused when nothing is out on it, or when it already is as asked.

**`closeEmptyDue(now?: Date, s?: Store): Promise<number>`**<br>
Bookings waiting for the rest of their gear to go out, with all that went out back, close as Returned once they are due back (the minute job). Returns how many closed.

**`neverOutOnBooking(bookingId: number, s?: Store): Promise<number>`**<br>
Booked pieces that have never gone out on a booking (a kit counts once each time it went out).

**`settleEnd(bookingId: number, s?: Store): Promise<void>`**<br>
A loan with no end date ends when everything is back: its return time is then the time the last piece came back, so nothing reads it as running for ever. Opened again (a check-in taken back), it has no end again.

**`closeIfAllBack(bookingId: number, now: Date, s?: Store): Promise<boolean>`**<br>
Once everything that went out is back: Returned, or Reserved again while booked pieces are still to go out before it is due back. True when it closed (or was closed).

**`holdersOf(t: Target, now?: Date, s?: Store): Promise<string>`**<br>
The live bookings that hold a target, for a refusal that names them.

## `booking-emails.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/booking-emails.ts). Emails to the borrower when staff change, cancel or pass on a booking (automatic emails, off until chosen). A minute job reads what the audit log says was done, whoever did it and wherever (a page, the API, a plugin), and waits until a booking has been left alone for a few minutes: three changes in a row make one email that says how it is now, and a booking cancelled by mistake and put back makes none.

**`SETTLE = 5 * MIN`**<br>
How long a booking is left alone before its borrower is told, and how far back a change is still news.

**`NEWS = 3 * 60 * MIN`**<br>
How long a booking is left alone before its borrower is told, and how far back a change is still news.

**`bookingValues(bookingId: number, s?: Store): Promise<{ status: string; email: string; values: () => Promise<Record<string, string>>; } | null>`**<br>
A booking's borrower and what an email about it says; `items` is asked only when it is needed.

- `bookingId`: Which one.
- Returns Null when it is gone or nobody can be written to about it.

**`tellChanges(now?: Date, s?: Store): Promise<number>`**<br>
Tells borrowers about bookings that changed and have been left alone since. Run every minute.

- Returns How many were told.

## `booking-gear.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/booking-gear.ts). What New booking lists, in its order: kits, then models by category, with a row per option ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)). Shared by the page and by /bookings/new/price, which prices the same rows as numbers are typed.

**`interface GearRow`**<br>
A line of New booking: what it is, the heading it stands under, and what choosing it books.

```ts
interface GearRow { key: string; name: string; group: string; t: Target }
```

**`bookingGear(s?: Store): Promise<GearRow[]>`**<br>
Everything that can be booked. What has nothing in service is left out.

- Returns Models by category, a row for each option of one that has any, then kits. `key` names a row in the form.

**`qtyIn(q: URLSearchParams): Record<string, string>`**<br>
The numbers typed on the list, from an address: m_12=2, o_3=1, k_4=1, s_5=1 (a gear set).

**`setsFree(sets: GearSet[], from: Date, to: Date): Promise<number[]>`**<br>
How many whole gear sets are free for the dates: as many as the gear it is shortest of allows.

**`asked(gear: GearRow[], qty: Record<string, string>, sets?: GearSet[]): PriceAsk['gear']`**<br>
The list with how many are chosen, for the `bookingPrice` hook.

## `booking-lists.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/booking-lists.ts). The two lists of bookings a day is run from: Bookings, one row each, and Who has what, one row for each thing that is out. Both answer an address (a view, a search, filters, an order) with columns and rows, so the page and its CSV file can't disagree. Plugins add columns of their own to both (`bookingColumns`): what a rental comes to, whose class it is.

**`type Looker`**<br>
Whoever is looking.

```ts
type Looker = Holder & { id: number; role: 'admin' | 'staff' };
```

**`LIST_MOST = 5000`**<br>
The most rows a list goes through for a plugin's column, or puts in a file.

**`interface ListAnswer`**<br>
A list as a page and a file have it.

```ts
interface ListAnswer {
	/** Every column there is, and the ones to draw. */
	columns: ListColumn[]; on: ListColumn[];
	rows: ListRow[];
	/** How many rows match, drawn or not. */
	total: number;
	sort: string; narrow: NarrowChoice[]; q: string; show: string; counts: Record<string, number>;
	/** What couldn't be done, and what to do about it. */
	problem?: string;
}
```

**`bookingList(p: URLSearchParams, who: Looker, cols: Record<string, boolean>, size: (total: number) => number, now?: Date, s?: Store): Promise<ListAnswer>`**<br>
The bookings an address asks for.

- `p`: `show` (live, reserved, out, overdue, short, returned, cancelled or all), `q`, `group`, `category`, the days `pickup_from`, `pickup_to`, `return_from` and `return_to`, a plugin's own filters by their column's key, and `sort`.
- `who`: Whoever is looking: phone and email are columns for a role that sees people.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns The rows with a cell for each column, how many match, and how many each view holds.

**`outList(p: URLSearchParams, who: Looker, cols: Record<string, boolean>, size: (total: number) => number, now?: Date, s?: Store): Promise<ListAnswer & { things: number; people: number; late: number }>`**<br>
Everything that is out, one row for each thing, as an address asks for it.

- `p`: `show` (all, overdue, today, dropped or open), `q` (a name, a code, a serial, a person or a booking's number), `group`, `category`, a plugin's own filters by their column's key, `by` (person, group, booking, model or category) and `sort`.
- `who`: Whoever is looking: phone and email are columns for a role that sees people.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns As for `bookingList`, with how many things, people and late things it comes to.

## `booking-results.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/booking-results.ts). What bookings earn, asked of every plugin that is on: each says what it knows comes in and what it knows is spent, and src/lib/job-result.ts adds it up. No plugin is asked by name, and one that fails is said to be missing, never left out.

**`readSum(r: Partial<BookingSum> | null | undefined, ids: ReadonlySet<number>, plugin: { id: string; name: string }, currency: string): (ResultRow & { bookingId: number }) | null`**<br>
One row as a plugin gave it, checked.

- `plugin`: Whose it is.
- Returns Null when it isn't about one of these bookings or has no words or no whole sum.

**`bookingResults(bookingIds: number[], s?: Store): Promise<Map<number, BookingResult>>`**<br>
What these bookings earn.

- `bookingIds`: The bookings; one that isn't here is left out.
- Returns By booking.

**`bookingsBehind(records: Array<{ kind: string; id: number }>, s?: Store): Promise<number[]>`**<br>
The bookings whose sums these records are a part of. A booking stands for itself; about anything else every plugin is asked.

- `records`: What changed, by the kind the activity record names.
- Returns Booking ids. A plugin that fails is passed over: whoever keeps results counts them all again in time anyway.

## `borrowers.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/borrowers.ts). Checking a person's name, email, phone and group, from a form or from the API.

**`phoneOk(v: string): boolean`**<br>
A phone number as people write one: digits, with the usual marks and an extension. The same for a page, the API, a plugin and an import by hand.

**`interface BorrowerValues`**<br>
What a person's form holds.

```ts
interface BorrowerValues {
  name: string;
  email: string;
  phone: string;
  group_name: string;
  notes: string;
}
```

**`readBorrower(f: FormData, was?: string): { values: BorrowerValues; errors: Record<string, string> }`**<br>
Reads a person's form.

- `was`: The phone on file: one that stays as it was is kept, however it was written once.
- Returns What was typed, to show again, and an error for each field that is wrong.

**`type BorrowerCheck`**<br>
The person ready to save, or the field that is wrong and why.

```ts
type BorrowerCheck =
  | { ok: true; values: { name: string; email: string; phone: string; group: string } }
  | { ok: false; message: string; field: 'name' | 'email' | 'phone' | 'group' };
```

**`checkBorrowerInput(input: unknown): BorrowerCheck`**<br>
A borrower a plugin brings in (core.findOrCreateBorrower), checked as the Add borrower form checks one, plus a required email (how the same person is found again) and a phone of phone characters. Pure.

## `breathe.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/breathe.ts). Long work lets others go first. This program answers everybody from one thread: whatever runs without a pause holds up every other page. Work that can be long calls `breathe` as it goes, which costs nothing until a moment has passed.

**`breathe(): Promise<void>`**<br>
Lets waiting requests go first when this turn has lasted long enough.

## `catalog.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/catalog.ts). Adding gear and taking it away: names made once and found again, imports and their undo, and what stops a delete.

**`categoryId(name: string, s?: Store): Promise<number | null>`**<br>
The category with this name, made when there is none. Null for an empty name: gear needs no category.

**`modelId(name: string, category: string, s?: Store): Promise<number>`**<br>
The model with this name, made when there is none. Case is ignored, so an import doesn't make "Tripod" and "tripod".

- `category`: Used only for a model that is made here.

**`kitModelId(name: string, s?: Store): Promise<number>`**<br>
The kit model with this name, made when there is none.

**`kitByName(name: string, s?: Store): Promise<number>`**<br>
The kit with this name, made when there is none. Its kit model comes from the name without its number: "Camera kit 3" is a Camera kit.

**`addItems(model: number, count: number, serials?: string[], kitId?: number | null, s?: Store, optionId?: number | null, codes?: readonly string[]): Promise<number[]>`**<br>
Makes items of a model, each with a code of its own. Its label goes on the print list.

- `serials`: Serial numbers in order; an item past the end gets none.
- `codes`: The codes of labels that are on them already (`takeBlanks` first), in the same order. Those aren't printed.
- Returns The new items' ids.

**`serialProblem(modelId: number, serials: string[], except?: number | null, s?: Store): Promise<string | null>`**<br>
Why these serial numbers can't go on this model: one typed twice, or one another item of the model already has. Case is ignored, as on import. `except` is the item being edited, so keeping its own serial is fine.

**`existingNames(s?: Store): Promise<{ categories: string[]; models: string[]; kits: string[]; }>`**<br>
The names there are, so an import can say what is new before it writes.

**`dropKnownSerials(rows: GearRow[], s?: Store): Promise<{ rows: GearRow[]; problems: Array<{ line: number; message: string }> }>`**<br>
Rows whose serial number is already on an item of that model are skipped and said. A name from before two models were combined is read as the model they are now.

- `rows`: The good rows of the file.
- Returns The rows left, with the names models have now, and a problem for each one that was taken out.

**`applyImport(rows: GearRow[], staffId: number | null, skipped?: number, s?: Store): Promise<{ id: number; items: number; models: number; kits: number }>`**<br>
Write a checked import, all or nothing. Returns the import's id, kept so it can be undone.

- `rows`: The good rows of the file.
- `skipped`: How many lines were left out before, for the record.
- Returns The import's id, and what was added.

**`interface ImportRow`**<br>
An import that was made: what it added, and what of that is left or can't be undone.

```ts
interface ImportRow {
  id: number;
  items: number;
  models: number;
  kits: number;
  skipped: number;
  created_at: string;
  undone_at: string | null;
  left: number;
  stuck: number;
}
```

**`getImport(id: number, s?: Store): Promise<ImportRow | undefined>`**<br>
One import of a gear list, or undefined.

**`recentImports(limit?: number, s?: Store): Promise<ImportRow[]>`**<br>
The last few imports that can still be undone, newest first, so Undo is still there after leaving the page.

**`undoImport(id: number, staffId: number | null, s?: Store, now?: Date): Promise<{ items: number; kept: number } | { refused: string } | null>`**<br>
Undo an import: delete what it made that has no history (never out on a booking), and the models, kits and kit types it made that are left with nothing in them and on no booking. Items with history stay.

- `id`: The import's.
- Returns How many items went and how many stayed; `refused` says why it can't be undone; null when it isn't a gear import.

**`deleteRecord(kind: 'model' | 'item' | 'borrower', id: number, staffId: number | null, s?: Store): Promise<string | null>`**<br>
Delete a record that has no history. Anything ever booked, out or borrowed stays: its history is the record of custody. Returns null when it was deleted, or the reason it can't be.

- `kind`: What to delete.
- `id`: Its row.
- Returns The reason in words, or null.

## `codes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/codes.ts). New label codes that nothing else has.

**`newCode(s?: Store): Promise<string>`**<br>
A new code that no item, kit, counted model or option has, as its own or as another code, and that isn't on a blank label.

## `combine-gear.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/combine-gear.ts). Two records of the same gear made one: a model typed two ways, or two kinds of kit that are one kind. Everything that names the second names the first after it: items, bookings past and coming, prices, pictures, what plugins keep. It is found from the database's own catalog and from what each plugin says it keeps (`gearColumns`), so a plugin that is switched off counts too. One transaction: all of it, or nothing. It can't be undone, so the page shows it first.

**`type GearKind`**<br>
What can be combined.

```ts
type GearKind = 'model' | 'kit_model';
```

**`interface KeepsGear`**<br>
A plugin, as far as this needs it.

```ts
interface KeepsGear { id: string; name: string; gearColumns?: readonly GearColumn[] }
```

**`interface CombineSide`**<br>
A record that may be combined, as the page shows it.

```ts
interface CombineSide {
  id: number;
  name: string;
  category: string;
  tracking: 'serial' | 'bulk';
  pieces: number;
  bookings: number;
  pictures: number;
}
```

**`type CombineAnswer`**<br>
What moved, or why nothing did.

```ts
type CombineAnswer =
  | { ok: true; id: number; name: string; moved: number }
  | { ok: false; message: string; field?: 'name' | 'with' };
```

**`sideOf(kind: GearKind, id: number, s?: Store): Promise<CombineSide | undefined>`**<br>
One of the two, with what a person tells them apart by.

- `kind`: A model, or a kind of kit.
- `id`: Its id.
- Returns Undefined when there is no such record.

**`combinePreview(kind: GearKind, from: number, plugins: readonly KeepsGear[], s?: Store): Promise<Array<{ what: string; n: number }>>`**<br>
What would move, by where it is kept, for the page that asks.

- `kind`: What it is.
- `from`: The record that would go.
- `plugins`: Every plugin, on or off.
- Returns Each place in words, with how many records there name it.

**`combineProblem(kind: GearKind, a: CombineSide | undefined, b: CombineSide | undefined): string | null`**<br>
Why these two can't be one, or null.

**`combineGear(kind: GearKind, keep: number, from: number, name: string | null, staffId: number | null, plugins: readonly KeepsGear[], s?: Store): Promise<CombineAnswer>`**<br>
Makes `from` part of `keep`. What the kept one says of itself wins; what it leaves blank comes from the other.

- `kind`: A model, or a kind of kit.
- `keep`: The record that stays.
- `from`: The record that goes.
- `name`: What the one record is called from now on; the kept one's name when left out.
- `staffId`: Who did it.
- `plugins`: Every plugin, on or off, for what they keep.
- Returns How many records moved, or why it can't be done. Nothing has changed then.

**`likeness(a: string, b: string): number`**<br>
How alike two names are, from 0 to 1: the share of their words they have in common, or that they are written the same but for spaces and signs.

**`combineChoices(kind: GearKind, keep: number, q: string, s?: Store): Promise<Array<{ id: number; name: string }>>`**<br>
Records to combine with this one, by name: with no words, the ones whose names are most alike.

## `combined.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/combined.ts). What became of a record that was made part of another (combine-gear.ts, merge-people.ts), so an old link, an old spreadsheet and a program that kept its id find the one that stands for it.

**`type CombinedKind`**<br>
What can be made part of another of its kind.

```ts
type CombinedKind = 'model' | 'kit_model' | 'option' | 'borrower';
```

**`noteCombined(kind: CombinedKind, from: number, to: number, name: string, s?: Store): Promise<void>`**<br>
Writes down that one record is part of another now. One that was made part of the first before follows it.

- `kind`: What they are.
- `from`: The record that went.
- `to`: The record that stands for it.
- `name`: What it was called, or '' for a person: nothing of a merged person is kept here but the number.

**`combinedInto(kind: CombinedKind, oldId: number, s?: Store, made?: string): Promise<{ id: number; name: string } | null>`**<br>
The record that stands for one that was combined into another, or null: for an old link or a kept id.

- `made`: When the record you mean was made. The database gives a number out again: a newer record that has it now is another one, and what the old one became is still found.

**`earlierNames(kind: 'model' | 'kit_model', s?: Store): Promise<Map<string, { id: number; name: string }>>`**<br>
Names records had before they were combined, with the record each means now, for a spreadsheet written before. A name some record has now is that record's.

## `core-emails.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/core-emails.ts). The core’s automatic emails as an administrator sees them: when each goes, to whom, and its first wording. What sends one is elsewhere (auto-emails.ts, booking-emails.ts, password-links.ts, trouble-email.ts).

**`CORE_EMAILS: AutoEmail[]`**<br>
The core's own. Their ids start with `core.`; a plugin's with the plugin's id.

## `core-fields.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/core-fields.ts). The fields every install keeps ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins), steps 5 and 6): who makes it, what gear is worth and how it was bought. They are record fields like a plugin's, under the name `core`, so the record's page, its list's Change several at once and its spreadsheet carry them with no code of their own. Fixed: an administrator can't rename or remove them. The value moved here from Pricing (migration 030); Pricing's loss charges and Insurance read it from here.

**`CORE = 'core'`**<br>
The plugin name core fields are kept under (plugin-uploads.ts refuses it as a plugin id).

**`CORE_NAME = 'Basics'`**<br>
What the record's page calls the group.

**`CORE_FIELDS: RecordField[]`**<br>
The fields themselves. `admin` ones can only be changed by an administrator.

**`CORE_ALIASES: Record<string, string[]>`**<br>
Other headings a file may use for a core field's column (an older export's Pricing column among them).

**`coreFieldsOn(kind: RecordKind): RecordField[]`**<br>
The fields one kind of record has.

## `core-figures.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/core-figures.ts). The program's own figures, what they can be told apart by, and its own reports ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)), written to the same contract as a plugin's (Figure, Dimension and Report in plugin-api.ts). Counted from the records, never from the activity log, so a record brought in from an older program counts too.

**`DIMENSIONS: Dimension[]`**<br>
What the program's own records can be told apart by. `weekday` and `hour` come from a row's time.

**`FIGURES: Figure[]`**<br>
The program's own figures.

**`REPORTS: Report[]`**<br>
The program's own reports.

## `counter-papers.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/counter-papers.ts). The papers of the counter itself, each a PDF with the program's letterhead: the day's list, the two forms to fill in by hand while the app is down, the card of codes beside the scanner, and somebody's backup codes.

**`type Paper`**<br>
A paper, or in words why it couldn't be made.

```ts
type Paper = { ok: true; pdf: Uint8Array } | { ok: false; message: string };
```

**`DAY_PAPERS = ['list', 'out', 'back'] as const`**<br>
Which of the day's papers: the list, the form for gear going out, the one for gear coming back.

**`type DayPaper`**<br>
One of them.

```ts
type DayPaper = (typeof DAY_PAPERS)[number];
```

**`daySpec(d: Awaited<ReturnType<typeof daySheet>>, o: { day: Date; now: Date; terms: Terms; keep: Awaited<ReturnType<typeof keepAtCounter>> }): DocumentSpec`**<br>
The day's list: who is late, who brings gear back and who picks up, each with a box to tick.

- `d`: The day, from `daySheet`.
- `o`: The day it is for, when it is printed, the program's words, and gear to keep at the counter.
- Returns What the paper says, ready to be made into a PDF.

**`handSpec(which: 'out' | 'back', terms: Terms, mayBackdate?: boolean): DocumentSpec`**<br>
A form to fill in by hand while the app is down: one sheet, ruled to its foot.

- `which`: For gear going `out`, or coming `back`.
- `terms`: The program's words.
- `mayBackdate`: False for somebody who can't record an earlier return: the form says who can.
- Returns What the paper says, ready to be made into a PDF.

**`dayPdf(day: Date, o: { phones: boolean; mayBackdate?: boolean; only?: DayPaper | null; now?: Date }, s?: Store): Promise<Paper>`**<br>
What a counter needs to run a day from paper, as one file: the list and both forms, each with its own page numbers.

- `day`: Any moment of the day.
- `o`: `phones` puts phone numbers on the list; `mayBackdate` is false for somebody who can't record an earlier return; `only` leaves out the other papers.
- Returns The file, or why it couldn't be made.

**`commandCardPdf(s?: Store): Promise<Paper>`**<br>
The command card: every code that does something when it is scanned, large enough for any scanner.

**`backupCodesPdf(codes: string[], name: string, now?: Date, s?: Store): Promise<Paper | null>`**<br>
Somebody's backup codes, to keep. The codes come from the page that shows them once: the program only has what it checks them against, so nothing is looked up here and nothing is kept.

- `codes`: What the page sent.
- `name`: Whose they are.
- Returns The file, or null when those aren't codes.

## `cross-site.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/cross-site.ts). Which writes may come from another site. SvelteKit's own check lists the kinds of form it refuses; this one lists the only two places that take a write from elsewhere, so a new kind of form, or a new endpoint that forgets to ask, is refused until someone adds it here.

**`fromElsewhere(o: { method: string; path: string; type: string | null; origin: string | null; own: string }): boolean`**<br>
Does this request have to be refused? `path` is the address as the router reads it, `origin` the Origin header.

## `custody.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/custody.ts). Custody: bookings, availability, scan out, scan in. Every write that adds demand or moves gear runs as one synchronous transaction under BEGIN IMMEDIATE ([opencinecheck.com/docs/developers/database](/docs/developers/database)), and the database itself refuses an item out twice (assignments_one_open). Plugin hooks ([src/lib/plugin-api.md](/docs/developers/plugin-contract)) are called from here and only here.

Also passes on `Refusal`, `modelStock`, `lotsOf`, `lotHolds`, `bucketOfItem`, `capsOf`, `stockDemands`, `capacityOf`, `demandsFor`, `overdueHolders`, `availableFor`, `freeBetween`, `holdersBetween`, `openSets`, `closerThan`, `freeFromNow`, `Target`, `RuleRefusal`, `ModelStock`, `Lot`, `FreeOptions`, `Holder`, `LineInput` from `./free-now.ts`.

Also passes on `refusalKey`, `WENT`, `MAX_BOOKING_DAYS`, `bookingTimesProblem`, `NOTE_MAX`, `setNote`, `createBooking`, `refusalsFor`, `gapBroken`, `EMPTY_DROP_MIN`, `dropEmptyCheckouts`, `emptyCheckoutOf`, `changeReturn`, `pickupNow`, `movePickup`, `setLine`, `backOnLine`, `cancelBooking`, `reopenBooking`, `closeRest`, `heldScans`, `openOnBooking`, `droppedOff`, `closeEmptyDue`, `neverOutOnBooking`, `holdersOf`, `AllowOnce`, `BookResult`, `HeldScan` from `./booking-changes.ts`.

Also passes on `TO_GO`, `findByCode`, `unknown`, `ID_CARD`, `scanOut`, `bulkOutNow`, `countOut`, `bulkOutOnLine`, `setAsideFor`, `readyOn`, `getReady`, `countReady`, `heldWaits`, `handOverHeld`, `dropHeld`, `takeAside`, `isAsideFor`, `scanOutAdding`, `ScanResult` from `./scan-out.ts`.

Also passes on `countBack`, `moveHere`, `scanIn`, `notBack`, `markBackByHand`, `markAllBackByHand`, `kitBack`, `verifyLedger` from `./scan-in.ts`.

Also passes on `freeToHandOver`, `transferBooking`, `handOverSome`, `GivenOver` from `./hand-over.ts`.

Also passes on `stockLossProblem`, `removalProblem`, `outOfServiceProblem`, `whoHasWhat`, `OutRow` from `./who-has.ts`.

## `custom-fields.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/custom-fields.ts). Custom fields an administrator adds to models, kit models, items and borrowers ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)). Each is a record field like a plugin's, under the plugin name `custom`, so record-fields.ts shows it on the record's page, in its list's bulk edit and list columns, and as a spreadsheet column, with no code of its own.

**`CUSTOM = 'custom'`**<br>
The plugin name custom fields are kept under (plugin-uploads.ts refuses it as a plugin id).

**`CUSTOM_NAME = 'More details'`**<br>
What the record's page calls the group of custom fields.

**`MAX_CUSTOM_FIELDS = 40`**<br>
The most fields an administrator can add.

**`MAX_CHOICES = 40`**<br>
The most choices in a list field.

**`TYPE_WORD: Record<RecordField['type'], string>`**<br>
The kinds of field as the page names them.

**`interface CustomField`**<br>
A field an administrator added.

```ts
interface CustomField {
	id: number; entity: RecordKind; key: string; label: string; type: RecordField['type']; options: Array<{
	  value: string;
	  label: string;
	}>;
	hint: string; listColumn: boolean
}
```

**`customFields(kind?: RecordKind, s?: Store): Promise<CustomField[]>`**<br>
Every custom field, or one kind's, in the order they were added.

**`asRecordField(f: CustomField): RecordField`**<br>
A custom field as the record field the core draws.

**`keyFrom(label: string): string`**<br>
A key from a label: "Purchase order #" → purchase_order.

**`choicesFrom(text: string): Array<{ value: string; label: string }>`**<br>
A pick list typed one per line (or split by commas): trimmed, each once, at most MAX_CHOICES.

**`interface FieldInput`**<br>
A field as its form sends it.

```ts
interface FieldInput {
  entity: string;
  label: string;
  type: string;
  choices: string;
  hint: string;
  listColumn: boolean;
}
```

**`addCustomField(x: FieldInput, staffId: number | null, s?: Store): Promise<Answer>`**<br>
Add a field. Its key comes from its name and never changes, so a renamed field keeps its values and column.

- `x`: What was typed.
- Returns The new field's id and key, or an error for each box.

**`changeCustomField(id: number, x: Omit<FieldInput, 'entity' | 'type'>, staffId: number | null, s?: Store): Promise<Answer>`**<br>
Rename a field, change its hint, its list column or its choices (a choice still in use can't be taken away).

- `id`: The field.
- `x`: What was typed. What it belongs to and its type stay as they are.
- Returns The field's id and key, or an error for each box.

**`removeCustomField(id: number, staffId: number | null, s?: Store): Promise<number | null>`**<br>
Remove a field and every value kept in it. Returns how many values went, or null when it was gone already.

**`customFieldUse(s?: Store): Promise<Record<number, number>>`**<br>
How many records have a value in each custom field, by id.

## `day-sheet.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/day-sheet.ts). A day on paper (/paper): who picks up, what comes back and what is late, each with its gear, so the counter can run from a printout while the app is down. Read only, and nothing about a person beyond their name unless asked for.

**`interface SheetRow`**<br>
One booking on the printed day.

```ts
interface SheetRow {
	id: number; borrower: string; phone: string; pickup_at: string; return_at: string; partly?: boolean; gear: string[]
}
```

**`SHEET_MAX = 200`**<br>
The most bookings in each part of the sheet.

**`sheetDay(v: string | null, now: Date): Date`**<br>
The day an address asks for.

- `v`: What `?day=` says, like 2026-12-26.
- `now`: The moment it is asked.
- Returns Noon of that day, so it is that day whatever the clocks do; `now` when it isn't a day.

**`pickupsOn(day: Date, o: { phones: boolean; now?: Date; max?: number }, s?: Store): Promise<Pickup[]>`**<br>
Who still has gear to pick up on a day. Home and the day on paper both read it here, so they can't disagree. A booking partly picked up is still one while a booked piece has never gone out. Home also has the ones from earlier days that wait for their gear, until their return time.

**`daySheet(day: Date, o: { phones: boolean; now?: Date }, s?: Store): Promise<{ pickups, late, back, dropped }>`**<br>
What a counter needs to run a day from paper.

- `day`: Any moment of the day.
- `o`: `phones` puts phone numbers on it: only for somebody who may see people.
- Returns Who picks up, what is late, what comes back and what was dropped off and not scanned yet, each booking with its gear.

## `db.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/db.ts). The one database module ([opencinecheck.com/docs/developers/database](/docs/developers/database)). Two databases behind one async interface:   - SQLite (the default: one file, no server). better-sqlite3 is synchronous; writes and transactions use one write     connection behind an in-process queue and start with BEGIN IMMEDIATE (so other processes on the file wait too);     plain reads use a second, read-only connection, so a request never sees another's half-done transaction.   - Postgres (DATABASE_URL=postgres://…). Every transaction first takes one advisory lock: the same "one writer at a     time" SQLite gives, so an availability check and its write can't interleave across connections or processes. Queries are Kysely `sql` templates (parameters always bound), compiled for the store's dialect. Inside `immediate`, every helper call on that store runs inside the transaction without being handed the transaction (AsyncLocalStorage).

**`interface RunResult`**<br>
What a write did. `lastInsertRowid` is the new row's id on Postgres too.

```ts
interface RunResult { changes: number; lastInsertRowid: number }
```

**`interface Store`**<br>
What a store can do; a transaction handle is a store too.

```ts
interface Store {
	dialect: Dialect;
	k: Kysely<DB>;
	/** Text with `?` placeholders (plugins, bookkeeping). */
	query<T>(text: string, params?: unknown[]): Promise<T[]>;
	exec(text: string, params?: unknown[]): Promise<RunResult>;
	/** Several statements at once (migrations). */
	script(text: string): Promise<void>;
	/** Run fn in one transaction holding the write lock. Inside a transaction, runs inside it. */
	transaction<T>(fn: (t: Store) => Promise<T>): Promise<T>;
	/** A consistent copy of a SQLite database to a file; Postgres says to use pg_dump. */
	backup(file: string): Promise<void>;
	close(): Promise<void>;
	readonly inTransaction: boolean;
}
```

**`dollarize(text: string): string`**<br>
`?` placeholders to `$1, $2…`, outside quoted text.

- `text`: A statement as SQLite takes it.
- Returns The same one as Postgres takes it.

**`dbErrorKind(e: unknown): 'foreign_key' | 'unique' | 'check' | 'other'`**<br>
A database error in one shape for both databases.

**`openStore(where: string): Promise<Store>`**<br>
Open a store and bring its schema up to date: a `postgres://` address opens Postgres, anything else a SQLite file.

**`openCopy(path: string, most: number): Promise<Store>`**<br>
Opens one visitor's copy on a demo server: a SQLite file made a moment ago by this program, so its schema is right.

**`db(): Promise<Store>`**<br>
The app's store: DATABASE_URL (Postgres) or DATABASE_PATH (a SQLite file). On a demo server, the database of the visitor this work is for, and never another.

- Throws On a demo server, when the work is for nobody.

**`useStore(s: Store | null): void`**<br>
Tests swap in their own store.

**`runMigrations(s: Store): Promise<void>`**<br>
Runs each migration file that hasn't run yet, in the order of their names, each in a transaction of its own. A server never starts on tables it doesn't know.

- Throws When a migration fails. The server then doesn't start, and that migration left nothing behind.

**`all<T>(q: Q, s?: Store): Promise<T[]>`**<br>
Every row of a query. Values always go in through the sql`…` template, never into the text.

- `s`: The transaction to read in; without it, the database.

**`get<T>(q: Q, s?: Store): Promise<T | undefined>`**<br>
The first row of a query, or undefined.

**`run(q: Q, s?: Store): Promise<RunResult>`**<br>
Writes.

**`immediate<T>(fn: () => Promise<T> | T, s?: Store): Promise<T>`**<br>
Check-then-write under the write lock: one transaction; everything inside it sees and writes the same state.

**`onCommit(fn: () => Promise<void>): Promise<void>`**<br>
Run `fn` once the transaction this code is in commits (at once outside one). A failure is logged, never thrown: what committed stays committed.

**`inTransaction(s?: Store): Promise<boolean>`**<br>
Is this code inside a transaction on this store already?

**`because<T>(cause: string, fn: () => Promise<T>): Promise<T>`**<br>
Every audit line `fn` writes says it was `cause` that did it ("workflows:12").

**`causeNow(): string | null`**<br>
What `because` said, inside what it does; null outside.

**`here(s?: Store): Promise<Store>`**<br>
The store helpers use right now: the open transaction inside `immediate`, else the app's.

**`nowIso(): string`**<br>
The time now, as every time is stored: UTC, as ISO text, so it sorts as it reads.

**`audit(action: string, entity: string, entityId: number | null, data?: Record<string, number | string | boolean>, staffId?: number | null, s?: Store): Promise<void>`**<br>
Writes a line of the audit log. Called in the same transaction as the change, so there is no change without its line.

- `action`: A short name like `item_changed`; activity.ts has its words.
- `data`: What is worth knowing later. Never a password, a key or a token.

**`each<T, U>(xs: readonly T[], f: (x: T, i: number) => Promise<U>): Promise<U[]>`**<br>
Map with an async function, one at a time (inside a transaction the queries must not interleave).

**`blockingRefs(table: string, id: number, s?: Store): Promise<string[]>`**<br>
Tables whose rows would stop a delete of `table` row `id` (a foreign key with no ON DELETE action), read from the database's own catalog, so plugin tables count too. Asked before deleting: on Postgres a failed DELETE aborts the whole transaction, so the refusal has to come before the statement.

- `table`: The row's table.
- `id`: The row.
- Returns The tables' names. Empty when nothing stands in the way.

## `demo/copies.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/demo/copies.ts). The visitors' copies on a demo server ([opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)). A sample program of each kind is made once a day; choosing one copies its file, and that copy is one visitor's alone: they may change anything in it. It is deleted when it wasn't used for DEMO_MINUTES. The files lie in a folder of their own under the system's temporary one, never beside a real database.

**`interface KeptMail`**<br>
An email a visitor's program would have sent.

```ts
interface KeptMail { at: string; to: string; subject: string; text: string; files: string[] }
```

**`interface Copy`**<br>
One visitor's own program.

```ts
interface Copy extends Place {
	readonly id: string;
	readonly kind: DemoKind;
	/** When it was last used, and when it was made. */
	used: number;
	readonly made: number;
	/** What it would have sent, newest first. */
	readonly mails: KeptMail[];
}
```

**`FULL = 'demo_full'`**<br>
What the database says when somebody adds one more than that.

**`ENDED = 'This demo has ended.'`**<br>
What a request under way gets when its copy ends.

**`interface DemoSettings`**<br>
How a demo server is set up, from the environment.

```ts
interface DemoSettings {
	minutes: number; visitors: number;
	/** What whoever runs the server tells its visitors, in their own words: that it is a small one, say. */
	note?: string;
}
```

**`COPY_BYTES = 48 * MB`**<br>
The most one visitor's file may grow to. A sample is about 2 MB.

**`demoSettings(env?: NodeJS.ProcessEnv): DemoSettings | string | null`**<br>
Reads DEMO and its settings.

- Returns The settings; null when this isn't a demo server; or, in words, what is wrong. The server doesn't start then: somebody who meant a demo mustn't open their real records to strangers, nor the other way round.

**`sampleFile(kind: DemoKind, now?: Date): Promise<string>`**<br>
The sample to copy. A new day gets a new one, so that "today" in it is today; until it is ready the old one serves.

- `kind`: A rental house or a school.
- Returns Its file's path.

**`copyOf(id: string | undefined): Copy | null`**<br>
The copy a visitor's cookie names, if it is still here.

**`copyCount(): number`**<br>
How many visitors have a copy now.

**`inCopy<T>(c: Copy, fn: () => Promise<T>, counts?: boolean): Promise<T>`**<br>
Does something as part of a visitor's program. Its database stays open meanwhile.

- `c`: Whose program.
- `fn`: What to do in it.
- `counts`: Whether it counts as use: a minute job doesn't.
- Returns What `fn` answers.

**`newCopy(kind: DemoKind, address: string, set: DemoSettings, now?: number): Promise<{ ok: true; copy: Copy } | { ok: false; message: string }>`**<br>
A copy for a new visitor.

- `kind`: A rental house or a school.
- `address`: Where they come from: one network can take half of the places at most.
- `set`: How many places there are, and for how long.
- Returns The copy, or why there is none, in words.

**`endCopy(id: string): Promise<void>`**<br>
Ends a visitor's copy now: its file goes, and whoever held it starts again.

**`tidy(set: DemoSettings, now?: number): Promise<void>`**<br>
Deletes what nobody used for long enough, and lets go of the memory of what rests.

**`awake(now?: number): Copy[]`**<br>
The copies somebody used in the last minutes: only those get their minute jobs.

**`tick(): void`**<br>
The minute came round: what a monitor asks about where there is no copy.

**`lobby: Place`**<br>
Where somebody is before they chose: a program with nothing in it, that only the demo's own pages open in.

**`joinCode(c: Copy, now?: number): string`**<br>
A code that opens this copy on another device for ten minutes, for the picture a phone's camera reads.

**`joined(code: string, now?: number): Copy | null`**<br>
The copy such a code opens.

**`makeReady(): Promise<void>`**<br>
Makes both samples now, so that the first visitor doesn't wait.

## `demo/door.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/demo/door.ts). The door of a demo server ([opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)): it finds whose copy a request is for and lets the program answer it there. A visitor without a copy gets no further than /demo, where they choose one. Which copy is said by a cookie nobody can guess, and by nothing else: no address, form or header names another visitor's.

**`DEMO_COOKIE = 'cc_demo'`**<br>
The cookie that says which copy is this visitor's.

**`copyFor(event: Pick<RequestEvent, 'cookies'>): Copy | null`**<br>
The copy this visitor has, if any.

**`giveCopy(event: Pick<RequestEvent, 'cookies' | 'url'>, c: Copy): void`**<br>
Makes a copy this browser's.

**`interface Demo`**<br>
A demo server that has started.

```ts
interface Demo {
  door: (input: Parameters<Handle>[0], program: Handle) => Promise<Response>;
  error: HandleServerError;
}
```

**`openDemo(): Promise<Demo | null>`**<br>
Starts the demo, when DEMO=on says so. A setting that makes no sense, or one that looks like a real program's, stops the server with the reason in words.

- Returns Null on any other server: nothing has happened then.

## `demo/no-way-out.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/demo/no-way-out.ts). Nothing leaves a demo server. Every way out a program has (web requests, mail servers, webhooks, payments) ends in opening a connection, so that is where it is refused: whatever a visitor sets up, and whatever part of the app or plugin tries. Looking a name up is refused too, since that alone tells another computer something.

**`NO_WAY_OUT = 'This is a demo: nothing leaves this server.'`**<br>
What a refused connection says.

**`shutWaysOut(): void`**<br>
Shuts every way out, for as long as this server runs. Being visited still works: that is a connection coming in.

## `demo/sample.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/demo/sample.ts). What a visitor to a demo server finds: a rental house or a school in the middle of a working day, every date counted from today. It is made through the same doors people and apps use (`operate`, the booking and scanning functions), so what it shows is what the program makes. A part that can't be made is left out and said in the log; the rest still stands.

**`type DemoKind`**<br>
What a visitor can choose to try.

```ts
type DemoKind = 'rental' | 'school';
```

**`DEMO_KINDS = ['rental', 'school']`**<br>
Both, in the order they are offered.

**`DEMO_PASSWORD = 'try the demo'`**<br>
The password of everybody in the sample, said on the demo's page: the address and the words are made up.

**`ZONE = 'America/New_York'`**<br>
The sample's time zone.

**`fillDemo(kind: DemoKind, now?: Date): Promise<string[]>`**<br>
Fills an empty program with the sample. Runs inside the place it is for (place.ts).

- `kind`: A rental house or a school.
- `now`: The day it is for.
- Returns What couldn't be made, in words: nothing, when all is well.
- Throws When a booking or a part can't be made: each is caught, said in the log and left out.

**`sampleDay = isoDay`**<br>
The day it is where the sample is: a new one there gets a new sample.

## `document-pdf.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/document-pdf.ts). The business documents a program sends: invoices, quotes, credit notes, signed records, time cards. One renderer so every document has the same letterhead, type and page furniture. A plugin describes the document as data (`DocumentSpec` in plugin-api.ts) and asks `ctx.core.document(spec)` for the PDF; it never draws.  Letter paper, Overpass embedded (its Latin, Latin Extended, Cyrillic and Vietnamese subsets, picked per character, so "Łukasz Dvořák-Şahin", curly quotes and € print; a character no subset has, like Greek or Chinese, becomes "?" rather than breaking the file, and `unprintable` tells a page beforehand), a table that wraps long text, continues across pages and repeats its header, totals kept together, terms in the editor's small markdown, signatures with their drawings, and "Page n of N" on every page.

**`unprintable(texts: string[]): string[]`**<br>
The characters in these texts a PDF can't draw (each once, in order): they print as "?". A page that offers a PDF says so before it is made. Controls and line breaks don't count.

**`DOC_MAX_ROWS = 2000`**<br>
The most rows a document may hold: a booking past this is refused in words, never a file nobody can open.

**`rowsIn(t: DocumentTable | undefined): number`**<br>
The rows of a table that count toward that: headings don't.

**`rowsOf(spec: DocumentSpec): number`**<br>
The rows of a whole document.

**`interface Letterhead`**<br>
What stands at the top of every document: the logo, the name and the address lines.

```ts
interface Letterhead {
  name: string;
  accent: string;
  lines: string[];
  logo: { mime: string; bytes: Uint8Array } | null;
}
```

**`DOC_MAX_PARTS = 200`**<br>
The most parts of one document.

**`joinPdfs(files: Uint8Array[]): Promise<Uint8Array>`**<br>
Several documents as one file, one after another, each with its own page numbers.

- `files`: The PDFs, in order.
- Returns The one file.

**`renderDocument(spec: DocumentSpec, head: Letterhead): Promise<Uint8Array>`**<br>
The PDF for a document. Throws in words when it holds more than `DOC_MAX_ROWS` rows.

- `spec`: What the document says.
- `head`: The program's name, logo, color and lines at the top.
- Returns The file.
- Throws An Error in words when it holds too many lines.

## `documents.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/documents.ts). What every business document shares: the letterhead (Settings → Documents). The program's name, accent and logo come from Settings; the lines under the name (address, phone, tax id) are the admin's own.

**`LETTERHEAD_MAX_LINES = 5`**<br>
The most lines under the name.

**`LETTERHEAD_LINE_MAX = 120`**<br>
The most characters in a line.

**`cleanLetterheadLines(raw: string): string[]`**<br>
The lines under the name, as typed (one per line), cleaned: at most 5, each at most 120 characters.

**`letterheadLines(s?: Store): Promise<string[]>`**<br>
The lines under the program's name on a document: its address, a tax number.

**`setLetterheadLines(raw: string, s?: Store): Promise<void>`**<br>
Saves those lines, cut to what fits.

**`letterhead(s?: Store): Promise<Letterhead>`**<br>
The whole letterhead, with the logo's file in it.

## `earlier.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/earlier.ts). "It came back earlier" on the check-in pages: the time and the reason travel in the page's address (?came=…&why=…), so every scan after them is recorded at that time, with or without JavaScript, until it is turned off. Read and checked again on every post: the time may be up to 48 hours back, and only someone who holds `backdate` may do it.

**`type EarlierRead`**<br>
The earlier time a check-in page was given, or why it can't be used. `ok` without `earlier` means nobody asked for one.

```ts
type EarlierRead = { ok: true; earlier?: Earlier } | { ok: false; message: string };
```

**`earlierFrom(url: URL, staff: App.Locals['staff'], now?: Date): EarlierRead`**<br>
Reads the earlier time out of a page's address. It is checked again on every scan: an address can be typed by anybody.

**`earlierView(url: URL, staff: App.Locals['staff'], now?: Date): null | { on, problem, came, why, min, max, reasons }`**<br>
What the page's fold needs: whether this person may, what is set now, and the limits of the box.

- `url`: The page's address, which holds the time that was set.
- `staff`: Who is looking.
- Returns Null when their role can't record an earlier time.

**`type EarlierView`**<br>
What a check-in page needs to offer an earlier time.

```ts
type EarlierView = ReturnType<typeof earlierView>;
```

## `email-queue.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/email-queue.ts). Email that waits to be sent. Two ways in: `queueEmail` writes one inside the caller's own transaction, so "this was said" and the email are one thing and neither is lost without the other; and `sendEmail` keeps one here when the way out is down. The minute job (`email`) sends what is due, tries again with longer and longer waits, and gives up when the email is no longer worth sending. One that may have gone already is never sent again by itself.  The words of an email are kept only here and only while they are needed: until it is sent, or two weeks after it was given up, so a person can send it again. email_log never has them.

**`WAITS_MIN = [1, 5, 15, 60, 180, 360]`**<br>
Minutes to wait before each new try. After the last, every twelve hours until it is given up.

**`WORTH_MS = 72 * 3600_000`**<br>
How long an email is worth sending when nobody says.

**`KEEP_MS = 14 * 86400_000`**<br>
How long the words of one that wasn't sent are kept.

**`nextTry(tries: number, now: Date): Date`**<br>
When to try next. Pure.

- `tries`: How many times it was tried.

**`keepWords(logId: number, input: SendInput, s?: Store): Promise<void>`**<br>
Keeps the words of an email that wasn't sent, for "Send again". Never a sign-in link's.

**`keepForLater(input: SendInput, via: string, error: string, s?: Store): Promise<boolean>`**<br>
Keeps an email the way out couldn't take, to be tried again. The same email already waiting (the button was pressed twice) is kept once.

- `input`: The email as it was to go.
- `via`: The way it was tried.
- `error`: Why it didn't go, in words.
- Returns False when it can't be kept.

**`queueEmail(input: SendInput, s?: Store): Promise<{ ok: true; id: number } | { ok: false; error: string }>`**<br>
Writes an email to be sent in a moment. Called inside a transaction it is part of it: rolled back, it was never written; committed, it is sent even if the program stops first. A sign-in link on a server with no SECRET_KEY is never written down: it is sent once, right after the commit.

- `input`: What to send.
- Returns Its line in the email log (0 when it has none yet), or why it can't be sent, which the email log says too.

**`sendWaiting(s?: Store, now?: Date): Promise<number>`**<br>
The minute job: sends what is due.

- Returns How many were sent.

**`sendAgain(id: number, staffId: number | null, s?: Store, now?: Date): Promise<boolean>`**<br>
Sends one again that failed, may have gone, or was stopped.

- `id`: Its line in the email log.
- Returns False when its words are gone: a sign-in link, or given up more than two weeks ago.

**`dontSend(id: number, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Stops one that is waiting.

- `id`: Its line in the email log.
- Returns False when it isn't waiting any more: it is being sent, or went.

**`emailCameBack(e: CameBack, now?: Date, s?: Store): Promise<boolean>`**<br>
An email that was sent came back: the address doesn't take it, or somebody marked it as spam. Found by the service's own number for it; without one, the newest to that address with that subject in the last five days. Said once, on the person's activity record when a borrower has that address.

- `e`: What the service said. `via` is the plugin that sends through it.
- Returns False when no such email was sent from here, or it was said before.

**`comesBack(email: string, s?: Store): Promise<{ at: string; spam: boolean; why: string } | null>`**<br>
Whether the last email to this address came back.

- `email`: The address as it is kept now.
- Returns When it was sent, and why it came back; null when the last one stayed, or none went.

**`emailLog(o?: { limit?: number; before?: number; status?: string; bookingId?: number }, s?: Store): Promise<EmailLogRow[]>`**<br>
The email log, newest first: who and whether, never the words.

**`waitingEmail(s?: Store): Promise<{ n: number; tried: number; since: string | null; why: string }>`**<br>
How many wait, since when, and why the one tried last didn't go.

## `email.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/email.ts). Sending email (Settings → Email). Three ways, one at a time:   - SMTP from the server's environment (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_SECURITY, EMAIL_FROM):     when SMTP_HOST is set it is used and the page shows it read-only;   - SMTP typed into Settings (the password kept encrypted, secrets.ts);   - a plugin that sends email (Postmark, EmailIt), with its own key. Nothing is sent until an administrator chooses one. A send never throws: it answers ok or the reason, and is logged in email_log (who and whether, never the body). One that didn't go because the way out is down waits and is tried again (email-queue.ts). Nothing here calls out except to the server the admin set up.

**`type Security`**<br>
How the connection to the mail server is protected.

```ts
type Security = 'starttls' | 'tls' | 'none';
```

**`interface SmtpConfig`**<br>
A mail server and how to sign in to it.

```ts
interface SmtpConfig { host: string; port: number; user: string; pass: string; security: Security }
```

**`interface EmailConfig`**<br>
How mail is sent now, for the settings page. It says that there is a password, not which.

```ts
interface EmailConfig {
	/** 'off', 'smtp', or 'plugin:<id>'. */
	via: string;
	from: string;
	replyTo: string;
	/** SMTP set by the server's environment: read-only on the page. */
	fromEnv: boolean;
	smtp: Omit<SmtpConfig, 'pass'> & { hasPass: boolean };
	/** Tell a borrower by email when a booking is made for them. */
	bookingNotice: boolean;
}
```

**`emailLooksOk = isEmailAddress`**<br>
Can mail be sent to this address?

**`emailConfig(s?: Store): Promise<EmailConfig>`**<br>
Reads how mail is sent. A mail server set in the environment wins over the page.

**`interface EmailWay`**<br>
One way to send email. `cameBack` is whether it says which emails came back: null when it can't.

```ts
interface EmailWay {
  value: string;
  label: string;
  problem: string | null;
  fix?: string;
  cameBack?: boolean | null;
}
```

**`emailWays(s?: Store): Promise<EmailWay[]>`**<br>
The ways this program could send now: SMTP when a host is set, each email plugin that is on.

**`emailReady(s?: Store): Promise<boolean>`**<br>
Whether email can be sent now: a way is chosen and it is ready.

**`saveEmailSettings(f: FormData, s?: Store): Promise<{ ok: true } | { ok: false; errors: Record<string, string> }>`**<br>
Save Settings → Email. The password is kept unless a new one is typed or Remove is ticked.

- `f`: The posted form.
- Returns An error for each box that is wrong. Nothing is saved then.

**`interface EmailLook`**<br>
How the program's emails look: its color, and its logo when a mail program can fetch it from this server.

```ts
interface EmailLook { accent: string; logo?: { url: string; alt: string } }
```

**`emailHtml(program: string, text: string, look?: EmailLook): string`**<br>
The program's layout around an email's words: its logo or name on top, paragraphs, links made clickable. A link that stands alone is a button, with its address in small letters under it, so nobody presses blind and a printout works.

- `program`: Its name, said even where the logo doesn't load.
- `text`: The email in plain words, which goes with it unchanged for readers without pictures.
- `look`: The program's color and logo.
- Returns A whole HTML page.

**`smtpAgain(e: unknown, handedOver: boolean): { later?: true; unsure?: true }`**<br>
Whether an SMTP failure is worth another try. Pure.

- `e`: What the mail library threw.
- `handedOver`: The whole message had gone out before it failed.
- Returns `later`: nothing went out and it may work later (no answer, a "try again" from the server, a sign-in it refused: somebody will put that right). `unsure`: it may have been taken. Neither: the server said no to this email.

**`threwAgain(e: unknown): { later?: true; unsure?: true }`**<br>
What a plugin that sends mail threw: no connection at all is worth another try, a reply that never came is not sure.

**`smtpWords(e: unknown): string`**<br>
An SMTP failure in words a person can act on. Never the password.

**`interface SendInput`**<br>
One email to send. `kind` says what it is about, for the list of recent mail.

```ts
interface SendInput {
	to: string; subject: string; text: string; kind: string; bookingId?: number | null; attachments?: EmailAttachment[];
	/** Worth sending until then (three days when not said): after it a waiting email is given up. */
	until?: Date;
	/** It holds a link that signs somebody in: its words are kept encrypted while it waits, and never sent again by hand. */
	secret?: boolean;
	/** One try, now: a test. */
	once?: boolean;
}
```

**`ATTACH_MAX = 3`**<br>
The most attachments on one email.

**`ATTACH_BYTES = 5 * 1024 * 1024`**<br>
The most bytes in all attachments of one email.

**`cleanAttachments(list: EmailAttachment[] | undefined): EmailAttachment[] | null`**<br>
The attachments a send may carry: known types, a safe file name, at most 3 and 5 MB together; null when too many or too big.

**`deliver(input: SendInput, s?: Store): Promise<{ via: string; off?: true; r: EmailResult }>`**<br>
Hand one email to the way out Settings → Email says, once. Logs nothing and never throws.

- `input`: What to send.
- Returns How it went, and by which way (`via`). `off` when email is off.

**`sendEmail(input: SendInput, s?: Store, by?: number | null): Promise<EmailResult>`**<br>
Send one email now, the way Settings → Email says. Never throws. One that can't go now because the way out is down waits and is tried again by itself (`waiting`): the answer says so in words, and it isn't lost.

- `input`: Who to, the subject, the words, and up to three files (5 MB together).
- `by`: Whoever pressed the button: a plugin may send it from their own address (`sendAs`).
- Returns Sent, or why not. The email log has both, unless email is off.

**`emailsAbout(of: { bookingId: number } | { borrowerId: number }, limit: number, s?: Store): Promise<{ id, at, kind, to_email, subject, status, came_back, error, tries, next_at }[]>`**<br>
The emails about one booking, or those a person got: about any booking of theirs, or sent to their address about none.

- `of`: The booking or the person, and how many at most.
- Returns Newest first.

**`emailCount(s?: Store): Promise<number>`**<br>
How many emails the log has.

**`recentEmail(limit?: number, s?: Store): Promise<{ id, at, kind, to_email, subject, via, status, came_back, error, tries, next_at, again }[]>`**<br>
The last emails: the ones still waiting, then the rest, newest first.

**`bookingMadeEmail(bookingId: number, s?: Store): Promise<void>`**<br>
Tell a borrower their booking is made, when Settings → Email says to and they have an address.

- `bookingId`: The booking.

## `figures.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/figures.ts). The reports, worked out ([opencinecheck.com/docs/plugins/dashboards](/docs/plugins/dashboards)): every installed plugin's figures, dimensions and reports together with the program's own, what one member of staff may see of them, and one report, figure or list by something over some days. The pages, the API, dashboards, targets, alerts and workflows all ask here, so a number is the same everywhere.

**`daysOf(ask: ReportAsk, now: Date, zone: string): Days`**<br>
Which days a report counts, and which it is held against. Days that aren't over are held against the same number of days, up to the same time of day: half a month beside a whole one always looks like a drop.

- `ask`: What was asked for. Anything unreadable is the last 30 days.
- `now`: The time.
- `zone`: The program's time zone.
- Returns The days as moments and in words.

**`staffReports(staffId: number | null, s?: Store, now?: Date, key?: (permission: string) => boolean): Promise<StaffReports | null>`**<br>
The reports as one member of staff may see them.

- `staffId`: Whose rights, or null for a program's key that was given all of them.
- `now`: The time, for a test or a report of an earlier moment.
- `key`: For a program's key: whether it was given a right that a plugin keeps to administrators. Without it, it wasn't.
- Returns Null when they left, or their role can't see reports.

## `file-response.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/file-response.ts). How a plugin's file goes to the browser: text (CSV, JSON, XML, an iCalendar feed), a PDF or a picture. A PDF may open in the browser's viewer (`inline`) when asked and a picture always does; everything else downloads. The type is from a fixed list, never what a plugin says.

**`pdfResponse(pdf: Uint8Array, name: string): Response`**<br>
A PDF the program itself made, open in the browser's own viewer to print from. Nothing keeps a copy on the way.

- `name`: The name it is saved under.

**`fileResponse(out: PluginFileOut, name: string, inline?: boolean): Response`**<br>
Answers with a plugin's file. Only the types named above go out as they are; anything else goes out as plain text, so a plugin can't serve a page or a script from this site.

- `out`: What the plugin answered: the file and its type.
- `name`: The name it is saved under.
- `inline`: Show it in the browser (a PDF, a picture) and don't save it.
- Returns The answer, with headers that keep a browser from guessing another type.

## `find-setting.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/find-setting.ts). What "Find a setting" on Settings, and Find anywhere (Ctrl K), look through: the core's pages and what is on them, every automatic email, every installed plugin's settings and pages, and the plugins that could be installed. All in the site's own words, each only for somebody who may open it.

**`MOST_FOUND = 20`**<br>
How many matches one search shows.

**`findSetting(typed: string, who: Who, terms: Terms, s?: Store): Promise<{ found: Pick<Findable, 'label' | 'where' | 'href'>[]; all: number }>`**<br>
Finds settings and pages by what somebody types.

- `typed`: The words typed.
- `who`: Who asks: they are shown only what they may open.
- `terms`: The site's words for a person, a booking and the rest.
- Returns The best matches, and how many there were in all.

## `find.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/find.ts). "Find" (the box above the areas, Ctrl K): one box for a page, a person, gear, a booking's number, a label, a setting or a guide. It only reads, and gives only what this person may open.

**`interface Found`**<br>
One thing found: its name, a line about it, and where it is.

```ts
interface Found {
  label: string;
  note: string;
  href: string;
  icon: string;
  /** The area it belongs to, for its color. */
  area?: AreaKey;
}
```

**`interface FoundGroup`**<br>
What was found, under the kind of thing it is.

```ts
interface FoundGroup { key: string; label: string; rows: Found[] }
```

**`FIND_MOST = 6`**<br>
How many of one kind are shown.

**`find(typed: string, who: Looker | null, s?: Store): Promise<{ exact: string | null; groups: FoundGroup[] }>`**<br>
Looks for what somebody typed.

- `typed`: A few words, a label's code, or a booking's number.
- `who`: Who is asking.
- Returns The kinds that have something. `exact` is where a whole code or number leads, straight away.

## `forms.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/forms.ts). Small helpers for reading form posts.

**`text(f: FormData, k: string, max?: number): string`**<br>
A form's field as trimmed text. Cut at `max` and never refused: the page's own check says when something is wrong.

**`int(f: FormData, k: string): number | null`**<br>
A form's field as a whole number, or null when it isn't one.

Also passes on `emailOk` from `../email-address.ts`.

## `free-days.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/free-days.ts). "Is it free next week?": how many of a model or kit model are free on each day, and which bookings hold the rest. It asks the same question a booking is checked with (freeBetween), so the days and the booking never disagree.

**`DAYS_SHOWN = 14`**<br>
How many days the pages show at once, and how far ahead they go.

**`DAYS_AHEAD = 370`**<br>
How many days the pages show at once, and how far ahead they go.

**`interface FreeDay`**<br>
A day and the fewest free at any time in it.

```ts
interface FreeDay { date: string; free: number }
```

**`freeDays(t: Target, from: Date, days: number, s?: Store, now?: Date): Promise<FreeDay[]>`**<br>
The fewest free on each day.

- `t`: The model, option or kit model.
- `from`: Any time on the first day. Home counts from now on.
- `days`: How many days.
- Returns A day each, in order. Dates are in the program's zone.

**`interface FreeView`**<br>
What the "Free" card of a gear page shows.

```ts
interface FreeView {
	from: string; days: FreeDay[]; holders: Holder[]; more: number; earlier: string | null; later: string | null; option: number | null;
	of: number
}
```

**`freeView(t: Target, url: URL, options?: number[], s?: Store, now?: Date): Promise<FreeView>`**<br>
The card's two weeks, from the day in the address.

- `t`: The model or kit model.
- `url`: The page's address: `?free` is the first day, `?free_option` one option of the model.
- `options`: The model's options, so only one of them can be asked for.
- Returns The days, who holds it in them (the first ten bookings, and how many more), and the weeks beside them.

## `free-now.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/free-now.ts). What is free, now and between two times: what is in service, less what is out, promised or set aside. Reads only. One of the parts of custody.ts, which everything else imports from.

**`type Target`**<br>
What a line asks for: a model (with one of its options, or `optionId` null/left out for any option), or a kit model. Calls from before options (no `optionId`) mean "any option", which for a model without options is all of it.

```ts
type Target = { modelId: number; optionId?: number | null } | { kitModelId: number };
```

**`isModel(t: Target): t is { modelId: number; optionId?: number | null }`**<br>
Whether a line asks for a model, not a kit.

**`optOf(t: Target): number | null`**<br>
The option a line asks for; null for any.

**`class Refusal`**<br>
A booking refused in words. `field`: the time it is about (a plugin's opening hours), for the form to mark.

**`interface RuleRefusal`**<br>
One rule that refused a booking: which (a core rule's name or a plugin's), and what it said.

```ts
interface RuleRefusal {
  source: string;
  message: string;
  field?: 'pickup' | 'return' | 'gear';
  /** A plugin whose check failed: never allowed once. */
  failed?: true;
}
```

**`interface ModelStock`**<br>
How a model is kept ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)): each piece labeled, or counted; its options and their group's name.

```ts
interface ModelStock {
  id: number;
  name: string;
  tracking: 'serial' | 'bulk';
  label: string;
  options: number;
  code: string | null;
}
```

**`modelStock(modelId: number, s?: Store): Promise<ModelStock | undefined>`**<br>
How a model is kept: each with a label or by count, and whether it has options.

**`interface Lot`**<br>
Stock lent to a labeled model for a time (plugins' `stockSupply`, [src/lib/plugin-api.md](/docs/developers/plugin-contract) "Stock lent for a time"): each lot is a bucket of its own (`-key`) standing in for its option (`kin`). `count` is what of it counts now: units not arrived yet, plus its items that are in service and loose. `items` maps each of its live items to the bucket the item would otherwise be counted in. Counted models are never lent. No plugin lending: [].

```ts
interface Lot {
  bucket: number;
  kin: number;
  count: number;
  start: Date;
  end: Date;
  items: Map<number, number>;
}
```

**`lotsOf(modelId: number, s?: Store): Promise<Lot[]>`**<br>
Gear that is here only for some of the time, such as a subrental, as the count needs to see it.

- `modelId`: A model.
- Returns One for each lot, with its times. Empty for counted stock, and when none of it is here for a time only.

**`lotHolds(lots: Lot[]): StockDemand[]`**<br>
A lot held outside its dates, as two demands fixed to its bucket: only a line wholly inside the dates can take it.

**`bucketOfItem(itemId: number, modelId: number, optionId: number | null, s?: Store): Promise<number>`**<br>
The bucket an item counts in: its lot's when it is lent, else its option's.

**`capsOf(modelId: number, s?: Store): Promise<Caps>`**<br>
In service per bucket (an option's id, or NO_OPTION): loose in-service items, or what is counted on hand less what is in repair. Every option of the model is listed, with 0 when it has none. Stock lent for a time is in buckets of its own (lotsOf), with `caps[KIN]` saying what each stands in for.

- `modelId`: A model counted by number or by label.
- Returns How many by bucket. Empty for a model that isn't there.

**`stockDemands(modelId: number, s?: Store, now?: Date, gap?: number): Promise<StockDemand[]>`**<br>
Every live line of a model, as what it still holds (booked less what came back), its option and what of it is out now, by bucket.

- `modelId`: A model counted by number or by label.
- `gap`: Minutes each keeps free after it comes back.
- Returns Late gear counts as held until it is back.

**`capacityOf(t: Target, s?: Store): Promise<number>`**<br>
In-service units: loose items of a model (items inside a kit go out with the kit), what is counted on hand less repairs, or in-service kits. With an option: that option's.

**`pastDue<D extends { qty: number; end: Date; out?: boolean }>(d: D, gone: number, now: Date): D[]`**<br>
A line of a booking past its return time is two things: what is out holds until it is back; what never left the shelf held it for the booking's own dates only (nothing more goes out on a booking that is past due).

**`demandsFor(t: Target, start: Date, end: Date, s?: Store, now?: Date, gap?: number): Promise<Demand[]>`**<br>
Lines of live bookings that could overlap [start, end). Overdue gear still out counts until it is back.

**`overdueHolders(t: Target, now?: Date, s?: Store): Promise<Array<{ booking_id: number; borrower: string }>>`**<br>
Bookings past their return time with some of this target still out (they hold it until it is checked in).

**`availableFor(t: Target, start: Date, end: Date, opts?: FreeOptions, s?: Store): Promise<number>`**<br>
How many of something are free from `start` to `end`. Everything that shows or promises a number asks this, so the page and the booking never disagree.

- `t`: The model, option or kit model.
- `start`: From when.
- `end`: Until when.
- `opts`: What to leave out of the count, for a page that changes a booking and must not count it twice.
- Returns 0 for something that isn't there.

**`interface FreeOptions`**<br>
What `availableFor` may be told.

```ts
interface FreeOptions {
	gap?: number; excludeBookingId?: number; excludeLineId?: number; now?: Date; borrowerId?: number; extra?: StockDemand[]
}
```

**`freeBetween(t: Target, from: Date, to: Date, opts?: FreeOptions, s?: Store): Promise<(start: Date, end: Date) => Promise<number>>`**<br>
The same answer for many times inside one span (each day of two weeks), with the stock and the bookings read once.

- `t`: The model, option or kit model.
- `from`: Where the span starts.
- `to`: Where it ends.
- `opts`: As for `availableFor`.
- Returns A question to ask for each start and end inside the span.

**`interface Holder`**<br>
One live booking that holds some of a model or a kit model.

```ts
interface Holder {
  id: number;
  borrower: string;
  qty: number;
  pickup_at: string;
  return_at: string;
  late: boolean;
}
```

**`holdersBetween(t: Target, from: Date, to: Date, s?: Store, now?: Date): Promise<Holder[]>`**<br>
Who holds some of it between two times: booked for them, or out and not back.

- `t`: The model, option or kit model.
- `from`: From when.
- `to`: Until when.
- Returns The live bookings, the earliest first, each with how many it holds.

**`interface LineInput`**<br>
Something to book, and how many.

```ts
interface LineInput {
	target: Target;
	qty: number;
}
```

**`openSets(chosen: Array<{ id: number; qty: number }>, s?: Store): Promise<{ id: number; qty: number; name: string; parts: GearSetPart[]; lines: LineInput[]; }[]>`**<br>
Gear sets chosen on a booking (a package), as the gear in them, or a refusal in words when one isn't offered any more.

- Throws Refusal, with words for the page, when one isn’t offered any more.

**`closerThan(after: (t: Target) => Promise<number>, now?: Date, s?: Store): Promise<number[]>`**<br>
Bookings that are closer together than a new time between bookings would allow, counted before it is saved.

- `after`: What the time would be for a model or kit type.
- Returns Their numbers. They stay as they are: only new bookings and changes keep the time.

**`freeFromNow(t: Target, s?: Store, now?: Date): Promise<number>`**<br>
What is free for a target over every live booking of it, from the earliest live pickup (or now) on.

## `gear-changes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/gear-changes.ts). Changes to gear that took several forms before: a new piece in an old one's place, a kit taken apart, pieces moved to another model. Each is one step that is done whole or not at all, by the same rules as the forms: nothing that is out changes, and no booking ahead is left short.

**`REPLACE_WHY: { readonly retired: 'It is worn out or broken'; readonly lost: 'It is lost'; }`**<br>
Why the old piece goes: it is worn out or broken, or nobody can find it.

**`type GearChange`**<br>
What a change to gear answers: a sentence for the page, and which box it is about when it was refused.

```ts
type GearChange<T =
  | object> = ({ ok: true; message: string } & T)
  | { ok: false; message: string; field?: string };
```

**`replaceItem(o: { itemId: number; why: keyof typeof REPLACE_WHY; serial?: string }, staffId: number | null, s?: Store): Promise<GearChange<{ id: number; code: string }>>`**<br>
Puts a new piece in an old one's place: the same model, option, location and kit. The old one is retired or lost and keeps its history; each says in its notes which the other is. The new one has a label of its own to print.

- `o`: `itemId`, the old piece; `why` it goes; the new one's `serial`, if it has one.
- `staffId`: Who does it, for the activity log.
- Returns The new piece, or why not.

**`breakUpKit(kitId: number, staffId: number | null, s?: Store): Promise<GearChange<{ pieces: number }>>`**<br>
Takes a kit apart: every piece is a loose item again, and the kit is retired. Refused while it is out or set aside, and while bookings ahead need it.

- `kitId`: The kit.
- `staffId`: Who does it, for the activity log.
- Returns How many pieces are loose now, or why not.

**`putInKit(o: { kitId: number; itemId: number; move?: boolean }, staffId: number | null, s?: Store): Promise<GearChange | { ok: false; message: string; inKit: { id: number; name: string } }>`**<br>
Puts a piece in a kit, out of the kit it is in when `move` says so. Refused while either kit or the piece is out, and when bookings ahead need the piece loose, or need the kit it would leave empty.

- `o`: The kit, the piece, and `move`: take it out of another kit first.
- `staffId`: Who does it, for the activity log.
- Returns What to say. `inKit`: it is in this other kit, so ask before moving it.

**`takeOutOfKit(o: { kitId: number; itemId: number }, staffId: number | null, s?: Store): Promise<GearChange>`**<br>
Takes a piece out of its kit: it is a loose item again. Refused while the kit is out, and when it is the last thing in a kit that bookings ahead need.

- `o`: The kit, and the piece in it.
- `staffId`: Who does it, for the activity log.
- Returns What to say. A piece that isn't in the kit is out of it already.

**`moveToModel(o: { itemIds: number[]; modelId: number }, staffId: number | null, s?: Store): Promise<GearChange<{ moved: number }>>`**<br>
Moves pieces to another model, for gear that was put in under the wrong name. Codes, labels, history and kit stay. An option comes along when the other model has one of the same name. All of them or none.

- `o`: The pieces, and the model they really are.
- `staffId`: Who does it, for the activity log.
- Returns How many moved, or why none did.

## `gear-groups.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/gear-groups.ts). Which group a piece of gear is listed under on lists, invoices and agreements (Settings → Documents, "Group gear by"): its category, where it is kept, or a field the program added itself (Department). One answer for every list, so plugins ask it (`core.gearGroups`) and never look into categories, locations or custom fields for it.

**`interface GearThing`**<br>
A piece of gear to find the group of: a model or a kit model as booked, or an item or a kit as handed over.

```ts
interface GearThing {
  modelId?: number | null;
  kitModelId?: number | null;
  itemId?: number | null;
  kitId?: number | null;
}
```

**`interface GroupChoice`**<br>
One way to group, for the menu.

```ts
interface GroupChoice { value: string; label: string; hint?: string }
```

**`groupChoices(s?: Store): Promise<GroupChoice[]>`**<br>
The ways to group: nothing, the category, the location, and each text or list field added to gear. A field of the same name on models, items and kit models is one choice.

**`groupBy(s?: Store): Promise<GroupChoice>`**<br>
What gear is grouped by now. A field that was removed since counts as the category.

**`setGroupBy(value: string, s?: Store): Promise<boolean>`**<br>
Saves the way to group.

- Returns false when it isn't one of the choices.

**`groupGaps(s?: Store): Promise<{ label: string; without: number; of: number; on: 'models' | 'items' } | null>`**<br>
How many items say nothing in what gear is grouped by: they are listed last, under "No department".

- Returns The items without it and all of them, with the name of what is missing and the list to fill it in on; null when gear isn't grouped.

**`ungrouped(s?: Store): Promise<{ label: string; items: number[]; models: number[]; of: number; on: 'models' | 'items' } | null>`**<br>
The items that say nothing in what gear is grouped by, and their models: what `?missing=group` shows on the lists.

- Returns Which they are, the name of what is missing, and where it is filled in; null when gear isn't grouped.

**`missingGroup(url: Pick<URL, 'searchParams'>, s?: Store): Promise<null | { label, items, models }>`**<br>
`?missing=group` on the items and the models list: what to keep, as a condition on an id.

- `url`: The page's address.
- Returns The name of what is missing and the two conditions; null when the list isn't asked for it, or gear isn't grouped.

**`groupsInvoices(s?: Store): Promise<boolean>`**<br>
Whether invoices, quotes and contracts are grouped too. Yes until somebody says no.

**`setGroupsInvoices(yes: boolean, s?: Store): Promise<void>`**<br>
Saves that.

**`gearGroups(things: GearThing[], s?: Store, on?: 'list' | 'invoice'): Promise<GearGroup[]>`**<br>
The group of each piece of gear, in the order asked. A kit goes by its own field, else by its main item, else by what most of its pieces are (as many of two things: the one put in first); a model that is grouped by something its items have, by what most of its items say.

- `things`: The gear.
- `on`: What it is for: a paper with prices on it may be left ungrouped.
- Returns One group each: an empty name when gear isn't grouped, “No location” (or whatever it is grouped by) for gear with nothing in the field, “Other” on an invoice.

## `gear-list.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/gear-list.ts). The program's own public list of gear at /gear ([opencinecheck.com/docs/settings/home-page](/docs/settings/home-page)), for one without a shop: names and pictures by kind, never how many there are, where they are or who has them. Off until an administrator turns it on. A plugin that has /gear for its own page (a shop) comes first, and this steps aside.

**`interface PublicGear`**<br>
A line of the public gear list: what it is, never how many there are.

```ts
interface PublicGear {
  key: string;
  name: string;
  kind: string;
  kindName: string;
  picture: { src: string; w: number; h: number } | null;
}
```

**`SETS = 'sets'`**<br>
The kind every set of gear is listed under.

**`publicGear(s?: Store): Promise<PublicGear[]>`**<br>
What the program has at least one of, by kind and name; kits last.

- Returns No codes, no serial numbers, no names of people: anyone may read it.

**`favorites(gear: PublicGear[], s?: Store): Promise<NonNullable<PublicGear['picture']>[]>`**<br>
The pictures of what is borrowed most, first: what a visitor is likely to have come for. The rest follow as listed.

**`kindsOf(gear: PublicGear[]): Array<{ value: string; label: string; picture: PublicGear['picture'] }>`**<br>
Each kind once, in the list's order, with a picture from it when it has one.

**`findGear(gear: PublicGear[], q: string, kind: string): PublicGear[]`**<br>
What was asked for: every word typed is in its name or its kind's.

## `gear-lists.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/gear-lists.ts). The lists a counter works from, for one booking: the pull list (what to get ready and where it lives), the checkout list (every piece that went out, for the person who takes it) and the still-out list (what is not back yet), and all of what is booked, which an agreement is signed for. As data, so the PDF, the API and an email say the same; `listSpec` turns one into a document for the one PDF drawer.  Nothing about a person beyond their name is on them, and no note, strike or hold: the checkout and still-out lists are handed over.

**`type ListKind`**<br>
Which list: what to get ready, what went out, what is still out, or all of what is booked.

```ts
type ListKind = BookingList['kind'];
```

**`LIST_KINDS = ['pull', 'out', 'due', 'booked']`**<br>
The kinds, in the order a booking goes through them.

**`LIST_NAMES: Record<ListKind, string>`**<br>
What each list is called.

**`type ListPiece`**<br>
A piece inside a kit.

```ts
type ListPiece = BookingListPiece;
```

**`type ListRow`**<br>
One line of a list.

```ts
type ListRow = BookingListRow;
```

**`type GearList`**<br>
A list for one booking.

```ts
type GearList = BookingList;
```

**`listValues(s?: Store): Promise<boolean>`**<br>
Whether lists show what gear is worth. Yes until somebody says no.

**`setListValues(yes: boolean, s?: Store): Promise<void>`**<br>
Saves that.

**`gearList(bookingId: number, kind: ListKind, o?: { now?: Date }, s?: Store): Promise<GearList | null>`**<br>
One of a booking's lists.

- `bookingId`: The booking.
- `kind`: Which list.
- `o`: `now` for a test.
- Returns The list, with no groups when there is nothing on it, or null when there is no such booking.

**`lateWords(returnAt: string, now: Date): string`**<br>
"3 days late", or "Late" on the day it was due.

**`nothingOn: Record<ListKind, string>`**<br>
What a list says when there is nothing on it.

**`listTable(list: GearList, currency: string, o?: { boxes?: boolean }): DocumentTable`**<br>
The table of a list, for a document: a box to tick, how many, what it is, then where it lives or its code, serial and value.

- `list`: The list.
- `currency`: What values are written in, like USD.
- `o`: `boxes` false for a table that is read, not worked through (an agreement).
- Returns The columns this list needs, its rows under their groups, and the sums.

**`listSpec(list: GearList, o: { terms: Terms; currency: string; now: Date; url?: string }): DocumentSpec`**<br>
A list as a document.

- `list`: The list.
- `o`: The program's words and currency, when it is printed, and the booking's address for a code to scan.
- Returns What the PDF is drawn from. An empty list says so in words.

**`currencyNow(s?: Store): Promise<string>`**<br>
The currency values are written in: the one an installed plugin keeps prices in, else dollars, as in the catalog.

**`listPdf(list: GearList, o?: { now?: Date; url?: string }, s?: Store): Promise<{ ok: true; pdf: Uint8Array; filename: string } | { ok: false; message: string }>`**<br>
A list as a PDF, with the program's letterhead.

- `list`: The list.
- `o`: `now` for a test; `url` is the booking's address, printed as a code to scan.
- Returns The file and what to call it, or why it couldn't be made.

**`PULLS_MAX = 60`**<br>
The most pull lists in one file.

**`pullListsPdf(day: Date, o?: { now?: Date; origin?: string }, s?: Store): Promise<{ ok: true; pdf: Uint8Array | null; lists: number; left: number } | { ok: false; message: string }>`**<br>
The pull list of everybody who still has gear to pick up on a day, as one file, in the order they come.

- `day`: Any moment of the day.
- `o`: `now` for a test; `origin` is the site's address, for the code to scan on each.
- Returns The file, how many lists are in it and how many didn't fit; no file when nobody comes; or why it couldn't be made.

## `gear-narrow.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/gear-narrow.ts). What the Items and Models lists show, from what their address asks for (a search, a category, a location, a field of your own, an order). One place, because two things read it: the page that draws the list, and "Change all that match", which must change exactly the rows the list means and no others.

**`orderOf(p: URLSearchParams, orders: Record<string, RawBuilder<unknown>>, usual: RawBuilder<unknown>): { sort: string; order: RawBuilder<unknown>; }`**<br>
The order asked for: `sort=location`, or `sort=-location` for the other way round. Anything else is the usual order.

- `orders`: What can be sorted by, each with its expression.
- `usual`: What rows with the same value go by, and the order of the list when nothing is asked.

**`itemsLike(p: URLSearchParams, now: Date, s?: Store): Promise<{ narrow, sort, order, q, status, missing, from, where, anyStatus }>`**<br>
The Items list an address asks for.

- `p`: The address's parameters: `q`, `status`, `location`, `category`, `kit` (`in` or `loose`), `missing`, a field's own name, and `sort`.
- Returns The tables to read (`from`), which rows (`where`; `anyStatus` leaves the status out, for the counts), their order, and what the filter menu offers.

**`modelsLike(p: URLSearchParams, s?: Store): Promise<{ narrow, sort, order, q, missing, categories, from, where }>`**<br>
The Models list an address asks for. The columns it can sort by are the list's own (`in_service`, `in_kits`, `out`), so its query must select them.

- `p`: The address's parameters: `q`, `category`, `location` (of counted stock), `tracking` (`serial` or `bulk`), `missing`, a field's own name, and `sort`.
- Returns The same as `itemsLike`, with the categories there are.

**`kitsLike(p: URLSearchParams, s?: Store): Promise<{ narrow, sort, order, q, category, from, where }>`**<br>
The Kits list an address asks for.

- `p`: The address's parameters: `q`, `kind` (a kit model), `category`, `location`, `status`, `where` (`in` or `out`), and `sort`.
- Returns The same as `itemsLike`, with the category's expression. Its order may name the list's own columns (how many items, the place, who has it, the category), so its query must select them.

**`kitModelsLike(p: URLSearchParams, s?: Store): Promise<{ narrow, sort, order, q, from, where }>`**<br>
The Kit models list an address asks for. Its columns (`category`, `kits`, `in_service`, `booked`) are ones its query must select.

- `p`: The address's parameters: `q`, `category`, a field's own name, and `sort`.
- Returns The same as `itemsLike`.

**`peopleLike(p: URLSearchParams, group: string, s?: Store): Promise<{ narrow, sort, order, q, groups, out, from, where }>`**<br>
The list of people an address asks for. A student ID is never looked for: an address is kept in a browser's history.

- `p`: The address's parameters: `q`, `group`, `gear` (`out` or `none`), a field's own name, and `sort`.
- `group`: What a class or group is called here.
- Returns The same as `itemsLike`. Its list must select `out`.

**`ALL_MAX = 500`**<br>
The most that "all that match" changes in one press: more is a job for a spreadsheet, which can be looked over first.

**`meantIds(kind: 'item' | 'model', f: FormData, ticked: number[], now?: Date, s?: Store): Promise<{ ids: number[] } | { problem: string }>`**<br>
The rows a "change them" form means: the ones ticked, or, when the list's own address came with it (`matching`), every row that list holds, whether it was drawn or not.

- `ticked`: The ticked ones, read already.
- Returns The ids, or what to say when there are too many of them.

## `gear-records.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/gear-records.ts). Adding gear and changing what a model or a kit is called: the same rules for the staff pages, the API and a workflow.

**`MAKE_MAX = { serial: 200, bulk: 100_000 } as const`**<br>
The most items made in one go, and the most a counted model starts with.

**`makeModel(x: { name: string; category?: string; tracking?: 'serial' | 'bulk'; count?: number }, staffId: number | null, s?: Store): Promise<GearSaved>`**<br>
Add a model, and the pieces of it.

- `x`: Its name, its category by name (made when it is new), how it is tracked and how many there are.
- Returns The new model's id.

**`modelNameProblem(name: string, id?: number | null, s?: Store): Promise<string | null>`**<br>
Why a model can't be called this, or null. `id` is the model that has the name already, when there is one.

**`changeModel(id: number, x: { name?: string; category?: string; description?: string; location?: string }, staffId: number | null, s?: Store): Promise<GearSaved>`**<br>
Change a model's name, category, description or place; what is left out stays.

- `id`: The model.
- `x`: What changes. An empty category or location leaves it with none. Only counted stock has a location of its own: a labeled piece says where it is itself.
- Returns The model's id.

**`addPieces(id: number, x: { count?: number; serials?: string[]; optionId?: number | null; codes?: string[] }, staffId: number | null, s?: Store): Promise<{ ok: true; ids: number[] } | { ok: false; field: string; message: string }>`**<br>
Add pieces to a model whose items each have a label. Their labels go on the print list.

- `id`: The model.
- `x`: How many, or a serial number for each; and which of the model's options they are. `codes` are blank labels that are on them already, one for each.
- Returns The ids of the new items.

**`makeKit(x: { name: string; kind?: string; code?: string }, staffId: number | null, s?: Store): Promise<GearSaved>`**<br>
Make an empty kit. Its label goes on the print list.

- `x`: Its name, and what kind of kit it is (worked out from the name when left out: “Camera kit 3” is a Camera kit); `code` is the blank label that is on it already.
- Returns The new kit's id.

**`changeKit(id: number, x: { name?: string; status?: 'in_service' | 'maintenance' | 'retired' | 'lost'; location?: string }, staffId: number | null, s?: Store): Promise<GearSaved>`**<br>
Change a kit's name, its status or where it is kept; what is left out stays.

- `id`: The kit.
- `x`: What changes. One that is out, or that a booking needs, can't be taken out of service. A kit is where its pieces are, so its location is put on every piece in it; empty leaves them with none.
- Returns The kit's id.

## `guides.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/guides.ts). The guides as the app shows them: src/lib/guides, built into the app, so they are there without the internet.

**`guideOf(id: string): (Guide & { title: string; blocks: MdBlock[] }) | null`**<br>
One guide, read.

**`interface GuideHit`**<br>
One place in a guide that has the words.

```ts
interface GuideHit { guide: string; heading: string; href: string; text: string }
```

**`searchGuides(typed: string, most?: number): GuideHit[]`**<br>
Looks for words in every guide.

- `typed`: What was typed. Every word has to be there.
- `most`: How many places to give at most.
- Returns Places with the words in their heading first, each with the words around the first one.

## `hand-over.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/hand-over.ts). Gear passed straight to somebody else, without coming back to the counter in between. One of the parts of custody.ts.

**`freeToHandOver(bookingId: number, limit?: number, s?: Store): Promise<Record<number, { codes: Array<{ code: string; note: string }>; more: number }>>`**<br>
Pieces that could be handed over on each line of a booking now without a scan, for when the labels aren't printed yet or one won't scan: per labeled-model line, items of its model (and option, when the line names one) in service, not in a kit, not out and not waiting on this booking; per kit line, its kits in service with nothing out. Up to `limit` codes a line, and how many more. Handing one over goes through scanOut with its code, every check included.

- `bookingId`: The booking being handed over.
- `limit`: How many codes to name on a line.
- Returns By the line's id. A line with nothing to offer isn't there.

**`transferBooking(bookingId: number, toBorrowerId: number, staffId: number | null, s?: Store): Promise<{ ok: boolean; message: string; action?: { label: string; href: string } }>`**<br>
Pass a live booking, and whatever is out on it, to another borrower (the handoff plugin, after approval). Nothing about the gear changes, so availability can't change; a checkout agreement signed by the first borrower stops counting (the agreement plugins key their signature to the borrower).

- `bookingId`: The booking.
- `toBorrowerId`: Who has it from now on.
- Returns What to say. `action` is a plugin's link to what has to happen first.

**`interface GivenOver`**<br>
What a hand-over of some of a booking came to.

```ts
interface GivenOver {
  ok: boolean;
  message: string;
  /** The new booking. */
  bookingId?: number;
  /** What has to happen first ("Sign now"). */
  action?: { label: string; href: string };
}
```

**`handOverSome(bookingId: number, toBorrowerId: number, codes: string[], staffId: number | null, now?: Date, s?: Store): Promise<GivenOver>`**<br>
Hand some of what is out on a booking straight to another borrower: it is back from the first at this moment, by hand and said so, and goes out on a new booking of the other's, due when the first was. All of it, or none. The new booking is made like any other: the rules, holds and signatures of whoever takes it are asked, and when they still have to sign the gear waits for that on the new booking.

- `bookingId`: The booking it is out on.
- `toBorrowerId`: Who takes it.
- `codes`: The labels of what goes: items, and whole kits by the kit's own label. Counted stock can't be named here.
- Returns What to say, and the new booking.
- Throws What the database throws; a refusal is an answer.

## `item-codes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/item-codes.ts). The other codes of an item or a kit ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins), step 6): what it also scans as besides its own label, such as a maker's barcode, an old label from another system, or the number in an NFC or RFID tag (`kind`). Each is one thing's only, and no item, kit, counted model or option has it as its own code. Kept as the scanner reads them (normalizeScan: upper case).  A tag's number is written differently by different readers (src/lib/tag-number.ts). An exact code always wins; only then is a scan matched as another way of writing a tag. A code that would be another writing of a tag on something else is refused when it is added, so one tag never means two things.

**`MAX_OTHER_CODES = 10`**<br>
The most other codes one item or kit can have.

**`type CodeKind`**<br>
'' is a printed code of any sort.

```ts
type CodeKind = '' | 'nfc' | 'rfid';
```

**`CODE_KINDS = ['', 'nfc', 'rfid']`**<br>
A printed code, a tag that is tapped, or one read from a distance.

**`type Owner`**<br>
What a code is on: an item or a kit.

```ts
type Owner = { itemId: number } | { kitId: number };
```

**`interface OtherCode`**<br>
One of those codes.

```ts
interface OtherCode { code: string; kind: CodeKind; added_at: string | null }
```

**`readCode(written: string): { code: string; kind: CodeKind; /** The word before it said so. */ said: boolean }`**<br>
A code as a box, a sheet or a program writes it. Where the number alone doesn't say it is a tag's, or which kind, a word before it does: `rfid:000000000000000000001234`. One way in for all of them, so a tag's number has one shape and its kind however it came.

**`writeCode(c: { code: string; kind: string }): string`**<br>
A code as a sheet and a form write it, with `NFC:` or `RFID:` in front where the number alone doesn't say what it is.

**`parseCodes(text: string, had?: string[]): string[]`**<br>
The codes in a box or cell, each as writeCode writes it: split at commas, semicolons or spaces, read as a scanner reads them, each once. A tag's number written in pairs or fours with spaces (04 A2 2B 6A) is one code, when a letter, a word before it or a group that comes back (3014 0000 0000 …) shows it is one: codes in a list never repeat. With the codes the record `had`, one that comes without its word keeps it.

- `text`: What was typed or pasted.
- `had`: The codes the record has now.
- Returns The codes, ready to store.

**`codesText(codes: string[]): string`**<br>
How a list of codes is written back (a page's box, a sheet's cell).

**`codeHolder(code: string, kind?: CodeKind, except?: Owner | null, s?: Store): Promise<{ what: string; mine: boolean; code: string } | null>`**<br>
What already has this code, in any way of writing it, or null when it is free. A record's own label counts by its exact text, and by its other writings only against a tag.

**`codesProblem(codes: string[], o: Owner | null, s?: Store, word?: string): Promise<string | null>`**<br>
What is wrong with these codes for this item or kit (null for a new one), or null when they can be its other codes.

**`otherCodesProblem(codes: string[], itemId: number | null, s?: Store): Promise<string | null>`**<br>
Why an item can't have these codes, or null. No two things may answer to one label.

- `itemId`: The item being changed, or null for a new one.

**`codesOf(o: Owner, s?: Store): Promise<OtherCode[]>`**<br>
The other codes of an item or a kit, in the order they were given.

**`otherCodes(itemId: number, s?: Store): Promise<string[]>`**<br>
An item's other codes.

**`otherCodesOf(itemIds: number[], s?: Store): Promise<Map<number, string[]>>`**<br>
The other codes of many items at once, by item id.

**`allOtherCodes(s?: Store): Promise<Map<number, string[]>>`**<br>
Every item's other codes in one go, for lists and exports.

**`allKitCodes(s?: Store): Promise<Map<number, string[]>>`**<br>
The same for kits.

**`setCodes(o: Owner, codes: string[], s?: Store, before?: boolean): Promise<void>`**<br>
Replaces the other codes of an item or a kit. Check them with codesProblem first. One that stays keeps what it is (a tag) and when it was added, unless this puts back what was `before`; a new one that can only be a tag's number is a tag, wherever it was written. The record is marked as changed, for a program that keeps a copy.

- `o`: The item or kit.
- `codes`: All its other codes, as `readCode` reads them; one left out is taken off.
- `before`: Puts back what was there before, so a code says for itself whether it is a tag.

**`setOtherCodes(itemId: number, codes: string[], s?: Store): Promise<void>`**<br>
Sets an item's other codes to exactly these.

**`type Added`**<br>
The code as it was kept, or why it wasn't.

```ts
type Added =
  | { ok: true; code: string; /** It was on this already. */ already: boolean }
  | { ok: false; message: string; /** Whose it is, when that is why. */ holder?: string };
```

**`addCode(o: Owner, raw: string, said: CodeKind, staffId: number | null, s?: Store): Promise<Added>`**<br>
Add one code to an item or a kit: a tag held to a reader, a barcode scanned.

- `o`: The item or kit.
- `raw`: What the reader or scanner typed.
- `said`: A tag of this kind, or an empty text when nobody said.
- Returns The code as stored, and `already` when it was there; or why not, naming what has it.

**`removeCode(o: Owner, code: string, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Take one code off an item or a kit. False when it wasn't on it.

**`resolveCode(code: string, s?: Store): Promise<string>`**<br>
What a scan means: the own code of the item or kit that has it as another code, else the scan as it was.

**`tagOn(raw: string, s?: Store): Promise<{ found: 'item' | 'kit'; id: number; code: string; tag: 'nfc' | 'rfid' } | null>`**<br>
What this scan is a tag of, or null: a label, a printed code, or a number that is on nothing. A label's own text wins.

**`readScan(raw: string, s?: Store): Promise<string>`**<br>
What a scan stands for: the item's or kit's own code. Labels, other codes, links and tags all end here, so the rest of the program only knows one code for a thing.

- `raw`: What the scanner typed or the tag gave.
- Returns That code, or what was scanned, tidied, when nothing has it.

## `item-edit.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/item-edit.ts). Saving part of an item. Its page shows the facts in sections, each with its own Edit; a section's form carries only that section's boxes, so only those are written and the rest of the record stays as it was. Everything is checked before anything is written.

**`ITEM_STATUSES = ['in_service', 'maintenance', 'retired', 'lost']`**<br>
The states an item can be given.

**`interface ItemChange`**<br>
The parts of an item to change. What is left out stays as it is.

```ts
interface ItemChange {
  status?: string;
  serial?: string;
  location?: string;
  codes?: string;
  notes?: string;
}
```

**`changeItem(id: number, c: ItemChange, staffId: number | null, s?: Store): Promise<Record<string, string>>`**<br>
Change the facts given and leave the rest: everything is checked before anything is written. Returns what is wrong by name; empty when it was saved.

- `id`: The item.
- `c`: The facts to change.
- Returns Errors by the fact's name.

**`saveItemSection(item: { id: number }, section: string, f: FormData, role: RoleLike, staffId: number | null, s?: Store): Promise<Record<string, string>>`**<br>
Save one section: `details`, `notes`, or `fields:<plugin>` (the fields the core, a plugin or an administrator added). Returns what is wrong by box; empty when it was saved.

## `jobs.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/jobs.ts). What runs by itself, and when it last worked. Every minute job leaves one row in job_runs: a job that stops, or fails night after night, is said on Settings → System status, on Home to whoever can fix it, and by /healthz?jobs to a monitor, instead of in a log nobody reads.

**`TIMER = 'timer'`**<br>
The timer itself, and the core's own jobs. A plugin's is `plugin:<id>`.

**`CORE_JOBS: Record<string, string>`**<br>
The core's own jobs and what System status calls them.

**`NOTE_MS = 5 * 60_000`**<br>
A job that works is written down at most this often, so a quiet night isn't a write a job a minute. The timer itself is written down every time: "last ran" on System status has to be true to the minute.

**`STALLED_MS = 15 * 60_000`**<br>
The timer is stopped when nothing ran for this long; a job is worth waking someone for when it failed this long.

**`FAILING_MS = 60 * 60_000`**<br>
How long a job may fail before System status and `/healthz?jobs` call it trouble: one bad minute is not an outage.

**`safeError(e: unknown): string`**<br>
An error as it may be shown: one line, no addresses of people and nothing that could be a key.

**`jobOk(job: string, now?: Date, s?: Store): Promise<void>`**<br>
Notes that a job worked. Written only now and then, so a job that runs every minute doesn't write every minute.

**`jobFailed(job: string, e: unknown, now?: Date, s?: Store): Promise<void>`**<br>
Notes that a job failed, and since when.

- `e`: What was thrown. Its message is kept only after anything secret is taken out.

**`job(name: string, f: () => unknown, now?: Date, s?: Store): Promise<boolean>`**<br>
Run one job and write down how it went. Never throws: one job's failure doesn't stop the next.

**`interface JobRow`**<br>
What is known of one job.

```ts
interface JobRow {
  job: string;
  ok_at: string | null;
  failed_at: string | null;
  failing_since: string | null;
  error: string;
}
```

**`interface JobsHealth`**<br>
Whether the jobs run, and which don't.

```ts
interface JobsHealth {
  off: boolean;
  stalled: boolean;
  lastRun: string | null;
  failing: JobRow[];
  ok: boolean;
}
```

**`judgeJobs(rows: JobRow[], o: { off: boolean; started: Date; now: Date; plugins: ReadonlySet<string> }): JobsHealth`**<br>
Pure: how the jobs stand. `started` is when this server started: it gets a quarter hour to run its first. A plugin that isn't installed any more leaves its row behind, which says nothing.

**`jobsHealth(plugins: ReadonlySet<string>, now?: Date, s?: Store): Promise<JobsHealth>`**<br>
Looks at every job. A job that never ran since the server started long ago counts as stopped.

- `plugins`: The plugins that are on: a job of one that is off is no trouble.

## `kiosk.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/kiosk.ts). Kiosk lock ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Kiosk pages"). A plugin page marked `kiosk: true` (the lab check-in screen) can be locked on the staff device it runs on: from then on that session opens only that page (and posts to it) until a staff member types the signed-in account's password at /admin/kiosk. The menu and Sign out are hidden while locked. The lock is kept on the session row on the server (sessions.kiosk), so deleting a cookie can't lift it: clearing the session cookie signs the browser out instead.  A locked page may name other kiosk pages its lock also opens (`kioskPaths`: a start screen and the choices it leads to, the Kiosks plugin). Each must itself be a kiosk page of an installed plugin; nothing else becomes reachable.

**`kioskTarget(raw: string | null | undefined): Promise<string | null>`**<br>
The address to lock to, if it is a kiosk page of an installed plugin: `/admin/p/<id>/<page>` plus its query. A lock or a plugin that names it without /admin (`/p/<id>/<page>`, how locks were kept before 0.26) means the same page.

- `raw`: The address asked for.
- Returns The address with `/admin` in front, or null when it is anything else.

**`interface KioskLock`**<br>
A lock: the page it was locked to (`home`) and the other kiosk pages that page's `kioskPaths` opens too.

```ts
interface KioskLock { home: string; also: string[] }
```

**`kioskLock(raw: string | null | undefined, staffId: number): Promise<KioskLock | null>`**<br>
The lock a session holds, its other pages checked, or null when its page is gone (the plugin was uninstalled).

- `raw`: What the session has stored.
- Returns The page it is locked to and the others it may open.

**`kioskAllows(locked: string, url: URL, method: string): boolean`**<br>
May a locked browser make this request? Its own page (any post to it), the unlock page and the app's files.

**`kioskPlace(lock: KioskLock, url: URL, method: string): string | null`**<br>
Which of a lock's pages this request is on (its place: a lab check-in reads its lab from it), or null when the lock refuses it. The home page wins when several match.

**`staffPasswordOk(staffId: number, pw: string): Promise<boolean>`**<br>
Is this the signed-in account's password?

**`unlockTries = perPlace(() => new Map<string, { n: number; at: number }>())`**<br>
Unlock tries per locked session, counted as each starts (a right password clears them).

**`unlockWaitMs(key: string, now?: number): number | null`**<br>
Take a try: how long it waits for its answer. The first three don't; each one after waits twice as long, at most 10 s, and after the one before it, so tries sent side by side wait in line. Null when the line is over 10 s: refuse.

## `kit-contents.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/kit-contents.ts). What a kit should hold (the list on its kind), and how each kit compares: matches, short or extra. The list is only compared with: nothing here moves gear, and a kit that is short can still go out, with a word at the counter.

**`MOST_KINDS = 200`**<br>
The most different things a list may have.

**`contentsOf(kitModelId: number, s?: Store): Promise<KitContent[]>`**<br>
What a kit of this kind should hold, by name. Empty: nobody has said.

**`usualContents(kitModelId: number, s?: Store): Promise<{ contents: KitContent[]; kits: number }>`**<br>
What most kits of a kind hold, to start a list from: of each model, as many as more than half of the kits with anything in them have. A kit that lost a cable doesn't take the cable off the list.

**`setContents(kitModelId: number, lines: Array<{ modelId: number; qty: number }>, staffId: number | null, s?: Store): Promise<{ ok: true; changed: boolean } | { ok: false; message: string }>`**<br>
Saves the whole list in place of the one before. An empty one stops the comparing.

- `kitModelId`: The kind of kit.
- `lines`: Each model once, with how many (1 to 999).
- Returns Refused in words, with nothing changed; or whether it changed anything.

**`checkKits(kitIds: number[], s?: Store): Promise<Record<number, KitCheck>>`**<br>
How kits compare with the list on their kind.

- `kitIds`: The kits; ids that aren't kits are left out.
- Returns By kit id. A kit whose kind has no list isn't there.

**`pieceWords(list: KitContent[], few?: number): string`**<br>
"2 × Lav mic, 1 × Boom pole and 3 more things": for a line at the counter.

**`shortNote(kitId: number, s?: Store): Promise<string | null>`**<br>
What the counter says as a kit goes out short, or null. Extra pieces keep nobody waiting, so they aren't said.

## `label-blanks.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-blanks.ts). Blank labels: printed ahead, stuck on gear as it is unpacked, and scanned when the gear is added. Their codes are the program's own, kept aside so nothing else gets them, and only a code from here can be given to new gear by hand.

**`BLANKS_MAX = 300`**<br>
The most made at one time.

**`codesIn(text: string): string[]`**<br>
The codes in what was scanned or typed: one a line, or with spaces or commas between.

**`makeBlanks(n: number, staffId: number | null, s?: Store): Promise<{ at: string; codes: string[] }>`**<br>
Makes codes for blank labels.

- `n`: How many, 1 to 300.
- Returns When they were made, which is how they are printed together, and the codes.

**`blankSheets(s?: Store): Promise<Array<{ at: string; left: number }>>`**<br>
The sheets of blank labels with some not on anything yet, newest first.

**`isBlank(code: string, s?: Store): Promise<boolean>`**<br>
Whether a code stands on a blank label that is on nothing yet.

**`takeBlanks(codes: readonly string[], s?: Store): Promise<string | null>`**<br>
Takes codes off the blank labels, because they go on new gear now. Call it in the same transaction that makes the gear.

- Returns What is wrong with the first that can't be used, in words; null when all were taken.

**`dropBlanks(at: string, staffId: number | null, s?: Store): Promise<number>`**<br>
Throws away the blank labels of one sheet that are on nothing: it was never printed, or it got lost.

- Returns How many.

## `label-cards.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-cards.ts). What the Labels page offers to print with: a picture for each way, drawn from the labels that were chosen, and what each way would lose.

**`interface Drawn`**<br>
One label drawn: from a design (`ops`), or the built-in layout, which has a picture of its own.

```ts
interface Drawn { code: string; ops: Op[] | null; qr: { path: string; n: number } | null }
```

**`interface LabelCard`**<br>
One way to print.

```ts
interface LabelCard {
	/** What the button sends (`design` in the address). */
	value: string;
	name: string;
	about: string;
	pictures: Drawn[];
	/** How many labels lose something, and the first few in words. */
	lost: { n: number; bad: boolean; lines: Array<{ code: string; words: string; bad: boolean }> };
	/** How many labels lose something once letters are made smaller or narrower; null when that helps none. */
	fitted: { value: string; left: number } | null;
	refused: string | null;
	/** The saved designs it prints with, for links to change them. */
	designs: Array<{ id: number; name: string }>;
}
```

**`labelCards(labels: Label[], f: FormatChoice, program: string, s?: Store): Promise<LabelCard[]>`**<br>
The ways to print these labels: what prints by itself, the saved designs, then the ready-made looks. Two that would print every kind here the same are one card.

- `labels`: The labels that were chosen.
- `f`: The label stock.
- `program`: The program's name.
- Returns A card for each. Nothing is printed.

## `label-data.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-data.ts). Which labels to print, and what each one says.

**`type LabelScope`**<br>
Which labels to print.

```ts
type LabelScope = { kind: 'all' }
	| { kind: 'items'; ids: number[] }
	| { kind: 'picked'; items: number[]; kits: number[] }
	| { kind: 'model'; id: number }
	| { kind: 'item'; id: number }
	| { kind: 'kit'; id: number }
	| { kind: 'kits' }
	| { kind: 'waiting' }
	| { kind: 'blank'; at: string };
```

**`SCOPE_KEYS = ['ids', 'kits', 'item', 'kit', 'model', 'blank', 'what']`**<br>
The parts of an address that say which labels: one page hands them on to the next.

**`scopeFrom(p: URLSearchParams): LabelScope`**<br>
Reads which labels to print from the page's address or a posted form.

- `p`: Its values: `ids` (items), `kits`, `item`, `kit`, `model`, `blank` (when a sheet of blank labels was made) or `what`.
- Returns Every label, when none of them is there.

**`labelsForIds(itemIds: number[], kitIds?: number[], s?: Store): Promise<Label[]>`**<br>
Labels for chosen items and kits (a plugin's reprint queue), in the usual order; retired ones left out.

**`labelsFor(scope: LabelScope): Promise<Label[]>`**<br>
The labels themselves, with what stands on each one.

- `scope`: One item, kit or model, a list of items, or all of a kind.
- Returns In the order they are printed.

## `label-design.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-design.ts). Labels drawn from designs, as a PDF. The PDF and the pictures on the pages come from the same `layout()` steps, measured with the same font files (label-faces.ts), so what the page shows is what prints. Which design a label gets is worked out in label-print.ts; a label without one is drawn the built-in way on the same sheet.

**`startingDesign(g: LabelStock): Template`**<br>
A first design for a format: the starting layout for its size, with the program's name where there's room.

**`kitContents(codes: string[], s?: Store): Promise<Map<string, KitLine[]>>`**<br>
What's inside each kit, one line per item: its code and its model's name, for a kit label's list.

**`dataFor(l: Label, program: string, contents?: KitLine[]): LabelData`**<br>
What one label says, as a design reads it.

- `contents`: A kit's pieces, for a design that lists them.

**`interface PdfOptions`**<br>
How a file of labels is made besides its designs.

```ts
interface PdfOptions {
	program?: string;
	/** How many places of the first sheet to leave empty. */
	skip?: number;
	/** Draws each label's edge, to hold against the real sheet. */
	outline?: boolean;
	/** What is in each kit, by its code. */
	kits?: Map<string, KitLine[]>;
	/** The built-in layout of this stock, for labels without a design. */
	builtIn?: LabelFormat | LabelStock;
	/** The built-in layout makes a line smaller before it cuts it. */
	shrink?: boolean;
}
```

**`designPdf(labels: Label[], g: LabelStock, t: Template | ((l: Label) => Template | null), opts?: PdfOptions): Promise<Uint8Array>`**<br>
Labels drawn from designs on a grid (a sheet, or a roll one label to a page).

- `labels`: What to print.
- `g`: The label stock: the page and where the labels are on it.
- `t`: The design, or the design of each label; null draws that one the built-in way.
- `opts`: What else there is to know.
- Returns The file.

## `label-designs.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-designs.ts). Label designs with names: made in the designer (Labels → Design labels), kept for one size of label and one kind of gear, and checked again with `cleanTemplate` on every read. At most one for each size and kind prints by itself (the default); the database holds that. A label with no design prints the built-in layout.

**`MAX_DESIGNS = 50`**<br>
The most designs one size of label can have.

**`interface LabelDesign`**<br>
A design as it is kept. `template` is null when it can't be used: damaged, or without a code to scan.

```ts
interface LabelDesign {
	id: number; name: string; format: string; kind: DesignKind; isDefault: boolean; updatedAt: string; template: Template | null
}
```

**`designsFor(format: string, g: LabelStock, s?: Store): Promise<LabelDesign[]>`**<br>
The designs for one size of label, the ones that print by themselves first.

**`designNames(s?: Store): Promise<Array<Omit<LabelDesign, 'template'>>>`**<br>
Every design's name and what it is for, without what is drawn on it.

**`formatOfDesign(id: number, s?: Store): Promise<string | null>`**<br>
Which size of label a design is for, or null when there is no such design.

**`designById(id: number, g: LabelStock, s?: Store): Promise<LabelDesign | null>`**<br>
One design.

**`interface DesignInput`**<br>
What is asked for when a design is made or changed. What is left out stays as it was.

```ts
interface DesignInput { name?: string; kind?: string; template?: unknown; isDefault?: boolean }
```

**`type Saved`**<br>
The design as it is now, or which part of the ask was wrong and why.

```ts
type Saved =
  | { ok: true; id: number }
  | { ok: false; field: 'id' | 'name' | 'kind' | 'template' | 'is_default'; message: string };
```

**`makeDesign(format: string, g: LabelStock, input: DesignInput & { name: string; template: unknown }, staffId: number | null, s?: Store): Promise<Saved>`**<br>
Makes a design.

- `format`: The size of label it is for.
- `g`: That size as a grid.
- `input`: Its name, kind and drawing; `isDefault` makes it print by itself.
- `staffId`: Who made it, for the activity log.
- Returns Its id, or what was wrong.

**`changeDesign(id: number, g: LabelStock, input: DesignInput, staffId: number | null, s?: Store): Promise<Saved>`**<br>
Changes a design: its name, what it is for, its drawing, or whether it prints by itself.

- `id`: The design.
- `g`: The grid of the size it is for.
- `input`: What to change. What is left out stays.
- `staffId`: Who did it, for the activity log.
- Returns Its id, or what was wrong.

**`removeDesign(id: number, staffId: number | null, s?: Store): Promise<{ name: string; kind: DesignKind; format: string; instead: string | null } | null>`**<br>
Deletes a design.

- Returns Its name and what prints now where it printed by itself; null when it was gone already.

**`designRows(s?: Store): Promise<Array<LabelDesign & { look: string | null; warnings: string[] }>>`**<br>
Every design with its drawing and what may go wrong with it, for the API and plugins. One for a stock that isn't offered now has no drawing.

**`saveDesign(id: number | null, input: Omit<DesignInput, 'template'> & { format?: string; look?: LookChoice; template?: unknown }, staffId: number | null, s?: Store): Promise<Saved | { ok: false; field: 'format'; message: string }>`**<br>
Makes or changes a design from outside the designer: a look with its switches, or a drawing.

- `id`: The design to change; null makes one for `format`.
- `input`: What to make or change.
- `staffId`: Who did it, for the activity log.
- Returns Its id, or what was wrong.

## `label-faces.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-faces.ts). The label fonts' files: read once, put into a PDF, and asked how wide a letter is and whether they have it.

**`readFont(font: FontKey, weight: number): Promise<Buffer>`**<br>
A font's file, read once. A read that failed is tried again the next time.

**`interface Faces`**<br>
What the program asks of the fonts without making a PDF.

```ts
interface Faces {
	measure: Measure;
	/** Whether a font can draw all of a text. */
	draws(font: FontKey, weight: number, text: string): boolean;
}
```

**`labelFaces(): Promise<Faces>`**<br>
Every label font, ready to measure with. The widths are the PDF's own.

- Returns A face whose file can't be read measures as Helvetica nearly does, and draws nothing unusual.

**`labelFontWidths(): Promise<Widths>`**<br>
How wide each letter of each font is, so the designer in the browser breaks lines where the printer will.

- Returns By font and weight, then by letter. Worked out once.

## `label-form.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-form.ts). A design as the designer's form sends it: what is drawn, and the look's boxes. With scripts the drawing already says what the boxes say. Without them only the boxes changed, and the label is laid out from those here.

**`postedTemplate(form: FormData, size: Size): { template: Template } | { error: string }`**<br>
Reads the design from the form.

- `form`: What was sent.
- `size`: The label it is for.
- Returns The design, or what was wrong in words.

## `label-formats.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-formats.ts). The label formats offered wherever labels are printed: the two built-ins, then the stocks installed plugins offer (`labelFormats`, checked by `checkStock`). A format id is `sheet30`, `roll2x1` or `<plugin id>:<key>`.

**`STOCK_COOKIE = 'cc_labels'`**<br>
The label stock last printed on, on this device: the next labels start there.

**`interface FormatChoice`**<br>
A label format as the page offers it.

```ts
interface FormatChoice {
	id: string;
	label: string;
	/** Labels on one page (1 for a roll). */
	perPage: number;
	sheet: boolean;
	stock: LabelStock | null;
}
```

**`formatChoices(s?: Store): Promise<{ formats: FormatChoice[]; manage: Array<{ label: string; href: string }>; /** Plugins that would offer more, and aren't installed. */ off: Array<{ id: string; name: string }> }>`**<br>
The formats there are, and links to where plugins add more.

**`resolveFormat(id: string | null | undefined, s?: Store): Promise<{ id: string; format: LabelFormat | LabelStock; perPage: number } | null>`**<br>
The format an id names, or null for one that isn't offered now (a stock deleted, its plugin uninstalled).

## `label-grids.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-grids.ts). The label stocks as grids: how big a label is, and how thin a bar a printer can put on it.

**`BUILT_IN_GRIDS: Record<string, LabelStock>`**<br>
The two built-in formats as grids, so a design prints on them the way a plugin's stock does.

**`gridOf(format: string, stock: LabelStock | null): LabelStock | null`**<br>
The sheet or roll behind a format's name: a plugin's, or one of the built-in two. Null for a name nobody has.

**`sizeOf(g: LabelStock): Size`**<br>
One label's size, and how fine its printer is. A roll goes through a label printer, whose dots are coarser than an office printer's.

## `label-pieces.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-pieces.ts). The other things a label can say, besides the five every label has: what the program knows of the gear, your own fields, and what installed plugins offer (`labelPieces`). Only the ones a design uses are looked up.

**`labelFields(s?: Store): Promise<LabelField[]>`**<br>
Every field a design can use now, in the order the designer lists them.

**`fillPieces(labels: Label[], keys: readonly string[], now?: Date, s?: Store): Promise<Label[]>`**<br>
Fills in what a design uses beyond the five fields.

- `labels`: The labels to print.
- `keys`: The fields that are used (`piecesIn`), and what parts depend on (`when`).
- `now`: The day it is printed.
- Returns The same labels with `more` on each. A field with nothing in it isn't there.

## `label-print.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-print.ts). Which design each label gets, what doesn't fit on it, and the file to print. Everything that prints labels goes through here (the Labels page, plugins, the API, workflows), so all of them print the same and say the same about what is lost.

**`interface PrintChoice`**<br>
What to print with: each kind's own default (`usual`), a saved design, a ready-made look, or a drawing used once. `fit` makes the letters smaller or narrower where something would be cut.

```ts
interface PrintChoice {
  design: 'usual' | { id: number } | { look: LookId } | { template: Template };
  fit: boolean;
}
```

**`readChoice(v: string | null | undefined): PrintChoice | null`**<br>
Reads a choice as addresses and forms carry it: nothing or `usual`, a design's number, or `look:classic`; `.fit` at the end makes things fit. Null for anything else.

**`interface Loss`**<br>
Something a label loses: which label, what of it, and whether that makes the label useless or only shorter.

```ts
interface Loss { code: string; name: string; what: string; bad: boolean }
```

**`interface PrintPlan`**<br>
Everything there is to know before printing: the labels with their words, the design of each, and what is lost.

```ts
interface PrintPlan {
	labels: Label[];
	/** The design of a label; null prints the built-in layout. */
	of(l: Label): Template | null;
	data(l: Label): LabelData;
	losses: Loss[];
	/** With `fit`, how many labels lose something fewer. */
	helps: number;
	/** Why it can't be printed at all, in words: nothing on some label could be scanned. */
	refused: string | null;
	file(opts?: { skip?: number; outline?: boolean }): Promise<Uint8Array>;
	/** Whether any label prints a design, for the activity log. */
	designed: boolean;
}
```

**`lookFits(look: LookId, kind: LabelKind): boolean`**<br>
Which kinds a look makes sense for: a list of what is inside is for kits.

**`smallLayout(g: LabelStock): { template: Template; left: Part[] } | null`**<br>
The built-in layout for a label too small to have its words beside the code in one line each: what the stock prints, wrapped and sized to fit.

- Returns It, and what has no room at all; null when the plain layout does.

**`planPrint(labels: Label[], f: Pick<FormatChoice, 'id' | 'stock'>, choice: PrintChoice, program: string, s?: Store): Promise<PrintPlan | null>`**<br>
Works out how these labels print.

- `labels`: The labels.
- `f`: The label stock.
- `choice`: What to print with.
- `program`: The program's name.
- Returns The plan; null when the design that was picked is gone, or is for another size.

**`lossLines(losses: readonly Loss[]): Array<{ code: string; words: string; bad: boolean }>`**<br>
What is lost, in a line for each label: the ones that matter most first.

**`testPage(format: string, g: LabelStock, design?: string | null, s?: Store): Promise<Uint8Array | null>`**<br>
One page of made-up labels as they print now, each outlined, to hold against the real sheet or roll. The codes are TEST-1, TEST-2…, never in the catalog.

- `format`: The label stock.
- `g`: That stock as a grid.
- `design`: How they look, as an address says it (`readChoice`).
- Returns The page; null when that design is gone.

## `label-queue.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-queue.ts). The print list: which labels still have to be printed. One list, fed from everywhere: new gear whose code the program made, a new item in place of an old one, a worn label from an item's page, an audit, another program. Printing a label from anywhere takes it off, and what was just printed can be put back when the sheet jammed.

**`type LabelWhy`**<br>
Why a label is on the list: the gear is new, or its label is worn or gone.

```ts
type LabelWhy = 'new' | 'worn';
```

**`interface WaitingLabel`**<br>
One label on the list.

```ts
interface WaitingLabel {
  kind: 'item' | 'kit';
  id: number;
  code: string;
  name: string;
  why: LabelWhy;
  added_at: string;
  by: string | null;
}
```

**`BACK_DAYS = 7`**<br>
How long what was printed can be put back.

**`queueLabels(what: { items?: readonly number[]; kits?: readonly number[]; why?: LabelWhy }, staffId: number | null, s?: Store): Promise<number>`**<br>
Puts labels on the list. One that is waiting already stays as it is; one printed before waits again. Retired and lost gear is left out.

- `what`: The items and kits, and why.
- `staffId`: Who asks, or null for the program itself.
- Returns How many are on the list now that weren't.

**`labelsWaiting(limit?: number, s?: Store): Promise<WaitingLabel[]>`**<br>
The labels waiting now, kits first and then items, each by name.

**`labelCount(s?: Store): Promise<{ waiting: number; fresh: number }>`**<br>
How many labels wait, and how many of them are for new gear.

**`labelsPrinted(codes: readonly string[], now?: Date, s?: Store): Promise<number>`**<br>
Notes that labels were printed, from wherever: those on the list come off it.

- `codes`: The codes on the labels.

**`printedLately(now?: Date, s?: Store): Promise<{ at: string; n: number }[]>`**<br>
What came off the list by being printed in the last days, newest first: each time, and how many.

**`putBack(at: string, s?: Store): Promise<number>`**<br>
Puts back what was printed at one time: the printer jammed, or the sheet was wrong.

- `at`: When, exactly as `printedLately` says it.

**`dropLabels(what: { items?: readonly number[]; kits?: readonly number[] } | 'all', staffId: number | null, s?: Store): Promise<number>`**<br>
Takes labels off the list without printing them.

- `what`: The items and kits, or `all`.
- Returns How many were waiting and aren't now.

## `label-samples.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/label-samples.ts). What a design is tried with in the designer: the labels that were chosen to print, made-up ones, and the hardest ones in the catalog (the longest name, the fullest kit), so words that won't fit show before anything is printed.

**`interface LabelSample`**<br>
A label to try a design with: what the picker calls it, what it says, and its code drawn. `made`: made up, not your gear.

```ts
interface LabelSample extends LabelData {
  label: string;
  made?: true;
  qr: { path: string; n: number };
}
```

**`labelSamples(scope: LabelScope | null, fields: readonly LabelField[], program: string, s?: Store): Promise<LabelSample[]>`**<br>
The labels to try a design with, the chosen ones first.

- `scope`: Which labels were chosen to print; null when none were.
- `fields`: Every field a design can use.
- `program`: The program's name.
- Returns The labels, each with its name for the list; one made up when there is no gear of its kind.

## `labels.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/labels.ts). Printable QR labels. The QR holds the item's or kit's code (what a scanner types into the scan box).

**`interface Label`**<br>
What one label needs to be printed.

```ts
interface Label {
	code: string;
	name: string;
	/** What it is stuck on, which decides the design it prints with. */
	kind?: LabelKind;
	/** The item's, the kit's or the counted model's id. A blank label has none. */
	id?: number;
	serial?: string;
	/** What else a design prints on it, by the field's key (label-pieces.ts). */
	more?: Record<string, string>;
	/** The kit an item lives in, printed under its name so it's clear the kit's label is the one to scan. */
	kit?: string | null;
}
```

**`type LabelFormat`**<br>
The built-in formats.

```ts
type LabelFormat = 'sheet30' | 'roll2x1';
```

**`FORMATS: Record<LabelFormat, string>`**<br>
Their names on the page.

**`interface Faces`**<br>
The two faces of the built-in layout.

```ts
interface Faces { font: PDFFont; bold: PDFFont }
```

**`facesOf(pdf: PDFDocument): Promise<Faces>`**<br>
Puts the two faces into a PDF.

**`builtInFaces(): Promise<Faces>`**<br>
The same two faces for measuring only: they are in no file.

**`interface BuiltIn`**<br>
The built-in layout of one label, in points from its top left: the PDF, the picture on the page and the check draw and read this.

```ts
interface BuiltIn { qr: { x: number; y: number; w: number; h: number }; lines: Line[] }
```

**`builtInLayout(l: Label, on: LabelFormat | LabelStock, program: string, { font, bold }: Faces, shrink?: boolean): BuiltIn`**<br>
Where everything goes on a label that has no design of its own.

- `l`: The label.
- `on`: One of the two built-in formats, or a plugin's stock.
- `program`: The program's name. A plugin's stock has no place for it.
- `shrink`: Make a line smaller before cutting it.
- Returns The QR code and the lines, each with what had to be cut off.

**`drawQr(page: PDFPage, text: string, room: { x: number; y: number; size: number }, pageH: number, dpi?: number): void`**<br>
Draws a QR code as squares, so it stays sharp at any size.

- `page`: Where it is drawn.
- `text`: What it says.
- `room`: Its room on the page, in inches from the page's top left.
- `pageH`: The page's height, in inches.
- `dpi`: The printer's dots in an inch: every square is then the same number of whole dots, on the page's own dots.

**`drawBuiltIn(pdf: PDFDocument, page: PDFPage, faces: Faces, l: Label, on: LabelFormat | LabelStock, x: number, top: number, program?: string, shrink?: boolean): Promise<void>`**<br>
Draws one label the built-in way. `x` and `top` are its top left corner on the page, in points from the page's bottom left.

**`sampleSvg(l: Label | undefined, program: string, on?: LabelFormat | LabelStock, shrink?: boolean): Promise<string>`**<br>
One label of the built-in layout as a picture for the page, from the same steps as the PDF.

**`stockPdf(labels: Label[], raw: LabelStock, opts?: { skip?: number; outline?: boolean }): Promise<Uint8Array | null>`**<br>
Labels on a stock from a plugin, a page at a time (a roll is one label to a page). Every value is checked again here, whatever the plugin said: a stock that doesn't pass prints nothing (`null`).

- `labels`: What to print.
- `raw`: The stock, as the plugin gave it.
- `opts`: `skip` leaves the first places of a sheet empty; `outline` draws each label's edge.
- Returns The file.

**`stockTestPdf(raw: LabelStock): Promise<Uint8Array | null>`**<br>
A test page for a stock: every place on one page filled with a sample label, each outlined, to hold against the real sheet (or roll) before printing on it. Codes are TEST-1, TEST-2…, never anything in the catalog.

**`labelsPdf(labels: Label[], format: LabelFormat | LabelStock, opts?: { program?: string; skip?: number }): Promise<Uint8Array>`**<br>
Prints labels as a PDF.

- `labels`: What to print.
- `format`: One of the built-in formats, or a plugin's stock.
- `opts`: `skip` leaves the first places of a sheet empty, for one that was partly used.
- Returns The file.
- Throws When a plugin's label stock doesn't add up. Better no labels than a sheet of crooked ones.

## `leaving.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/leaving.ts). When somebody leaves the staff: what still names them, asked of every installed plugin with the same question, and taking them off the staff with each chosen part given to somebody else or stopped. Used by Settings → People.

**`interface Held`**<br>
One thing they still hold, with where it came from: `id` is what its tick is called.

```ts
interface Held extends Omit<StaffHold, 'href'> {
  id: string;
  plugin: string;
  from: string;
  href?: string;
}
```

**`interface Leaver`**<br>
Somebody who is, or was, on the staff.

```ts
interface Leaver {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  removed_at: string | null;
}
```

**`leaverOf(id: number, s?: Store): Promise<Leaver | undefined>`**<br>
Somebody on the staff, or who was: their email as it was before they were removed.

- `id`: Their number.
- Returns Undefined when there never was such a person.

**`heldBy(p: Leaver, by: number, s?: Store): Promise<Held[]>`**<br>
What still names somebody, from every installed plugin. Read-only.

- `p`: Who.
- `by`: Who is asking.

**`removeStaff(who: number, me: Holder & { id: number }, s?: Store): Promise<{ ok: true; name: string } | { ok: false; status: 403 | 404 | 409; message: string }>`**<br>
Takes somebody off the staff: they can't sign in and are signed out everywhere. That comes first and by itself, so a plugin that fails keeps nobody signed in. What they did keeps their name.

- `who`: Their number.
- `me`: Who removes them, and what that person holds.
- Returns Why not, with the page's status.

**`handOn(p: Leaver, to: { id: number; name: string } | null, ids: string[], by: number, s?: Store): Promise<{ notes: string[]; failed: string[] }>`**<br>
Gives what somebody held to another person, or stops it: only what was ticked, each plugin by itself.

- `p`: Who held it.
- `to`: Who gets it; null leaves it without anyone.
- `ids`: The ticked ones, by `Held.id`.
- `by`: Who does this.
- Returns What each plugin has to say, and whether one failed.

**`leftStaff(s?: Store): Promise<{ id: number; name: string; removed_at: string; }[]>`**<br>
Everyone who left, newest first, for the list under Settings → People.

## `left-bar.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/left-bar.ts). What the left bar holds for one person: the core's pages and every installed plugin's, each only when they may open it. The layout, "Find" and the shortcuts on Home read this one list.

**`menuLinks(who: Who, settings: ProgramSettings, s?: Store): Promise<MenuLink[]>`**<br>
Every page in the menu for this person, in the order it is drawn.

- `who`: Who is asking: they get only what they may open.
- `settings`: The program's settings, for its words.
- Returns The links, the core's first, each with what stands beneath it.

**`guideLinks(): Array<{ href: string; label: string; icon: string }>`**<br>
The guides as links, for the Education area.

## `list-file.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/list-file.ts). A list as it is on screen, as a CSV file: the same columns, filters and order, and every row of it.

**`columnsOf(cookies: Cookies, list: string): Record<string, boolean>`**<br>
What this device shows of a list.

**`listFile(l: ListAnswer, name: string): Response`**<br>
The file. A list too long to put in one, or that couldn't be put in the order asked for, is refused in words: a file with rows missing looks like the whole of it.

- `l`: The list with every row it has.
- `name`: The file's name, without `.csv`.

## `locations.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/locations.ts). Locations ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)): one flat list of where gear lives. An item has one or none, and so has a model that is counted instead of labeled. Made by name where an item is edited (its page, Change several at once, the Items sheet), and renamed or removed on Settings → Locations.

**`MAX_LOCATION = 80`**<br>
The most characters in a location's name.

**`interface Location`**<br>
A location, how many items are kept there, and how many counted models.

```ts
interface Location { id: number; name: string; items: number; counted: number }
```

**`locations(s?: Store): Promise<Location[]>`**<br>
Every location with how many items are there, in the order to walk them in; by name until somebody sets one.

**`kitPlaces(kitIds: number[], s?: Store): Promise<Record<number, string[]>>`**<br>
Where kits are kept: a kit is where its pieces are.

- `kitIds`: The kits.
- Returns The places of each kit's pieces, in the order to walk: one, unless they are apart; none when nobody set any.

**`kitShelves(kitId: number, s?: Store): Promise<Array<{ name: string; pieces: number }>>`**<br>
Where one kit's pieces are filed and how many at each place, most first: the first is where the kit is kept.

**`locationProblem(name: string): string | null`**<br>
A location's name in words, or why it can't be one.

**`locationId(name: string, staffId: number | null, s?: Store): Promise<number | null>`**<br>
The location of this name, made when it isn't here yet. Null for an empty name (no location).

**`addLocation(name: string, staffId: number | null, s?: Store): Promise<{ ok: true; id: number } | { ok: false; message: string }>`**<br>
Adds a location, unless there is one of that name.

**`renameLocation(id: number, name: string, staffId: number | null, s?: Store): Promise<{ ok: true } | { ok: false; message: string }>`**<br>
Renames a location. Its items keep it: they point at the location, not at its name.

**`moveLocation(id: number, up: boolean, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Moves a location one place up or down the order to walk them in: pull lists grouped by location go by it.

- Returns false when it is gone, or at that end already.

**`placeLocation(id: number, place: number, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Puts a location at a place in that order: 1 is the first one walked to.

- Returns false when the location is gone, there is no such place, or it is there already.

**`removeLocation(id: number, staffId: number | null, s?: Store): Promise<number | null>`**<br>
Remove a location: its items and counted stock are left with none. How many of those it held, or null when it was gone.

## `merge-people.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/merge-people.ts). Two records of one person made one (an old email, a name typed twice). Everything that belongs to the second moves to the first, found from the database's own catalog, so installed and switched-off plugins' tables count too; then the second is deleted. One transaction: all of it, or nothing. It can't be undone, so the page shows what moves first.

**`interface MergePerson`**<br>
A person's record, as the page that joins two shows it.

```ts
interface MergePerson {
  id: number;
  name: string;
  email: string;
  phone: string;
  group_name: string;
  notes: string;
  student_key: string | null;
  student_hint: string;
}
```

**`personForMerge(id: number, s?: Store): Promise<MergePerson | undefined>`**<br>
One of the two people, or undefined.

**`personLinks(s?: Store): Promise<Link[]>`**<br>
Every column that names a person: foreign keys to borrowers, and columns called borrower or borrower_id without one. `gone`: rows that go with the person by the table's own rule (sign-ins, an order waiting for its email).

- Returns The columns, by table.

**`uniques(tbl: string, st: Store): Promise<Array<{ cols: string[]; where: string }>>`**<br>
Unique rules of a table.

- `tbl`: The table.
- `st`: The database it is in.
- Returns The columns each covers, and the condition it holds under (a partial index).

**`tableWords(tbl: string, plugins: ReadonlyArray<{ id: string; name: string }>): string`**<br>
What a table is to the person reading: the plugin it belongs to, or the core's word.

**`mergePreview(from: number, plugins: ReadonlyArray<{ id: string; name: string }>, s?: Store): Promise<Array<{ what: string; n: number }>>`**<br>
What would move, by table, for the page that asks.

**`type MergeAnswer`**<br>
How many records moved over, or why nothing was changed.

```ts
type MergeAnswer = { ok: true; moved: number } | { ok: false; message: string };
```

**`mergePeople(keep: number, from: number, staffId: number | null, plugins?: ReadonlyArray<{ id: string; name: string }>, s?: Store): Promise<MergeAnswer>`**<br>
Make `from` part of `keep`. What `keep` has wins; what it is missing comes from the other. Notes are joined.

- `keep`: The record that stays.
- `from`: The record that goes.
- `plugins`: Their names, to say whose table stands in the way.
- Returns How many rows moved, or why it can't be done. Nothing has changed then.

**`mergeCandidates(q: string, keep: number, s?: Store): Promise<{ id: number; name: string; email: string; group_name: string; }[]>`**<br>
People to merge with, by name, email or number: never the one being kept.

## `missing.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/missing.ts). A file somebody at the counter opened and that isn't there (an invoice's PDF, a list): the program's own page that says so, with its menu and a way back. Without this the browser shows a bare page, since a file has no page around it.

**`interface WayBack`**<br>
Where the way back goes, and what it says after "Back to".

```ts
interface WayBack { label: string; href: string }
```

**`missingFile(event: Pick<RequestEvent, 'request' | 'fetch' | 'url'>, message: string, back?: WayBack): Promise<Response>`**<br>
Answers for a file that isn't there. A browser gets the "not found" page of the app; anything else (a script, a download tool) the words with a 404.

- `event`: The request for the file.
- `message`: What isn't there, as one sentence.
- `back`: The page to go back to.
- Returns The page, with status 404.
- Throws error(404) with the words, when a page wasn't asked for.

## `more.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/more.ts). How many rows at a time this person chose (a cookie on their device, set by /rows), for every long list.

**`ROWS_COOKIE = 'rows'`**<br>
The cookie with how many rows this device wants.

**`moreOf(url: URL, total: number, key?: string, first?: number): More`**<br>
How much of a list with `total` rows is shown, from the page's address.

- `key`: The list's own name in the address, when a page has several.

**`cut<T>(url: URL, rows: T[], key?: string, first?: number): { rows: T[]; more: More; }`**<br>
Cuts rows that are all read already to what is shown.

## `old-records.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/old-records.ts). What is kept, and for how long: old emails, old activity, and people who have had nothing here for a long time. All of it stays until an administrator says otherwise (Settings → What is kept). Nothing goes in the first week after a change, and the page shows who and how much before anything is saved. What is still open for somebody keeps them, and the reason is said.

**`interface KeepRules`**<br>
How long each kind is kept: days for emails, months for the others. 0 keeps it for good.

```ts
interface KeepRules { emails: number; activity: number; people: number }
```

**`KEEP_CHOICES: { emails, activity, people }`**<br>
What each may be set to besides "for good". Short enough times would take away what is still needed.

**`WAIT_DAYS = 7`**<br>
The days between saying it and the first removal.

**`GONE = 'Removed person'`**<br>
The name a person has once their details are gone.

**`keepRules(s?: Store): Promise<Kept>`**<br>
The rules now, and from when they hold.

- Returns `from` is null while everything is kept.

**`monthsBefore(now: Date, months: number): Date`**<br>
The moment that many months before now, on the calendar: 24 months before March 5 is March 5.

**`interface OldPerson`**<br>
Somebody the rule would take the details of, or who stays, and why.

```ts
interface OldPerson {
  id: number;
  name: string;
  group_name: string;
  last: string;
  why: string | null;
}
```

**`oldPeople(before: Date, after?: number, limit?: number, s?: Store): Promise<OldPerson[]>`**<br>
People with nothing here since then. Read-only.

- `before`: Their last time here is before this.
- `after`: Only those with a higher number: where the last look stopped.
- Returns Each with `why` when something still keeps them: a plugin's own reason.

**`wouldGo(r: KeepRules, now?: Date, s?: Store): Promise<{ emails: number; activity: number; people: OldPerson[]; kept: OldPerson[]; }>`**<br>
What the rules would remove if they held now. Read-only: what the page shows before anything is saved.

**`shorter(r: KeepRules, was: KeepRules): boolean`**<br>
Whether these rules take anything sooner than those: a time where there was none, or a shorter one.

**`saveKeepRules(r: KeepRules, staffId: number | null, now?: Date, s?: Store): Promise<string | null>`**<br>
Saves the rules. What becomes shorter, or starts, waits a week before the first removal.

- Returns What is wrong, or null when it is saved.

**`whyKept(id: number, before?: Date, s?: Store): Promise<string[]>`**<br>
Why somebody's details can't be taken off now.

- `before`: For the nightly run: a sign-in or a visit since then keeps them. Left out when a person asks for it.
- Returns The reasons in words; none means it can be done.

**`forgetPerson(id: number, staffId: number | null, before?: Date, s?: Store): Promise<{ ok: true } | { ok: false; why: string[] }>`**<br>
Takes somebody's details off: name, email, phone, notes, student ID and your own fields, the notes on their bookings, the emails sent to them and what plugins keep about them. Their bookings stay under "Removed person", so counts and what each item went through stay true. Signed papers and issued invoices stay as they were signed. It can't be undone.

- `id`: Whose.
- `staffId`: Who asked, or null for the nightly run.
- `before`: For the nightly run: a visit since then keeps them.
- Returns Why not, when something is still open.

**`keptWords(why: string[]): string`**<br>
Why somebody's details stay, as one sentence.

**`interface LastRun`**<br>
What one night's run did, for the page.

```ts
interface LastRun { at: string; emails: number; activity: number; people: number }
```

**`lastRun(s?: Store): Promise<LastRun | null>`**<br>
The last night something was looked at, or null.

**`dueNow(from: string | null, last: string | null, now: Date, zone: string): boolean`**<br>
The next time it may run: three in the morning, once a night, never before the week is over.

**`oldRecords(now?: Date, s?: Store): Promise<void>`**<br>
The minute's turn: written down as a job only when it had something to do, so a failing night shows on System status.

**`removeOld(now?: Date, s?: Store): Promise<boolean | null>`**<br>
The nightly removal, a little each minute so nobody at the counter waits for it.

- Returns Whether this night is done, or null when nothing is due.
- Throws Error at the end of a night when somebody's details couldn't be taken off, so System status says so.

## `operate.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/operate.ts). Asking the program to do something by the name of an operation ([opencinecheck.com/docs/developers/api](/docs/developers/api)), as a member of staff: what the API answers from outside, for a plugin inside. The same table, the same checks, the same words, whether or not the API plugin is installed. What it can't do it throws, so a caller's transaction never commits half of it.

**`class OperationRefused`**<br>
An operation that wasn't done, and why, in words. `status` and `code` are the API's.

**`operations(s?: Store): Promise<Operation[]>`**<br>
Everything there is to ask for now, in the order of the API's table.

**`operate(op: string, args: Record<string, unknown>, staffId: number, s?: Store): Promise<unknown>`**<br>
Do one, as somebody on the staff.

- `op`: Its name, like `createBooking`.
- `args`: Its id, its query and its body in one object, as an assistant's tool takes them.
- `staffId`: Whose role decides, and whose name is on it.
- Returns What the API would answer. What changes something is one transaction, unless it hands something to another system.
- Throws When it isn't there, isn't allowed or was refused. Nothing of it stays.

**`eventsNow(s?: Store): Promise<(CoreEvent | { actions: string[]; type: string; label: string; plugin: string; about?: string; permission?: string; gives?: EventGives[]; })[]>`**<br>
Everything that can happen now: the core's events, then those of the plugins that are on. A plugin can't claim one of the core's actions, so a change the core made never goes by a plugin's name.

## `out-sql.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/out-sql.ts). How much of a booking’s line is out or back, as parts of a query. Read by the parts of custody.ts.

**`BACK_ON_LINE: RawBuilder<unknown>`**<br>
Handovers on a line that are over: a loose item scanned back, or a kit whose every piece is back. Gear that came back early stops holding its line's stock, so a line holds `qty - back` from then on, and its room for more handovers is `qty - (out + back)`. `l` is the booking_lines alias. Counted pieces are back once counted back, missing or damaged.

**`BULK_OUT_ON_LINE: RawBuilder<unknown>`**<br>
Counted pieces out now on a line (`l`).

**`OUT_ON_LINE: RawBuilder<unknown>`**<br>
Handed over and not back on a line (`l`): loose items and kits, and counted pieces.

## `passkeys.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/passkeys.ts). Passkeys (WebAuthn): what a browser sends back when a person makes one or signs in with it, checked with node's own crypto. No certificate of the device is asked for: whoever makes a passkey is signed in already, and any device will do. Pure but for the questions, which are signed here and answered once (second-step.ts keeps which were).

**`askPasskey(what: string, now?: Date): string`**<br>
A question for the browser's passkey to sign. It says itself until when it counts and what for, so nothing is written down for somebody who only opens the page.

- `what`: `in` for signing in, `add:<staff id>` for a new passkey.

**`interface PasskeyAnswer`**<br>
What the browser sends, each part in base64url. `key` comes with a new passkey, `signature` with a sign-in.

```ts
interface PasskeyAnswer {
  id: string;
  client: string;
  device: string;
  key?: string;
  signature?: string;
}
```

**`readAnswer(text: string): PasskeyAnswer | null`**<br>
Reads the answer a page posted. Null when it isn't one.

**`interface Place`**<br>
The address the program is opened at: a passkey belongs to it and works nowhere else.

```ts
interface Place { origin: string; host: string }
```

**`passkeysWork(url: URL): boolean`**<br>
Can a browser make a passkey here? Only over https or on this computer, and never at a bare number.

**`newPasskey(a: PasskeyAnswer, staffId: number, at: Place, now?: Date): { credential: string; key: string; count: number; question: string; until: Date } | null`**<br>
A new passkey, as the browser made it for somebody who is signed in.

- `staffId`: Whose question it has to answer.
- Returns What to keep of it, or null when anything about it is wrong.

**`passkeyAnswered(a: PasskeyAnswer, kept: { key: string; count: number }, at: Place, now?: Date): { count: number; question: string; until: Date } | null`**<br>
A sign-in with a passkey we know.

- `kept`: Its public key and its last count.
- Returns Its new count and the question it answered, or null when the signature or anything else is wrong.

## `password-links.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/password-links.ts). A link that lets somebody on the staff choose their own password, once: for a new person, or one who is locked out. Whoever makes it never learns the password, and nobody has to say one out loud.

**`LINK_HOURS = 72`**<br>
How long a link works: over a weekend.

**`unknownPassword(): Promise<string>`**<br>
A new password nobody knows, for an account whose owner chooses theirs by link.

**`givePasswordLink(staffId: number, by: number, origin: string, now?: Date, s?: Store): Promise<{ link: string; until: string; name: string; email: string; did: AutoEmailAnswer['did'] } | null>`**<br>
Makes a link for someone, in place of any they had, and emails it when email is on and that email is.

- `by`: Who makes it. The link works only while they may manage that person.
- `origin`: This program's own address, for the link.
- Returns The link, once, and what became of the email. Null when that person isn't here.

**`personOfLink(token: string, now?: Date, s?: Store): Promise<{ id: number; name: string; email: string } | null>`**<br>
Whose link this is, if it still works. Looking doesn't use it up: a mail program may open it before the person does.

- Returns Null when it was used, ran out or was replaced, when their password has changed since, or when whoever made it has left or may no longer manage this person.

**`choosePassword(token: string, pw: string, now?: Date, s?: Store): Promise<{ ok: true; id: number; email: string } | { ok: false; gone: boolean; message: string }>`**<br>
Uses a link up and sets the password. Everywhere they were signed in is signed out.

- Returns Who it was, or what to put right. `gone` when the link no longer works.

**`linksWaiting(now?: Date, s?: Store): Promise<Map<number, string>>`**<br>
Who has a link that still waits for them, for the list of people.

## `picture-actions.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/picture-actions.ts). The Pictures section's form actions, shared by a model's and a kit model's page: add, look on the web, keep one found, make main, remove. Looking is a form post, so its results come once, for the person who asked: going on to do something else on the page never searches (and pays) again. Each needs the catalog permission, like the page's other edits. Answers carry `which: 'pictures'`, so the section shows them in place.

**`pictureActions(kind: Target['kind']): { pictureAdd, pictureFind, pictureFromWeb, pictureMain, pictureRemove }`**<br>
The form actions of the Pictures section, for a model's page or a kit model's.

- `kind`: Which of the two. The id comes from the page's address.
- Returns The actions, to spread into the page's own.
- Throws error(403) from each action, for somebody who may not change the catalog.

## `picture-links.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/picture-links.ts). Pictures by their address ([opencinecheck.com/docs/plugins/picture-search](/docs/plugins/picture-search)): a spreadsheet's Picture link column and the API put addresses in a queue, and the pictures are fetched in the background, a few at a time, so a file of a thousand links is brought in at once.  Nothing is fetched from a site that isn't on the list administrators keep on Settings → Pictures from links. It starts empty. A link to another site waits, and goes once somebody allows it. The list is asked again for every address a site leads to, and the guard of every outside fetch (public-fetch.ts: public addresses only, https, size, time) holds too, so allowing a site never opens this server's own network.  What can't be fetched is kept with why, in words, until somebody tries it again or takes it off the list.

**`pictureSites(s?: Store): Promise<string[]>`**<br>
The sites pictures may be fetched from, in order of the alphabet.

**`type SitesSaved`**<br>
What a changed list came to, or what is wrong with it.

```ts
type SitesSaved = { ok: true; sites: string[]; released: number } | { ok: false; message: string };
```

**`setPictureSites(raw: string[], staffId: number | null, s?: Store, now?: Date): Promise<SitesSaved>`**<br>
Sets the whole list. Links that waited for a site now on it go within a minute.

- `raw`: The sites as typed: names, or addresses copied from them.
- Returns The list as it is kept and how many links it lets go, or what is wrong with what was typed.

**`allowSites(raw: string, staffId: number | null, s?: Store, now?: Date): Promise<SitesSaved>`**<br>
Adds one site. What was typed may name several, one to a line or with commas between.

**`dropSite(site: string, staffId: number | null, s?: Store): Promise<SitesSaved>`**<br>
Takes one site off. Pictures fetched from it stay.

**`type LinkFacts`**<br>
What every model and kit model has, read once for a whole file.

```ts
type LinkFacts = Map<string, Has>;
```

**`linkFacts(s?: Store, only?: Target): Promise<LinkFacts>`**<br>
Reads what every model and kit model has.

- `only`: One model or kit model, when nothing else is asked about.
- Returns By model: how many pictures it has or waits for, and each address it was given before.

**`interface Queued`**<br>
What came of a cell's links. `sites` and `ids`: the site and the number of each one queued.

```ts
interface Queued { sites: string[]; ids: number[]; left: Array<{ said: string; why: string }> }
```

**`queueLinks(t: Target, cell: string, o: { staffId: number | null; import?: number; facts?: LinkFacts; whenNone?: boolean; one?: boolean; now?: Date }, s?: Store): Promise<Queued>`**<br>
Puts a model's links in the queue. One it has already, or one on its way, is left as it is.

- `t`: The model or kit model.
- `cell`: The links, as they were given.
- `o`: `import`: the import they came with, so undoing it takes them back. `whenNone`: only the first, and only for a model with no picture yet. `one`: it is one address, whatever is in it.
- Returns What was queued, and what was left out with why. Nothing is fetched here.

**`undoLinks(importId: number, staffId: number | null, s?: Store): Promise<Target[]>`**<br>
Takes back what an import asked for: its links, and the pictures that came by them.

- Returns The model or kit model of each one taken back.

**`fetchLinks(now?: () => Date, s?: Store): Promise<number>`**<br>
Fetches what is due, from the sites on the list. Never throws for one link: what went wrong is kept with it.

- Returns How many pictures were kept.

**`linksDue(now?: Date, s?: Store): Promise<boolean>`**<br>
Whether anything can be fetched now: a quiet minute writes nothing down.

**`fetchSoon(): void`**<br>
Starts fetching right after an import or a site was allowed, instead of at the next minute.

**`pictureLinks(q?: { state?: string; before?: number; id?: number; limit?: number }, s?: Store): Promise<PictureLink[]>`**<br>
Links, newest first.

- `q`: `state`: only those. `before`: only older than this id, for the next page.

**`interface LinksStand`**<br>
How the queue stands: on their way, waiting for a site (which, and how many), and not fetched.

```ts
interface LinksStand {
  going: number;
  held: Array<{ site: string; n: number }>;
  failed: number;
  done: number;
}
```

**`linksStand(importId?: number, s?: Store): Promise<LinksStand>`**<br>
How it stands, for everything or for one import.

**`retryLinks(id: number | null, s?: Store, now?: Date): Promise<number>`**<br>
Tries failed links again: one, or all of them.

**`forgetLinks(which: { id: number } | { failed: true } | { site: string }, s?: Store): Promise<number>`**<br>
Gives up on links that aren't fetched: one, every failed one, or every one waiting for a site. A picture already here stays.

## `pictures.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/pictures.ts). Pictures of gear: up to 8 for each model and kit model, the first the main one, shown as a thumbnail wherever gear is listed or picked (the gear list, a model's page, booking lines, the shop and its kiosk). Kept as uploaded (JPEG, PNG or WebP, checked by their bytes; no image library to shrink them), with words for people who can't see them. Pictures of gear hold nothing about a person, so they are served to anyone at /pictures/&lt;id>-&lt;hash>.&lt;ext> (the address carries a hash of the bytes, so it never changes and caches keep it).  The app carries drawn sample pictures (src/lib/samples/gear, made by scripts/sample-pictures.mjs) for the samples' models: the rental sample adds them, and an administrator can add them to any model named like one.  The audit log gets ids and counts only.

**`MAX_PICTURES = 8`**<br>
Pictures per model or kit model, at most.

**`PICTURE_MAX = 3 * 1024 * 1024`**<br>
One picture's size, at most: sharp enough for a product shot, small enough to keep pages quick.

**`PICTURE_SIDE_MAX = 8000`**<br>
The longest side a picture may have, in pixels.

**`type Target`**<br>
The model or kit model a picture belongs to.

```ts
type Target = { kind: 'model'; id: number } | { kind: 'kit'; id: number };
```

**`targetOf(of: PictureOf): Target`**<br>
The model or kit model a plugin names.

**`hasTarget(t: Target, s?: Store): Promise<boolean>`**<br>
Is that model still there? A picture of nothing would never be found again.

**`NOT_AN_ADDRESS: string`**<br>
What is said about a source that isn't a web address.

**`cameFrom(raw: string): { text: string; url: string } | null`**<br>
Where a picture came from, as typed: a web address and its site's name, both empty for nothing; null when it isn't one.

**`pictureSrc(r: { id: number; hash: string; type: string }): string`**<br>
A picture's address. Its content is in the name, so a browser may keep it for good and a new picture gets a new address.

**`pictureProblem(b: Uint8Array): string | null`**<br>
Why this upload can't be a picture, in words, or null when it can.

**`interface PictureRow`**<br>
A picture and where it came from, without the file itself.

```ts
interface PictureRow {
  id: number;
  sort: number;
  type: string;
  hash: string;
  w: number;
  h: number;
  alt: string;
  credit: string;
  credit_url: string;
}
```

**`picturesOf(t: Target, s?: Store): Promise<Array<PictureRow & { src: string }>>`**<br>
A model's or kit model's pictures, main one first.

**`modelPictures(e: { modelIds?: number[]; kitModelIds?: number[] }, s?: Store): Promise<ModelPictures>`**<br>
The main picture of each model and kit model asked for, with how many each has: one query for each kind.

- `e`: The ids asked for.
- Returns By id. One without a picture isn't there.

**`interface KitModelLook`**<br>
How a kit model looks: its own main picture, else its main model's (the 1200X lamp head for "Light kit"), and its main model's category.

```ts
interface KitModelLook {
  mainModelId: number | null;
  mainModel: string | null;
  picture: ModelPicture | null;
  category: string | null;
}
```

**`kitModelLooks(kitModelIds: number[], s?: Store): Promise<Record<number, KitModelLook>>`**<br>
What to show for kit models without a picture of their own: the main model inside, or its category.

- `kitModelIds`: The kit models asked for.
- Returns By id.

**`interface KitLook`**<br>
How a kit looks: its main item's model's main picture and category (the lamp head of a light kit), else its kit model's (kitModelLooks). A main item counts only while it is still in the kit. `categoryFrom` says which.

```ts
interface KitLook {
  mainItemId: number | null;
  picture: ModelPicture | null;
  category: string | null;
  categoryFrom: 'item' | 'kind' | null;
}
```

**`kitLooks(kitIds: number[], s?: Store): Promise<Record<number, KitLook>>`**<br>
The same for kits.

- `kitIds`: The kits asked for.
- Returns By id.

**`addPicture(t: Target, upload: Uint8Array, alt: string, staffId: number | null, s?: Store, now?: Date, credit?: { text: string; url: string }): Promise<{ ok: true; id: number } | { ok: false; error: string; field: 'photo' | 'alt' }>`**<br>
Keep a picture: checked, at the end of the list (the main one when it is the first).

- `t`: The model or kit model.
- `upload`: The file.
- `alt`: What it shows, in words. Needed.
- `credit`: Where it came from: a name and an address.
- Returns The picture's id, or what is wrong and with which box.

**`makeMain(t: Target, id: number, s?: Store): Promise<boolean>`**<br>
Make this picture of `t` the main one: it goes first, the others keep their order after it.

**`removePicture(t: Target, id: number, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Take a picture of `t` off; the next one becomes the main one.

**`pictureFile(file: string, s?: Store): Promise<{ type: string; body: Uint8Array } | null>`**<br>
The picture's bytes for its address, only when the hash in the address matches.

## `place.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/place.ts). Whose program a piece of work is for. On an ordinary server there is one, and nothing here does anything. On a demo server (DEMO=on, [opencinecheck.com/docs/hosting/demo](/docs/hosting/demo)) each visitor has a copy of their own: hooks.server.ts runs every request inside the visitor's place, and `db()` answers with that place's database. Work that isn't inside a place gets no database at all, so a mistake shows as an error and never as somebody else's data.

**`interface Place`**<br>
One program among several on this server.

```ts
interface Place {
	/** Its database, opened when it is asked for. */
	open(): Promise<Store>;
	/** Takes an email in place of sending it. */
	mail(m: OutgoingEmail): void;
	/** Since when its minute jobs could have run: a copy that rested ran none meanwhile, and that is no trouble. */
	jobsSince?(): number;
}
```

**`placeNow(): Place | null`**<br>
The place this work is for. Null on an ordinary server.

**`inPlace<T>(place: Place, fn: () => T): T`**<br>
Does `fn`, and all that it starts, in a place.

**`demoOn(): boolean`**<br>
Is this a demo server? Set once, in the environment, by whoever runs it.

**`demoWord(): string`**<br>
What DEMO says: empty when it is unset or off.

## `plugin-api-parts.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-api-parts.ts). The API addresses plugins add, and running one. One of the parts of plugins.ts.

**`apiParts(s?: Store): Promise<ApiParts>`**<br>
What installed plugins add to the API (`apiRoutes`, `apiScopes`, `apiSchemas`). The first plugin to name an address, an operation, a scope or a shape has it. The plugin that answers the API puts its own before these.

**`runApiPart(op: string, call: ApiCall, origin: string, staffId: number | null, s?: Store): Promise<ApiAnswer>`**<br>
Run one of those routes as its own plugin: its settings, its tables, and the person signed in from an app (or none).

**`apiRequest(req: ApiRequest, origin: string, s?: Store): Promise<ApiAnswer | null>`**<br>
A request to /api/v1/… ([opencinecheck.com/docs/developers/api](/docs/developers/api)): answered by the first installed plugin with an `api` handler, or null when none is installed. An app's token signs in the person it was made for, so what they do is on the record as theirs; a key is the handler's to check.

- `req`: The request as read: its method, path, headers and body.
- `origin`: The address of this server, for links in the answer.
- Returns The status, headers and body to send.

## `plugin-core.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-core.ts). What plugins may do to the core (CoreApi in plugin-api.ts), always through the core's own functions and checks.

**`coreFor(staffId: number | null, s?: Store): CoreApi`**<br>
The core as a plugin may use it. Every write goes through the same functions the pages use, so a plugin can't skip a check or the audit log.

- `staffId`: Who is doing it, or null when nobody is signed in (a public page, a minute job).
- `s`: The transaction the hook runs in, if there is one.
- Returns The calls a plugin finds as `ctx.core`.
- Throws Only from `code()`, when nobody is signed in: a sign-in code belongs to one person.

## `plugin-gear.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-gear.ts). What plugins say about gear: sets, prices, worth, limits, more stock, labels, pictures. Each asks every plugin that is on the same question. One of the parts of plugins.ts.

**`gearSets(s?: Store): Promise<GearSet[]>`**<br>
Gear offered under one name on New booking, from the first switched-on plugin that offers any (Packages): each with a name and at least one kind of gear. A failing plugin is logged and offers none.

- Returns Empty when no plugin offers any.

**`gearSetsBooked(e: { bookingId: number; sets: Array<{ id: number; qty: number; parts: GearSetPart[] }> }, staffId: number | null, s?: Store): Promise<void>`**<br>
Inside a booking's transaction: tell the plugin whose sets these are. A failure is thrown, so nothing is booked.

- Throws An Error when no plugin offers sets, or what the plugin threw.

**`bookingPrice(e: PriceAsk, s?: Store): Promise<BookingPrice | null>`**<br>
What a booking being made costs, from the first switched-on plugin that answers (Pricing); null with none. Words only, capped; a failing plugin is logged and skipped.

- `e`: Who, when, and the gear on the page.
- Returns A rate for each kind of gear, a total and a line about it.

**`findPictures(words: string, s?: Store): Promise<PictureAnswer | null>`**<br>
Pictures of gear on the web, from the first switched-on plugin that can look (its `pictureSearch`); null with none. With no words it only says where it would look. Titles as plain words, addresses http or https only; a failing plugin is logged and skipped.

- `words`: What to look for.
- Returns Who answered, with the pictures or the problem.

**`groupField(s?: Store): Promise<GroupField | null>`**<br>
The group box on a person's form, when a switched-on plugin keeps the groups (the CRM's companies).

**`afterGroup(e: { borrowerIds: number[]; group: string }, staffId: number | null, s?: Store): Promise<void>`**<br>
Tell plugins staff set the group of these people. After commit; a failure is logged and undoes nothing.

**`itemValues(itemIds: number[], s?: Store): Promise<{ values: Record<number, number>; known: boolean }>`**<br>
What items are worth: each one's own Value, else its model's (core fields, [opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)), then what plugins that answer `itemValues` say for the rest. The first answer for an item wins. Always known: the core keeps values.

- `itemIds`: The items asked for.
- Returns Cents by item. One nobody knows the value of isn't there.

**`modelValues(itemIds: number[], s?: Store): Promise<{ values: Record<number, number>; known: boolean }>`**<br>
What one piece of each model is worth (counted stock): its Value (a core field), then what plugins that answer `modelValues` say for the rest.

- `itemIds`: The models asked for: their ids, whatever the name says.
- Returns Cents by model.

**`availabilityLimit(s: Store | undefined, e: AvailabilityEvent): Promise<number | null>`**<br>
The lowest limit any plugin sets, or null. Combined with Math.min over what the core says is free.

**`stockSupply(s: Store | undefined, modelId: number): Promise<StockSupply[]>`**<br>
Stock lent for a time to a labeled model (`stockSupply`), from every plugin that answers it. Entries that make no sense (no dates, a key used twice, a quantity out of range) are left out; a failing plugin is skipped.

- `modelId`: The model.
- Returns Each lot with its dates and how many.

**`labelFormats(s: Store | undefined): Promise<{ stocks: Array<{ id: string; stock: LabelStock }>; manage: Array<{ label: string; href: string }> }>`**<br>
Label stocks from every plugin that answers `labelFormats`, each checked by `checkStock` (one that fails is left out and logged), with an id of `<plugin id>:<key>`. `manage` links are the plugins' own pages.

- Returns The stocks to choose from, and links to where they are set up.

**`interface PluginLabelPiece`**<br>
What one plugin offers to print on labels, with its key and words made safe.

```ts
interface PluginLabelPiece extends LabelPiece { from: string }
```

**`labelPieces(gear: { items: number[]; kits: number[]; models: number[] } | null, s?: Store): Promise<PluginLabelPiece[]>`**<br>
What plugins offer to print on labels (`labelPieces`): at most 20 from each, keyed `<plugin id>.<key>`.

- `gear`: The gear to answer for; null for the names only.
- Returns A plugin that fails is left out and logged: the label prints without it.

**`extraCharges(bookingId: number, s?: Store): Promise<Array<ExtraCharge & { plugin: string }>>`**<br>
Billable lines plugins add to a booking (services), checked: a label, a whole qty 1–9999, whole cents 0–100,000,000.

- `bookingId`: The booking.
- Returns Each line with the plugin it is from. One that doesn't pass is left out.

**`bookingCosts(bookingIds: number[], s?: Store): Promise<Array<BookingCost & { plugin: string }>>`**<br>
Costs plugins know of on these bookings (a subrental), checked: one of the bookings asked about, whole cents. Only what everybody on staff may see and what is known: `bookingResults` (booking-results.ts) has the rest, and says what is missing.

- `bookingIds`: The bookings.
- Returns Each cost with the plugin it is from. One that doesn't pass is left out.

**`latestReturn(s: Store | undefined, bookingId: number): Promise<{ at: Date; reason: string } | null>`**<br>
The earliest "latest return" any plugin sets for a booking, with its reason, or null.

- `bookingId`: The booking.
- Returns Null when no plugin sets one.

**`waitingFor(staff: { id: number; role: 'admin' | 'staff'; all?: boolean; perms?: readonly string[] }, s?: Store): Promise<Array<Omit<Waiting, 'href'> & { href: string; plugin: string }>>`**<br>
Everything installed plugins say is waiting for this person, largest first. A plugin that fails is left out.

- `staff`: Who is looking. A plugin they may not use says nothing.
- Returns A count, words and a link for each.

## `plugin-page.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-page.ts). A plugin's page and what its loader is handed, shared by the page itself (/p/&lt;id>/&lt;sub>) and by the blocks it fetches afterwards (/p/&lt;id>/later/&lt;block>/&lt;sub>): the same permission is checked for both.

**`pageFor(event: Ev): Promise<{ on: { plugin: Plugin; settings: Record<string, unknown>; }; page: PluginPage; }>`**<br>
The plugin's page at this address, for somebody who may open it.

- Returns The plugin, its settings and the page.
- Throws error(404) when the plugin is off or has no such page, error(403) when this person may not open it.

**`pageContext(event: Ev, settings: Record<string, unknown>): Promise<PageContext>`**<br>
What a plugin's page is handed. Its address is without `/admin`, as the plugin wrote it.

**`laterBlocks(event: Ev, on: Awaited<ReturnType<typeof pageFor>>['on'], page: PluginPage, id: string): Promise<Block[] | null>`**<br>
One block a page left for later, made now: its blocks, or null when the page has none by that name.

**`withCharts(event: Ev, on: Awaited<ReturnType<typeof pageFor>>['on'], page: PluginPage, out: unknown): Promise<unknown>`**<br>
The page with its later blocks in place, made one after another: for a browser without JavaScript.

**`runPageAction(staff: App.Locals['staff'], pluginId: string, page: PluginPage, ctx: PageContext, name: string, form: FormData): Promise<{ status: 200 | 400 | 403 | 500; answer: Record<string, unknown>; to?: string }>`**<br>
Runs one of a page's actions as the signed-in person: one only administrators may use is refused to others, and one that fails is said in words. Shared by the plugin's own page and its part of a record's page.

- `staff`: Who pressed it.
- `pluginId`: The plugin whose page it is.
- `page`: The page that has the action.
- `ctx`: What the action is given, from `pageContext`.
- `name`: The action's name, as the form sent it.
- `form`: What was filled in.
- Returns The answer as the page shows it, its status, and where the plugin sends the person on to, when it does.
- Throws error(404) when the page has no such action.

## `plugin-sets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-sets.ts). Installing a starter set (src/lib/plugin-sets.ts), from Settings → Plugins or the first-run question ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins), step 7): each of its plugins not yet on is installed in order, one that fails is skipped and named, and the set's own choices are made for the plugins this press installed, where nobody chose yet.

**`installPluginSet(set: PluginSet, staffId: number | null): Promise<{ added: string[]; failed: string[]; chose: Array<{ plugin: string; said: string }> }>`**<br>
Installs the plugins of a set that aren't on yet. One that fails doesn't stop the others.

- `set`: The starter set chosen.
- Returns What was installed, what couldn't be, and the choices the set made.

## `plugin-settings.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-settings.ts). A plugin’s settings: read from a form or the API, checked, saved. One of the parts of plugins.ts.

**`settingsChanged(fields: readonly SettingField[], was: Record<string, unknown>, now: Record<string, unknown>): string`**<br>
What changed in a plugin's settings, for Settings → Activity: "Points: 1 → 2. Reminders: on". A password, and anything of several lines, only that it changed.

**`saveSettings(id: string, form: FormData, staffId: number | null, s?: Store): Promise<{ ok: boolean; message: string; field?: string }>`**<br>
Saves a plugin's settings form. All of it is checked first, so nothing is half saved.

- `id`: The plugin.
- `form`: Its boxes, each under its setting's key.
- Returns What to say on the page; `field` is the setting that was refused.

**`settingsProblem(id: string, values: Record<string, unknown>, s?: Store): Promise<string | null>`**<br>
Why these values can't be saved, or null when they can. Writes nothing.

**`changeSettings(id: string, values: Record<string, unknown>, staffId: number | null, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Change some of a plugin's settings and keep the rest, by the same checks as its form.

**`presetSettings(id: string, values: Record<string, string>, staffId: number | null, s?: Store): Promise<string[]>`**<br>
A starter set's chosen values for one plugin, applied only to settings still at their default and never saved before, so a choice someone made is kept. Goes through saveSettings, so the same checks and audit apply. Returns what it set, as "Who approves is now “The class’s instructor (with Class rosters)”".

- `id`: The plugin.
- `values`: The values, by the setting's key.
- Returns A sentence for each one that was set.

**`validMonthDay(t: string): boolean`**<br>
Is this a day of the year, as `MM-DD`? February 29 counts.

**`settingsFor(id: string, s?: Store): Promise<Record<string, unknown>>`**<br>
A plugin's settings by its id, or nothing for one that isn't there.

## `plugin-state.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-state.ts). Which plugins there are, which are on, their settings as saved, and their migrations. One of the parts of plugins.ts, which everything else imports from.

**`audiencesOf(raw: unknown): PluginAudience[]`**<br>
A plugin's "best for" tags, only known ones, in the list's order; none means Everyone. An uploaded plugin's are checked like the rest.

**`setPluginSource(fn: () => Plugin[]): void`**<br>
Says where the built-in plugins come from. The host never imports them itself, so a test can run it with its own.

**`setUploadedPlugins(list: Plugin[]): void`**<br>
Plugins an admin uploaded (plugin-uploads.ts keeps this list). A built-in id always wins.

**`builtInPlugins(): Plugin[]`**<br>
The plugins that come with the program.

**`isUploaded(id: string): boolean`**<br>
Did an administrator upload this one?

**`allPlugins(): Plugin[]`**<br>
Every plugin there is, on or off. A built-in one wins over an uploaded one of the same name.

**`states(s?: Store): Promise<Map<string, StateRow>>`**<br>
Each plugin’s saved row, by its id.

**`pluginDb(s?: Store): PluginDb`**<br>
What a plugin gets: `?` placeholders, answers awaited. Inside a custody transaction it runs inside it.

**`settingsOf(p: Plugin, row: StateRow | undefined): Record<string, unknown>`**<br>
A plugin's settings, with the default for each one that isn't saved. A secret is still sealed in here.

**`openSettings(p: Plugin, raw: Record<string, unknown>): Record<string, unknown>`**<br>
Settings as the plugin reads them on the server: secret fields decrypted ('' when unset or unreadable).

**`enabledPlugins(s?: Store): Promise<Array<{ plugin: Plugin; settings: Record<string, unknown> }>>`**<br>
The plugins that are on, with their settings opened. Every hook starts from this list.

**`pluginList(s?: Store): Promise<{ id, name, description, enabled, fields, values, needs, page, category, bestFor, icon, area, adds, worksWith, uploaded, installedBefore, problem }[]>`**<br>
Every plugin with its state, for the settings page.

- Returns No secret setting's value, only whether it is set.

**`setEnabled(id: string, on: boolean, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Switch a plugin on (running its new migrations first) or off. Its tables stay when it is off.

- `id`: The plugin.
- `on`: Install, or uninstall.
- Returns False when there is no such plugin.

**`runPending(p: Plugin, s?: Store): Promise<number>`**<br>
Run the migrations an installed plugin hasn't run yet, in one transaction (all or none). Throws if one fails. Returns how many ran. Used after an update, and before an uploaded file replaces the old one.

- `p`: The plugin.
- Returns How many ran.

**`isInstalled(id: string, s?: Store): Promise<boolean>`**<br>
Is this plugin installed (switched on) now?

**`wasInstalled(id: string, s?: Store): Promise<boolean>`**<br>
Was it ever installed here? One that was has a row, on or off.

**`catchUpMigrations(s?: Store): Promise<string[]>`**<br>
After an update (a new version of the app, or an uploaded file replaced): run the migrations an installed plugin hasn't run yet, each plugin in its own transaction. One that fails is switched off with the reason kept, which its card on the Plugins page shows; the others carry on. Returns the ids switched off.

- Returns The ids switched off.

**`hookContext(s: Store | undefined, settings: Record<string, unknown>, staffId: number | null): Promise<HookContext>`**<br>
What a hook is given: the database, the core, the plugin's settings, the time and the program's words.

**`ctxFor(s: Store | undefined, settings: Record<string, unknown>, staffId: number | null): Promise<HookContext>`**<br>
As `hookContext`, for the parts of plugins.ts.

**`migrationFor(m: Plugin['migrations'][number], d: 'sqlite' | 'postgres'): string`**<br>
A plugin migration in the store's dialect: `postgres` text when the plugin gives one, else the shared `sql`.

## `plugin-uploads.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-uploads.ts). Plugins an administrator uploads ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Write your own"). Off unless the server's owner sets PLUGIN_UPLOADS=on: an uploaded plugin is JavaScript that runs inside the app with all of its rights, so turning it on is the owner's decision, not a button in the app. Files live in one folder (PLUGIN_DIR, or `plugins` next to the SQLite file, or data/plugins), one `<id>.mjs` each, and nothing outside it is ever loaded as a plugin.

**`UPLOAD_MAX_BYTES = 256 * 1024`**<br>
The largest plugin file.

**`uploadsOn(): boolean`**<br>
May administrators upload plugins here? Off unless the server's owner turned it on: a plugin can do anything the program can.

**`pluginDir(): string`**<br>
Where uploaded plugins are kept: beside the database, so one backup has both.

**`tablePrefix(id: string): string`**<br>
The table prefix a plugin's tables must use: p_&lt;id with dashes as underscores>_.

**`uploadProblems(p: unknown, builtIn: string[]): string[]`**<br>
What's wrong with an uploaded plugin object, in words, or [] when it can be installed. It checks shape and the rules plugins follow (prefixed tables); it is not a sandbox and says so on the page.

- `p`: What the file exports.
- `builtIn`: The ids of the plugins that come with the app.
- Returns Twelve at most.

**`interface UploadedInfo`**<br>
An uploaded file. `sha` tells whether two servers have the same one.

```ts
interface UploadedInfo { id: string; file: string; sha: string; bytes: number }
```

**`uploadedInfo(): UploadedInfo[]`**<br>
The uploaded plugins that are loaded.

**`loadUploaded(): Promise<void>`**<br>
Load every uploaded plugin (on start, and after each upload or removal). A broken file is skipped and logged.

**`saveUpload(name: string, bytes: Uint8Array): Promise<{ ok: true; id: string; name: string; updated?: boolean } | { ok: false; problems: string[] }>`**<br>
Take an uploaded file: checked, loaded, then kept as &lt;id>.mjs (an upload with the same id replaces it).

- `name`: The file's name. Only its ending counts.
- `bytes`: The file.
- Returns The plugin's id and name, with `updated` when it replaced one; or every problem, and nothing has changed.

**`removeUpload(id: string): Promise<boolean>`**<br>
Take an uploaded plugin's file away. Its tables and records stay, as for any plugin switched off.

## `plugin-view.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugin-view.ts). A plugin as Settings shows it: its description and what it adds in the site's own words (Student, Checkout; Customer, Rental), its settings with their values (a secret only says whether it is set), and its Open link only for someone its main page lets in, the same check the page itself makes.

**`fitsProgram(bestFor: PluginAudience[], audience: 'school' | 'rental' | 'other'): boolean`**<br>
Is a partner plugin for this kind of program? A school isn't offered a rental-house plugin, nor a rental house a school one; a partner for everyone, or for both, always shows.

**`pluginViews(staff: App.Locals['staff'], terms: Terms): Promise<{ description, adds, worksWith, fields, page, id, name, enabled, values, needs, category, bestFor, icon, area, uploaded, installedBefore, problem }[]>`**<br>
Every plugin, as Settings → Plugins shows it to this person.

- `staff`: Who is looking. What they may not open has no link.
- `terms`: The program's words, put in place of the plugins' own.
- Returns In the order of the list.

## `plugins.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/plugins.ts). The plugin host ([src/lib/plugin-api.md](/docs/developers/plugin-contract)). The core's logic never imports a plugin: the app's entry (hooks.server.ts) hands the host the list of plugins the build includes, and the host decides which are switched on. The one other place that names plugins is $plugins/components, which the plugin page route imports so the browser bundle carries each plugin's page component (a build has to name its components somewhere).

Also passes on `audiencesOf`, `setPluginSource`, `setUploadedPlugins`, `builtInPlugins`, `isUploaded`, `allPlugins`, `pluginDb`, `settingsOf`, `openSettings`, `enabledPlugins`, `pluginList`, `setEnabled`, `runPending`, `isInstalled`, `wasInstalled`, `catchUpMigrations`, `hookContext`, `migrationFor` from `./plugin-state.ts`.

Also passes on `settingsChanged`, `saveSettings`, `settingsProblem`, `changeSettings`, `presetSettings`, `validMonthDay`, `settingsFor` from `./plugin-settings.ts`.

Also passes on `apiParts`, `runApiPart`, `apiRequest` from `./plugin-api-parts.ts`.

Also passes on `gearSets`, `gearSetsBooked`, `bookingPrice`, `findPictures`, `groupField`, `afterGroup`, `itemValues`, `modelValues`, `availabilityLimit`, `stockSupply`, `labelFormats`, `labelPieces`, `extraCharges`, `bookingCosts`, `latestReturn`, `waitingFor` from `./plugin-gear.ts`.

**`interface Refused`**<br>
A plugin's no, and what the person at the counter can do about it. `hold` keeps the scan until that is done.

```ts
interface Refused {
  reason: string;
  hold: boolean;
  action?: PluginAction;
  /** The plugin that asked to wait. */
  plugin?: string;
}
```

**`beforeCheckout(s: Store | undefined, e: CheckoutEvent, staffId: number | null): Promise<Refused | null>`**<br>
Inside the custody transaction: the first refusal wins. A refusal that doesn't ask to hold beats one that does, so a scan is only kept waiting when everything that refused it is a wait (a signature), never a real "no".

- `e`: The booking and the piece.
- Returns Null when no plugin minds.

**`beforeTransfer(s: Store | undefined, e: TransferEvent, staffId: number | null): Promise<Refused | null>`**<br>
Plugins' beforeTransfer hooks: the first refusal or hold, else null. A failing plugin refuses, in words.

**`safeAction(a: PluginAction | undefined): PluginAction | undefined`**<br>
A plugin's link stays inside the app: a path starting with one slash, nothing else (at() adds /admin).

**`type SaidByPlugin`**<br>
A notice, with the plugin it comes from: its id, icon and area (the color its icon wears).

```ts
type SaidByPlugin = PluginNotice & { plugin: string; icon: string; area: AreaKey };
```

**`bookingNotices(e: BookingLook, s?: Store, may?: (permission: string) => boolean): Promise<SaidByPlugin[]>`**<br>
What switched-on plugins want staff to see on a booking. A failing plugin is logged and skipped.

- `may`: The rights of who looks: a notice that asks for one they lack is left out, and every such notice without this.

**`bookingLinks(e: BookingEvent, s?: Store): Promise<Array<PluginAction & { plugin: string; beside?: 'checkout' | 'checkin'; print?: boolean }>>`**<br>
Links switched-on plugins offer on a booking's page. Same-app paths only; a failing plugin is skipped.

**`recordLinks(e: GearRecord, s?: Store): Promise<Array<PluginAction & { plugin: string }>>`**<br>
Links switched-on plugins offer on an item's or a kit's page. Same-app paths only; a failing plugin is skipped.

**`aboutLinks(e: AboutRecord, may: (plugin: string) => boolean, s?: Store): Promise<Array<PluginAction & { plugin: string }>>`**<br>
Links switched-on plugins offer on any other record's page (a person, a model, an invoice).

- `e`: Which record.
- `may`: Whether this person may open that plugin: links to one they may not open are left out.
- Returns The links, in the plugins' order; a failing plugin is skipped.

**`interface PartShown`**<br>
A plugin's part of a record's page, ready to draw: whose it is, its icon and area, and which of its pages takes its forms.

```ts
interface PartShown {
  plugin: string;
  name: string;
  icon: string;
  area: AreaKey;
  title: string;
  page: string;
  link?: PluginAction;
  blocks: Block[];
}
```

**`recordParts(who: Parameters<typeof askedBy>[0], e: PartOf, s?: Store): Promise<PartShown[]>`**<br>
What switched-on plugins know about one record, for its own page (the `recordParts` hook).

- `who`: Who looks: a plugin they may not open has no part.
- `e`: Which record.
- Returns In the plugins' order; a failing plugin is skipped, and a block the core can't draw is left out.

**`listLinks(who: Parameters<typeof askedBy>[0], e: AttentionList, s?: Store): Promise<Array<PluginAction & { note?: string }>>`**<br>
What installed plugins offer to do about a whole list on Home.

**`interface AskedColumn`**<br>
A plugin's column as a list has it: its key says whose it is (`pricing.owed`), and its cells are by booking.

```ts
interface AskedColumn {
  key: string;
  label: string;
  kind: 'text' | 'tags' | 'money';
  shown: boolean;
  choices: string[];
  from: string;
  cells: Record<number, Omit<BookingCell, 'bookingId'>>;
}
```

**`bookingColumns(who: Parameters<typeof askedBy>[0], e: ListAsk, s?: Store): Promise<AskedColumn[]>`**<br>
What installed plugins put beside bookings in a list, asked as one member of staff.

- `who`: Whoever is looking: a plugin leaves out what they may not see.
- `e`: The list and its bookings, any number of them; `wanted` by the whole key (`pricing.owed`).
- Returns Each plugin's columns. One that fails has none, and one that fails halfway says so in the rows it left out.

**`foundIn(who: Parameters<typeof askedBy>[0], words: string, s?: Store): Promise<Array<{ key: string; label: string; rows: Array<{ label: string; note: string; href: string; icon: string; area: AreaKey }> }>>`**<br>
What installed plugins have for the words typed in Find.

- `words`: As they were typed.
- Returns A group for each plugin that found something, at most six rows of it.

**`pluginPages(s?: Store): Promise<Array<{ label: string; href: string }>>`**<br>
The pages installed plugins have in the menu, by name: where a button may stand that is about no one record.

**`pageLinks(who: Parameters<typeof askedBy>[0], href: string, s?: Store): Promise<Array<PluginAction & { plugin: string }>>`**<br>
What installed plugins offer under a plugin's page that shows no one record.

**`recordPages(s?: Store): Promise<Array<{ kind: string; name: string; href: string }>>`**<br>
Every kind of record that has a page now: the core's, then installed plugins' in their order.

**`recordNames(kind: string, ids: number[], s?: Store): Promise<Map<number, string> | null>`**<br>
What some records of one kind are called.

- `kind`: A kind of `recordPages`, or `kit_model`.
- `ids`: Their ids, at most 500 of them.
- Returns The names by id, without the ones that aren't there (a booking has none: its number is its name, so ''); null when nobody can say for that kind.

**`notFreeLinks(e: NotFree, s?: Store): Promise<Array<PluginAction & { plugin: string }>>`**<br>
Links switched-on plugins offer when a new booking is refused because gear isn't free. As `recordLinks`.

- `e`: Who it was for, when, and what is short.
- Returns The links, in the plugins' order.

**`scanStop(way: 'out' | 'in', bookingId: number | null, raw: string, s?: Store): Promise<(ScanStop & { code: string }) | null>`**<br>
Before a scan box (or a program's one scan) checks anything out or in: a plugin may stop a tag's number that only says the gear is near. Null for a label, and for a tag nobody stops. A failing plugin is logged and skipped.

- `way`: Which box it was read into.
- `bookingId`: The booking's page, or null on the Scan page.
- `raw`: What was read.
- Returns What to say, and the tag's number as it is stored.

**`stoppedScan(way: 'out' | 'in', bookingId: number | null, raw: string, s?: Store): Promise<null | { list, ok, calm, verdict, message }>`**<br>
The same, as a scan box shows it: an answer, not a refusal, with the numbers going along to the list.

**`scanNotes(e: ScanDone, s?: Store): Promise<string[]>`**<br>
What is said with a scan that went through, at most five lines: a kit that goes out short, then what switched-on plugins say.

**`scanLinks(e: ScannedEvent, s?: Store): Promise<Array<PluginAction & { plugin: string }>>`**<br>
What switched-on plugins offer to do next about something scanned that wasn't a check-in. As `recordLinks`.

**`problemLink(e: { itemId: number; itemCode: string; bookingId: number | null }, staffId: number | null, s?: Store): Promise<PluginAction | null>`**<br>
Where a plugin takes a report of damage to an item (the first that answers). Same-app paths only.

**`lateGrace(s?: Store): Promise<number>`**<br>
Minutes past its return time before gear counts as late: the longest any switched-on plugin allows, 0 with none.

**`borrowerNotices(e: BorrowerEvent, s?: Store): Promise<SaidByPlugin[]>`**<br>
What switched-on plugins want staff to see on a borrower.

**`bookingSteps(e: BorrowerEvent, s?: Store): Promise<BookingStep[]>`**<br>
What a person needs before they can book or pick up, from every switched-on plugin: what is missing first. A plugin that fails is left out, and the booking itself still asks it.

**`pdfSections(e: { kind: string; ref: number | null; fill: Record<string, string>; fixedAt?: string | null }, s?: Store): Promise<Array<{ heading?: string; text: string }>>`**<br>
Sections switched-on plugins add to a document of `kind` (never the document's own plugin twice: it passes its own sections in the spec). Text only, capped; a failing plugin is logged and skipped.

**`billTo(e: BillToEvent, s?: Store): Promise<{ party: { label: string; lines: string[] } | null; actions: PluginAction[] }>`**<br>
Who a document is billed to (see `billTo` in plugin-api.ts): the first switched-on plugin that gives a party wins; every plugin's link to change it is kept (same-app paths only). Text only, capped; a failing plugin is logged and skipped, so the document is billed to the borrower as before.

- `e`: Which document, and its borrower.
- Returns `party` is null when it goes to the borrower.

**`runTicks(s?: Store, now?: Date): Promise<number>`**<br>
Each plugin's minute job (webhook deliveries, reminders), one after another, outside any transaction. A failure is logged and never stops the others. Returns how many ran.

- Returns How many ran.

**`minuteJobs(): Promise<void>`**<br>
Everything a program does by itself each minute. Each part writes down how it went (jobs.ts); the timer's own row says the minute came round at all.

**`startTicks(): void`**<br>
Start the minute timer (hooks.server.ts), unless JOBS=off. One run at a time.

**`mayPay(s: Store | undefined, invoiceId: number): Promise<{ ok: true; until: Date | null } | { ok: false; error: string }>`**<br>
May this invoice be paid now: every plugin is asked, the first no is the answer, and the earliest time is. A plugin that fails is logged and left out: it can't stop somebody paying what they owe.

**`paymentReceived(s: Store | undefined, e: PaymentEvent): Promise<boolean>`**<br>
A payment a provider confirmed: each plugin's paymentReceived, in one transaction per plugin.

**`beforeBooking(s: Store | undefined, e: NewBookingEvent, staffId: number | null): Promise<Array<{ source: string; reason: string; field?: 'pickup' | 'return'; failed?: true }>>`**<br>
Inside the booking's transaction: every plugin's refusal (empty: none refuses), each with the plugin's name so staff can tell which rule said no. A failing plugin refuses, in words.

**`afterBooking(s: Store | undefined, e: BookingEvent, staffId: number | null): Promise<void>`**<br>
Tells the plugins a booking was made or changed. They run in the same transaction.

**`afterCheckout(s: Store | undefined, e: OutEvent, staffId: number | null): Promise<void>`**<br>
Tells the plugins gear went out.

**`afterCancel(s: Store | undefined, e: BookingEvent, staffId: number | null): Promise<void>`**<br>
Tells the plugins a booking was cancelled.

**`afterReopen(s: Store | undefined, e: BookingEvent, staffId: number | null): Promise<void>`**<br>
Tells the plugins a cancelled booking was put back.

**`pluginEvents(s?: Store): Promise<Awaited<ReturnType<CoreApi['pluginEvents']>>>`**<br>
Events installed plugins declare, each type prefixed with its plugin's id (so none can pass as the core's).

- Returns Each with the actions of the activity record that mean it, and the kind of record it is `about` when it says.

**`afterCheckin(s: Store | undefined, e: CheckinEvent, staffId: number | null): Promise<void>`**<br>
After a check-in commits. A failure is logged and never undoes the check-in.

**`beforeBookingChange(s: Store | undefined, e: BookingChangeEvent, staffId: number | null): Promise<string | null>`**<br>
Inside a change's transaction, before a made booking's lines or return time change: the first refusal, or null. A failing plugin refuses, in words (as beforeBooking does).

**`ownMailConnected(e: { provider: string; address: string; refresh: string }, staffId: number, s?: Store): Promise<boolean>`**<br>
Hands somebody's own mailbox to the plugin that keeps those (`ownMailConnected`). False when no installed one does.

**`sentAs(e: { to: string; subject: string; text: string; kind: string; attachments: EmailAttachment[] }, staffId: number, s?: Store): Promise<{ plugin: string; r: EmailResult } | null>`**<br>
An email somebody sends with a button, offered to the plugins (`sendAs`). Null when it goes the program's way. A plugin that breaks is passed over.

**`staffHolds(s: Store | undefined, e: StaffLeaver, by: number): Promise<Array<Omit<StaffHold, 'href'> & { id: string; plugin: string; from: string; href?: string }>>`**<br>
What still names somebody who leaves the staff, from every installed plugin (`staffHolds`). A plugin that fails is listed as something to look at, so nobody takes silence for "nothing".

- `e`: Who leaves, or left.
- `by`: Who is asking.
- Returns Each thing with `id` ("&lt;plugin>.&lt;key>") and the plugin's name in `from`.

**`staffLeaves(s: Store | undefined, e: StaffLeaver & { to: { id: number; name: string } | null }, held: Array<{ plugin: string; key: string }>, by: number): Promise<{ notes: string[]; failed: string[] }>`**<br>
Gives on or stops what was ticked, each plugin in a transaction of its own: one that fails changes nothing of its own and stops no other.

- `e`: Who left and who gets it.
- `held`: The ticked things, as `staffHolds` gave them.
- `by`: Who does this.
- Returns What the plugins say, and the names of those that failed.

**`keepsPerson(s: Store | undefined, e: { borrowerIds: number[]; before?: string }): Promise<Array<PersonKept & { plugin: string }>>`**<br>
Whose details have to stay, and why, from every installed plugin (`keepsPerson`). A plugin that fails keeps everybody it was asked about: silence must never read as "nothing is open".

- `e`: Who, and since when a visit counts (the nightly run only).
- Returns One row per person and plugin that keeps them.

**`forgetPerson(s: Store | undefined, e: BorrowerEvent, staffId: number | null): Promise<void>`**<br>
Inside the transaction that takes somebody's details off: every installed plugin clears its own. One that throws undoes all.

**`bellFor(staff: { id: number; role: 'admin' | 'staff'; all?: boolean; perms?: readonly string[] }, s?: Store): Promise<(Omit<Bell, 'href'> & { href: string; plugin: string }) | null>`**<br>
The bell for this person: the first installed plugin whose `bell` answers (a notifications plugin), or null.

- `staff`: Who is looking.
- Returns The count, what it is called, and where it leads.

**`missingPlugins(): Promise<string[]>`**<br>
Ids switched on in the database that no plugin answers to now: an uploaded file that is gone (a restore, a move).

**`kioskModes(staffId: number | null, s?: Store): Promise<KioskOffer[]>`**<br>
Every plugin's kiosk choices (`kioskModes`), installed or not, for the Kiosks plugin's setup page and its lock: whether each is ready (it and what it `needs` are installed), what to install first, and a choice's options now. A path that isn't one of the plugin's own pages is left out; a plugin whose options fail gives none.

- Returns Every choice, ready or not.

**`currencyOf(on: Array<{ plugin: Plugin; settings: Record<string, unknown> }>): string`**<br>
The currency prices are kept in (`Plugin.currency`), or '' when no installed plugin says one.

**`deliverNotice(input: NotifyInput, staffId: number | null, s?: Store): Promise<unknown>`**<br>
Hand a notice to the installed plugin that delivers them, or null when there is none.

**`useService(pluginId: string, service: string, args: unknown, staffId: number | null, s?: Store): Promise<unknown>`**<br>
A service an installed plugin offers others (`provides`, through `core.use`): null when that plugin is off or has no such service. It runs with its own settings, in the caller's store (and transaction). Its throw reaches the caller.

**`sitemapEntries(ctxFor0: (p: Plugin, settings: Record<string, unknown>) => Promise<import('../plugin-api.ts').PublicContext>, s?: Store): Promise<Array<{ path: string; lastmod?: string }>>`**<br>
Paths for /sitemap.xml from installed plugins' `sitemap`: each must be under that plugin's own `/pub/<id>/`. A plugin that fails is skipped.

- `ctxFor0`: Makes what a public page of this plugin is given.
- Returns Paths, and when each last changed if the plugin says so.

**`indexablePaths(s?: Store): Promise<string[]>`**<br>
Indexable public pages of installed plugins (`index: true`), as `/pub/<id>/<key>`: robots.txt allows these.

## `problem.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/problem.ts). Gear that came back damaged or never came back, said at the counter in one step (/checkin/problem): the piece comes off the booking if it is still on it, leaves service so nobody is handed it, and its notes say what happened.

**`type ProblemKind`**<br>
Came back damaged, or didn't come back.

```ts
type ProblemKind = 'damaged' | 'missing';
```

**`interface ProblemUnit`**<br>
The piece, where it is and who has it.

```ts
interface ProblemUnit {
	id: number; code: string; model: string; status: string; notes: string; kit_id: number | null; kit: string | null;
	assignment: number | null; out_on: number | null; borrower: string | null
}
```

**`problemUnit(itemId: number, s?: Store): Promise<ProblemUnit | undefined>`**<br>
Reads that, or undefined for an item that is gone.

**`interface ProblemInput`**<br>
What was said at the counter.

```ts
interface ProblemInput {
	itemId: number; bookingId: number | null; what: ProblemKind; note: string; day: string; booking: string; anyItem: boolean
}
```

**`reportProblem(p: ProblemInput, staffId: number | null, s?: Store): Promise<{ ok: true; message: string; short: ShortBooking[] } | { ok: false; message: string }>`**<br>
Takes the piece off its booking and out of service, and writes down why, all at once: gear that is broken can't be handed to the next person by mistake.

- `p`: The piece, what is wrong, and the booking it was on.
- Returns Also the bookings that are now short of gear, so somebody can act before the pickup.

## `public-context.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/public-context.ts). What a public page, public file or sitemap of a plugin gets (PublicContext): no one is signed in.

**`pluginCookies(cookies: Cookies, plugin: string, url: URL, wide?: boolean): NonNullable<PublicContext['cookies']>`**<br>
A plugin's own cookies on public pages: `pc_<plugin>_<name>`, httpOnly, SameSite Lax, for /pub/&lt;plugin>/ only. One with short addresses (/gear, /account) has them on the whole site, as `ps_<plugin>_<name>`: its own name, so a cookie left from before the short addresses never answers in its place.

- `cookies`: The request's cookies.
- `plugin`: The plugin's id.
- `url`: The page's address. Over https the cookies are sent over https only.
- `wide`: The plugin has short addresses.
- Returns `get`, `set` and `delete`, by the plugin's own names.
- Throws From `get`, `set` and the rest, for a name or value a cookie may not have.

**`networkKey(address: string): string`**<br>
A visitor's network address as a key a plugin can count with (an HMAC, 32 hex characters): never the address itself, and not reversible without the server's secret.

**`publicContext(plugin: string, settings: Record<string, unknown>, url: URL, rest: string, cookies?: Cookies, address?: string): Promise<PublicContext>`**<br>
What a plugin's public page is handed. No staff member is in it, so nothing on it can count as done by one.

- `rest`: What stands in the address after the page's key, often a secret from a link.

## `public-fetch.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/public-fetch.ts). Fetching a picture from an address somebody else chose (a search result): only from the public internet, whatever the address says or leads to. The name is looked up by the connection itself, and every answer must be public, so the address that was checked is the one connected to; each redirect is checked again from the start. Https on its usual port only, no cookies, no word about the page or the program, a time limit, and the size counted while it is read.

**`publicAddress(address: string): boolean`**<br>
Somebody's public address: not this machine, not its network, not an address that hides one of those.

**`testOrigin(): string | null`**<br>
A stand-in for the pictures of other sites, for the tests only: an address on this machine (`http://127.0.0.1` and a port). Anything else in PICTURES_TEST_ORIGIN is ignored.

**`pictureUrl(raw: string, base?: URL): URL | null`**<br>
An address a picture may be fetched from, or null. A plain http address is asked for over https.

- `raw`: What was pasted or found.
- `base`: The page it was found on, for an address that isn't a whole one.
- Returns Null for anything but https on its usual port, and for a private network's number.

**`type Fetched`**<br>
The file, or why there is none: not allowed, too large, not there, or on a site `may` said no to (and which).

```ts
type Fetched =
  | { ok: true; body: Uint8Array }
  | { ok: false; why: 'refused' | 'large' | 'gone' }
  | { ok: false; why: 'site'; site: string };
```

**`fetchPublic(raw: string, max: number, may?: (site: string) => boolean): Promise<Fetched>`**<br>
The bytes at an address, at most `max` of them. What they are is for the caller to check.

- `raw`: The address.
- `max`: The most bytes.
- `may`: Whether a site may be asked, by its name: for the first address and for each one it leads to.

## `public-page.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/public-page.ts). A plugin's public page ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Public pages"), at /pub/&lt;id>/&lt;key>/&lt;rest> or at a short address the plugin names (/gear, /account). No one is signed in. A private page's address carries its own proof (a token) and is never indexed; a page marked `index: true` is a shop window: indexable, with the head its load gives (title, description, canonical, structured data). Blocks, or a bundled plugin's own component (PUBLIC_PAGES). 404 while the plugin is off.

**`interface PageAsked`**<br>
Which plugin's page, and what follows it in the address.

```ts
interface PageAsked { plugin: string; key: string; rest: string }
```

**`askedAt(pathname: string): Promise<PageAsked>`**<br>
The page a short address opens. A plugin that is off still owns its addresses, so its page can say so.

- Throws error(404) when nothing has this address.

**`limitPublic(getIp: () => string, what: string, open: boolean): void`**<br>
A shop window is browsed page after page (and by search engines): a looser limit than a private link.

- Throws error(429) past 300 looks a minute from one network, or 60 for a private page and for forms.

**`loadPublic(e: Pick<RequestEvent, 'url' | 'getClientAddress' | 'setHeaders' | 'cookies' | 'locals'>, a: PageAsked): Promise<{ pageData, component, staffBack, plugin, key, head, indexed, open, siteName, brand, site }>`**<br>
Loads a plugin's public page.

- `e`: The request.
- `a`: Which plugin and which of its pages.
- Returns What the page is drawn from: blocks, or the data of a page with a component of its own.
- Throws redirect(301 or 303) to the short address when it has one; error(404) for no such page, error(429) for too many requests, error(503) for a plugin that was uninstalled.

**`actPublic(e: Pick<RequestEvent, 'url' | 'request' | 'getClientAddress' | 'cookies'>, a: PageAsked): Promise<Record<string, unknown> | ActionFailure<{ ok: boolean; message: string; _form: string; }> | ActionFailure<Record<string, unknown>>>`**<br>
Runs a form of a plugin's public page. The action's name comes in the field `_action`.

- `e`: The request, with the posted form.
- `a`: Which plugin and which of its pages.
- Returns What the plugin said. A refusal comes with status 400.
- Throws error(404) for no such page or action, error(429) for too many posts, and what the plugin itself refuses with.

## `qr.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/qr.ts). A QR code for a page: one SVG path, drawn on the server so the browser loads nothing for it.

**`qrPath(text: string): { path: string; n: number }`**<br>
A QR as one SVG path on an `n`-cell grid.

- `text`: What the QR says.
- Returns The path, and how many cells wide the grid is.

## `rate.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/rate.ts). A small in-memory rate limit for the pages anyone can reach (public plugin pages, incoming posts): at most `max` hits per key in `windowMs`. One process; enough to stop a script hammering a page.

**`noteProxy(h: Headers, now?: number): void`**<br>
Remembers that requests come through a proxy nobody told the server about.

**`countsTheProxy(now?: number): boolean`**<br>
Are all visitors counted as one, because of such a proxy? System status then says what to set.

**`networkKey(address: string): string`**<br>
One network: an IPv4 address as it is (an IPv4 address written as IPv6 too), an IPv6 address by its first 64 bits, since one home or office gets a whole /64.

**`allow(key: string, max: number, windowMs: number, now?: number): boolean`**<br>
Counts one hit and says whether it is within the limit. Kept in memory: a restart forgets it, and each server counts for itself.

- `key`: What is counted, for example a page's name and the visitor's address.

**`allowFrom(what: string, address: string, max: number, windowMs: number): boolean`**<br>
`allow` for one visitor's network: whichever of its own addresses an IPv6 visitor sends from, it is counted once.

## `read-post.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/read-post.ts). Reading a plugin form's post. A post over BODY_SIZE_LIMIT is refused by the Node adapter while it is read (a 413); the plugin page answers that in words on the page rather than with an error page.

**`readPost(request: Request): Promise<FormData | ActionFailure<Record<string, unknown>>>`**<br>
The post's fields, or a plain answer when it couldn't be read: a post over BODY_SIZE_LIMIT (several big photos at once) is refused by the server before any action runs, and says so in words instead of an error page.

- `request`: The post.
- Returns The form, or what the action answers with.

**`isPost(x: FormData | ActionFailure<Record<string, unknown>>): x is FormData`**<br>
Could the form be read? If not, what came back is the answer to give.

## `ready-email.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/ready-email.ts). The email that says a booking's gear is ready to pick up (automatic, off until chosen: src/lib/server/booking-emails.ts has its words). In a file of its own because it asks the custody rules, which the emails' own list never loads.

**`tellReady(now?: Date, s?: Store): Promise<number>`**<br>
Tells borrowers their gear is ready, once a booking has had everything set aside for a few minutes: a piece taken off the shelf by mistake and put back makes no email. Once a booking. Run every minute.

- Returns How many were told.

## `record-fields.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/record-fields.ts). Fields plugins add to models, kit models, items and borrowers: which apply now, their values, and saving one record (its page) or many (a list's bulk bar). Values live in `record_fields`, tied to the record's created_at.

**`type RoleLike`**<br>
Who is changing fields: a built-in role's name (tests, older callers) or what a person holds ([opencinecheck.com/docs/settings/roles](/docs/settings/roles)). A field marked `admin` needs `<plugin>.admin` (a core field: `settings`).

```ts
type RoleLike = 'admin' | 'staff' | Holder;
```

**`TABLE: Record<RecordKind, string>`**<br>
The table each kind of record is in.

**`interface LiveField`**<br>
A field that applies now, with its name in forms and sheets.

```ts
interface LiveField {
	plugin: string; pluginName: string; field: RecordField; unit: string; name: string; label: string; sign?: string
}
```

**`fieldChanging(l: { plugin: string; field: { key: string } }, kind: RecordKind, id: number, from: string | null, to: string | null, staffId: number | null, s?: Store): Promise<void>`**<br>
Tells a plugin that a field of its own is about to change, inside the change.

**`fieldsOn(kind: RecordKind, s?: Store, role?: RoleLike): Promise<LiveField[]>`**<br>
The fields on this kind of record: the core's own (value, purchase), the custom fields an administrator added, then those of the plugins switched on now, in plugin then declaration order.

- `kind`: A model, an item, or another kind that has fields.
- `role`: Who is looking. Left out, a field that only some may see isn't in the answer.
- Returns Each with its name in a form.

**`valuesOf(kind: RecordKind, ids: number[], s?: Store): Promise<Map<number, Record<string, string>>>`**<br>
Stored values for these records: id → form name → value. A value made for an earlier record with the same id (its created_at differs) is never read.

- `kind`: The kind of record.
- `ids`: The records.
- Returns A record without values isn't there.

**`fieldViews(kind: RecordKind, id: number, role: RoleLike, s?: Store): Promise<FieldView[]>`**<br>
The fields for one record's page, with its values.

- `kind`: The kind of record.
- `id`: The record.
- `role`: Who is looking. A field only administrators change is shown to others but not editable.
- Returns What a page needs to draw each one.

**`listColumns(kind: RecordKind, ids: number[], role: RoleLike, s?: Store): Promise<{ cols, cells }>`**<br>
Columns for a list: the fields that ask to be one, with each row's value as shown.

**`readFields(kind: RecordKind, f: FormData, role: RoleLike, bulk: boolean, s?: Store, only?: string): Promise<Plan>`**<br>
Read the fields out of a form. On a record's page an empty box empties it; in a bulk bar an empty box leaves it, and its Clear tick (`<name>__clear`) empties it. `only`: just this plugin's fields, for a form that shows just them (an unticked tick sends nothing, so the others' ticks would read as unticked). Fields only administrators change are skipped for anyone else.

- `kind`: The kind of record.
- `f`: The posted form.
- `role`: Who posted it.
- `bulk`: It is the bar that changes many records.
- `only`: A plugin's id.
- Returns What to write, and errors by the field's name in the form. Nothing is written yet.

**`writeFields(kind: RecordKind, ids: number[], plan: Plan, s?: Store, staffId?: number | null): Promise<number>`**<br>
Write a plan's values to these records (inside the caller's transaction). Returns how many values changed.

- `kind`: The kind of record.
- `ids`: The records.
- `plan`: What `readFields` answered.
- `staffId`: Who changes them, for the plugins that are told.
- Returns How many changed.

**`saveFields(kind: RecordKind, id: number, f: FormData, role: RoleLike, staffId: number | null, s?: Store, only?: string): Promise<{ errors: Record<string, string>; changed: number }>`**<br>
One record's page saved its fields: check, write, audit (counts only, never a value).

**`setField(kind: RecordKind, id: number, field: string, value: string, role: RoleLike, staffId: number | null, s?: Store): Promise<{ ok: true } | { ok: false; message: string; field: 'field' | 'value' | 'id' }>`**<br>
One field of one record, set by a program: named by its key or by what it is called, the value as a person types it.

- `kind`: The kind of record.
- `id`: The record.
- `field`: The field's key (`custom__brand`) or its name (“Brand”), in any case.
- `value`: What it becomes; empty empties it.
- `role`: Whose rights: a field only administrators change is refused to others.
- Returns Whether it was done, or why not and which of the two is wrong.

**`BULK_MAX = 500`**<br>
The most rows one bulk change takes.

**`tickedIds(kind: RecordKind, f: FormData, s?: Store): Promise<number[]>`**<br>
The ticked rows of a bulk post that exist: numbers only, each once, at most BULK_MAX.

**`bulkFields(kind: RecordKind, role: RoleLike, s?: Store): Promise<{ name, label, type, options, hint, clearable }[]>`**<br>
The plugin fields a bulk bar offers this person (an administrator's fields only to administrators).

## `record-lists.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/record-lists.ts). The lists of what a program keeps: models, items, kits, kinds of kit, and people. Each answers an address (a search, filters, an order) with columns and rows, as the lists of bookings do (booking-lists.ts), so every list on screen sorts by each of its columns and shows the ones this device chose. A field (a plugin's, or the program's own) is a column here without anybody asking: one that says `column` shows, and the rest wait under Columns.

**`modelList(p: URLSearchParams, who: Looker, cols: Chosen, size: Size, s?: Store): Promise<ListAnswer & { missing: string | null }>`**<br>
The models an address asks for (`modelsLike` has its parameters).

- `p`: The address's parameters.
- `who`: Whoever is looking: a field only some may see is a column for them alone.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns The rows with a cell for each column, and how many match.

**`itemList(p: URLSearchParams, who: Looker, cols: Chosen, size: Size, now?: Date, s?: Store): Promise<ListAnswer & { missing: string | null }>`**<br>
The labeled pieces an address asks for (`itemsLike` has its parameters).

- `p`: The address's parameters.
- `who`: Whoever is looking: a field only some may see is a column for them alone.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns As for `modelList`, with how many stand in each status.

**`kitList(p: URLSearchParams, cols: Chosen, size: Size, s?: Store): Promise<ListAnswer>`**<br>
The kits an address asks for (`kitsLike` has its parameters).

- `p`: The address's parameters.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns The rows with a cell for each column, and how many match.

**`kitModelList(p: URLSearchParams, who: Looker, cols: Chosen, size: Size, s?: Store): Promise<ListAnswer>`**<br>
The kinds of kit an address asks for (`kitModelsLike` has its parameters).

- `p`: The address's parameters.
- `who`: Whoever is looking: a field only some may see is a column for them alone.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns The rows with a cell for each column, and how many match.

**`peopleList(p: URLSearchParams, who: Looker, called: { person: string; group: string }, cols: Chosen, size: Size, s?: Store): Promise<ListAnswer & { groups: string[] }>`**<br>
The people an address asks for (`peopleLike` has its parameters).

- `p`: The address's parameters.
- `who`: Whoever is looking: a field only some may see is a column for them alone.
- `called`: What a person and their group are called here.
- `cols`: What this device chose, from `readColumns`.
- `size`: How many rows to read, once it is known how many there are.
- Returns The rows with a cell for each column, how many match, and the names of the groups there are.

## `record-part.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/record-part.ts). A plugin's part of a record's page (the `recordParts` hook): its forms are pressed there and answered there, by the same action, and the same rights, as on the plugin's own page.

**`partAction(kind: PartOf['kind']): object`**<br>
The `part` action of a record's page: `of` names the plugin and `page` which of its pages has the action.

- `kind`: The kind of record. Its id comes from the page's address.
- Returns The action, to put with the page's own.
- Throws error(403) from the action when this person may not open the plugin's page; error(404) when it is off or has no such part.

## `roles.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/roles.ts). Roles ([opencinecheck.com/docs/settings/roles](/docs/settings/roles)): the permissions known now, each account's grant, and the writes an administrator makes. The rules are pure in src/lib/permissions.ts; this module reads and writes them.

**`knownPermissions(s?: Store): Promise<Permission[]>`**<br>
The core's permissions, then each installed plugin's.

**`interface Role`**<br>
A role an administrator made.

```ts
interface Role {
  id: number;
  name: string;
  permissions: string[];
  /** Its people need a second step to sign in. */
  second?: boolean;
}
```

**`listRoles(s?: Store): Promise<Array<Role & { people: number }>>`**<br>
The roles, with how many people have each one.

**`roleById(id: number, s?: Store): Promise<Role | null>`**<br>
A role that wasn't removed, or null.

**`holderFor(staff: { role: 'admin' | 'staff'; role_id?: number | null; role_perms?: string | null }, s?: Store): Promise<Holder>`**<br>
What this account holds now.

**`type SaveRole`**<br>
The role's id, or what is wrong with the form.

```ts
type SaveRole = { ok: true; id: number } | { ok: false; errors: Record<string, string> };
```

**`saveRole(input: { id?: number; name: string; permissions: string[] }, staffId: number, s?: Store, actor?: Holder): Promise<SaveRole>`**<br>
Make a role, or change one (`id`). Its permissions are the known keys posted; at least one is needed.

- `input`: Its name and permissions, and its id when it is there already.
- `actor`: Who is doing it. They can give only what they have themselves.
- Returns The role's id, or an error for the name or the permissions.

**`makeReadyRoles(keys: readonly string[], staffId: number, s?: Store, second?: readonly string[]): Promise<string[]>`**<br>
Makes some of the ready-made roles (ready-roles.ts). One whose name is taken, by the built-in role's word too, is left out. Only an administrator may: they hold permissions of plugins that aren't installed yet.

- `keys`: Which ones, by their keys.
- `second`: Which of them need a second step from the start. Left out: all of them where the Staff role needs one, else none.
- Returns The names of those it made.

**`removeRole(id: number, staffId: number, s?: Store, actor?: Holder): Promise<{ ok: boolean; message: string }>`**<br>
Remove a role nobody has.

**`parseRoleChoice(v: string): 'admin' | 'staff' | number | null`**<br>
A role as chosen on a form: `admin`, `staff`, or `r<id>` for a role an administrator made.

**`assignRole(who: number, to: 'admin' | 'staff' | number, staffId: number, s?: Store, actor?: Holder): Promise<{ ok: boolean; message: string }>`**<br>
Give someone a role. The last administrator stays one; a removed or unknown role is refused.

- `who`: The staff member.
- `to`: Administrator, plain staff, or a role's id.
- `actor`: Who is doing it. They can give only what they have themselves.
- Returns What to say.

**`holderOfStaff(id: number, s?: Store): Promise<Holder | null>`**<br>
What a staff account holds now, from its row (null when it isn't here).

**`holderOfChoice(choice: 'admin' | 'staff' | number, s?: Store): Promise<Holder | null>`**<br>
What a role choice gives: Administrator, Staff, or a role an administrator made (null when it isn't here).

**`requirePerm(locals: App.Locals, permission: string): void`**<br>
The second layer behind the hook: a load, action or endpoint calls this first with the permission it needs, so a route never relies on the hook alone. Refuses with the hook's own words.

- Throws error(403) when this person hasn’t the permission, or nobody is signed in.

**`adminOnly(staff: App.Locals['staff'], what: string): void`**<br>
For a page or action only somebody with the settings right may use, refused in its own words.

- `what`: What only an administrator can do: "change settings".
- Throws error(403) when they haven’t that right.

## `rules.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/rules.ts). Checkout rules and borrower groups, read from and written to the database ([opencinecheck.com/docs/settings/rules](/docs/settings/rules)). What a rule means and how its value is chosen is in src/lib/rules.ts; here are the rows, the facts about a booking, and the writes.

**`interface Group`**<br>
A group of borrowers and how many are in it.

```ts
interface Group { id: number; name: string; note: string; borrowers: number }
```

**`groupKey(s: string): string`**<br>
How a group name is matched, the same on both databases: spaces collapsed, accents and case folded the same way.

**`listGroups(s?: Store): Promise<Group[]>`**<br>
The groups, by name.

**`ensureGroup(name: string, s?: Store): Promise<number | null>`**<br>
The group a name belongs to, made when it is new (a borrower saved with a group typed in). Blank: none.

**`syncGroups(s?: Store): Promise<void>`**<br>
Every group name borrowers carry gets a group (names come in from imports, the shop and plugins too).

**`groupOf(borrowerId: number, s?: Store): Promise<number | null>`**<br>
The group a person is in, or null. People hold the group's name as text, so a name no group has counts for nothing.

**`addGroup(name: string, note: string, staffId: number | null, s?: Store): Promise<GroupResult>`**<br>
Adds a group. Two that differ only in case are one.

**`renameGroup(id: number, name: string, staffId: number | null, s?: Store): Promise<GroupResult>`**<br>
Rename a group: its borrowers carry the new name too, in the same transaction.

**`removeGroup(id: number, staffId: number | null, s?: Store): Promise<GroupResult>`**<br>
Remove a group: its borrowers keep their records with no group, and its rule exceptions go. Refused while something is lent only to it, since that gear would be open to everyone.

- `id`: The group.
- `staffId`: Who removed it.
- Returns What went with it, in words, or why not.

**`readRules(s?: Store): Promise<RuleRow[]>`**<br>
The rules as they are set.

**`setRule(rule: string, scope: Scope, scopeId: number | null, value: number | null, staffId: number | null, s?: Store): Promise<void>`**<br>
Set a rule's default (scope 'all') or one exception.

- `rule`: Its key.
- `scope`: What the value is for: everything, a group, a category or a model.
- `scopeId`: Which group, category or model; ignored for everything.
- `value`: Null: no limit.

**`removeException(rule: string, scope: Scope, scopeId: number, staffId: number | null, s?: Store): Promise<boolean>`**<br>
Remove one exception; false when it wasn't there.

**`dropExceptionsFor(scope: 'group' | 'category' | 'model', id: number, s?: Store): Promise<void>`**<br>
A group, category or model is gone: its exceptions go with it (a new one may get its id later).

**`lentOnly(s?: Store): Promise<Array<LentOnly & { name: string }>>`**<br>
Every category and model that is lent only to some groups, by name.

**`modelLentTo(modelId: number, s?: Store): Promise<LentOnly | null>`**<br>
The groups one model is lent to, for its page. Null: everyone.

**`lendOnlyTo(scope: 'category' | 'model', scopeId: number, groupId: number, staffId: number | null, s?: Store): Promise<GroupResult>`**<br>
Adds a group to who may borrow a category or a model. The first one ends lending it to everyone.

- `scope`: What it is about.
- `scopeId`: Its id.
- `groupId`: The group that may borrow it.
- `staffId`: Who changed it.
- Returns What is so now, in words, or why not.

**`stopLendingTo(scope: 'category' | 'model', scopeId: number, groupId: number, staffId: number | null, s?: Store): Promise<GroupResult>`**<br>
Takes a group off who may borrow a category or a model. Without the last one, everyone may.

- `scope`: What it is about.
- `scopeId`: Its id.
- `groupId`: The group to take off.
- `staffId`: Who changed it.
- Returns What is so now, in words, or why not.

**`namer(s?: Store): Promise<Namer>`**<br>
Names of groups, categories and models, for "(for Seniors)".

**`type RuleLine`**<br>
A line of a booking, as the rules look at it.

```ts
type RuleLine = { modelId: number | null; kitModelId: number | null; qty: number };
```

**`lineFacts(borrowerId: number, lines: readonly RuleLine[], s?: Store): Promise<{ groupId: number | null; lines: CheckLine[] }>`**<br>
The facts a rule check needs about a borrower and some lines.

- `borrowerId`: Who it is for.
- `lines`: The models and kit models, with how many.
- Returns The borrower's group, and the lines with what a rule looks at.

**`gapMinutes(t: { modelId: number } | { kitModelId: number }, s?: Store): Promise<number>`**<br>
How long a model or kit type stays free after each return (Settings → Rules, Time between bookings).

- `t`: The model or the kind of kit.
- Returns Minutes; 0 when the rule is off or not set. A kit: the most anything inside it needs.

**`checkRules(e: { borrowerId: number; pickupAt: Date; returnAt: Date; lines: readonly RuleLine[]; byStaff: boolean; now?: Date; added?: readonly RuleLine[] }, what?: 'all' | 'return' | 'lines', s?: Store): Promise<Broken[]>`**<br>
Every rule a booking (being made or changed) breaks. `added`: for a change that adds gear ('lines'), the lines added, which alone are asked the time rules.

**`recentRefusals(limit?: number, s?: Store, kind?: 'booking_refused' | 'booking_allowed_once', before?: number): Promise<{ id, at, action, borrower, staff, data, bookingId, times }[]>`**<br>
The latest refusals and allowances: repeats of the same refusal on the same checkout folded into one row with a count, and allowances listed apart so refusals never push them out.

- `limit`: How many rows at most.
- `kind`: Refused, or allowed once in spite of a rule.
- `before`: Only rows older than this one of the audit log.
- Returns The newest first, with who it was for and the reasons.

## `sample-pictures.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sample-pictures.ts). The drawn pictures sample gear comes with, and giving them to models named like them. Apart from pictures.ts because the files are bundled in when the app is built: what plain Node loads (a script, a test's second process) stays clear of it.

**`slug(name: string): string`**<br>
A name as the sample pictures are filed: lowercase, anything but letters and digits one hyphen.

**`SAMPLES: Map<string, Uint8Array>`**<br>
The drawn pictures for sample gear, by name.

**`sampleable(onlyIds?: number[], s?: Store): Promise<Array<{ id: number; name: string }>>`**<br>
Models named like a sample picture and with no picture yet (ids given: only those).

**`addSamples(staffId: number | null, onlyIds?: number[], s?: Store): Promise<number>`**<br>
Give each model named like a sample picture, and with no picture of its own, that sample picture.

## `sample.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sample.ts). The sample a new rental house can start with (Setup → Rental house → "Start with sample gear, one company and one open invoice"). It installs Pricing and invoices, CRM and Storefront, gives the template's models day rates and a few labeled items, puts them on the shop, adds one customer with a rental going out today, asks the CRM for a company with that customer as its contact, and asks Pricing for the rental's invoice, issued. What it made is kept in the `sample` setting, so "Remove the sample" (Home, then /settings/sample, which lists what goes and what stays and asks for a tick) takes away only that, and never what is in use since: gear and prices another rental, the shop or an invoice relies on, or an invoice someone took a payment on. All or nothing, in one transaction.

**`RENTAL_PLUGINS = ['pricing', 'crm'] as const`**<br>
The plugins the rental template installs, with or without the sample.

**`SAMPLE_PLUGINS = ['pricing', 'crm', 'storefront'] as const`**<br>
And with the sample, the shop too.

**`SAMPLE_GEAR: Array<{ name: string; category: string; dayCents: number; items: number; blurb: string }>`**<br>
The sample's gear: the rental template's models, a day rate in cents and how many labeled items each.

**`SAMPLE_CUSTOMER = 'Jordan Lee (sample)'`**<br>
The sample customer's name. It says that it is a sample, on every page and paper it reaches.

**`SAMPLE_COMPANY = 'Bright Lane Films (sample)'`**<br>
The sample company's name.

**`interface SampleMade`**<br>
What the sample made, kept so that exactly this can be taken away again.

```ts
interface SampleMade {
	items: number[];
	rates: Array<{ model: number; cents: string }>;
	borrower: number;
	booking: number;
	company: number | null;
	contact: number | null;
	invoice: number | null;
	at: string;
	/** The sample's listings on the shop (Storefront), as it wrote them: they go with the sample while unchanged. */
	listed?: Array<{ target: string; blurb: string }>;
}
```

**`installRentalPlugins(withShop: boolean, staffId: number | null, s?: Store): Promise<void>`**<br>
Install the plugins a rental house starts with. Inside the caller's transaction when there is one.

**`sampleOf(s?: Store): Promise<SampleMade | null>`**<br>
What the sample made, or null when there is none (never made, or removed).

**`sampleTimes(now: Date): { pickupAt: Date; returnAt: Date }`**<br>
The sample rental's times: 9 AM today to 5 PM two days on, in the program's time zone.

**`makeRentalSample(staffId: number | null, now?: Date, s?: Store): Promise<SampleMade>`**<br>
Makes gear, a customer, a rental and an invoice for somebody to look around in. All of it or nothing.

- Returns What was made, so that it can be taken away again.
- Throws An Error in words when a part of it couldn’t be made. Nothing is kept then.

**`makeGearSample(template: string, staffId: number | null, now?: Date, s?: Store): Promise<SampleMade | null>`**<br>
A sample for a school, a library or anyone else who doesn't rent: two labeled items of each of the template's models and one checkout going out today, to scan out and back in. Kept and removed like the rental house's. Null when the template starts with no models.

- `template`: The kind of program, by its key.
- Returns What was made.
- Throws An Error in words when the checkout couldn’t be booked. Nothing is kept then.

**`interface SampleModelPlan`**<br>
One of the sample's models, as the page that asks before removing shows it: its sample items by code and the day rate the sample set, each going or kept, and why it is kept.

```ts
interface SampleModelPlan {
	id: number;
	name: string;
	going: string[];
	kept: string[];
	rate: { cents: number; going: boolean } | null;
	why: string[];
	/** The sample's own listing on the shop goes too (it is as the sample left it, and the gear goes). */
	shop?: boolean;
}
```

**`interface SampleInvoicePlan`**<br>
A sample invoice, for the page that asks before the sample goes.

```ts
interface SampleInvoicePlan {
  number: string;
  totalCents: number;
  paidCents: number;
  currency: string;
  payments: number;
}
```

**`interface SamplePlan`**<br>
What taking the sample away would remove and what would stay, because it was used since.

```ts
interface SamplePlan {
	/** The sample rental, while it is here. */
	booking: number | null;
	/** The sample rental stays, as it is: an invoice with a payment on it bills it. */
	bookingKept: boolean;
	invoices: { going: SampleInvoicePlan[]; kept: SampleInvoicePlan[] };
	models: SampleModelPlan[];
	customer: { name: string; going: boolean } | null;
	company: { name: string; going: boolean } | null;
	currency: string;
}
```

**`sampleRemovalPlan(s?: Store): Promise<SamplePlan | null>`**<br>
What "Remove the sample" would take away now and what it would keep, and why, for the page that asks first. The same rules the removal follows: a model another rental books (by model, or an item of it handed over), that is on the shop, or that an invoice charges an item of keeps its sample items and its day rate; an invoice with a payment recorded on it stays, and with it the sample rental, the customer and the company it is billed to. Null when there is no sample.

- Returns Null when there is no sample.

**`removeRentalSample(staffId: number | null, s?: Store): Promise<{ ok: true; message: string; plan: SamplePlan } | { ok: false; message: string }>`**<br>
Take away what the sample made and nothing in use: by the rules of `sampleRemovalPlan`, worked out again inside the transaction. Its unpaid invoices (Pricing), its company and contact (CRM) and the rental with what went out on it, unless an invoice with a payment on it keeps them; the customer, when the sample rental was their only one; the items and day rates of models nothing else uses (a rate changed since is kept). The models were the template's and stay. Says what went and what was kept, and why.

- Returns What went and what was kept, in words.

**`sampleItemsLeft(s?: Store): Promise<number>`**<br>
Item ids the sample made that are still here (for tests and Home).

## `scan-commands.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/scan-commands.ts). What the scan boxes do with a code from the command card (src/lib/scan-commands.ts), and with somebody's ID card.

**`UNDO_MINUTES = 10`**<br>
How long after a check-in its undo may still be scanned.

**`scanCommands(s?: Store): Promise<ScanCommand[]>`**<br>
The command card: the program's own and what switched-on plugins add. The first to name a code has it.

**`runCommand(raw: string, staff: Staff, now?: Date, s?: Store): Promise<{ ok: false; verdict: string; message: string } | null>`**<br>
Does what a command says, when that is what was scanned. Gear that has the same code as one of its own goes first.

- `raw`: What the scanner typed.
- `staff`: Who scanned it.
- Returns Null when it is no command, or why the undo couldn't be done.
- Throws redirect(303) to where the command goes.

**`whoseCard(raw: string, staff: Staff, s?: Store): Promise<{ id: number; name: string } | null>`**<br>
Whose ID card was scanned, for staff who may open people. Scans that match nobody are counted like the tries on People, so a scan box is no better for guessing; apart from them, so a pile of unknown labels never locks that box.

- `raw`: What the scanner typed.
- `staff`: Who scanned it.
- Returns The person, or null: nobody's, or this account may not know.

## `scan-in.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/scan-in.ts). Gear coming back: a scan at check-in, counted stock by number, a piece marked back by hand, and the check of the whole record. One of the parts of custody.ts.

**`countBack(bookingId: number, lineId: number, optionId: number | null, c: { back: number; missing: number; damaged: number; note?: string; earlier?: Earlier }, staffId: number | null, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Count pieces back in on a line, in one option (null: no option): how many came back fine, how many are missing (they leave what is on hand) and how many are damaged (they go to repair). Part of what is out is fine: the booking stays out until everything is back or accounted for.

- `bookingId`: The booking.
- `lineId`: The booking's line.
- `optionId`: The model's option, null when it has none.
- `c`: How many came back fine, missing and damaged; a note; and the earlier time, when it was then.
- Returns What to say. Refused when more would come back than is out.

**`moveHere(bookingId: number, raw: string, from: number, staffId: number | null, mayAdd: boolean, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Gear in hand that is still out on another booking: checked in there, then handed over here, adding a line when the booking has no room. The check-in stays even when it can't go out here: the piece is back either way.

- `bookingId`: The booking it goes out on.
- `raw`: The label.
- `from`: The booking it was out on when the person was asked. Out on another by now, nothing happens.
- `mayAdd`: Whether this person may add gear to a booking.
- Returns As a scan at check-out; refused after the check-in, the words say it is back.

**`scanIn(raw: string, staffId: number | null, opts?: { bookingId?: number; now?: Date; earlier?: Earlier; askCount?: boolean }, s?: Store): Promise<ScanResult & { bookingId?: number }>`**<br>
Checks gear in by its label. The booking is found from the item, so it works from any page; when the last piece is back the booking closes.

- `raw`: What the scanner typed, or what a tag gave.
- `opts`: `bookingId` takes only that booking's gear. `earlier` records the return at the time it really happened. `askCount` for someone at a screen: counted stock's label answers with `count` and waits for a number.
- Returns `ok: false` with the reason in words when nothing was checked in.

**`notBack(assignmentId: number, staffId: number | null, now?: Date, s?: Store): Promise<{ ok: boolean; message: string; bookingId?: number }>`**<br>
A label scanned back by mistake (looking an item up on the Scan page): the person who scanned it says it isn't back, within 12 hours. The hand-over it closed is open again as it was, on the same booking, which is out again if that scan closed it. Refused once anything has happened since that the gear being out would contradict: it went out again, left service, changed kits, its place was promised to someone else (the ledger's own rules decide that), or other gear went out on this booking in its place and a plugin's limit says no more may.

- `assignmentId`: The hand-over the scan closed.
- Returns What to say, and the booking it is out on again.

**`markBackByHand(assignmentId: number, reason: string, staffId: number | null, s?: Store, bookingId?: number, earlier?: Earlier): Promise<ScanResult>`**<br>
Staff record an item back without scanning it (a damaged label), with a reason.

- `assignmentId`: The hand-over to close.
- `reason`: Why it wasn't scanned. Three letters at least.
- `bookingId`: When given, it has to be out on this booking.
- `earlier`: It came back before now.
- Returns What to say. Refused when it isn't out.

**`markAllBackByHand(assignmentIds: number[], reason: string, staffId: number | null, bookingId: number, earlier?: Earlier, s?: Store): Promise<ScanResult>`**<br>
Several pieces marked back by hand for one reason (labels that won't scan, all in one case): all of them, or none.

- `assignmentIds`: The hand-overs to close.
- `reason`: Why they weren't scanned. Three letters at least.
- `bookingId`: They have to be out on this booking.
- `earlier`: They came back before now.
- Returns What to say. Refused when one isn't out, and then none is marked.

**`kitBack(bookingId: number, kitId: number, reason: string, staffId: number | null, opts?: { now?: Date; earlier?: Earlier }, s?: Store): Promise<ScanResult>`**<br>
A whole kit checked in without scanning what is in it, with a reason from the list (KIT_REASONS): every piece of it still out on this booking comes back together, or none does. Kept as marked back by hand, with the reason on each.

- `bookingId`: The booking the kit is out on.
- `kitId`: The kit.
- `reason`: A key of KIT_REASONS.
- `opts`: The time, and `earlier` when it came back before now.
- Returns What to say: the kit by name in `what`, and what is still out in `rest`.

**`verifyLedger(s?: Store): Promise<string[]>`**<br>
The custody ledger checks ([opencinecheck.com/docs/developers/database](/docs/developers/database)): returns the problems found, empty when all is well.

- Returns A sentence for each problem, with the rows it is about.

## `scan-out.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/scan-out.ts). Gear going out: a scan at check-out, counted stock by number, what was got ready ahead, and a piece set aside or put back. One of the parts of custody.ts.

**`TO_GO: RawBuilder<unknown>`**<br>
Booked on a line (`l`) and never handed over yet: what a pickup is still owed.

**`type ScanResult`**<br>
`what` names the item or kit the answer is about and `rest` is what follows it, so a page can lead with the item.

```ts
type ScanResult =
	| {
		ok: true; message: string; gear?: {
		  itemIds: number[];
		  kitId: number | null;
		}; tone?: 'ok' | 'info'; what?: string; rest?: string;
		borrower?: string; itemId?: number; again?: boolean
	}
	| {
		ok: false; message: string; held?: boolean; action?: { label: string; href: string };
		addable?: { target: Target; name: string; more: boolean };
		elsewhere?: {
		  bookingId: number;
		  borrower: string;
		  /** Not out: set aside for that booking. */
		  aside?: true;
		};
		count?: { line: number; option: number | null; out: number; name: string }
	};
```

**`lookup(code: string, s?: Store): Promise<FoundItem | FoundKit | FoundBulk | null>`**<br>
What has this code: an item, a kit, or counted stock. Case is ignored.

- `code`: The code on its label.
- Returns What it is, or null when nothing here has it.

**`findByCode(raw: string, s?: Store): Promise<{ kind: 'item' | 'kit' | 'model'; id: number; optionId: number | null } | null>`**<br>
What a code is, as a scan reads it (its own label or an item's other codes). Read only: nothing goes out or comes back.

**`unitName(model: string, label: string, option: string | null): string`**<br>
"Prime lens (Mount: PL)", or the model's name alone for stock with no option.

**`unknown(code: string, raw: string, s?: Store): Promise<string>`**<br>
Nothing has this label: why, in words. Somebody's ID card held under the scanner by mistake is said as that, and what was scanned is never repeated ([opencinecheck.com/docs/hosting/student-ids](/docs/hosting/student-ids)).

**`ID_CARD: 'That is somebody’s ID card, not gear. Scan the label on the gear.'`**<br>
What the scan box says to a person's card, so a card is never looked for among the gear.

**`scanOut(bookingId: number, raw: string, staffId: number | null, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Scan an item's or kit's label to hand it over on this booking.

- `bookingId`: The booking it goes out on.
- `raw`: What the scanner typed: a label's code, another code of the item, or a link with the code in it.
- Returns `ok` with what went out and how many are still to go. Refused: why, in words. `held` when a plugin wants something first (a signature) and the scan waits for it; `addable` when all that is missing is a line for it on the booking.

**`bulkOutNow(modelId: number, bucket: number, s?: Store): Promise<number>`**<br>
Counted stock in one bucket out on any booking now (its moves add up to what is still out).

**`countOut(bookingId: number, lineId: number, qty: number, optionId: number | null, staffId: number | null, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Count pieces of counted stock out on a line (part of what is booked is fine: the rest can go later). For an "any option" line, `optionId` says which option went (null: pieces with no option).

**`bulkOutOnLine(lineId: number, s?: Store): Promise<Record<number, number>>`**<br>
What of a counted line is out now, by bucket.

**`setAsideFor(code: string, bookingId?: number, s?: Store): Promise<{ booking_id: number; borrower: string; pickup_at: string; } | undefined>`**<br>
The other booking a label is set aside for, while that booking is still to be picked up (0: any booking).

**`readyOn(bookingIds: readonly number[], s?: Store): Promise<Map<number, { ready: number; toGo: number }>>`**<br>
How much of each booking is set aside, and how much is still to go out on it (what is set aside included). A booking with nothing set aside isn't there.

**`getReady(bookingId: number, raw: string, staffId: number | null, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Gets gear ready before its pickup: scans a label for a booking without handing it over. Every check of a checkout is made for the pickup time, but no plugin is asked yet (a signature comes at the pickup). Until then nobody else can take that piece without being told whose it is.

- `bookingId`: The booking.
- `raw`: What the scanner typed. Counted stock's label sets aside all that is still to go on its line.
- Returns What was set aside and how much is ready. Refused as `scanOut` is.

**`countReady(bookingId: number, lineId: number, qty: number, optionId: number | null, staffId: number | null, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Sets aside `qty` counted pieces on a booking's line. Said again with another number, that number stands.

**`heldWaits(bookingId: number, staffId: number | null, s?: Store): Promise<Array<HeldScan & { waits: string | null }>>`**<br>
Each waiting label with what it still waits for now (the first plugin hold on that piece alone), or null when nothing holds it any more: a hold about other gear on the booking (a certification for the camera) never keeps a tripod waiting. Asks the plugins only; nothing is written.

- `bookingId`: The booking the labels were scanned on.
- Returns The waiting labels, oldest first, each with its reason.

**`handOverHeld(bookingId: number, staffId: number | null, now?: Date, s?: Store): Promise<{ out: number; waiting: number; refused: Array<{ label: string; message: string }>; message?: string }>`**<br>
Hands over everything set aside or waiting on a booking: each label goes through scanOut again, one transaction each, with every rule and every plugin asked again. What still waits stays; what is refused for good comes off the list.

- `bookingId`: The booking it goes out on.
- Returns How many pieces went out, how many entries still wait, what was refused and why; `message` when the booking itself can't go out yet, and then nothing was tried.

**`dropHeld(bookingId: number, heldId: number, s?: Store): Promise<boolean>`**<br>
Take a label off the waiting list. The booking's lines stay as they are.

**`codeOn(raw: string, s?: Store): Promise<string>`**<br>
The label a scan is, written as it is kept: an item can be read by another of its codes.

**`takeAside(bookingId: number, raw: string, from: number, staffId: number | null, ready: boolean, mayAdd: boolean, now?: Date, s?: Store): Promise<ScanResult>`**<br>
Gear set aside for one booking, wanted on another: off that one's list and out on this one, or set aside for this one (`ready`). When it can't go here it stays set aside where it was.

- `bookingId`: The booking it is wanted on.
- `raw`: The code as it was scanned or typed.
- `from`: The booking it was set aside for when the person was asked. Off its list by now, it is only put here.
- `ready`: Set it aside here, rather than check it out.
- `mayAdd`: Whether this person may add gear to a booking.
- Returns What a scan answers.

**`isAsideFor(raw: string, bookingId: number, s?: Store): Promise<boolean>`**<br>
Whether a label is set aside for that booking (and so isn't out on it).

**`class Undo`**<br>
Takes back what a scan did so far, and answers with why it was refused.

**`scanOutAdding(bookingId: number, raw: string, staffId: number | null, now?: Date, s?: Store, ready?: boolean): Promise<ScanResult & { added?: boolean }>`**<br>
Scan to build: a label whose model or kit type isn't on the booking, or whose line is full, adds one to the booking first (availability checked by setLine, as for any line), then goes out, all in one transaction. If the scan out is refused the added line is rolled back, so a refused label never leaves a booked unit behind.

- `bookingId`: The booking being built.
- `raw`: What the scanner typed.
- `ready`: Only sets it aside for the pickup (getReady).
- Returns As `scanOut`, with `added` when a line was made or raised for it.

## `scan.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/scan.ts). The Scan page (At the counter → Scan): one box for whatever is put in front of it. An item that is out is checked in on the booking that has it, exactly as Check in does (`scanIn`: once, on that booking only, with its custody record). Anything else is answered with what it is and where to go: an item on the shelf opens its page, a kit says what of it is still out, a booking number (#12) opens that booking. Nothing here checks anything out.

**`type ScanAnswer`**<br>
What the one scan box answers: it came back, go to a page, something to know, or a refusal.

```ts
type ScanAnswer =
	| {
	  kind: 'in';
	  ok: true;
	  verdict: string;
	  message: string;
	  who?: string;
	  bookingId: number;
	  itemId?: number;
	  again?: boolean;
	}
	| { kind: 'go'; ok: true; href: string }
	/** `about`: what it was, for a plugin to say what can be done next. `calm`: an answer, not a refusal. */
	| {
	  kind: 'info';
	  ok: false;
	  verdict: string;
	  message: string;
	  link?: { href: string; label: string };
	  calm?: boolean;
	  about?: About;
	}
	| {
	  kind: 'no';
	  ok: false;
	  verdict: string;
	  message: string;
	  link?: { href: string; label: string };
	  about?: About;
	};
```

**`lookUp(raw: string, s?: Store): Promise<ScanAnswer>`**<br>
What a label is, with nothing checked in: the page to open. For somebody who only wants to know.

- `raw`: A label, a tag, or a booking's number like #12.
- Returns Where to go, or that nothing has that label.

**`scanStation(raw: string, staffId: number | null, now?: Date, s?: Store, earlier?: Earlier): Promise<ScanAnswer>`**<br>
Works out what a scan at the one box means. Gear that is out comes back; anything else leads to where it can go out.

- `raw`: A label, a tag, or a booking's number like #12.
- `earlier`: Records the return at the time it really happened.
- Returns What to say, how it should look and sound, and a link to what comes next.

**`undoneScan(assignmentId: number, s?: Store): Promise<{ code: string; model: string; booking_id: number; borrower: string; } | undefined>`**<br>
A scan just undone, for the words on the Scan page: the piece, out again, and with whom.

**`recentScans(staffId: number, now?: Date, s?: Store): Promise<{ id, at, came, code, model, booking_id, borrower, still_out, moved_on }[]>`**<br>
What this person checked in over the last 12 hours, with whether it can still be undone.

- Returns The newest first.

## `schema.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/schema.ts). Kysely's view of the tables in migrations/sqlite. Kept by hand beside the SQL.

**`interface DB`**<br>
The tables and their columns, so a query with a wrong name doesn't compile.

Its 53 lines are in the file.

**`type ItemStatus`**<br>
The states an item can have.

```ts
type ItemStatus = 'in_service' | 'maintenance' | 'retired' | 'lost';
```

## `second-step.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/second-step.ts). The second step at sign-in: who needs one, what each person has, and whether what they gave is right. The program decides for each role (Settings → Roles); nothing is asked of anybody by itself. A session that still waits for it opens nothing (auth.ts), whichever way it was started.

**`type Waits`**<br>
What a started session still waits for. Null: nothing, they are signed in.

```ts
type Waits = 'code' | 'enroll' | 'kept';
```

**`PASSKEYS_MAX = 10`**<br>
How many passkeys one person can have.

**`interface StepRules`**<br>
The switches of the two built-in roles, and whether a sign-in with Google or Microsoft is enough by itself.

```ts
interface StepRules { admin: boolean; staff: boolean; sso: boolean }
```

**`stepRules(s?: Store): Promise<StepRules>`**<br>
Who needs a second step, for the roles that have no row of their own.

**`needsStep(staffId: number, s?: Store): Promise<boolean>`**<br>
Does this person's role ask for a second step?

**`interface Steps`**<br>
What one person has set up.

```ts
interface Steps {
  app: {
    since: string;
    used: string | null;
    /** The server's key changed since: no code of it can be checked any more. */
    lost: boolean;
  } | null;
  passkeys: Array<{ id: number; name: string; since: string; used: string | null }>;
  backups: number;
}
```

**`stepsOf(staffId: number, s?: Store): Promise<Steps>`**<br>
What this person has for a second step. Never a key or a code.

**`hasStep(x: Steps): boolean`**<br>
Has this person a second step at all?

**`waitsFor(staffId: number, s?: Store): Promise<Waits | null>`**<br>
What a new session of this person waits for, before it opens anything.

**`type Said`**<br>
Right, or why not in words.

```ts
type Said = { ok: true } | { ok: false; message: string };
```

**`codeRight(staffId: number, typed: string, now?: Date, s?: Store): Promise<Said>`**<br>
A code somebody typed: from their app, or one of their backup codes, which is then used up.

- `typed`: As they typed it: spaces, dashes and small letters don't matter.
- Returns Right, or what to say.

**`passkeyOf(text: string, at: Place, now?: Date, s?: Store): Promise<number | null>`**<br>
Whose passkey signed this answer. It is both steps at once: the device is something they have, and it checked who they are.

- Returns The person, or null for a passkey nobody has, a wrong signature, or an answer sent before.

**`anyPasskey(s?: Store): Promise<boolean>`**<br>
Has anybody a passkey? Only then the sign-in page offers one.

**`credentialsOf(staffId: number, s?: Store): Promise<string[]>`**<br>
The ids of this person's passkeys, for the browser to look for or leave out.

**`interface AppOffer`**<br>
A key for a new app, on its way through the page: the QR, the key to type, and it sealed for this person.

```ts
interface AppOffer { qr: { path: string; n: number }; key: string; held: string }
```

**`offerApp(staff: { id: number; email: string }, now?: Date, s?: Store): Promise<AppOffer | { problem: string }>`**<br>
Offers a new app's key. Nothing is kept until a code from the app proves that it was read.

**`sameOffer(staff: { id: number; email: string }, held: string, now?: Date, s?: Store): Promise<AppOffer | null>`**<br>
The same offer again, after a wrong code: the app has read this key, so a new one would be no use to it.

**`type Added`**<br>
Added, with the backup codes when they are new, or why not.

```ts
type Added = { ok: true; codes: string[] | null } | { ok: false; message: string };
```

**`addApp(staffId: number, held: string, code: string, first: boolean, now?: Date, s?: Store): Promise<Added>`**<br>
Keeps the app whose key was offered, once a code from it is right. One app for each person: a new one takes its place.

**`addPasskey(staffId: number, text: string, name: string, at: Place, first: boolean, now?: Date, s?: Store): Promise<Added>`**<br>
Keeps a passkey the browser just made.

**`remakeBackups(staffId: number, now?: Date, s?: Store): Promise<string[] | null>`**<br>
New backup codes for somebody who has a second step.

**`dropStep(staffId: number, which: 'app' | number, s?: Store): Promise<Said>`**<br>
Takes one of a person's own away. The last one stays while their role needs one.

- `which`: `app`, or a passkey's id.
- Returns Done, or why not in words.

**`clearSteps(staffId: number, by: number, s?: Store): Promise<boolean>`**<br>
Takes everything away from somebody who lost their phone, and signs them out everywhere. Whether `by` may do that to them is asked first (`targetProblem`).

- Returns False when they had none.

**`interface StepChoice`**<br>
What the Roles page saves.

```ts
interface StepChoice {
  admin: boolean;
  staff: boolean;
  sso: boolean;
  roles: number[];
  /** End the sessions of those who need one from now on. */
  now: boolean;
}
```

**`saveStepRules(c: StepChoice, by: number, s?: Store): Promise<{ ok: true; ended: number } | { ok: false; message: string }>`**<br>
Says who needs a second step. Refused when nobody could set up an app: without a key of its own the server can't keep one.

- `by`: Who changes it, who stays signed in.
- Returns How many people sign in again because of it.

**`whoHasStep(s?: Store): Promise<Set<number>>`**<br>
Who has a second step, for the People page.

## `secrets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/secrets.ts). Secrets an administrator types into Settings (an SMTP password, an API key) are kept encrypted: AES-256-GCM with a key made from the server's key (server-key.ts: SECRET_KEY, or the server's own). Without one nothing secret can be saved, and the page says how to set it. A secret is never shown back, logged or put in the audit log: pages only learn whether one is set. Changing the key makes the stored ones unreadable (they read as not set, and must be typed again).

**`secretsProblem(): string | null`**<br>
Why secrets can't be saved here, or null when they can.

**`isSealed(v: unknown): v is string`**<br>
Is this a value `seal` made?

**`seal(plain: string): string`**<br>
Encrypt. Throws when there is no key (callers check secretsProblem first and say it).

- Throws An Error when there is no key.

**`unseal(v: unknown): string | null`**<br>
Decrypt, or null when it can't be (not sealed, SECRET_KEY changed or missing, tampered with).

## `server-key.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/server-key.ts). The key that encrypts passwords in Settings and scrambles student IDs. SECRET_KEY in the environment is it when set. Without one, a server on a SQLite file makes its own the first time it starts and keeps it beside the database (`secret.key`), so a program works with nothing to set up. It is a file, not a row, so a copy of the database alone gives nothing away. Once made it is never replaced, and none is made where another key was used before: a server started without its SECRET_KEY by mistake must say so, not clear the student IDs that key made. A copy brought back from a backup has no key (backups leave it out): an administrator can start with a new one on Settings → Backup (startNewKey), which keeps the old file under another name. On Postgres the server's folder may not outlive it, so SECRET_KEY is still asked for there.

**`MIN_SECRET_KEY = 16`**<br>
The fewest characters a key may have.

**`keyIsLost(): boolean`**<br>
Were things saved with a key that is gone? Then Settings → Backup offers a new one.

**`secretKey(): string`**<br>
The server's key: SECRET_KEY, else its own, else ''.

**`keyProblem(so: string): string | null`**<br>
Why there is no key to use, or null when there is one. `so`: what it is for ("so passwords can be stored encrypted").

**`keyFingerprint(raw: string): string`**<br>
What is kept of a key to tell whether it changed: it gives nothing away.

**`ownKeyPath(env?: NodeJS.ProcessEnv): string | null`**<br>
Where the server keeps its own key: beside the database, but not in it. Null when it can't keep one (Postgres, or a database in memory).

**`keyIsOwn(): boolean`**<br>
Is the key in use the server's own file (Settings → Backup says to keep it with the copies)?

**`loadOwnKey(s?: Store, anew?: boolean): Promise<'env' | 'own' | 'made' | 'none'>`**<br>
At start, before anything reads the key: find the server's own, or make it. Says where the key comes from.

- `anew`: Make a new one although the old one was in use.
- Returns `env` for SECRET_KEY, `own` for the server's file, `made` for a file written now, `none` when there is no place for one.

**`startNewKey(s?: Store, now?: Date): Promise<{ ok: true } | { ok: false; message: string }>`**<br>
An administrator's "Start with a new key", only when the old one is lost: a file that didn't fit is kept under another name, and a new key is made. Passwords saved with the old key read as not set, and the student IDs it scrambled are cleared by checkStudentKey, which the caller runs next.

## `service-status.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/service-status.ts). Taking gear out of service for a plugin (core.setServiceStatus, core.moveCounted): the same checks as the item, kit and model pages, plus the bookings a change leaves short, named, so a caller that must take damaged gear out anyway (Incidents and repairs) never overbooks silently. Everything runs in one write transaction.

**`shortBookings(t: Target, now: Date, s?: Store, less?: number): Promise<ShortBooking[]>`**<br>
Live bookings of a target (reserved or out, not yet due back) that can't be filled with what is in service now.

- `t`: The model or kit model.
- `less`: Units counted as in service that can't go out (a kit with a piece in maintenance).
- Returns By pickup, each with who it is for and how much is free.

**`shortWithout(itemId: number, now: Date, s?: Store): Promise<ShortBooking[]>`**<br>
The live bookings that would be short without one item: of its model, or of its kit's kind. Nobody is told and nothing changes.

**`kitWaits(kitId: number, now?: Date, s?: Store): Promise<{ kit: string; pieces: Array<{ id: number; code: string; model: string }>; short: ShortBooking[] } | null>`**<br>
What keeps a kit on the shelf although it is in service itself: pieces of it in maintenance. The counter refuses such a kit, so its pages say so beforehand, with the bookings that count on it.

- `kitId`: The kit.
- Returns Null when nothing does, or it isn't in service, or it is out.

**`setServiceStatus(input: unknown, staffId: number | null, s?: Store, now?: Date): Promise<ServiceStatusAnswer>`**<br>
Puts an item or a kit in or out of service, for plugins and the API.

- `input`: What was sent, so anything: it is checked here.
- Returns Also the bookings that are now short of gear.

**`moveCounted(input: unknown, staffId: number | null, s?: Store, now?: Date): Promise<{ ok: boolean; message: string }>`**<br>
Moves counted gear into repair, back again, or off the count.

- `input`: `modelId`, `optionId` if it has options, `repair` (more in repair; below 0 is back from it) and `gone` (off the count).
- Returns What to say.

## `settings.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/settings.ts). The program's settings: its name, words, time zone, colors and logo, read together and saved one by one.

**`interface ProgramSettings`**<br>
The program's own settings, read once for a page.

```ts
interface ProgramSettings {
	name: string;
	accent: string; // #rrggbb
	/** The main color with its second and third colors (Settings → Colors). */
	palette: Palette;
	hasLogo: boolean;
	/** The logo may have see-through parts, so it gets white behind it in the dark theme, as on paper. */
	logoClear: boolean;
	logoAlt: string;
	/** Changes whenever the accent or the logo does, so their addresses change and a save repaints at once. */
	look: string;
	terms: Terms;
	template: string;
	setupDone: boolean;
	/** The program's time zone (IANA name). */
	timeZone: string;
}
```

**`seeThrough(dataUrl: string): boolean`**<br>
Whether a picture can have see-through parts, from the start of its data URL. A JPEG never has; a PNG or WebP says so in its first bytes, or may have when it only says it has a list of colors.

**`readSettings(s?: Store): Promise<ProgramSettings>`**<br>
Reads the program's settings, with a default for each. Pictures are left out: only whether there is a logo.

- Returns Every setting. One never saved has its default.

**`setSetting(key: string, value: string, s?: Store): Promise<void>`**<br>
Saves one setting.

**`deleteSetting(key: string, s?: Store): Promise<void>`**<br>
Removes one setting, so its default counts again.

**`readLogo(s?: Store): Promise<{ mime: string; bytes: Buffer } | null>`**<br>
The logo is kept as a data URL in settings (small, one file, backed up with the database).

Also passes on `onAccent`, `readableOn` from `../palette.ts`.

## `setup-changes.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/setup-changes.ts). Changing how the program is set up from a list: install a plugin, change one of its settings, one of the program's words, its name, its time zone or how it lists gear. A list is checked first (what each change is now and would be, in words) and applied only for someone who may change Settings. For a guide that asks how a place works and suggests settings ([opencinecheck.com/docs/developers/api](/docs/developers/api)). Never here: removing a plugin, a password or key, people, roles.

**`MAX_CHANGES = 60`**<br>
The most changes one suggestion may hold.

**`setupNow(plugin?: string, s?: Store): Promise<SetupNow>`**<br>
How the program is set up now. Secrets are left out whole.

- `plugin`: Just that one, with its settings; without it, settings come only for the plugins installed.
- Returns The settings, the rules and the plugins, as a proposal to change them names them.

**`setupState(s?: Store): Promise<{ plugins, settings }>`**<br>
The plugins and settings as they are, read once for checking a whole list.

**`checkSetup(c: SetupChange, s?: Store, read?: Awaited<ReturnType<typeof setupState>>): Promise<SetupCheck>`**<br>
What one change is now and would be, or why it can't be made. Writes nothing.

- `c`: The change.
- `read`: How things stand now, when it was read already.
- Returns What it is about, its value now and after, and `same` when nothing would change; or the reason.

**`applySetup(changes: SetupChange[], staffId: number | null, s?: Store): Promise<{ ok: boolean; message: string; done: string[]; refused: string[] }>`**<br>
Apply a list, for someone who may change Settings. Each change is checked again; one that can't be made is said and the rest go on. Plugins are installed first, so their settings have somewhere to go.

- `changes`: The changes.
- Returns What was done and what was refused, a sentence each.

## `setup-proposals.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/setup-proposals.ts). Suggestions for how the program is set up, kept until someone who may change Settings decides ([opencinecheck.com/docs/settings/setup-guide](/docs/settings/setup-guide)). Making one changes nothing. Applying one applies only what that person left ticked, once.

**`MAX_OPEN = 20`**<br>
Suggestions waiting at once: past this, decide some first.

**`MAX_EACH = 5`**<br>
And from one key, so one assistant can't fill the list.

**`proposal(id: number, s?: Store): Promise<SetupProposal | null>`**<br>
A suggestion with each of its changes, or null.

**`openProposals(s?: Store): Promise<SetupProposal[]>`**<br>
The suggestions nobody has decided on, each compared with how things are now.

**`decidedProposals(s?: Store): Promise<SetupProposal[]>`**<br>
The last 20 that were decided.

**`propose(input: { source: string; summary?: string; answers?: GuideAnswers; changes?: SetupChange[] }, staffId: number | null, s?: Store): Promise<{ ok: true; id: number; already: number } | { ok: false; message: string }>`**<br>
Keep a suggestion. `answers` are the guide's; `changes` are added to them and win over them. Every change has to be one that could be made now, and at least one has to change something: the ones already so are left out.

- `input`: Who suggests it, why, the guide's answers and any other changes.
- Returns Its id, and in `already` how many changes were so already; or what is wrong.

**`applyProposal(id: number, ticked: number[], staffId: number, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Apply the ticked changes of an open suggestion. It is taken first, so two presses never apply it twice.

- `id`: The suggestion.
- `ticked`: The places of the ticked changes in its list.
- Returns What to say.

**`dismissProposal(id: number, staffId: number, s?: Store): Promise<{ ok: boolean; message: string }>`**<br>
Sets a suggestion aside. Nothing it suggested is done.

## `sha256.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sha256.ts). A secret that is only compared is kept as its fingerprint: whoever reads the database can't use it.

**`sha256(text: string): string`**<br>
The SHA-256 fingerprint of a text, in hex.

## `sheet-file.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-file.ts). One of the spreadsheets as a file, for the Spreadsheets page, the API and an email a workflow sends.

**`interface SheetFile`**<br>
A spreadsheet file: its name, type and bytes.

```ts
interface SheetFile { filename: string; type: 'text/csv' | typeof XLSX_TYPE; body: Uint8Array }
```

**`sheetFile(k: SheetKey, as: 'csv' | 'xlsx', staffId: number | null, s?: Store): Promise<SheetFile>`**<br>
Everything on one sheet, and a line in the activity record that it was taken out. Who may is asked before.

- `k`: Which sheet.
- `as`: `csv`, which the import reads back, or an Excel workbook with the same columns.
- Returns The file.

## `sheet-matches.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-matches.ts). The import's matching step ([opencinecheck.com/docs/developers/core-and-plugins](/docs/developers/core-and-plugins)): a file's headings the sheet doesn't know, and status words it doesn't use, matched once by an administrator. Kept per sheet, so the next file from the same place reads the same way with no choices; readSheet applies them (SheetMatch).

**`SHEET_FIELD_KIND: Partial<Record<SheetKey, RecordKind>>`**<br>
Which custom fields a sheet's rows can hold (the Kits, Categories and Bookings sheets have none).

**`sheetMatches(k: SheetKey, s?: Store): Promise<SheetMatch>`**<br>
A sheet's saved matches, as readSheet takes them.

**`matchList(k: SheetKey, s?: Store): Promise<Array<{ kind: 'column' | 'word'; col: string; said: string; to: string }>>`**<br>
A sheet's saved matches as people read them, for the page (heading → where it goes).

**`interface MatchChoice`**<br>
What a heading in the sheet stands for.

```ts
interface MatchChoice { said: string; to: string }
```

**`interface WordChoice`**<br>
What a word in a column stands for.

```ts
interface WordChoice { col: string; said: string; to: string }
```

**`saveMatches(k: SheetKey, headings: MatchChoice[], words: WordChoice[], staffId: number | null, s?: Store): Promise<string[]>`**<br>
Keep what an administrator chose. A heading's `to`: col:&lt;key>, notes, skip, or field (a new custom field named after the heading, which then reads as its column). A word's `to`: one of the column's own values; '' forgets it. Returns the problems in words (nothing is kept when there are any).

- `k`: Which sheet.
- `headings`: What each heading stands for.
- `words`: What each word in a cell stands for.
- Returns The problems. Empty when it was kept.

**`forgetMatches(k: SheetKey, staffId: number | null, s?: Store): Promise<number>`**<br>
Forget a sheet's matches: the next file asks again.

## `sheet-rows.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-rows.ts). A spreadsheet’s rows as they are written out, and what a row says about its model and your own fields. One of the parts of sheets.ts, which everything else imports from.

**`type RowAction`**<br>
What a line does: it adds, it changes, or it says what is there already.

```ts
type RowAction = 'add' | 'change' | 'same';
```

**`interface PlanRow`**<br>
`n`: how many it adds, when a row adds more than one ("Tripod, 8").

```ts
interface PlanRow { line: number; action: RowAction; what: string; changes?: string[]; n?: number }
```

**`interface KeptOnModel`**<br>
A model here that has its own value (a day rate) while the file says another: it stays, and the check says so.

```ts
interface KeptOnModel { model: string; label: string; here: string; said: string }
```

**`interface UndoEntry`**<br>
One value an import changed, with what stood there before, so it can be put back.

```ts
interface UndoEntry {
	t: 'models' | 'model_options' | 'kits' | 'items' | 'borrowers' | 'bookings' | 'kit_models' | 'categories' | 'locations'; id: number;
	col: string; from: string | number | null; to: string | number | null
}
```

**`low(s: string): string`**<br>
A name as it is compared: no spaces around it, small letters.

**`key(s: string): string`**<br>
How the database tells two names apart (SQLite's NOCASE folds A to Z only), for "already on row N of this file".

**`sheetExtras(k: SheetKey, s?: Store, staffId?: number | null): Promise<{ kind: RecordKind; cols: Column[]; by: Map<string, LiveField> } | null>`**<br>
The columns switched-on plugins add to this sheet: a field's key, or plugin_key when the key is taken.

- `k`: Which sheet.
- `staffId`: Who asks: a column only some may see is left out for anybody else.
- Returns Null for a sheet whose records have no fields.

**`rowOnModel(w: Walk, r: SheetRow, id: number, name: string): Promise<string[]>`**<br>
What an Items row says about its model (a day rate): given to a model that has none, said when it has another.

- `w`: The walk: who, when, and what it has found so far.
- `r`: The row.
- `id`: The model.
- `name`: The model’s name, for the words.
- Returns What was given to the model, in words.

**`rowExtras(w: Walk, r: SheetRow, id: number): Promise<string[]>`**<br>
Write a row's plugin cells to its record (checked already in walk()); returns what changed, in words.

- `w`: The walk: who, when, and what it has found so far.
- `r`: The row.
- `id`: The record it is about.
- Returns What changed, in words.

**`rowPictures(w: Walk, r: SheetRow, t: Target, whenNone?: boolean): Promise<string[]>`**<br>
Puts a row's links to pictures in the queue (picture-links.ts); nothing is fetched here.

- `w`: The walk: who, when, and what it has found so far.
- `r`: The row.
- `t`: The model or kit model they are of.
- `whenNone`: Only the first, and only for a model with no picture: an Items row speaks for one piece of it.
- Returns What was asked for, in words. A link that can't be used is noted beside the plan; the row still comes in.

**`exportSheet(k: SheetKey, s?: Store, staffId?: number | null): Promise<string>`**<br>
A sheet with everything on file, as CSV. It can be changed and brought back.

- `k`: Which sheet.
- Returns The file's text, its columns named as the import reads them.

**`sheetRowCount(k: SheetKey, s?: Store): Promise<number>`**<br>
How many rows an export of this sheet has (a booking has one row per line).

**`interface Walk`**<br>
What the walks through a sheet share: the import, who makes it, its problems, and what it wrote.

```ts
interface Walk {
	imp: number;
	staffId: number | null;
	tz: string;
	now: Date;
	rows: PlanRow[];
	problems: Problem[];
	undo: UndoEntry[];
	also: Map<string, number>;
	/** What the rows set on models that had none (a day rate), and on how many. */
	sets: Map<string, number>;
	/** The names of what a check adds on the way, so a near-twin of something already here is seen before Apply. */
	alsoNames: Map<string, string[]>;
	/** New items with no code and no serial: nothing can recognize them if the file comes in again. */
	noKey: number;
	countable: Map<string, { name: string; qty: number; counted: boolean }>;
	/** Columns plugins add to this sheet (a day rate on Models), by column key. */
	extra?: { kind: RecordKind; by: Map<string, LiveField> };
	/** Columns of an Items file that belong to the row's model, and what a model here keeps though the file says another. */
	onModel?: { by: Map<string, LiveField> };
	kept: Map<string, KeptOnModel>;
	/** Links to pictures the rows gave: how many are asked for, from which sites, and the ones that can't be. */
	pictures: {
	  facts?: LinkFacts;
	  sites: Map<string, number>;
	  left: Array<{ line: number; said: string; why: string }>;
	};
	s?: Store;
}
```

## `sheet-undo.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-undo.ts). The spreadsheets brought in lately, and taking one back. One of the parts of sheets.ts.

**`interface SheetImport`**<br>
An import that was made.

```ts
interface SheetImport {
	id: number; sheet: string; added: number; pieces: number; changed: number; skipped: number; created_at: string; undone_at: string | null;
	left: number
}
```

**`sheetImport(id: number, s?: Store): Promise<SheetImport | undefined>`**<br>
One import, or undefined.

**`recentSheetImports(limit?: number, s?: Store): Promise<SheetImport[]>`**<br>
Every import that can still be undone (the last UNDO_HOURS), and at least the last 8 (moving in is seven sheets and a fix file each, and the eighth pushed the first off the list).

**`type UndoAnswer`**<br>
Undo a sheet import within UNDO_HOURS: take off what it added that nothing has used since, put back what it changed where nobody changed it again. Says how many it kept.

```ts
type UndoAnswer =
  | { removed: number; restored: number; kept: number; notes: string[] }
  | { refused: string }
  | null;
```

**`undoSheet(id: number, staffId: number | null, now?: Date, s?: Store): Promise<UndoAnswer>`**<br>
Undoes an import: what it added goes, what it changed goes back. A record that was changed or used since stays as it is, and the answer says so.

## `sheet-walk-gear.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-walk-gear.ts). The walks for models, kits and counted stock, and what every walk shares. Parts of sheet-walk.ts.

**`codesGiven(c: Record<string, string>, had: string[]): string[]`**<br>
The other codes a row leaves its record with: the ones its Other codes column gives (or the ones it has), and the tags of a column that is only about tags added to them.

**`want(cell: string | undefined, had: string): string`**<br>
What a cell asks for: an empty one leaves what was there, “(clear)” empties it.

**`say(w: Walk, line: number, message: string): void`**<br>
A problem with one line of the file.

**`note(w: Walk, what: string, name?: string): void`**<br>
Counts something made along the way (a category, a location), with the first few names.

**`type Printed`**<br>
What an added row looked like when the import wrote it: Undo leaves it if anyone changed it since.

```ts
type Printed =
  | 'items'
  | 'borrowers'
  | 'bookings'
  | 'models'
  | 'kits'
  | 'kit_models'
  | 'categories'
  | 'locations';
```

**`rowPrint(t: Printed, id: number, s?: Store): Promise<string | null>`**<br>
What a record held right after the import wrote it. Undo compares with this, so a record somebody changed since is left alone.

- `t`: The table.
- `id`: The record it is about.
- Returns Its values as one text, or null when it is gone.

**`added(w: Walk, t: Printed, id: number, known?: Record<string, unknown>): Promise<void>`**<br>
Notes a record the import made, as it was then, so Undo can tell whether somebody changed it since.

**`reprint(w: Walk, t: Printed, id: number): Promise<void>`**<br>
A row this import added, written to again: Undo compares with what the import left, so its record follows.

**`setCol(w: Walk, t: UndoEntry['t'], id: number, col: string, from: string | number | null, to: string | number | null): Promise<void>`**<br>
Changes one value and notes what stood there before.

**`idsOf(w: Walk, t: 'models' | 'categories' | 'kit_models' | 'locations'): Promise<Map<string, number>>`**<br>
The ids of a table's names, read once for a whole sheet.

- `w`: The walk: who, when, and what it has found so far.
- `t`: The table.
- Returns Id by name, in small letters.

**`ensureNamed(w: Walk, t: 'models' | 'categories' | 'kit_models' | 'locations', what: string, name: string): Promise<number>`**<br>
The id for a name, making the record when there is none.

- `w`: The walk: who, when, and what it has found so far.
- `t`: The table.
- `what`: What one is called, for the check’s “also makes”.
- `name`: Its name.
- Returns Its id.

**`ensureCategory(w: Walk, name: string): Promise<number>`**<br>
The category with this name, made when there is none.

**`ensureKitModel(w: Walk, name: string): Promise<number>`**<br>
The kit model with this name, made when there is none.

**`ensureLocation(w: Walk, name: string): Promise<number>`**<br>
The location with this name, made when there is none.

**`isOut(where: { item?: number; kit?: number }, s?: Store): Promise<boolean>`**<br>
Whether an item, or any piece of a kit, is out now.

**`firstOnly(w: Walk): (key: string, line: number, what: string, then?: string) => boolean`**<br>
One row per name in the file: a second row with the same key is said, not applied twice.

**`walkNames(w: Walk, rows: SheetRow[], table: 'categories' | 'kit_models', what: string): Promise<void>`**<br>
Reads the sheets that are only names: categories and kit models.

- `w`: The walk: who, when, and what it has found so far.
- `rows`: The sheet’s rows, as read.
- `table`: Which of the two.
- `what`: What one is called.

**`walkModels(w: Walk, rows: SheetRow[]): Promise<void>`**<br>
Reads the Models sheet.

- `w`: The walk: who, when, and what it has found so far.
- `rows`: The sheet’s rows, as read.

**`walkKits(w: Walk, rows: SheetRow[]): Promise<void>`**<br>
Reads the Kits sheet.

- `w`: The walk: who, when, and what it has found so far.
- `rows`: The sheet’s rows, as read.

**`countRow(w: Walk, r: SheetRow, model: string, qty: number, single: string, counting: Map<string, { id: number; on: number; about: string[]; place: string }>): Promise<void>`**<br>
An Items row of a model this file adds as counted stock: its pieces go on hand, and no item is made.

- `w`: The walk: who, when, and what it has found so far.
- `r`: The row.
- `model`: The model’s name.
- `qty`: How many pieces the row says.
- `single`: What only a piece with a label of its own can have (a serial number), when the row has it: it is refused.
- `counting`: The counted models of this file so far, by name.

## `sheet-walk-items.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-walk-items.ts). The walk for items, one row a piece. A part of sheet-walk.ts.

**`walkItems(w: Walk, rows: SheetRow[]): Promise<void>`**<br>
Reads the Items sheet. A row that names an item here, by its code or by model and serial number, changes it. Any other adds one.

- `w`: The walk: who, when, and what it has found so far.
- `rows`: The sheet’s rows, as read.

## `sheet-walk-people.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-walk-people.ts). The walks for borrowers and bookings. A part of sheet-walk.ts.

**`walkBorrowers(w: Walk, rows: SheetRow[]): Promise<void>`**<br>
Reads the Borrowers sheet.

- `w`: The walk: who, when, and what it has found so far.
- `rows`: The sheet’s rows, as read.

**`walkBookings(w: Walk, rows: SheetRow[]): Promise<void>`**<br>
Reads the Bookings sheet. Rows with the same booking value are one booking.

- `w`: The walk: who, when, and what it has found so far.
- `rows`: The sheet’s rows, as read.

## `sheet-walk.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheet-walk.ts). Walks a spreadsheet that is brought in, row by row, one walk per kind of sheet. The check is the same walk, undone at its end, so what is shown first is what is then done. One of the parts of sheets.ts.

Also passes on `rowPrint`, `isOut`, `Printed` from `./sheet-walk-gear.ts`.

**`interface SheetPlan`**<br>
What a sheet would do, line by line, before anything is written.

Its 42 lines are in the file.

**`modelExtras(k: SheetKey, s?: Store, staffId?: number | null): Promise<{ cols: Column[]; by: Map<string, LiveField> }>`**<br>
The Models sheet's plugin columns an Items file may carry too (a day rate): they go on the model of the row.

**`class Used`**<br>
The kept check was used already: the same import sent twice.

**`walk(k: SheetKey, text: string, staffId: number | null, dry: boolean, now: Date, s?: Store, claim?: number): Promise<SheetPlan & { id: number }>`**<br>
Reads a sheet and does what it says, all in one transaction. A check does the same and rolls it back, so the check and the import can't disagree.

- `k`: Which sheet.
- `text`: The file, as CSV text.
- `dry`: Roll it back: only say what it would do.
- `claim`: The kept check this import uses up.
- Returns What it did, or would do, with the import’s number.
- Throws When that check was used already.

**`interface Alike`**<br>
A name in the file and the model it may be; `qty` when it reads as that many of it ("C-stand 6").

```ts
interface Alike { said: string; is: string; qty?: number }
```

## `sheets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sheets.ts). Spreadsheets for every table, the database half ([opencinecheck.com/docs/reference/spreadsheet-columns](/docs/reference/spreadsheet-columns)). One function per sheet walks the rows and writes; a check runs exactly the same walk inside a transaction that is then rolled back, so what the check says is what Apply does. Apply runs it again and refuses when the answer differs (the data changed since the check).

Also passes on `sheetExtras`, `exportSheet`, `sheetRowCount`, `RowAction`, `PlanRow`, `KeptOnModel` from `./sheet-rows.ts`.

Also passes on `modelExtras`, `SheetPlan`, `Alike` from `./sheet-walk.ts`.

Also passes on `sheetImport`, `recentSheetImports`, `undoSheet`, `SheetImport`, `UndoAnswer` from `./sheet-undo.ts`.

**`checkSheet(k: SheetKey, text: string, staffId: number | null, now?: Date, s?: Store): Promise<SheetPlan>`**<br>
What importing this file would do. Writes nothing.

**`applySheet(k: SheetKey, text: string, print: string, staffId: number | null, now?: Date, s?: Store): Promise<{ ok: true; id: number; plan: SheetPlan } | { ok: false; plan: SheetPlan }>`**<br>
Import it, if it still does what the check said (`print`).

- Throws An Error when the sheet would do something else now than the check said. Nothing is written then.

**`keepCheck(k: SheetKey, text: string, staffId: number | null, now?: Date, s?: Store): Promise<SheetPlan & { check: number }>`**<br>
Check a file and keep it on the server: Apply sends the returned id, never the file again.

**`asTicked<P extends SheetPlan & { check: number }>(plan: P, staffId: number | null, not?: string[], now?: Date, s?: Store): Promise<P>`**<br>
A kept check as the page's ticks have it: what Apply would do with every question ticked but these (`not`: the names somebody took the tick off). Only for showing; what is kept, and its print, stay as they were.

**`sameModels(check: number, said: string[], staffId: number | null, now?: Date, s?: Store): Promise<(SheetPlan & { check: number; joined: Alike[] }) | null>`**<br>
The names ticked are the models they look like: the kept file says so, and is read again.

**`asPlainList(text: string, s?: Store, staffId?: number | null): Promise<string>`**<br>
An Items file with no heading row, read as a plain list where it is one; any other as it is.

**`dropTitle(check: number, staffId: number | null, now?: Date, s?: Store, names?: string[]): Promise<(SheetPlan & { check: number }) | null>`**<br>
These headings of a plain list (all it has, when not said) aren't gear: they name the category of what is under them.

**`ratePrices(check: number, names: string[], staffId: number | null, now?: Date, s?: Store): Promise<(SheetPlan & { check: number }) | null>`**<br>
These lines' prices are day rates, not notes. Null when the check can't be changed any more.

**`type ApplyCheck`**<br>
A check that was kept is ready to be written, or why it isn't: it is gone or used, the records changed since, or there is nothing to do.

```ts
type ApplyCheck =
  | { ok: true; id: number; plan: SheetPlan }
  | { ok: false; plan?: SheetPlan; why: 'gone' | 'used' | 'changed' | 'nothing' | 'since' };
```

**`applyCheck(check: number, staffId: number | null, now?: Date, s?: Store): Promise<ApplyCheck>`**<br>
Import a kept check once, if it still does what the check said. Only the staff member who checked it.

- `check`: The kept check.
- Returns The import's id and what it did; or why not (`gone`, `used`, `since`, `nothing` or `changed`), with a new check where there is one.
- Throws An Error when the records changed in the moment between the check and the write. Nothing is written then.

**`leftOutCsv(text: string, problems: Problem[], k?: SheetKey): string`**<br>
The header and the rows at these line numbers, cells as they were (a problem on row 1 is about the whole file).

- `text`: The file that was checked.
- `problems`: What was wrong with it.
- `k`: Which sheet, so that a column whose heading was matched keeps its name.
- Returns A smaller file to mend and bring back. Empty when no row was left out.

**`leftOut(id: number, s?: Store): Promise<{ sheet: string; csv: string } | null>`**<br>
The lines an import left out, as a file to put right and bring back.

**`tidySheets(now?: Date, s?: Store): Promise<void>`**<br>
The minute job: day-old checks and left-out rows go (they can hold people's details).

**`keptCheckPlan(check: number, staffId: number | null, now?: Date, s?: Store): Promise<(SheetPlan & { check: number }) | null>`**<br>
A kept check's plan again, for "check it as this sheet anyway" after the page said it looks like another sheet . Only the staff member who checked it, only while it can still be applied.

**`recheckKept(check: number, staffId: number | null, now?: Date, s?: Store): Promise<(SheetPlan & { check: number }) | null>`**<br>
A kept check read again after the matching step changed how its sheet reads: its new plan, kept as the one Apply holds it to. Null when it can't be applied any more.

**`recount(check: number, kept: Record<string, 'items' | 'counted'>, staffId: number | null, now?: Date, s?: Store): Promise<(SheetPlan & { check: number }) | null>`**<br>
A kept check read again with these new models only counted, or labeled one by one. Null when it can't be applied.

**`tickCheck(check: number, kept: Record<string, 'items' | 'counted'>, same: string[], staffId: number | null, now?: Date, s?: Store, titles?: string[]): Promise<null | { joined, keptOnModel, sheet, rows, problems, columns, unknown, added, changed, pieces, list, titles, maybe, alike, prices, again, doing, same, countable, also, sets, noKey, pictures, print, check }>`**<br>
The ticks as they stand on the page: headings, the names that are models already here (`same`), then what is only counted. Null when the check can't be applied any more.

**`applyTicked(check: number, kept: Record<string, 'items' | 'counted'>, staffId: number | null, now?: Date, s?: Store, same?: string[], titles?: string[]): Promise<ApplyCheck>`**<br>
Apply with the ticks as they stand on the page: whoever ticks and presses Apply means both. A file whose answer changed since its check is refused as ever, before the ticks are read.

**`checkSheetKey(check: number, s?: Store): Promise<SheetKey | null>`**<br>
Which sheet a kept check is for, or null.

## `shortages.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/shortages.ts). Reserved bookings that can't be filled any more: a lamp went to maintenance, something is late coming back, a piece is lost. Booking checks once, when it is made; this looks again every few minutes and says so while there is still time to do something about it ([opencinecheck.com/docs/developers/lessons](/docs/developers/lessons)). A row in `booking_shortages` for each line that is short.

**`LOOK_EVERY = 10 * 60_000`**<br>
How often it looks, and how near a pickup is when it presses.

**`SOON = 24 * 3_600_000`**<br>
How often it looks, and how near a pickup is when it presses.

**`shortagesNow(now: Date, bookingId: number | null, s?: Store): Promise<Shortage[]>`**<br>
The lines of reserved bookings that can't be filled with what there is, looked at now.

- `now`: Bookings whose return time has passed are left out: Home names those as not collected.
- `bookingId`: Only this booking.
- Returns By pickup, each with who it is for and how much is free.

**`noteShortages(now?: Date, s?: Store): Promise<number>`**<br>
Writes down which bookings are short now. One that became short, one that has enough again and one whose pickup is within a day each go on the activity record once, so a workflow can start.

- Returns How many lines are short.

**`lookForShortages(now?: Date, s?: Store): Promise<void>`**<br>
Looks again when it is time to, from the minute timer.

**`type BookingShort`**<br>
What is short on one booking, and what would work instead: gear like it that is free, and when there is enough.

```ts
type BookingShort = {
  short: Shortage[];
  instead: Array<{
    what: string;
    like: Array<{ name: string; free: number }>;
    next: string | null;
  }>;
  links: Array<{ label: string; href: string }>;
};
```

**`waysOut(bookingId: number, may: (permission: string) => boolean, now?: Date, s?: Store): Promise<BookingShort | null>`**<br>
What a booking is short of and the ways out of it.

- `may`: What the person asking may do: plugins offer their own ways (a subrental) by it.
- Returns Null when nothing is short.

## `site.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/site.ts). The program's public front ([opencinecheck.com/docs/settings/home-page](/docs/settings/home-page)): what the home page says (settings), the short addresses of plugins' public pages, the menu on top of them, and what plugins add to the home page. Each plugin is asked on its own: one that fails costs its own part, never the page.

**`interface HomeSettings`**<br>
What the home page says, as an administrator set it.

```ts
interface HomeSettings {
	/** Off: / goes to the staff sign-in, as before there was a home page. */
	on: boolean;
	headline: string; words: string;
	/** A line across the top for now: "Closed for winter break until January 6". */
	notice: string;
	address: string[]; phone: string; email: string;
	/** Three steps in the program's own words, or none for the usual ones. */
	steps: Step[]; showSteps: boolean;
	/** Show the kinds of gear (names and pictures, never how many or where) when no plugin shows gear of its own. */
	showGear: boolean;
	/** Visitors may look through the gear itself at /gear, by name and picture, when no plugin has that address. */
	showList: boolean;
	/** Which part of the photo stays in sight where it is cut. */
	keep: 'top' | 'middle' | 'bottom';
	photo: { src: string; alt: string; w: number; h: number } | null;
}
```

**`type Which`**<br>
What visitors see, or (`home_draft`) what an administrator is looking at before saving it. Each has its words, its photo and what the photo is.

```ts
type Which = 'home' | 'home_draft';
```

**`readHome(s?: Store, which?: Which): Promise<HomeSettings>`**<br>
Reads the home page, or its draft.

- `which`: The one the public sees, or the draft.
- Returns Every part, with its default when it was never saved.

**`interface HomeInput`**<br>
The home page's form.

```ts
interface HomeInput {
	on: boolean; headline: string; words: string; notice: string; address: string; phone: string; email: string; steps: Step[];
	showSteps: boolean; showGear: boolean; showList: boolean; keep: HomeSettings['keep']; photoAlt: string
}
```

**`saveHome(h: HomeInput, upload: Uint8Array | 'remove' | null, s?: Store, to?: Which, from?: Which): Promise<void>`**<br>
Keep it for visitors, or as a draft to look at.

- `h`: What the form says.
- `upload`: A new photo, or that the photo goes; null leaves it.
- `to`: The page visitors see, or the draft.
- `from`: Whose photo stays when none is sent.

**`hasDraft(s?: Store): Promise<boolean>`**<br>
Is there a draft that isn't published?

**`dropDraft(s?: Store): Promise<void>`**<br>
Throws the draft away. The published page stays as it is.

**`publishDraft(s?: Store): Promise<boolean>`**<br>
The draft becomes what visitors see. False when there is none (saved or changed meanwhile).

**`homeUnseen(s?: Store): Promise<boolean>`**<br>
Has nobody saved or looked over the home page's settings yet? Home says so once to whoever may change them.

**`keepHome(s?: Store): Promise<undefined>`**<br>
"Keep it as it is": the usual page, said to be looked over. Never writes over what somebody saved.

**`homePhotoFile(file: string, draft: boolean, s?: Store): Promise<{ type: string; body: Uint8Array; which: Which } | null>`**<br>
The home page's photo for its address (/pictures/home-&lt;hash>.jpg), only while it is in use, or in the draft for someone who may see that (`draft`).

**`shortsNow(s?: Store): Promise<ShortAddress[]>`**<br>
The short addresses in use: installed plugins', never an uploaded one's.

**`pluginHasGear(s?: Store): Promise<boolean>`**<br>
Has an installed plugin (a shop) taken /gear for its own page?

**`ownGearList(s?: Store, which?: Which): Promise<boolean>`**<br>
Does /gear show the program's own list? Turned on, and no installed plugin has the address.

**`siteMenu(v: Visit): Promise<SiteLink[]>`**<br>
The menu of the public front: the program's own gear list, then the plugins' links, those for the far end last.

**`homeParts(v: Visit): Promise<JoinedParts>`**<br>
What the plugins that are on add to the home page, for this visitor.

**`interface Front`**<br>
The menu of the public pages.

```ts
interface Front {
  menu: SiteLink[];
  /** Where the name on top leads, when it isn't the page's own to say. */
  home: string | null;
}
```

**`frontOf(v: Visit): Promise<Front>`**<br>
The top of every page of the front: the menu, and home while there is a home page.

## `slow-pages.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/slow-pages.ts). Pages that took long, for whoever runs the server: a line in the log, and a count on System status. A page is named by its route ("/admin/models/[id]"), never by its address, so the log says nothing about who or what was looked at.

**`SLOW_MS = 3000`**<br>
What is slow when SLOW_MS says nothing, in milliseconds.

**`slowFrom(raw?: string | undefined): number`**<br>
From how long a page counts as slow: SLOW_MS, or 3 seconds. `0` or `off` keeps no count.

**`noteTime(method: string, route: string | null, ms: number, now?: number): boolean`**<br>
Notes how long a request took. Only a slow one is kept.

- `method`: GET or POST.
- `route`: The route's own name, with `[id]` for a number. An address no route answers has none and isn't kept.
- `ms`: How long the answer took to start.

**`slowPages(now?: number): { count: number; most: boolean; slowest: { route: string; ms: number } | null }`**<br>
The slow pages of the last day since this server started: how many, and the slowest.

**`forgetSlow(): void`**<br>
Forgets them, for a test.

## `source.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/source.ts). Where this copy's source code is (the AGPL asks anyone who runs a changed copy on a network to offer it), and how its data is backed up, which depends on the database.

**`DEFAULT_SOURCE_URL = 'https://github.com/lovelacecreativeco/open-cinecheck'`**<br>
Where this program's source is, when the server doesn't name a copy of its own.

**`sourceUrl(env?: Record<string, string | undefined>): string`**<br>
The source code's address: `SOURCE_URL` when it is a plain http(s) address (a fork's own), else the project's.

**`docsUrl(page: string): string`**<br>
A page of the documentation, by its place on the site (`hosting/backups`).

**`PG_DUMP = 'pg_dump -Fc "$DATABASE_URL" > cinecheck.dump'`**<br>
The line that backs up a Postgres database to one file.

**`type BackupWay`**<br>
How this server is backed up: a file to download on SQLite, or the commands for Postgres.

```ts
type BackupWay =
	| { kind: 'download' }
	| { kind: 'pg_dump'; backup: string; restore: string; docs: string };
```

**`backupWay(dialect: string): BackupWay`**<br>
SQLite keeps everything in one file that Settings can hand over; Postgres is backed up on the server with pg_dump.

## `sso.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/sso.ts). Staff sign-in through a sign-in plugin (Google Workspace, Microsoft Entra). The core owns the parts that keep it safe whatever the plugin does: a random state, nonce and PKCE verifier sealed into a short-lived cookie for this browser, the return address, and the rule that only an existing staff account with the same email is signed in. Nobody gets an account by signing in. A mailbox connection runs the same steps for the administrator who started it.

**`SSO_COOKIE = 'cc_sso'`**<br>
The cookie that ties a sign-in with another service to the browser that started it. It lasts ten minutes.

**`safePath(n: string | null | undefined, otherwise: string): string`**<br>
Where to go after signing in: a path on this site only. No second slash or backslash after the first, and no space or control character (a browser drops a tab or newline, so "/\t/example.com" would become "//example.com").

**`safeNext(n: string | null | undefined): string`**<br>
Where staff go next, after signing in or a choice: Home unless a page was asked for.

**`signInWays(s?: Store): Promise<Array<{ id: string; label: string }>>`**<br>
The sign-in buttons to show: plugins switched on and ready.

- Returns The plugin's id and the words for its button.

**`redirectUri(origin: string, id: string): string`**<br>
The address the other service sends people back to. It has to be entered there exactly like this.

- `origin`: This server's own address.

**`startSignIn(id: string, o: { origin: string; next: string; purpose: SignInPurpose; staffId: number | null }, s?: Store): Promise<{ url: string; cookie: string } | null>`**<br>
Where to send the browser, and the sealed cookie to set; null when the plugin isn't ready.

**`type Finish`**<br>
How such a sign-in ended: signed in, a mailbox connected, or refused and why.

```ts
type Finish =
	| { kind: 'signedIn'; token: string; expires: Date; next: string }
	| { kind: 'mailbox'; next: string; /** Somebody's own, not the program's. */ own?: boolean }
	| {
	  kind: 'refused';
	  code: 'expired' | 'nouser' | 'failed' | 'off' | 'notyou';
	  detail?: string;
	  /** Where somebody connecting their own mailbox came from: they are told there. */
	  back?: string;
	};
```

**`finishSignIn(id: string, q: { state: string; code: string; error: string; cookie: string | undefined; origin: string; staffId: number | null; staffRole: string | null; device?: string }, s?: Store): Promise<Finish>`**<br>
The provider sent the browser back. Checked against this browser's cookie before anything else.

- `id`: The plugin.
- `q`: What came back in the address, this browser's cookie, and who is signed in already.
- Returns Signed in, a mailbox connected, or refused with a code that the sign-in page puts in words.

**`SSO_WORDS: Record<string, string>`**<br>
What the sign-in page says for each refusal. The address only carries the key, so a link can't put words on the page.

## `status.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/status.ts). Settings → System status: what an administrator would ask before the counter opens. Trouble first. Counts and times only: never an address, a password or what an email said.

**`type CheckState`**<br>
Works, needs a look, is broken, or is switched off.

```ts
type CheckState = 'ok' | 'warn' | 'error' | 'off';
```

**`interface Check`**<br>
One line of System status.

```ts
interface Check {
	key: string; name: string; state: CheckState; says: string; action?: {
	  label: string;
	  href: string;
	}; today?: boolean
}
```

**`inOrder(c: Check[]): Check[]`**<br>
Trouble first, then as listed.

**`BACKUP_DAYS = 30`**<br>
How many days old the last backup may be before System status says so.

**`COPY_DAYS = 2`**<br>
How many days old the last nightly copy may be.

**`systemStatus(now?: Date, s?: Store): Promise<Check[]>`**<br>
Everything the server can check about itself, for Settings → System status and Home.

- Returns Each check with its state and a sentence, trouble first.

## `stock.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/stock.ts). Counted stock and options, the catalog side ([opencinecheck.com/docs/catalog/counted-stock](/docs/catalog/counted-stock)): a model's options, what is counted on hand and in repair, and changing how a model is tracked. Custody (out, back, availability) is in custody.ts; the pure rules are in ../stock.ts. Every write here is one transaction, and anything that takes stock away is checked against the live bookings first (custody.ts stockLossProblem), so no booking is left short by an edit.

**`MAX_OPTIONS = 20`**<br>
The most options one model can have.

**`OPTION_NAME_MAX = 40`**<br>
The most characters in an option's name.

**`interface OptionRow`**<br>
An option and its numbers: how many there are, in repair, out and booked.

```ts
interface OptionRow {
  id: number;
  name: string;
  on_hand: number;
  in_repair: number;
  code: string | null;
  items: number;
  in_service: number;
  out: number;
  booked: number;
}
```

**`interface StockView`**<br>
A model's stock, as its page shows it.

```ts
interface StockView {
	tracking: 'serial' | 'bulk';
	label: string;
	code: string | null;
	/** Counted stock with no option (or the model's only stock when it has no options). */
	onHand: number;
	inRepair: number;
	out: number;
	options: OptionRow[];
	/** Items of a labeled model with no option set, when the model has options. */
	unset: number;
}
```

**`stockView(modelId: number, s?: Store): Promise<StockView | undefined>`**<br>
How a model's stock stands, for its page.

- `modelId`: The model.
- Returns Its count, its options and how many of each are out. Undefined for a model that isn't there.

**`setOptionLabel(modelId: number, label: string, staffId: number | null, s?: Store): Promise<Answer>`**<br>
The name of a model's options group ("Mount").

**`addOption(modelId: number, name: string, staffId: number | null, s?: Store): Promise<Answer & { id?: number }>`**<br>
Adds an option to a model ("25 ft").

- `modelId`: The model.
- `name`: What the option is called.
- Returns What to say, and the new option's id.

**`renameOption(optionId: number, name: string, staffId: number | null, s?: Store): Promise<Answer>`**<br>
Renames an option. Its gear and its bookings keep it.

**`removeOption(optionId: number, staffId: number | null, s?: Store): Promise<Answer>`**<br>
An option goes only when nothing was ever of it: no items, nothing counted, never booked or moved.

- `optionId`: The option.
- Returns What to say, or why it stays.

**`setItemsOption(itemIds: number[], optionId: number | null, staffId: number | null, s?: Store, now?: Date): Promise<Answer>`**<br>
Give items an option (or none). Moving an in-service item between options takes it from its old option's stock, so the bookings of that option are checked; an item out now can't change.

- `itemIds`: Items of one model.
- `optionId`: One of that model's options, or null for none.
- Returns What to say.

**`optionMoveProblem(itemId: number, optionId: number | null, now?: Date, s?: Store): Promise<string | null>`**<br>
Why one item can't move to another option now (a spreadsheet's Option column, its Undo), or null.

**`setStock(modelId: number, optionId: number | null, onHand: number, inRepair: number, staffId: number | null, s?: Store, now?: Date): Promise<Answer>`**<br>
Set what is counted on hand and in repair (a stocktake, a repair done), for counted stock with no option (`optionId` null) or one option. Never below what is out now, and never so low a booking ahead is short.

- `modelId`: A counted model.
- `optionId`: One of its options, or null.
- `onHand`: How many there are, those in repair and those out included.
- `inRepair`: How many of them can't be used now.
- Returns What to say.

**`convertModel(modelId: number, to: 'serial' | 'bulk', staffId: number | null, s?: Store): Promise<Answer>`**<br>
Change how a model is tracked. Never while it is booked ahead or out. Labeled → counted: each in-service or in-maintenance loose item is counted on hand in its option (maintenance as in repair) and the items are retired, kept for their history with a note saying so; the model gets one label (and each option one). Counted → labeled: a new item with its own label for each piece on hand (pieces in repair as in maintenance), and the counts go to 0.

- `modelId`: The model.
- `to`: A label for each piece (`serial`), or a count (`bulk`).
- Returns What to say, or why it can't be changed now.

## `student-ids.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/student-ids.ts). Student IDs, kept so nobody can read them back. A school matches people by the ID its own system gives them (a roster, a scanned card), but an ID is personal: a database copy must not hand them over. So each ID is stored as a keyed hash, HMAC-SHA256 with a key made from the server's key (SECRET_KEY, or the file the server keeps: never the database), plus the end of it to show ("•••• 1001": four characters of a long ID, two of one under 8, none under 6, so what shows never gives most of a short ID away). The same ID always gives the same key, so it still finds the person; without a key no ID is stored, and the page says how to set it. Changing SECRET_KEY means importing the IDs again (the old keys no longer match). An ID is never logged or put in the audit log.

**`studentIdsProblem(): string | null`**<br>
Why IDs can't be stored here, or null when they can.

**`studentKey(raw: string): string | null`**<br>
The stored key for an ID, or null without SECRET_KEY.

**`studentHint(raw: string): string`**<br>
What is shown of an ID: its last four characters, two of an ID under 8, none of one under 6.

**`sealStudentId(raw: string): string | null`**<br>
An ID turned into what is stored, to carry instead of it ("#k:&lt;key>:&lt;last four>"): a plugin that must keep a list for a while (a roster waiting to be imported) keeps this, never the ID. Null for a bad ID or without SECRET_KEY.

**`studentIdReadable(raw: string): boolean`**<br>
Is this an ID that can be stored here (typed or sealed, with a key to scramble it)?

**`findByStudentId(raw: string, s?: Store): Promise<{ id: number; name: string } | null>`**<br>
The person with this ID (typed, or sealed by sealStudentId), or null.

**`setStudentId(borrowerId: number, raw: string, staffId: number | null, s?: Store): Promise<{ ok: true; hint: string } | { ok: false; message: string }>`**<br>
Give a person an ID, or clear it with ''. An ID someone else holds is refused with their name, so staff can see which record is right. Audited with the id of the person only.

- `borrowerId`: The person.
- `raw`: The ID as typed or scanned.
- Returns What the page may show of it (empty when it was cleared), or why not.

**`shownStudentId(hint: string, has?: boolean): string`**<br>
How an ID reads on screen: dots and the end of it; an ID too short to show any of reads "On file". '' for none.

**`ID_MISSES = 10`**<br>
How many IDs that match nobody one staff account may try in a minute: a list of guesses gets nowhere.

**`ID_WINDOW_MS = 60_000`**<br>
How long those are counted together.

**`studentIdTriesLeft(staffId: number, now?: number): boolean`**<br>
May this account look up another student ID now?

**`noteStudentIdMiss(staffId: number, now?: number): void`**<br>
Counts an ID that matched nobody.

**`HIDDEN_HOLDER: string`**<br>
A clash on saving, after too many lookups that missed: the ID is still refused, without naming who has it.

**`TOO_MANY_ID_TRIES: string`**<br>
What is said when there were too many.

**`checkStudentKey(s?: Store): Promise<number>`**<br>
When SECRET_KEY changes, every stored ID stops matching, and a roster import would then refuse each person ("on file with another student ID"). So a fingerprint of the key (a keyed hash of a fixed word, which gives nothing away) is kept; at start, a different one clears the dead IDs once and says so, and importing the rosters again gives everyone theirs back. Returns how many were cleared.

- Returns How many were cleared.

**`studentIdsReset(s?: Store): Promise<{ at: string; n: number } | null>`**<br>
Said on the People page after a key change cleared IDs, until an administrator dismisses it.

## `trouble-email.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/trouble-email.ts). The email that says a part of the program stopped working (automatic, off until chosen: auto-emails.ts has its words). System status and Home say the same to whoever looks; this reaches an administrator on the day nobody does. In a file of its own because it asks System status, which the emails' own list never loads.

**`TROUBLE_AFTER = 15 * 60_000`**<br>
How long a part has to be broken before anybody is told: a server that starts again isn't trouble.

**`QUIET_AFTER = 60 * 60_000`**<br>
How long it has to work before the same thing breaking is told again: one that comes and goes is one email.

**`LOOK_EVERY = 5 * 60_000`**<br>
How often the checks are looked at for this.

**`type Seen`**<br>
What is broken now or was a moment ago, by check: since when, and since when it works again.

```ts
type Seen = Record<string, { since: string; well?: string; told?: boolean }>;
```

**`troubleNow(was: Seen, bad: readonly Pick<Check, 'key'>[], now: Date): { seen: Seen; tell: string[] }`**<br>
Pure: what is broken since when, and what is worth telling now.

- `was`: What was known at the last look.
- `bad`: The checks that are broken now.
- Returns What to remember for the next look, and the checks to tell of.

**`tellTrouble(now?: Date, s?: Store, often?: number): Promise<string[]>`**<br>
Tells every administrator of a part that has been broken for a quarter of an hour, once each time it breaks. Run every minute; it looks every five. Email that can't be sent raises its event for whatever listens, and no email about it waits to go out after it is over.

- `often`: How often to look, for a test.
- Returns What it told of.

## `try-scans.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/try-scans.ts). What would happen if these were scanned, one after another, without anything happening: each code goes through the very functions a scan does (custody.ts), inside one transaction that is then rolled back. So the answer can't drift from the rules, and it counts what came before it in the list, as scanning them would. Plugins' refusals are asked as well; their after* hooks never run, because nothing commits, and nothing is sent (core.notify answers that it wasn't).

**`type TryAs`**<br>
Try the codes as going out on a booking, or as coming back.

```ts
type TryAs = { way: 'out'; bookingId: number } | { way: 'in'; bookingId?: number };
```

**`MAX_TRIES = 500`**<br>
The most codes tried at once.

**`isTrying(): boolean`**<br>
Is this code running inside a try? Whatever can't be rolled back (a message sent) asks first.

**`tryScans(as: TryAs, codes: string[], staffId: number | null, now?: Date, s?: Store): Promise<ScanResult[]>`**<br>
Says what each scan would answer, by doing it and rolling it all back. The preview and the real scan can't disagree, because they are the same code.

- `as`: Which scan to try: out on a booking, or in (from one booking, or from any).
- `codes`: What was read, in order.
- Returns One answer for each code, in the same order.
- Throws When there are more than `MAX_TRIES` codes, or when it is called inside a transaction, which would be rolled back with it.

## `turnaround.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/turnaround.ts). Gear that comes back and goes out again on the same day: when the shelf has too few for today's pickups, the pieces due back today are the ones to keep at the counter. Read only; the day's list, Home and a check-in all ask here.

**`interface Keep`**<br>
Something to keep at the counter when it comes back.

```ts
interface Keep {
	/** The booking it comes back from. */
	from: number;
	name: string;
	/** Its label, or a counted thing's. Empty when it has none. */
	code: string;
	qty: number;
	/** The booking it goes out on, and when that is picked up. */
	to: number;
	at: string;
}
```

**`keepAtCounter(day: Date, o?: { now?: Date }, s?: Store): Promise<Keep[]>`**<br>
What to keep at the counter on a day.

- `day`: Any moment of the day.
- `o`: `now` for a test.
- Returns What comes back that day and is needed again before it ends, first pickup first. Empty when the shelf has enough.

## `web-pictures.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/web-pictures.ts). Finding a picture of gear on the web ([opencinecheck.com/docs/plugins/picture-search](/docs/plugins/picture-search)). Everyone gets a link that searches the web in a new tab, and can paste the picture back. When an installed plugin can search (its `pictureSearch` hook), the results show on the page.  The plugin only says where the pictures are. This file does all the fetching, so one guard (public-fetch.ts) holds for every search there is or will be, and a browser never loads an outside address. A result reaches the page sealed with the server's key: a form or an address can only hand back what a search here answered in the last hour, never an address of its own. Nothing a search answers is kept, only the picture somebody chooses, from its own site, with where it is from.

**`RESULTS_MAX = 24`**<br>
Results shown for one search, at most.

**`interface WebPicture`**<br>
One result as the page has it: `use` and `preview` are sealed.

```ts
interface WebPicture {
  title: string;
  site: string;
  page: string;
  size: string;
  preview: string;
  use: string;
}
```

**`type WebSearch`**<br>
The pictures found, or why there are none.

```ts
type WebSearch =
  | { ok: true; from: string; words: string; results: WebPicture[] }
  | { ok: false; words: string; message: string };
```

**`searchFrom(s?: Store): Promise<string | null>`**<br>
Who can search from here ("Brave"), or null: no plugin that searches, or none set up yet.

**`searchWeb(raw: string, s?: Store, now?: Date): Promise<WebSearch>`**<br>
Pictures for these words, ready for the page.

**`webPreview(token: string, now?: Date): Promise<{ type: string; body: Uint8Array } | null>`**<br>
A result's small picture for the page, by its seal.

**`addWebPicture(t: Target, token: string, alt: string, staffId: number | null, s?: Store, now?: Date): Promise<{ ok: true; id: number } | { ok: false; error: string; page?: string }>`**<br>
Keep a result as a picture of `t`, fetched from its own site and checked like an upload.

## `what-else.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/what-else.ts). "It isn't free then": what would work instead. The next time the same gear is free for as long, models of the same category that are free, and what plugins offer (Waitlist). Read-only; nothing here books.

**`LOOK_AHEAD = 60`**<br>
How many days ahead the next free time is looked for, and how many lines and models are answered for.

**`nextFree(t: Target, qty: number, from: Date, to: Date, borrowerId?: number, s?: Store, now?: Date): Promise<{ from: Date; to: Date } | null>`**<br>
The next time some gear is free for as long as asked, at the same time of day, by the count a booking is checked with.

- `t`: The model, option or kit model.
- `qty`: How many.
- `from`: The pickup that doesn't work.
- `to`: Its return.
- `borrowerId`: Whose booking it would be, for plugins' own limits.
- Returns The times, or null when there are none in the next 60 days (or never so many).

**`interface Instead`**<br>
One thing that isn't free, and what would work instead. `at` and `like` are addresses that fill in New booking.

```ts
interface Instead {
  name: string;
  qty: number;
  most: number | null;
  next: { words: string; href: string } | null;
  like: Array<{ name: string; free: number; href: string }>;
}
```

**`whatElse(e: { borrowerId: number; from: Date; to: Date; lines: Array<{ target: Target; qty: number }>; asked: Record<string, number>; may: (permission: string) => boolean; short: Array<{ target: Target; free?: number }>; bookingId?: number }, s?: Store, now?: Date): Promise<{ instead: Instead[]; links: Array<{ label: string; href: string }> }>`**<br>
What would work instead of gear that isn't free, for the page that refused it.

- `e`: Who it is for, when, and every line of the booking; `short` are those that aren't free, `asked` the numbers of the form (`m_12`, `s_3`), so an address fills it in again; `may` what the person booking may do; `bookingId` when it is made already: plugins are then asked about every line.
- Returns A part for each short line (at most four), and the links plugins offer.

## `who-has.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/who-has.ts). Who has what, and whether a piece may be taken out of service, lost or removed while somebody has it or counts on it. One of the parts of custody.ts.

**`stockLossProblem(modelId: number, loss: Record<number, number>, name: string, now?: Date, s?: Store): Promise<string | null>`**<br>
A model with options (or counted stock) losing stock in some buckets: refused when what is booked fits now and wouldn't after. Returns the refusal with the bookings in the way, or null.

**`removalProblem(itemIds: number[], s?: Store, now?: Date): Promise<string | null>`**<br>
Why these items can't be taken away: a booking still counts on them. It names the bookings.

- `itemIds`: The items that would go, asked together: one alone might be spared where two can't.
- Returns Null when none is needed.

**`outOfServiceProblem(unit: { itemId: number } | { kitId: number }, to: string, s?: Store, now?: Date): Promise<string | null>`**<br>
Why this item or kit can't leave service now, or null when it can.

- `unit`: The item or kit.
- `to`: The status it would get.
- Returns A sentence for the page.

**`interface OutRow`**<br>
One piece of gear that is out, and who has it.

```ts
interface OutRow {
	assignment_id: number;
	booking_id: number;
	borrower_id: number;
	borrower: string;
	item_code: string;
	model: string;
	kit_name: string | null;
	out_at: string;
	return_at: string;
	/** Left at the counter then, and not scanned in yet. */
	dropped_at: string | null;
	/** 1 for an item; how many for counted stock (then assignment_id is 0 and item_code the label's, or empty). */
	qty: number;
	key: string;
	counted: boolean;
	/** Null for counted stock, which has no item. */
	item_id: number | null;
	model_id: number;
	category_id: number | null;
	category: string | null;
	serial: string;
	kit_code: string | null;
	group_name: string;
	email: string;
	phone: string;
}
```

**`whoHasWhat(s?: Store): Promise<OutRow[]>`**<br>
Every item out now, and every counted model out (how many, on which booking). Model names carry the option.

- Returns By the borrower's name, then by when it is due.

## `widgets.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/widgets.ts). Home's widgets ([opencinecheck.com/docs/counter/home](/docs/counter/home)): the core's own, written to the same contract as a plugin's (HomeWidget in plugin-api.ts), what each person may add, what each one shows, and each person's layout in the database.

**`type Looker`**<br>
Who is looking: their id, and what their role holds.

```ts
type Looker = { id: number; role: 'admin' | 'staff'; all: boolean; perms: readonly string[] };
```

**`type Shown`**<br>
A widget's body as the page draws it: the core's own long lists can also show more in place.

```ts
type Shown = Omit<WidgetBody, 'parts'> & {
  more?: More;
  parts?: Array<NonNullable<WidgetBody['parts']>[number] & { more?: More }>;
};
```

**`lookerFor(staffId: number, s?: Store): Promise<Looker | null>`**<br>
Somebody on the staff as `Looker`, with what their role holds now. Null when they left.

**`offeredWidgets(who: Looker, s?: Store): Promise<Offered[]>`**<br>
What this person may add, for "Add a widget" and the API.

**`firstHome(s?: Store): Promise<HomeLayout>`**<br>
The Home everybody starts from: an administrator's choice, or the app's own.

**`homeOf(staffId: number, s?: Store): Promise<{ layout: HomeLayout; own: boolean }>`**<br>
One person's Home.

- `staffId`: Whose.
- Returns Their layout, or the one everybody starts from, and whether it is their own.

**`keepHome(staffId: number, layout: HomeLayout, s?: Store): Promise<void>`**<br>
Keeps a person's Home. A look of their own, so it isn't on the activity record.

**`resetHome(staffId: number, s?: Store): Promise<void>`**<br>
Back to the Home everybody starts from.

**`setFirstHome(layout: HomeLayout | null, s?: Store): Promise<void>`**<br>
Makes a layout the one everybody without their own sees (null: the app's own again). Notes are one person's words, so they stay behind.

**`interface Shortcut`**<br>
A shortcut: a page of the menu, or one of the things people start most.

```ts
interface Shortcut {
  href: string;
  label: string;
  icon: string;
  area: string;
  areaLabel: string;
  /** Among the first ones. */
  everyday?: boolean;
}
```

**`shortcutsFor(who: Looker, settings: ProgramSettings, s?: Store): Promise<Shortcut[]>`**<br>
Every page this person may make a shortcut to, the things to start first.

- `who`: Whose rights count.
- `settings`: The program's own words for things.
- Returns Only pages of what is switched on.

**`pickShortcuts(all: readonly Shortcut[], chosen: readonly string[] | null): Shortcut[]`**<br>
The ones chosen, in their order; while none were ever chosen, the ones a counter needs first. A page this person may not open any more is left out.

**`withHidden(before: readonly string[], list: readonly string[], shown: ReadonlySet<string>): string[]`**<br>
The shortcuts to keep: the ones on screen in their new order, and each one that can't be shown now (its plugin is off) still after the one it stood behind, so it is back in its place when the plugin is.

- `before`: As they were kept.
- `list`: The ones on screen, in their new order.
- `shown`: Every page that can be a shortcut now.

**`interface PlacedWidget`**<br>
One widget as the page draws it. `body` is null while it is still to be asked for, `failed` when it couldn't be read.

```ts
interface PlacedWidget {
	id: string; key: string; at: string; title: string; about: string; icon: string; /** The area it belongs to, for its color. */ area: AreaKey; size: WidgetSize; sizes: WidgetSize[];
	choice: string | null; choices: Array<{
	  key: string;
	  label: string;
	}>; words: Offered['words'] | null; text: string; own?: string;
	body: Shown | null; failed: boolean
}
```

**`homeFor(who: Looker, o?: { url?: URL | null; all?: boolean; step?: number }, s?: Store): Promise<{ own, widgets, shortcuts, pages, offered, layout }>`**<br>
A person's Home, ready to draw.

- `who`: Who is looking.
- `o`: `url` is the page's address, for "Show more"; `all` draws the slow widgets too (no JavaScript); `step` is how many rows "Show more" adds.
- Returns The widgets in order, the shortcuts, what could be added, and whether the layout is this person's own.

**`widgetNow(who: Looker, key: string, o: { choice?: string | null; size?: string | null }, s?: Store): Promise<{ title: string; body: Shown | null; failed: boolean } | null>`**<br>
What one widget shows, asked for on its own: a slow one after Home has opened, a preview, or an app.

- `key`: Its full key, "pricing.unpaid".
- `o`: The choice and the size it is asked for.
- Returns Null when this person has no such widget.

**`type Changed`**<br>
What came of a change: the widget it was about, or what to tell the person.

```ts
type Changed = { ok: true; id: string } | { ok: false; message: string };
```

**`changeHome(who: Looker, c: Change, s?: Store): Promise<Changed>`**<br>
One change to a person's Home, by the rules of `change`. Two at once don't lose each other.

- `who`: Whose Home.
- `c`: The change.

**`changeShortcuts(who: Looker, step: string, href: string, before?: string, s?: Store): Promise<Changed>`**<br>
One step with the shortcuts: the usual ones become this person's own the first time they change any.

- `who`: Whose.
- `step`: `add`, `remove`, `earlier`, `later`, `place` (before another one, or last) or `reset` (the usual ones).
- `href`: The page.
- `before`: With `place`: the one it goes before; anything else puts it last.
- Returns Whether it was done, or why not.

**`arrangeHome(who: Looker, f: Record<string, string>, s?: Store): Promise<Changed>`**<br>
One step of arranging a Home, from the page's form or the API: a widget's, a shortcut's (`shortcut_…`), `reset`, and for whoever may change settings `first` and `first_reset`, the Home everybody without their own starts from.

- `who`: Whose Home.
- `f`: The step in `do` and what it needs: `id`, `key`, `size`, `choice`, `text`, `before`, `href`.
- Returns The widget it was about, or why it was refused.

**`staffHome(staffId: number, s?: Store): Promise<StaffHome | null>`**<br>
One person's Home for the plugin API and the web API: `core.home`.

- Returns Null when they are no longer on the staff.

## `xlsx.ts`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/xlsx.ts). An Excel workbook of one sheet, written here so no package is needed: a few XML parts in a ZIP. Text stays text, so nothing in a cell runs as a formula and a label code keeps its leading zeros.

**`type SheetCell`**<br>
What a cell can hold.

```ts
type SheetCell = string | number | null | undefined;
```

**`XLSX_TYPE: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'`**<br>
The type a browser and a mail program know a workbook by.

**`xlsx(name: string, header: string[], rows: SheetCell[][]): Uint8Array`**<br>
A workbook with one sheet: the header is bold and stays in sight, and can be filtered.

- `name`: What the sheet is called; what Excel refuses in a name is taken out.
- `header`: The columns' names.
- `rows`: The rows. A number is a number, anything else is text.
- Returns The file's bytes.

**`csvToXlsx(name: string, csv: string): Uint8Array`**<br>
A CSV file's text as a workbook.

- `name`: What the sheet is called.
- `csv`: The file's text, as `exportSheet` writes it. The quote that keeps a formula from running is taken off: here it is text.
- Returns The file's bytes.
