---
title: "Starting and signing in"
description: "What an app or a program asks first."
sidebar_position: 1
---

What an app or a program asks first.

## `GET /` (the address itself)

What this address is. The program’s name, time zone and words, whether people can sign in from an app, and where the OpenAPI document is. The first thing an app asks when someone gives it an address.

- **Needs:** No key.
- **Answers:** 200 with [About](/docs/developers/rest/shapes#about).
- **Refuses with:** nothing of its own.

```http
GET /api/v1
```

200 OK

```json
{
  "api": "v1",
  "program": {
    "name": "Example Rentals",
    "time_zone": "America/Los_Angeles",
    "words": {
      "borrower": "Borrower",
      "borrowers": "Borrowers",
      "staff": "Staff",
      "room": "Equipment room",
      "booking": "Booking",
      "bookings": "Bookings",
      "gear": "Gear"
    }
  },
  "sign_in": { "app": true },
  "openapi": "https://gear.example.org/api/v1/openapi.json",
  "assistants": "https://gear.example.org/api/v1/mcp"
}
```

## `GET /openapi.json`

This document.

- **Needs:** No key.
- **Answers:** 200 with [OpenApi](/docs/developers/rest/shapes#openapi).
- **Refuses with:** nothing of its own.

```http
GET /api/v1/openapi.json
```

200 OK

```json
{
  "openapi": "3.0.3",
  "info": { "title": "CineCheck API", "version": "1" },
  "servers": [{ "url": "https://gear.example.org/api/v1" }],
  "paths": {
    "/sign-out": {
      "post": {
        "operationId": "signOut",
        "summary": "Sign this app out",
        "description": "For an app’s token: it stops working at once. An API key is turned off by an administrator instead.",
        "security": [{ "key": [] }],
        "responses": {
          "200": {
            "description": "Sign this app out",
            "content": { "application/json": { "schema": { "$ref": "#/components/schemas/SignedOut" } } }
          },
          "401": {
            "description": "No key or token, or one that isn’t valid (turned off, signed out or mistyped).",
            "content": { "application/json": { "schema": { "$ref": "#/components/schemas/Error" } } }
          },
          "403": {
            "description": "The key doesn’t have the scope this needs, or the person’s role doesn’t allow it.",
            "content": { "application/json": { "schema": { "$ref": "#/components/schemas/Error" } } }
          },
          "409": {
            "description": "Refused by the program’s rules (not free, a hold, gear out), or already done or under way.",
            "content": { "application/json": { "schema": { "$ref": "#/components/schemas/Error" } } }
          },
          "429": {
            "description": "Too many requests for this key: wait `Retry-After` seconds.",
            "content": { "application/json": { "schema": { "$ref": "#/components/schemas/Error" } } }
          }
        }
      }
    }
  }
}
```

Shown with one address and without its shapes: the whole document is long.

## `POST /connect`

Sign a person in from an app. Exchange the code someone made under “Connect a phone” for a token of the app’s own, once. Send the token as a key is sent. Everything it does is done as that person, with what their role allows. It ends when it isn’t used for 90 days, or when they or an administrator sign it out.

- **Needs:** No key.
- **Answers:** 201 with [Connected](/docs/developers/rest/shapes#connected).
- **Refuses with:** 400, 403, 429.

The body (`Connect`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | As shown under “Connect a phone”; capitals and the dash don’t matter. At most 40 characters. |
| `device` | text | yes | What this app or phone is called, so the person can tell it from their others. At most 60 characters. |

```http
POST /api/v1/connect
{ "code": "7KQMR-2XWPA", "device": "Sam’s phone" }
```

201 Created

```json
{
  "token": "cca_…",
  "expires_at": "2027-03-10T17:00:00.000Z",
  "person": {
    "id": 1,
    "name": "Sam Rivera",
    "role": "Administrator",
    "device": "Sam’s phone",
    "permissions": ["bookings", "allow_once"]
  }
}
```

`permissions` had 39; two are shown.

## `POST /sign-out`

Sign this app out. For an app’s token: it stops working at once. An API key is turned off by an administrator instead. An API key is refused with 409: it isn’t an app.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [SignedOut](/docs/developers/rest/shapes#signedout).
- **Refuses with:** 401, 403, 409, 429.

```http
POST /api/v1/sign-out
```

200 OK

```json
{ "signed_out": true }
```

## `GET /me`

Who is calling, and the program it is for. The key’s name and scopes, or the person signed in from an app and what their role allows; the program’s name, time zone and words; and the time now.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [Me](/docs/developers/rest/shapes#me).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/me
```

200 OK

```json
{
  "key": { "name": "Booking website", "scopes": ["catalog:read", "catalog:write"] },
  "person": null,
  "program": {
    "name": "Example Rentals",
    "time_zone": "America/Los_Angeles",
    "words": {
      "borrower": "Borrower",
      "borrowers": "Borrowers",
      "staff": "Staff",
      "room": "Equipment room",
      "booking": "Booking",
      "bookings": "Bookings",
      "gear": "Gear"
    }
  },
  "now": "2026-12-10T17:00:00.000Z"
}
```

`scopes` had 121; two are shown.
