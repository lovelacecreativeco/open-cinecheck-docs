---
title: "Mail"
description: "Added by the Mailboxes plugin: somebody’s own mail, for an app they signed in to, and the conversations people shared, for a key too."
sidebar_position: 29
---

Added by the Mailboxes plugin: somebody’s own mail, for an app they signed in to, and the conversations people shared, for a key too.

## `GET /mailboxes`

List your mailboxes. Those of the person who asks, with their folders and labels. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:read`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [Mailboxes](/docs/developers/rest/shapes#mailboxes).
- **Refuses with:** 401, 403, 404, 429.

```http
GET /api/v1/mailboxes
```

200 OK

```json
{
  "mailboxes": [
    {
      "id": 1,
      "address": "sam@example.org",
      "state": "on",
      "problem": "",
      "checked_at": "2026-12-10T17:00:00.000Z",
      "folders": [
        { "id": 4, "name": "Archive", "kind": "archive" },
        { "id": 2, "name": "Drafts", "kind": "drafts" }
      ]
    }
  ],
  "labels": []
}
```

`folders` had 7; two are shown.

**Refused, because a key has no mailbox**

```http
GET /api/v1/mailboxes
```

409 Conflict

```json
{
  "error": {
    "code": "refused",
    "message": "A key has no mailbox. Sign in from an app, or read what was shared (`GET /shared-mail`)."
  }
}
```

## `GET /mailboxes/{id}/conversations`

List conversations in a mailbox. Of one folder, the inbox when none is named, the last that came in first. What is kept here: the last 30 days before it was connected, and all since. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:read`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with a list of [MailConversation](/docs/developers/rest/shapes#mailconversation).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |
| `folder` | whole number |  | Only this folder of `GET /mailboxes`. |
| `show` | `unread`, `starred`, `files` |  | Only these. |
| `q` | text |  | Words in the subject, the first words, or who wrote. |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Pass the last answer’s `next_after` to read the next page, the older ones. |

```http
GET /api/v1/mailboxes/1/conversations?limit=5
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "mailbox": 1,
      "folder": "Inbox",
      "subject": "Two weeks in the spring",
      "from": { "name": "Rosa Lind", "email": "rosa@northlight.example" },
      "first_words": "Hi Sam, Are two cameras free from March 8 to March 21? Rosa",
      "at": "2026-12-10T16:00:00.000Z",
      "emails": 1,
      "unread": true,
      "starred": false,
      "files": false,
      "labels": []
    }
  ],
  "next_after": null
}
```

## `GET /mail/{id}`

Read a conversation. Every email of the conversation this one is in, oldest first, fetched from the mail server. Reading it here doesn’t mark it as read. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:read`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [MailConversationWhole](/docs/developers/rest/shapes#mailconversationwhole).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The number of any email in it. |

```http
GET /api/v1/mail/1
```

200 OK

```json
{
  "id": 1,
  "mailbox": 1,
  "subject": "Two weeks in the spring",
  "labels": [],
  "shared": [],
  "emails": [
    {
      "id": 1,
      "from": { "name": "Rosa Lind", "email": "rosa@northlight.example" },
      "to": [{ "name": "", "email": "sam@example.org" }],
      "cc": [],
      "at": "2026-12-10T16:00:00.000Z",
      "text": "Hi Sam,\n\nAre two cameras free from March 8 to March 21?\n\nRosa",
      "earlier": "",
      "files": [],
      "draft": false,
      "mine": false
    }
  ]
}
```

## `POST /mail/{id}/do`

Sort a conversation. Star it, mark it as read or unread, archive it, move it to the trash, to junk or to another folder, put a label on it or take one off. The mail server does it first. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:write`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [MailDone](/docs/developers/rest/shapes#maildone).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The number of any email in it. |

The body (`MailStep`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `do` | `star`, `unstar`, `read`, `unread`, `archive`, `trash`, `junk`, `move`, `label`, `unlabel` | yes |  |
| `label` | text |  | The label’s name, for `label` and `unlabel`. At most 40 characters. |
| `folder` | whole number |  | The folder to `move` it to. |

```http
POST /api/v1/mail/1/do
{ "do": "star" }
```

200 OK

```json
{ "changed": 1 }
```

## `POST /mailboxes/{id}/send`

Send an email from your own address. By the person’s own mail server, and kept with their sent mail. Send an `Idempotency-Key`, so asking twice sends once. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:write`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [MailSent](/docs/developers/rest/shapes#mailsent).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`NewMail`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `to` | text | yes | Addresses with commas between them, with or without names. At most 10000 characters. |
| `cc` | text |  | At most 10000 characters. |
| `bcc` | text |  | At most 10000 characters. |
| `subject` | text |  | At most 300 characters. |
| `text` | text | yes | At most 100000 characters. |
| `signature` | yes or no |  | Put this person’s signature under it. Yes when left out. |

```http
POST /api/v1/mailboxes/1/send
{
  "to": "Rosa Lind <rosa@northlight.example>",
  "subject": "Your quote",
  "text": "Hi Rosa, here is the price for two weeks."
}
```

200 OK

```json
{ "message_id": "<4f0kXc2Yq…@example.org>", "to": ["rosa@northlight.example"], "copy_kept": true }
```

## `POST /mail/{id}/answer`

Answer an email. From the mailbox it is in, in the same conversation, with the email it answers quoted under it. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:write`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [MailSent](/docs/developers/rest/shapes#mailsent).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`MailAnswer`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | At most 100000 characters. |
| `all` | yes or no |  | To everybody it went to, not only who wrote. |
| `signature` | yes or no |  | Yes when left out. |

```http
POST /api/v1/mail/1/answer
{ "text": "Those weeks are free. The quote is on its way." }
```

200 OK

```json
{ "message_id": "<4f0kXc2Yq…@example.org>", "to": ["rosa@northlight.example"], "copy_kept": true }
```

## `GET /mail/{id}/about`

What a conversation may be about. Bookings, and companies, people or deals where the CRM is on, of the addresses in it. `q` looks for others. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:read`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [MailAbout](/docs/developers/rest/shapes#mailabout).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |
| `q` | text |  | A name, or a booking’s number. |

```http
GET /api/v1/mail/1/about
```

200 OK

```json
{
  "about": [
    { "kind": "crm_deal", "id": 1, "label": "Deal: Spring series, two weeks" },
    { "kind": "crm_contact", "id": 2, "label": "Rosa Lind" },
    { "kind": "crm_company", "id": 2, "label": "Northlight Films" }
  ]
}
```

## `POST /mail/{id}/share`

Share a conversation with the team. Copies it, for one record it is about. Everybody who may open Mailboxes can read it then, and what comes later in it. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:write`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [SharedConversation](/docs/developers/rest/shapes#sharedconversation).
- **Refuses with:** 400, 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

The body (`MailShare`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | text | yes | As `GET /mail/{id}/about` names it: `booking`, `crm_company`. At most 40 characters. |
| `id` | whole number | yes |  |

```http
POST /api/v1/mail/1/share
{ "kind": "crm_deal", "id": 1 }
```

200 OK

```json
{
  "id": 1,
  "subject": "Two weeks in the spring",
  "about_kind": "crm_deal",
  "about_id": 1,
  "about": "Deal: Spring series, two weeks",
  "shared_by": 1,
  "at": "2026-12-10T16:00:00.000Z",
  "emails": 1
}
```

## `GET /shared-mail`

List shared conversations. What people shared out of their mailboxes, the last that was shared first. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:read`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with a list of [SharedConversation](/docs/developers/rest/shapes#sharedconversation).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `about_kind` | text |  | Only about this kind of record. |
| `about_id` | whole number |  | And this one of them. |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Pass the last answer’s `next_after` to read the next page, the older ones. |

```http
GET /api/v1/shared-mail?limit=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "subject": "Two weeks in the spring",
      "about_kind": "crm_deal",
      "about_id": 1,
      "about": "Deal: Spring series, two weeks",
      "shared_by": 1,
      "at": "2026-12-10T16:00:00.000Z",
      "emails": 1
    }
  ],
  "next_after": null
}
```

## `GET /shared-mail/{id}`

Read a shared conversation. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:read`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [SharedConversationWhole](/docs/developers/rest/shapes#sharedconversationwhole).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/shared-mail/1
```

200 OK

```json
{
  "id": 1,
  "subject": "Two weeks in the spring",
  "about_kind": "crm_deal",
  "about_id": 1,
  "about": "Deal: Spring series, two weeks",
  "shared_by": 1,
  "at": "2026-12-10T16:00:00.000Z",
  "emails": [
    {
      "id": 1,
      "from_name": "Rosa Lind",
      "from_email": "rosa@northlight.example",
      "to": "sam@example.org",
      "at": "2026-12-10T16:00:00.000Z",
      "text": "Hi Sam,\n\nAre two cameras free from March 8 to March 21?\n\nRosa",
      "files": ""
    }
  ]
}
```

## `DELETE /shared-mail/{id}`

Stop sharing a conversation. Takes the copy away for everybody. Whoever shared it may, and an administrator. 404 `not_installed` while the Mailboxes plugin isn’t installed.

- **Needs:** A key with `mail:write`, or a person whose role allows `mailbox.use`.
- **Answers:** 200 with [SharedConversation](/docs/developers/rest/shapes#sharedconversation).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
DELETE /api/v1/shared-mail/1
```

200 OK

```json
{
  "id": 1,
  "subject": "Two weeks in the spring",
  "about_kind": "crm_deal",
  "about_id": 1,
  "about": "Deal: Spring series, two weeks",
  "shared_by": 1,
  "at": "2026-12-10T16:00:00.000Z",
  "emails": 1
}
```
