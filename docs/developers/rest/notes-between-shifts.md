---
title: "Notes between shifts"
description: "Added by the Shift notes plugin."
sidebar_position: 57
---

Added by the Shift notes plugin.

## `GET /shift-notes`

The notes that are up now. From the Shift notes plugin (404 while it isn’t installed). What is still to do comes first, then the newest.

- **Needs:** A key with `shift-notes:read`, or a person whose role allows `shift-notes.use`.
- **Answers:** 200 with [ShiftNotes](/docs/developers/rest/shapes#shiftnotes).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/shift-notes
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "text": "Ada is bringing a check for #3.",
      "booking_id": 3,
      "until": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "by": "",
      "done_at": null,
      "read_by": []
    }
  ]
}
```

## `POST /shift-notes`

Leave a note for the next person. 404 `not_installed` while the Shift notes plugin isn’t installed.

- **Needs:** A key with `shift-notes:write`, or a person whose role allows `shift-notes.use`.
- **Answers:** 201 with [ShiftNote](/docs/developers/rest/shapes#shiftnote).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewShiftNote`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | At most 500 characters. |
| `until` | `today`, `tomorrow`, `week`, `done` |  | How long it stays up; `today` when left out. `done`: until somebody ticks it. |
| `booking_id` | whole number |  | The booking it is about. |

```http
POST /api/v1/shift-notes
{ "text": "Ada is bringing a check for #3.", "until": "done", "booking_id": 3 }
```

201 Created

```json
{
  "id": 1,
  "text": "Ada is bringing a check for #3.",
  "booking_id": 3,
  "until": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "by": "",
  "done_at": null,
  "read_by": []
}
```

**One that goes away by itself**

```http
POST /api/v1/shift-notes
{ "text": "The loading door sticks. Push it from the left.", "until": "tomorrow" }
```

201 Created

```json
{
  "id": 2,
  "text": "The loading door sticks. Push it from the left.",
  "booking_id": null,
  "until": "2026-12-12T08:00:00.000Z",
  "created_at": "2026-12-10T17:00:00.000Z",
  "by": "",
  "done_at": null,
  "read_by": []
}
```

## `POST /shift-notes/{id}/done`

Tick a note done. It goes from everyone’s list. 404 `not_installed` while the Shift notes plugin isn’t installed.

- **Needs:** A key with `shift-notes:write`, or a person whose role allows `shift-notes.use`.
- **Answers:** 200 with [ShiftNote](/docs/developers/rest/shapes#shiftnote).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The note. |

```http
POST /api/v1/shift-notes/1/done
```

200 OK

```json
{
  "id": 1,
  "text": "Ada is bringing a check for #3.",
  "booking_id": 3,
  "until": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "by": "",
  "done_at": "2026-12-10T17:00:00.000Z",
  "read_by": []
}
```

## `POST /shift-notes/{id}/read`

Say you have read a note. For a person signed in from an app: it leaves their own list only. A key is nobody, so it is refused. 404 `not_installed` while the Shift notes plugin isn’t installed.

- **Needs:** A key with `shift-notes:write`, or a person whose role allows `shift-notes.use`.
- **Answers:** 200 with [ShiftNote](/docs/developers/rest/shapes#shiftnote).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The note. |

```http
POST /api/v1/shift-notes/2/read
```

200 OK

```json
{
  "id": 2,
  "text": "The loading door sticks. Push it from the left.",
  "booking_id": null,
  "until": "2026-12-12T08:00:00.000Z",
  "created_at": "2026-12-10T17:00:00.000Z",
  "by": "",
  "done_at": null,
  "read_by": ["Sam Rivera"]
}
```

**Refused, because a key is nobody**

```http
POST /api/v1/shift-notes/2/read
```

409 Conflict

```json
{ "error": { "code": "refused", "message": "Only a person can have read a note." } }
```
