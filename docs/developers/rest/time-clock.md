---
title: "Time clock"
description: "Added by the Time tracking plugin: who worked when, and the shared clock."
sidebar_position: 50
---

Added by the Time tracking plugin: who worked when, and the shared clock.

## `GET /shifts`

Who worked when. From the Time tracking plugin (404 while it isn’t installed). In the order they were made; removed shifts are left out.

- **Needs:** A key with `shifts:read`, or a person whose role allows `time-tracking.admin`.
- **Answers:** 200 with a list of [Shift](/docs/developers/rest/shapes#shift).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `from` | time |  | Only shifts that began at this time or later. |
| `to` | time |  | Only shifts that began before this time. |
| `staff_id` | whole number |  | Only this person’s. |

```http
GET /api/v1/shifts?from=2026-11-30T17:00:00.000Z
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "staff_id": 1,
      "name": "Sam Rivera",
      "in_at": "2026-12-10T17:00:00.000Z",
      "out_at": null,
      "state": "in",
      "hours": 0,
      "note": "",
      "changed_because": "",
      "approved_at": null
    }
  ],
  "next_after": null
}
```

## `POST /clock`

Clock somebody in or out. What the shared clock does: in when they are out, out when they are in. Five wrong PINs shut a number for five minutes, and a second press within a minute changes nothing; both are 409. 404 `not_installed` while the Time tracking plugin isn’t installed.

- **Needs:** A key with `shifts:clock`, or a person whose role allows `time-tracking.use`.
- **Answers:** 200 with [ClockAnswer](/docs/developers/rest/shapes#clockanswer).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ClockPress`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `number` | whole number | yes | Their number at the shared clock. |
| `pin` | text | yes | Their PIN, as digits. |

```http
POST /api/v1/clock
{ "number": 101, "pin": "2580" }
```

200 OK

```json
{ "name": "Sam Rivera", "way": "in", "message": "Clocked in at 9 AM.", "note": "" }
```

**Not their PIN**

```http
POST /api/v1/clock
{ "number": 101, "pin": "4071" }
```

409 Conflict

```json
{
  "error": {
    "code": "refused",
    "message": "That number and PIN don’t go together. Check both, or ask an administrator."
  }
}
```

## `POST /shifts/approve`

Approve hours. Every finished shift that began in these days. One nobody clocked out of, and one over 16 hours nobody explained, wait until they are fixed. 404 `not_installed` while the Time tracking plugin isn’t installed.

- **Needs:** A key with `shifts:manage`, or a person whose role allows `time-tracking.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ApproveHoursBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day | yes | The first day. |
| `to` | day | yes | The last day, counted in. |
| `staff_id` | whole number |  | Only this person’s; left out, everybody’s. |

```http
POST /api/v1/shifts/approve
{ "from": "2026-12-07", "to": "2026-12-09", "staff_id": 2 }
```

200 OK

```json
{ "message": "Approved: 1 shift, Mon, Dec 7 to Wed, Dec 9." }
```

## `POST /shifts/reopen`

Open approved hours again. 404 `not_installed` while the Time tracking plugin isn’t installed.

- **Needs:** A key with `shifts:manage`, or a person whose role allows `time-tracking.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ReopenHoursBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day | yes | The first day. |
| `to` | day | yes | The last day, counted in. |
| `staff_id` | whole number |  | Only this person’s; left out, everybody’s. |

```http
POST /api/v1/shifts/reopen
{ "from": "2026-12-07", "to": "2026-12-09", "staff_id": 2 }
```

200 OK

```json
{ "message": "Open again: 1 shift." }
```
