---
title: Spreadsheet columns
description: "Every column of every sheet, how rows match, and what else a heading may be called."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/spreadsheets.md
---

Every table can be exported and imported as CSV from **Spreadsheets** (in the menu under Resources). This page is
written from the same column lists the app uses (`src/lib/sheets.ts`); `npm test` fails when it is out of date.

## Rules for every sheet

- The first row names the columns. Columns can come in any order, headings ignore capitals, and a few other
  headings are read too (listed under each column). Columns this page doesn’t name are left out, and the check says so.
- **Check first.** Uploading a file shows what it would add and change, with the row number of each problem, and
  writes nothing. **Apply** writes it all at once, or nothing if the data changed since the check.
- **An empty cell leaves a value as it is** on a row that matches something already here. A dash (`-`) empties it
  (only where a column says so).
- **An export imports back as no changes.** Export, edit in a spreadsheet app, import: only what you edited changes.
- Nothing is deleted by a sheet. **Undo** (for 24 hours) takes off what an import added, if nothing has used it since,
  and puts back what it changed, if nobody has changed it again.
- **An Excel file** is beside each CSV: **Excel** on the sheet’s line. It holds the same rows. Import takes CSV, so save it as CSV first.
- Files are CSV (comma, semicolon or tab separated), UTF-8 (a Windows “CSV” file from Excel is read too), up to 20 MB and 20,000 rows. A table longer than that exports whole, but comes back in parts.
- How long it takes: measured on a laptop with SQLite (an Apple M1, Node 25), a 20,000-row file takes about 3 seconds to check, about 5 to apply and about 15 to undo (more with plugins that watch changes, such as Pricing and Webhooks). While it works the button says how many rows it is checking.
- Cells that start with `=`, `+`, `-` or `@` are exported with a leading `'` so spreadsheet apps don’t run them; the
  import takes it off again.
- Import in this order when moving in: categories, models, kit models, kits, items, borrowers, bookings.
- **Brand, value and purchase columns.** Models have a `brand`; models and kit models a `value` (what replacing one costs); items their
  own `value` when it differs, `purchased` (a date), `purchase_price` and `purchase_ref` (an order or invoice number).
- **Plugins add columns.** A plugin that puts a value on models, kit models, items or borrowers (Pricing’s day rate)
  adds it to that sheet as a column of its own, with the same rules: empty leaves it, `-` empties it. An Items file may
  carry a model’s own columns too (a gear list with a day rate): they go on a model that has none, and a model that has
  another keeps it, said on the check.
- **Custom fields add columns too.** Each field an administrator adds under Settings → Custom fields (a brand, a
  purchase date) is a column of its sheet, named by its key (shown there): text, a whole number, an amount, a date
  like 2026-07-29 or 7/29/2026, yes or no, or one of its choices.
- **Columns and words a sheet doesn’t know can be matched.** After a check, an administrator says where each goes:
  read as one of the sheet’s columns, added to notes, made a new custom field, or left out; and what each status word
  means (Lost read as retired). The matches are kept for that sheet, so the next file from the same place needs no
  choices. “Matched before” on the sheet lists them, and Forget them starts over.

## Categories (`categories`)

The groups models are sorted into (Cameras, Audio, Lighting).

**Matching:** By name, ignoring capitals. A new name is added. A name that is here is left as it is.

| Column | What goes in it |
| --- | --- |
| `name` | **Needed to add.** The category’s name.<br>Text, up to 60 characters.<br>Also read as: category, category name |

Example:

```csv
name
Cameras
Audio
Lighting
```

## Models (`models`)

What a piece of gear is (“Field recorder”). Each item is one labeled unit of a model.

**Matching:** By name, ignoring capitals. A new name adds a model. A name that is here changes that model where the row differs.

| Column | What goes in it |
| --- | --- |
| `name` | **Needed to add.** The model’s name, as people ask for it.<br>Text, up to 120 characters.<br>Also read as: model, model name, equipment, item name |
| `category` | Its category. A new name adds the category.<br>A category’s name; `-` empties it.<br>Also read as: type, group |
| `description` | Anything people should know before they book it.<br>Text, up to 2,000 characters; `-` empties it.<br>Also read as: notes, details |
| `kept` | Items: each piece has its own label (the Items sheet). Counted: pieces have no labels of their own and are counted (sandbags, cables). Empty means items for a new model and no change for one that is here: change it on the model’s page.<br>items or counted.<br>Also read as: tracking |
| `on_hand` | How many a counted model has on the shelf, with no option. Read for a model this row adds; a model that is here is counted on its page.<br>For counted stock, a whole number from 0 to 100,000.<br>Also read as: stock, on hand qty |
| `in_repair` | How many of those on hand are in repair, so not bookable.<br>For counted stock, a whole number from 0.<br>Also read as: repair |
| `options` | The one choice a booking makes for this model. Options the row names that the model doesn’t have yet are added; none is ever taken away (do that on its page).<br>What they are, a colon, then the options: “Mount: PL, EF”. Counted: “Color: Red = 10, Blue = 5”.<br>Also read as: variants, option |
| `stock_location` | Where counted stock is kept. A new name adds the location. Left out for a model whose pieces have labels: each has its own, on the Items sheet.<br>A location’s name, up to 80 characters; `-` empties it.<br>Also read as: storage location |
| `picture_link` | Its pictures, fetched in the background after the import, up to 8. They come after the ones it has. One it has from that link already is left as it is. Only from sites an administrator allowed (Settings → Pictures from links); a link to another one waits until it is.<br>A web address that starts with https://, of the picture itself. Several with a space or comma between.<br>Also read as: picture url, picture links, picture urls, image url, image urls, image link, image links, image src, photo url, photo urls, photo link, photo links, thumbnail url, picture, pictures, image, images, photo, photos |

Example:

```csv
name,category,description,kept,on_hand,in_repair,options,stock_location,picture_link
Mirrorless camera body,Cameras,Battery and one memory card included.,items,,,,,
Field recorder,Audio,,items,,,,,
Tripod,Cameras,"Fluid head, 75 mm bowl.",items,,,,,
Prime lens,Cameras,,items,,,"Mount: PL, EF",,
Sandbag,Grip,25 lb.,counted,40,0,,Cage A,
```

## Kit models (`kit_models`)

What a kit is (“Interview audio kit”). Each kit is one labeled case of a kit model.

**Matching:** By name, ignoring capitals. A new name adds a kit model. A name that is here changes its main model where the row differs.

| Column | What goes in it |
| --- | --- |
| `name` | **Needed to add.** The kit model’s name.<br>Text, up to 120 characters.<br>Also read as: kit model, kit type |
| `main_model` | The model that stands for this kind of kit (the lamp head of a light kit): the kit model and its kits show its category, and its picture when they have none of their own. Import the Models sheet first.<br>A model’s name; `-` empties it.<br>Also read as: main item model, lead model |
| `picture_link` | Its pictures, fetched in the background after the import, up to 8. Only from sites an administrator allowed (Settings → Pictures from links); a link to another one waits until it is.<br>A web address that starts with https://, of the picture itself. Several with a space or comma between.<br>Also read as: picture url, picture links, picture urls, image url, image urls, image link, image links, image src, photo url, photo urls, photo link, photo links, thumbnail url, picture, pictures, image, images, photo, photos |

Example:

```csv
name,main_model,picture_link
Interview audio kit,Field recorder,
Camera kit,Mirrorless camera body,
```

## Kits (`kits`)

Labeled cases that go out as one. The items inside are listed on the Items sheet (its kit column).

**Matching:** By code. A new code adds a kit that keeps it, so your old labels still scan. With no code, the row matches the kit with exactly that name, or adds a kit with a new code. A file with a code column needs no name or kit model column to change kits it finds.

| Column | What goes in it |
| --- | --- |
| `code` | What its label holds.<br>The label code, up to 40 characters. Empty for a new one.<br>Also read as: label, barcode, kit code, tag |
| `name` | **Needed to add.** Its name (“Audio kit 2”).<br>Text, up to 80 characters.<br>Also read as: kit, kit name |
| `kit_model` | **Needed to add.** What it is. A new name adds the kit model.<br>A kit model’s name.<br>Also read as: kit model, type, model |
| `status` | In service is bookable. Empty means in service for a new kit and no change for one that is here.<br>in service, maintenance, retired or lost. |
| `other_codes` | Codes the case also scans as besides its label (an old label, the number of a tag on it). They replace the ones it has. A column headed rfid, epc or nfc adds tags and replaces nothing.<br>Codes separated by commas; `-` empties it.<br>Also read as: other code, also scans as, old code, old label, nfc, nfc tag, rfid, rfid tag, epc |

Example:

```csv
code,name,kit_model,status,other_codes
,Interview audio kit 1,Interview audio kit,in_service,
,Interview audio kit 2,Interview audio kit,in_service,
```

## Items (`items`)

Every labeled unit of gear. An export has one row each; a list that says how many on one row (“Tripod, 8”) comes in as eight. A plain list pasted with no headings works too: one thing on a line, like “8 tripods”. Inch marks are part of the name. A price at the end of a line (“C-stand $8/day”) is the model’s day rate where there is one; a price that doesn’t say “a day” is asked about, or kept in the notes. A line like “GRIP” or “Cameras” above others is asked about: as a heading, it is the category of the new gear under it.

**Matching:** By code. A new code adds an item that keeps it, so your old labels still scan. With no code, the row matches the item of that model with that serial number. Otherwise it adds an item with a new code. A file with a code column needs no model column to change items it finds (a stocktake of code and status).

**Never:** Gear that is out can’t change model, kit or go out of service from a sheet: check it in first.

| Column | What goes in it |
| --- | --- |
| `code` | What its label holds.<br>The label code, up to 40 characters. Empty for a new one.<br>Also read as: label, barcode, asset tag, tag, asset id |
| `model` | **Needed to add.** What it is. A new name adds the model.<br>A model’s name.<br>Also read as: name, item, item name, asset name, asset, product, product name, title, model name, equipment, description |
| `category` | The category of a model this row adds (a new name adds the category). A model that is already here keeps its own: change it on the Models sheet.<br>A category’s name.<br>Also read as: type, item type, asset type |
| `quantity` | How many new ones this row is: 8 adds eight items, each with its own code, or eight on hand when Kept as is counted (at most 500 labeled items on one row, and 5,000 from such rows in one file). A row with a code or a serial number is one item.<br>A whole number from 1 to 9999; empty means 1.<br>Also read as: qty, how many, number of items, number of units |
| `kept` | For a model this file adds. Items: each piece gets its own label. Counted: pieces have no labels and are only counted (sandbags, cables). Empty means items.<br>items or counted. |
| `serial` | The maker’s serial number.<br>Text, up to 80 characters; `-` empties it.<br>Also read as: serial number, serial no, sn, s/n |
| `status` | In service is bookable. Empty means in service for a new item and no change for one that is here. Available, In stock, In repair, Sold and Missing are read too; the check asks about other words.<br>in service, maintenance, retired or lost. |
| `option` | Which option this item is (“PL”), when its model has options.<br>One of its model’s options, by name; `-` empties it.<br>Also read as: variant |
| `kit` | The kit it lives in. A name that isn’t a kit yet adds one (its kit model is the name without a number at the end).<br>A kit’s code or name; `-` empties it.<br>Also read as: kit code, kit name, case |
| `kit_main` | Yes makes it the main item of its kit (the lamp head of a light kit): the kit shows its picture and category. No stops it being the main one. Empty leaves it.<br>yes or no.<br>Also read as: main item, main, kit main item |
| `location` | Where it lives (a cage, a shelf, a room). A new name adds the location.<br>A location’s name, up to 80 characters; `-` empties it.<br>Also read as: place, room, storage, storage location, shelf, bin, home |
| `other_codes` | Codes it also scans as besides its label (a maker’s barcode, an old label). They replace the ones it has. A column headed rfid, epc or nfc adds tags and replaces nothing.<br>Codes separated by commas; `-` empties it.<br>Also read as: other code, also scans as, old code, old label, old barcode, upc, ean, maker barcode, manufacturer barcode, second barcode, nfc, nfc tag, rfid, rfid tag, epc |
| `notes` | Notes for staff.<br>Text, up to 2,000 characters; `-` empties it.<br>Also read as: note, comments |
| `picture_link` | A picture for the row’s model, fetched in the background after the import. A model that has a picture keeps what it has. Only from sites an administrator allowed (Settings → Pictures from links); a link to another one waits until it is.<br>A web address that starts with https://, of the picture itself. Several with a space or comma between.<br>Also read as: picture url, picture links, picture urls, image url, image urls, image link, image links, image src, photo url, photo urls, photo link, photo links, thumbnail url, picture, pictures, image, images, photo, photos |

Example:

```csv
code,model,category,quantity,kept,serial,status,option,kit,kit_main,location,other_codes,notes,picture_link
,Mirrorless camera body,Cameras,,,MC-1001,in_service,,,,Cage A,,,
,Tripod,Support,2,,,in_service,,,,Cage B,,,
,Tripod,Support,,,,in_service,,,,Cage B,,Leg lock sticks a little.,
,Field recorder,Audio,,,FR-0042,in_service,,Interview audio kit 1,yes,,,,
```

## Borrowers (`borrowers`)

The people who borrow gear.

**Matching:** By id (the export writes it), then by email. With neither, the row matches the one borrower with exactly that name and no email. Otherwise it adds a borrower.

| Column | What goes in it |
| --- | --- |
| `id` | This program’s number for them. Leave it as exported.<br>A number the export writes; empty for a new one. |
| `name` | **Needed to add.** Their name. A file with First Name and Last Name columns instead is read as one name.<br>Text, up to 120 characters.<br>Also read as: full name, student, person, borrower |
| `email` | Their email address.<br>An email address; `-` empties it.<br>Also read as: email address, e-mail |
| `phone` | A phone number.<br>Text, up to 40 characters; `-` empties it.<br>Also read as: phone number, mobile |
| `group` | Their class, team or year.<br>Text, up to 80 characters; `-` empties it.<br>Also read as: class, team, year, group name, company, organization, company name |
| `notes` | Notes for staff.<br>Text, up to 2,000 characters; `-` empties it.<br>Also read as: note |

Example:

```csv
id,name,email,phone,group,notes
,Avery Example,avery@example.org,,Intro to Video,
,Jordan Sample,jordan@example.org,555-0100,Documentary,
```

## Bookings (`bookings`)

Bookings with what they ask for: one row per line (a model or a kit model and how many). Rows with the same booking value are one booking.

**Matching:** By the booking column: the export writes each booking’s number, which matches it. Any other value (“new-1”) adds a booking, and rows sharing it are its lines.

**Never:** A sheet adds bookings. It never changes one that is here: change that on its page. A booking can’t come in as out, because gear goes out by scanning.

| Column | What goes in it |
| --- | --- |
| `booking` | **Needed to add.** Which booking the row belongs to.<br>The number from an export, or any word for a new one.<br>Also read as: booking id, booking number, reservation, order |
| `borrower` | **Needed to add.** Who it is for. They must be on the Borrowers sheet already.<br>Their email, or their name, or # and their id.<br>Also read as: borrower email, email, name, student |
| `pickup` | **Needed to add.** When it is picked up. In Excel, format the pickup and return columns as text before saving, or Excel rewrites them.<br>YYYY-MM-DD HH:MM in the program’s time zone (Excel’s 3/14/2027 9:30 AM is read when month and day can’t be swapped).<br>Also read as: pickup at, start, from, out |
| `return` | **Needed to add.** When it comes back. After the pickup.<br>YYYY-MM-DD HH:MM in the program’s time zone, like pickup.<br>Also read as: return at, due, end, to, in |
| `status` | Reserved holds the gear (checked against what is free). Returned and cancelled are history and hold nothing. Empty means reserved.<br>reserved, returned, cancelled or draft (out only on a booking already here, as exported). |
| `note` | A note on the booking (the first row of the booking that has one).<br>Text, up to 2,000 characters.<br>Also read as: notes |
| `model` | A model this line asks for. Fill model or kit model, not both.<br>A model’s name.<br>Also read as: item, equipment |
| `kit_model` | A kit model this line asks for.<br>A kit model’s name.<br>Also read as: kit, kit model name |
| `option` | For a model with options: which one the line asks for. Empty or “any” takes whichever is free.<br>One of the model’s options by name, or any.<br>Also read as: variant |
| `qty` | How many.<br>A whole number from 1 to 9999; empty means 1.<br>Also read as: quantity, count, how many |

Example:

```csv
booking,borrower,pickup,return,status,note,model,kit_model,option,qty
new-1,avery@example.org,2027-01-11 10:00,2027-01-13 16:00,reserved,Weekend shoot,Tripod,,,1
new-1,avery@example.org,2027-01-11 10:00,2027-01-13 16:00,reserved,,,Interview audio kit,,1
new-2,jordan@example.org,2026-12-05 09:00,2026-12-06 17:00,returned,Moved over from the old sheet,Mirrorless camera body,,,1
```
