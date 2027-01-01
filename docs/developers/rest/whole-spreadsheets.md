---
title: "Whole spreadsheets"
description: "The app’s spreadsheets, as a CSV or an Excel file."
sidebar_position: 5
---

The app’s spreadsheets, as a CSV or an Excel file.

## `GET /sheets`

A spreadsheet of everything. As the Spreadsheets page exports it. Borrowers and bookings need `sheets:people` as well.

- **Needs:** A key with `sheets:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `sheet` | `categories`, `models`, `kit_models`, `kits`, `items`, `borrowers`, `bookings` | yes | Which one. |
| `file` | `csv`, `xlsx` |  | csv, which can be changed and brought back in, or xlsx for Excel. Left out: xlsx. |

```http
GET /api/v1/sheets?sheet=categories&file=csv
```

200 OK

```json
{
  "filename": "categories-2026-12-10.csv",
  "base64": "77u/bmFtZQ0KQ2FtZXJhcw0KRWZmZWN0cw0KR3JpcA0KTGVuc2VzDQpMaWdodGluZw0KUG93ZXINClNvdW5kDQpUb29scw0KVmVoaWNsZXMNCg=="
}
```
