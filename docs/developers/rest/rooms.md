---
title: "Rooms"
description: "Added by the Room bookings plugin."
sidebar_position: 37
---

Added by the Room bookings plugin.

## `GET /rooms`

List rooms. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:read`, or a person whose role allows `rooms.use`.
- **Answers:** 200 with a list of [Room](/docs/developers/rest/shapes#room).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/rooms
```

200 OK

```json
{
  "data": [{ "id": 1, "name": "Studio B", "notes": "White cyc wall.", "active": true }],
  "next_after": null
}
```

## `GET /rooms/{id}`

One room. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:read`, or a person whose role allows `rooms.use`.
- **Answers:** 200 with [Room](/docs/developers/rest/shapes#room).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room. |

```http
GET /api/v1/rooms/2
```

200 OK

```json
{ "id": 2, "name": "Edit bay 1", "notes": "Two screens.", "active": false }
```

## `GET /room-bookings`

List room bookings and requests. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:read`, or a person whose role allows `rooms.use`.
- **Answers:** 200 with a list of [RoomBooking](/docs/developers/rest/shapes#roombooking).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `status` | `pending`, `approved`, `denied`, `cancelled` |  | Only these. |
| `room_id` | whole number |  | Only this room’s. |

```http
GET /api/v1/room-bookings?room_id=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "room_id": 1,
      "room": "Studio B",
      "borrower_id": 2,
      "who": "Ada Park",
      "purpose": "Screen test",
      "start_at": "2026-12-12T17:00:00.000Z",
      "end_at": "2026-12-12T21:00:00.000Z",
      "status": "approved",
      "created_at": "2026-12-10T17:00:00.000Z"
    }
  ],
  "next_after": null
}
```

## `GET /room-bookings/{id}`

One room booking. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:read`, or a person whose role allows `rooms.use`.
- **Answers:** 200 with [RoomBooking](/docs/developers/rest/shapes#roombooking).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room booking. |

```http
GET /api/v1/room-bookings/1
```

200 OK

```json
{
  "id": 1,
  "room_id": 1,
  "room": "Studio B",
  "borrower_id": 2,
  "who": "Ada Park",
  "purpose": "Screen test",
  "start_at": "2026-12-12T17:00:00.000Z",
  "end_at": "2026-12-12T21:00:00.000Z",
  "status": "approved",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /room-bookings`

Ask for a room. Booked at once when an administrator asks, else it waits for one. Say who it is for: a borrower, or a name. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:write`, or a person whose role allows `rooms.use`.
- **Answers:** 201 with [RoomBooking](/docs/developers/rest/shapes#roombooking).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`BookRoomBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `room_id` | whole number | yes |  |
| `start_at` | time | yes |  |
| `end_at` | time | yes |  |
| `borrower_id` | whole number |  |  |
| `who` | text |  | A name, for somebody who isn’t in the list. At most 120 characters. |
| `purpose` | text |  | At most 200 characters. |

```http
POST /api/v1/room-bookings
{
  "room_id": 1,
  "start_at": "2026-12-12T17:00:00.000Z",
  "end_at": "2026-12-12T21:00:00.000Z",
  "borrower_id": 2,
  "purpose": "Screen test"
}
```

201 Created

```json
{
  "id": 1,
  "room_id": 1,
  "room": "Studio B",
  "borrower_id": 2,
  "who": "Ada Park",
  "purpose": "Screen test",
  "start_at": "2026-12-12T17:00:00.000Z",
  "end_at": "2026-12-12T21:00:00.000Z",
  "status": "approved",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /room-bookings/{id}/approve`

Say yes to a room request. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:manage`, or a person whose role allows `rooms.admin`.
- **Answers:** 200 with [RoomBooking](/docs/developers/rest/shapes#roombooking).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room booking. |

```http
POST /api/v1/room-bookings/2/approve
```

200 OK

```json
{
  "id": 2,
  "room_id": 1,
  "room": "Studio B",
  "borrower_id": null,
  "who": "Drama club",
  "purpose": "Rehearsal",
  "start_at": "2026-12-13T17:00:00.000Z",
  "end_at": "2026-12-13T19:00:00.000Z",
  "status": "approved",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /room-bookings/{id}/deny`

Turn a room request down. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:manage`, or a person whose role allows `rooms.admin`.
- **Answers:** 200 with [RoomBooking](/docs/developers/rest/shapes#roombooking).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room booking. |

```http
POST /api/v1/room-bookings/3/deny
```

200 OK

```json
{
  "id": 3,
  "room_id": 1,
  "room": "Studio B",
  "borrower_id": null,
  "who": "Chess club",
  "purpose": "Rehearsal",
  "start_at": "2026-12-13T18:00:00.000Z",
  "end_at": "2026-12-13T20:00:00.000Z",
  "status": "denied",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /room-bookings/{id}/cancel`

Cancel a room booking. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:write`, or a person whose role allows `rooms.use`.
- **Answers:** 200 with [RoomBooking](/docs/developers/rest/shapes#roombooking).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room booking. |

```http
POST /api/v1/room-bookings/1/cancel
```

200 OK

```json
{
  "id": 1,
  "room_id": 1,
  "room": "Studio B",
  "borrower_id": 2,
  "who": "Ada Park",
  "purpose": "Screen test",
  "start_at": "2026-12-12T17:00:00.000Z",
  "end_at": "2026-12-12T21:00:00.000Z",
  "status": "cancelled",
  "created_at": "2026-12-10T17:00:00.000Z"
}
```

## `POST /rooms`

Add a room. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:manage`, or a person whose role allows `rooms.admin`.
- **Answers:** 201 with [Room](/docs/developers/rest/shapes#room).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddRoomBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 80 characters. |
| `notes` | text |  | At most 200 characters. |

```http
POST /api/v1/rooms
{ "name": "Studio B", "notes": "White cyc wall." }
```

201 Created

```json
{ "id": 1, "name": "Studio B", "notes": "White cyc wall.", "active": true }
```

## `PATCH /rooms/{id}`

Change a room’s name or notes. What you leave out stays as it is. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:manage`, or a person whose role allows `rooms.admin`.
- **Answers:** 200 with [Room](/docs/developers/rest/shapes#room).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room. |

The body (`UpdateRoomBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `notes` | text |  | At most 200 characters. |

```http
PATCH /api/v1/rooms/2
{ "name": "Edit bay 1", "notes": "Two screens." }
```

200 OK

```json
{ "id": 2, "name": "Edit bay 1", "notes": "Two screens.", "active": true }
```

## `POST /rooms/{id}/in-use`

Take a room out of use, or put it back. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:manage`, or a person whose role allows `rooms.admin`.
- **Answers:** 200 with [Room](/docs/developers/rest/shapes#room).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room. |

The body (`SetRoomInUseBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `in_use` | yes or no | yes |  |

```http
POST /api/v1/rooms/2/in-use
{ "in_use": false }
```

200 OK

```json
{ "id": 2, "name": "Edit bay 1", "notes": "Two screens.", "active": false }
```

## `DELETE /rooms/{id}`

Delete a room nobody ever booked. 404 `not_installed` while the Room bookings plugin isn’t installed.

- **Needs:** A key with `rooms:manage`, or a person whose role allows `rooms.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The room. |

```http
DELETE /api/v1/rooms/2
```

200 OK

```json
{ "message": "Edit bay 1 is deleted." }
```
