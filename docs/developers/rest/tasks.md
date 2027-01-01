---
title: "Tasks"
description: "Added by the Tasks plugin: what the staff have to do, by when, and about which record."
sidebar_position: 17
---

Added by the Tasks plugin: what the staff have to do, by when, and about which record.

## `GET /tasks`

List tasks. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:read`, or a person whose role allows `tasks.use`.
- **Answers:** 200 with a list of [Task](/docs/developers/rest/shapes#task).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `state` | `open`, `done` |  | Only what is still to do, or only what is done. |
| `staff_id` | whole number |  | Only this person’s. |
| `due_by` | day |  | Only those due on this day or before. |
| `about_kind` | text |  | Only about this kind of record. |
| `about_id` | whole number |  | Only about the record with this id. Use it with `about_kind`. |

```http
GET /api/v1/tasks?state=open
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "title": "Find a panel for the big shoot",
      "notes": "Eastside may have one.",
      "due_on": "2027-03-03",
      "repeats": "",
      "staff_id": 1,
      "who": "Sam Rivera",
      "about_kind": "booking",
      "about_id": 24,
      "created_at": "2026-12-10T17:00:00.000Z",
      "done_at": null
    }
  ],
  "next_after": null
}
```

## `GET /tasks/{id}`

One task. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:read`, or a person whose role allows `tasks.use`.
- **Answers:** 200 with [Task](/docs/developers/rest/shapes#task).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The task. |

```http
GET /api/v1/tasks/1
```

200 OK

```json
{
  "id": 1,
  "title": "Find a panel for the big shoot",
  "notes": "Eastside may have one.",
  "due_on": "2027-03-03",
  "repeats": "",
  "staff_id": 1,
  "who": "Sam Rivera",
  "about_kind": "booking",
  "about_id": 24,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null
}
```

## `POST /tasks`

Add a task. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:write`, or a person whose role allows `tasks.use`.
- **Answers:** 201 with [Task](/docs/developers/rest/shapes#task).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddTaskBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `title` | text | yes | What is to be done. At most 160 characters. |
| `notes` | text |  | At most 2000 characters. |
| `due_on` | day |  | The day it is due. |
| `staff_id` | whole number |  | Who of the staff does it. |
| `repeats` | `day`, `weekdays`, `week`, `month` |  | How often it comes back; left out, once. |
| `about_kind` | text |  | What it is about: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. At most 40 characters. |
| `about_id` | whole number |  | The id of what it is about. 1 to 2000000000. |

```http
POST /api/v1/tasks
{
  "title": "Find a panel for the big shoot",
  "due_on": "2027-03-03",
  "staff_id": 1,
  "about_kind": "booking",
  "about_id": 24
}
```

201 Created

```json
{
  "id": 1,
  "title": "Find a panel for the big shoot",
  "notes": "",
  "due_on": "2027-03-03",
  "repeats": "",
  "staff_id": 1,
  "who": "Sam Rivera",
  "about_kind": "booking",
  "about_id": 24,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null
}
```

**One that comes back each week**

```http
POST /api/v1/tasks
{ "title": "Charge the batteries", "due_on": "2026-12-11", "repeats": "week" }
```

201 Created

```json
{
  "id": 2,
  "title": "Charge the batteries",
  "notes": "",
  "due_on": "2026-12-11",
  "repeats": "week",
  "staff_id": null,
  "who": "",
  "about_kind": "",
  "about_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null
}
```

## `PATCH /tasks/{id}`

Change a task, or give it to somebody. What is left out stays as it is. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:write`, or a person whose role allows `tasks.use`.
- **Answers:** 200 with [Task](/docs/developers/rest/shapes#task).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The task. |

The body (`UpdateTaskBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `title` | text |  | At most 160 characters. |
| `notes` | text |  | At most 2000 characters. |
| `due_on` | day |  | The day it is due. |
| `staff_id` | whole number |  | Who of the staff does it. |
| `repeats` | `day`, `weekdays`, `week`, `month` |  | How often it comes back; left out, once. |
| `about_kind` | text |  | What it is about: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. At most 40 characters. |
| `about_id` | whole number |  | The id of what it is about. 1 to 2000000000. |

```http
PATCH /api/v1/tasks/1
{ "notes": "Eastside may have one." }
```

200 OK

```json
{
  "id": 1,
  "title": "Find a panel for the big shoot",
  "notes": "Eastside may have one.",
  "due_on": "2027-03-03",
  "repeats": "",
  "staff_id": 1,
  "who": "Sam Rivera",
  "about_kind": "booking",
  "about_id": 24,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null
}
```

## `POST /tasks/{id}/done`

Tick a task done. One that repeats is written down again for its next day. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:write`, or a person whose role allows `tasks.use`.
- **Answers:** 200 with [Task](/docs/developers/rest/shapes#task).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The task. |

```http
POST /api/v1/tasks/1/done
```

200 OK

```json
{
  "id": 1,
  "title": "Find a panel for the big shoot",
  "notes": "Eastside may have one.",
  "due_on": "2027-03-03",
  "repeats": "",
  "staff_id": 1,
  "who": "Sam Rivera",
  "about_kind": "booking",
  "about_id": 24,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /tasks/{id}/reopen`

Open a task again. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:write`, or a person whose role allows `tasks.use`.
- **Answers:** 200 with [Task](/docs/developers/rest/shapes#task).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The task. |

```http
POST /api/v1/tasks/1/reopen
```

200 OK

```json
{
  "id": 1,
  "title": "Find a panel for the big shoot",
  "notes": "Eastside may have one.",
  "due_on": "2027-03-03",
  "repeats": "",
  "staff_id": 1,
  "who": "Sam Rivera",
  "about_kind": "booking",
  "about_id": 24,
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null
}
```

## `DELETE /tasks/{id}`

Remove a task. 404 `not_installed` while the Tasks plugin isn’t installed.

- **Needs:** A key with `tasks:write`, or a person whose role allows `tasks.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The task. |

```http
DELETE /api/v1/tasks/2
```

200 OK

```json
{ "message": "Done." }
```
