---
title: "A whole case at once"
description: "Added by the Tags plugin: every tag a reader saw, sorted, then confirmed."
sidebar_position: 47
---

Added by the Tags plugin: every tag a reader saw, sorted, then confirmed.

## `POST /tag-reads`

Send every tag a reader saw. From the Tags plugin (404 while it isn’t installed). The list comes back sorted: what can go out or come in, what is missing, what has no tag, what is unknown. Who has a piece is named only for someone signed in, or a key that may read borrowers. Nothing changes until a person confirms it: on its page, or in an app they signed in to. A key may do it only when the plugin’s setting says so. Kept 30 days.

- **Needs:** A key with `custody:write`, or a person whose role allows `tags.use`.
- **Answers:** 201 with [TagRead](/docs/developers/rest/shapes#tagread).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewTagRead`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `way` | `out`, `in`, `audit`, `look` | yes | What the read is for: `out` on a booking, back `in`, an open `audit`, or only a `look`. |
| `tags` | list of text | yes | Every number the reader saw, in any way of writing it. Repeats count once. At most 2000. At most 2000. |
| `booking_id` | whole number |  | The booking. Needed for `out`; with `in`, only gear out on it. |
| `audit_id` | whole number |  | The open audit, for `audit`. |
| `reader` | text |  | What to call this reader on the counter’s screen, like “Handheld 2”. At most 60 characters. |

```http
POST /api/v1/tag-reads
{
  "way": "out",
  "booking_id": 4,
  "tags": ["E28011700000020F0000A101", "E28011700000020F0000A102", "E28011700000020F0000A105"],
  "reader": "Handheld 2"
}
```

201 Created, with the [TagRead](/docs/developers/rest/shapes#tagread) as it is now, like [`GET /tag-reads/{id}`](#get-tag-readsid).

## `GET /tag-reads`

Lists waiting to be confirmed. The newest first. Read one by its id to see it sorted. 404 `not_installed` while the Tags (NFC and RFID) plugin isn’t installed.

- **Needs:** A key with `custody:write`, or a person whose role allows `tags.use`.
- **Answers:** 200 with a list of [WaitingTagRead](/docs/developers/rest/shapes#waitingtagread).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 25 (10 when left out). |

```http
GET /api/v1/tag-reads
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "way": "out",
      "booking_id": 4,
      "audit_id": null,
      "reader": "Handheld 2",
      "created_at": "2026-12-10T17:00:00.000Z",
      "tag_count": 3,
      "url": "https://gear.example.org/admin/p/tags/read?id=1"
    }
  ],
  "next_after": null
}
```

## `GET /tag-reads/{id}`

One list, as it stands now. 404 `not_installed` while the Tags (NFC and RFID) plugin isn’t installed.

- **Needs:** A key with `custody:write`, or a person whose role allows `tags.use`.
- **Answers:** 200 with [TagRead](/docs/developers/rest/shapes#tagread).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/tag-reads/1
```

200 OK

```json
{
  "id": 1,
  "way": "out",
  "status": "open",
  "booking_id": 4,
  "audit_id": null,
  "reader": "Handheld 2",
  "created_at": "2026-12-10T17:00:00.000Z",
  "tag_count": 3,
  "summary": "Everything on this booking is here: 2 things to hand over.",
  "reader_warning": "",
  "notice": "",
  "everything_here": true,
  "ready": [
    {
      "code": "BB1001",
      "name": "Interview light case",
      "message": "Every piece was read.",
      "confirmed_unless_named": true,
      "look_first": "",
      "pieces": { "total": 2, "read": 2, "not_read": [], "no_tag": [] }
    },
    {
      "code": "AA1021",
      "name": "LED panel kit",
      "message": "",
      "confirmed_unless_named": true,
      "look_first": "",
      "pieces": null
    }
  ],
  "check_by_eye": [],
  "refused": [],
  "nearby": [],
  "missing": [],
  "still_wanted": [],
  "found": [],
  "unknown_tags": [],
  "done": [],
  "url": "https://gear.example.org/admin/p/tags/read?id=1"
}
```

## `POST /tag-reads/{id}/check-out`

Check out what is ready on a list. Each row goes through the ordinary scan: signatures, holds and training still apply. 404 `not_installed` while the Tags (NFC and RFID) plugin isn’t installed.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkout`.
- **Answers:** 200 with [TagRead](/docs/developers/rest/shapes#tagread).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`TagReadConfirm`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `codes` | list of text |  | Which rows to do, by their `code`. Left out: every row with `confirmed_unless_named`. |

```http
POST /api/v1/tag-reads/1/check-out
{ "codes": ["BB1001", "AA1021"] }
```

200 OK, with the [TagRead](/docs/developers/rest/shapes#tagread) as it is now, like [`GET /tag-reads/{id}`](#get-tag-readsid).

## `POST /tag-reads/{id}/check-in`

Check in what is back on a list. 404 `not_installed` while the Tags (NFC and RFID) plugin isn’t installed.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkin`.
- **Answers:** 200 with [TagRead](/docs/developers/rest/shapes#tagread).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`TagReadConfirm`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `codes` | list of text |  | Which rows to do, by their `code`. Left out: every row with `confirmed_unless_named`. |

```http
POST /api/v1/tag-reads/2/check-in
```

200 OK, with the [TagRead](/docs/developers/rest/shapes#tagread) as it is now, like [`GET /tag-reads/{id}`](#get-tag-readsid).

## `POST /tag-reads/{id}/record`

Record a list in its audit. 404 `not_installed` while the Tags (NFC and RFID) plugin isn’t installed.

- **Needs:** A key with `custody:write`, or a person whose role allows `audits.use`.
- **Answers:** 200 with [TagRead](/docs/developers/rest/shapes#tagread).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
POST /api/v1/tag-reads/3/record
```

200 OK, with the [TagRead](/docs/developers/rest/shapes#tagread) as it is now, like [`GET /tag-reads/{id}`](#get-tag-readsid).
