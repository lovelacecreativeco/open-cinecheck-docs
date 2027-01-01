---
title: "Reports and dashboards"
description: "Added by the Reports and dashboards plugin: every figure, over any days, and what people put together from them."
sidebar_position: 44
---

Added by the Reports and dashboards plugin: every figure, over any days, and what people put together from them.

## `GET /reports`

Every report. From the Reports and dashboards plugin (404 while it isn’t installed). In its sections, with what is installed and this role may see.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [ReportSections](/docs/developers/rest/shapes#reportsections).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/reports
```

200 OK

```json
{
  "sections": [
    {
      "key": "bookings",
      "label": "Bookings",
      "reports": [
        {
          "name": "core.bookings",
          "title": "Overview",
          "about": "How many were made, picked up and cancelled, when, and for whom.",
          "starred": false
        },
        {
          "name": "core.returns",
          "title": "Returns and lateness",
          "about": "What came back, how much of it late, and who with.",
          "starred": false
        }
      ]
    },
    {
      "key": "sales",
      "label": "Sales",
      "reports": [
        {
          "name": "pricing.sales",
          "title": "Overview",
          "about": "What was invoiced, to whom, and what still has to be.",
          "starred": false
        },
        {
          "name": "pricing.gear",
          "title": "Income by gear",
          "about": "What earns the most: each model and kit, and each category.",
          "starred": false
        }
      ]
    }
  ]
}
```

`sections` had 10; two are shown. `reports` had 5; two are shown. `reports` had 6; two are shown.

## `GET /report`

One report, over any days. Its figures beside the days before, who and what they are made of, and its lists. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [Report](/docs/developers/rest/shapes#report).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | The report, as in `GET /reports`. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | Which days. The last 30 when nothing is asked. |
| `from` | day |  | Or the first day, with `to`. |
| `to` | day |  | And the last. |
| `was` | `before`, `year`, `none` |  | What to hold them against. |
| `every` | `day`, `week`, `month`, `quarter`, `year` |  | What a chart counts in. As fits the days when left out. |
| `only` | text |  | Only what belongs to these: `category:3,group:12`, by a `key` from a part’s rows. |
| `figure` | text |  | The figure `drawn` and its parts are about, when it has several. |
| `top` | whole number |  | How many rows each part has at most. 10 when left out, up to 1000. |

```http
GET /api/v1/report?name=core.bookings&span=7&top=3
```

200 OK

```json
{
  "name": "core.bookings",
  "title": "Overview",
  "about": "How many were made, picked up and cancelled, when, and for whom.",
  "section": "bookings",
  "section_label": "Bookings",
  "at": "2026-12-10T17:00:00.000Z",
  "days": {
    "from": "2026-12-04",
    "to": "2026-12-10",
    "words": "last 7 days",
    "dates": "Dec 4 to Dec 10",
    "was": {
      "from": "2026-11-27",
      "to": "2026-12-03",
      "words": "the 7 days before",
      "stretches": [
        { "from": "2026-11-27", "to": "2026-11-27", "say": "Friday, November 27" },
        { "from": "2026-11-28", "to": "2026-11-28", "say": "Saturday, November 28" }
      ]
    },
    "every": "day",
    "stretches": [
      { "from": "2026-12-04", "to": "2026-12-04", "label": "Dec 4", "say": "Friday, December 4" },
      { "from": "2026-12-05", "to": "2026-12-05", "label": "Dec 5", "say": "Saturday, December 5" }
    ]
  },
  "figures": [
    {
      "key": "core.booked",
      "label": "Bookings made",
      "about": "Made in these days, for whenever they are. Cancelled ones aren’t counted.",
      "unit": "number",
      "now": false,
      "section": "bookings",
      "value": 0,
      "shown": "0",
      "was": 0,
      "was_shown": "0",
      "change": null,
      "good": null,
      "series": [0, 0],
      "was_series": [0, 0],
      "by": ["weekday", "hour"]
    },
    {
      "key": "core.picked_up",
      "label": "Bookings picked up",
      "about": "Something was handed over in these days. Each counts once, on the first of them.",
      "unit": "number",
      "now": false,
      "section": "bookings",
      "value": 0,
      "shown": "0",
      "was": 0,
      "was_shown": "0",
      "change": null,
      "good": null,
      "series": [0, 0],
      "was_series": [0, 0],
      "by": ["weekday", "hour"]
    }
  ],
  "drawn": "core.booked",
  "parts": [
    {
      "title": "Picked up by day of the week",
      "figure": "core.picked_up",
      "unit": "number",
      "by": "weekday",
      "by_label": "Day of the week",
      "rows": [],
      "more": null
    },
    {
      "title": "Picked up by hour",
      "figure": "core.picked_up",
      "unit": "number",
      "by": "hour",
      "by_label": "Hour",
      "rows": [],
      "more": null
    },
    {
      "title": "Picked up by group",
      "figure": "core.picked_up",
      "unit": "number",
      "by": "group",
      "by_label": "Group",
      "rows": [],
      "more": null
    },
    {
      "title": "Picked up by borrower",
      "figure": "core.picked_up",
      "unit": "number",
      "by": "borrower",
      "by_label": "Borrower",
      "rows": [],
      "more": null
    }
  ],
  "lists": [],
  "unfinished": null,
  "filters": [
    { "by": "group", "label": "Group", "chosen": null, "options": [] },
    { "by": "borrower", "label": "Borrower", "chosen": null, "options": [] }
  ],
  "currency": "USD"
}
```

`stretches` had 7; two are shown. `stretches` had 7; two are shown. `figures` had 5; two are shown. `series` had 7; two are shown. `was_series` had 7; two are shown. `by` had 8; two are shown. `series` had 7; two are shown. `was_series` had 7; two are shown. `by` had 8; two are shown.

## `GET /report-file`

A report or a dashboard as a PDF or a CSV. In `base64`, as the page’s buttons make it: to keep, or to attach to an email. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [Paper](/docs/developers/rest/shapes#paper).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | The report. Or a dashboard, in `board`. |
| `board` | text |  | The dashboard, as in `GET /dashboards`. |
| `format` | `pdf`, `csv` |  | pdf when left out. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | Which days. The last 30 when nothing is asked. |
| `from` | day |  | Or the first day, with `to`. |
| `to` | day |  | And the last. |
| `was` | `before`, `year`, `none` |  | What to hold them against. |
| `every` | `day`, `week`, `month`, `quarter`, `year` |  | What a chart counts in. As fits the days when left out. |
| `only` | text |  | Only what belongs to these: `category:3,group:12`, by a `key` from a part’s rows. |

```http
GET /api/v1/report-file?name=core.bookings&format=csv&span=7
```

200 OK

```json
{
  "filename": "bookings-overview.csv",
  "base64": "Qm9va2luZ3M6IE92ZXJ2aWV3DQpEYXlzLExhc3QgNyBkYXlzOiBEZWMgNCB0byBEZWMgMTANCkhlbGQgYWdhaW5zdCxUaGUgNyBkYXlzIGJlZm9yZQ0KQ291bnRlZCwyMDI2LTEyLTEwIDA5OjAwDQoNClRoZSBmaWd1cmVzDQpGaWd1cmUsVmFsdWUsVGhlIDcgZGF5cyBiZWZvcmUsQ2hhbmdlDQpCb29raW5ncyBtYWRlLDAsMCwNCkJvb2tpbmdzIHBpY2tlZCB1cCwwLDAsDQpCb29raW5ncyBjYW5jZWxsZWQsMCwwLA0KTmV2ZXIgcGlja2VkIHVwLDAsMCwNCkJvb2tpbmdzIGFoZWFkIChub3cpLDExLCwNCg0KQnkgZGF5DQpXaGVuLEJvb2tpbmdzIG1hZGUsQm9va2luZ3MgcGlja2VkIHVwLEJvb2tpbmdzIGNhbmNlbGxlZCxOZXZlciBwaWNrZWQgdXANCiJGcmlkYXksIERlY2VtYmVyIDQiLDAsMCwwLDANCiJTYXR1cmRheSwgRGVjZW1iZXIgNSIsMCwwLDAsMA0KIlN1bmRheSwgRGVjZW1iZXIgNiIsMCwwLDAsMA0KIk1vbmRheSwgRGVjZW1iZXIgNyIsMCwwLDAsMA0KIlR1ZXNkYXksIERlY2VtYmVyIDgiLDAsMCwwLDANCiJXZWRuZXNkYXksIERlY2VtYmVyIDkiLDAsMCwwLDANCiJUaHVyc2RheSwgRGVjZW1iZXIgMTAiLDAsMCwwLDANCg0KUGlja2VkIHVwIGJ5IGRheSBvZiB0aGUgd2Vlaw0KRGF5IG9mIHRoZSB3ZWVrLFZhbHVlDQoNClBpY2tlZCB1cCBieSBob3VyDQpIb3VyLFZhbHVlDQoNClBpY2tlZCB1cCBieSBncm91cA0KR3JvdXAsVmFsdWUNCg0KUGlja2VkIHVwIGJ5IGJvcnJvd2VyDQpCb3Jyb3dlcixWYWx1ZQ0K"
}
```

## `GET /figures`

Every figure there is. What each counts, what it can be told apart by, and the report it is on. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [FigureList](/docs/developers/rest/shapes#figurelist).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/figures
```

200 OK

```json
{
  "currency": "USD",
  "figures": [
    {
      "key": "core.booked",
      "label": "Bookings made",
      "about": "Made in these days, for whenever they are. Cancelled ones aren’t counted.",
      "section": "bookings",
      "section_label": "Bookings",
      "unit": "number",
      "average": false,
      "now": false,
      "by": [{ "key": "weekday", "label": "Day of the week" }, { "key": "hour", "label": "Hour" }],
      "report": "core.bookings"
    },
    {
      "key": "core.picked_up",
      "label": "Bookings picked up",
      "about": "Something was handed over in these days. Each counts once, on the first of them.",
      "section": "bookings",
      "section_label": "Bookings",
      "unit": "number",
      "average": false,
      "now": false,
      "by": [{ "key": "weekday", "label": "Day of the week" }, { "key": "hour", "label": "Hour" }],
      "report": "core.bookings"
    }
  ]
}
```

`figures` had 108; two are shown. `by` had 8; two are shown. `by` had 8; two are shown.

## `GET /figure`

One figure, over any days. The number a program or a workflow decides by. `by` also says who or what it is made of. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [FigureRead](/docs/developers/rest/shapes#figureread).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `figure` | text |  | Its `key` in `GET /figures`, like `core.overdue`. |
| `by` | text |  | One of its `by`, like `model`. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | Which days. The last 30 when nothing is asked. |
| `from` | day |  | Or the first day, with `to`. |
| `to` | day |  | And the last. |
| `was` | `before`, `year`, `none` |  | What to hold them against. |
| `every` | `day`, `week`, `month`, `quarter`, `year` |  | What a chart counts in. As fits the days when left out. |
| `only` | text |  | Only what belongs to these: `category:3,group:12`, by a `key` from a part’s rows. |
| `top` | whole number |  | How many rows each part has at most. 10 when left out, up to 1000. |

```http
GET /api/v1/figure?figure=core.pieces_out&span=30&by=model&top=3
```

200 OK

```json
{
  "key": "core.pieces_out",
  "label": "Pieces handed over",
  "about": "Every piece handed over in these days, and the pieces of counted stock. One that went out twice counts twice.",
  "unit": "number",
  "now": false,
  "section": "gear",
  "value": 0,
  "shown": "0",
  "was": 0,
  "was_shown": "0",
  "change": null,
  "good": null,
  "series": [0, 0],
  "was_series": [0, 0],
  "by": ["weekday", "hour"],
  "currency": "USD",
  "days": {
    "from": "2026-11-11",
    "to": "2026-12-10",
    "words": "last 30 days",
    "dates": "Nov 11 to Dec 10",
    "was": {
      "from": "2026-10-12",
      "to": "2026-11-10",
      "words": "the 30 days before",
      "stretches": [
        { "from": "2026-10-12", "to": "2026-10-12", "say": "Monday, October 12" },
        { "from": "2026-10-13", "to": "2026-10-13", "say": "Tuesday, October 13" }
      ]
    },
    "every": "day",
    "stretches": [
      {
        "from": "2026-11-11",
        "to": "2026-11-11",
        "label": "Nov 11",
        "say": "Wednesday, November 11"
      },
      {
        "from": "2026-11-12",
        "to": "2026-11-12",
        "label": "Nov 12",
        "say": "Thursday, November 12"
      }
    ]
  },
  "part": {
    "title": "Pieces handed over: model",
    "figure": "core.pieces_out",
    "unit": "number",
    "by": "model",
    "by_label": "Model",
    "rows": [],
    "more": null
  }
}
```

`series` had 30; two are shown. `was_series` had 30; two are shown. `by` had 13; two are shown. `stretches` had 30; two are shown. `stretches` had 30; two are shown.

## `POST /reports/star`

Star a report, or take its star off. Starred ones stand on top for the person signed in. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`ReportStar`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 90 characters. |
| `on` | yes or no | yes |  |

```http
POST /api/v1/reports/star
{ "name": "core.bookings", "on": true }
```

200 OK

```json
{ "message": "Starred: Overview stands on top of the reports." }
```

## `GET /dashboards`

The dashboards. The ready-made ones, the shared ones, and the ones of whoever is signed in. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [Dashboards](/docs/developers/rest/shapes#dashboards).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/dashboards
```

200 OK

```json
{
  "first": "overview",
  "dashboards": [
    {
      "board": "overview",
      "name": "Overview",
      "about": "How busy it is, what is out, and what is late.",
      "kind": "made",
      "shared": true,
      "first": false,
      "span": "30",
      "was": "before",
      "may_change": false
    },
    {
      "board": "operations",
      "name": "Day to day",
      "about": "What went out and came back, how far ahead people book, and what was late.",
      "kind": "made",
      "shared": true,
      "first": false,
      "span": "30",
      "was": "before",
      "may_change": false
    }
  ]
}
```

`dashboards` had 7; two are shown.

## `GET /dashboard`

One dashboard, with what each widget shows. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [DashboardWhole](/docs/developers/rest/shapes#dashboardwhole).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `board` | text |  | The dashboard, as in `GET /dashboards`. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | Which days. The last 30 when nothing is asked. |
| `from` | day |  | Or the first day, with `to`. |
| `to` | day |  | And the last. |
| `was` | `before`, `year`, `none` |  | What to hold them against. |
| `every` | `day`, `week`, `month`, `quarter`, `year` |  | What a chart counts in. As fits the days when left out. |
| `only` | text |  | Only what belongs to these: `category:3,group:12`, by a `key` from a part’s rows. |

```http
GET /api/v1/dashboard?board=overview&span=7
```

200 OK

```json
{
  "board": "overview",
  "name": "Overview",
  "about": "How busy it is, what is out, and what is late.",
  "kind": "made",
  "shared": true,
  "first": false,
  "span": "30",
  "was": "before",
  "may_change": false,
  "days": {
    "from": "2026-12-04",
    "to": "2026-12-10",
    "words": "last 7 days",
    "dates": "Dec 4 to Dec 10",
    "was": {
      "from": "2026-11-27",
      "to": "2026-12-03",
      "words": "the 7 days before",
      "stretches": [
        { "from": "2026-11-27", "to": "2026-11-27", "say": "Friday, November 27" },
        { "from": "2026-11-28", "to": "2026-11-28", "say": "Saturday, November 28" }
      ]
    },
    "every": "day",
    "stretches": [
      { "from": "2026-12-04", "to": "2026-12-04", "label": "Dec 4", "say": "Friday, December 4" },
      { "from": "2026-12-05", "to": "2026-12-05", "label": "Dec 5", "say": "Saturday, December 5" }
    ]
  },
  "widgets": [
    {
      "id": "w1",
      "key": "number.core--picked_up",
      "title": "Bookings picked up",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Bookings picked up",
        "number": {
          "value": "0",
          "hint": "Last 7 days",
          "href": "/admin/p/dashboards/report?span=7&name=core.bookings&figure=core.picked_up"
        }
      },
      "failed": false
    },
    {
      "id": "w2",
      "key": "number.core--out_now",
      "title": "Pieces out now",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Pieces out now",
        "number": { "value": "1", "hint": "Now", "href": "/admin/p/dashboards/report?span=7&name=core.use" }
      },
      "failed": false
    }
  ]
}
```

`stretches` had 7; two are shown. `stretches` had 7; two are shown. `widgets` had 8; two are shown.

## `GET /dashboard-widgets`

What a dashboard can hold. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [DashboardWidgets](/docs/developers/rest/shapes#dashboardwidgets).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/dashboard-widgets
```

200 OK

```json
{
  "widgets": [
    {
      "key": "number.core--booked",
      "title": "Bookings made",
      "about": "Made in these days, for whenever they are. Cancelled ones aren’t counted.",
      "section": "Bookings",
      "sizes": ["quarter", "sixth", "third", "half"],
      "choices": []
    },
    {
      "key": "over.core--booked",
      "title": "Bookings made over time",
      "about": "Made in these days, for whenever they are. Cancelled ones aren’t counted.",
      "section": "Bookings",
      "sizes": ["half", "third", "full"],
      "choices": [
        { "key": "area", "label": "Area" },
        { "key": "line", "label": "Line" },
        { "key": "bars", "label": "Columns" }
      ]
    }
  ]
}
```

`widgets` had 811; two are shown.

## `POST /dashboards`

Make a dashboard. For the person signed in: an empty one, or a copy. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 201 with [DashboardWhole](/docs/developers/rest/shapes#dashboardwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewDashboard`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `from` | text |  | The `board` to copy. Empty without it. At most 40 characters. |

**Refused, because a dashboard belongs to a person**

```http
POST /api/v1/dashboards
{ "name": "Mornings" }
```

409 Conflict

```json
{
  "error": {
    "code": "refused",
    "message": "Dashboards belong to a person. Sign in from an app, or use the page."
  }
}
```

```http
POST /api/v1/dashboards
{ "name": "Mornings", "from": "overview" }
```

201 Created

```json
{
  "board": "1",
  "name": "Mornings",
  "about": "How busy it is, what is out, and what is late.",
  "kind": "mine",
  "shared": false,
  "first": false,
  "span": "30",
  "was": "before",
  "may_change": true,
  "days": {
    "from": "2026-11-11",
    "to": "2026-12-10",
    "words": "last 30 days",
    "dates": "Nov 11 to Dec 10",
    "was": {
      "from": "2026-10-12",
      "to": "2026-11-10",
      "words": "the 30 days before",
      "stretches": [
        { "from": "2026-10-12", "to": "2026-10-12", "say": "Monday, October 12" },
        { "from": "2026-10-13", "to": "2026-10-13", "say": "Tuesday, October 13" }
      ]
    },
    "every": "day",
    "stretches": [
      {
        "from": "2026-11-11",
        "to": "2026-11-11",
        "label": "Nov 11",
        "say": "Wednesday, November 11"
      },
      {
        "from": "2026-11-12",
        "to": "2026-11-12",
        "label": "Nov 12",
        "say": "Thursday, November 12"
      }
    ]
  },
  "widgets": [
    {
      "id": "w1",
      "key": "number.core--picked_up",
      "title": "Bookings picked up",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Bookings picked up",
        "number": {
          "value": "0",
          "hint": "Last 30 days",
          "href": "/admin/p/dashboards/report?name=core.bookings&figure=core.picked_up"
        }
      },
      "failed": false
    },
    {
      "id": "w2",
      "key": "number.core--out_now",
      "title": "Pieces out now",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Pieces out now",
        "number": { "value": "1", "hint": "Now", "href": "/admin/p/dashboards/report?name=core.use" }
      },
      "failed": false
    }
  ]
}
```

`stretches` had 30; two are shown. `stretches` had 30; two are shown. `widgets` had 8; two are shown.

## `PATCH /dashboards/{id}`

Rename a dashboard, share it, or choose its days. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [DashboardWhole](/docs/developers/rest/shapes#dashboardwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The dashboard’s number, its `board`. A ready-made one has a name instead: copy it first. |

The body (`DashboardChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `about` | text |  | At most 300 characters. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  |  |
| `was` | `before`, `year`, `none` |  |  |
| `shared` | yes or no |  | Everybody who may see reports sees it. |
| `first` | yes or no |  | It opens first for everybody who hasn’t chosen their own: for an administrator. |

```http
PATCH /api/v1/dashboards/1
{ "span": "7", "shared": true }
```

200 OK

```json
{
  "board": "1",
  "name": "Mornings",
  "about": "How busy it is, what is out, and what is late.",
  "kind": "mine",
  "shared": true,
  "first": false,
  "span": "7",
  "was": "before",
  "may_change": true,
  "days": {
    "from": "2026-12-04",
    "to": "2026-12-10",
    "words": "last 7 days",
    "dates": "Dec 4 to Dec 10",
    "was": {
      "from": "2026-11-27",
      "to": "2026-12-03",
      "words": "the 7 days before",
      "stretches": [
        { "from": "2026-11-27", "to": "2026-11-27", "say": "Friday, November 27" },
        { "from": "2026-11-28", "to": "2026-11-28", "say": "Saturday, November 28" }
      ]
    },
    "every": "day",
    "stretches": [
      { "from": "2026-12-04", "to": "2026-12-04", "label": "Dec 4", "say": "Friday, December 4" },
      { "from": "2026-12-05", "to": "2026-12-05", "label": "Dec 5", "say": "Saturday, December 5" }
    ]
  },
  "widgets": [
    {
      "id": "w1",
      "key": "number.core--picked_up",
      "title": "Bookings picked up",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Bookings picked up",
        "number": {
          "value": "0",
          "hint": "Last 7 days",
          "href": "/admin/p/dashboards/report?name=core.bookings&figure=core.picked_up"
        }
      },
      "failed": false
    },
    {
      "id": "w2",
      "key": "number.core--out_now",
      "title": "Pieces out now",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Pieces out now",
        "number": { "value": "1", "hint": "Now", "href": "/admin/p/dashboards/report?name=core.use" }
      },
      "failed": false
    }
  ]
}
```

`stretches` had 7; two are shown. `stretches` had 7; two are shown. `widgets` had 8; two are shown.

## `POST /dashboards/{id}/arrange`

Take one step in arranging a dashboard. Add, move, resize or remove a widget, as on its page. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [DashboardWhole](/docs/developers/rest/shapes#dashboardwhole).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The dashboard’s number, its `board`. A ready-made one has a name instead: copy it first. |

The body (`DashboardStep`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `do` | `add`, `remove`, `earlier`, `later`, `place`, `size`, `choose`, `words` | yes |  |
| `id` | text |  | The widget on this dashboard, for every step but `add`. |
| `key` | text |  | Which one to add. |
| `size` | text |  |  |
| `choice` | text |  |  |
| `text` | text |  |  |
| `before` | text |  | With `place`, the widget to go before. At the end without it. |

```http
POST /api/v1/dashboards/1/arrange
{ "do": "add", "key": "number.core--overdue", "size": "quarter" }
```

200 OK

```json
{
  "board": "1",
  "name": "Mornings",
  "about": "How busy it is, what is out, and what is late.",
  "kind": "mine",
  "shared": true,
  "first": false,
  "span": "7",
  "was": "before",
  "may_change": true,
  "days": {
    "from": "2026-12-04",
    "to": "2026-12-10",
    "words": "last 7 days",
    "dates": "Dec 4 to Dec 10",
    "was": {
      "from": "2026-11-27",
      "to": "2026-12-03",
      "words": "the 7 days before",
      "stretches": [
        { "from": "2026-11-27", "to": "2026-11-27", "say": "Friday, November 27" },
        { "from": "2026-11-28", "to": "2026-11-28", "say": "Saturday, November 28" }
      ]
    },
    "every": "day",
    "stretches": [
      { "from": "2026-12-04", "to": "2026-12-04", "label": "Dec 4", "say": "Friday, December 4" },
      { "from": "2026-12-05", "to": "2026-12-05", "label": "Dec 5", "say": "Saturday, December 5" }
    ]
  },
  "widgets": [
    {
      "id": "w1",
      "key": "number.core--picked_up",
      "title": "Bookings picked up",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Bookings picked up",
        "number": {
          "value": "0",
          "hint": "Last 7 days",
          "href": "/admin/p/dashboards/report?name=core.bookings&figure=core.picked_up"
        }
      },
      "failed": false
    },
    {
      "id": "w2",
      "key": "number.core--out_now",
      "title": "Pieces out now",
      "size": "quarter",
      "choice": null,
      "text": "",
      "body": {
        "title": "Pieces out now",
        "number": { "value": "1", "hint": "Now", "href": "/admin/p/dashboards/report?name=core.use" }
      },
      "failed": false
    }
  ]
}
```

`stretches` had 7; two are shown. `stretches` had 7; two are shown. `widgets` had 9; two are shown.

## `POST /dashboards/first`

Choose the dashboard that opens first. For the person signed in. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`DashboardFirst`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `board` | text | yes | Empty goes back to the usual one. At most 40 characters. |

```http
POST /api/v1/dashboards/first
{ "board": "1" }
```

200 OK

```json
{ "message": "Mornings opens first now." }
```

## `DELETE /dashboards/{id}`

Delete a dashboard. The numbers on it belong to the reports and stay. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The dashboard’s number, its `board`. A ready-made one has a name instead: copy it first. |

```http
DELETE /api/v1/dashboards/1
```

200 OK

```json
{ "message": "Mornings is deleted." }
```

## `GET /goals`

The goals, and how each stands. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [Goals](/docs/developers/rest/shapes#goals).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/goals
```

200 OK

```json
{
  "goals": [
    {
      "id": 1,
      "figure": "core.picked_up",
      "label": "Bookings picked up",
      "every": "month",
      "period": "December 2026",
      "target": 40,
      "target_shown": "40",
      "most": false,
      "value": 0,
      "shown": "0",
      "state": "behind",
      "words": "Behind: 40 to go. December 2026"
    }
  ]
}
```

## `POST /goals`

Set a goal. One for each figure and stretch: setting it again changes the number. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 201 with [Goal](/docs/developers/rest/shapes#goal).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewGoal`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `figure` | text | yes | Its `key` in `GET /figures`, like `core.picked_up`. At most 90 characters. |
| `every` | `month`, `quarter`, `year` | yes | When it starts again. |
| `target` | anything | yes | Money in whole cents, a share in percent. |
| `most` | yes or no |  | Stay under it. |

```http
POST /api/v1/goals
{ "figure": "core.picked_up", "every": "month", "target": 40 }
```

201 Created

```json
{
  "id": 1,
  "figure": "core.picked_up",
  "label": "Bookings picked up",
  "every": "month",
  "period": "December 2026",
  "target": 40,
  "target_shown": "40",
  "most": false,
  "value": 0,
  "shown": "0",
  "state": "behind",
  "words": "Behind: 40 to go. December 2026"
}
```

## `DELETE /goals/{id}`

Take a goal away. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The goal. |

```http
DELETE /api/v1/goals/1
```

200 OK

```json
{ "message": "The goal is gone. The figure stays as it is." }
```
