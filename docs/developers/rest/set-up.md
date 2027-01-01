---
title: "Set-up"
description: "Read how the program is set up, and suggest changes for a person to apply."
sidebar_position: 60
---

Read how the program is set up, and suggest changes for a person to apply.

## `GET /setup`

How the program is set up. Its name, words and time zone, and every plugin: what it does and whether it is installed. Installed plugins come with their settings. Passwords and keys are never answered. 404 when no plugin has the id sent as `plugin`.

- **Needs:** A key with `setup:suggest`, or a person whose role allows `settings`.
- **Answers:** 200 with [Setup](/docs/developers/rest/shapes#setup).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `plugin` | text |  | Only this plugin, by id, with its settings even while it isn’t installed. |

```http
GET /api/v1/setup?plugin=hours
```

200 OK

```json
{
  "program": {
    "name": "Example Rentals",
    "time_zone": "America/Los_Angeles",
    "template": "",
    "gear_group": "category",
    "gear_group_invoices": "yes",
    "list_values": "yes"
  },
  "words": {
    "borrower": "Borrower",
    "borrowers": "Borrowers",
    "staff": "Staff",
    "room": "Equipment room",
    "booking": "Booking",
    "bookings": "Bookings",
    "gear": "Gear"
  },
  "plugins": [
    {
      "id": "hours",
      "name": "Opening hours and closures",
      "description": "Your weekly opening hours, holidays and closed days. Pick-ups and returns outside them are refused, with the reason and the next open time. Closing a day shows the bookings it falls on first, moves the returns, and tells the people.",
      "category": "Checkout",
      "best_for": ["everyone"],
      "installed": false,
      "needs": [],
      "settings": []
    }
  ]
}
```

## `GET /setup/questions`

Questions about how the place works. The set-up guide’s questions, with the answers each takes. Ask the person, then send their answers to suggest settings.

- **Needs:** A key with `setup:suggest`, or a person whose role allows `settings`.
- **Answers:** 200 with [SetupQuestions](/docs/developers/rest/shapes#setupquestions).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/setup/questions
```

200 OK

```json
{
  "questions": [
    {
      "id": "place",
      "ask": "What kind of place is this?",
      "hint": "Sets the words the app uses, like Student or Customer.",
      "many": false,
      "options": [
        { "value": "high_school", "label": "High school media program" },
        { "value": "college", "label": "College or university program" }
      ]
    },
    {
      "id": "money",
      "ask": "Do people pay for what they take?",
      "many": false,
      "options": [
        { "value": "no", "label": "No, it’s lent for free" },
        { "value": "invoices", "label": "Yes: we send quotes and invoices" },
        { "value": "online", "label": "Yes, and they should be able to rent from a website" }
      ]
    }
  ]
}
```

`questions` had 10; two are shown. `options` had 7; two are shown.

## `POST /setup/suggestions`

Suggest changes to the set-up. From answers to the questions, a list of changes, or both. Nothing changes until an administrator applies it in the app, at the `url` answered. Give `summary` as a short explanation for them. Removing a plugin, and passwords and keys, are left to a person.

- **Needs:** A key with `setup:suggest`, or a person whose role allows `settings`.
- **Answers:** 201 with [Suggestion](/docs/developers/rest/shapes#suggestion).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`NewSuggestion`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `summary` | text |  | Why, in a sentence or two, for the person deciding. At most 1000 characters. |
| `answers` | object |  | Question id to the answer’s value, or a list of values where the question takes several. |
| `changes` | list of [SetupChange](/docs/developers/rest/shapes#setupchange) |  | At most 60. |

```http
POST /api/v1/setup/suggestions
{
  "summary": "You are closed on Sundays, so bookings should not start then.",
  "changes": [{ "kind": "install", "plugin": "hours" }]
}
```

201 Created

```json
{
  "id": 1,
  "status": "open",
  "url": "https://gear.example.org/admin/settings/guide#suggestion-1",
  "summary": "You are closed on Sundays, so bookings should not start then.",
  "changes": [{ "what": "Install Opening hours and closures", "from": "Not installed", "to": "Installed" }],
  "result": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```

## `GET /setup/suggestions/{id}`

What became of a suggestion. `open` until someone applies or dismisses it.

- **Needs:** A key with `setup:suggest`, or a person whose role allows `settings`.
- **Answers:** 200 with [Suggestion](/docs/developers/rest/shapes#suggestion).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The record. |

```http
GET /api/v1/setup/suggestions/1
```

200 OK

```json
{
  "id": 1,
  "status": "open",
  "url": "https://gear.example.org/admin/settings/guide#suggestion-1",
  "summary": "You are closed on Sundays, so bookings should not start then.",
  "changes": [{ "what": "Install Opening hours and closures", "from": "Not installed", "to": "Installed" }],
  "result": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "decided_at": null
}
```
