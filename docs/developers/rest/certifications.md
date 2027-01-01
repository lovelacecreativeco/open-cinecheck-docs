---
title: "Certifications"
description: "Added by the Training and certifications plugin: who may take the gear that needs one."
sidebar_position: 25
---

Added by the Training and certifications plugin: who may take the gear that needs one.

## `GET /certifications`

List certifications. 404 `not_installed` while the Training and certifications plugin isn’t installed.

- **Needs:** A key with `certifications:read`, or a person whose role allows `certifications.use`.
- **Answers:** 200 with a list of [Certification](/docs/developers/rest/shapes#certification).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/certifications
```

200 OK

```json
{ "data": [{ "id": 1, "name": "Drone pilot", "months": 24 }], "next_after": null }
```

## `GET /certification-grants`

List who was granted what. 404 `not_installed` while the Training and certifications plugin isn’t installed.

- **Needs:** A key with `certifications:read`, or a person whose role allows `certifications.use`.
- **Answers:** 200 with a list of [CertificationGrant](/docs/developers/rest/shapes#certificationgrant).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `borrower_id` | whole number |  | Only this borrower’s. |
| `certification_id` | whole number |  | Only this one. |

```http
GET /api/v1/certification-grants
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "certification_id": 1,
      "certification": "Drone pilot",
      "borrower_id": 2,
      "granted_on": "2026-12-10",
      "expires_on": "2028-12-10",
      "note": "",
      "revoked_at": null
    }
  ],
  "next_after": null
}
```

## `POST /certifications`

Add a certification. 404 `not_installed` while the Training and certifications plugin isn’t installed.

- **Needs:** A key with `certifications:manage`, or a person whose role allows `certifications.admin`.
- **Answers:** 201 with [Certification](/docs/developers/rest/shapes#certification).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddCertificationBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 80 characters. |
| `months` | whole number |  | How long it lasts. Left out: for good. 1 to 120. |

```http
POST /api/v1/certifications
{ "name": "Drone pilot", "months": 24 }
```

201 Created

```json
{ "id": 1, "name": "Drone pilot", "months": 24 }
```

## `POST /certification-grants`

Grant somebody a certification. 404 `not_installed` while the Training and certifications plugin isn’t installed.

- **Needs:** A key with `certifications:write`, or a person whose role allows `certifications.use`.
- **Answers:** 201 with [CertificationGrant](/docs/developers/rest/shapes#certificationgrant).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`GrantCertificationBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `certification_id` | whole number | yes |  |
| `on` | day | yes | The day they passed. |
| `note` | text |  | At most 1000 characters. |

```http
POST /api/v1/certification-grants
{ "borrower_id": 2, "certification_id": 1, "on": "2026-12-10" }
```

201 Created

```json
{
  "id": 1,
  "certification_id": 1,
  "certification": "Drone pilot",
  "borrower_id": 2,
  "granted_on": "2026-12-10",
  "expires_on": "2028-12-10",
  "note": "",
  "revoked_at": null
}
```

## `POST /certification-grants/{id}/revoke`

Revoke a certification. 404 `not_installed` while the Training and certifications plugin isn’t installed.

- **Needs:** A key with `certifications:write`, or a person whose role allows `certifications.use`.
- **Answers:** 200 with [CertificationGrant](/docs/developers/rest/shapes#certificationgrant).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The grant. |

```http
POST /api/v1/certification-grants/1/revoke
```

200 OK

```json
{
  "id": 1,
  "certification_id": 1,
  "certification": "Drone pilot",
  "borrower_id": 2,
  "granted_on": "2026-12-10",
  "expires_on": "2028-12-10",
  "note": "",
  "revoked_at": "2026-12-10T17:00:00.000Z"
}
```
