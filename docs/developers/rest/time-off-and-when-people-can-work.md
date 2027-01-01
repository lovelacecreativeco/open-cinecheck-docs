---
title: "Time off and when people can work"
description: "Added by the Staffing schedule plugin."
sidebar_position: 40
---

Added by the Staffing schedule plugin.

## `GET /time-off/balances`

How many days of vacation everybody has left. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:read`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [TimeOffBalances](/docs/developers/rest/shapes#timeoffbalances).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `year` | whole number |  | This year when left out. |

```http
GET /api/v1/time-off/balances?year=2027
```

200 OK

```json
{
  "year": 2027,
  "balances": [
    { "staff_id": 2, "name": "Jo Lind", "has": null, "taken": 3, "asked": 0, "left": null },
    { "staff_id": 1, "name": "Sam Rivera", "has": null, "taken": 0, "asked": 0, "left": null }
  ]
}
```

## `GET /staff/{id}/availability`

When somebody can work. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:read`, or a person whose role allows `staffing.use`.
- **Answers:** 200 with [WorkTimes](/docs/developers/rest/shapes#worktimes).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person on the staff. |

```http
GET /api/v1/staff/2/availability
```

200 OK

```json
{
  "staff_id": 2,
  "times": [
    { "weekday": 1, "start_minute": 540, "end_minute": 1020 },
    { "weekday": 3, "start_minute": 540, "end_minute": 720 }
  ],
  "wish_minutes": 600
}
```

## `POST /staff/{id}/availability`

Say when somebody can work. It takes the place of what they said before. Shifts they have already stay. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [WorkTimes](/docs/developers/rest/shapes#worktimes).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person on the staff. |

The body (`SetWorkTimes`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `times` | list of object | yes | Every time they can work, each week. An empty list: none. At most 100. |
| `times[].weekday` | whole number |  | 1 is Monday, 7 is Sunday. 1 to 7. |
| `times[].start_minute` | whole number |  | Minutes after midnight, in half hours: 540 is 9:00. |
| `times[].end_minute` | whole number |  |  |
| `wish_minutes` | whole number |  | 0 to 4800. |

```http
POST /api/v1/staff/2/availability
{
  "times": [
    { "weekday": 1, "start_minute": 540, "end_minute": 1020 },
    { "weekday": 3, "start_minute": 540, "end_minute": 720 }
  ],
  "wish_minutes": 600
}
```

200 OK

```json
{
  "staff_id": 2,
  "times": [
    { "weekday": 1, "start_minute": 540, "end_minute": 1020 },
    { "weekday": 3, "start_minute": 540, "end_minute": 720 }
  ],
  "wish_minutes": 600
}
```

## `GET /time-off`

List time off. Who is away and who asks to be. For administrators, as the note is. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:read`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with a list of [TimeOff](/docs/developers/rest/shapes#timeoff).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `asked`, `approved`, `declined`, `cancelled` |  | Only these. |
| `staff_id` | whole number |  | Only this person’s. |
| `from` | day |  | Only what goes on to this day or later. |
| `to` | day |  | Only what begins on this day or before. |

```http
GET /api/v1/time-off?status=asked
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "staff_id": 2,
      "name": "Jo Lind",
      "kind": "vacation",
      "from": "2027-01-29",
      "to": "2027-02-02",
      "days": 3,
      "note": "A wedding.",
      "status": "asked",
      "answer": "",
      "asked_at": "2026-12-10T17:00:00.000Z",
      "decided_at": null
    }
  ],
  "next_after": null
}
```

## `GET /time-off/{id}`

One request for time off. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:read`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [TimeOff](/docs/developers/rest/shapes#timeoff).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request for time off. |

```http
GET /api/v1/time-off/1
```

200 OK

```json
{
  "id": 1,
  "staff_id": 2,
  "name": "Jo Lind",
  "kind": "vacation",
  "from": "2027-01-29",
  "to": "2027-02-02",
  "days": 3,
  "note": "A wedding.",
  "status": "approved",
  "answer": "Have a good time.",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /time-off`

Ask for time off. Or write down what was settled: an administrator’s key, with `approved`. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:write`, or a person whose role allows `staffing.use`.
- **Answers:** 201 with [TimeOff](/docs/developers/rest/shapes#timeoff).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AskTimeOffBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number |  | Whose; left out, your own. |
| `from` | day | yes | The first day. |
| `to` | day |  | The last day; left out, one day. |
| `kind` | `vacation`, `sick`, `personal`, `school`, `other` |  | What for. |
| `note` | text |  | At most 300 characters. |
| `approved` | yes or no |  | Approve it now. |

```http
POST /api/v1/time-off
{
  "staff_id": 2,
  "kind": "vacation",
  "from": "2027-01-29",
  "to": "2027-02-02",
  "note": "A wedding."
}
```

201 Created

```json
{
  "id": 1,
  "staff_id": 2,
  "name": "Jo Lind",
  "kind": "vacation",
  "from": "2027-01-29",
  "to": "2027-02-02",
  "days": 3,
  "note": "A wedding.",
  "status": "asked",
  "answer": "",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

**Another**

```http
POST /api/v1/time-off
{ "staff_id": 2, "kind": "personal", "from": "2027-02-07" }
```

201 Created

```json
{
  "id": 2,
  "staff_id": 2,
  "name": "Jo Lind",
  "kind": "personal",
  "from": "2027-02-07",
  "to": "2027-02-07",
  "days": 0,
  "note": "",
  "status": "asked",
  "answer": "",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `POST /time-off/{id}/approve`

Approve time off. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [TimeOff](/docs/developers/rest/shapes#timeoff).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request. |

The body (`ApproveTimeOffBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answer` | text |  | A few words to them. At most 300 characters. |

```http
POST /api/v1/time-off/1/approve
{ "answer": "Have a good time." }
```

200 OK

```json
{
  "id": 1,
  "staff_id": 2,
  "name": "Jo Lind",
  "kind": "vacation",
  "from": "2027-01-29",
  "to": "2027-02-02",
  "days": 3,
  "note": "A wedding.",
  "status": "approved",
  "answer": "Have a good time.",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /time-off/{id}/decline`

Decline time off. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [TimeOff](/docs/developers/rest/shapes#timeoff).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request. |

The body (`DeclineTimeOffBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answer` | text |  | A few words to them. At most 300 characters. |

```http
POST /api/v1/time-off/2/decline
{ "answer": "We count stock that day." }
```

200 OK

```json
{
  "id": 2,
  "staff_id": 2,
  "name": "Jo Lind",
  "kind": "personal",
  "from": "2027-02-07",
  "to": "2027-02-07",
  "days": 0,
  "note": "",
  "status": "declined",
  "answer": "We count stock that day.",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /time-off/{id}/cancel`

Take time off back. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `time-off:write`, or a person whose role allows `staffing.use`.
- **Answers:** 200 with [TimeOff](/docs/developers/rest/shapes#timeoff).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The request. |

```http
POST /api/v1/time-off/1/cancel
```

200 OK

```json
{
  "id": 1,
  "staff_id": 2,
  "name": "Jo Lind",
  "kind": "vacation",
  "from": "2027-01-29",
  "to": "2027-02-02",
  "days": 3,
  "note": "A wedding.",
  "status": "cancelled",
  "answer": "Have a good time.",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "decided_at": "2026-12-10T17:00:00.000Z"
}
```
