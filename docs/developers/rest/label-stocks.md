---
title: "Label stocks"
description: "Added by the Label stocks plugin: the sheets and rolls you buy, by their numbers."
sidebar_position: 7
---

Added by the Label stocks plugin: the sheets and rolls you buy, by their numbers.

## `GET /label-stocks`

List label stocks. The sheets and rolls described here, in inches. 404 `not_installed` while the Label stocks plugin isn’t installed.

- **Needs:** A key with `label-stocks:read`, or a person whose role allows `label-stocks.admin`.
- **Answers:** 200 with a list of [LabelStock](/docs/developers/rest/shapes#labelstock).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/label-stocks
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "format": "label-stocks:1",
      "name": "Two across, 1.5 × 0.75",
      "kind": "roll",
      "label_width": 1.5,
      "label_height": 0.75,
      "across": 2,
      "down": 1,
      "gap_across": 0.125,
      "gap_down": 0,
      "left": 0.063,
      "top": 0,
      "right": 0.062,
      "bottom": 0.125,
      "roll_width": 3.25,
      "feed": "gap",
      "page_width": 3.25,
      "page_height": 0.75,
      "dpi": 203,
      "qr_size": 0.6
    }
  ],
  "next_after": null
}
```

## `GET /label-stocks/{id}`

Get a label stock. 404 `not_installed` while the Label stocks plugin isn’t installed.

- **Needs:** A key with `label-stocks:read`, or a person whose role allows `label-stocks.admin`.
- **Answers:** 200 with [LabelStock](/docs/developers/rest/shapes#labelstock).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The label stock. |

```http
GET /api/v1/label-stocks/1
```

200 OK

```json
{
  "id": 1,
  "format": "label-stocks:1",
  "name": "Two across, 1.5 × 0.75",
  "kind": "roll",
  "label_width": 1.5,
  "label_height": 0.75,
  "across": 2,
  "down": 1,
  "gap_across": 0.125,
  "gap_down": 0,
  "left": 0.063,
  "top": 0,
  "right": 0.062,
  "bottom": 0.125,
  "roll_width": 3.25,
  "feed": "gap",
  "page_width": 3.25,
  "page_height": 0.75,
  "dpi": 203,
  "qr_size": 0.6
}
```

## `GET /label-stocks/{id}/test-page`

A label stock’s test page. As the page prints it, in `base64`. 404 `not_installed` while the Label stocks plugin isn’t installed.

- **Needs:** A key with `label-stocks:read`, or a person whose role allows `label-stocks.admin`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The label stock. |

```http
GET /api/v1/label-stocks/1/test-page
```

200 OK

```json
{ "filename": "test-page-1.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `POST /label-stocks`

Add a label stock. A sheet or a roll by its numbers, in inches. Labels that would run off the page or the roll are refused. 404 `not_installed` while the Label stocks plugin isn’t installed.

- **Needs:** A key with `label-stocks:manage`, or a person whose role allows `label-stocks.admin`.
- **Answers:** 201 with [LabelStock](/docs/developers/rest/shapes#labelstock).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddLabelStockBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `sheet`, `roll` | yes |  |
| `name` | text | yes | What staff choose on the Labels page. At most 80 characters. |
| `label_width` | anything | yes | 0.5 to 12. |
| `label_height` | anything | yes | 0.3 to 12. |
| `across` | whole number |  | Labels side by side. 1 to 20. |
| `gap_across` | anything |  | Between labels side by side. 0 to 3. |
| `left` | anything |  | Left margin. 0 to 6. |
| `top` | anything |  | Top margin. On a roll, the space above a label. 0 to 6. |
| `dpi` | whole number |  | The printer’s dots per inch. Codes and stripes are drawn in whole dots. 100 to 2400. |
| `roll_width` | anything |  | A roll’s, backing paper included. Worked out when left out. 0.5 to 24. |
| `right` | anything |  | A roll’s right margin. Worked out when left out. 0 to 24. |
| `bottom` | anything |  | A roll’s space below a label. 0 to 6. |
| `feed` | `gap`, `length` |  | How a roll’s printer finds the next label: at the gap or mark, or by counting. |
| `page_width` | anything |  | A sheet’s. 1 to 24. |
| `page_height` | anything |  | A sheet’s. 1 to 24. |
| `down` | whole number |  | A sheet’s rows. 1 to 50. |
| `gap_down` | anything |  | Between a sheet’s rows. 0 to 3. |
| `qr_size` | anything |  | On labels without a design. As large as fits when left out. 0.25 to 12. |
| `prints_code` | yes or no |  | On labels without a design. |
| `prints_name` | yes or no |  |  |
| `prints_serial` | yes or no |  |  |

```http
POST /api/v1/label-stocks
{
  "kind": "roll",
  "name": "Two across, 1.5 × 0.75",
  "label_width": 1.5,
  "label_height": 0.75,
  "across": 2,
  "gap_across": 0.125,
  "left": 0.0625,
  "roll_width": 3.25,
  "bottom": 0.125,
  "dpi": 203,
  "qr_size": 0.6,
  "prints_code": true,
  "prints_name": true
}
```

201 Created, with the [LabelStock](/docs/developers/rest/shapes#labelstock) as it is now, like [`GET /label-stocks/{id}`](#get-label-stocksid).

## `PATCH /label-stocks/{id}`

Change a label stock. Only what you send changes. A new label size may move what your designs put on it. 404 `not_installed` while the Label stocks plugin isn’t installed.

- **Needs:** A key with `label-stocks:manage`, or a person whose role allows `label-stocks.admin`.
- **Answers:** 200 with [LabelStock](/docs/developers/rest/shapes#labelstock).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The label stock. |

The body (`ChangeLabelStockBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | What staff choose on the Labels page. At most 80 characters. |
| `label_width` | anything |  | 0.5 to 12. |
| `label_height` | anything |  | 0.3 to 12. |
| `across` | whole number |  | Labels side by side. 1 to 20. |
| `gap_across` | anything |  | Between labels side by side. 0 to 3. |
| `left` | anything |  | Left margin. 0 to 6. |
| `top` | anything |  | Top margin. On a roll, the space above a label. 0 to 6. |
| `dpi` | whole number |  | The printer’s dots per inch. Codes and stripes are drawn in whole dots. 100 to 2400. |
| `roll_width` | anything |  | A roll’s, backing paper included. Worked out when left out. 0.5 to 24. |
| `right` | anything |  | A roll’s right margin. Worked out when left out. 0 to 24. |
| `bottom` | anything |  | A roll’s space below a label. 0 to 6. |
| `feed` | `gap`, `length` |  | How a roll’s printer finds the next label: at the gap or mark, or by counting. |
| `page_width` | anything |  | A sheet’s. 1 to 24. |
| `page_height` | anything |  | A sheet’s. 1 to 24. |
| `down` | whole number |  | A sheet’s rows. 1 to 50. |
| `gap_down` | anything |  | Between a sheet’s rows. 0 to 3. |
| `qr_size` | anything |  | On labels without a design. As large as fits when left out. 0.25 to 12. |
| `prints_code` | yes or no |  | On labels without a design. |
| `prints_name` | yes or no |  |  |
| `prints_serial` | yes or no |  |  |

```http
PATCH /api/v1/label-stocks/1
{ "dpi": 300 }
```

200 OK, with the [LabelStock](/docs/developers/rest/shapes#labelstock) as it is now, like [`GET /label-stocks/{id}`](#get-label-stocksid).

## `DELETE /label-stocks/{id}`

Delete a label stock. Labels already printed don’t change. 404 `not_installed` while the Label stocks plugin isn’t installed.

- **Needs:** A key with `label-stocks:manage`, or a person whose role allows `label-stocks.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The label stock. |

```http
DELETE /api/v1/label-stocks/1
```

200 OK

```json
{ "message": "Deleted. Labels already printed don’t change." }
```
