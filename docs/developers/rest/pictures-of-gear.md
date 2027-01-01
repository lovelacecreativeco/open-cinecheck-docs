---
title: "Pictures of gear"
description: "A model’s and a kit model’s, by the same rules, and those asked for by a link."
sidebar_position: 11
---

A model’s and a kit model’s, by the same rules, and those asked for by a link.

## `GET /models/{id}/pictures`

A model’s pictures. All of them, the main one first.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

```http
GET /api/v1/models/1/pictures
```

200 OK

```json
{
  "pictures": [
    {
      "id": 2,
      "url": "https://gear.example.org/pictures/2-9fe7a36a77ca7562.jpg",
      "alt": "Cinema camera body (sample picture, drawn)",
      "width": 960,
      "height": 720,
      "from": "",
      "from_url": ""
    }
  ]
}
```

## `POST /models/{id}/pictures`

Add a picture to a model. By the rules of its page: a JPEG, PNG or WebP up to 3 MB, at most 8 of them, with words that say what it shows. The first one is the main picture. What a camera hides in a photo (the place, the phone) is taken out.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

The body (`NewPicture`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `picture` | text | yes | The file’s bytes as base64. The body may be up to 4.5 MB here. |
| `shows` | text | yes | What it shows, for people who can’t see it. At most 250 characters. |
| `from` | text |  | The web address of the page it came from. Kept beside it for staff. At most 2000 characters. |

```http
POST /api/v1/models/1/pictures
{
  "picture": "iVBORw0KGgoAAAANSUhEUg…",
  "shows": "The camera from the side, with its top handle",
  "from": "https://example.com/camera"
}
```

201 Created

```json
{
  "pictures": [
    {
      "id": 2,
      "url": "https://gear.example.org/pictures/2-9fe7a36a77ca7562.jpg",
      "alt": "Cinema camera body (sample picture, drawn)",
      "width": 960,
      "height": 720,
      "from": "",
      "from_url": ""
    },
    {
      "id": 6,
      "url": "https://gear.example.org/pictures/6-5d69124d4b333a0d.png",
      "alt": "The camera from the side, with its top handle",
      "width": 640,
      "height": 480,
      "from": "example.com",
      "from_url": "https://example.com/camera"
    }
  ]
}
```

## `PATCH /models/{id}/pictures`

Choose a model’s main picture.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

The body (`MainPicture`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `main` | whole number | yes | The id of the picture to put first. |

```http
PATCH /api/v1/models/1/pictures
{ "main": 6 }
```

200 OK

```json
{
  "pictures": [
    {
      "id": 6,
      "url": "https://gear.example.org/pictures/6-5d69124d4b333a0d.png",
      "alt": "The camera from the side, with its top handle",
      "width": 640,
      "height": 480,
      "from": "example.com",
      "from_url": "https://example.com/camera"
    },
    {
      "id": 2,
      "url": "https://gear.example.org/pictures/2-9fe7a36a77ca7562.jpg",
      "alt": "Cinema camera body (sample picture, drawn)",
      "width": 960,
      "height": 720,
      "from": "",
      "from_url": ""
    }
  ]
}
```

## `DELETE /models/{id}/pictures`

Take a picture off a model.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |
| `picture` | whole number | yes | The picture’s id. |

```http
DELETE /api/v1/models/1/pictures?picture=6
```

200 OK

```json
{
  "pictures": [
    {
      "id": 2,
      "url": "https://gear.example.org/pictures/2-9fe7a36a77ca7562.jpg",
      "alt": "Cinema camera body (sample picture, drawn)",
      "width": 960,
      "height": 720,
      "from": "",
      "from_url": ""
    }
  ]
}
```

## `GET /picture-sites`

The sites pictures may come from. A picture given by its link is fetched only from these. `example.com` covers every address under it. Empty means none is fetched.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [PictureSites](/docs/developers/rest/shapes#picturesites).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/picture-sites
```

200 OK

```json
{ "sites": ["example.com"] }
```

## `PATCH /picture-sites`

Set the sites pictures may come from. The whole list, up to 200: what isn’t in it is taken off. Links that waited for a site now on it are fetched. Pictures already here stay.

- **Needs:** A key with `pictures:sites`, or a person whose role allows `settings`.
- **Answers:** 200 with [PictureSites](/docs/developers/rest/shapes#picturesites).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PictureSites`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `sites` | list of text | yes | Names like `example.com`. At most 200. |

```http
PATCH /api/v1/picture-sites
{ "sites": ["example.com"] }
```

200 OK

```json
{ "sites": ["example.com"] }
```

## `GET /picture-links`

Pictures asked for by their links. Newest first, and what became of each. One that is `waiting` with `site_allowed` false waits until its site is allowed.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [PictureLinks](/docs/developers/rest/shapes#picturelinks).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `state` | `waiting`, `done`, `failed` |  | Only these. |
| `limit` | whole number |  | How many, 1 to 200. 50 when left out. |
| `before` | whole number |  | Only older than this id, for the next page. |

```http
GET /api/v1/picture-links?limit=5
```

200 OK

```json
{
  "links": [
    {
      "id": 1,
      "model_id": 1,
      "kit_model_id": null,
      "name": "Cinema camera body",
      "url": "https://images.example.com/camera-side.jpg",
      "site": "images.example.com",
      "state": "waiting",
      "why": "",
      "created_at": "2026-12-10T17:00:00.000Z",
      "site_allowed": true
    }
  ],
  "next_before": null
}
```

## `POST /picture-links`

Ask for a picture by its link. Of a model or a kit model. It is fetched in the background, by the rules of the model’s page, once its site is allowed: ask `/picture-links` how it went. `link` is null when it has that one already.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [NewLink](/docs/developers/rest/shapes#newlink).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewPictureLink`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `url` | text | yes | The picture’s own address, https. At most 2000 characters. |
| `model_id` | whole number |  | The model. Give this or `kit_model_id`. |
| `kit_model_id` | whole number |  | The kit model. |

```http
POST /api/v1/picture-links
{ "url": "https://images.example.com/camera-side.jpg", "model_id": 1 }
```

201 Created

```json
{ "link": 1 }
```

## `POST /picture-links/{id}/retry`

Try a link that failed again.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [NewLink](/docs/developers/rest/shapes#newlink).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The link. |

```http
POST /api/v1/picture-links/1/retry
```

200 OK

```json
{ "link": 1 }
```

## `DELETE /picture-links/{id}`

Give up on a link. One that waits or failed. A picture that came by a link is taken off its model instead.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [NewLink](/docs/developers/rest/shapes#newlink).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The link. |

```http
DELETE /api/v1/picture-links/1
```

200 OK

```json
{ "link": 1 }
```

## `GET /kit-models/{id}/pictures`

A kit model’s pictures. All of them, the main one first.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

```http
GET /api/v1/kit-models/1/pictures
```

200 OK

```json
{
  "pictures": [
    {
      "id": 6,
      "url": "https://gear.example.org/pictures/6-5d69124d4b333a0d.png",
      "alt": "The case, open",
      "width": 640,
      "height": 480,
      "from": "",
      "from_url": ""
    }
  ]
}
```

## `POST /kit-models/{id}/pictures`

Add a picture to a kit model. By the rules of its page: a JPEG, PNG or WebP up to 3 MB, at most 8 of them, with words that say what it shows. The first one is the main picture. What a camera hides in a photo (the place, the phone) is taken out.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

The body (`NewPicture`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `picture` | text | yes | The file’s bytes as base64. The body may be up to 4.5 MB here. |
| `shows` | text | yes | What it shows, for people who can’t see it. At most 250 characters. |
| `from` | text |  | The web address of the page it came from. Kept beside it for staff. At most 2000 characters. |

```http
POST /api/v1/kit-models/1/pictures
{ "picture": "iVBORw0KGgoAAAANSUhEUg…", "shows": "The case, open" }
```

201 Created

```json
{
  "pictures": [
    {
      "id": 6,
      "url": "https://gear.example.org/pictures/6-5d69124d4b333a0d.png",
      "alt": "The case, open",
      "width": 640,
      "height": 480,
      "from": "",
      "from_url": ""
    }
  ]
}
```

## `PATCH /kit-models/{id}/pictures`

Choose a kit model’s main picture.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

The body (`MainPicture`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `main` | whole number | yes | The id of the picture to put first. |

```http
PATCH /api/v1/kit-models/1/pictures
{ "main": 6 }
```

200 OK

```json
{
  "pictures": [
    {
      "id": 6,
      "url": "https://gear.example.org/pictures/6-5d69124d4b333a0d.png",
      "alt": "The case, open",
      "width": 640,
      "height": 480,
      "from": "",
      "from_url": ""
    }
  ]
}
```

## `DELETE /kit-models/{id}/pictures`

Take a picture off a kit model.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Pictures](/docs/developers/rest/shapes#pictures).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |
| `picture` | whole number | yes | The picture’s id. |

```http
DELETE /api/v1/kit-models/1/pictures?picture=6
```

200 OK

```json
{ "pictures": [] }
```
