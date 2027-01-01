---
title: "Labels"
description: "The pages and forms behind printing and designing labels."
---

Printing the QR labels that make scanning work, and designing them.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/labels`](#adminlabels) | Page, 5 actions |
| [`/admin/labels.pdf`](#get-adminlabelspdf) | Endpoint |
| [`/admin/labels/sample.svg`](#get-adminlabelssamplesvg) | Endpoint |
| [`/admin/labels/design`](#adminlabelsdesign) | Page, 5 actions |
| [`/admin/labels/design/print`](#get-post-adminlabelsdesignprint) | Endpoint |
| [`/admin/labels/design/test.pdf`](#get-adminlabelsdesigntestpdf) | Endpoint |

## `/admin/labels`

Code: [`src/routes/admin/labels/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/labels/%2Bpage.server.ts).

**Load.** What is to be printed (`?ids`, `?kits`, `?item`, `?kit`, `?model`, `?what=kits`, `?what=waiting` for the print list, `?blank` for a sheet of blank labels by when it was made, or everything), the label sheets and rolls to choose from, and in `cards` each design with pictures of the first labels and what any of them would lose. `?format` is the sheet or roll; left out, the one last printed on. `?add`, a code or a kit's name, puts one more with those in `?ids` and `?kits` and answers with a redirect; when there is no such thing, `missed` says so. `?of=kits` reads `?ids` as kits. Needs `labels`.

It returns `blanks`, `cards`, `count`, `first`, `formats`, `kits`, `lately`, `list`, `look`, `made`, `manage`, `mayChange`, `missed`, `models`, `named`, `query`, `scope`, `stock`, `waiting`.

### `?/add`

Puts the labels the page shows on the print list, to print later with the others.

| Field | Value |
| --- | --- |
| `ids`, `kits`, `item`, `kit`, `model`, `what` | Which labels, as in the page's address. `what` is `kits` |

- Needs `labels`.
- Answers `{ ok, message }`.
- Refuses with 400 when it isn't said which.

### `?/drop`

Takes one label off the print list, or all of them, without printing.

| Field | Value |
| --- | --- |
| `item` | The item's id |
| `kit` | Or the kit's id |
| `all` | Or `yes`: every label on the list |

- Needs `labels`.
- Answers `{ ok, message }`.
- Refuses with 400 when nothing is named.

### `?/back`

Puts back what was printed at one time, when the printer jammed or the sheet was wrong.

| Field | Value |
| --- | --- |
| `at` | When it was printed, as the page gives it |

- Needs `labels`.
- Answers `{ ok, message }`.
- Refuses with 409 when there is nothing to put back.

### `?/blank`

Makes a sheet of blank labels, to stick on gear before it is in the list. It goes on to the sheet, ready to print.

| Field | Value |
| --- | --- |
| `many` | How many, 1 to 300 |

- Needs `labels`.
- Answers `{ message }` when refused, else goes to `/admin/labels?blank=…&made=1`.
- Refuses with 400 for another number.

### `?/dropBlank`

Throws away what is left of a sheet of blank labels: the ones that are on nothing.

| Field | Value |
| --- | --- |
| `at` | When the sheet was made, as the page gives it |

- Needs `labels`.
- Answers `{ ok, message }`.
- Refuses with 409 when none are left.

## `GET /admin/labels.pdf`

Code: [`src/routes/admin/labels.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/labels.pdf/%2Bserver.ts).

The labels to print, as a PDF. The audit log keeps how many were printed, and those on the print list come off it.

- Needs `labels`.

| Part | Where | Value |
| --- | --- | --- |
| `format` | query | The label stock’s id, like `sheet30`; required |
| `ids` | query | Items’ ids, one for each, at most 500 |
| `kits` | query | Kits’ ids, the same way: only the kits’ own labels. Goes with `ids` |
| `item` | query | One item’s id |
| `kit` | query | One kit’s id: its label and those of what is in it |
| `model` | query | One model’s id: all its items |
| `what` | query | `kits` prints every kit, `waiting` the print list. With none of these, every label is printed |
| `design` | query | How they look: a saved design's number, a ready-made look like `look:classic`, or left out for what prints by itself. `.fit` after it prints smaller letters where something would be cut |
| `skip` | query | How many labels of the first sheet, or the first row of a roll, are used already. 400 for more than it holds |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 400 | That label stock isn’t offered any more |
| 403 | The role doesn’t allow it |

The request:

```http
GET /admin/labels.pdf?format=sheet30&model=6&skip=3
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
content-disposition: inline; filename="labels-sheet30.pdf"
cache-control: no-store
```

## `GET /admin/labels/sample.svg`

Code: [`src/routes/admin/labels/sample.svg/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/labels/sample.svg/%2Bserver.ts).

One of the chosen labels as a picture in the built-in layout, for the Labels page. It is an empty picture when nothing is chosen.

- Needs `labels`.

| Part | Where | Value |
| --- | --- | --- |
| `ids, kits, item, kit, model, what` | query | As for `/admin/labels.pdf` |
| `format` | query | The label stock's id; `sheet30` when it is left out |
| `code` | query | Which of the labels, by its code; the first when it is left out |
| `fit` | query | Smaller letters where something would be cut |

| Status | When |
| --- | --- |
| 200 | The picture |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |

The request:

```http
GET /admin/labels/sample.svg?item=1
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: image/svg+xml
content-security-policy: default-src 'none'; style-src 'unsafe-inline'
```

## `/admin/labels/design`

Code: [`src/routes/admin/labels/design/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/labels/design/%2Bpage.server.ts).

**Load.** The label format in `?format`, its designs, the one that is open (`?design`: a number, or a look like `look:classic`; the one that prints by itself when it is left out), and labels to try it with. Needs `labels`.

It returns `canSave`, `chosen`, `designs`, `done`, `fields`, `formats`, `hasLogo`, `instead`, `key`, `look`, `looks`, `more`, `open`, `program`, `samples`, `stock`, `template`, `warnings`, `widths`.

### `?/save`

Saves the design that is open, or a new one. Refused without a QR code or stripes, since nobody could scan it.

| Field | Value |
| --- | --- |
| `name` | Its name, at most 60 letters; required |
| `kind` | What it is for: `any`, `item`, `kit`, `counted` or `blank` |
| `is_default` | Ticked: it prints by itself for that kind, in place of the one before it |
| `as` | `new` saves it as a new design |
| `template` | What is drawn, as JSON, up to 120,000 characters: `elements`, each with its `type` and its place in inches |
| `look`, `words`, `size` and a box for each thing it shows | The ready-made look, what it shows, where its words go and how big its code is. When they differ from the drawing, the label is laid out from them |

- Needs `settings`.
- Answers `{ error, field?, template?, name?, kind?, isDefault? }` when refused, else goes to the design.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

### `?/show`

Lays the label out from the boxes without saving it, for a browser without scripts.

The fields are those of `?/save`.

- Needs `labels`.
- Answers `{ template, name, kind, isDefault }`, or `{ error }` when refused.
- Refuses with 400 (it can’t be read), 404 (it isn’t there).

### `?/copy`

Makes a copy of the design that is open. It prints nothing by itself.

It takes no fields.

- Needs `settings`.
- Answers `{ error }` when refused, else goes to the copy.
- Refuses with 400 (there are too many), 404 (it isn’t there).

### `?/remove`

Deletes the design that is open. Labels that are already on gear keep scanning.

It takes no fields.

- Needs `settings`.
- Answers nothing: it goes to the designs that are left.
- Refuses with 404 (it isn’t there).

### `?/once`

Prints the labels chosen in the page's address with what is on the screen, without saving it.

The fields are those of `?/save`.

- Needs `labels`.
- Answers `{ template, name, kind, isDefault, lost }` when a label would lose something, with `lost` as `{ n, of, bad, lines, helps }`; `{ error }` when refused; else goes to the PDF.
- Refuses with 400 (it can’t be printed), 404 (it isn’t there).

## `GET, POST /admin/labels/design/print`

Code: [`src/routes/admin/labels/design/print/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/labels/design/print/%2Bserver.ts).

What is on the designer's screen as a PDF, saved or not. Only the chosen labels count as printed: they come off the print list, and the audit log says how many.

- Needs `labels`.
- `GET` on the same address, as when its tab is loaded again, redirects (303) to the designer.

| Part | Where | Value |
| --- | --- | --- |
| `format` | query | The label stock’s id; `sheet30` when it is left out |
| `ids, kits, item, kit, model, what, blank` | query | Which labels, as for `/admin/labels.pdf` |
| `template` and the look's boxes | form | As for `?/save` |
| `try` | form | Print one of the sample labels instead, by its place in the list, from 0 |
| `fit` | form | `1`: smaller letters where something would be cut |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 400 | It can’t be printed: no code to scan, or it can’t be read |
| 403 | The role doesn’t allow it |
| 404 | That format isn’t offered |

The request:

```http
POST /admin/labels/design/print?format=sheet30&item=1
content-type: application/x-www-form-urlencoded

template=%7B%22elements%22%3A%5B%5D%7D&look=classic
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
content-disposition: inline; filename="labels.pdf"
cache-control: no-store
```

## `GET /admin/labels/design/test.pdf`

Code: [`src/routes/admin/labels/design/test.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/labels/design/test.pdf/%2Bserver.ts).

One sheet, or two rows of a roll, of made-up labels as they print now, with outlines, to hold against the real stock.

- Needs `labels`.

| Part | Where | Value |
| --- | --- | --- |
| `format` | query | The label stock’s id; `sheet30` when it is left out |
| `design` | query | A saved design's number or a look like `look:classic`; left out, what prints by itself |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | That format or design isn’t offered |

The request:

```http
GET /admin/labels/design/test.pdf?format=sheet30
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
content-disposition: inline; filename="label-test.pdf"
```
