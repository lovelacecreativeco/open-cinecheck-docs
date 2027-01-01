---
title: "What is core, what is a plugin"
description: "What a base install has, and how plugins add to it."
---

**Agreed December 2026.** It comes from moving a real gear room's catalog in from another system: its export had a
status, details and values that had nowhere to go without plugins, and some had nowhere to go at all. The test below
decides what is core; the work below is done in the order given, and each step is marked done here with its version.

## The test for core

Something is in the base install, with no plugin, when **all three** hold:

1. **Both kinds of program need it**: a school gear room and a small rental house (`PRODUCT.md`).
2. **It is about the gear itself or who has it**: what we have, where it lives, what it is worth, what state it is in,
   and who has it now. That is the asset register and the custody loop.
3. **Leaving it out loses data**: a file brought in from another system has a column for it, and without it the
   column goes into notes or is dropped.

One more thing is always core, because every program has a bad day: **keeping the counter running and the record
true**. Recording a return at its real time, the day on paper, what runs by itself and when it last worked, who did what,
and one person on file twice made one ([What running a real counter taught us](/docs/developers/lessons)).

The **home page** at the main address is core too ([The home page](/docs/settings/home-page)): every program, school or rental house, has
people who come to its address, and someone has to own it. What is on it beyond the program's own words comes from
plugins: the shop, customer accounts, opening hours.

Everything else is a plugin: anything about money, people beyond borrowing, documents, spaces, staff, outside
services, or one kind of program. A plugin may be in every starter set and still be a plugin.

## The base install today

- **Catalog**: categories; models (with options and counted stock); items with a code, serial, status (in service,
  maintenance, retired, lost), kit and notes; kits and kit models, with a main item and a main model; pictures (searching the web for one is the Picture search plugin); QR labels
  and scanning; spreadsheets for every table.
- **Custody**: borrowers and their groups; bookings; check-out and check-in by scan; checkout rules with
  exceptions; the kiosk.
- **Running it**: staff and roles, settings, email over SMTP, the audit log in words (Activity), System status, the day
  on paper, the API, first run.

## What the base install is missing

Each gap passes the test: both kinds of program have it, it is about the gear, and an import loses it today.

| Gap | Today | Proposed in core |
|---|---|---|
| **Lost gear** | Three statuses. A loss incident written off (Incidents plugin) retires the item, so lost and retired look the same. | A **lost** status: not bookable, listed apart, found again with one scan. Check-in can mark an item that didn't come back as lost. |
| **Where it lives** | Nowhere. | **Locations**: a short list an administrator keeps (a room, a cage, a shelf), and each item's, kit's and counted model's home location: on its page, as a list filter and a spreadsheet column. |
| **What it cost and is worth** | Pricing keeps a value if lost per model; no item has a value, price or purchase date. | On each item: **purchase date, purchase price, purchase reference** (an order or invoice number) and a **value** that defaults to its model's. The value moves from Pricing to core; Pricing keeps day rates and uses the value for loss charges, as Insurance does. |
| **Who makes it** | Nowhere. | A **brand** on each model. |
| **A second code** | One code per item. | **Other codes** an item also scans as (a maker's barcode, an old label, a shelf QR). |
| **Anything else a program keeps** | Only plugins can add fields (`fields` in `plugin-api.ts`); an administrator can't. | **Custom fields** an administrator adds to models, items, kits, kit models and borrowers: text, number, money, date, yes/no or a pick list. Same store, page, bulk edit and spreadsheet column as plugin fields. A program's "department" or "funding source" goes here. |
| **Bringing a file in** | Columns the sheet doesn't know are left out and named. | A **matching step**: each unknown column becomes a column of the sheet, a new custom field, notes, or nothing; each unknown status word becomes one of ours. Saved, so the next file from the same system needs no choices. |

Not proposed for core, though close: **stocktakes** stay the Inventory audits plugin (it gains "mark missing ones
lost"); **maintenance flags and repairs** stay plugins (the base install's maintenance status is enough to stop a
booking); **multiple sites** stays out until Organizations ([What open CineCheck needs to match paid competitors](/docs/developers/notes/compared) § 12).

## How plugins add feature sets

What a plugin can do today (`Plugin` in `src/lib/plugin-api.ts`): its own tables and settings; pages built from
Blocks and menu entries; fields on core records; hooks into bookings and custody; events for webhooks; email,
payment and sign-in providers; public pages, kiosk modes, API routes and permissions. How to choose between them is in
[Made to be extended](/docs/developers/extending).

What changes:

1. **One kind of field.** A plugin's fields and an administrator's custom fields are the same thing on screen and in
   a spreadsheet; the only difference is who can remove them. A plugin that keeps per-record data in its own table
   moves it to fields (the "On the records" gaps in [Plugin gaps: the options each plugin still lacks](/docs/developers/notes/plugin-gaps): certifications needed per model, insurance
   coverage, offered online).
2. **Statuses stay core.** Plugins never add item statuses; they move gear between the core's (Incidents writes a
   loss off as **lost**, Maintenance puts an item in maintenance) and add their own reasons and records beside it.
3. **Plugins claim headings in the matching step.** Pricing says a "day rate" column is its day rate; a plugin's
   field named "Insurance class" is matched by that heading. An import with a plugin's columns offers to install it.
4. **A feature set is a starter set.** The sets in `src/lib/plugin-sets.ts` (School, School with student staff,
   Rental house) become the first-run question after "what kind of program": the base install plus one set, each
   set described by what a person can then do ([What each plugin delivers](/docs/developers/notes/plugin-outcomes)), not by plugin names. Plugins stay separately
   installable and removable.
5. **The base install is complete on its own.** A program with no plugins can bring its catalog in losslessly, book,
   scan out and in, find anything, and know what is lost and what it was worth. Every plugin's row in
   [What each plugin delivers](/docs/developers/notes/plugin-outcomes) says what it adds on top, never what it fixes in core.

6. **On the record it is about.** A plugin that is switched on doesn't only add a page; its data is on the records it concerns, where
   somebody already is: on the page, in the list, for many at once and in the spreadsheet
   ([On the record it is about](/docs/developers/plugin-contract#on-the-record-it-is-about)).
7. **Every field is always in the database.** All of them live in one table (`record_fields`). A plugin says which ones there
   are, and so shows them or hides them: on the page, in the list, in bulk edit, in import and export. Switching it off loses nothing.

## Order of work

1. **Done in 0.11.0.** Custom fields in core: Settings → Custom fields, kept beside plugins' fields, with a date
   answer for both. The Items sheet's `kit_main` and the Kit models sheet's `main_model` columns came with it.
2. **Done in 0.12.0.** The matching step, using custom fields for anything unmatched: on the Spreadsheets page after
   a check, kept per sheet (`sheet_matches`).
3. **Done in 0.13.0.** Lost status: on item and kit pages, the Items list, sheets and `setServiceStatus`; lost gear
   leaves stock like retired gear and goes back in service when found.
   **3b, still to do:** check-in marking an item that didn't come back as lost (it closes the line), Incidents
   offering Lost next to written off, and an Inventory audit setting what it didn't find to lost and what it found back.
4. **Done in 0.14.0.** Locations: one flat list on Settings → Locations; an item's on its page, the Items list's
   Change several at once and the Items sheet's `location` column (with Undo).
5. **Done in 0.15.0.** Item purchase details and value; value moves out of Pricing (a migration copies each model's value across).
   They are fixed core record fields (`src/lib/server/core-fields.ts`, kept under `core`): Value on models, kit
   models and items (administrators only), and an item's purchase date, price and reference. Pricing's view and loss
   charges read them; `core.itemValues` answers from them without a plugin.
6. **Done in 0.16.0.** Brand on models, other codes on items. Brand is a core field (`brand`, a Models sheet
   column). Other codes are kept in `item_codes` (migration 031): set on the item's page or the Items sheet's
   `other_codes` column; a scan of one finds the item at checkout, check-in, the scan page, the Items search and the
   Audits, Incidents and Maintenance plugins; no new label code takes one. **From 0.28.0** kits have them too, and either
   can be a tag's number, matched however a reader writes it ([Tags (NFC and RFID)](/docs/plugins/tags)): that is the asset register, so it is core.
   Reading tags with a phone or an RFID reader is the Tags plugin.
7. **Done in 0.17.0.** Starter sets as the first-run question: "Start with" the basics or one set, beside the
   ticks for single needs; both install through `installPluginSet` (`src/lib/server/plugin-sets.ts`), as Settings →
   Plugins does.
8. **Done in 0.46.0.** What a plugin knows about one record is on that record. The first were Insurance's Coverage needed
   and Storefront's On the shop (0.18.0). Now Certifications has a tick on every model for each certification there is, Pricing's price list,
   Storefront's shop description and Job profit's cost a day are fields, and service, repairs, holds, certificates, shared gear, search
   words and vehicles each have a part on the page they are about (`recordParts`). Left on their own pages, because they are about
   no one record: plans, queues, reports and settings.

The kit main item and main model columns on the Items and Kit models sheets (started before this proposal) go in
with step 2.

## Decisions

- **Value** moves from Pricing into core: a model's value, and an item's own when it differs.
- **Locations** are one flat list.
- **Purchase details** are fixed core fields on items.
