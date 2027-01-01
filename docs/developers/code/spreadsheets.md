---
title: "Spreadsheets"
description: "The pages and forms behind import, export and undo."
---

Bringing data in and taking it out as CSV. What each column means is in [Spreadsheets](/docs/reference/spreadsheet-columns). An import is always two steps: a check that changes nothing, then the import of that same check.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/sheets`](#adminsheets) | Page, 9 actions |
| [`/admin/sheets/[sheet]/export.csv`](#get-adminsheetssheetexportcsv) | Endpoint |
| [`/admin/sheets/[sheet]/export.xlsx`](#get-adminsheetssheetexportxlsx) | Endpoint |
| [`/admin/sheets/[sheet]/template.csv`](#get-adminsheetssheettemplatecsv) | Endpoint |
| [`/admin/sheets/left-out/[id]`](#get-adminsheetsleft-outid) | Endpoint |
| [`/admin/import`](#adminimport) | Page, 3 actions |
| [`/admin/import/template.csv`](#get-adminimporttemplatecsv) | Endpoint |

## `/admin/sheets`

Code: [`src/routes/admin/sheets/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/sheets/%2Bpage.server.ts).

**Load.** One spreadsheet (`?sheet=`): its columns, the last imports, and what the last one did. Needs `reports`.

It returns `done`, `donePictures`, `forgot`, `isAdmin`, `leftRows`, `listOf`, `makesFields`, `matches`, `maxMb`, `maxRows`, `movingIn`, `onModel`, `people`, `recent`, `rows`, `sheet`, `sheets`, `spec`.

### `?/check`

Reads a file and says what it would do. Nothing changes. The check is kept for a day.

| Field | Value |
| --- | --- |
| `sheet` | `categories`, `models`, `kit_models`, `kits`, `items`, `borrowers` or `bookings` |
| `file` | A CSV file of at most 20 MB |
| `csv` | The rows, pasted, when there is no file |

- Needs `settings`.
- Answers `{ sheet, plan, looksLike }`, or `{ sheet, error }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/anyway`

Shows the plan of a check whose columns look like another sheet's.

| Field | Value |
| --- | --- |
| `check` | The check's id; required |
| `sheet` | Which spreadsheet, for the answer |

- Needs `settings`.
- Answers `{ sheet, plan, looksLike }`, or `{ sheet, error }` when refused.
- Refuses with 403 (this person may not), 409 (it can’t be done as things stand).

### `?/apply`

Imports a checked file, once. Refused when the data changed since the check, with the new plan.

| Field | Value |
| --- | --- |
| `check` | The check's id; required |
| `sheet` | Which spreadsheet, for the answer |
| `asked` | On a plain list: the names asked about, one field for each |
| `counted` | The names that are counted and not labeled, one field for each |
| `same` | The names that are a model already here, one field for each |
| `title` | The lines that are headings, one field for each |

- Needs `settings`.
- Answers `{ sheet, plan?, error }` when refused.
- Then goes to `/admin/sheets?sheet=<sheet>&done=<import>`.
- Refuses with 403 (this person may not), 409 (it can’t be done as things stand).

### `?/allow`

Allows the ticked sites pictures may come from, and shows the same check again.

| Field | Value |
| --- | --- |
| `check` | The check's id; required |
| `sheet` | Which spreadsheet, for the answer |
| `site` | A site to allow, one field for each |

- Needs `settings`.
- Answers `{ sheet, plan, looksLike }`, with `error` too, or `{ sheet, error }`, when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 409 (it can’t be done as things stand).

### `?/keep`

Keeps the ticks of a plain list without importing, and shows the plan again.

| Field | Value |
| --- | --- |
| `check` | The check's id; required |
| `asked` | As for `apply` |
| `counted` | As for `apply` |
| `same` | As for `apply` |
| `title` | As for `apply` |
| `alike` | Every name asked "is this the same?", one field for each |
| `heading` | Every line asked "is this a heading?", one field for each |

- Needs `settings`.
- Answers `{ sheet, plan, looksLike, kept, joined, apart }`, or `{ sheet, error }` when refused.
- Refuses with 403 (this person may not), 409 (it can’t be done as things stand).

### `?/rates`

Says which prices on a plain list are day rates, and shows the plan again.

| Field | Value |
| --- | --- |
| `check` | The check's id; required |
| `rate` | The ticked prices, one field for each |

- Needs `settings`.
- Answers `{ sheet, plan, looksLike }`, or `{ sheet, error }` when refused.
- Refuses with 403 (this person may not), 409 (it can’t be done as things stand).

### `?/match`

Says what an unknown heading or status word means, keeps it for the next file, and shows the plan again.

| Field | Value |
| --- | --- |
| `check` | The check's id; required |
| `sheet` | Which spreadsheet, for the answer |
| `said_<n>` | A heading as the file has it |
| `to_<n>` | The column it is, `ask` to leave it, or `forget` |
| `word_<n>` | A status word as the file has it |
| `wcol_<n>` | The column the word is in |
| `wto_<n>` | What the word means |

- Needs `settings`.
- Answers `{ sheet, plan, looksLike, matched }`, or `{ sheet, error }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 409 (it can’t be done as things stand).

### `?/forget`

Forgets the headings and words matched for one spreadsheet.

| Field | Value |
| --- | --- |
| `sheet` | Which spreadsheet; required |

- Needs `settings`.
- Then goes to `/admin/sheets?sheet=<sheet>`.
- Refuses with 403 (this person may not).

### `?/undo`

Undoes an import. What has been used since is kept and named.

| Field | Value |
| --- | --- |
| `import` | The import's id; required |
| `sheet` | Which spreadsheet, for the answer |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ sheet, undid }` when some values were kept, or `{ sheet, error, undoId? }` when refused.
- Then goes to `/admin/sheets?sheet=<sheet>&done=<import>`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 409 (it can’t be done as things stand).

## `GET /admin/sheets/[sheet]/export.csv`

Code: [`src/routes/admin/sheets/[sheet]/export.csv/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/sheets/%5Bsheet%5D/export.csv/%2Bserver.ts).

Everything on one spreadsheet, in the format its import reads back. People and bookings are for administrators only.

- Needs `reports`.

| Part | Where | Value |
| --- | --- | --- |
| `sheet` | path | `categories`, `models`, `kit_models`, `kits`, `items`, `borrowers` or `bookings` |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | There is no such sheet |

The request:

```http
GET /admin/sheets/models/export.csv
```

The answer:

```csv
name,category,description,kept,on_hand,in_repair,options,brand,value,day_rate,min_coverage,online
Camcorder,Cameras,,items,,,,,,45.00,,yes
Gimbal stabilizer,Grip,,items,,,,,,40.00,,yes
```

Columns after `options` come from switched-on plugins and the program’s own fields.

## `GET /admin/sheets/[sheet]/export.xlsx`

Code: [`src/routes/admin/sheets/[sheet]/export.xlsx/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/sheets/%5Bsheet%5D/export.xlsx/%2Bserver.ts).

The same rows as an Excel file. Numbers are numbers in it, and every other cell is text, so nothing in it runs. The import takes CSV.

- Needs `reports`.

| Part | Where | Value |
| --- | --- | --- |
| `sheet` | path | `categories`, `models`, `kit_models`, `kits`, `items`, `borrowers` or `bookings` |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | There is no such sheet |

## `GET /admin/sheets/[sheet]/template.csv`

Code: [`src/routes/admin/sheets/[sheet]/template.csv/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/sheets/%5Bsheet%5D/template.csv/%2Bserver.ts).

One spreadsheet’s headings with made-up rows, to fill in.

- Needs `reports`.

| Part | Where | Value |
| --- | --- | --- |
| `sheet` | path | As for the export |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | There is no such sheet |

The request:

```http
GET /admin/sheets/items/template.csv
```

The answer:

```csv
code,model,category,quantity,kept,serial,status,option,kit,kit_main,location,other_codes,notes
,Mirrorless camera body,Cameras,,,MC-1001,in_service,,,,Cage A,,
,Tripod,Support,2,,,in_service,,,,Cage B,,
```

## `GET /admin/sheets/left-out/[id]`

Code: [`src/routes/admin/sheets/left-out/[id]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/sheets/left-out/%5Bid%5D/%2Bserver.ts).

The rows an import left out, to fix and bring in on their own. Kept for a day.

- Needs `settings`.

| Part | Where | Value |
| --- | --- | --- |
| `id` | path | The import’s id |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | Those rows aren’t here any more |

The request:

```http
GET /admin/sheets/left-out/9999
```

The answer:

```json
{ "message": "Those rows aren’t here any more (they are kept for a day)." }
```

## `/admin/import`

Code: [`src/routes/admin/import/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/import/%2Bpage.server.ts).

**Load.** The last gear imports, and what the last one did. Needs `settings`.

It returns `done`, `recent`, `undone`.

### `?/check`

Reads a simple gear list and says what it would add. Nothing changes.

| Field | Value |
| --- | --- |
| `file` | A CSV file of at most 1 MB |
| `csv` | The rows, pasted, when there is no file |

- Needs `settings`.
- Answers `{ preview, problems, columns, csv }`, or `{ error, problems? }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/apply`

Adds the gear.

| Field | Value |
| --- | --- |
| `csv` | The rows, as `check` gave them back; required |

- Needs `settings`.
- Answers `{ error, problems? }` when refused.
- Then goes to `/admin/import?done=<id>`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/undo`

Takes off what an import added. Refused once any of it has been used.

| Field | Value |
| --- | --- |
| `import` | The import's id; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ error, undoId? }` when refused.
- Then goes to `/admin/import?done=<id>&undone=1`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 409 (it can’t be done as things stand).

## `GET /admin/import/template.csv`

Code: [`src/routes/admin/import/template.csv/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/import/template.csv/%2Bserver.ts).

An example file for the simple gear import.

- Needs `settings`.

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |

The request:

```http
GET /admin/import/template.csv
```

The answer:

```csv
name,category,serial,quantity,kit
Camcorder,Cameras,SN-0001,1,
Tripod,Grip,,4,
Camcorder,Cameras,SN-0002,1,Camera kit 1
Tripod,Grip,,1,Camera kit 1
```

## An example

Checking two rows, one of them a model already here. This is `data` after `deserialize`:

```json
{
  "sheet": "models",
  "plan": {
    "sheet": "models",
    "rows": [{ "line": 3, "action": "add", "what": "model Apple box" }],
    "problems": [],
    "columns": { "read": ["name", "category"], "ignored": [] },
    "added": 1,
    "changed": 0,
    "same": 1,
    "check": 1
  },
  "looksLike": null
}
```

Send `check` back to `?/apply` to import it. The plan has a few more names for the page to draw.
