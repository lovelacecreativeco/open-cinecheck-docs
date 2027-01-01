---
title: "The staffing schedule"
description: "Added by the Staffing schedule plugin: shifts that repeat each week."
sidebar_position: 41
---

Added by the Staffing schedule plugin: shifts that repeat each week.

## `GET /schedule`

List the published schedule. It repeats each week. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:read`, or a person whose role allows `staffing.use`.
- **Answers:** 200 with a list of [ScheduledShift](/docs/developers/rest/shapes#scheduledshift).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `staff_id` | whole number |  | Only this person’s. |

```http
GET /api/v1/schedule
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "staff_id": 1,
      "place": "counter",
      "weekday": 2,
      "start_minute": 540,
      "end_minute": 780
    }
  ],
  "next_after": null
}
```

## `POST /schedule`

Put a shift on the schedule. A draft until the schedule is published. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddScheduledShiftBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes |  |
| `place` | text | yes | The place’s key: counter, or a lab’s. At most 20 characters. |
| `weekday` | whole number | yes | 1 is Monday, 7 is Sunday. 1 to 7. |
| `start_minute` | whole number | yes | Minutes after midnight, in half hours: 540 is 9:00. 0 to 1440. |
| `end_minute` | whole number | yes | Minutes after midnight, in half hours: 540 is 9:00. 0 to 1440. |

```http
POST /api/v1/schedule
{ "staff_id": 1, "place": "counter", "weekday": 2, "start_minute": 540, "end_minute": 780 }
```

200 OK

```json
{
  "message": "Added: Sam Rivera, Tuesday 9:00 am to 1:00 pm, The counter. Sam Rivera hasn’t said they’re available for all of 9:00 am to 1:00 pm."
}
```

## `DELETE /schedule/{id}`

Take a shift off the schedule. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The shift. |

```http
DELETE /api/v1/schedule/1
```

200 OK

```json
{ "message": "Removed." }
```

## `POST /schedule/{id}/give`

Give a shift to somebody else. Refused when they work somewhere else then, or have too many hours. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The shift. |

The body (`MoveScheduledShiftBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes | Who takes it. |

```http
POST /api/v1/schedule/1/give
{ "staff_id": 2 }
```

200 OK

```json
{ "message": "Jo Lind works Monday 10:00 am to 12:00 pm now, not Sam Rivera." }
```

## `POST /schedule/publish`

Publish the schedule. Everyone sees their shifts. 404 `not_installed` while the Staffing schedule plugin isn’t installed.

- **Needs:** A key with `schedule:manage`, or a person whose role allows `staffing.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

```http
POST /api/v1/schedule/publish
```

200 OK

```json
{ "message": "Published. 1 new shift is on their “Your shifts” now." }
```
