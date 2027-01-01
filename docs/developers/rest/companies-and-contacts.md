---
title: "Companies and contacts"
description: "Added by the CRM plugin."
sidebar_position: 27
---

Added by the CRM plugin.

## `GET /companies`

List companies. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [Company](/docs/developers/rest/shapes#company).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `q` | text |  | Letters in the name or email. |

```http
GET /api/v1/companies?q=north
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "name": "Northlight Films",
      "address": "12 Mill Street\nPortland",
      "tax_id": "",
      "phone": "555 0143",
      "email": "office@northlight.example",
      "website": "",
      "notes": "",
      "created_at": "2026-12-10T17:00:00.000Z",
      "updated_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /companies/{id}`

One company. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Company](/docs/developers/rest/shapes#company).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The company. |

```http
GET /api/v1/companies/2
```

200 OK

```json
{
  "id": 2,
  "name": "Northlight Films",
  "address": "12 Mill Street\nPortland",
  "tax_id": "",
  "phone": "555 0143",
  "email": "office@northlight.example",
  "website": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /contacts`

List contacts. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [Contact](/docs/developers/rest/shapes#contact).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `q` | text |  | Letters in the name or email. |
| `company_id` | whole number |  | Only at this company. |
| `with_contact` | whole number |  | Only those at the same company as this contact, who is in it too. |

```http
GET /api/v1/contacts?company_id=2
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "name": "Rosa Lind",
      "role": "Producer",
      "phone": "555 0144",
      "email": "rosa@northlight.example",
      "notes": "",
      "company_id": 2,
      "borrower_id": null,
      "created_at": "2026-12-10T17:00:00.000Z",
      "updated_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /contacts/{id}`

One contact. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Contact](/docs/developers/rest/shapes#contact).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contact. |

```http
GET /api/v1/contacts/2
```

200 OK

```json
{
  "id": 2,
  "name": "Rosa Lind",
  "role": "Producer",
  "phone": "555 0144",
  "email": "rosa@northlight.example",
  "notes": "",
  "company_id": 2,
  "borrower_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `GET /crm-notes`

List notes about companies and contacts. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:read`, or a person whose role allows `crm.use`.
- **Answers:** 200 with a list of [CrmNote](/docs/developers/rest/shapes#crmnote).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `company_id` | whole number |  | Only about this company. |
| `contact_id` | whole number |  | Only about this contact. |

```http
GET /api/v1/crm-notes?contact_id=2
```

200 OK

```json
{
  "data": [
    {
      "id": 2,
      "company_id": null,
      "contact_id": 2,
      "text": "Prefers email.",
      "at": "2026-12-10T17:00:00.000Z",
      "staff_id": null
    }
  ],
  "next_after": null
}
```

## `POST /companies`

Add a company. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 201 with [Company](/docs/developers/rest/shapes#company).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddCompanyBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 200 characters. |
| `address` | text |  | At most 6 lines. At most 500 characters. |
| `tax_id` | text |  | At most 60 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `website` | text |  | At most 300 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |

```http
POST /api/v1/companies
{ "name": "Northlight Films", "email": "office@northlight.example", "phone": "555 0143" }
```

201 Created

```json
{
  "id": 2,
  "name": "Northlight Films",
  "address": "",
  "tax_id": "",
  "phone": "555 0143",
  "email": "office@northlight.example",
  "website": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /companies/{id}`

Change a company. What you leave out stays as it is. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Company](/docs/developers/rest/shapes#company).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The company. |

The body (`UpdateCompanyBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 200 characters. |
| `address` | text |  | At most 6 lines. At most 500 characters. |
| `tax_id` | text |  | At most 60 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `website` | text |  | At most 300 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |

```http
PATCH /api/v1/companies/2
{ "address": "12 Mill Street\nPortland" }
```

200 OK

```json
{
  "id": 2,
  "name": "Northlight Films",
  "address": "12 Mill Street\nPortland",
  "tax_id": "",
  "phone": "555 0143",
  "email": "office@northlight.example",
  "website": "",
  "notes": "",
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /contacts`

Add a contact. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 201 with [Contact](/docs/developers/rest/shapes#contact).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddContactBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 200 characters. |
| `role` | text |  | What they do there. At most 120 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |
| `company_id` | whole number |  |  |
| `borrower_id` | whole number |  | The borrower they are, when they borrow. |

```http
POST /api/v1/contacts
{ "name": "Rosa Lind", "role": "Producer", "email": "rosa@northlight.example", "company_id": 2 }
```

201 Created

```json
{
  "id": 2,
  "name": "Rosa Lind",
  "role": "Producer",
  "phone": "",
  "email": "rosa@northlight.example",
  "notes": "",
  "company_id": 2,
  "borrower_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `PATCH /contacts/{id}`

Change a contact. What you leave out stays as it is. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 200 with [Contact](/docs/developers/rest/shapes#contact).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contact. |

The body (`UpdateContactBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 200 characters. |
| `role` | text |  | What they do there. At most 120 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |
| `company_id` | whole number |  |  |
| `borrower_id` | whole number |  | The borrower they are, when they borrow. |

```http
PATCH /api/v1/contacts/2
{ "phone": "555 0144" }
```

200 OK

```json
{
  "id": 2,
  "name": "Rosa Lind",
  "role": "Producer",
  "phone": "555 0144",
  "email": "rosa@northlight.example",
  "notes": "",
  "company_id": 2,
  "borrower_id": null,
  "created_at": "2026-12-10T17:00:00.000Z",
  "updated_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /companies/{id}/notes`

Write a note about a company. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 201 with [CrmNote](/docs/developers/rest/shapes#crmnote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The company. |

The body (`AddCompanyNoteBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 5000 characters. |

```http
POST /api/v1/companies/2/notes
{ "text": "Shoots a series in the spring. Call in January." }
```

201 Created

```json
{
  "id": 1,
  "company_id": 2,
  "contact_id": null,
  "text": "Shoots a series in the spring. Call in January.",
  "at": "2026-12-10T17:00:00.000Z",
  "staff_id": null
}
```

## `POST /contacts/{id}/notes`

Write a note about a contact. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:write`, or a person whose role allows `crm.use`.
- **Answers:** 201 with [CrmNote](/docs/developers/rest/shapes#crmnote).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contact. |

The body (`AddContactNoteBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 5000 characters. |

```http
POST /api/v1/contacts/2/notes
{ "text": "Prefers email." }
```

201 Created

```json
{
  "id": 2,
  "company_id": null,
  "contact_id": 2,
  "text": "Prefers email.",
  "at": "2026-12-10T17:00:00.000Z",
  "staff_id": null
}
```

## `DELETE /companies/{id}`

Delete a company for good. Its people stay, with no company. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:manage`, or a person whose role allows `crm.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The company. |

```http
DELETE /api/v1/companies/2
```

200 OK

```json
{ "message": "Done." }
```

## `DELETE /contacts/{id}`

Delete a contact for good. 404 `not_installed` while the CRM plugin isn’t installed.

- **Needs:** A key with `crm:manage`, or a person whose role allows `crm.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The contact. |

```http
DELETE /api/v1/contacts/2
```

200 OK

```json
{ "message": "Done." }
```
