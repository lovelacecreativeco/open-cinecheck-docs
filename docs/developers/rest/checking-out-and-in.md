---
title: "Checking out and in"
description: "By the code on a label, or by number for counted stock."
sidebar_position: 15
---

By the code on a label, or by number for counted stock.

## `POST /bookings/{id}/check-out`

Check one thing out on a booking. By the code on its label, as the scan page does. One that waits on something (a signature, say) answers 409 with the code `held` and, in `url`, the page where a person finishes it.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkout`.
- **Answers:** 200 with [Scanned](/docs/developers/rest/shapes#scanned).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking it goes out on. |

The body (`Scan`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | The label’s code, like CAM-0012. At most 200 characters. |

```http
POST /api/v1/bookings/2/check-out
{ "code": "AA1020" }
```

200 OK

```json
{
  "message": "Checked out: LED panel kit (AA1020). 1 of 2 out.",
  "booking_id": 2,
  "item_id": null,
  "notes": []
}
```

**Refused, because it is out already**

```http
POST /api/v1/bookings/2/check-out
{ "code": "AA1020" }
```

409 Conflict

```json
{
  "error": { "code": "refused", "message": "LED panel kit (AA1020) is already out on this booking." }
}
```

**The one she keeps**

```http
POST /api/v1/bookings/7/check-out
{ "code": "95NNJS" }
```

200 OK

```json
{
  "message": "Checked out: Field monitor (95NNJS). 1 of 1 out.",
  "booking_id": 7,
  "item_id": null,
  "notes": []
}
```

**Waiting for a signature (the Checkout agreement plugin is installed)**

```http
POST /api/v1/bookings/8/check-out
{ "code": "AA1021" }
```

409 Conflict

```json
{
  "error": {
    "code": "held",
    "message": "Ada Park hasn’t signed the checkout agreement yet.",
    "url": "https://gear.example.org/admin/p/checkout-agreement/sign?booking=8"
  }
}
```

## `POST /bookings/{id}/count-out`

Count pieces out on a booking’s line. For counted stock, which has no labels to scan one by one. The line is one of the booking’s `lines`.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkout`.
- **Answers:** 200 with [Scanned](/docs/developers/rest/shapes#scanned).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking they go out on. |

The body (`CountOut`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |
| `qty` | whole number | yes | 1 to 999. |
| `option_id` | whole number |  | Which option went, on a line that takes any. |

```http
POST /api/v1/bookings/2/count-out
{ "line_id": 4, "qty": 4 }
```

200 OK

```json
{ "message": "Checked out: 4 XLR cable. 6 of 6 out.", "booking_id": 2, "item_id": null }
```

## `POST /check-in`

Check one thing in. By the code on its label, from whichever booking it is out on. A scan kept while offline can be sent later with when it came back (`came_back_at` and `why`).

- **Needs:** A key with `custody:write`, or a person whose role allows `checkin`.
- **Answers:** 200 with [Scanned](/docs/developers/rest/shapes#scanned).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ScanIn`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | The label’s code, like CAM-0012. At most 200 characters. |
| `booking_id` | whole number |  | Only from this booking. |
| `came_back_at` | time |  | When it really came back, up to 48 hours ago. Needs the `custody:backdate` scope, or for a person the permission to record an earlier return. |
| `why` | `app_down`, `drop_off`, `busy`, `missed` |  | With `came_back_at`: why it wasn’t recorded then. |

```http
POST /api/v1/check-in
{ "code": "AA1020" }
```

200 OK

```json
{
  "message": "Checked in: LED panel kit (AA1020) from Ada Park. 6 still out on booking #2.",
  "booking_id": 2,
  "item_id": 20,
  "notes": []
}
```

**Refused, because no label has that code**

```http
POST /api/v1/check-in
{ "code": "NOT-A-LABEL" }
```

409 Conflict

```json
{ "error": { "code": "refused", "message": "No item or kit has the code NOT-A-LABEL." } }
```

## `POST /bookings/{id}/count-in`

Count pieces back in on a booking’s line. How many came back fine, are missing or are damaged. Part of what is out is fine: the rest can come later.

- **Needs:** A key with `custody:write`, or a person whose role allows `checkin`.
- **Answers:** 200 with [Scanned](/docs/developers/rest/shapes#scanned).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking they come back on. |

The body (`CountIn`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |
| `option_id` | whole number |  | Which option came back, when the model has options. |
| `back` | whole number |  | Came back fine. 0 to 999. |
| `missing` | whole number |  | 0 to 999. |
| `damaged` | whole number |  | 0 to 999. |
| `note` | text |  | At most 300 characters. |
| `came_back_at` | time |  | When it really came back, up to 48 hours ago. Needs the `custody:backdate` scope, or for a person the permission to record an earlier return. |
| `why` | `app_down`, `drop_off`, `busy`, `missed` |  | With `came_back_at`: why it wasn’t recorded then. |

```http
POST /api/v1/bookings/2/count-in
{ "line_id": 4, "back": 5, "missing": 1, "note": "One left on set" }
```

200 OK

```json
{
  "message": "Counted in: XLR cable, 5 back, 1 missing. No XLR cable still out. It stays open: 2 booked pieces are still to go out, until it is due back.",
  "booking_id": 2,
  "item_id": null
}
```
