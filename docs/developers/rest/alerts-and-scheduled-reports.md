---
title: "Alerts and scheduled reports"
description: "Added by the same plugin: being told when a figure crosses a line, and reports sent by themselves."
sidebar_position: 45
---

Added by the same plugin: being told when a figure crosses a line, and reports sent by themselves.

## `GET /figure-alerts`

The alerts on figures. The ones the person signed in set or gets; all of them for an administrator and a key. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:read`, or a person whose role allows `reports`.
- **Answers:** 200 with [FigureAlerts](/docs/developers/rest/shapes#figurealerts).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/figure-alerts
```

200 OK

```json
{
  "alerts": [
    {
      "id": 1,
      "figure": "core.overdue",
      "words": "Overdue now is above 5",
      "how": "above",
      "than": 5,
      "span": "30",
      "was": "before",
      "state": "pending",
      "value": null,
      "note": "",
      "since": null,
      "checked_at": null,
      "tells": [1]
    }
  ]
}
```

## `POST /figure-alerts`

Be told when a figure crosses a line. It counts with the rights of the person who sets it, speaks once when the line is crossed, and raises `figure_alert`, which a workflow can start from. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 201 with [FigureAlert](/docs/developers/rest/shapes#figurealert).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewFigureAlert`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `figure` | text | yes | Its `key` in `GET /figures`, like `core.picked_up`. At most 90 characters. |
| `how` | `above`, `below`, `rises`, `falls` | yes | above and below: the figure itself. rises and falls: its change, in percent. |
| `than` | anything | yes | Money in whole cents, a share in percent. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | The days it is counted over. 30 when left out. |
| `was` | `before`, `year` |  | What a change is held against. |
| `to` | list of whole number |  | Members of staff to tell: for an administrator. You, when left out. |

```http
POST /api/v1/figure-alerts
{ "figure": "core.overdue", "how": "above", "than": 5 }
```

201 Created

```json
{
  "id": 1,
  "figure": "core.overdue",
  "words": "Overdue now is above 5",
  "how": "above",
  "than": 5,
  "span": "30",
  "was": "before",
  "state": "pending",
  "value": null,
  "note": "",
  "since": null,
  "checked_at": null,
  "tells": [1]
}
```

## `POST /figure-alerts/{id}/pause`

Pause an alert. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [FigureAlert](/docs/developers/rest/shapes#figurealert).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The alert. |

```http
POST /api/v1/figure-alerts/1/pause
```

200 OK

```json
{
  "id": 1,
  "figure": "core.overdue",
  "words": "Overdue now is above 5",
  "how": "above",
  "than": 5,
  "span": "30",
  "was": "before",
  "state": "paused",
  "value": null,
  "note": "",
  "since": null,
  "checked_at": null,
  "tells": [1]
}
```

## `POST /figure-alerts/{id}/resume`

Turn an alert on again. It begins afresh. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [FigureAlert](/docs/developers/rest/shapes#figurealert).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The alert. |

```http
POST /api/v1/figure-alerts/1/resume
```

200 OK

```json
{
  "id": 1,
  "figure": "core.overdue",
  "words": "Overdue now is above 5",
  "how": "above",
  "than": 5,
  "span": "30",
  "was": "before",
  "state": "pending",
  "value": null,
  "note": "",
  "since": null,
  "checked_at": null,
  "tells": [1]
}
```

## `DELETE /figure-alerts/{id}`

Take an alert away. Answers how it was. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:write`, or a person whose role allows `reports`.
- **Answers:** 200 with [FigureAlert](/docs/developers/rest/shapes#figurealert).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The alert. |

```http
DELETE /api/v1/figure-alerts/1
```

200 OK

```json
{
  "id": 1,
  "figure": "core.overdue",
  "words": "Overdue now is above 5",
  "how": "above",
  "than": 5,
  "span": "30",
  "was": "before",
  "state": "pending",
  "value": null,
  "note": "",
  "since": null,
  "checked_at": null,
  "tells": [1]
}
```

## `GET /report-sends`

The reports that are sent by themselves. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 200 with [ReportSends](/docs/developers/rest/shapes#reportsends).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/report-sends
```

200 OK

```json
{
  "sends": [
    {
      "id": 1,
      "what": "report/core.bookings",
      "title": "Overview",
      "format": "pdf",
      "span": "7",
      "freq": "weekly",
      "weekday": 1,
      "monthday": 1,
      "hour": 7,
      "to": [1],
      "on": true
    }
  ],
  "sendable": [
    { "what": "board/overview", "label": "Overview", "group": "Dashboards" },
    { "what": "board/operations", "label": "Day to day", "group": "Dashboards" }
  ]
}
```

`sendable` had 45; two are shown.

## `POST /report-sends`

Send a report every day, week or month. By email to staff, each with what they may see themselves. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 201 with [ReportSend](/docs/developers/rest/shapes#reportsend).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewReportSend`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `what` | text | yes | At most 100 characters. |
| `format` | `pdf`, `csv` |  |  |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | The last 7 days when left out. |
| `freq` | `daily`, `weekly`, `monthly` | yes |  |
| `weekday` | whole number |  | Weekly: 1 is Monday. 1 to 7. |
| `monthday` | whole number |  | Monthly. 1 to 28. |
| `hour` | whole number | yes | 0 to 23. |
| `to` | list of whole number | yes | The members of staff. |

```http
POST /api/v1/report-sends
{
  "what": "report/core.bookings",
  "format": "pdf",
  "span": "7",
  "freq": "weekly",
  "weekday": 1,
  "hour": 7,
  "to": [1]
}
```

201 Created

```json
{
  "id": 1,
  "what": "report/core.bookings",
  "title": "Overview",
  "format": "pdf",
  "span": "7",
  "freq": "weekly",
  "weekday": 1,
  "monthday": 1,
  "hour": 7,
  "to": [1],
  "on": true
}
```

## `POST /report-sends/{id}/send`

Send one now. Once a minute at most. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 200 with [ReportSend](/docs/developers/rest/shapes#reportsend).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The scheduled report. |

```http
POST /api/v1/report-sends/1/send
```

200 OK

```json
{
  "id": 1,
  "what": "report/core.bookings",
  "title": "Overview",
  "format": "pdf",
  "span": "7",
  "freq": "weekly",
  "weekday": 1,
  "monthday": 1,
  "hour": 7,
  "to": [1],
  "on": true
}
```

## `POST /report-sends/{id}/pause`

Pause one. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 200 with [ReportSend](/docs/developers/rest/shapes#reportsend).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The scheduled report. |

```http
POST /api/v1/report-sends/1/pause
```

200 OK

```json
{
  "id": 1,
  "what": "report/core.bookings",
  "title": "Overview",
  "format": "pdf",
  "span": "7",
  "freq": "weekly",
  "weekday": 1,
  "monthday": 1,
  "hour": 7,
  "to": [1],
  "on": false
}
```

## `POST /report-sends/{id}/resume`

Turn one on again. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 200 with [ReportSend](/docs/developers/rest/shapes#reportsend).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The scheduled report. |

```http
POST /api/v1/report-sends/1/resume
```

200 OK

```json
{
  "id": 1,
  "what": "report/core.bookings",
  "title": "Overview",
  "format": "pdf",
  "span": "7",
  "freq": "weekly",
  "weekday": 1,
  "monthday": 1,
  "hour": 7,
  "to": [1],
  "on": true
}
```

## `DELETE /report-sends/{id}`

Take one away. Answers how it was. What was sent stays sent. 404 `not_installed` while the Reports and dashboards plugin isn’t installed.

- **Needs:** A key with `reports:manage`, or a person whose role allows `dashboards.admin`.
- **Answers:** 200 with [ReportSend](/docs/developers/rest/shapes#reportsend).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The scheduled report. |

```http
DELETE /api/v1/report-sends/1
```

200 OK

```json
{
  "id": 1,
  "what": "report/core.bookings",
  "title": "Overview",
  "format": "pdf",
  "span": "7",
  "freq": "weekly",
  "weekday": 1,
  "monthday": 1,
  "hour": 7,
  "to": [1],
  "on": true
}
```
