---
title: "Labels"
description: "Printing them as a PDF, and the designs they print with."
sidebar_position: 8
---

Printing them as a PDF, and the designs they print with.

## `GET /label-formats`

What labels can be printed on, and how. The label stocks, the ready-made looks with their switches, and every field a design’s words can hold, your own fields and the plugins’ among them.

- **Needs:** A key with `catalog:read`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelChoices](/docs/developers/rest/shapes#labelchoices).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/label-formats
```

200 OK

```json
{
  "formats": [
    {
      "id": "sheet30",
      "name": "US Letter sheet of 30 (2.625 × 1 in, like Avery 5160)",
      "width_in": 2.625,
      "height_in": 1,
      "per_page": 30,
      "sheet": true,
      "dpi": null
    },
    {
      "id": "roll2x1",
      "name": "Roll of 2 × 1 in labels",
      "width_in": 2,
      "height_in": 1,
      "per_page": 1,
      "sheet": false,
      "dpi": null
    }
  ],
  "looks": [
    {
      "id": "look:classic",
      "name": "Classic",
      "about": "The code to scan on one side, the words on the other.",
      "shows": ["name", "code"],
      "can_show": ["logo", "name"]
    },
    {
      "id": "look:large",
      "name": "Large code",
      "about": "As big a code to scan as fits. For a label read from a cart or a shelf.",
      "shows": ["name", "code"],
      "can_show": ["logo", "name"]
    }
  ],
  "fields": [
    { "key": "name", "label": "Item name", "group": "This piece" },
    { "key": "code", "label": "Label code", "group": "This piece" }
  ]
}
```

`looks` had 6; two are shown. `shows` had 5; two are shown. `can_show` had 6; two are shown. `can_show` had 6; two are shown. `fields` had 26; two are shown.

## `POST /labels`

Print labels as a PDF. For items and kits, or everything on the print list. `lost` names each label that loses something and what: look at it before you print. With `try` nothing comes off the print list and nothing is logged.

- **Needs:** A key with `catalog:write`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelsPdf](/docs/developers/rest/shapes#labelspdf).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PrintLabels`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_ids` | list of whole number |  | At most 1000. |
| `kit_ids` | list of whole number |  | At most 1000. |
| `waiting` | yes or no |  | Everything on the print list, in place of ids. |
| `format` | text |  | The label stock, from `/label-formats`. `sheet30` when left out. |
| `design` | text |  | `usual` (what prints by itself), a design’s number, or a ready-made look like `look:classic`. `usual` when left out. |
| `template` | object |  | A drawing to use this once, in place of `design`. As in `/label-designs`. |
| `template.elements` | list of object |  | At most 40. |
| `template.from` | object |  | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |
| `fit` | yes or no |  | Smaller letters where something would be cut. |
| `skip` | whole number |  | Labels already used on the first sheet or row. 0 to 299. |
| `try` | yes or no |  | Only to see: what is lost, and the PDF. |

```http
POST /api/v1/labels
{ "item_ids": [25], "kit_ids": [1], "format": "sheet30", "skip": 2, "try": true }
```

200 OK

```json
{ "count": 2, "lost": [], "filename": "labels.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /items/{id}/label`

An item’s label as a PDF. Only to look at or to send on: it stays on the print list.

- **Needs:** A key with `catalog:read`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelsPdf](/docs/developers/rest/shapes#labelspdf).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The item. |
| `format` | text |  | The label stock, from `/label-formats`. `sheet30` when left out. |
| `design` | text |  | `usual` (what prints by itself), a design’s number, or a ready-made look like `look:classic`. `usual` when left out. |
| `fit` | `true`, `false` |  | Smaller letters where something would be cut. |

```http
GET /api/v1/items/25/label
```

200 OK

```json
{ "count": 1, "lost": [], "filename": "labels.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /kits/{id}/label`

A kit’s label as a PDF. Only to look at or to send on: it stays on the print list. The look `look:case` lists what is in the kit.

- **Needs:** A key with `catalog:read`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelsPdf](/docs/developers/rest/shapes#labelspdf).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The kit. |
| `format` | text |  | The label stock, from `/label-formats`. `sheet30` when left out. |
| `design` | text |  | `usual` (what prints by itself), a design’s number, or a ready-made look like `look:classic`. `usual` when left out. |
| `fit` | `true`, `false` |  | Smaller letters where something would be cut. |

```http
GET /api/v1/kits/1/label?format=roll2x1&design=look:case
```

200 OK

```json
{ "count": 1, "lost": [], "filename": "labels.pdf", "base64": "JVBERi0xLjcKJeLjz9MK…" }
```

## `GET /label-designs`

List label designs. The ones made here, for every size of label. `is_default`: it prints by itself for its kind of gear.

- **Needs:** A key with `catalog:read`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelDesigns](/docs/developers/rest/shapes#labeldesigns).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/label-designs
```

200 OK

```json
{
  "designs": [
    {
      "id": 1,
      "name": "Big code, for cables",
      "format": "sheet30",
      "kind": "item",
      "is_default": true,
      "updated_at": "2026-12-10T17:00:00.000Z",
      "look": "large",
      "template": {
        "elements": [
          { "type": "qr", "x": 0.07, "y": 0.07, "size": 0.86, "part": "qr" },
          {
            "type": "text",
            "x": 1,
            "y": 0.124,
            "w": 1.555,
            "h": 0.55,
            "text": "{{name}}",
            "size": 15.1,
            "font": "outfit",
            "weight": 700,
            "align": "left",
            "rot": 0,
            "fit": "wrap",
            "part": "name"
          },
          {
            "type": "text",
            "x": 1,
            "y": 0.674,
            "w": 1.555,
            "h": 0.203,
            "text": "S/N {{serial}}",
            "size": 12.5,
            "font": "outfit",
            "weight": 600,
            "align": "left",
            "rot": 0,
            "fit": "shrink",
            "part": "serial"
          }
        ],
        "from": {
          "look": "large",
          "on": {
            "logo": false,
            "name": true,
            "code": false,
            "serial": true,
            "kit": false,
            "program": false,
            "qr": false
          },
          "words": "auto",
          "size": "large"
        }
      },
      "warnings": []
    }
  ]
}
```

## `POST /label-designs`

Make a label design. From a ready-made `look` and its switches, or drawn piece by piece in `template`. It needs a QR code or stripes. As the default it takes the place of the one before it.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 201 with [LabelDesign](/docs/developers/rest/shapes#labeldesign).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewLabelDesign`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 60 characters. |
| `format` | text |  | The label stock, from `/label-formats`. `sheet30` when left out. |
| `kind` | `any`, `item`, `kit`, `counted`, `blank` |  | The labels it is for. any: every label. |
| `is_default` | yes or no |  | Whether it prints by itself for that kind. |
| `look` | `classic`, `large`, `name`, `code`, `case`, `stripes` |  | A ready-made look. Laid out for the size of label. |
| `shows` | list of `logo`, `name`, `code`, `serial`, `kit`, `program`, `qr` |  | What the look shows. Its own choice when left out. |
| `words` | `auto`, `right`, `left`, `under` |  | Where a look’s words go. |
| `code_size` | `small`, `medium`, `large` |  | How big a look’s code to scan is. |
| `template` | object |  | What is drawn, back to front: `elements`, each with its `type` (qr, stripes, text, box, image, items) and its place in inches. Text holds fields like `{{name}}`. What doesn’t fit the label is moved onto it. |
| `template.elements` | list of object |  | At most 40. |
| `template.from` | object |  | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |

```http
POST /api/v1/label-designs
{
  "name": "Big code",
  "kind": "item",
  "look": "large",
  "shows": ["name", "serial"],
  "is_default": true
}
```

201 Created

```json
{
  "id": 1,
  "name": "Big code",
  "format": "sheet30",
  "kind": "item",
  "is_default": true,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "look": "large",
  "template": {
    "elements": [
      { "type": "qr", "x": 0.07, "y": 0.07, "size": 0.86, "part": "qr" },
      {
        "type": "text",
        "x": 1,
        "y": 0.124,
        "w": 1.555,
        "h": 0.55,
        "text": "{{name}}",
        "size": 15.1,
        "font": "outfit",
        "weight": 700,
        "align": "left",
        "rot": 0,
        "fit": "wrap",
        "part": "name"
      },
      {
        "type": "text",
        "x": 1,
        "y": 0.674,
        "w": 1.555,
        "h": 0.203,
        "text": "S/N {{serial}}",
        "size": 12.5,
        "font": "outfit",
        "weight": 600,
        "align": "left",
        "rot": 0,
        "fit": "shrink",
        "part": "serial"
      }
    ],
    "from": {
      "look": "large",
      "on": {
        "logo": false,
        "name": true,
        "code": false,
        "serial": true,
        "kit": false,
        "program": false,
        "qr": false
      },
      "words": "auto",
      "size": "large"
    }
  },
  "warnings": []
}
```

## `PATCH /label-designs/{id}`

Change a label design. Only what you send changes. Its size of label stays.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [LabelDesign](/docs/developers/rest/shapes#labeldesign).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The design. |

The body (`LabelDesignChanges`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 60 characters. |
| `kind` | `any`, `item`, `kit`, `counted`, `blank` |  | The labels it is for. any: every label. |
| `is_default` | yes or no |  | Whether it prints by itself for that kind. |
| `look` | `classic`, `large`, `name`, `code`, `case`, `stripes` |  | A ready-made look. Laid out for the size of label. |
| `shows` | list of `logo`, `name`, `code`, `serial`, `kit`, `program`, `qr` |  | What the look shows. Its own choice when left out. |
| `words` | `auto`, `right`, `left`, `under` |  | Where a look’s words go. |
| `code_size` | `small`, `medium`, `large` |  | How big a look’s code to scan is. |
| `template` | object |  | What is drawn, back to front: `elements`, each with its `type` (qr, stripes, text, box, image, items) and its place in inches. Text holds fields like `{{name}}`. What doesn’t fit the label is moved onto it. |
| `template.elements` | list of object |  | At most 40. |
| `template.from` | object |  | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |

```http
PATCH /api/v1/label-designs/1
{ "name": "Big code, for cables" }
```

200 OK

```json
{
  "id": 1,
  "name": "Big code, for cables",
  "format": "sheet30",
  "kind": "item",
  "is_default": true,
  "updated_at": "2026-12-10T17:00:00.000Z",
  "look": "large",
  "template": {
    "elements": [
      { "type": "qr", "x": 0.07, "y": 0.07, "size": 0.86, "part": "qr" },
      {
        "type": "text",
        "x": 1,
        "y": 0.124,
        "w": 1.555,
        "h": 0.55,
        "text": "{{name}}",
        "size": 15.1,
        "font": "outfit",
        "weight": 700,
        "align": "left",
        "rot": 0,
        "fit": "wrap",
        "part": "name"
      },
      {
        "type": "text",
        "x": 1,
        "y": 0.674,
        "w": 1.555,
        "h": 0.203,
        "text": "S/N {{serial}}",
        "size": 12.5,
        "font": "outfit",
        "weight": 600,
        "align": "left",
        "rot": 0,
        "fit": "shrink",
        "part": "serial"
      }
    ],
    "from": {
      "look": "large",
      "on": {
        "logo": false,
        "name": true,
        "code": false,
        "serial": true,
        "kit": false,
        "program": false,
        "qr": false
      },
      "words": "auto",
      "size": "large"
    }
  },
  "warnings": []
}
```

## `DELETE /label-designs/{id}`

Delete a label design. Labels already on gear keep scanning. `instead` says what prints now where it printed by itself.

- **Needs:** A key with `catalog:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [LabelDesignGone](/docs/developers/rest/shapes#labeldesigngone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The design. |

```http
DELETE /api/v1/label-designs/1
```

200 OK

```json
{ "deleted": true, "id": 1, "instead": "the built-in layout" }
```
