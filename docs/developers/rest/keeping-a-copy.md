---
title: "Keeping a copy"
description: "With `updated_since` on every list."
sidebar_position: 59
---

With `updated_since` on every list.

## `GET /deleted`

What was deleted. For a program that keeps a copy: the kind and id of each record deleted since this was first kept (version 0.27). Take these away first, then read what changed: an id can be used again by a newer record.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with a list of [Deleted](/docs/developers/rest/shapes#deleted).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only what was deleted at or after this time. |
| `kind` | `model`, `kit_model`, `kit`, `item`, `borrower`, `booking` |  | model, kit_model, kit, item, borrower or booking. |

```http
GET /api/v1/deleted
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "kind": "model",
      "record_id": 7,
      "deleted_at": "2026-12-10T17:00:00.000Z",
      "replaced_by": null
    },
    {
      "id": 2,
      "kind": "kit_model",
      "record_id": 3,
      "deleted_at": "2026-12-10T17:00:00.000Z",
      "replaced_by": 1
    },
    {
      "id": 3,
      "kind": "model",
      "record_id": 9,
      "deleted_at": "2026-12-10T17:00:00.000Z",
      "replaced_by": 1
    }
  ],
  "next_after": null
}
```
