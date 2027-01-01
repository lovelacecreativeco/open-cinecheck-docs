---
title: "Crew"
description: "Added by the Crew on jobs plugin: who a booking needs, who was asked, who is on it, and what they cost."
sidebar_position: 38
---

Added by the Crew on jobs plugin: who a booking needs, who was asked, who is on it, and what they cost.

## `GET /crew-places`

List places for crew on bookings. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:read`, or a person whose role allows `crew.use`.
- **Answers:** 200 with a list of [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `booking_id` | whole number |  | Only on this booking. |
| `person_id` | whole number |  | Only those this person is on. |
| `ends_after` | time |  | Only those that end after this moment, in UTC (`2027-03-01T00:00:00.000Z`). |

```http
GET /api/v1/crew-places?booking_id=17
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 17,
      "role": "Grip",
      "start": "2027-01-29T17:00:00.000Z",
      "end": "2027-01-30T03:00:00.000Z",
      "where": "Pier 4",
      "note": "Ask for Ada at the gate.",
      "person_id": null,
      "state": "open"
    },
    {
      "id": 2,
      "booking_id": 17,
      "role": "Grip",
      "start": "2027-01-29T17:00:00.000Z",
      "end": "2027-01-30T03:00:00.000Z",
      "where": "Pier 4",
      "note": "Ask for Ada at the gate.",
      "person_id": null,
      "state": "open"
    }
  ],
  "next_after": null
}
```

## `GET /crew-places/{id}`

One place. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:read`, or a person whose role allows `crew.use`.
- **Answers:** 200 with [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

```http
GET /api/v1/crew-places/2
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate.",
  "person_id": null,
  "state": "open"
}
```

## `GET /crew`

List the crew. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:read`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with a list of [CrewMember](/docs/developers/rest/shapes#crewmember).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/crew
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "staff_id": null,
      "kind": "freelancer",
      "name": "Lee Moss",
      "email": "lee@example.net",
      "phone": "555-0134",
      "does": "Grip, Driver",
      "notes": ""
    },
    {
      "id": 2,
      "staff_id": 1,
      "kind": "staff",
      "name": "Sam Rivera",
      "email": "sam@example.org",
      "phone": "",
      "does": "Gaffer",
      "notes": ""
    }
  ],
  "next_after": null
}
```

## `GET /crew/{id}`

One of the crew. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:read`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewMember](/docs/developers/rest/shapes#crewmember).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person. |

```http
GET /api/v1/crew/1
```

200 OK

```json
{
  "id": 1,
  "staff_id": null,
  "kind": "freelancer",
  "name": "Lee Moss",
  "email": "lee@example.net",
  "phone": "555-0134",
  "does": "Grip, Driver",
  "notes": ""
}
```

## `GET /crew-asks`

List who was asked and what they said. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:read`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with a list of [CrewAsk](/docs/developers/rest/shapes#crewask).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `place_id` | whole number |  | Only for this place. |
| `person_id` | whole number |  | Only this person. |

```http
GET /api/v1/crew-asks?place_id=2
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "place_id": 2,
      "person_id": 1,
      "start": "2027-01-29T17:00:00.000Z",
      "end": "2027-01-30T03:00:00.000Z",
      "asked_at": "2026-12-10T17:00:00.000Z",
      "answer": "",
      "answered_at": null,
      "words": ""
    }
  ],
  "next_after": null
}
```

## `GET /crew-away`

List days people are away. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:read`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with a list of [CrewAway](/docs/developers/rest/shapes#crewaway).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `person_id` | whole number |  | Only this person. |

```http
GET /api/v1/crew-away?person_id=1
```

200 OK

```json
{
  "data": [{ "id": 1, "person_id": 1, "from": "2027-04-14", "to": "2027-04-15", "note": "On a tour" }],
  "next_after": null
}
```

```http
GET /api/v1/crew-away
```

200 OK

```json
{
  "data": [{ "id": 1, "person_id": 1, "from": "2027-04-14", "to": "2027-04-15", "note": "On a tour" }],
  "next_after": null
}
```

## `GET /crew-costs`

List what places cost and bring in. The id is the place’s. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew-costs:read`, or a person whose role allows `crew.costs`.
- **Answers:** 200 with a list of [CrewCost](/docs/developers/rest/shapes#crewcost).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `booking_id` | whole number |  | Only on this booking. |

```http
GET /api/v1/crew-costs?booking_id=17
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "booking_id": 17,
      "cost_cents": null,
      "per": "day",
      "hours_hundredths": null,
      "bill_cents": null,
      "bill_per": "day",
      "paid_cents": null
    },
    {
      "id": 2,
      "booking_id": 17,
      "cost_cents": null,
      "per": "day",
      "hours_hundredths": null,
      "bill_cents": 60000,
      "bill_per": "day",
      "paid_cents": null
    }
  ],
  "next_after": null
}
```

## `GET /crew-costs/{id}`

What one place costs. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew-costs:read`, or a person whose role allows `crew.costs`.
- **Answers:** 200 with [CrewCost](/docs/developers/rest/shapes#crewcost).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

```http
GET /api/v1/crew-costs/2
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "cost_cents": null,
  "per": "day",
  "hours_hundredths": null,
  "bill_cents": 60000,
  "bill_per": "day",
  "paid_cents": null
}
```

## `GET /crew-pay`

List what people usually get. The id is the person’s. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew-costs:read`, or a person whose role allows `crew.costs`.
- **Answers:** 200 with a list of [CrewPay](/docs/developers/rest/shapes#crewpay).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/crew-pay
```

200 OK

```json
{
  "data": [{ "id": 1, "cents": 42000, "per": "day" }, { "id": 2, "cents": null, "per": "day" }],
  "next_after": null
}
```

## `POST /crew`

Add a freelancer or a company. Somebody on staff: `POST /crew/staff`. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 201 with [CrewMember](/docs/developers/rest/shapes#crewmember).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddCrewMemberBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `freelancer`, `company` |  |  |
| `name` | text | yes | At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 40 characters. |
| `does` | text |  | What they do, with commas between. At most 200 characters. |
| `notes` | text |  | Only planners read them. At most 1000 characters. |

```http
POST /api/v1/crew
{
  "name": "Lee Moss",
  "kind": "freelancer",
  "email": "lee@example.net",
  "phone": "555-0134",
  "does": "Grip, Driver"
}
```

201 Created

```json
{
  "id": 1,
  "staff_id": null,
  "kind": "freelancer",
  "name": "Lee Moss",
  "email": "lee@example.net",
  "phone": "555-0134",
  "does": "Grip, Driver",
  "notes": ""
}
```

## `POST /crew/staff`

Put somebody on staff on the crew list. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 201 with [CrewMember](/docs/developers/rest/shapes#crewmember).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddCrewStaffBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes |  |
| `does` | text |  | What they do, with commas between. At most 200 characters. |

```http
POST /api/v1/crew/staff
{ "staff_id": 1, "does": "Gaffer" }
```

201 Created

```json
{
  "id": 2,
  "staff_id": 1,
  "kind": "staff",
  "name": "Sam Rivera",
  "email": "sam@example.org",
  "phone": "",
  "does": "Gaffer",
  "notes": ""
}
```

## `PATCH /crew/{id}`

Change somebody on the crew. What you leave out stays as it is. The name and email of somebody on staff are their account’s. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewMember](/docs/developers/rest/shapes#crewmember).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person. |

The body (`UpdateCrewMemberBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `freelancer`, `company` |  |  |
| `name` | text |  | At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 40 characters. |
| `does` | text |  | What they do, with commas between. At most 200 characters. |
| `notes` | text |  | Only planners read them. At most 1000 characters. |

```http
PATCH /api/v1/crew/1
{ "notes": "Has a van." }
```

200 OK

```json
{
  "id": 1,
  "staff_id": null,
  "kind": "freelancer",
  "name": "Lee Moss",
  "email": "lee@example.net",
  "phone": "555-0134",
  "does": "Grip, Driver",
  "notes": "Has a van."
}
```

## `DELETE /crew/{id}`

Take somebody off the crew list. Refused while they are on a job to come. Their email, phone, pay and notes go for good. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person. |

```http
DELETE /api/v1/crew/1
```

200 OK

```json
{ "message": "Lee Moss is off the crew list. Bookings they worked on keep their name." }
```

## `POST /crew/{id}/away`

Write days somebody is away. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewMember](/docs/developers/rest/shapes#crewmember).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person. |

The body (`AddCrewAwayBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day | yes |  |
| `to` | day |  | The last day; one day when left out. |
| `note` | text |  | At most 120 characters. |

```http
POST /api/v1/crew/1/away
{ "from": "2027-04-14", "to": "2027-04-15", "note": "On a tour" }
```

200 OK

```json
{
  "id": 1,
  "staff_id": null,
  "kind": "freelancer",
  "name": "Lee Moss",
  "email": "lee@example.net",
  "phone": "555-0134",
  "does": "Grip, Driver",
  "notes": "Has a van."
}
```

## `DELETE /crew-away/{id}`

Take days away off again. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The days away. |

```http
DELETE /api/v1/crew-away/1
```

200 OK

```json
{ "message": "Taken off." }
```

## `POST /crew-places`

Add places for crew to a booking. With `count`, as many alike; the answer is the last one. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 201 with [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddCrewPlacesBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |
| `count` | whole number |  | 1 to 20. |
| `role` | text | yes | What they do: “Grip”. At most 60 characters. |
| `start` | time | yes |  |
| `end` | time | yes |  |
| `where` | text |  | At most 200 characters. |
| `note` | text |  | They read it. At most 1000 characters. |

```http
POST /api/v1/crew-places
{
  "booking_id": 17,
  "count": 2,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate."
}
```

201 Created

```json
{
  "id": 2,
  "booking_id": 17,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate.",
  "person_id": null,
  "state": "open"
}
```

## `PATCH /crew-places/{id}`

Change a place. What you leave out stays as it is. Whoever is on it stays, and their yes was to the times before. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

The body (`UpdateCrewPlaceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `role` | text |  | What they do: “Grip”. At most 60 characters. |
| `start` | time |  |  |
| `end` | time |  |  |
| `where` | text |  | At most 200 characters. |
| `note` | text |  | They read it. At most 1000 characters. |

```http
PATCH /api/v1/crew-places/2
{ "note": "Ask for Ada at the gate. Park behind the hall." }
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate. Park behind the hall.",
  "person_id": null,
  "state": "open"
}
```

## `DELETE /crew-places/{id}`

Take a place off a booking. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

```http
DELETE /api/v1/crew-places/2
```

200 OK

```json
{ "message": "The place for Grip is taken off." }
```

## `POST /crew-places/{id}/ask`

Ask somebody for a place. The first yes has it, so several may be asked, one call each. The email goes when “Crew: can you do this job?” is on. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 201 with [CrewAsk](/docs/developers/rest/shapes#crewask).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

The body (`AskCrewBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `person_id` | whole number | yes |  |

```http
POST /api/v1/crew-places/2/ask
{ "person_id": 1 }
```

201 Created

```json
{
  "id": 1,
  "place_id": 2,
  "person_id": 1,
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "answer": "",
  "answered_at": null,
  "words": ""
}
```

**Somebody on staff**

```http
POST /api/v1/crew-places/2/ask
{ "person_id": 2 }
```

201 Created

```json
{
  "id": 2,
  "place_id": 2,
  "person_id": 2,
  "start": "2027-01-30T17:00:00.000Z",
  "end": "2027-01-31T03:00:00.000Z",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "answer": "",
  "answered_at": null,
  "words": ""
}
```

**Asked again**

```http
POST /api/v1/crew-places/2/ask
{ "person_id": 2 }
```

201 Created

```json
{
  "id": 3,
  "place_id": 2,
  "person_id": 2,
  "start": "2027-01-30T17:00:00.000Z",
  "end": "2027-01-31T03:00:00.000Z",
  "asked_at": "2026-12-10T17:00:00.000Z",
  "answer": "",
  "answered_at": null,
  "words": ""
}
```

## `POST /crew-asks/{id}/stop`

Take a question back. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The question. |

```http
POST /api/v1/crew-asks/1/stop
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate. Park behind the hall.",
  "person_id": null,
  "state": "open"
}
```

## `POST /crew-places/{id}/person`

Put somebody on a place. Refused when they are on another booking then, and on a day they are away unless `anyway`. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

The body (`PutCrewOnBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `person_id` | whole number | yes |  |
| `anyway` | yes or no |  | They come although they are away. |

```http
POST /api/v1/crew-places/2/person
{ "person_id": 1 }
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate. Park behind the hall.",
  "person_id": 1,
  "state": "on"
}
```

## `DELETE /crew-places/{id}/person`

Take somebody off a place. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:manage`, or a person whose role allows `crew.admin`.
- **Answers:** 200 with [CrewPlace](/docs/developers/rest/shapes#crewplace).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

```http
DELETE /api/v1/crew-places/2/person
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "role": "Grip",
  "start": "2027-01-29T17:00:00.000Z",
  "end": "2027-01-30T03:00:00.000Z",
  "where": "Pier 4",
  "note": "Ask for Ada at the gate. Park behind the hall.",
  "person_id": null,
  "state": "open"
}
```

## `POST /crew-asks/{id}/yes`

Say yes to a job. Only whoever was asked can. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:write`, or a person whose role allows `crew.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The question. |

The body (`AcceptCrewAskBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `words` | text |  | At most 300 characters. |

```http
POST /api/v1/crew-asks/2/yes
{ "words": "I can bring the van." }
```

200 OK

```json
{ "message": "You are on it. Thank you!" }
```

## `POST /crew-asks/{id}/no`

Say no to a job. Only whoever was asked can. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:write`, or a person whose role allows `crew.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The question. |

The body (`DeclineCrewAskBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `words` | text |  | At most 300 characters. |

```http
POST /api/v1/crew-asks/3/no
```

200 OK

```json
{ "message": "Thank you for saying so. They ask somebody else." }
```

## `POST /crew-places/{id}/leave`

Say one can’t come after all. Only whoever is on it can, before it begins. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew:write`, or a person whose role allows `crew.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

The body (`LeaveCrewPlaceBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `words` | text |  | At most 300 characters. |

```http
POST /api/v1/crew-places/2/leave
{ "words": "I am ill." }
```

200 OK

```json
{ "message": "You are off it, and they know. Thank you for saying so." }
```

## `PATCH /crew-costs/{id}`

Set what a place costs and brings in. What you leave out stays as it is. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew-costs:write`, or a person whose role allows `crew.costs`.
- **Answers:** 200 with [CrewCost](/docs/developers/rest/shapes#crewcost).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The place. |

The body (`SetCrewCostBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cost_cents` | whole number |  |  |
| `per` | `day`, `hour`, `job` |  |  |
| `hours` | text |  | Hours in all: “9.5”. At most 10 characters. |
| `bill_cents` | whole number |  |  |
| `bill_per` | `day`, `hour`, `job` |  |  |
| `paid_cents` | whole number |  | What it came to in the end. |

```http
PATCH /api/v1/crew-costs/2
{ "bill_cents": 60000, "bill_per": "day" }
```

200 OK

```json
{
  "id": 2,
  "booking_id": 17,
  "cost_cents": null,
  "per": "day",
  "hours_hundredths": null,
  "bill_cents": 60000,
  "bill_per": "day",
  "paid_cents": null
}
```

## `PATCH /crew-pay/{id}`

Set what somebody usually gets. What was agreed on a booking stays. 404 `not_installed` while the Crew on jobs plugin isn’t installed.

- **Needs:** A key with `crew-costs:write`, or a person whose role allows `crew.costs`.
- **Answers:** 200 with [CrewPay](/docs/developers/rest/shapes#crewpay).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The person. |

The body (`SetCrewPayBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cents` | whole number |  |  |
| `per` | `day`, `hour`, `job` |  |  |

```http
PATCH /api/v1/crew-pay/1
{ "cents": 42000, "per": "day" }
```

200 OK

```json
{ "id": 1, "cents": 42000, "per": "day" }
```
