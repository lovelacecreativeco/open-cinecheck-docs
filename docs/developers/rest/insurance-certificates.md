---
title: "Insurance certificates"
description: "Added by the Insurance certificates plugin."
sidebar_position: 26
---

Added by the Insurance certificates plugin.

## `GET /insurance-certificates`

List insurance certificates. 404 `not_installed` while the Insurance certificates plugin isn’t installed.

- **Needs:** A key with `insurance:read`, or a person whose role allows `insurance.use`.
- **Answers:** 200 with a list of [InsuranceCertificate](/docs/developers/rest/shapes#insurancecertificate).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/insurance-certificates
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "holder": "borrower",
      "holder_id": 2,
      "insurer": "Harbor Mutual",
      "policy": "HM-20417",
      "coverage_cents": 100000000,
      "expires_on": "2027-05-26",
      "added_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /insurance-certificates/{id}`

One insurance certificate. 404 `not_installed` while the Insurance certificates plugin isn’t installed.

- **Needs:** A key with `insurance:read`, or a person whose role allows `insurance.use`.
- **Answers:** 200 with [InsuranceCertificate](/docs/developers/rest/shapes#insurancecertificate).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The certificate. |

```http
GET /api/v1/insurance-certificates/1
```

200 OK

```json
{
  "id": 1,
  "holder": "borrower",
  "holder_id": 2,
  "insurer": "Harbor Mutual",
  "policy": "HM-20417",
  "coverage_cents": 100000000,
  "expires_on": "2027-05-26",
  "added_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /insurance-certificates`

Add an insurance certificate. A borrower’s, or a CRM company’s, which covers everyone there. 404 `not_installed` while the Insurance certificates plugin isn’t installed.

- **Needs:** A key with `insurance:write`, or a person whose role allows `insurance.use`.
- **Answers:** 201 with [InsuranceCertificate](/docs/developers/rest/shapes#insurancecertificate).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddInsuranceCertificateBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number |  |  |
| `company_id` | whole number |  |  |
| `insurer` | text | yes | At most 120 characters. |
| `policy` | text | yes | Its number. At most 60 characters. |
| `coverage_cents` | whole number | yes |  |
| `expires_on` | day | yes |  |

```http
POST /api/v1/insurance-certificates
{
  "borrower_id": 2,
  "insurer": "Harbor Mutual",
  "policy": "HM-20417",
  "coverage_cents": 100000000,
  "expires_on": "2027-05-26"
}
```

201 Created

```json
{
  "id": 1,
  "holder": "borrower",
  "holder_id": 2,
  "insurer": "Harbor Mutual",
  "policy": "HM-20417",
  "coverage_cents": 100000000,
  "expires_on": "2027-05-26",
  "added_at": "2026-12-10T17:00:00.000Z"
}
```

## `DELETE /insurance-certificates/{id}`

Remove an insurance certificate. 404 `not_installed` while the Insurance certificates plugin isn’t installed.

- **Needs:** A key with `insurance:write`, or a person whose role allows `insurance.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The certificate. |

```http
DELETE /api/v1/insurance-certificates/1
```

200 OK

```json
{ "message": "Removed." }
```
