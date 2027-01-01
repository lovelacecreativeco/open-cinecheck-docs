---
title: "Asking the AI model"
description: "Added by the AI booking helper plugin. What you send goes to the model you connected, and nothing is decided by it."
sidebar_position: 19
---

Added by the AI booking helper plugin. What you send goes to the model you connected, and nothing is decided by it.

## `POST /ai/ask`

Ask the AI. A question or a small writing job, about some words or on its own. It knows only what you send: put the facts in the text. 404 `not_installed` while the AI booking helper plugin isn’t installed.

- **Needs:** A key with `ai:use`, or a person whose role allows `assistant.use`.
- **Answers:** 200 with [AiAnswer](/docs/developers/rest/shapes#aianswer).
- **Refuses with:** 400, 401, 403, 404, 409, 429, 502.

The body (`AiQuestion`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `question` | text | yes | What to do or answer, like “Write a two-sentence summary”. At most 2000 characters. |
| `text` | text |  | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |

```http
POST /api/v1/ai/ask
{
  "question": "Sum this up in one sentence.",
  "text": "Hi, can we have two LED panel kits from Friday 10 AM to Monday? One of the last ones flickered. Rosa"
}
```

200 OK

```json
{
  "answer": "Rosa wants two LED panel kits from Friday to Monday, and says one flickered last time."
}
```

## `POST /ai/check`

Is it true? Ask the AI. A yes or a no about some words, and why. 404 `not_installed` while the AI booking helper plugin isn’t installed.

- **Needs:** A key with `ai:use`, or a person whose role allows `assistant.use`.
- **Answers:** 200 with [AiVerdict](/docs/developers/rest/shapes#aiverdict).
- **Refuses with:** 400, 401, 403, 404, 409, 429, 502.

The body (`AiClaim`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `question` | text | yes | Something with a yes or a no, like “Is somebody asking to rent gear?” At most 2000 characters. |
| `text` | text | yes | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |

```http
POST /api/v1/ai/check
{
  "question": "Does this report a problem with gear?",
  "text": "Hi, can we have two LED panel kits from Friday 10 AM to Monday? One of the last ones flickered. Rosa"
}
```

200 OK

```json
{ "yes": true, "why": "She says one of them flickered." }
```

## `POST /ai/classify`

Sort some words with the AI. Which of your choices fits some words best. It always answers with one of them, so give it one like “Something else”. 404 `not_installed` while the AI booking helper plugin isn’t installed.

- **Needs:** A key with `ai:use`, or a person whose role allows `assistant.use`.
- **Answers:** 200 with [AiChoice](/docs/developers/rest/shapes#aichoice).
- **Refuses with:** 400, 401, 403, 404, 409, 429, 502.

The body (`AiChoices`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |
| `choices` | list of text | yes | What it can be, 2 to 20 of them, like Rental request, Invoice, Something else. |
| `question` | text |  | What to go by, when the choices don’t say it themselves. At most 2000 characters. |

```http
POST /api/v1/ai/classify
{
  "text": "Hi, can we have two LED panel kits from Friday 10 AM to Monday? One of the last ones flickered. Rosa",
  "choices": ["Asks for gear", "A problem with gear", "Something else"]
}
```

200 OK

```json
{ "choice": "Asks for gear", "why": "She asks for two kits on days she names." }
```

## `POST /ai/find-gear`

Find the gear some words ask for. Reads an email or a list and matches it to the catalog. Only gear that is in the catalog comes back, with how many; the rest is named apart. 404 `not_installed` while the AI booking helper plugin isn’t installed.

- **Needs:** A key with `ai:use`, or a person whose role allows `assistant.use`.
- **Answers:** 200 with [AiGear](/docs/developers/rest/shapes#aigear).
- **Refuses with:** 400, 401, 403, 404, 409, 429, 502.

The body (`AiText`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |

```http
POST /api/v1/ai/find-gear
{
  "text": "Hi, can we have two LED panel kits from Friday 10 AM to Monday? One of the last ones flickered. Rosa"
}
```

200 OK

```json
{
  "data": [
    {
      "model_id": 3,
      "kit_model_id": null,
      "name": "LED panel kit",
      "qty": 2,
      "asked": "two LED panel kits",
      "sure": true
    }
  ],
  "not_in_catalog": []
}
```

## `POST /ai/drafts`

Draft a booking from what somebody wrote. As the AI helper’s page does it: the person, the times and the gear it could tell, kept as a draft. Nothing is booked: a person opens the draft, checks it and books. 404 `not_installed` while the AI booking helper plugin isn’t installed.

- **Needs:** A key with `ai:use`, or a person whose role allows `assistant.use`.
- **Answers:** 201 with [AiDraft](/docs/developers/rest/shapes#aidraft).
- **Refuses with:** 400, 401, 403, 404, 409, 429, 502.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AiRequest`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | What somebody asks for, as they wrote it. At most 12000 characters. |
| `from` | text |  | Who wrote it, when it is an email. Only those who may read the inbox see its draft then. At most 300 characters. |
| `subject` | text |  | The email’s subject. At most 300 characters. |

```http
POST /api/v1/ai/drafts
{
  "text": "Hi, can we have two LED panel kits from Friday 10 AM to Monday? One of the last ones flickered. Rosa",
  "from": "rosa@northlight.example",
  "subject": "Panels for the weekend"
}
```

201 Created

```json
{
  "id": 1,
  "borrower_id": 5,
  "borrower_name": "Rosa",
  "borrower_email": "rosa@northlight.example",
  "pickup_at": null,
  "return_at": null,
  "data": [
    {
      "model_id": 3,
      "kit_model_id": null,
      "name": "LED panel kit",
      "qty": 2,
      "asked": "two LED panel kits",
      "sure": true
    }
  ],
  "not_in_catalog": [],
  "note": "",
  "questions": [
    "Two readings of the days: the request’s words say a pickup on Sat, Dec 12, the language model says Fri, Dec 11. Set the pickup and return below."
  ],
  "href": "/p/assistant/draft?id=1"
}
```
