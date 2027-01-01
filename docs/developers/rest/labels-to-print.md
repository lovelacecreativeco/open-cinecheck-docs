---
title: "Labels to print"
description: "The print list, for a program that drives a label printer."
sidebar_position: 10
---

The print list, for a program that drives a label printer.

## `GET /label-queue`

Labels still to be printed. The print list: new gear whose code the program made, and labels to print again. At most 1,000, kits first. For a program that drives a label printer.

- **Needs:** A key with `catalog:read`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelQueue](/docs/developers/rest/shapes#labelqueue).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/label-queue
```

200 OK

```json
{
  "labels": [
    {
      "kind": "item",
      "id": 25,
      "code": "9X7BG8",
      "name": "Cinema camera body",
      "why": "worn",
      "added_at": "2026-12-10T17:00:00.000Z"
    }
  ]
}
```

## `POST /label-queue`

Put labels on the print list. One waiting already stays as it is. Retired and lost gear is left out. `added` says how many weren’t waiting.

- **Needs:** A key with `catalog:write`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelsAdded](/docs/developers/rest/shapes#labelsadded).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`QueueLabels`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_ids` | list of whole number |  | At most 500. |
| `kit_ids` | list of whole number |  | At most 500. |

```http
POST /api/v1/label-queue
{ "item_ids": [25] }
```

200 OK

```json
{ "added": 1 }
```

## `POST /label-queue/blank`

Make codes for blank labels. Labels printed before the gear is in the list. Nothing else is given these codes. Send them with the gear when you add it.

- **Needs:** A key with `catalog:write`, or a person whose role allows `labels`.
- **Answers:** 201 with [BlankLabels](/docs/developers/rest/shapes#blanklabels).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`BlankLabelCount`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number | yes | 1 to 300. |

```http
POST /api/v1/label-queue/blank
{ "count": 2 }
```

201 Created

```json
{ "codes": ["97G59N", "9AQAAF"], "made_at": "2026-12-10T17:00:00.000Z" }
```

## `DELETE /label-queue`

Take a label off the print list. Without printing it. One that isn’t waiting changes nothing.

- **Needs:** A key with `catalog:write`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelsRemoved](/docs/developers/rest/shapes#labelsremoved).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_id` | whole number |  | The item. Send this or `kit_id`. |
| `kit_id` | whole number |  | The kit. |

```http
DELETE /api/v1/label-queue?item_id=25
```

200 OK

```json
{ "removed": 0 }
```

## `POST /label-queue/printed`

Say that labels were printed. For a printer that isn’t this program’s: these come off the print list. A code that isn’t waiting changes nothing.

- **Needs:** A key with `catalog:write`, or a person whose role allows `labels`.
- **Answers:** 200 with [LabelsPrinted](/docs/developers/rest/shapes#labelsprinted).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`PrintedLabels`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `codes` | list of text | yes | As printed on the labels. At most 500. |

```http
POST /api/v1/label-queue/printed
{ "codes": ["9X7BG8"] }
```

200 OK

```json
{ "printed": 1 }
```
