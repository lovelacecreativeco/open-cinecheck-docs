---
title: "Who may sign in to the portal"
description: "Added by the Customer portal plugin."
sidebar_position: 52
---

Added by the Customer portal plugin.

## `GET /portal-access/{id}`

Whether a borrower may use the portal. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `portal:read`, or a person whose role allows `portal.use`.
- **Answers:** 200 with [PortalAccess](/docs/developers/rest/shapes#portalaccess).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
GET /api/v1/portal-access/2
```

200 OK

```json
{ "id": 2, "name": "Ada Park", "may_sign_in": true, "last_signed_in": "2026-12-10T17:00:00.000Z" }
```

## `POST /portal-access/{id}/invite`

Invite a borrower to the portal. Emails them where to sign in. At most once an hour. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `portal:write`, or a person whose role allows `portal.use`.
- **Answers:** 200 with [PortalAccess](/docs/developers/rest/shapes#portalaccess).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
POST /api/v1/portal-access/2/invite
```

200 OK

```json
{ "id": 2, "name": "Ada Park", "may_sign_in": true, "last_signed_in": "2026-12-10T17:00:00.000Z" }
```

## `POST /portal-access/{id}/shut-out`

Shut a borrower out of the portal. Signs them out everywhere; no sign-in link is sent until `letIntoPortal`. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `portal:write`, or a person whose role allows `portal.use`.
- **Answers:** 200 with [PortalAccess](/docs/developers/rest/shapes#portalaccess).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
POST /api/v1/portal-access/2/shut-out
```

200 OK

```json
{ "id": 2, "name": "Ada Park", "may_sign_in": false, "last_signed_in": "2026-12-10T17:00:00.000Z" }
```

## `POST /portal-access/{id}/let-in`

Let a borrower into the portal again. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `portal:write`, or a person whose role allows `portal.use`.
- **Answers:** 200 with [PortalAccess](/docs/developers/rest/shapes#portalaccess).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
POST /api/v1/portal-access/2/let-in
```

200 OK

```json
{ "id": 2, "name": "Ada Park", "may_sign_in": true, "last_signed_in": "2026-12-10T17:00:00.000Z" }
```

## `POST /portal-access/{id}/sign-out`

Sign a borrower out of the portal everywhere. 404 `not_installed` while the Customer portal plugin isn’t installed.

- **Needs:** A key with `portal:write`, or a person whose role allows `portal.use`.
- **Answers:** 200 with [PortalAccess](/docs/developers/rest/shapes#portalaccess).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The borrower. |

```http
POST /api/v1/portal-access/2/sign-out
```

200 OK

```json
{ "id": 2, "name": "Ada Park", "may_sign_in": true, "last_signed_in": "2026-12-10T17:00:00.000Z" }
```
