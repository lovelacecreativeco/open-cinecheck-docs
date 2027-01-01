---
title: "Damage and repairs"
description: "Added by the Incidents and repairs plugin."
sidebar_position: 54
---

Added by the Incidents and repairs plugin.

## `GET /incidents`

List incidents. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:read`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with a list of [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `open`, `investigating`, `waiting_repair`, `resolved`, `written_off` |  | Only these. |
| `booking_id` | whole number |  | Only about this booking. |
| `assigned_to` | whole number |  | Only this staff member’s to follow up. |
| `item_id` | whole number |  | Only about this item. |

```http
GET /api/v1/incidents?status=open
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "kind": "loss",
      "status": "open",
      "summary": "Left on location",
      "part": "",
      "item_id": 1,
      "kit_id": null,
      "model_id": null,
      "qty": 1,
      "booking_id": null,
      "borrower_id": 1,
      "reported_at": "2026-12-10T17:00:00.000Z",
      "closed_at": null,
      "assigned_to": null
    },
    {
      "id": 2,
      "kind": "damage",
      "status": "open",
      "summary": "Cracked corner, still lights.",
      "part": "",
      "item_id": 19,
      "kit_id": null,
      "model_id": null,
      "qty": 1,
      "booking_id": 9,
      "borrower_id": 2,
      "reported_at": "2026-12-10T17:00:00.000Z",
      "closed_at": null,
      "assigned_to": null
    }
  ],
  "next_after": null
}
```

## `GET /incidents/{id}`

One incident. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:read`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

```http
GET /api/v1/incidents/2
```

200 OK

```json
{
  "id": 2,
  "kind": "damage",
  "status": "open",
  "summary": "Cracked corner, still lights.",
  "part": "",
  "item_id": 19,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": 9,
  "borrower_id": 2,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": null
}
```

## `GET /repairs`

List repair tickets. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:read`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with a list of [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `open`, `in_progress`, `waiting_parts`, `done`, `cancelled` |  | Only these. |
| `incident_id` | whole number |  | Only this incident’s. |

```http
GET /api/v1/repairs?incident_id=2
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "incident_id": 2,
      "status": "open",
      "repairer": "supplier",
      "repairer_name": "Light Works",
      "estimate_cents": 8500,
      "actual_cents": 7900,
      "parts": "One corner",
      "due_on": "2026-12-15",
      "opened_at": "2026-12-10T17:00:00.000Z",
      "closed_at": null,
      "invoice_id": null,
      "quote_id": null,
      "order": ""
    }
  ],
  "next_after": null
}
```

## `GET /repairs/{id}`

One repair ticket. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:read`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

```http
GET /api/v1/repairs/1
```

200 OK

```json
{
  "id": 1,
  "incident_id": 2,
  "status": "open",
  "repairer": "supplier",
  "repairer_name": "Light Works",
  "estimate_cents": 8500,
  "actual_cents": 7900,
  "parts": "One corner",
  "due_on": "2026-12-15",
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "invoice_id": null,
  "quote_id": null,
  "order": ""
}
```

## `GET /repairs/{id}/pdf`

A repair ticket on paper, to go with the gear. As the page prints it, in `base64`. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:read`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

```http
GET /api/v1/repairs/2/pdf
```

200 OK

```json
{ "filename": "repair-2.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `POST /incidents`

Report damage, a loss or a problem. Name one item, one kit, or counted stock with `model_id` and `qty`. The gear goes out of service until the incident is closed. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 201 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ReportIncidentBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `damage`, `loss`, `problem` | yes |  |
| `summary` | text | yes | What is wrong. Staff only. At most 2000 characters. |
| `part` | text |  | Which part of it, such as HDMI port. At most 80 characters. |
| `item_id` | whole number |  |  |
| `kit_id` | whole number |  |  |
| `model_id` | whole number |  | Counted stock. |
| `qty` | whole number |  | How many, of counted stock. 1 to 100000. |
| `booking_id` | whole number |  | The booking it happened on. |
| `anyway` | yes or no |  | Report it even when that leaves a booking ahead short. Those bookings are flagged. |

```http
POST /api/v1/incidents
{ "kind": "damage", "summary": "Cracked corner, still lights.", "item_id": 19, "booking_id": 9 }
```

201 Created

```json
{
  "id": 2,
  "kind": "damage",
  "status": "open",
  "summary": "Cracked corner, still lights.",
  "part": "",
  "item_id": 19,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": 9,
  "borrower_id": 2,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": null
}
```

## `POST /incidents/{id}/status`

Change an incident’s status. Resolved puts the gear back in service. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`SetIncidentStatusBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `open`, `investigating`, `waiting_repair`, `resolved`, `written_off` | yes |  |

```http
POST /api/v1/incidents/2/status
{ "status": "investigating" }
```

200 OK

```json
{
  "id": 2,
  "kind": "damage",
  "status": "investigating",
  "summary": "Cracked corner, still lights.",
  "part": "Frame",
  "item_id": 19,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": 9,
  "borrower_id": 2,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": null
}
```

## `POST /incidents/{id}/part`

Say which part is broken. Empty takes it away. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`SetIncidentPartBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `part` | text |  | Such as HDMI port. The same words each time can be counted. At most 80 characters. |

```http
POST /api/v1/incidents/2/part
{ "part": "Frame" }
```

200 OK

```json
{
  "id": 2,
  "kind": "damage",
  "status": "open",
  "summary": "Cracked corner, still lights.",
  "part": "Frame",
  "item_id": 19,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": 9,
  "borrower_id": 2,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": null
}
```

## `POST /incidents/{id}/notes`

Add a note to an incident. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`AddIncidentNoteBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 2000 characters. |

```http
POST /api/v1/incidents/2/notes
{ "text": "Asked for a price on the frame." }
```

200 OK

```json
{
  "id": 2,
  "kind": "damage",
  "status": "open",
  "summary": "Cracked corner, still lights.",
  "part": "Frame",
  "item_id": 19,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": 9,
  "borrower_id": 2,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": null
}
```

## `POST /incidents/{id}/assign`

Say who follows an incident up. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`AssignIncidentBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number |  | Left out: nobody. |

```http
POST /api/v1/incidents/3/assign
{ "staff_id": 1 }
```

200 OK

```json
{
  "id": 3,
  "kind": "damage",
  "status": "open",
  "summary": "The dimmer sticks.",
  "part": "",
  "item_id": 32,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": null,
  "borrower_id": null,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": 1
}
```

## `POST /incidents/{id}/booking`

Say which booking an incident happened on. Its borrower follows. Left out: it is on none. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Incident](/docs/developers/rest/shapes#incident).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`LinkIncidentBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number |  |  |

```http
POST /api/v1/incidents/3/booking
{ "booking_id": 26 }
```

200 OK

```json
{
  "id": 3,
  "kind": "damage",
  "status": "open",
  "summary": "The dimmer sticks.",
  "part": "",
  "item_id": 32,
  "kit_id": null,
  "model_id": null,
  "qty": 1,
  "booking_id": 26,
  "borrower_id": 2,
  "reported_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "assigned_to": 1
}
```

## `DELETE /incidents/{id}`

Delete an incident opened by mistake. Its gear goes back in service. One with a repair or money on it stays. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:manage`, or a person whose role allows `incidents.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

```http
DELETE /api/v1/incidents/4
```

200 OK

```json
{ "message": "Done." }
```

## `POST /repairs/{id}/quote`

Make a quote from a repair ticket. A draft, to whoever had the gear. Needs Pricing and invoices. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

```http
POST /api/v1/repairs/2/quote
```

200 OK

```json
{
  "id": 2,
  "incident_id": 3,
  "status": "open",
  "repairer": "supplier",
  "repairer_name": "Westside Expendables",
  "estimate_cents": 8500,
  "actual_cents": null,
  "parts": "",
  "due_on": null,
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "invoice_id": null,
  "quote_id": 5,
  "order": ""
}
```

## `POST /repairs/{id}/order`

Make a purchase order from a repair ticket. For a repair a supplier does. Needs a plugin that writes purchase orders. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

```http
POST /api/v1/repairs/2/order
```

200 OK

```json
{
  "id": 2,
  "incident_id": 3,
  "status": "open",
  "repairer": "supplier",
  "repairer_name": "Westside Expendables",
  "estimate_cents": 8500,
  "actual_cents": null,
  "parts": "",
  "due_on": null,
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "invoice_id": null,
  "quote_id": 5,
  "order": "PO-2026-0005"
}
```

## `POST /incidents/{id}/repairs`

Open a repair ticket. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 201 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`OpenRepairBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `repairer` | `in_house`, `supplier` | yes | in_house, or a supplier. |
| `repairer_name` | text |  | Who repairs it. A supplier needs a name. At most 120 characters. |
| `estimate_cents` | whole number |  |  |
| `actual_cents` | whole number |  |  |
| `parts` | text |  | At most 1000 characters. |
| `due_on` | day |  |  |

```http
POST /api/v1/incidents/2/repairs
{
  "repairer": "supplier",
  "repairer_name": "Light Works",
  "estimate_cents": 8500,
  "due_on": "2026-12-15"
}
```

201 Created

```json
{
  "id": 1,
  "incident_id": 2,
  "status": "open",
  "repairer": "supplier",
  "repairer_name": "Light Works",
  "estimate_cents": 8500,
  "actual_cents": null,
  "parts": "",
  "due_on": "2026-12-15",
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "invoice_id": null,
  "quote_id": null,
  "order": ""
}
```

## `PATCH /repairs/{id}`

Change a repair ticket. What you leave out stays as it is. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

The body (`UpdateRepairBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `repairer` | `in_house`, `supplier` |  | in_house, or a supplier. |
| `repairer_name` | text |  | Who repairs it. A supplier needs a name. At most 120 characters. |
| `estimate_cents` | whole number |  |  |
| `actual_cents` | whole number |  |  |
| `parts` | text |  | At most 1000 characters. |
| `due_on` | day |  |  |

```http
PATCH /api/v1/repairs/1
{ "actual_cents": 7900, "parts": "One corner" }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 2,
  "status": "open",
  "repairer": "supplier",
  "repairer_name": "Light Works",
  "estimate_cents": 8500,
  "actual_cents": 7900,
  "parts": "One corner",
  "due_on": "2026-12-15",
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "invoice_id": null,
  "quote_id": null,
  "order": ""
}
```

## `POST /repairs/{id}/status`

Move a repair ticket on. When the last one of an incident is done, the incident is resolved and the gear is back in service. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

The body (`SetRepairStatusBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `open`, `in_progress`, `waiting_parts`, `done`, `cancelled` | yes |  |

```http
POST /api/v1/repairs/1/status
{ "status": "done" }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 2,
  "status": "done",
  "repairer": "supplier",
  "repairer_name": "Light Works",
  "estimate_cents": 8500,
  "actual_cents": 7900,
  "parts": "One corner",
  "due_on": "2026-12-15",
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": "2026-12-10T17:00:00.000Z",
  "invoice_id": 2,
  "quote_id": null,
  "order": ""
}
```

## `POST /repairs/{id}/charge`

Put a repair on the booking’s invoice. On a draft, for somebody to check. Needs Pricing and invoices. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `incidents:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Repair](/docs/developers/rest/shapes#repair).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The repair ticket. |

The body (`ChargeRepairBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number |  | Left out: what the repair cost. |

```http
POST /api/v1/repairs/1/charge
{ "amount_cents": 7900 }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 2,
  "status": "open",
  "repairer": "supplier",
  "repairer_name": "Light Works",
  "estimate_cents": 8500,
  "actual_cents": 7900,
  "parts": "One corner",
  "due_on": "2026-12-15",
  "opened_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "invoice_id": 2,
  "quote_id": null,
  "order": ""
}
```
