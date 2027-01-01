---
title: "Vehicles"
description: "Added by the Vehicles plugin: vans and trucks, their papers, trips and days off the road."
sidebar_position: 39
---

Added by the Vehicles plugin: vans and trucks, their papers, trips and days off the road.

## `GET /vehicles`

List vehicles. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with a list of [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |

```http
GET /api/v1/vehicles
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "kit_id": 4,
      "name": "Sprinter",
      "code": "9WRK6A",
      "status": "in_service",
      "kit_model_id": 3,
      "plate": "ABC 123",
      "seats": 3,
      "payload": 3200,
      "inside": "",
      "distance": 41200,
      "service_every": 5000,
      "service_at": null,
      "rate_cents": 7250,
      "trip_cents": 0,
      "notes": "The keys hang by the door.",
      "out_on": null
    },
    {
      "id": 2,
      "kit_id": 1,
      "name": "Interview light case",
      "code": "BB1001",
      "status": "in_service",
      "kit_model_id": 1,
      "plate": "",
      "seats": null,
      "payload": null,
      "inside": "",
      "distance": null,
      "service_every": null,
      "service_at": null,
      "rate_cents": 0,
      "trip_cents": 0,
      "notes": "",
      "out_on": null
    }
  ],
  "next_after": null
}
```

## `GET /vehicles/{id}`

One vehicle. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

```http
GET /api/v1/vehicles/1
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 3,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": null,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `GET /vehicle-trips`

List trips. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with a list of [VehicleTrip](/docs/developers/rest/shapes#vehicletrip).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `vehicle_id` | whole number |  | Only of this vehicle. |
| `booking_id` | whole number |  | Only for this booking. |

```http
GET /api/v1/vehicle-trips?booking_id=16
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "booking_id": 16,
      "driver_id": 1,
      "driver": "",
      "out_at": null,
      "back_at": null,
      "distance_out": 41200,
      "distance_back": null,
      "fuel_out": "",
      "fuel_back": "",
      "note": "",
      "cost_cents": null
    }
  ],
  "next_after": null
}
```

## `GET /vehicle-trips/{id}`

One trip. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [VehicleTrip](/docs/developers/rest/shapes#vehicletrip).
- **Refuses with:** 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The trip. |

```http
GET /api/v1/vehicle-trips/1
```

200 OK

```json
{
  "id": 1,
  "vehicle_id": 1,
  "booking_id": 16,
  "driver_id": 1,
  "driver": "",
  "out_at": null,
  "back_at": null,
  "distance_out": 41200,
  "distance_back": null,
  "fuel_out": "",
  "fuel_back": "",
  "note": "",
  "cost_cents": null
}
```

## `GET /vehicle-papers`

List papers and the day each runs out. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with a list of [VehiclePaper](/docs/developers/rest/shapes#vehiclepaper).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `vehicle_id` | whole number |  | Only of this vehicle. |
| `before` | day |  | Only those that run out before this day. |

```http
GET /api/v1/vehicle-papers?vehicle_id=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "kind": "insurance",
      "name": "",
      "good_through": "2027-03-04",
      "warn_days": 30
    }
  ],
  "next_after": null
}
```

```http
GET /api/v1/vehicle-papers
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "kind": "insurance",
      "name": "",
      "good_through": "2027-03-04",
      "warn_days": 30
    }
  ],
  "next_after": null
}
```

## `GET /vehicle-costs`

List services, fuel and other costs. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with a list of [VehicleCost](/docs/developers/rest/shapes#vehiclecost).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `vehicle_id` | whole number |  | Only of this vehicle. |

```http
GET /api/v1/vehicle-costs?vehicle_id=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "kind": "service",
      "day": "2026-12-10",
      "distance": 41200,
      "cost_cents": 38000,
      "note": "Oil and brakes.",
      "staff_id": null
    }
  ],
  "next_after": null
}
```

```http
GET /api/v1/vehicle-costs
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "kind": "service",
      "day": "2026-12-10",
      "distance": 41200,
      "cost_cents": 38000,
      "note": "Oil and brakes.",
      "staff_id": null
    }
  ],
  "next_after": null
}
```

## `GET /vehicle-blocks`

List times vehicles are kept off the road. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:read`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with a list of [VehicleBlock](/docs/developers/rest/shapes#vehicleblock).
- **Refuses with:** 400, 401, 403, 404, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `limit` | whole number |  | How many to answer, 1 to 200 (50 when left out). |
| `after` | whole number |  | Only records with an id above this: pass the last answer’s `next_after` to read the next page. |
| `vehicle_id` | whole number |  | Only of this vehicle. |

```http
GET /api/v1/vehicle-blocks?vehicle_id=1
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "start": "2027-01-21T09:00:00.000Z",
      "end": "2027-01-21T19:00:00.000Z",
      "weekly": false,
      "why": "New tires"
    }
  ],
  "next_after": null
}
```

```http
GET /api/v1/vehicle-blocks
```

200 OK

```json
{
  "data": [
    {
      "id": 1,
      "vehicle_id": 1,
      "start": "2027-01-21T09:00:00.000Z",
      "end": "2027-01-21T19:00:00.000Z",
      "weekly": false,
      "why": "New tires"
    }
  ],
  "next_after": null
}
```

## `POST /vehicles`

Add a vehicle. With `kit_id` a kit that is here already becomes one; without it `name` is needed, and a kit with the vehicle in it is made. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:manage`, or a person whose role allows `vehicles.admin`.
- **Answers:** 201 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`AddVehicleBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `kind` | text |  | What is booked when any one of several will do. At most 80 characters. |
| `kit_id` | whole number |  |  |
| `plate` | text |  | At most 20 characters. |
| `seats` | whole number |  | 1 to 99. |
| `payload` | whole number |  | In pounds or kilograms, as chosen in the plugin’s settings. 0 to 999999. |
| `inside` | text |  | The room inside, in words. At most 80 characters. |
| `distance` | whole number |  | What the dial says, in miles or kilometers. 0 to 9999999. |
| `service_every` | whole number |  | 1 to 999999. |
| `service_at` | whole number |  | The distance its next service is due at. 0 to 9999999. |
| `rate_cents` | whole number |  | What 100 miles or kilometers cost, in cents. |
| `trip_cents` | whole number |  | What each trip costs besides. |
| `notes` | text |  | At most 2000 characters. |

```http
POST /api/v1/vehicles
{
  "name": "Sprinter",
  "plate": "ABC 123",
  "seats": 3,
  "payload": 3200,
  "distance": 41200,
  "service_every": 5000,
  "rate_cents": 7250,
  "notes": "The keys hang by the door."
}
```

201 Created

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 3,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": null,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

**A kit that is here already**

```http
POST /api/v1/vehicles
{ "kit_id": 1 }
```

201 Created

```json
{
  "id": 2,
  "kit_id": 1,
  "name": "Interview light case",
  "code": "BB1001",
  "status": "in_service",
  "kit_model_id": 1,
  "plate": "",
  "seats": null,
  "payload": null,
  "inside": "",
  "distance": null,
  "service_every": null,
  "service_at": null,
  "rate_cents": 0,
  "trip_cents": 0,
  "notes": "",
  "out_on": null
}
```

## `PATCH /vehicles/{id}`

Change a vehicle. What you leave out stays as it is. Its name and status are its kit’s: `PATCH /kits/{id}`. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:manage`, or a person whose role allows `vehicles.admin`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

The body (`UpdateVehicleBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `plate` | text |  | At most 20 characters. |
| `seats` | whole number |  | 1 to 99. |
| `payload` | whole number |  | In pounds or kilograms, as chosen in the plugin’s settings. 0 to 999999. |
| `inside` | text |  | The room inside, in words. At most 80 characters. |
| `distance` | whole number |  | What the dial says, in miles or kilometers. 0 to 9999999. |
| `service_every` | whole number |  | 1 to 999999. |
| `service_at` | whole number |  | The distance its next service is due at. 0 to 9999999. |
| `rate_cents` | whole number |  | What 100 miles or kilometers cost, in cents. |
| `trip_cents` | whole number |  | What each trip costs besides. |
| `notes` | text |  | At most 2000 characters. |

```http
PATCH /api/v1/vehicles/1
{ "seats": 2 }
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 2,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": null,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `DELETE /vehicles/{id}`

Stop keeping a kit as a vehicle. The kit, its gear and its bookings stay. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:manage`, or a person whose role allows `vehicles.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

```http
DELETE /api/v1/vehicles/1
```

200 OK

```json
{ "message": "Done." }
```

## `POST /vehicles/{id}/loadouts`

Offer a package as a loadout. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:manage`, or a person whose role allows `vehicles.admin`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

The body (`OfferLoadoutBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |

```http
POST /api/v1/vehicles/1/loadouts
{ "package_id": 2 }
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 2,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": null,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `POST /vehicles/{id}/loadouts/stop`

Stop offering a loadout. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:manage`, or a person whose role allows `vehicles.admin`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

The body (`StopLoadoutBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |

```http
POST /api/v1/vehicles/1/loadouts/stop
{ "package_id": 2 }
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 2,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": null,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `POST /vehicles/{id}/papers`

Write a paper with the day it runs out. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:write`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

The body (`AddVehiclePaperBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `inspection`, `insurance`, `registration`, `other` | yes |  |
| `name` | text |  | At most 80 characters. |
| `good_through` | day | yes | The last day it is good for. |
| `warn_days` | whole number |  | Days ahead to say so; 30 when left out. 0 to 365. |

```http
POST /api/v1/vehicles/1/papers
{ "kind": "insurance", "good_through": "2027-03-04", "warn_days": 30 }
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 2,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": null,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `POST /vehicles/{id}/costs`

Write down a service, fuel or another cost. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:write`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

The body (`AddVehicleCostBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `service`, `fuel`, `other` | yes |  |
| `day` | day | yes |  |
| `distance` | whole number |  | What the dial said. 0 to 9999999. |
| `cost_cents` | whole number |  |  |
| `note` | text |  | At most 300 characters. |

```http
POST /api/v1/vehicles/1/costs
{
  "kind": "service",
  "day": "2026-12-10",
  "distance": 41200,
  "cost_cents": 38000,
  "note": "Oil and brakes."
}
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 2,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": 46200,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `POST /vehicles/{id}/blocks`

Keep a vehicle off the road for a time. Refused when a booking needs it then. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:write`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [Vehicle](/docs/developers/rest/shapes#vehicle).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The vehicle. |

The body (`BlockVehicleBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `start` | time | yes |  |
| `end` | time | yes |  |
| `weekly` | yes or no |  | Again each week. |
| `why` | text |  | At most 120 characters. |

```http
POST /api/v1/vehicles/1/blocks
{ "start": "2027-01-21T09:00:00.000Z", "end": "2027-01-21T19:00:00.000Z", "why": "New tires" }
```

200 OK

```json
{
  "id": 1,
  "kit_id": 4,
  "name": "Sprinter",
  "code": "9WRK6A",
  "status": "in_service",
  "kit_model_id": 3,
  "plate": "ABC 123",
  "seats": 2,
  "payload": 3200,
  "inside": "",
  "distance": 41200,
  "service_every": 5000,
  "service_at": 46200,
  "rate_cents": 7250,
  "trip_cents": 0,
  "notes": "The keys hang by the door.",
  "out_on": null
}
```

## `DELETE /vehicle-papers/{id}`

Remove a paper. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:write`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The paper. |

```http
DELETE /api/v1/vehicle-papers/1
```

200 OK

```json
{ "message": "Done." }
```

## `DELETE /vehicle-costs/{id}`

Remove a line from a vehicle’s log. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:manage`, or a person whose role allows `vehicles.admin`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The line. |

```http
DELETE /api/v1/vehicle-costs/1
```

200 OK

```json
{ "message": "Done." }
```

## `DELETE /vehicle-blocks/{id}`

Let a vehicle be booked then again. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:write`, or a person whose role allows `vehicles.use`.
- **Answers:** 200 with [Said](/docs/developers/rest/shapes#said).
- **Refuses with:** 401, 403, 404, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | whole number | yes | The blocked time. |

```http
DELETE /api/v1/vehicle-blocks/1
```

200 OK

```json
{ "message": "Done." }
```

## `POST /vehicle-trips`

Write who drives and what the dial says. For a vehicle on a booking, before, during or after the trip. What you leave out stays as it is. 404 `not_installed` while the Vehicles plugin isn’t installed.

- **Needs:** A key with `vehicles:write`, or a person whose role allows `vehicles.use`.
- **Answers:** 201 with [VehicleTrip](/docs/developers/rest/shapes#vehicletrip).
- **Refuses with:** 400, 401, 403, 404, 409, 422, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`SaveVehicleTripBody`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `vehicle_id` | whole number | yes |  |
| `booking_id` | whole number | yes |  |
| `driver_id` | whole number |  | Who of the staff drives. |
| `driver` | text |  | Somebody else’s name. At most 80 characters. |
| `distance_out` | whole number |  | 0 to 9999999. |
| `distance_back` | whole number |  | 0 to 9999999. |
| `fuel_out` | `full`, `3/4`, `1/2`, `1/4`, `empty` |  |  |
| `fuel_back` | `full`, `3/4`, `1/2`, `1/4`, `empty` |  |  |
| `note` | text |  | At most 1000 characters. |

```http
POST /api/v1/vehicle-trips
{ "vehicle_id": 1, "booking_id": 16, "driver_id": 1, "distance_out": 41200 }
```

201 Created

```json
{
  "id": 1,
  "vehicle_id": 1,
  "booking_id": 16,
  "driver_id": 1,
  "driver": "",
  "out_at": null,
  "back_at": null,
  "distance_out": 41200,
  "distance_back": null,
  "fuel_out": "",
  "fuel_back": "",
  "note": "",
  "cost_cents": null
}
```
