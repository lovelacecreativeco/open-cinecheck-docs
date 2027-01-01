---
title: "Your own fields and details"
description: "What is kept on a record beyond the basics: your own fields, and those plugins add."
sidebar_position: 4
---

What is kept on a record beyond the basics: your own fields, and those plugins add.

## `GET /models/{id}/details`

A model’s value, purchase and other details. The program’s own fields and each installed plugin’s, with their labels, as the model’s page shows them.

- **Needs:** A key with `details:read`, or a person signed in from an app.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

```http
GET /api/v1/models/1/details
```

200 OK

```json
{
  "fields": [
    { "key": "f_core__brand", "label": "Brand", "group": "Basics", "value": "", "shown": "" },
    { "key": "f_core__value", "label": "Value", "group": "Basics", "value": "", "shown": "" }
  ]
}
```

`fields` had 5; two are shown.

## `PATCH /models/{id}/details`

Set a detail of a model. One of your own fields, or an installed plugin’s. What its page would refuse is refused here.

- **Needs:** A key with `details:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The model. |

The body (`SetDetail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `field` | text | yes | Its name, like Brand, or its `key`. |
| `value` | text |  | As a person types it: money as 250.00, a date as 2026-12-10, yes or no. Empty: emptied. At most 2000 characters. |

```http
PATCH /api/v1/models/3/details
{ "field": "How it is packed", "value": "Two in each case" }
```

200 OK

```json
{
  "fields": [
    { "key": "f_core__brand", "label": "Brand", "group": "Basics", "value": "", "shown": "" },
    { "key": "f_core__value", "label": "Value", "group": "Basics", "value": "", "shown": "" }
  ]
}
```

`fields` had 10; two are shown.

## `PATCH /items/{id}/details`

Set a detail of an item. One of your own fields, or an installed plugin’s. What its page would refuse is refused here.

- **Needs:** A key with `details:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

The body (`SetDetail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `field` | text | yes | Its name, like Brand, or its `key`. |
| `value` | text |  | As a person types it: money as 250.00, a date as 2026-12-10, yes or no. Empty: emptied. At most 2000 characters. |

```http
PATCH /api/v1/items/19/details
{ "field": "Bought from", "value": "Harbor Supply" }
```

200 OK

```json
{
  "fields": [
    { "key": "f_core__value", "label": "Value", "group": "Basics", "value": "", "shown": "" },
    {
      "key": "f_core__purchased",
      "label": "Purchase date",
      "group": "Basics",
      "value": "",
      "shown": ""
    }
  ]
}
```

`fields` had 5; two are shown.

## `GET /kit-models/{id}/details`

A kit model’s other details. Your own fields and each installed plugin’s, with their labels, as the kit model’s page shows them.

- **Needs:** A key with `details:read`, or a person signed in from an app.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

```http
GET /api/v1/kit-models/1/details
```

200 OK

```json
{
  "fields": [
    { "key": "f_core__value", "label": "Value", "group": "Basics", "value": "", "shown": "" },
    {
      "key": "f_custom__fits_in",
      "label": "Fits in",
      "group": "More details",
      "value": "A hatchback",
      "shown": "A hatchback"
    }
  ]
}
```

`fields` had 9; two are shown.

## `PATCH /kit-models/{id}/details`

Set a detail of a kit model. One of your own fields, or an installed plugin’s. What its page would refuse is refused here.

- **Needs:** A key with `details:write`, or a person whose role allows `catalog`.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit model. |

The body (`SetDetail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `field` | text | yes | Its name, like Brand, or its `key`. |
| `value` | text |  | As a person types it: money as 250.00, a date as 2026-12-10, yes or no. Empty: emptied. At most 2000 characters. |

```http
PATCH /api/v1/kit-models/1/details
{ "field": "Fits in", "value": "A hatchback" }
```

200 OK

```json
{
  "fields": [
    { "key": "f_core__value", "label": "Value", "group": "Basics", "value": "", "shown": "" },
    {
      "key": "f_custom__fits_in",
      "label": "Fits in",
      "group": "More details",
      "value": "A hatchback",
      "shown": "A hatchback"
    }
  ]
}
```

`fields` had 9; two are shown.

## `GET /borrowers/{id}/details`

A borrower’s other details. Your own fields and each installed plugin’s, with their labels, as the borrower’s page shows them.

- **Needs:** A key with `borrowers:read`, or a person whose role allows `borrowers`.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
GET /api/v1/borrowers/2/details
```

200 OK

```json
{
  "fields": [
    {
      "key": "f_custom__department",
      "label": "Department",
      "group": "More details",
      "value": "Lighting",
      "shown": "Lighting"
    }
  ]
}
```

## `PATCH /borrowers/{id}/details`

Set a detail of a borrower. One of your own fields, or an installed plugin’s. What its page would refuse is refused here.

- **Needs:** A key with `borrowers:write`, or a person whose role allows `borrowers`.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

The body (`SetDetail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `field` | text | yes | Its name, like Brand, or its `key`. |
| `value` | text |  | As a person types it: money as 250.00, a date as 2026-12-10, yes or no. Empty: emptied. At most 2000 characters. |

```http
PATCH /api/v1/borrowers/2/details
{ "field": "Department", "value": "Lighting" }
```

200 OK

```json
{
  "fields": [
    {
      "key": "f_custom__department",
      "label": "Department",
      "group": "More details",
      "value": "Lighting",
      "shown": "Lighting"
    }
  ]
}
```

## `GET /detail-fields`

The details that can be kept on a record. Your own fields and each installed plugin’s: what they are called and what they take.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [DetailFieldList](/docs/developers/rest/shapes#detailfieldlist).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `on` | `model`, `kit_model`, `item`, `borrower` |  | Only those of this kind of record. |

```http
GET /api/v1/detail-fields?on=item
```

200 OK

```json
{
  "data": [
    {
      "key": "f_core__value",
      "on": "item",
      "label": "Value",
      "group": "Basics",
      "type": "money",
      "choices": []
    },
    {
      "key": "f_core__purchased",
      "on": "item",
      "label": "Purchase date",
      "group": "Basics",
      "type": "date",
      "choices": []
    }
  ]
}
```

`data` had 5; two are shown.

## `GET /items/{id}/details`

An item’s value, purchase and other details. The program’s own fields and each installed plugin’s, with their labels, as the item’s page shows them.

- **Needs:** A key with `details:read`, or a person signed in from an app.
- **Answers:** 200 with [Details](/docs/developers/rest/shapes#details).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |

```http
GET /api/v1/items/19/details
```

200 OK

```json
{
  "fields": [
    { "key": "f_core__value", "label": "Value", "group": "Basics", "value": "", "shown": "" },
    {
      "key": "f_core__purchased",
      "label": "Purchase date",
      "group": "Basics",
      "value": "",
      "shown": ""
    },
    {
      "key": "f_core__purchase_price",
      "label": "Purchase price",
      "group": "Basics",
      "value": "",
      "shown": ""
    },
    {
      "key": "f_core__purchase_ref",
      "label": "Purchase reference",
      "group": "Basics",
      "value": "",
      "shown": ""
    }
  ]
}
```
