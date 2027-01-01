---
title: "Short of gear"
description: "Reserved bookings that can’t be filled any more, because something broke, was lost or came back late."
sidebar_position: 6
---

Reserved bookings that can’t be filled any more, because something broke, was lost or came back late.

## `GET /items/{id}/short-without`

Which bookings would be short without an item. Before one is sold, lent for good or sent away. Nothing changes.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [ShortWithout](/docs/developers/rest/shapes#shortwithout).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

```http
GET /api/v1/items/32/short-without
```

200 OK

```json
{
  "bookings": [
    {
      "booking_id": 24,
      "borrower": "Ada Park",
      "gear": "LED panel kit",
      "needs": 12,
      "free": 11,
      "pickup_at": "2027-03-04T01:00:00.000Z",
      "return_at": "2027-03-05T01:00:00.000Z"
    }
  ]
}
```

## `GET /shortages`

What reserved bookings are short of. Each line that can’t be filled with what there is: something is lost, in maintenance or not back yet. Looked at now, by pickup. `soon` is a pickup within a day.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [Shortages](/docs/developers/rest/shapes#shortages).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/shortages
```

200 OK

```json
{
  "shortages": [
    {
      "booking_id": 24,
      "borrower_id": 2,
      "borrower": "Ada Park",
      "gear": "LED panel kit",
      "model_id": 3,
      "option_id": null,
      "kit_model_id": null,
      "needs": 12,
      "free": 11,
      "pickup_at": "2027-03-04T01:00:00.000Z",
      "return_at": "2027-03-05T01:00:00.000Z",
      "soon": false
    }
  ]
}
```

## `GET /bookings/{id}/short`

What a booking is short of, and what would work. For each thing short: gear like it that is free then, and when there would be enough. Nothing short: both lists are empty.

- **Needs:** A key with `bookings:read`, or a person signed in from an app.
- **Answers:** 200 with [WaysOut](/docs/developers/rest/shapes#waysout).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

```http
GET /api/v1/bookings/24/short
```

200 OK

```json
{
  "shortages": [
    {
      "booking_id": 24,
      "borrower_id": 2,
      "borrower": "Ada Park",
      "gear": "LED panel kit",
      "model_id": 3,
      "option_id": null,
      "kit_model_id": null,
      "needs": 12,
      "free": 11,
      "pickup_at": "2027-03-04T01:00:00.000Z",
      "return_at": "2027-03-05T01:00:00.000Z",
      "soon": false
    }
  ],
  "instead": [{ "name": "LED panel kit", "like": [], "next": null }]
}
```
