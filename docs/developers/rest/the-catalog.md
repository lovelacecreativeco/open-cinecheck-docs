---
title: "The catalog"
description: "Models, items, kits and how many are free."
sidebar_position: 9
---

Models, items, kits and how many are free.

## `GET /lookup`

What a scanned code is. An item by its label or one of its other codes, a kit, or counted stock. It changes nothing: checking out and in are their own addresses.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [Found](/docs/developers/rest/shapes#found).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | The code as it was scanned or typed. |

```http
GET /api/v1/lookup?code=AA1019
```

200 OK

```json
{
  "kind": "item",
  "item": {
    "id": 19,
    "code": "AA1019",
    "model_id": 3,
    "model": "LED panel kit",
    "option_id": null,
    "serial": "LP-101",
    "status": "in_service",
    "kit_id": null,
    "location": "Shelf A3",
    "booking_id": null,
    "due_at": null,
    "updated_at": "2026-12-10T17:00:00.000Z",
    "other_codes": ["E28011700000020F0000A103"],
    "tags": [{ "code": "E28011700000020F0000A103", "kind": "rfid", "added_at": "2026-12-10T17:00:00.000Z" }],
    "out": false
  },
  "kit": null,
  "model": null,
  "option_id": null
}
```

## `GET /models`

List models.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [Model](/docs/developers/rest/shapes#model).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |
| `q` | text |  | Only models whose name has these letters. |
| `category_id` | whole number |  | Only models in this category. |
| `tracking` | `serial`, `bulk` |  | serial: with a label on each piece. bulk: counted. |

```http
GET /api/v1/models?q=panel
```

200 OK

```json
{
  "data": [
    {
      "id": 3,
      "name": "LED panel kit",
      "category": "Lighting",
      "category_id": 3,
      "code": null,
      "picture": {
        "url": "https://gear.example.org/pictures/3-207b6c07f74049ba.jpg",
        "alt": "LED panel kit (sample picture, drawn)"
      },
      "description": "",
      "tracking": "serial",
      "in_service": 8,
      "location": null,
      "options": [],
      "updated_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `POST /models`

Add a model. With `count` items of it, each with a label code of its own to print; or that many on hand, when `tracking` is `bulk`: counted, without labels of their own. A new category name makes a new category.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [Model](/docs/developers/rest/shapes#model).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewModel`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `category` | text |  | At most 60 characters. |
| `tracking` | `serial`, `bulk` |  | serial: each piece has its own label. bulk: counted. serial when left out. |
| `count` | whole number |  | At most 200 when each has a label. 0 to 100000. |

```http
POST /api/v1/models
{ "name": "Cordless drill", "category": "Tools", "count": 2 }
```

201 Created

```json
{
  "id": 7,
  "name": "Cordless drill",
  "category": "Tools",
  "category_id": 8,
  "code": null,
  "picture": null,
  "description": "",
  "tracking": "serial",
  "in_service": 2,
  "location": null,
  "options": [],
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

**Counted, without labels of their own**

```http
POST /api/v1/models
{ "name": "Gaffer tape", "category": "Tools", "tracking": "bulk", "count": 10 }
```

201 Created

```json
{
  "id": 8,
  "name": "Gaffer tape",
  "category": "Tools",
  "category_id": 8,
  "code": "949Y8W",
  "picture": null,
  "description": "",
  "tracking": "bulk",
  "in_service": 10,
  "location": null,
  "options": [],
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /models/{id}`

Change a model. Only the fields sent change.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Model](/docs/developers/rest/shapes#model).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`ModelChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `category` | text |  | By its name. Empty leaves it with none. At most 60 characters. |
| `description` | text |  | At most 2000 characters. |
| `location` | text |  | Where counted stock is kept. A new name makes a new location; empty leaves it with none. Refused for a labeled model. At most 80 characters. |

```http
PATCH /api/v1/models/7
{ "description": "Two batteries and a charger in the case." }
```

200 OK

```json
{
  "id": 7,
  "name": "Cordless drill",
  "category": "Tools",
  "category_id": 8,
  "code": null,
  "picture": null,
  "description": "Two batteries and a charger in the case.",
  "tracking": "serial",
  "in_service": 2,
  "location": null,
  "options": [],
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

**Where counted stock is kept**

```http
PATCH /api/v1/models/8
{ "location": "Shelf A3" }
```

200 OK

```json
{
  "id": 8,
  "name": "Gaffer tape",
  "category": "Tools",
  "category_id": 8,
  "code": "949Y8W",
  "picture": null,
  "description": "",
  "tracking": "bulk",
  "in_service": 24,
  "location": "Shelf A3",
  "options": [],
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /models/{id}/new-items`

Add items to a model. How many, or a serial number for each. Their labels go on the print list, unless they have blank ones on already (`codes`).

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [ItemsAdded](/docs/developers/rest/shapes#itemsadded).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

The body (`NewItems`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number |  | 1 to 200. |
| `serials` | list of text |  | One for each, instead of `count`. At most 200. |
| `codes` | list of text |  | The blank labels that are on them already, one for each, in the same order. At most 200. |
| `option_id` | whole number |  | One option of the model. |

```http
POST /api/v1/models/7/new-items
{ "serials": ["CD-7781"] }
```

201 Created

```json
{ "item_ids": [24] }
```

## `POST /models/{id}/stock`

Set how many are on hand. For counted stock, or one option of it. Never less than are out, or than a booking ahead needs.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Model](/docs/developers/rest/shapes#model).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

The body (`StockCount`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `on_hand` | whole number | yes | All there are, those out and in repair included. 0 to 100000. |
| `in_repair` | whole number |  | 0 when left out. 0 to 100000. |
| `option_id` | whole number |  | One option of the model. |

```http
POST /api/v1/models/8/stock
{ "on_hand": 24 }
```

200 OK

```json
{
  "id": 8,
  "name": "Gaffer tape",
  "category": "Tools",
  "category_id": 8,
  "code": "949Y8W",
  "picture": null,
  "description": "",
  "tracking": "bulk",
  "in_service": 24,
  "location": null,
  "options": [],
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /models/{id}`

One model.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [Model](/docs/developers/rest/shapes#model).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/models/1
```

200 OK

```json
{
  "id": 1,
  "name": "Cinema camera body",
  "category": "Cameras",
  "category_id": 1,
  "code": null,
  "picture": {
    "url": "https://gear.example.org/pictures/2-9fe7a36a77ca7562.jpg",
    "alt": "Cinema camera body (sample picture, drawn)"
  },
  "description": "",
  "tracking": "serial",
  "in_service": 2,
  "location": null,
  "options": [],
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /models/{id}/combine`

What combining another model into this one would move. Nothing is changed. `problem` says why the two can’t be one, or is null.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [CombinePreview](/docs/developers/rest/shapes#combinepreview).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model that stays. |
| `with` | whole number | yes | The one that would go. |

```http
GET /api/v1/models/1/combine?with=9
```

200 OK

```json
{ "problem": null, "moves": [] }
```

## `POST /models/{id}/combine`

Make another model part of this one. For a model that is in the catalog twice. Everything of the other one (its items or its count, bookings past and coming, options, pictures, prices, what plugins keep) becomes this one’s, and the other is deleted; what this one says of itself wins. It can’t be undone.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [Combined](/docs/developers/rest/shapes#combined).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model that stays. |

The body (`Combine`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `with` | whole number | yes | The one that goes: it becomes part of the one in the address. |
| `name` | text |  | What the one is called from now on. Left out: the name it has. At most 120 characters. |

```http
POST /api/v1/models/1/combine
{ "with": 9 }
```

200 OK

```json
{ "id": 1, "name": "Cinema camera body", "moved": 0 }
```

## `GET /categories`

List categories.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [Category](/docs/developers/rest/shapes#category).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/categories?limit=2
```

200 OK

```json
{ "data": [{ "id": 1, "name": "Cameras" }, { "id": 2, "name": "Lenses" }], "next_after": 2 }
```

## `GET /locations`

List locations.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [Location](/docs/developers/rest/shapes#location).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/locations
```

200 OK

```json
{ "data": [{ "id": 1, "name": "Shelf A3", "place": 1 }], "next_after": null }
```

## `PATCH /locations/{id}`

Move a location in the walking order. Puts it at `place` (1 is the first one walked to); the ones after it move along. Pull lists say places in this order.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Location](/docs/developers/rest/shapes#location).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`LocationChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `place` | whole number | yes | The place to put it at, up to the number of locations. |

```http
PATCH /api/v1/locations/1
{ "place": 1 }
```

200 OK

```json
{ "id": 1, "name": "Shelf A3", "place": 1 }
```

## `GET /items`

List items. Where each item is: out (with the booking it is on and when it is due) or in, and its location.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [Item](/docs/developers/rest/shapes#item).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |
| `q` | text |  | Only items whose label code, other code, serial number or model name has these letters. |
| `model_id` | whole number |  | Only items of this model. |
| `category_id` | whole number |  | Only items whose model is in this category. |
| `location_id` | whole number |  | Only items kept at this location. |
| `kit` | `in`, `loose` |  | in: only items that are part of a kit. loose: only those that aren’t. |
| `status` | `in_service`, `maintenance`, `retired`, `lost` |  | in_service, maintenance, retired or lost. |
| `where` | `out`, `overdue`, `in` |  | out, overdue (out past its return time) or in. |

```http
GET /api/v1/items?q=LP-10&limit=2
```

200 OK

```json
{
  "data": [
    {
      "id": 19,
      "code": "AA1019",
      "model_id": 3,
      "model": "LED panel kit",
      "option_id": null,
      "serial": "LP-101",
      "status": "in_service",
      "kit_id": null,
      "location": "Shelf A3",
      "booking_id": null,
      "due_at": null,
      "updated_at": "2026-12-10T17:00:00.000Z",
      "other_codes": ["E28011700000020F0000A103"],
      "tags": [
        {
          "code": "E28011700000020F0000A103",
          "kind": "rfid",
          "added_at": "2026-12-10T17:00:00.000Z"
        }
      ],
      "out": false
    },
    {
      "id": 20,
      "code": "AA1020",
      "model_id": 3,
      "model": "LED panel kit",
      "option_id": null,
      "serial": "LP-102",
      "status": "in_service",
      "kit_id": null,
      "location": null,
      "booking_id": null,
      "due_at": null,
      "updated_at": "2026-12-10T17:00:00.000Z",
      "other_codes": ["E28011700000020F0000A104"],
      "tags": [
        {
          "code": "E28011700000020F0000A104",
          "kind": "rfid",
          "added_at": "2026-12-10T17:00:00.000Z"
        }
      ],
      "out": false
    }
  ],
  "next_after": 20
}
```

## `GET /items/{id}`

One item.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [Item](/docs/developers/rest/shapes#item).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/items/19
```

200 OK

```json
{
  "id": 19,
  "code": "AA1019",
  "model_id": 3,
  "model": "LED panel kit",
  "option_id": null,
  "serial": "LP-101",
  "status": "in_service",
  "kit_id": null,
  "location": "Shelf A3",
  "booking_id": null,
  "due_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": ["E28011700000020F0000A103"],
  "tags": [{ "code": "E28011700000020F0000A103", "kind": "rfid", "added_at": "2026-12-10T17:00:00.000Z" }],
  "out": false
}
```

## `PATCH /items/{id}`

Change an item. Only the fields sent change. An item that is out, or that a booking needs, can’t be taken out of service.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Item](/docs/developers/rest/shapes#item).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`ItemChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `in_service`, `maintenance`, `retired`, `lost` |  |  |
| `serial` | text |  | At most 80 characters. |
| `location` | text |  | Where it lives. A new name makes a new location; empty leaves it with none. At most 80 characters. |

```http
PATCH /api/v1/items/19
{ "location": "Shelf A3" }
```

200 OK

```json
{
  "id": 19,
  "code": "AA1019",
  "model_id": 3,
  "model": "LED panel kit",
  "option_id": null,
  "serial": "LP-101",
  "status": "in_service",
  "kit_id": null,
  "location": "Shelf A3",
  "booking_id": null,
  "due_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": ["E28011700000020F0000A103"],
  "tags": [{ "code": "E28011700000020F0000A103", "kind": "rfid", "added_at": "2026-12-10T17:00:00.000Z" }],
  "out": false
}
```

## `POST /items/{id}/duplicate`

Add more items like one. The same model, option and location, each with a label code of its own to print. Serial numbers and notes aren’t copied.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [ItemsAdded](/docs/developers/rest/shapes#itemsadded).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item they are like. |

The body (`Duplicate`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number |  | How many; 1 when left out. 1 to 50. |

```http
POST /api/v1/items/19/duplicate
{ "count": 2 }
```

201 Created

```json
{ "item_ids": [32, 33] }
```

## `DELETE /items/{id}`

Delete an item that never went out. One that was out before stays for the history: set its status to retired instead.

- **Needs:** A key with `catalog:remove`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Gone](/docs/developers/rest/shapes#gone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

```http
DELETE /api/v1/items/33
```

200 OK

```json
{ "deleted": true, "id": 33 }
```

## `DELETE /models/{id}`

Delete a model that was never booked. It has no items left either.

- **Needs:** A key with `catalog:remove`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Gone](/docs/developers/rest/shapes#gone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

```http
DELETE /api/v1/models/11
```

200 OK

```json
{ "deleted": true, "id": 11 }
```

## `POST /items/{id}/replace`

Put a new item in an old one’s place. The new one gets the old one’s model, option, location and kit, and a label code of its own to print. The old one is retired or lost and keeps its history. One that is out can’t be replaced.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [Item](/docs/developers/rest/shapes#item).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item that goes. |

The body (`Replace`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `why` | `retired`, `lost` | yes | Worn out or broken, or lost. |
| `serial` | text |  | The new one’s serial number, if it has one. At most 80 characters. |

```http
POST /api/v1/items/26/replace
{ "why": "retired", "serial": "SN-2041" }
```

201 Created

```json
{
  "id": 27,
  "code": "95NNJS",
  "model_id": 9,
  "model": "Field monitor",
  "option_id": null,
  "serial": "SN-2041",
  "status": "in_service",
  "kit_id": null,
  "location": null,
  "booking_id": null,
  "due_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "out": false
}
```

## `POST /models/{id}/items`

Move items to this model. For items that were put in under the wrong model. All of them move or none does. Codes, history and kit stay; an option comes along when this model has one of the same name.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [MovedItems](/docs/developers/rest/shapes#moveditems).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model they really are. |

The body (`MoveItems`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_ids` | list of whole number | yes | At most 500. |

```http
POST /api/v1/models/1/items
{ "item_ids": [25] }
```

200 OK

```json
{ "moved": 1 }
```

## `POST /items/{id}/codes`

Add a code or a tag to an item. It then scans as this item: a maker’s barcode, or with `kind` the number in an NFC or RFID tag, matched however a reader writes it. A code is one thing’s only: one that is taken is a 409 that says whose. One it has already changes nothing.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Item](/docs/developers/rest/shapes#item).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

The body (`NewCode`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | As the scanner or reader gave it. At most 200 characters. |
| `kind` | `nfc`, `rfid` |  | For a tag. Left out: a printed code. |

```http
POST /api/v1/items/19/codes
{ "code": "04:A2:3B:1C:5D:80:01", "kind": "nfc" }
```

200 OK

```json
{
  "id": 19,
  "code": "AA1019",
  "model_id": 3,
  "model": "LED panel kit",
  "option_id": null,
  "serial": "LP-101",
  "status": "in_service",
  "kit_id": null,
  "location": "Shelf A3",
  "booking_id": null,
  "due_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": ["E28011700000020F0000A103", "04A23B1C5D8001"],
  "tags": [
    { "code": "E28011700000020F0000A103", "kind": "rfid", "added_at": "2026-12-10T17:00:00.000Z" },
    { "code": "04A23B1C5D8001", "kind": "nfc", "added_at": "2026-12-10T17:00:00.000Z" }
  ],
  "out": false
}
```

## `DELETE /items/{id}/codes`

Take a code or a tag off an item.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Item](/docs/developers/rest/shapes#item).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |
| `code` | text | yes | The code to take off, as `other_codes` shows it. |

```http
DELETE /api/v1/items/19/codes?code=04A23B1C5D8001
```

200 OK

```json
{
  "id": 19,
  "code": "AA1019",
  "model_id": 3,
  "model": "LED panel kit",
  "option_id": null,
  "serial": "LP-101",
  "status": "in_service",
  "kit_id": null,
  "location": "Shelf A3",
  "booking_id": null,
  "due_at": null,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": ["E28011700000020F0000A103"],
  "tags": [{ "code": "E28011700000020F0000A103", "kind": "rfid", "added_at": "2026-12-10T17:00:00.000Z" }],
  "out": false
}
```

## `GET /kits`

List kits.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [Kit](/docs/developers/rest/shapes#kit).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |
| `q` | text |  | Only kits whose name or label code has these letters. |

```http
GET /api/v1/kits
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "code": "BB1001",
      "name": "Interview light case",
      "kit_model_id": 1,
      "kit_model": "Interview light case",
      "status": "in_service",
      "updated_at": "2026-12-10T17:00:00.000Z",
      "other_codes": [],
      "tags": []
    },
    {
      "id": 2,
      "code": "9NA94P",
      "name": "Tool box 1",
      "kit_model_id": 2,
      "kit_model": "Tool box",
      "status": "maintenance",
      "updated_at": "2026-12-10T17:00:00.000Z",
      "other_codes": [],
      "tags": []
    }
  ],
  "next_after": null
}
```

## `POST /kits`

Make a kit. Empty: put items in it with `/kits/{id}/items`. Its label goes on the print list.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 201 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewKit`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 80 characters. |
| `kind` | text |  | What kind of kit it is. Left out, the name without its number. At most 80 characters. |
| `code` | text |  | The blank label that is on it already. At most 200 characters. |

```http
POST /api/v1/kits
{ "name": "Tool box 1" }
```

201 Created

```json
{
  "id": 2,
  "code": "9NA94P",
  "name": "Tool box 1",
  "kit_model_id": 2,
  "kit_model": "Tool box",
  "status": "in_service",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "item_ids": [],
  "locations": [],
  "items": [],
  "check": null
}
```

## `PATCH /kits/{id}`

Change a kit. Its name, its status or where it is kept. A kit that is out, or that a booking needs, can’t be taken out of service.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`KitChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `status` | `in_service`, `maintenance`, `retired`, `lost` |  |  |
| `location` | text |  | Put on every item in it. A new name makes a new location; empty leaves them with none. At most 80 characters. |

```http
PATCH /api/v1/kits/2
{ "status": "maintenance" }
```

200 OK

```json
{
  "id": 2,
  "code": "9NA94P",
  "name": "Tool box 1",
  "kit_model_id": 2,
  "kit_model": "Tool box",
  "status": "maintenance",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "item_ids": [],
  "locations": [],
  "items": [],
  "check": null
}
```

## `GET /kits/{id}`

One kit, with its items.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/kits/1
```

200 OK

```json
{
  "id": 1,
  "code": "BB1001",
  "name": "Interview light case",
  "kit_model_id": 1,
  "kit_model": "Interview light case",
  "status": "in_service",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "item_ids": [17, 18],
  "locations": [],
  "items": [
    { "id": 17, "code": "AA1017", "model": "LED panel kit", "out": false },
    { "id": 18, "code": "AA1018", "model": "LED panel kit", "out": false }
  ],
  "check": { "matches": true, "short": [], "extra": [] }
}
```

## `POST /kits/{id}/codes`

Add a code or a tag to a kit. It then scans as this kit: a maker’s barcode, or with `kind` the number in an NFC or RFID tag, matched however a reader writes it. A code is one thing’s only: one that is taken is a 409 that says whose. One it has already changes nothing.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit. |

The body (`NewCode`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | As the scanner or reader gave it. At most 200 characters. |
| `kind` | `nfc`, `rfid` |  | For a tag. Left out: a printed code. |

```http
POST /api/v1/kits/1/codes
{ "code": "0123456789012" }
```

200 OK

```json
{
  "id": 1,
  "code": "BB1001",
  "name": "Interview light case",
  "kit_model_id": 1,
  "kit_model": "Interview light case",
  "status": "in_service",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": ["0123456789012"],
  "tags": [],
  "item_ids": [17, 18],
  "locations": [],
  "items": [
    { "id": 17, "code": "AA1017", "model": "LED panel kit", "out": false },
    { "id": 18, "code": "AA1018", "model": "LED panel kit", "out": false }
  ],
  "check": { "matches": true, "short": [], "extra": [] }
}
```

## `DELETE /kits/{id}/codes`

Take a code or a tag off a kit.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit. |
| `code` | text | yes | The code to take off, as `other_codes` shows it. |

```http
DELETE /api/v1/kits/1/codes?code=0123456789012
```

200 OK

```json
{
  "id": 1,
  "code": "BB1001",
  "name": "Interview light case",
  "kit_model_id": 1,
  "kit_model": "Interview light case",
  "status": "in_service",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "item_ids": [17, 18],
  "locations": [],
  "items": [
    { "id": 17, "code": "AA1017", "model": "LED panel kit", "out": false },
    { "id": 18, "code": "AA1018", "model": "LED panel kit", "out": false }
  ],
  "check": { "matches": true, "short": [], "extra": [] }
}
```

## `POST /kits/{id}/items`

Put an item in a kit. One that is in another kit is a 409 that names it, unless `move` says to take it out of there first.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit. |

The body (`KitItem`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_id` | whole number | yes |  |
| `move` | yes or no |  | Take it out of the kit it is in first. |

```http
POST /api/v1/kits/1/items
{ "item_id": 27 }
```

200 OK, with the [KitWithItems](/docs/developers/rest/shapes#kitwithitems) as it is now, like [`GET /kits/{id}`](#get-kitsid).

## `DELETE /kits/{id}/items`

Take an item out of a kit. It is a loose item again.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit. |
| `item_id` | whole number | yes | The item to take out. |

```http
DELETE /api/v1/kits/1/items?item_id=27
```

200 OK

```json
{
  "id": 1,
  "code": "BB1001",
  "name": "Interview light case",
  "kit_model_id": 1,
  "kit_model": "Interview light case",
  "status": "in_service",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "item_ids": [17, 18],
  "locations": [],
  "items": [
    { "id": 17, "code": "AA1017", "model": "LED panel kit", "out": false },
    { "id": 18, "code": "AA1018", "model": "LED panel kit", "out": false }
  ],
  "check": { "matches": true, "short": [], "extra": [] }
}
```

## `POST /kits/{id}/break-up`

Break up a kit. Its pieces are loose items again and the kit is retired. Refused while it is out or set aside, and while bookings ahead need it.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitWithItems](/docs/developers/rest/shapes#kitwithitems).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit. |

```http
POST /api/v1/kits/3/break-up
```

200 OK

```json
{
  "id": 3,
  "code": "9RHE5G",
  "name": "Interview kit, old",
  "kit_model_id": 1,
  "kit_model": "Interview light case",
  "status": "retired",
  "updated_at": "2026-12-10T17:00:00.000Z",
  "other_codes": [],
  "tags": [],
  "item_ids": [],
  "locations": [],
  "items": [],
  "check": {
    "matches": false,
    "short": [{ "model_id": 3, "model": "LED panel kit", "qty": 2 }],
    "extra": []
  }
}
```

## `GET /kit-models`

List kit models.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with a list of [KitModel](/docs/developers/rest/shapes#kitmodel).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `updated_since` | time |  | Only records changed at or after this time, ISO 8601 with a time zone (2026-12-10T09:00:00Z), for incremental sync: note the time before the first page, read every page, and pass that time next run. Deleted records aren’t listed here: `/deleted` lists them. |

```http
GET /api/v1/kit-models
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "name": "Interview light case",
      "kits_in_service": 1,
      "updated_at": "2026-12-10T17:00:00.000Z",
      "picture": null
    },
    {
      "id": 2,
      "name": "Tool box",
      "kits_in_service": 0,
      "updated_at": "2026-12-10T17:00:00.000Z",
      "picture": null
    }
  ],
  "next_after": null
}
```

## `GET /kit-models/{id}/combine`

What combining another kit model into this one would move. Nothing is changed.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [CombinePreview](/docs/developers/rest/shapes#combinepreview).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model that stays. |
| `with` | whole number | yes | The one that would go. |

```http
GET /api/v1/kit-models/1/combine?with=3
```

200 OK

```json
{ "problem": null, "moves": [] }
```

## `POST /kit-models/{id}/combine`

Make another kit model part of this one. As for models: every kit of the other kind becomes one of this kind. What a kit should hold is this one’s list, or the other’s when this one has none. It can’t be undone.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [Combined](/docs/developers/rest/shapes#combined).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model that stays. |

The body (`Combine`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `with` | whole number | yes | The one that goes: it becomes part of the one in the address. |
| `name` | text |  | What the one is called from now on. Left out: the name it has. At most 120 characters. |

```http
POST /api/v1/kit-models/1/combine
{ "with": 3 }
```

200 OK

```json
{ "id": 1, "name": "Interview light case", "moved": 0 }
```

## `GET /kit-models/{id}/contents`

What a kit of this kind should hold. The list each kit is compared with, and `usual`: what most of its kits hold now. An empty list means nobody has said, and nothing is compared.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [KitContents](/docs/developers/rest/shapes#kitcontents).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

```http
GET /api/v1/kit-models/1/contents
```

200 OK

```json
{ "contents": [], "usual": [{ "model_id": 3, "model": "LED panel kit", "qty": 2 }] }
```

## `POST /kit-models/{id}/contents`

Say what a kit of this kind should hold. The whole list, in place of the one before; an empty one stops the comparing. It moves no gear. Counted stock can’t be in a kit.

- **Needs:** A key with `catalog:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [KitContents](/docs/developers/rest/shapes#kitcontents).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

The body (`NewKitContents`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `contents` | list of object | yes | Each model once. At most 200. |
| `contents[].model_id` | whole number |  |  |
| `contents[].qty` | whole number |  | 1 to 999. |

```http
POST /api/v1/kit-models/1/contents
{ "contents": [{ "model_id": 3, "qty": 2 }] }
```

200 OK

```json
{
  "contents": [{ "model_id": 3, "model": "LED panel kit", "qty": 2 }],
  "usual": [{ "model_id": 3, "model": "LED panel kit", "qty": 2 }]
}
```

## `GET /availability/days`

How many are free, day by day. For a calendar: the fewest free at any time of each day, counted like `/availability`. Days are the program’s own (its time zone); today counts from now on. Give a model or a kit model.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [AvailabilityByDay](/docs/developers/rest/shapes#availabilitybyday).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  | A model (or give kit_model_id). |
| `kit_model_id` | whole number |  | A kit model (or give model_id). |
| `option_id` | whole number |  | One option of the model; left out for any option. |
| `from` | day |  | The first day, YYYY-MM-DD, today or later. Left out: today. |
| `days` | whole number |  | How many days, 1 to 62. Left out: 14. |

```http
GET /api/v1/availability/days?model_id=1&days=3
```

200 OK

```json
{
  "model_id": 1,
  "kit_model_id": null,
  "option_id": null,
  "days": [
    { "date": "2026-12-10", "free": 2 },
    { "date": "2026-12-11", "free": 2 },
    { "date": "2026-12-12", "free": 2 }
  ]
}
```

## `GET /availability`

How many are free for given times. Counted the way a booking is checked: in-service stock, less live bookings and overdue gear, lowered by every installed plugin’s rules. Give a model or a kit model.

- **Needs:** A key with `catalog:read`, or a person signed in from an app.
- **Answers:** 200 with [Availability](/docs/developers/rest/shapes#availability).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  | A model (or give kit_model_id). |
| `kit_model_id` | whole number |  | A kit model (or give model_id). |
| `option_id` | whole number |  | One option of the model; left out for any option. |
| `from` | time | yes | Start, ISO 8601 with a time zone (2026-12-10T09:00:00Z). |
| `to` | time | yes | End, after `from`. |

```http
GET /api/v1/availability?model_id=3&from=2026-12-10T17:00:00Z&to=2026-12-12T17:00:00Z
```

200 OK

```json
{
  "model_id": 3,
  "kit_model_id": null,
  "option_id": null,
  "from": "2026-12-10T17:00:00.000Z",
  "to": "2026-12-12T17:00:00.000Z",
  "free": 6
}
```
