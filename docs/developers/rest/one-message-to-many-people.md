---
title: "One message to many people"
description: "Added by the Group email plugin. Nothing goes until it is sent."
sidebar_position: 58
---

Added by the Group email plugin. Nothing goes until it is sent.

## `GET /group-emails`

The last 50 messages to a group. From the Group email plugin (404 while it isn’t installed).

- **Needs:** A key with `group-email:write`, or a person whose role allows `group-email.use`.
- **Answers:** 200 with [GroupEmails](/docs/developers/rest/shapes#groupemails).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/group-emails
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "list": "Had or reserved gear in the last 12 months",
      "subject": "Closed on Friday",
      "message": "Hi {name}, we are closed this Friday.",
      "status": "stopped",
      "created_at": "2026-12-10T17:00:00.000Z",
      "done_at": "2026-12-10T17:00:00.000Z",
      "waiting": 1,
      "sent": 0,
      "no_address": 1
    }
  ]
}
```

## `POST /group-emails`

Write a message to a group. Nothing is sent: the answer says how many people it would go to. Send it within the hour. 404 `not_installed` while the Group email plugin isn’t installed.

- **Needs:** A key with `group-email:write`, or a person whose role allows `group-email.use`.
- **Answers:** 201 with [GroupEmail](/docs/developers/rest/shapes#groupemail).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewGroupEmail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `list` | `late`, `out`, `pickup`, `back`, `group`, `model`, `recent` | yes | `late`: has gear that is late now; `out`: has gear out now; `pickup`: picks up on a day; `back`: brings gear back on a day; `group`: is in a class or group; `model`: has one kind of gear out or reserved; `recent`: had or reserved gear in the last 12 months. |
| `day` | day |  | For `pickup` and `back`. |
| `group` | text |  | For `group`: its name. |
| `model_id` | whole number |  | For `model`. |
| `subject` | text | yes | At most 150 characters. |
| `message` | text | yes | `{name}` becomes each person’s name, here and in the subject. At most 5000 characters. |

```http
POST /api/v1/group-emails
{
  "list": "recent",
  "subject": "Closed on Friday",
  "message": "Hi {name}, we are closed this Friday."
}
```

201 Created

```json
{
  "id": 1,
  "list": "Had or reserved gear in the last 12 months",
  "subject": "Closed on Friday",
  "message": "Hi {name}, we are closed this Friday.",
  "status": "draft",
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null,
  "waiting": 1,
  "sent": 0,
  "no_address": 1
}
```

## `POST /group-emails/{id}/send`

Send a message to its group. It can’t be taken back. It goes to the people it was drafted for. 404 `not_installed` while the Group email plugin isn’t installed.

- **Needs:** A key with `group-email:write`, or a person whose role allows `group-email.use`.
- **Answers:** 200 with [GroupEmail](/docs/developers/rest/shapes#groupemail).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The message. |

```http
POST /api/v1/group-emails/1/send
```

200 OK

```json
{
  "id": 1,
  "list": "Had or reserved gear in the last 12 months",
  "subject": "Closed on Friday",
  "message": "Hi {name}, we are closed this Friday.",
  "status": "sending",
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": null,
  "waiting": 1,
  "sent": 0,
  "no_address": 1
}
```

## `POST /group-emails/{id}/stop`

Stop a message part of the way. Whoever hasn’t been sent it yet doesn’t get it. 404 `not_installed` while the Group email plugin isn’t installed.

- **Needs:** A key with `group-email:write`, or a person whose role allows `group-email.use`.
- **Answers:** 200 with [GroupEmail](/docs/developers/rest/shapes#groupemail).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The message. |

```http
POST /api/v1/group-emails/1/stop
```

200 OK

```json
{
  "id": 1,
  "list": "Had or reserved gear in the last 12 months",
  "subject": "Closed on Friday",
  "message": "Hi {name}, we are closed this Friday.",
  "status": "stopped",
  "created_at": "2026-12-10T17:00:00.000Z",
  "done_at": "2026-12-10T17:00:00.000Z",
  "waiting": 1,
  "sent": 0,
  "no_address": 1
}
```
