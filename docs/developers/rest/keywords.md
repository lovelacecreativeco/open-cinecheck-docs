---
title: "Keywords"
description: "Added by the Keywords plugin: your own words, on any record."
sidebar_position: 18
---

Added by the Keywords plugin: your own words, on any record.

## `GET /keywords`

List keywords. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:read`, or a person whose role allows `keywords.use`.
- **Answers:** 200 with a list of [Keyword](/docs/developers/rest/shapes#keyword).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `set` | text |  | Only this set’s. |

```http
GET /api/v1/keywords
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Needs two people",
      "set": "Handling",
      "note": "Over 25 kg.",
      "uses": 1,
      "created_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /keywords/{id}`

One keyword. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:read`, or a person whose role allows `keywords.use`.
- **Answers:** 200 with [Keyword](/docs/developers/rest/shapes#keyword).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The keyword. |

```http
GET /api/v1/keywords/1
```

200 OK

```json
{
  "id": 1,
  "name": "Two people to lift",
  "set": "Handling",
  "note": "Over 25 kg.",
  "uses": 1,
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /keyword-uses`

What has a keyword, or which keywords a record has. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:read`, or a person whose role allows `keywords.use`.
- **Answers:** 200 with a list of [KeywordUse](/docs/developers/rest/shapes#keyworduse).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `keyword_id` | whole number |  | Only this keyword’s records. |
| `about_kind` | text |  | Only this kind of record: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. |
| `about_id` | whole number |  | Only the record with this id. Use it with `about_kind`. |

```http
GET /api/v1/keyword-uses?about_kind=item&about_id=19
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "keyword_id": 1,
      "keyword": "Needs two people",
      "about_kind": "item",
      "about_id": 19,
      "put_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `POST /keywords`

Make a keyword. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:write`, or a person whose role allows `keywords.use`.
- **Answers:** 201 with [Keyword](/docs/developers/rest/shapes#keyword).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddKeywordBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | The word. At most 40 characters. |
| `set` | text |  | The set it belongs to. A new name makes a new set. At most 40 characters. |
| `note` | text |  | What it means. At most 200 characters. |

```http
POST /api/v1/keywords
{ "name": "Needs two people", "set": "Handling", "note": "Over 25 kg." }
```

201 Created

```json
{
  "id": 1,
  "name": "Needs two people",
  "set": "Handling",
  "note": "Over 25 kg.",
  "uses": 0,
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /keywords/{id}`

Change a keyword, or put it in a set. What is left out stays as it is. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:manage`, or a person whose role allows `keywords.admin`.
- **Answers:** 200 with [Keyword](/docs/developers/rest/shapes#keyword).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The keyword. |

The body (`UpdateKeywordBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 40 characters. |
| `set` | text |  | Empty takes it out of its set. At most 40 characters. |
| `note` | text |  | At most 200 characters. |

```http
PATCH /api/v1/keywords/1
{ "name": "Two people to lift" }
```

200 OK

```json
{
  "id": 1,
  "name": "Two people to lift",
  "set": "Handling",
  "note": "Over 25 kg.",
  "uses": 1,
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `DELETE /keywords/{id}`

Delete a keyword. It comes off everything it is on. The records stay. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:manage`, or a person whose role allows `keywords.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The keyword. |

```http
DELETE /api/v1/keywords/1
```

200 OK

```json
{ "message": "Done." }
```

## `POST /keywords/put`

Put a keyword on a record. One that isn’t there yet is made. Nothing happens when the record has it already. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:write`, or a person whose role allows `keywords.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PutKeywordBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `keyword` | text | yes | The word, or several with commas. At most 400 characters. |
| `about_kind` | text | yes | What it goes on: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. At most 40 characters. |
| `about_id` | whole number | yes | The id of what it goes on. 1 to 2000000000. |

```http
POST /api/v1/keywords/put
{ "keyword": "Needs two people", "about_kind": "item", "about_id": 19 }
```

200 OK

```json
{ "message": "Added Needs two people." }
```

## `POST /keywords/take`

Take a keyword off a record. Nothing happens when the record doesn’t have it. 404 `not_installed` while the Keywords plugin isn’t installed.

- **Needs:** A key with `keywords:write`, or a person whose role allows `keywords.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`TakeKeywordBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `keyword` | text | yes | The word. At most 40 characters. |
| `about_kind` | text | yes | What it is on. At most 40 characters. |
| `about_id` | whole number | yes | The id of what it is on. 1 to 2000000000. |

```http
POST /api/v1/keywords/take
{ "keyword": "Two people to lift", "about_kind": "item", "about_id": 19 }
```

200 OK

```json
{ "message": "It is off." }
```
