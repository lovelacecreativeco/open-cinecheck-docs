---
title: "Emails"
description: "What was sent, and the emails the program sends by itself."
sidebar_position: 49
---

What was sent, and the emails the program sends by itself.

## `GET /emails`

The email log. Newest first: who, what about, and whether it went. Never the words. `waiting` is tried again by itself; `unsure` may have gone.

- **Needs:** A key with `emails:read`, or a person whose role allows `settings`.
- **Answers:** 200 with [EmailLog](/docs/developers/rest/shapes#emaillog).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many, 1 to 200. 50 when left out. |
| `before` | whole number |  | Only older than this id, for the next page. |
| `status` | `sent`, `waiting`, `failed`, `unsure`, `stopped` |  | Only these. |
| `booking_id` | whole number |  | Only those about this booking. |

```http
GET /api/v1/emails?limit=1
```

200 OK

```json
{
  "emails": [
    {
      "id": 1,
      "at": "2026-12-10T17:00:00.000Z",
      "kind": "reminders_due_soon",
      "to": "ada@example.org",
      "subject": "Due back soon",
      "status": "stopped",
      "came_back": null,
      "error": "",
      "tries": 9,
      "next_try_at": null,
      "booking_id": null,
      "can_send_again": true
    }
  ],
  "next_before": null
}
```

## `POST /emails/{id}/send-again`

Send an email again. One that wasn’t sent, may have gone, or was stopped. Its words are kept two weeks; a sign-in link is never sent again.

- **Needs:** A key with `emails:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [EmailDone](/docs/developers/rest/shapes#emaildone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The email. |

```http
POST /api/v1/emails/1/send-again
```

200 OK

```json
{ "id": 1, "status": "waiting" }
```

## `POST /emails/{id}/stop`

Stop an email that is waiting.

- **Needs:** A key with `emails:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [EmailDone](/docs/developers/rest/shapes#emaildone).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The email. |

```http
POST /api/v1/emails/1/stop
```

200 OK

```json
{ "id": 1, "status": "stopped" }
```

## `GET /auto-emails`

The automatic emails. Every email the program sends by itself: what makes it go, who gets it, its words, whether it is on, and the event that is raised either way.

- **Needs:** A key with `emails:read`, or a person whose role allows `settings`.
- **Answers:** 200 with [AutoEmails](/docs/developers/rest/shapes#autoemails).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/auto-emails
```

200 OK

```json
{
  "auto_emails": [
    {
      "id": "core.booking_made",
      "plugin": null,
      "label": "Booking made",
      "when": "A booking is made for someone",
      "goes_to": "The borrower",
      "on": false,
      "own_words": false,
      "subject": "Booking #{{booking}}: {{pickup}}",
      "body": "Hi {{borrower}},\n\nYour booking #{{booking}} is made.\n\nPick up: {{pickup}}\nReturn by: {{return}}\n\n{{items}}\n\nIf anything is wrong, reply to this email.",
      "placeholders": [{ "key": "borrower", "label": "their name" }, { "key": "booking", "label": "its number" }]
    },
    {
      "id": "core.booking_changed",
      "plugin": null,
      "label": "Booking changed",
      "when": "A booking’s times or gear are changed before it is picked up, or its return time after",
      "goes_to": "The borrower",
      "on": false,
      "own_words": false,
      "subject": "Booking #{{booking}} has changed",
      "body": "Hi {{borrower}},\n\nYour booking #{{booking}} was changed. This is how it is now:\n\nPick up: {{pickup}}\nReturn by: {{return}}\n\n{{items}}\n\nIf anything is wrong, reply to this email.",
      "placeholders": [{ "key": "borrower", "label": "their name" }, { "key": "booking", "label": "its number" }]
    }
  ]
}
```

`auto_emails` had 28; two are shown. `placeholders` had 6; two are shown. `placeholders` had 6; two are shown.

## `PATCH /auto-emails`

Change an automatic email. Turn it on or off, or change its words. Turned off, no email goes and its event is still raised, so another tool can answer it. 404 when no automatic email has the `id` sent.

- **Needs:** A key with `emails:write`, or a person whose role allows `settings`.
- **Answers:** 200 with [AutoEmail](/docs/developers/rest/shapes#autoemail).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AutoEmailChange`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | text | yes | At most 80 characters. |
| `on` | yes or no |  |  |
| `subject` | text |  | At most 200 characters. |
| `body` | text |  | At most 4000 characters. |
| `reset` | yes or no |  | Go back to the words it came with. |

```http
PATCH /api/v1/auto-emails
{ "id": "core.booking_made", "on": true }
```

200 OK

```json
{
  "id": "core.booking_made",
  "plugin": null,
  "label": "Booking made",
  "when": "A booking is made for someone",
  "goes_to": "The borrower",
  "on": true,
  "own_words": false,
  "subject": "Booking #{{booking}}: {{pickup}}",
  "body": "Hi {{borrower}},\n\nYour booking #{{booking}} is made.\n\nPick up: {{pickup}}\nReturn by: {{return}}\n\n{{items}}\n\nIf anything is wrong, reply to this email.",
  "placeholders": [{ "key": "borrower", "label": "their name" }, { "key": "booking", "label": "its number" }]
}
```

`placeholders` had 6; two are shown.
