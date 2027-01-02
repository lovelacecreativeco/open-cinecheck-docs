---
title: "Bookings, check-out and check-in"
description: "The pages and forms behind bookings, scanning and who has what."
---

The counter: what is due today, making a booking, handing gear over and taking it back. Phone apps and other programs do the same through the [REST API](/docs/developers/api).

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin`](#admin) | Page, 2 actions |
| [`/admin/widget`](#get-adminwidget) | Endpoint |
| [`/admin/bookings`](#adminbookings) | Page |
| [`/admin/bookings.csv`](#get-adminbookingscsv) | Endpoint |
| [`/admin/columns`](#admincolumns) | Page, 1 action |
| [`/admin/bookings/new`](#adminbookingsnew) | Page, 1 action |
| [`/admin/bookings/new/price`](#get-adminbookingsnewprice) | Endpoint |
| [`/admin/bookings/[id]`](#adminbookingsid) | Page, 19 actions |
| [`/admin/bookings/[id]/list.pdf`](#get-adminbookingsidlistpdf) | Endpoint |
| [`/admin/scan`](#adminscan) | Page, 2 actions |
| [`/admin/scan/commands`](#adminscancommands) | Page |
| [`/admin/scan/commands/card.pdf`](#get-adminscancommandscardpdf) | Endpoint |
| [`/admin/checkin`](#admincheckin) | Page, 1 action |
| [`/admin/checkin/problem`](#admincheckinproblem) | Page, 1 action |
| [`/admin/who`](#adminwho) | Page |
| [`/admin/who.csv`](#get-adminwhocsv) | Endpoint |
| [`/admin/paper`](#adminpaper) | Page |
| [`/admin/paper/day.pdf`](#get-adminpaperdaypdf) | Endpoint |
| [`/admin/paper/pull.pdf`](#get-adminpaperpullpdf) | Endpoint |

## `/admin`

Code: [`src/routes/admin/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/%2Bpage.server.ts).

**Load.** [Home](/docs/counter/home): this person's widgets with what each shows now, and their shortcuts. Counts for the first steps of a new program. Anyone signed in may open it. `?edit=1` arranges it, `?edit=add` (with `group` or `q`) lists what can be added, and `?edit=shortcuts` the pages that can be a shortcut; only then does `home` hold `offered` and `pages`. `?charts=all` loads the slow widgets with the page.

It returns `counts`, `home`, `homeNew`, `money`, `sample`, `sampleFailed`, `school`, `schoolSteps`, `shop`, `trouble`, `welcome`.

### `?/arrange`

One step of arranging this person's own Home. The [API](/docs/developers/rest/#your-own-home) does the same with `PATCH /home`.

| Field | Value |
| --- | --- |
| `do` | The step: `add`, `remove`, `earlier`, `later`, `place`, `size`, `choose`, `words`; `shortcut_add`, `shortcut_remove`, `shortcut_earlier`, `shortcut_later`, `shortcut_place`, `shortcut_reset`; `reset`; `first` and `first_reset`, which set the Home everybody starts from and need `settings` |
| `id` | Which widget on this Home, for every widget step but `add` |
| `key` | Which widget to add, like `core.pickups` |
| `size` | `sixth`, `quarter`, `third`, `half` or `full`: one the widget comes in |
| `choice` | One of the widget's choices |
| `text` | A note's or a heading's words |
| `before` | With `place`: the widget's id, or the shortcut's page, to go before. Empty: last |
| `href` | The page, for the shortcut steps |
| `back` | Where to go on: `1`, `add` or `shortcuts`; empty for Home as it is read |
| `group` | The kind of widget that was being looked at, to go back to |

- Refuses with 400 when a rule of [Home](/docs/counter/home) says no: `message` says which.
- Answers `{ message }` when it is refused.
- Then goes to `/admin`, at the widget that changed.

### `?/keepHome`

Keeps the program's home page as it is, so Home stops asking about it.

It takes no fields.

- Needs `settings`.
- Then goes to `/admin`.

## `GET /admin/widget`

Code: [`src/routes/admin/widget/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/widget/%2Bserver.ts).

What one widget shows, as JSON: a slow one after Home has opened, and the preview in “Add a widget”. Anyone signed in may ask; 404 for a widget their role may not have.

- In the address: `key`, and the `choice` and `size` to show it in.
- Answers `{ title, body, failed }`. `body` is null when it couldn't be read. Never kept by the browser.

## `/admin/bookings`

Code: [`src/routes/admin/bookings/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/bookings/%2Bpage.server.ts).

**Load.** The bookings in one view (`?show=live`, `reserved`, `out`, `overdue`, `short`, `returned`, `cancelled` or `all`), the first 25 or `?more`, and how many each view has. `?q` keeps only those where every word is in the person's name, email or group, the gear, or the code of a label on it; `#12` is the booking with that number. `group`, `category`, the days `pickup_from`, `pickup_to`, `return_from` and `return_to`, and a plugin's own columns (`rosters.class`) narrow the list. `sort` is a column's name, `-pickup` for the other way round. Anyone signed in may open it.

It returns `file`, `list`, `more`.

`list` has the columns there are, the ones this device shows, the rows with a cell for each, how many match and how many each view has.

## `GET /admin/bookings.csv`

Code: [`src/routes/admin/bookings.csv/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/bookings.csv/%2Bserver.ts).

The Bookings list as it is on screen, as a CSV file: the same address without its page, and the columns this device shows. Every row, not only the first.

- Needs `reports`.

| Part | Where | Value |
| --- | --- | --- |
| `show`, `q`, `sort` and the filters | query | As for `/admin/bookings` |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 400 | More than 5,000 rows: narrow the list first. A file with rows missing would look like the whole of it |
| 403 | The role doesn’t allow it |

The request:

```http
GET /admin/bookings.csv?show=overdue
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: text/csv
content-disposition: attachment; filename="bookings.csv"
```

## `/admin/columns`

Code: [`src/routes/admin/columns/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/columns/%2Bpage.server.ts).

**Load.** Nothing to see: it goes on to `/admin`. Anyone signed in may open it.

### `POST /admin/columns`

Keeps which columns a list shows on this device.

| Field | Value |
| --- | --- |
| `list` | `bookings` or `out` |
| `usual` | A column that shows unless it is turned off, one field for each |
| `other` | A column that waits until it is turned on, one field for each |
| `col` | A ticked column, one field for each |
| `reset` | Puts the usual columns back |
| `back` | Where to go on |

- Then goes to `back`, or `/admin`.

## `/admin/bookings/new`

Code: [`src/routes/admin/bookings/new/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/bookings/new/%2Bpage.server.ts).

**Load.** The people, and the gear with how many are free for the chosen times, from `?pickup`, `?return`, `?borrower`, `?who` and the numbers in the address. Prices when a plugin has them. With `?ask=m_12`, what would work instead of gear that isn't free then. Needs `bookings`.

It returns `borrower`, `borrowers`, `dateProblem`, `datesOk`, `foundCount`, `gear`, `instead`, `noEnd`, `pickup`, `price`, `qty`, `ret`, `total`, `who`.

### `POST /admin/bookings/new`

Makes a booking. Refusals by rules are listed one by one, and someone with `allow_once` can allow them.

| Field | Value |
| --- | --- |
| `borrower` | The person's id; required |
| `pickup` | `YYYY-MM-DDTHH:MM` in the program's time zone; required |
| `return` | The same; required, after the pickup, unless `no_end` is `yes` |
| `no_end` | `yes` for a loan with no end date |
| `m_<id>` | How many of a model, 0 to 500 |
| `o_<id>` | How many of a model's option, 0 to 500 |
| `k_<id>` | How many of a kit model, 0 to 500 |
| `s_<id>` | How many of a package, 0 to 500 |
| `start` | `scan` books nothing yet: each label scanned on the next page adds itself |
| `allow` | `yes` to allow once what a rule refuses |
| `allow_reason` | Why; required with `allow` |
| `seen` | The refusals the person was shown, one field for each |

- Needs `bookings`.
- Answers `{ values, errors, refused?, mayAllow?, instead? }` when refused, `errors` by field name. `instead` says, for each
  thing that isn't free, when it is and what is like it, with the links plugins offer.
- Then goes to `/admin/bookings/<id>?created=1`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `GET /admin/bookings/new/price`

Code: [`src/routes/admin/bookings/new/price/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/bookings/new/price/%2Bserver.ts).

What the chosen gear would cost, asked for as a booking is filled in. The prices come from whichever plugin prices bookings (Pricing). With none, `rates` is empty.

- Needs `bookings`.

| Part | Where | Value |
| --- | --- | --- |
| `pickup` | query | `YYYY-MM-DDTHH:MM` in the program’s time zone |
| `return` | query | The same, after the pickup |
| `borrower` | query | The person’s id, for prices of their own |
| `m_<id>` | query | How many of a model; `o_<id>` an option, `k_<id>` a kit model, `s_<id>` a package |

| Status | When |
| --- | --- |
| 200 | The prices, or `null` when the times are missing or the wrong way round |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |

The request:

```http
GET /admin/bookings/new/price?pickup=2027-03-08T09:00&return=2027-03-10T17:00&m_6=1&m_8=2
```

The answer:

```json
{
  "rates": { "m_6": "$45.00 a day", "m_8": "$25.00 a day", "s_1": "$140.00 a day" },
  "total": "$312.08",
  "text": "for 3 days, with tax ($27.08)",
  "note": ""
}
```

## `/admin/bookings/[id]`

Code: [`src/routes/admin/bookings/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/bookings/%5Bid%5D/%2Bpage.server.ts).

**Load.** The booking, its lines, what is out and back, and what may be done to it now. Plugins add notices and links. The emails about it are there for someone with `borrowers`. 404 when there is no such booking. Anyone signed in may open it.

It returns `addable`, `allowed`, `aside`, `assigned`, `booking`, `build`, `canReopen`, `cantPrint`, `created`, `earlier`, `emails`, `getsReady`, `handable`, `handedMore`, `held`, `kitReasons`, `kitsOut`, `laterDay`, `lines`, `linesMore`, `moves`, `notices`, `overdue`, `parts`, `past`, `pickupInput`, `pluginLinks`, `pressed`, `returnInput`, `seesActivity`, `short`, `signed`, `waiting`.

### `?/scan`

Checks out one label, or one piece picked from a line's list. Every rule and plugin is asked, as on any scan. A label a plugin makes wait (for a signature) is kept on the booking. An ID card is answered with whether it is the borrower's, and a code of the command card goes where it says.

| Field | Value |
| --- | --- |
| `code` | The label's code, scanned or typed; required |
| `hand` | The line a piece was picked from, so the answer shows beside it; a line id |

- Needs `checkout`.
- Answers `{ scan: { ok, message, verdict, held?, action?, add?, who?, due?, at?, hand, calm?, list?, notes? } }`, also when it is refused (status 200). A booking that isn’t there is a refused scan, not a 404.

### `?/scanAdd`

Adds the scanned label's model to the booking, or one more of it, and checks it out at once. The offer under a refused scan. With `?from=<booking>` it first checks the gear in from that booking, where it is still out.

| Field | Value |
| --- | --- |
| `add` | The label's code, from the offer's button |
| `code` | The same, when `add` is empty |

- Needs `checkout`, and `checkin` with `from`.
- Answers `{ scan }`, as for `scan`: `notes` is what plugins say with it.

### `?/checkin`

Checks in one label that is out on this booking. With `?came=…&why=…` in the address, at that earlier time (needs `backdate`).

| Field | Value |
| --- | --- |
| `code` | The label's code; required |

- Needs `checkin`.
- Answers `{ scanIn: { ok, message, verdict, held?, action?, who?, again?, problem?, count?, calm?, list?, notes? } }`, also when it is refused (status 200). `count` is there for counted stock's label: the `line`, its `option` and how many are `out`, to ask how many came back. Nothing is counted yet.

### `?/line`

Adds gear to the booking, or changes how many of a line. Refused when it isn't free or a rule says no.

| Field | Value |
| --- | --- |
| `what` | The gear: `m_<model id>`, `o_<option id>` or `k_<kit model id>`; required |
| `qty` | A whole number; required |
| `mode` | `set` makes the line this many; anything else adds this many |
| `allow` | `yes` to allow once what a rule refuses, for someone with `allow_once` |
| `allow_reason` | Why; required with `allow` |
| `seen` | The refusals the person was shown, one field for each; only these are allowed |

- Needs `bookings`.
- Answers `{ line: { ok, message, at?, refused?, mayAllow? } }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/note`

Changes the booking's note, which staff read at the top of its page and on the pull list. Empty takes it off.

| Field | Value |
| --- | --- |
| `note` | Up to 500 characters |

- Needs `bookings`.
- Answers `{ note: { ok, message, typed? } }`; `typed` is what was sent, when it was refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/countOut`

Counts pieces of counted gear out on a line.

| Field | Value |
| --- | --- |
| `line` | The line's id; required |
| `qty` | How many; required |
| `option` | The option's id, or empty for none |

- Needs `checkout`.
- Answers `{ count: { ok, line, held, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/ready`

Gets one label ready before the pickup: it is set aside for this booking and doesn't go out. Every check of a checkout is made for
the pickup time; plugins are asked at the pickup. With `?add=1` in the address its model goes on the booking first, and with
`?from=12` it comes off the list of booking 12, where it was set aside.

| Field | Value |
| --- | --- |
| `code` | The label's code, scanned or typed; required |
| `add` | The same code, sent by the button under a refusal; it wins over `code` |
| `hand` | The line a piece was picked from, so the answer shows beside it; a line id |

- Needs `checkout`, and `bookings` with `?add=1`.
- Answers `{ ready: { ok, message, verdict, held?, action?, add?, who?, due?, at?, hand, calm?, list?, notes? } }`, also when it is refused (status 200). A booking that isn’t there is a refused scan, not a 404.

### `?/countReady`

Sets a number of counted pieces aside on a line. Said again, the new number stands.

| Field | Value |
| --- | --- |
| `line` | The line's id; required |
| `qty` | How many; required |
| `option` | The option's id, or empty for none |

- Needs `checkout`.
- Answers `{ count: { ok, line, held, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/countBack`

Counts pieces of counted gear back in, with any that are missing or damaged.

| Field | Value |
| --- | --- |
| `line` | The line's id; required |
| `option` | The option's id, or empty for none |
| `back` | How many came back whole; empty is 0 |
| `missing` | How many are lost; empty is 0 |
| `damaged` | How many came back broken; empty is 0 |
| `note` | Up to 300 characters |

- Needs `checkin`.
- Answers `{ count: { ok, line, held, message } }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/handover`

Hands over everything that was set aside or waiting, each checked again as if it were scanned now. With `?now=1` in the
address, a pickup that is still ahead is moved to now first. Before the pickup day nothing is tried, and it says why.

It takes no fields.

- Needs `checkout`, and `bookings` with `?now=1`.
- Answers `{ handover: { ok, tone, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/dropHeld`

Takes one label off the waiting list. The gear stays on the booking.

| Field | Value |
| --- | --- |
| `held` | The waiting label's id; required |

- Needs `checkout`.
- Answers `{ handover: { ok, tone, message } }`.

### `?/due`

Changes the return time, to keep the gear longer or bring it back sooner.

| Field | Value |
| --- | --- |
| `return` | The new time, `YYYY-MM-DDTHH:MM` in the program's time zone; required unless `no_end` is `yes` |
| `no_end` | `yes` takes the end date away |
| `allow` | `yes` to allow once what a rule refuses, for someone with `allow_once` |
| `allow_reason` | Why; required with `allow` |
| `seen` | The refusals the person was shown, one field for each |

- Needs `bookings`.
- Answers `{ due: { ok, message, refused?, mayAllow?, asked? } }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/pickupAt`

Moves the pickup, while nothing on the booking has gone out.

| Field | Value |
| --- | --- |
| `pickup` | The new time, `YYYY-MM-DDTHH:MM` in the program's time zone; required |

- Needs `bookings`.
- Answers `{ moved: { ok, message, asked } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/pickupNow`

Moves a later pickup to now, if the gear is free from now.

It takes no fields.

- Needs `bookings`.
- Answers `{ pickup: { ok, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/cancel`

Cancels a booking nothing has gone out on.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `bookings`.
- Answers `{ cancel: { ok, message } }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

### `?/reopen`

Puts a cancelled booking back while its return time is ahead: cancelled by mistake, or let go because nobody came and they came after all. Every rule and plugin is asked again and the gear must still be free. A pickup time that has passed becomes now.

- Needs `bookings`.
- Answers `{ reopened: { ok, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/closeRest`

Closes a booking when what went out is back and no more of it will go out.

It takes no fields.

- Needs `bookings`.
- Answers `{ cancel: { ok, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/dropped`

Says that the gear was left here and isn't scanned yet: it isn't late from now on, and each piece is recorded as back now
when it is scanned.

| Field | Value |
| --- | --- |
| `on` | `no` when something wasn't there after all: what is still out is late again |

- Needs `checkin`.
- Answers `{ dropped: { ok, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/kitBack`

Checks in a whole kit without scanning each piece.

| Field | Value |
| --- | --- |
| `kit` | The kit's id; required |
| `reason` | One of the reasons in `KIT_REASONS`; required |

- Needs `checkin`.
- Answers `{ kitBack: { ok, message } }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/byhand`

Marks pieces back when their labels can't be scanned: one, or several at once.

| Field | Value |
| --- | --- |
| `assignment` | The id of the piece's time out, one field for each; required |
| `reason` | Why it wasn't scanned; required, up to 300 characters |

- Needs `checkin`.
- Answers `{ byhand: { ok, message, tone?, what?, rest?, borrower?, itemId?, again?, held?, action?, addable?, elsewhere?, count? }, assignment?, assignments?, reason? }`, the last three when refused.
- Refuses with 400 (something typed is wrong or missing).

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

### `?/numbers`

Changes how many of each line are booked, several lines at once. It stops at the first line that is refused; the ones before it stay changed.

| Field | Value |
| --- | --- |
| `qty_<line>` | How many of a line, which is `m_<id>` for a model, `o_<id>` an option, `k_<id>` a kit model. A line left out stays as it is |
| `allow` | `yes` to allow once what a rule refuses |
| `allow_reason` | Why; required with `allow` |
| `seen` | The refusals the person was shown, one field for each |

- Needs `bookings`.
- Answers `{ line: { ok, message, at, what?, qty?, refused?, mayAllow?, allow?, reason? } }`, `at` being the line it is about; the rest when refused.
- Refuses with 409 (it can’t be done as things stand).

## `GET /admin/bookings/[id]/list.pdf`

Code: [`src/routes/admin/bookings/[id]/list.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/bookings/%5Bid%5D/list.pdf/%2Bserver.ts).

A list to work from, as a PDF: what to pull, what went out, what is still out, or all that is booked. Gear is grouped as Settings → Documents says.

- Anyone signed in may ask.

| Part | Where | Value |
| --- | --- | --- |
| `id` | address | The booking's id |
| `kind` | query | `pull`, `out`, `due` or `booked`; required |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 404 | No such booking, or no such list |

The request:

```http
GET /admin/bookings/12/list.pdf?kind=pull
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
```

## `/admin/scan`

Code: [`src/routes/admin/scan/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/scan/%2Bpage.server.ts).

**Load.** The last scans this person made, and the times scans may be recorded at. `?look=1` is **Just look it up**. Needs `checkin`.

It returns `earlier`, `look`, `recent`, `undone`.

### `?/scan`

The one box for any label. Gear that is out comes back. A label for gear that is in goes to where it can be checked out. With `?look` nothing is checked in: it opens the page of what the label is on, or of the booking whose number was typed. Somebody's ID card says whose it is, or opens their page with `?look`, for staff with `borrowers`. A code of the command card goes where it says, or undoes the person's last check-in.

| Field | Value |
| --- | --- |
| `code` | The label's code; required |

- Needs `checkin`.
- Answers `{ result: { ok, verdict, message, calm?, who?, again?, problem?, action?, more?, list?, notes? }, bookingId? }`, also when it is refused (status 200).
- Then goes to the page where the gear can be checked out, when it isn’t out, to what was looked up, or to where a command leads.

### `?/notback`

Undoes a check-in: the piece was not back after all.

| Field | Value |
| --- | --- |
| `assignment` | The id of the piece's time out; required |

- Needs `checkin`.
- Answers `{ notback: { id, message } }` when refused.
- Then goes to `/admin/scan?undone=<assignment>`.
- Refuses with 409 (it can’t be done as things stand).

## `/admin/scan/commands`

Code: [`src/routes/admin/scan/commands/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/scan/commands/%2Bpage.server.ts).

**Load.** The command card: codes that do something when they are scanned, to print. Needs `checkin`.

It returns `commands`.

## `GET /admin/scan/commands/card.pdf`

Code: [`src/routes/admin/scan/commands/card.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/scan/commands/card.pdf/%2Bserver.ts).

The command card as a PDF, each code large enough to scan from paper.

- Needs `checkin`.

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | No permission to check in |
| 500 | The PDF couldn't be made |

The request:

```http
GET /admin/scan/commands/card.pdf
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
```

## `/admin/checkin`

Code: [`src/routes/admin/checkin/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/checkin/%2Bpage.server.ts).

**Load.** Whether scans are being recorded at an earlier time, from `?came` and `?why`. Needs `checkin`.

It returns `earlier`.

### `POST /admin/checkin`

Checks in one label, whichever booking it is out on. **Scan** (`/admin/scan`) does the same and also opens what isn't out; the menu goes there.

| Field | Value |
| --- | --- |
| `code` | The label's code; required |

- With `?came` and `?why` in the address, the return is recorded at that time, up to 48 hours back. That needs `backdate` too.
- Needs `checkin`.
- Answers `{ result: { ok, message, verdict, action?, who?, again?, problem?, calm?, list? }, bookingId? }`, also when it is refused (status 200).

## `/admin/checkin/problem`

Code: [`src/routes/admin/checkin/problem/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/checkin/problem/%2Bpage.server.ts).

**Load.** One piece and its booking, from `?item` and `?booking`, or from the pieces ticked on a booking (`?assignment`). With several, `which` lists them to choose from. A plugin that follows up damage (Incidents) gets the person sent to its form. Needs `checkin`.

It returns `bookingId`, `link`, `unit`, `what`, `which`.

### `POST /admin/checkin/problem`

Marks a piece damaged or missing, so it is out of service, and names the bookings that leaves short.

| Field | Value |
| --- | --- |
| `what` | `damaged` or `missing`; required |
| `note` | Up to 250 characters |
| `booking` | The booking's id, or empty |

- Needs `checkin`.
- Answers `{ ok, message, note, what, short? }`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `/admin/who`

Code: [`src/routes/admin/who/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/who/%2Bpage.server.ts).

**Load.** Everything that is out, one row for each thing: who has it, when it is due and how many days late it is. `?show` is `all`, `overdue`, `today`, `dropped` or `open`; `q`, `group`, `category` and a plugin's own columns narrow it; `by` (`person`, `group`, `booking`, `model`, `category`) puts it in groups; `sort` is a column's name. Needs `reports`.

It returns `list`, `more`.

## `GET /admin/who.csv`

Code: [`src/routes/admin/who.csv/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/who.csv/%2Bserver.ts).

Who has what as it is on screen, as a CSV file: the same address without its page, and the columns this device shows. Every row, not only the first.

- Needs `reports`.

| Part | Where | Value |
| --- | --- | --- |
| `show`, `q`, `sort` and the filters | query | As for `/admin/who`, and `by` |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 400 | More than 5,000 rows: narrow the list first. A file with rows missing would look like the whole of it |
| 403 | The role doesn’t allow it |

The request:

```http
GET /admin/who.csv?show=overdue
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: text/csv
content-disposition: attachment; filename="who-has-what.csv"
```

## `/admin/paper`

Code: [`src/routes/admin/paper/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/paper/%2Bpage.server.ts).

**Load.** The pickups and returns of one day to print, today or `?day=YYYY-MM-DD`. Phone numbers are there for someone with `borrowers`. Anyone signed in may open it.

It returns `day`, `dayInput`, `keep`, `phones`, `tomorrow`.

## `GET /admin/paper/day.pdf`

Code: [`src/routes/admin/paper/day.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/paper/day.pdf/%2Bserver.ts).

A day on paper in one PDF: the list of who is late, due back and picking up, then two forms to fill in by hand. Phone numbers are on it for someone with `borrowers`.

- Anyone signed in may ask.

| Part | Where | Value |
| --- | --- | --- |
| `day` | query | Like `2027-01-15`; today when it is left out |
| `only` | query | `list`, `out` or `back` for one of the three; all when it is left out |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 500 | The PDF couldn't be made |

The request:

```http
GET /admin/paper/day.pdf?day=2027-01-15&only=list
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
```

## `GET /admin/paper/pull.pdf`

Code: [`src/routes/admin/paper/pull.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/paper/pull.pdf/%2Bserver.ts).

The pull lists of everybody who still has gear to pick up on a day, in one PDF, in the order they come. The first 60.

- Anyone signed in may ask.

| Part | Where | Value |
| --- | --- | --- |
| `day` | query | Like `2027-01-15`; today when it is left out |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 404 | Nothing is left to get ready that day |
| 500 | The PDF couldn't be made |

The request:

```http
GET /admin/paper/pull.pdf?day=2027-01-15
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
```

## An example

The request:

```http
POST /admin/checkin
origin: https://gear.example.org
accept: application/json
x-sveltekit-action: true
content-type: application/x-www-form-urlencoded

code=NOPE
```

The answer:

```json
{
  "type": "success",
  "status": 200,
  "data": "[{\"result\":1},{\"ok\":2,\"message\":3,\"verdict\":4,\"action\":-1},false,\"No item or kit has the code NOPE.\",\"Not checked in\"]"
}
```

A refused scan is an answer and not a failure, so its status is 200 and `result.ok` is `false`. `data` is packed: SvelteKit’s `deserialize` from `$app/forms` opens it.
