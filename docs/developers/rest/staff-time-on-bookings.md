---
title: "Staff time on bookings"
description: "Added by the Time on bookings plugin: timers, minutes written down, and what an hour of each person costs."
sidebar_position: 34
---

Added by the Time on bookings plugin: timers, minutes written down, and what an hour of each person costs.

## `GET /booking-time`

Staff time on bookings. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:read`, or a person whose role allows `booking-time.use`.
- **Answers:** 200 with a list of [BookingTime](/docs/developers/rest/shapes#bookingtime).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `booking_id` | whole number |  | Only this booking’s. |
| `staff_id` | whole number |  | Only this person’s. |

```http
GET /api/v1/booking-time?booking_id=26
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 26,
      "staff_id": 1,
      "work": "prep",
      "how": "typed",
      "started_at": "2026-12-10T17:00:00.000Z",
      "ended_at": "2026-12-10T17:00:00.000Z",
      "seconds": 2100,
      "note": "",
      "forgotten": false
    }
  ],
  "next_after": null
}
```

## `GET /booking-time/{id}`

One stretch of staff time. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:read`, or a person whose role allows `booking-time.use`.
- **Answers:** 200 with [BookingTime](/docs/developers/rest/shapes#bookingtime).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The time. |

```http
GET /api/v1/booking-time/1
```

200 OK

```json
{
  "id": 1,
  "booking_id": 26,
  "staff_id": 1,
  "work": "prep",
  "how": "typed",
  "started_at": "2026-12-10T17:00:00.000Z",
  "ended_at": "2026-12-10T17:00:00.000Z",
  "seconds": 2100,
  "note": "",
  "forgotten": false
}
```

## `GET /staff-costs`

What an hour of each person costs. Somebody who isn’t in the list has no cost written down. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time-costs:read`, or a person whose role allows `booking-time.costs`.
- **Answers:** 200 with a list of [StaffCost](/docs/developers/rest/shapes#staffcost).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/staff-costs
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "staff_id": 1,
      "per": "hour",
      "pay_cents": 2400,
      "year_hours": null,
      "extra_percent": 18,
      "hour_cents": 2832
    }
  ],
  "next_after": null
}
```

## `POST /booking-time/start`

Start somebody’s timer on a booking. One that runs already is stopped first. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:write`, or a person whose role allows `booking-time.use`.
- **Answers:** 201 with [BookingTime](/docs/developers/rest/shapes#bookingtime).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`StartBookingTimerBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | The booking. |
| `staff_id` | whole number |  | Whose time. Left out, the person who asks; a key has to say. |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` |  | What was done. Left out when starting, it is guessed from where the booking stands. |

```http
POST /api/v1/booking-time/start
{ "booking_id": 26, "staff_id": 1, "work": "prep" }
```

201 Created

```json
{
  "id": 1,
  "booking_id": 26,
  "staff_id": 1,
  "work": "prep",
  "how": "timer",
  "started_at": "2026-12-10T17:00:00.000Z",
  "ended_at": null,
  "seconds": null,
  "note": "",
  "forgotten": false
}
```

## `POST /booking-time/stop`

Stop somebody’s timer. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:write`, or a person whose role allows `booking-time.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`StopBookingTimerBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number |  | Whose time. Left out, the person who asks; a key has to say. |
| `note` | text |  | Anything worth saying. At most 200 characters. |

```http
POST /api/v1/booking-time/stop
{ "staff_id": 1 }
```

200 OK

```json
{ "message": "Stopped after a few seconds, so it isn’t counted." }
```

## `POST /booking-time`

Write down staff time on a booking. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:write`, or a person whose role allows `booking-time.use`.
- **Answers:** 201 with [BookingTime](/docs/developers/rest/shapes#bookingtime).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddBookingTimeBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | The booking. |
| `staff_id` | whole number |  | Whose time. Left out, the person who asks; a key has to say. |
| `minutes` | whole number | yes | How many minutes. 0 says that it took no time. 0 to 1440. |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` |  | What was done. Left out when starting, it is guessed from where the booking stands. |
| `day` | day | yes | The day it was worked. |
| `note` | text |  | Anything worth saying. At most 200 characters. |
| `really_that_long` | yes or no |  | It really was that long: needed when it makes more than 12 hours in one day for one person. |

```http
POST /api/v1/booking-time
{ "booking_id": 26, "staff_id": 1, "minutes": 35, "work": "prep", "day": "2026-12-10" }
```

201 Created

```json
{
  "id": 1,
  "booking_id": 26,
  "staff_id": 1,
  "work": "prep",
  "how": "typed",
  "started_at": "2026-12-10T17:00:00.000Z",
  "ended_at": "2026-12-10T17:00:00.000Z",
  "seconds": 2100,
  "note": "",
  "forgotten": false
}
```

## `PATCH /booking-time/{id}`

Put right how long something took. An estimate from scans, or a timer nobody stopped, becomes time somebody wrote down. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:write`, or a person whose role allows `booking-time.use`.
- **Answers:** 200 with [BookingTime](/docs/developers/rest/shapes#bookingtime).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The time. |

The body (`ChangeBookingTimeBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `minutes` | whole number | yes | How many minutes. 0 says that it took no time. 0 to 1440. |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` |  | What was done. Left out when starting, it is guessed from where the booking stands. |
| `note` | text |  | Anything worth saying. At most 200 characters. |
| `really_that_long` | yes or no |  | It really was that long: needed when it makes more than 12 hours in one day for one person. |

```http
PATCH /api/v1/booking-time/1
{ "minutes": 40, "note": "Two lenses swapped" }
```

200 OK

```json
{
  "id": 1,
  "booking_id": 26,
  "staff_id": 1,
  "work": "prep",
  "how": "typed",
  "started_at": "2026-12-10T17:00:00.000Z",
  "ended_at": "2026-12-10T17:00:00.000Z",
  "seconds": 2400,
  "note": "Two lenses swapped",
  "forgotten": false
}
```

## `DELETE /booking-time/{id}`

Take staff time off a booking. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time:write`, or a person whose role allows `booking-time.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The time. |

```http
DELETE /api/v1/booking-time/1
```

200 OK

```json
{ "message": "Taken off." }
```

## `POST /staff-costs`

Say what somebody costs. Without `pay_cents` their cost is taken away. Time from before keeps the cost it had, unless `past_too` is true. 404 `not_installed` while the Time on bookings plugin isn’t installed.

- **Needs:** A key with `booking-time-costs:write`, or a person whose role allows `booking-time.costs`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`SetStaffCostBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes | Who. |
| `per` | `hour`, `year` |  | What the pay is for. An hour when left out. |
| `pay_cents` | whole number |  | The pay, in whole cents. |
| `year_hours` | whole number |  | Hours they work in a year, for pay by the year. 1 to 8784. |
| `extra_percent` | whole number |  | What comes on top of the pay. 0 to 300. |
| `past_too` | yes or no |  | Their time from before takes it too. |

```http
POST /api/v1/staff-costs
{ "staff_id": 1, "pay_cents": 2400, "extra_percent": 18 }
```

200 OK

```json
{ "message": "Saved for Sam Rivera: $28.32 an hour." }
```
