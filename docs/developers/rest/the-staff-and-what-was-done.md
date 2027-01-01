---
title: "The staff and what was done"
description: "Who works here, and the activity record: all of it, or the history of one booking, item or person."
sidebar_position: 48
---

Who works here, and the activity record: all of it, or the history of one booking, item or person.

## `GET /activity`

What was done, by whom and when. Newest first, 50 at a time, in the words of the Activity page. Give `entity` and `entity_id` together for the history of one record. What a plugin keeps to a right, like a booking that loses money, comes only with that scope.

- **Needs:** A key with `activity:read`, or a person whose role allows `settings`.
- **Answers:** 200 with [Activity](/docs/developers/rest/shapes#activity).
- **Refuses with:** 400, 401, 403, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `entity` | text |  | What kind of record, as `entity` reads: booking, item, invoice and so on. |
| `entity_id` | whole number |  | And which one. |
| `kind` | `scans`, `bookings`, `catalog`, `people`, `settings`, `other`, `all` |  | Only one kind of thing. Plain sign-ins are left out unless you ask for `all`. |
| `staff_id` | whole number |  | Only what this person did. |
| `before` | whole number |  | Only older than this id, for the next page. |

```http
GET /api/v1/activity?entity=booking&entity_id=1
```

200 OK

```json
{
  "activity": [
    {
      "id": 5,
      "at": "2026-12-10T17:00:00.000Z",
      "staff": "Sam Rivera",
      "what": "Made a booking",
      "detail": "",
      "entity": "booking",
      "entity_id": 1,
      "name": "Jordan Lee (sample)",
      "gear": null
    }
  ],
  "next_before": null
}
```

## `GET /staff`

Who is on the staff. Everybody who can sign in now. Somebody who left isn’t in it.

- **Needs:** A key with `staff:read`, or a person signed in from an app.
- **Answers:** 200 with [StaffList](/docs/developers/rest/shapes#stafflist).
- **Refuses with:** 401, 403, 429.

```http
GET /api/v1/staff
```

200 OK

```json
{ "staff": [{ "id": 1, "name": "Sam Rivera", "role": "admin" }] }
```
