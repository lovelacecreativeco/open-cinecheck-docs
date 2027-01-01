---
title: "Audits"
description: "Added by the Inventory audits plugin: counting what is on the shelf, once or regularly."
sidebar_position: 36
---

Added by the Inventory audits plugin: counting what is on the shelf, once or regularly.

## `GET /audits`

List audits. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:read`, or a person whose role allows `audits.use`.
- **Answers:** 200 with a list of [Audit](/docs/developers/rest/shapes#audit).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `open`, `closed` |  | Only these. |

```http
GET /api/v1/audits?status=closed
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "what": "Everything",
      "scope": "all",
      "scope_id": null,
      "location_id": null,
      "status": "closed",
      "started_at": "2026-12-10T17:00:00.000Z",
      "closed_at": "2026-12-10T17:00:00.000Z",
      "second_look_of": null,
      "plan_id": null
    }
  ],
  "next_after": null
}
```

## `GET /audits/{id}`

One audit. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:read`, or a person whose role allows `audits.use`.
- **Answers:** 200 with [Audit](/docs/developers/rest/shapes#audit).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The audit. |

```http
GET /api/v1/audits/2
```

200 OK

```json
{
  "id": 2,
  "what": "Everything",
  "scope": "all",
  "scope_id": null,
  "location_id": null,
  "status": "closed",
  "started_at": "2026-12-10T17:00:00.000Z",
  "closed_at": "2026-12-10T17:00:00.000Z",
  "second_look_of": null,
  "plan_id": null
}
```

## `GET /audit-results`

What closed audits found. Written down when an audit closes, and never changed. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:read`, or a person whose role allows `audits.use`.
- **Answers:** 200 with a list of [AuditResult](/docs/developers/rest/shapes#auditresult).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `audit_id` | whole number |  | Only of this audit. |
| `state` | `found`, `missing`, `away`, `unexpected` |  | Only these. |

```http
GET /api/v1/audit-results?audit_id=2&limit=2
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "audit_id": 2,
      "item_id": 19,
      "code": "AA1019",
      "model": "LED panel kit",
      "kit": null,
      "location": "Shelf A3",
      "state": "found",
      "booking_id": null
    },
    {
      "id": 2,
      "audit_id": 2,
      "item_id": 7,
      "code": "AA1007",
      "model": "C-stand",
      "kit": null,
      "location": null,
      "state": "missing",
      "booking_id": null
    }
  ],
  "next_after": 2
}
```

## `GET /audit-plans`

What is counted regularly. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:read`, or a person whose role allows `audits.use`.
- **Answers:** 200 with a list of [AuditPlan](/docs/developers/rest/shapes#auditplan).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/audit-plans
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "what": "Model: LED panel kit",
      "scope": "model",
      "scope_id": 3,
      "location_id": null,
      "every": "quarter",
      "next_on": "2026-12-10"
    }
  ],
  "next_after": null
}
```

## `POST /audits`

Start an audit. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:write`, or a person whose role allows `audits.use`.
- **Answers:** 201 with [Audit](/docs/developers/rest/shapes#audit).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`StartAuditBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `scope` | text | yes | `all:0` for everything, or `category:`, `model:` or `kit:` and its id. At most 40 characters. |
| `location_id` | whole number |  | Only what lives there. |

```http
POST /api/v1/audits
{ "scope": "all:0" }
```

201 Created

```json
{
  "id": 2,
  "what": "Everything",
  "scope": "all",
  "scope_id": null,
  "location_id": null,
  "status": "open",
  "started_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "second_look_of": null,
  "plan_id": null
}
```

## `POST /audits/{id}/scan`

Scan one label into an audit. Scanning one twice counts once. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:write`, or a person whose role allows `audits.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The audit. |

The body (`ScanIntoAuditBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | What the label says. At most 200 characters. |

```http
POST /api/v1/audits/2/scan
{ "code": "AA1019" }
```

200 OK

```json
{ "message": "Found: LED panel kit (AA1019)." }
```

## `POST /audits/{id}/close`

Close an audit. What it found is written down and stays as it is then. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:write`, or a person whose role allows `audits.use`.
- **Answers:** 200 with [Audit](/docs/developers/rest/shapes#audit).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The audit. |

```http
POST /api/v1/audits/2/close
```

200 OK

```json
{
  "id": 2,
  "what": "Everything",
  "scope": "all",
  "scope_id": null,
  "location_id": null,
  "status": "closed",
  "started_at": "2026-12-10T17:00:00.000Z",
  "closed_at": "2026-12-10T17:00:00.000Z",
  "second_look_of": null,
  "plan_id": null
}
```

## `POST /audit-plans`

Count something regularly. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:write`, or a person whose role allows `audits.use`.
- **Answers:** 201 with [AuditPlan](/docs/developers/rest/shapes#auditplan).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PlanAuditBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `scope` | text | yes | `all:0` for everything, or `category:`, `model:` or `kit:` and its id. At most 40 characters. |
| `location_id` | whole number |  | Only what lives there. |
| `every` | `week`, `two_weeks`, `month`, `quarter`, `half`, `year` | yes |  |
| `first_on` | day | yes | Today or a day ahead. |

```http
POST /api/v1/audit-plans
{ "scope": "model:3", "every": "quarter", "first_on": "2026-12-10" }
```

201 Created

```json
{
  "id": 1,
  "what": "Model: LED panel kit",
  "scope": "model",
  "scope_id": 3,
  "location_id": null,
  "every": "quarter",
  "next_on": "2026-12-10"
}
```

## `POST /audit-plans/{id}/start`

Start a regular audit. The one that is open already, when there is one. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:write`, or a person whose role allows `audits.use`.
- **Answers:** 201 with [Audit](/docs/developers/rest/shapes#audit).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The regular audit. |

```http
POST /api/v1/audit-plans/1/start
```

201 Created

```json
{
  "id": 3,
  "what": "Model: LED panel kit",
  "scope": "model",
  "scope_id": 3,
  "location_id": null,
  "status": "open",
  "started_at": "2026-12-10T17:00:00.000Z",
  "closed_at": null,
  "second_look_of": null,
  "plan_id": 1
}
```

## `POST /audit-plans/{id}/stop`

Stop counting it regularly. 404 `not_installed` while the Inventory audits plugin isn’t installed.

- **Needs:** A key with `audits:write`, or a person whose role allows `audits.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The regular audit. |

```http
POST /api/v1/audit-plans/1/stop
```

200 OK

```json
{ "message": "Stopped. Nothing reminds you of it now." }
```
