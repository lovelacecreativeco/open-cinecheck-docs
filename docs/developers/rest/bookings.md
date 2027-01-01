---
title: "Bookings"
description: "And the day at the counter."
sidebar_position: 21
---

And the day at the counter.

## `GET /today`

A day at the counter. Who picks up, what comes back and what is late, each with its gear in words: what Home shows. At most 200 of each.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [Day](/docs/developers/rest/shapes#day).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | day |  | Another day, like 2026-12-10, in the program’s time zone. Today when left out. |

```http
GET /api/v1/today
```

200 OK

```json
{
  "date": "2026-12-10",
  "now": "2026-12-10T17:00:00.000Z",
  "pickups": [
    {
      "booking_id": 1,
      "borrower": "Jordan Lee (sample)",
      "pickup_at": "2026-12-10T17:00:00.000Z",
      "return_at": "2026-12-13T01:00:00.000Z",
      "gear": ["1 × Cinema camera body", "2 × V-mount battery"]
    },
    {
      "booking_id": 2,
      "borrower": "Ada Park",
      "pickup_at": "2026-12-10T17:00:00.000Z",
      "return_at": "2026-12-13T17:00:00.000Z",
      "gear": ["1 × LED panel kit", "1 × Cinema camera body"]
    }
  ],
  "due_back": [],
  "overdue": [],
  "dropped_off": [],
  "keep": []
}
```

## `GET /bookings`

List bookings.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |
| `status` | `draft`, `reserved`, `out`, `returned`, `cancelled` |  | draft, reserved, out, returned or cancelled. |
| `borrower_id` | whole number |  | Only this borrower’s. |
| `q` | text |  | Words to find: the person, a number like #12, gear on it or a label’s code. Every word has to match. Looking by person needs `borrowers:read`. |
| `overdue` | `yes` |  | yes: only those out past their return time. |
| `model_id` | whole number |  | Only those with this model on them. |
| `kit_model_id` | whole number |  | Only those with this kind of kit on them. |
| `item_id` | whole number |  | Only those this item went out on, by itself or in its kit. |
| `category_id` | whole number |  | Only those with gear of this category on them. |
| `group` | text |  | Only people of this class, group or company, written as on their record. Needs `borrowers:read`. |
| `pickup_from` | time |  | Picked up at or after this time. |
| `pickup_to` | time |  | Picked up before this time. |
| `return_from` | time |  | Due back at or after this time. |
| `return_to` | time |  | Due back before this time. |

```http
GET /api/v1/bookings?status=out&borrower_id=2
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "borrower_id": 2,
      "borrower": "Ada Park",
      "note": "Interview on Friday",
      "status": "out",
      "pickup_at": "2026-12-10T17:00:00.000Z",
      "return_at": "2026-12-13T17:00:00.000Z",
      "dropped_off_at": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "updated_at": "2026-12-10T17:00:00.000Z",
      "no_end": false,
      "overdue": false,
      "lines": [
        {
          "id": 3,
          "name": "LED panel kit",
          "model_id": 3,
          "kit_model_id": null,
          "option_id": null,
          "qty": 2
        },
        {
          "id": 4,
          "name": "XLR cable",
          "model_id": 6,
          "kit_model_id": null,
          "option_id": null,
          "qty": 6
        },
        {
          "id": 5,
          "name": "Cinema camera body",
          "model_id": 1,
          "kit_model_id": null,
          "option_id": null,
          "qty": 1
        }
      ]
    }
  ],
  "next_after": null
}
```

**Those with one model on them**

```http
GET /api/v1/bookings?model_id=3&status=reserved&limit=1
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "borrower_id": 2,
      "borrower": "Ada Park",
      "note": "Interview on Friday",
      "status": "reserved",
      "pickup_at": "2026-12-10T17:00:00.000Z",
      "return_at": "2026-12-13T17:00:00.000Z",
      "dropped_off_at": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "updated_at": "2026-12-10T17:00:00.000Z",
      "no_end": false,
      "overdue": false,
      "lines": [
        {
          "id": 3,
          "name": "LED panel kit",
          "model_id": 3,
          "kit_model_id": null,
          "option_id": null,
          "qty": 2
        },
        {
          "id": 4,
          "name": "XLR cable",
          "model_id": 6,
          "kit_model_id": null,
          "option_id": null,
          "qty": 6
        },
        {
          "id": 5,
          "name": "Cinema camera body",
          "model_id": 1,
          "kit_model_id": null,
          "option_id": null,
          "qty": 1
        }
      ]
    }
  ],
  "next_after": 2
}
```

## `GET /bookings/{id}`

One booking.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/bookings/2
```

200 OK

```json
{
  "id": 2,
  "borrower_id": 2,
  "borrower": "Ada Park",
  "note": "Interview on Friday",
  "status": "out",
  "pickup_at": "2026-12-10T17:00:00.000Z",
  "return_at": "2026-12-13T17:00:00.000Z",
  "dropped_off_at": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "no_end": false,
  "overdue": false,
  "lines": [
    {
      "id": 3,
      "name": "LED panel kit",
      "model_id": 3,
      "kit_model_id": null,
      "option_id": null,
      "qty": 2
    },
    {
      "id": 4,
      "name": "XLR cable",
      "model_id": 6,
      "kit_model_id": null,
      "option_id": null,
      "qty": 6
    },
    {
      "id": 5,
      "name": "Cinema camera body",
      "model_id": 1,
      "kit_model_id": null,
      "option_id": null,
      "qty": 1
    }
  ]
}
```

## `GET /out`

What is out now, and who has it. What Who has what shows: one row for each item, and one for counted stock with how many. By when it is due, what is late first. `total` counts the rows; at most 5,000 are given.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [Out](/docs/developers/rest/shapes#out).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `overdue` | `yes` |  | yes: only what is past its return time and not left at the counter. |
| `booking_id` | whole number |  | Only what went out on this booking. |
| `borrower_id` | whole number |  | Only what this borrower has. |
| `category_id` | whole number |  | Only gear of this category. |
| `group` | text |  | Only people of this class, group or company, written as on their record. Needs `borrowers:read`. |

```http
GET /api/v1/out?overdue=yes
```

200 OK

```json
{ "total": 0, "out": [] }
```

**What one person has**

```http
GET /api/v1/out?borrower_id=2
```

200 OK

```json
{
  "total": 2,
  "out": [
    {
      "booking_id": 2,
      "borrower_id": 2,
      "borrower": "Ada Park",
      "group": "Documentary 2",
      "item_id": 20,
      "code": "AA1020",
      "model_id": 3,
      "name": "LED panel kit",
      "category_id": 3,
      "category": "Lighting",
      "kit": null,
      "qty": 1,
      "out_at": "2026-12-10T17:00:00.000Z",
      "return_at": "2026-12-13T17:00:00.000Z",
      "dropped_at": null,
      "overdue": false,
      "days_late": 0
    },
    {
      "booking_id": 2,
      "borrower_id": 2,
      "borrower": "Ada Park",
      "group": "Documentary 2",
      "item_id": null,
      "code": "9Z2R74",
      "model_id": 6,
      "name": "XLR cable",
      "category_id": 6,
      "category": "Sound",
      "kit": null,
      "qty": 6,
      "out_at": "2026-12-10T17:00:00.000Z",
      "return_at": "2026-12-13T17:00:00.000Z",
      "dropped_at": null,
      "overdue": false,
      "days_late": 0
    }
  ]
}
```

## `GET /bookings/{id}/gear`

What went out on a booking, and what is back. Each labeled item with when it went out and came back, each counted line with its numbers, and the labels that wait to go out (on a signature, say).

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [BookingGear](/docs/developers/rest/shapes#bookinggear).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

**With gear set aside**

```http
GET /api/v1/bookings/2/gear
```

200 OK

```json
{
  "items": [],
  "counted": [],
  "waiting": [
    {
      "code": "AA1020",
      "name": "LED panel kit (AA1020)",
      "since": "2026-12-10T17:00:00.000Z",
      "waiting_id": 1,
      "ready": true,
      "qty": null,
      "line_id": null
    },
    {
      "code": "9Z2R74",
      "name": "XLR cable",
      "since": "2026-12-10T17:00:00.000Z",
      "waiting_id": 2,
      "ready": true,
      "qty": 2,
      "line_id": 4
    }
  ]
}
```

```http
GET /api/v1/bookings/2/gear
```

200 OK

```json
{
  "items": [
    {
      "item_id": 20,
      "code": "AA1020",
      "model": "LED panel kit",
      "line_id": 3,
      "kit_id": null,
      "out_at": "2026-12-10T17:00:00.000Z",
      "in_at": null
    }
  ],
  "counted": [
    {
      "line_id": 4,
      "model_id": 6,
      "model": "XLR cable",
      "option_id": null,
      "out": 6,
      "back": 0,
      "missing": 0,
      "damaged": 0
    }
  ],
  "waiting": []
}
```

## `GET /bookings/{id}/list`

A booking’s pull, checkout or still-out list. As the program prints it, grouped as Settings → Documents says and A to Z in each group: `pull` is what is still to hand over, with where it lives and a few codes on the shelf; `out` is every piece that went out; `due` is what is still out; `booked` is all of what is on it, by kind of gear. With `file=pdf` the PDF comes too.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [BookingList](/docs/developers/rest/shapes#bookinglist).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |
| `kind` | `pull`, `out`, `due`, `booked` | yes | pull, out, due or booked. |
| `file` | `pdf` |  | pdf: the printed list too, as base64. |

```http
GET /api/v1/bookings/2/list?kind=pull
```

200 OK

```json
{
  "kind": "pull",
  "booking_id": 2,
  "borrower": "Ada Park",
  "status": "out",
  "pickup_at": "2026-12-10T17:00:00.000Z",
  "return_at": "2026-12-13T17:00:00.000Z",
  "late": false,
  "grouped_by": "Category",
  "groups": [
    {
      "name": "Cameras",
      "rows": [
        {
          "name": "Cinema camera body",
          "qty": 1,
          "codes": ["AA1001", "AA1002", "9X7BG8"],
          "serial": "",
          "value_cents": null,
          "kit": false,
          "counted": false,
          "where": "",
          "inside": [],
          "notes": []
        }
      ]
    },
    {
      "name": "Lighting",
      "rows": [
        {
          "name": "LED panel kit",
          "qty": 1,
          "codes": ["AA1019", "AA1004"],
          "serial": "",
          "value_cents": null,
          "kit": false,
          "counted": false,
          "where": "Shelf A3",
          "inside": [],
          "notes": []
        }
      ]
    }
  ],
  "pieces": 2,
  "pieces_back": 0,
  "to_go": 0,
  "value_cents": null,
  "value_complete": false,
  "pdf": null
}
```

`codes` had 5; two are shown.

## `POST /bookings`

Make a booking. Booked through the same checks as the booking page: what is free for those times and every installed plugin’s rules (opening hours, limits, holds). A refusal says why in `error.message` and books nothing.

- **Needs:** A key with `bookings:write`, or a person whose role allows `bookings`.
- **Answers:** 201 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewBooking`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `pickup_at` | time | yes |  |
| `return_at` | time |  | When it is due back. Needed unless `no_end` is true. |
| `no_end` | yes or no |  | True for a loan with no end date, in place of `return_at`. |
| `note` | text |  | At most 500 characters. |
| `lines` | list of [Line](/docs/developers/rest/shapes#line) | yes | At most 50. |

```http
POST /api/v1/bookings
{
  "borrower_id": 2,
  "pickup_at": "2026-12-10T17:00:00.000Z",
  "return_at": "2026-12-12T17:00:00.000Z",
  "note": "Interview on Friday",
  "lines": [{ "model_id": 3, "qty": 2 }, { "model_id": 6, "qty": 6 }]
}
```

201 Created, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

**With no end date**

```http
POST /api/v1/bookings
{
  "borrower_id": 2,
  "pickup_at": "2026-12-10T17:00:00.000Z",
  "no_end": true,
  "note": "For the edit suite",
  "lines": [{ "model_id": 9, "qty": 1 }]
}
```

201 Created, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

```http
POST /api/v1/bookings
{
  "borrower_id": 2,
  "pickup_at": "2027-01-17T05:00:00.000Z",
  "return_at": "2027-01-18T05:00:00.000Z",
  "lines": [{ "kit_model_id": 3, "qty": 1 }]
}
```

201 Created, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

## `PATCH /bookings/{id}`

Change when a booking is due back, or its note. Give `return_at` (or `no_end: true`), `note` or both. The return time: for a reserved booking or one that is out, checked as the booking page checks it; when it is refused the note stays as it was. The note is for staff, and an empty one takes it off.

- **Needs:** A key with `bookings:write`, or a person whose role allows `bookings`.
- **Answers:** 200 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`BookingChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `return_at` | time |  |  |
| `no_end` | yes or no |  | True takes the end date away, in place of `return_at`. |
| `note` | text |  | At most 500 characters. |

```http
PATCH /api/v1/bookings/2
{ "return_at": "2026-12-13T17:00:00.000Z" }
```

200 OK, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

## `POST /bookings/{id}/lines`

Set how many of something are on a booking. Adds a model or kit model, changes how many, or takes it off with a `qty` of 0.

- **Needs:** A key with `bookings:write`, or a person whose role allows `bookings`.
- **Answers:** 200 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`LineChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  | A model (or give kit_model_id). |
| `kit_model_id` | whole number |  | A kit model (or give model_id). |
| `option_id` | whole number |  | One option of the model. |
| `qty` | whole number | yes | How many the booking should have in all; 0 takes it off. 0 to 999. |

```http
POST /api/v1/bookings/2/lines
{ "model_id": 1, "qty": 1 }
```

200 OK, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

## `POST /bookings/{id}/reopen`

Put a cancelled booking back. While its return time is ahead. Every rule is asked again and the gear must still be free; a pickup time that has passed becomes now.

- **Needs:** A key with `bookings:write`, or a person whose role allows `bookings`.
- **Answers:** 200 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
POST /api/v1/bookings/3/reopen
```

200 OK, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

## `POST /bookings/{id}/cancel`

Cancel a booking. By the core’s rules: a booking with gear out can’t be cancelled.

- **Needs:** A key with `bookings:write`, or a person whose role allows `bookings`.
- **Answers:** 200 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
POST /api/v1/bookings/3/cancel
```

200 OK, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

## `POST /bookings/{id}/ready`

Get gear ready before a pickup. Sets one label aside for this booking, by its `code`, or a number of counted pieces of a line, by `line_id` and `qty`. Nothing goes out: `POST /bookings/{id}/hand-over` hands it all over at the pickup. Another booking can’t take the piece meanwhile. Counted pieces said again are the new number.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkout`.
- **Answers:** 200 with [Ready](/docs/developers/rest/shapes#ready).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

The body (`SetAside`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text |  | The label’s code. Or send `line_id` and `qty`. At most 200 characters. |
| `line_id` | whole number |  | Counted stock: one of the booking’s lines. |
| `qty` | whole number |  | 1 to 999. |
| `option_id` | whole number, or null |  | Which option, on a line that takes any. |

```http
POST /api/v1/bookings/2/ready
{ "code": "AA1020" }
```

200 OK

```json
{
  "message": "Set aside: LED panel kit (AA1020). 1 of 9 ready.",
  "booking_id": 2,
  "ready": 1,
  "to_go": 9
}
```

**Counted stock, by number**

```http
POST /api/v1/bookings/2/ready
{ "line_id": 4, "qty": 2 }
```

200 OK

```json
{ "message": "Set aside: 2 XLR cable. 3 of 9 ready.", "booking_id": 2, "ready": 3, "to_go": 9 }
```

## `POST /bookings/{id}/put-back`

Take something off what is set aside. By its `waiting_id`, from `waiting` in `GET /bookings/{id}/gear`. It stays on the booking.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkout`.
- **Answers:** 200 with [Ready](/docs/developers/rest/shapes#ready).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

The body (`PutBack`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `waiting_id` | whole number | yes |  |

```http
POST /api/v1/bookings/2/put-back
{ "waiting_id": 1 }
```

200 OK

```json
{ "message": "Off the list. It stays on the booking.", "booking_id": 2, "ready": 2, "to_go": 0 }
```

## `POST /bookings/{id}/hand-over`

Hand over everything that is ready. Everything set aside, and labels that waited on a signature, each checked again as if scanned now. What still waits stays on the list; what can’t go any more comes off it, with why in `refused`. Before the pickup day it answers 409 and changes nothing.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkout`.
- **Answers:** 200 with [HandedOver](/docs/developers/rest/shapes#handedover).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
POST /api/v1/bookings/2/hand-over
```

200 OK

```json
{ "booking_id": 2, "out": 2, "waiting": 0, "refused": [] }
```

## `POST /bookings/{id}/dropped-off`

Say that gear was dropped off and isn’t scanned yet. The booking isn’t overdue from now on, and each piece checked in later is recorded as back now. The gear still counts as out until then. `on` false takes it back, when something wasn’t there after all.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkin`.
- **Answers:** 200 with [Booking](/docs/developers/rest/shapes#booking).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

The body (`DroppedOff`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `on` | yes or no | yes | True: it was left here. False: it wasn’t all there after all. |

```http
POST /api/v1/bookings/2/dropped-off
{ "on": true }
```

200 OK, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

**It wasn’t all there**

```http
POST /api/v1/bookings/2/dropped-off
{ "on": false }
```

200 OK, with the [Booking](/docs/developers/rest/shapes#booking) as it is now, like [`GET /bookings/{id}`](#get-bookingsid).

## `POST /bookings/{id}/crew/move`

Move the crew along with a booking that moved. Refused, with the name, when somebody is on another booking at the new time. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
POST /api/v1/bookings/17/crew/move
```

200 OK

```json
{ "message": "The crew moved along." }
```

## `POST /bookings/{id}/crew/keep`

Keep the crew’s times on a booking that moved. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
POST /api/v1/bookings/17/crew/keep
```

200 OK

```json
{ "message": "The crew stays as planned." }
```

## `POST /bookings/{id}/checkout-agreement/link`

Make a link to sign a booking’s checkout agreement on one’s own phone. The address opens the agreement for this booking only, for half an hour. A new link ends the one before. 404 `not_installed` while the Checkout agreement plugin isn’t installed.

- **Needs:** A key with `checkout-agreement:write`, or a person whose role allows `checkout-agreement.use`.
- **Answers:** 201 with [SignLink](/docs/developers/rest/shapes#signlink).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
POST /api/v1/bookings/8/checkout-agreement/link
```

201 Created

```json
{
  "url": "https://gear.example.org/pub/checkout-agreement/sign/…",
  "until": "2026-12-10T17:30:00.000Z"
}
```

## `GET /bookings/{id}/checkout-agreement`

A booking’s signed checkout agreement. As the page prints it, in `base64`. 404 `not_installed` while the Checkout agreement plugin isn’t installed.

- **Needs:** A key with `checkout-agreement:read`, or a person whose role allows `checkout-agreement.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The signed agreement. |

```http
GET /api/v1/bookings/8/checkout-agreement
```

200 OK

```json
{ "filename": "checkout-agreement-booking-8.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /bookings/{id}/checkout-agreement-to-sign`

A booking’s checkout agreement to sign on paper. As the page prints it, in `base64`. 404 `not_installed` while the Checkout agreement plugin isn’t installed.

- **Needs:** A key with `checkout-agreement:read`, or a person whose role allows `checkout-agreement.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
GET /api/v1/bookings/8/checkout-agreement-to-sign
```

200 OK

```json
{ "filename": "checkout-agreement-booking-8-to-sign.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /bookings/{id}/delivery-note`

A booking’s delivery note. As the page prints it, in `base64`. 404 `not_installed` while the Pricing and invoices plugin isn’t installed.

- **Needs:** A key with `invoices:read`, or a person whose role allows `pricing.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
GET /api/v1/bookings/12/delivery-note
```

200 OK

```json
{ "filename": "DN-2026-0001.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```
