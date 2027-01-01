---
title: "Closed days"
description: "Added by the Opening hours and closures plugin."
sidebar_position: 42
---

Added by the Opening hours and closures plugin.

## `GET /closures`

List the days you are closed. 404 `not_installed` while the Opening hours and closures plugin isn’t installed.

- **Needs:** A key with `hours:read`, or a person whose role allows `hours.use`.
- **Answers:** 200 with a list of [Closure](/docs/developers/rest/shapes#closure).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/closures
```

200 OK

```json
{
  "data": [
    { "id": 1, "date": "2027-02-08", "from": null, "to": null, "name": "Stocktake" },
    { "id": 2, "date": "2027-02-08", "from": null, "to": null, "name": "Stocktake" }
  ],
  "next_after": null
}
```

## `POST /closures`

Close on a day. When bookings fall on it, it is refused until you send `anyway`. 404 `not_installed` while the Opening hours and closures plugin isn’t installed.

- **Needs:** A key with `hours:manage`, or a person whose role allows `hours.admin`.
- **Answers:** 201 with [Closure](/docs/developers/rest/shapes#closure).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddClosureBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | day | yes |  |
| `name` | text | yes | Why. At most 80 characters. |
| `from` | text |  | Hours and minutes, like 13:30. Left out: all day. At most 5 characters. |
| `to` | text |  | At most 5 characters. |
| `anyway` | yes or no |  | Close though bookings fall on it. |
| `email` | yes or no |  | Tell the people whose bookings move. |

```http
POST /api/v1/closures
{ "date": "2027-02-08", "name": "Stocktake" }
```

201 Created

```json
{ "id": 2, "date": "2027-02-08", "from": null, "to": null, "name": "Stocktake" }
```

## `DELETE /closures/{id}`

Open again on a day. 404 `not_installed` while the Opening hours and closures plugin isn’t installed.

- **Needs:** A key with `hours:manage`, or a person whose role allows `hours.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The closure. |

```http
DELETE /api/v1/closures/2
```

200 OK

```json
{ "message": "Open again that day." }
```

## `POST /back-in-a-moment`

Say on the home page that you are back in a moment. 404 `not_installed` while the Opening hours and closures plugin isn’t installed.

- **Needs:** A key with `hours:write`, or a person whose role allows `hours.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`BackInAMomentBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `minutes` | `0`, `5`, `10`, `15`, `20`, `30`, `45`, `60` | yes | 0 takes the line away. |

```http
POST /api/v1/back-in-a-moment
{ "minutes": 15 }
```

200 OK

```json
{ "message": "The home page says you’re back at 9:15 AM, while you’re open." }
```
