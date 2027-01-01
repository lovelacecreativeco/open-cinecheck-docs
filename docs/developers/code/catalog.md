---
title: "Gear"
description: "The pages and forms behind models, items, kits and pictures."
---

A **model** is a kind of thing. An **item** is one piece of it with its own label. A **kit** is pieces that go out together, and a **kit model** is a kind of kit.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/models`](#adminmodels) | Page, 3 actions |
| [`/admin/models/[id]`](#adminmodelsid) | Page, 15 actions |
| [`/admin/models/[id]/combine`](#adminmodelsidcombine) | Page, 1 action |
| [`/admin/items`](#adminitems) | Page, 1 action |
| [`/admin/items/[id]`](#adminitemsid) | Page, 4 actions |
| [`/admin/kits`](#adminkits) | Page, 2 actions |
| [`/admin/kits/[id]`](#adminkitsid) | Page, 5 actions |
| [`/admin/kits/models`](#adminkitsmodels) | Page, 1 action |
| [`/admin/kits/models/[id]`](#adminkitsmodelsid) | Page, 9 actions |
| [`/admin/kits/models/[id]/combine`](#adminkitsmodelsidcombine) | Page, 1 action |
| [`/admin/models/web-pictures/[seal]`](#get-adminmodelsweb-picturesseal) | Endpoint |
| [`/pictures/[file]`](#get-picturesfile) | Endpoint |

## `/admin/models`

Code: [`src/routes/admin/models/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/models/%2Bpage.server.ts).

**Load.** The models that match `?q`, with how many there are, in service, in kits and out. `?tracking`, a field of your own and `?sort` narrow and order it. `?missing=group` keeps those with nothing in what gear is grouped by. Anyone signed in may open it.

It returns `bulk`, `categories`, `list`, `more`, `samples`.

`list` has the columns there are, the ones this device shows, the rows with a cell for each, and how many match.

### `?/samplePictures`

Adds the drawings that come with the program to models without a picture. Administrators only.

It takes no fields.

- Needs `catalog`.
- Answers `{ samplesAdded }`, a number, or `{ samples }` when refused.
- Refuses with 403 (this person may not).

### `?/bulk`

Changes the category, where counted stock is kept, and plugins' and custom fields, on every ticked model. A labeled model keeps no location: each of its items has its own.

| Field | Value |
| --- | --- |
| `ids` | The ticked models' ids, one field for each; at least one, at most 500 |
| `category` | A category's name, made if it is new; empty changes nothing |
| `category__clear` | `yes` empties the category |
| `location` | A location's name, up to 80 characters, made if it is new; put on the counted ones only |
| `location__clear` | `yes` leaves the counted ones with none |
| `f_<plugin>__<field>` | A custom or plugin field's new value; empty changes nothing |
| `f_<plugin>__<field>__clear` | `yes` empties that field |

- Needs `catalog`.
- Answers `{ bulk: { ok, message, errors? } }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/create`

Adds a model, and the pieces of it.

| Field | Value |
| --- | --- |
| `name` | Up to 120 characters, not used by another model; required |
| `category` | A category's name, made if it is new |
| `count` | How many there are: 0 to 200 labeled, or 0 to 100,000 counted; empty is 0 |
| `tracking` | `bulk` counts them; anything else gives each one a label |

- Needs `catalog`.
- Answers `{ errors, values }` when refused.
- Then goes to `/admin/models/<id>?created=1`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/models/[id]`

Code: [`src/routes/admin/models/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/models/%5Bid%5D/%2Bpage.server.ts).

**Load.** One model: its pieces or its count, what is booked, its pictures, options and fields. 404 when there is no such model; one that was combined into another goes on to that one. `?free` is the first day of the two weeks it says are free, `?free_option` one option. Anyone signed in may open it.

It returns `booked`, `categories`, `combined`, `created`, `fields`, `free`, `items`, `links`, `locations`, `maxPictures`, `model`, `more`, `only`, `parts`, `pictures`, `searchFrom`, `sort`, `stock`, `tally`.

### `?/delete`

Deletes a model that has no items and was never booked.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `catalog`.
- Answers `{ deleteError }` when refused.
- Then goes to `/admin/models`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/save`

Saves the model's details, with any fields plugins add.

| Field | Value |
| --- | --- |
| `name` | Up to 120 characters, not used by another model; required |
| `category` | A category's name, made if it is new, or empty |
| `description` | Up to 2,000 characters |
| `location` | Where counted stock is kept: a location's name, made if it is new, or empty. Read for a counted model only |
| `f_<plugin>__<field>` | A custom or plugin field's value (a day rate, say) |

- Needs `catalog`.
- Answers `{ which: 'save', saved: true }`, or `{ which: 'save', errors, values? }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/add`

Adds labeled pieces of the model.

| Field | Value |
| --- | --- |
| `serials` | One serial number on each line; this many pieces are added |
| `count` | How many to add when there are no serial numbers, 1 to 200 |
| `option` | Which option they are, or empty for none |
| `codes` | Blank labels that are on them already, one on each line; this many pieces are added when there are no serial numbers |

- Needs `catalog`.
- Answers `{ which: 'add', added }`, or `{ which: 'add', errors, serials?, codes? }` when refused.
- Refuses with 400 (something typed is wrong or missing, or the model is counted), 404 (it isn’t there).

### `?/optionLabel`

Names what the options are: "Mount", "Size", "Length".

| Field | Value |
| --- | --- |
| `label` | Up to 30 characters |

- Needs `catalog`.
- Answers `{ which: 'options', done }`, or `{ which: 'options', problem }` when refused.
- Refuses with 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/addOption`

Adds an option.

| Field | Value |
| --- | --- |
| `name` | Up to 60 characters; required |

- Needs `catalog`.
- Answers as for `optionLabel`.
- Refuses with 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/renameOption`

Renames an option.

| Field | Value |
| --- | --- |
| `option` | The option's id; required |
| `name` | Up to 60 characters; required |

- Needs `catalog`.
- Answers as for `optionLabel`.
- Refuses with 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/removeOption`

Removes an option nothing uses.

| Field | Value |
| --- | --- |
| `option` | The option's id; required |

- Needs `catalog`.
- Answers as for `optionLabel`.
- Refuses with 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/itemOption`

Sets the option of the ticked pieces.

| Field | Value |
| --- | --- |
| `item` | The ticked items' ids, one field for each |
| `option` | The option's id, or empty for none |

- Needs `catalog`.
- Answers `{ which: 'itemOption', done }`, or `{ which: 'itemOption', problem }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/stock`

Sets how many of a counted model are on hand and in repair.

| Field | Value |
| --- | --- |
| `option` | Which option this is the count of, or empty for none |
| `on_hand` | A whole number; required |
| `in_repair` | A whole number; required |

- Needs `catalog`.
- Answers `{ which: 'stock', done }`, or `{ which: 'stock', problem }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/convert`

Changes a model from labeled pieces to a count, or back.

| Field | Value |
| --- | --- |
| `to` | `bulk` or `serial`; required |
| `sure` | `yes`; required |

- Needs `catalog`.
- Answers `{ which: 'convert', done }`, or `{ which: 'convert', problem }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### The Pictures actions

A model’s page and a kit model’s page share these five, from [`src/lib/server/picture-actions.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/server/picture-actions.ts).

### `?/pictureAdd`

Adds a picture from a file. The page also puts a pasted or dropped picture here.

| Field | Value |
| --- | --- |
| `photo` | A PNG, JPEG or WebP picture of at most 3 MB; required |
| `alt` | What it shows, for people who can’t see it, up to 250 characters |
| `from` | The web address it came from, or empty |

- Needs `catalog`.
- Answers `{ which: 'pictures', done }`, or `{ which: 'pictures', errors, values }` when refused. `{ which: 'pictures', problem }` when the model isn't there any more (404).
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/pictureFind`

Searches the web for pictures, with the Picture search plugin. Each press is one search. Opening the page again never repeats it.

| Field | Value |
| --- | --- |
| `find` | What to look for; required |

- Needs `catalog`.
- Answers `{ which: 'pictures', found }`, or `{ which: 'pictures', problem, find }` when refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/pictureFromWeb`

Adds one of the pictures found, with a link to where it came from.

| Field | Value |
| --- | --- |
| `web` | What the search gave for this picture; required |
| `alt` | What it shows, up to 250 characters |

- Needs `catalog`.
- Answers `{ which: 'pictures', done }`, or `{ which: 'pictures', problem, page? }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/pictureMain`

Makes one picture the main one.

| Field | Value |
| --- | --- |
| `id` | The picture’s id; required |

- Needs `catalog`.
- Answers `{ which: 'pictures', done }`, or `{ which: 'pictures', problem }` when refused.
- Refuses with 404 (it isn’t there).

### `?/pictureRemove`

Removes a picture.

| Field | Value |
| --- | --- |
| `id` | The picture’s id; required |

- Needs `catalog`.
- Answers `{ which: 'pictures', done }`, or `{ which: 'pictures', problem }` when refused.
- Refuses with 404 (it isn’t there).

### `?/part`

Presses a form of a plugin's part of this page (its `recordParts`). The action is one of the plugin's own page.

| Field | Value |
| --- | --- |
| `of` | In the address: the plugin |
| `page` | In the address: which of its pages has the action; empty for the first |
| `_action` | The action's name; required |
| `_form` | Which form this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.
- Answers `{ part }`: what the plugin's action answers, with `of`.
- Then goes to where the plugin says, within the program, if it says.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 500 (it failed).

## `/admin/models/[id]/combine`

Code: [`src/routes/admin/models/[id]/combine/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/models/%5Bid%5D/combine/%2Bpage.server.ts).

**Load.** The model to keep, others with names like it (or found with `?q`), and with `?with` what would move over from the other. 404 when there is no such model. Needs `settings`.

It returns `found`, `keep`, `moves`, `other`, `problem`, `q`.

### `POST /admin/models/[id]/combine`

Moves everything from the other model to this one and deletes the other. It can’t be undone.

| Field | Value |
| --- | --- |
| `with` | The other model's id; required |
| `name` | What the one is called from now on; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ message, name }` when refused.
- Then goes to `/admin/models/<id>?combined=<moved>`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `/admin/items`

Code: [`src/routes/admin/items/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/items/%2Bpage.server.ts).

**Load.** The labeled pieces that match `?q`, `?status`, `?location`, `?category`, `?kit` (`in` or `loose`) and any field of your own with a list of answers, in the order of `?sort`, with who has each one, and how many there are in each status. `?missing=group` keeps those with nothing in what gear is grouped by. Anyone signed in may open it.

It returns `bulk`, `list`, `mayEdit`, `more`.

`list` has the columns there are, the ones this device shows, the rows with a cell for each, and how many match. `counts` in it is how many there are in each status.

### `?/bulk`

Changes status, location, model, and plugins' and custom fields, on every ticked item. An item that can't take the new status stays as it is and is named in the answer. A model that one of them can't move to changes nothing at all.

| Field | Value |
| --- | --- |
| `ids` | The ticked items' ids, one field for each; at least one, at most 500 |
| `status` | `in_service`, `maintenance`, `retired` or `lost`; empty changes nothing |
| `location` | A location's name, made if it is new; empty changes nothing |
| `location__clear` | `yes` empties the location |
| `model` | The name of the model they really are; empty changes nothing |
| `f_<plugin>__<field>` | A custom or plugin field's new value; empty changes nothing |
| `f_<plugin>__<field>__clear` | `yes` empties that field |

- Needs `catalog`.
- Answers `{ bulk: { ok, message, errors? } }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `/admin/items/[id]`

Code: [`src/routes/admin/items/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/items/%5Bid%5D/%2Bpage.server.ts).

**Load.** One piece: its model, who has it, everywhere it has been, its fields and its codes. 404 when there is no such item. Anyone signed in may open it.

It returns `aside`, `codes`, `edit`, `fields`, `history`, `holder`, `item`, `links`, `locations`, `mayEdit`, `more`, `now`, `options`, `others`, `parts`, `picture`, `replaceWhy`, `replaced`, `saved`, `times`, `waits`.

### `?/option`

Sets which of its model's options the piece is (a mount, a size).

| Field | Value |
| --- | --- |
| `option` | The option's id, or empty for none |

- Needs `catalog`.
- Answers `{ optionError }` when refused.
- Then goes to `/admin/items/<id>?saved`.
- Refuses with 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/replace`

Puts a new piece in this one's place: its model, option, location and kit, with a label code of its own. This one is retired or lost and keeps its history.

| Field | Value |
| --- | --- |
| `why` | `retired` (worn out or broken) or `lost`; required |
| `serial` | The new one's serial number, up to 80 characters |

- Needs `catalog`.
- Answers `{ replaceError, values }` or `{ serialError, values }` when refused.
- Then goes to `/admin/items/<new id>?replaced=<old code>`.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/delete`

Deletes a piece that has never gone out.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `catalog`.
- Answers `{ deleteError }` when refused.
- Then goes to `/admin/items`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/save`

Saves one part of the page. Only what that part shows is written.

| Field | Value |
| --- | --- |
| `section` | `details`, `notes` or `fields:<plugin id>`; required |
| `status` | With `details`: `in_service`, `maintenance`, `retired` or `lost` |
| `serial` | With `details`: up to 80 characters |
| `location` | With `details`: a location's name, made if it is new |
| `codes` | With `details`: the other codes it scans as, one on each line |
| `notes` | With `notes`: up to 2,000 characters |
| `f_<plugin>__<field>` | With `fields:<plugin id>`: that plugin's or the program's own fields |

- Needs `catalog`.
- Answers `{ section, errors, values }` when refused.
- Then goes to `/admin/items/<id>?saved`.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/part`

Presses a form of a plugin's part of this page (its `recordParts`). The action is one of the plugin's own page.

| Field | Value |
| --- | --- |
| `of` | In the address: the plugin |
| `page` | In the address: which of its pages has the action; empty for the first |
| `_action` | The action's name; required |
| `_form` | Which form this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.
- Answers `{ part }`: what the plugin's action answers, with `of`.
- Then goes to where the plugin says, within the program, if it says.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 500 (it failed).

## `/admin/kits`

Code: [`src/routes/admin/kits/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/kits/%2Bpage.server.ts).

**Load.** The kits that match `?q`, how many pieces each holds, and whether it is out. `?kind`, `?category`, `?location`, `?status` and `?where` (`in` or `out`) narrow it; `?sort` orders it. Anyone signed in may open it.

It returns `bulk`, `list`, `mayEdit`, `more`.

`list` has the columns there are, the ones this device shows, the rows with a cell for each, and how many match.

### `?/bulk`

Changes the status, or where they are kept, of every ticked kit. One that is out, or that a booking needs, is left as it was and named in the answer; the others change.

| Field | Value |
| --- | --- |
| `ids` | The ticked kits' ids, one field for each; at least one, at most 500 |
| `status` | `in_service`, `maintenance`, `retired` or `lost`; empty changes nothing |
| `location` | A location's name, up to 80 characters, made if it is new; put on every item in each kit |
| `location__clear` | `yes` leaves their items with none |

- Needs `catalog`.
- Answers `{ bulk: { ok, message, errors? } }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/create`

Makes an empty kit.

| Field | Value |
| --- | --- |
| `name` | Up to 80 characters, not used by another kit; required |
| `kind` | The kit model's name, made if it is new; empty takes it from the name ("Camera kit 3" is a "Camera kit") |
| `code` | The blank label that is on it already, scanned or typed; empty makes a new code |

- Needs `catalog`.
- Answers `{ errors, values }` when refused.
- Then goes to `/admin/kits/<id>?created=1`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/kits/[id]`

Code: [`src/routes/admin/kits/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/kits/%5Bid%5D/%2Bpage.server.ts).

**Load.** One kit: what is in it, its picture, its codes and whether it is out. 404 when there is no such kit. Anyone signed in may open it.

It returns `check`, `codes`, `codesText`, `created`, `items`, `kit`, `links`, `locations`, `look`, `out`, `parts`, `pictures`, `shelves`, `waits`.

### `?/add`

Puts a piece in the kit. One that is in another kit is refused, and `move` in the answer names it and that kit: the page then offers to move it. Refused while the kit or the piece is out, or when bookings ahead need every loose one.

| Field | Value |
| --- | --- |
| `code` | The piece's label, scanned or typed; required |
| `move` | `yes` takes it out of the kit it is in first |

- Needs `catalog`.
- Answers `{ which: 'add', ok }`, or `{ which: 'add', message, move? }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/breakUp`

Takes the kit apart: its pieces are loose items again and the kit is retired. Refused while it is out or set aside, and while bookings ahead need it.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `catalog`.
- Answers `{ which: 'breakUp', ok }`, or `{ which: 'breakUp', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/remove`

Takes a piece out of the kit. It is a loose item again.

| Field | Value |
| --- | --- |
| `item` | The item's id; required |

- Needs `catalog`.
- Answers `{ which: 'remove', ok }`, or `{ which: 'remove', message }` when refused.
- Refuses with 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/main`

Says which piece the kit is known by. The kit shows that piece's picture and category.

| Field | Value |
| --- | --- |
| `item` | The item's id; empty for none |

- Needs `catalog`.
- Answers `{ which: 'main', ok }`, or `{ which: 'main', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/save`

Saves what the kit is called, where it is kept, what else it scans as and its status: all of it or none. A status is refused when it would leave a booking short. The printed label stays good, since it holds the code and not the name.

| Field | Value |
| --- | --- |
| `name` | Up to 80 characters; required |
| `location` | A location's name, up to 200 characters, made if it is new; empty leaves its items with none. Its items are moved when it changed |
| `together` | `yes` moves the items that are filed elsewhere to that location too |
| `codes` | An old label or the number of a tag, one on each line, up to 1,000 characters; empty removes them |
| `status` | `in_service`, `maintenance`, `retired` or `lost`; required |

- Needs `catalog`.
- Answers `{ which: 'save', ok }`, or `{ which: 'save', field, message, typed }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/part`

Presses a form of a plugin's part of this page (its `recordParts`). The action is one of the plugin's own page.

| Field | Value |
| --- | --- |
| `of` | In the address: the plugin |
| `page` | In the address: which of its pages has the action; empty for the first |
| `_action` | The action's name; required |
| `_form` | Which form this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.
- Answers `{ part }`: what the plugin's action answers, with `of`.
- Then goes to where the plugin says, within the program, if it says.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 500 (it failed).

## `/admin/kits/models`

Code: [`src/routes/admin/kits/models/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/kits/models/%2Bpage.server.ts).

**Load.** The kinds of kit that match `?q`, and how many kits of each there are, in the order of `?sort`. Anyone signed in may open it.

It returns `bulk`, `list`, `more`.

`list` has the columns there are, the ones this device shows, the rows with a cell for each, and how many match.

### `?/bulk`

Changes plugins' and custom fields on every ticked kit model.

| Field | Value |
| --- | --- |
| `ids` | The ticked kit models' ids, one field for each; at least one, at most 500 |
| `f_<plugin>__<field>` | A custom or plugin field's new value; empty changes nothing |
| `f_<plugin>__<field>__clear` | `yes` empties that field |

- Needs `catalog`.
- Answers `{ bulk: { ok, message, errors? } }`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/kits/models/[id]`

Code: [`src/routes/admin/kits/models/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/kits/models/%5Bid%5D/%2Bpage.server.ts).

**Load.** One kind of kit: its kits, its pictures, its fields. 404 when there is no such kit model; one that was combined into another goes on to that one. Anyone signed in may open it.

It returns `checks`, `choices`, `combined`, `contents`, `counted`, `fields`, `free`, `kitLooks`, `kitModel`, `kits`, `links`, `look`, `maxPictures`, `more`, `parts`, `pictures`, `searchFrom`, `sort`, `tally`, `usual`.

### `?/contents`

Saves what a kit of this kind should hold. It moves no gear: kits are only compared with it.

| Field | Value |
| --- | --- |
| `model` | A model's id, one field for each line of the list |
| `qty` | How many, 1 to 999, in the same order; 0 or empty takes the line off |
| `add_model` | One more model to put on it |
| `add_qty` | How many of that one; 1 when left out |

- Needs `catalog`.
- Answers `{ which: 'contents', ok }`, or `{ which: 'contents', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/usual`

Makes the list from what most kits of this kind hold now.

It takes no fields.

- Needs `catalog`.
- Answers `{ which: 'contents', ok }`, or `{ which: 'contents', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/main`

Says which model stands for this kind of kit (the lamp head of a light kit).

| Field | Value |
| --- | --- |
| `model` | The model's id; empty for none |

- Needs `catalog`.
- Answers `{ which: 'main', ok }`, or `{ which: 'main', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/save`

Saves the name, with any fields plugins add.

| Field | Value |
| --- | --- |
| `name` | Up to 120 characters, not used by another kit model; required |
| `f_<plugin>__<field>` | A custom or plugin field's value |

- Needs `catalog`.
- Answers `{ saved: true }`, or `{ errors, values }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

The five Pictures actions are the same as [on a model’s page](#the-pictures-actions).

### `?/part`

Presses a form of a plugin's part of this page (its `recordParts`). The action is one of the plugin's own page.

| Field | Value |
| --- | --- |
| `of` | In the address: the plugin |
| `page` | In the address: which of its pages has the action; empty for the first |
| `_action` | The action's name; required |
| `_form` | Which form this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.
- Answers `{ part }`: what the plugin's action answers, with `of`.
- Then goes to where the plugin says, within the program, if it says.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 500 (it failed).

## `/admin/kits/models/[id]/combine`

Code: [`src/routes/admin/kits/models/[id]/combine/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/kits/models/%5Bid%5D/combine/%2Bpage.server.ts).

**Load.** The kit model to keep, others with names like it (or found with `?q`), and with `?with` what would move over from the other. 404 when there is no such kit model. Needs `settings`.

It returns `found`, `keep`, `moves`, `other`, `problem`, `q`.

### `POST /admin/kits/models/[id]/combine`

Moves everything from the other kit model to this one and deletes the other. It can’t be undone.

| Field | Value |
| --- | --- |
| `with` | The other kit model's id; required |
| `name` | What the one is called from now on; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ message, name }` when refused.
- Then goes to `/admin/kits/models/<id>?combined=<moved>`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `GET /admin/models/web-pictures/[seal]`

Code: [`src/routes/admin/models/web-pictures/[seal]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/models/web-pictures/%5Bseal%5D/%2Bserver.ts).

A picture found by the picture search, fetched by this server so that the person’s browser never asks the other site. The address holds a sealed address and works for an hour, and only for pictures this server found.

- Needs `catalog`.

| Part | Where | Value |
| --- | --- | --- |
| `seal` | path | What the search gave for this picture |

| Status | When |
| --- | --- |
| 200 | The picture |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | The seal is wrong or old, or the picture couldn’t be fetched |

The request:

```http
GET /admin/models/web-pictures/nope
```

The answer:

```json
{ "message": "That picture couldn’t be fetched." }
```

## `GET /pictures/[file]`

Code: [`src/routes/pictures/[file]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/pictures/%5Bfile%5D/%2Bserver.ts).

A picture of gear, or the home page’s photo. A picture’s address never changes, so browsers and apps can keep it for a year.

- Anyone may open it. A picture of a home page draft needs `settings`.

| Part | Where | Value |
| --- | --- | --- |
| `file` | path | The picture’s file name, as the pages and the API give it |

| Status | When |
| --- | --- |
| 200 | The picture |
| 404 | There is no such picture |

The request:

```http
GET /pictures/6-1a2b3c4d5e6f7a8b.webp
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: image/webp
cache-control: public, max-age=31536000, immutable
```

## An example

Adding a model:

The request:

```http
POST /admin/models?/create
origin: https://gear.example.org
accept: application/json
x-sveltekit-action: true
content-type: application/x-www-form-urlencoded

name=Slate&category=Accessories&count=2
```

The answer:

```json
{ "type": "redirect", "status": 303, "location": "/admin/models/26?created=1" }
```

The same with neither a name nor a category, and with 999 pieces:

```json
{
  "type": "failure",
  "status": 400,
  "data": "[{\"errors\":1,\"values\":4},{\"name\":2,\"count\":3},\"Enter a name, like “Camcorder”.\",\"Enter a number from 0 to 200.\",{\"name\":5,\"category\":5,\"count\":6,\"tracking\":7},\"\",\"999\",\"serial\"]"
}
```
