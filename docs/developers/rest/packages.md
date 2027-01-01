---
title: "Packages"
description: "Added by the Packages plugin: gear that goes out together, put on a booking in one go."
sidebar_position: 16
---

Added by the Packages plugin: gear that goes out together, put on a booking in one go.

## `GET /packages`

List packages. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:read`, or a person whose role allows `packages.use`.
- **Answers:** 200 with a list of [Package](/docs/developers/rest/shapes#package).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/packages
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Two-light interview",
      "words": "",
      "day_cents": 9500,
      "online": false,
      "parts": [{ "model_id": 3, "option_id": null, "kit_model_id": null, "qty": 2 }]
    }
  ],
  "next_after": null
}
```

## `GET /packages/{id}`

One package, with its gear. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:read`, or a person whose role allows `packages.use`.
- **Answers:** 200 with [Package](/docs/developers/rest/shapes#package).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The package. |

```http
GET /api/v1/packages/1
```

200 OK

```json
{
  "id": 1,
  "name": "Two-light interview",
  "words": "",
  "day_cents": 9500,
  "online": false,
  "parts": [{ "model_id": 3, "option_id": null, "kit_model_id": null, "qty": 2 }]
}
```

## `POST /packages`

Make a package. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:manage`, or a person whose role allows `packages.admin`.
- **Answers:** 201 with [Package](/docs/developers/rest/shapes#package).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`MakePackageBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `day_cents` | whole number |  | Its own price a day. Left out: what its gear costs. |
| `copy_id` | whole number |  | Start with what is in this package. |

```http
POST /api/v1/packages
{ "name": "Two-light interview", "day_cents": 9500 }
```

201 Created

```json
{
  "id": 1,
  "name": "Two-light interview",
  "words": "",
  "day_cents": 9500,
  "online": false,
  "parts": []
}
```

```http
POST /api/v1/packages
{ "name": "Three-camera live" }
```

201 Created

```json
{
  "id": 2,
  "name": "Three-camera live",
  "words": "",
  "day_cents": null,
  "online": false,
  "parts": []
}
```

## `POST /packages/{id}/gear`

Set how many of something are in a package. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:manage`, or a person whose role allows `packages.admin`.
- **Answers:** 200 with [Package](/docs/developers/rest/shapes#package).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The package. |

The body (`SetPackageGearBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `option_id` | whole number |  | One option of the model. |
| `kit_model_id` | whole number |  |  |
| `qty` | whole number | yes | 1 to 500. |

```http
POST /api/v1/packages/1/gear
{ "model_id": 3, "qty": 2 }
```

200 OK

```json
{
  "id": 1,
  "name": "Two-light interview",
  "words": "",
  "day_cents": 9500,
  "online": false,
  "parts": [{ "model_id": 3, "option_id": null, "kit_model_id": null, "qty": 2 }]
}
```

**A kit in it too**

```http
POST /api/v1/packages/1/gear
{ "kit_model_id": 1, "qty": 1 }
```

200 OK

```json
{
  "id": 1,
  "name": "Two-light interview",
  "words": "",
  "day_cents": 9500,
  "online": false,
  "parts": [
    { "model_id": 3, "option_id": null, "kit_model_id": null, "qty": 2 },
    { "model_id": null, "option_id": null, "kit_model_id": 1, "qty": 1 }
  ]
}
```

```http
POST /api/v1/packages/2/gear
{ "model_id": 3, "qty": 1 }
```

200 OK

```json
{
  "id": 2,
  "name": "Three-camera live",
  "words": "",
  "day_cents": null,
  "online": false,
  "parts": [{ "model_id": 3, "option_id": null, "kit_model_id": null, "qty": 1 }]
}
```

## `POST /packages/{id}/gear/remove`

Take gear out of a package. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:manage`, or a person whose role allows `packages.admin`.
- **Answers:** 200 with [Package](/docs/developers/rest/shapes#package).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The package. |

The body (`TakeOutOfPackageBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `option_id` | whole number |  | One option of the model. |
| `kit_model_id` | whole number |  |  |

```http
POST /api/v1/packages/1/gear/remove
{ "kit_model_id": 1 }
```

200 OK

```json
{
  "id": 1,
  "name": "Two-light interview",
  "words": "",
  "day_cents": 9500,
  "online": false,
  "parts": [{ "model_id": 3, "option_id": null, "kit_model_id": null, "qty": 2 }]
}
```

## `DELETE /packages/{id}`

Remove a package. It can be put back on the Packages page. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:manage`, or a person whose role allows `packages.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The package. |

```http
DELETE /api/v1/packages/1
```

200 OK

```json
{ "message": "Done." }
```

## `POST /bookings/{id}/packages`

Put a package on a booking. All its gear at once, or nothing when some isn’t free. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:write`, or a person whose role allows `packages.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

The body (`AddPackageToBookingBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |
| `qty` | whole number |  | 1 to 500. |

```http
POST /api/v1/bookings/15/packages
{ "package_id": 1, "qty": 1 }
```

200 OK

```json
{ "message": "Added Two-light interview." }
```

## `POST /bookings/{id}/packages/remove`

Take a package off a booking. 404 `not_installed` while the Packages plugin isn’t installed.

- **Needs:** A key with `packages:write`, or a person whose role allows `packages.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The booking. |

The body (`TakePackageOffBookingBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |

```http
POST /api/v1/bookings/15/packages/remove
{ "package_id": 1 }
```

200 OK

```json
{ "message": "Took Two-light interview off. Gear added beside it stays." }
```
