---
title: "What is owed for gear"
description: "Added by the Incidents and repairs plugin. It writes down money, it never takes any."
sidebar_position: 55
---

Added by the Incidents and repairs plugin. It writes down money, it never takes any.

## `GET /owed`

What is owed for lost and damaged gear. From Incidents and repairs (404 while it isn’t installed). At most 200, the newest first.

- **Needs:** A key with `owed:read`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [OwedList](/docs/developers/rest/shapes#owedlist).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | text |  | `owed` for what is still owed, `settled` for what is settled. Both when left out. |
| `borrower_id` | whole number |  | Only one person’s. |

```http
GET /api/v1/owed?status=settled
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "incident_id": 1,
      "borrower_id": 1,
      "gear": "Cinema camera body (AA1001)",
      "amount_cents": 32000,
      "paid_cents": 0,
      "left_cents": 0,
      "due_on": "2027-02-01",
      "note": "One clip-on light",
      "settled": "turned_up",
      "settled_at": "2026-12-10T17:00:00.000Z",
      "reason": "",
      "created_at": "2026-12-10T17:00:00.000Z"
    }
  ]
}
```

## `POST /incidents/{id}/owed`

Write down who pays for an incident. One an incident: sent again while it is still owed, it changes it. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `owed:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Owed](/docs/developers/rest/shapes#owed).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The incident. |

The body (`NewOwed`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes | Who pays. |
| `amount_cents` | whole number | yes |  |
| `due_on` | day |  |  |
| `note` | text |  | They may read it in an email. At most 500 characters. |

```http
POST /api/v1/incidents/1/owed
{ "borrower_id": 1, "amount_cents": 32000, "due_on": "2027-02-01", "note": "One clip-on light" }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 1,
  "borrower_id": 1,
  "gear": "Cinema camera body (AA1001)",
  "amount_cents": 32000,
  "paid_cents": 0,
  "left_cents": 32000,
  "due_on": "2027-02-01",
  "note": "One clip-on light",
  "settled": null,
  "settled_at": null,
  "reason": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /owed/{id}/payments`

Record a payment for gear. It takes no money: it writes down that somebody paid. The last of it settles the debt. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `owed:write`, or a person whose role allows `incidents.use`.
- **Answers:** 200 with [Owed](/docs/developers/rest/shapes#owed).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | What is owed: the `id` from the list. |

The body (`OwedPayment`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cents` | whole number | yes | All of what is left, or a part. |
| `how` | `cash`, `check`, `card`, `transfer`, `other` |  | `other` when left out. |

```http
POST /api/v1/owed/1/payments
{ "cents": 12000, "how": "card" }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 1,
  "borrower_id": 1,
  "gear": "Cinema camera body (AA1001)",
  "amount_cents": 32000,
  "paid_cents": 12000,
  "left_cents": 20000,
  "due_on": "2027-02-01",
  "note": "One clip-on light",
  "settled": null,
  "settled_at": null,
  "reason": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

**More than is left**

```http
POST /api/v1/owed/1/payments
{ "cents": 90000 }
```

422 undefined

```json
{ "error": { "code": "invalid", "message": "Only $200.00 is still owed.", "field": "cents" } }
```

## `POST /owed/{id}/settle`

Settle what is owed without a payment. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `owed:manage`, or a person whose role allows `incidents.admin`.
- **Answers:** 200 with [Owed](/docs/developers/rest/shapes#owed).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | What is owed: the `id` from the list. |

The body (`OwedEnd`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `how` | `replaced`, `waived`, `turned_up` | yes |  |
| `reason` | text |  | What they brought, or why it is let go: needed for those two. At most 500 characters. |

```http
POST /api/v1/owed/1/settle
{ "how": "turned_up" }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 1,
  "borrower_id": 1,
  "gear": "Cinema camera body (AA1001)",
  "amount_cents": 32000,
  "paid_cents": 12000,
  "left_cents": 0,
  "due_on": "2027-02-01",
  "note": "One clip-on light",
  "settled": "turned_up",
  "settled_at": "2026-12-10T17:00:00.000Z",
  "reason": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /owed/{id}/give-back`

Record money given back for gear. The gear turned up, or a payment was typed by mistake. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `owed:manage`, or a person whose role allows `incidents.admin`.
- **Answers:** 200 with [Owed](/docs/developers/rest/shapes#owed).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | What is owed: the `id` from the list. |

The body (`OwedBack`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cents` | whole number | yes |  |
| `how` | `cash`, `check`, `card`, `transfer`, `other` |  |  |
| `why` | `turned_up`, `mistake` | yes |  |

```http
POST /api/v1/owed/1/give-back
{ "cents": 12000, "how": "card", "why": "turned_up" }
```

200 OK

```json
{
  "id": 1,
  "incident_id": 1,
  "borrower_id": 1,
  "gear": "Cinema camera body (AA1001)",
  "amount_cents": 32000,
  "paid_cents": 0,
  "left_cents": 0,
  "due_on": "2027-02-01",
  "note": "One clip-on light",
  "settled": "turned_up",
  "settled_at": "2026-12-10T17:00:00.000Z",
  "reason": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /owed/{id}/reopen`

Open again what was settled by mistake. 404 `not_installed` while the Incidents and repairs plugin isn’t installed.

- **Needs:** A key with `owed:manage`, or a person whose role allows `incidents.admin`.
- **Answers:** 200 with [Owed](/docs/developers/rest/shapes#owed).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | What is owed: the `id` from the list. |

```http
POST /api/v1/owed/1/reopen
```

200 OK

```json
{
  "id": 1,
  "incident_id": 1,
  "borrower_id": 1,
  "gear": "Cinema camera body (AA1001)",
  "amount_cents": 32000,
  "paid_cents": 12000,
  "left_cents": 20000,
  "due_on": "2027-02-01",
  "note": "One clip-on light",
  "settled": null,
  "settled_at": null,
  "reason": "",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```
