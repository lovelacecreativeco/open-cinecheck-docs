---
title: "Your own Home"
description: "For an app a person signed in to: their own Home, its widgets and arranging it. An API key has none."
sidebar_position: 2
---

For an app a person signed in to: their own Home, its widgets and arranging it. An API key has none.

## `GET /home`

Your Home. For a person signed in from an app: the widgets on their own Home, in order, with what each shows now, and their shortcuts. An API key is refused with 409: a Home belongs to a person.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [Home](/docs/developers/rest/shapes#home).
- **Refuses with:** 401, 403, 409, 429.

```http
GET /api/v1/home
```

200 OK

```json
{
  "own": false,
  "widgets": [
    {
      "id": "a1",
      "key": "core.shortcuts",
      "title": "Shortcuts",
      "size": "full",
      "choice": null,
      "text": "",
      "body": {},
      "failed": false
    },
    {
      "id": "a3",
      "key": "core.attention",
      "title": "Needs attention",
      "size": "full",
      "choice": null,
      "text": "",
      "body": { "away": true, "empty": "Nothing needs attention." },
      "failed": false
    }
  ],
  "shortcuts": [
    { "href": "/admin/bookings", "label": "Bookings", "icon": "bookings" },
    { "href": "/admin/who", "label": "Who has what", "icon": "who" }
  ]
}
```

`widgets` had 5; two are shown. `shortcuts` had 8; two are shown.

## `GET /home/widgets`

What you may put on your Home. The widgets, and the pages that can be a shortcut: only those the person’s role may open. An API key is refused with 409: a Home belongs to a person.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [HomeOffers](/docs/developers/rest/shapes#homeoffers).
- **Refuses with:** 401, 403, 409, 429.

```http
GET /api/v1/home/widgets
```

200 OK

```json
{
  "widgets": [
    {
      "key": "core.shortcuts",
      "title": "Shortcuts",
      "about": "The pages you open most, one press away. You choose which.",
      "group": "general",
      "icon": "bolt",
      "sizes": ["full", "half"],
      "choices": []
    },
    {
      "key": "core.counts",
      "title": "The day in numbers",
      "about": "How many pick up today, are due back today, and are late.",
      "group": "counter",
      "icon": "today",
      "sizes": ["full", "half"],
      "choices": []
    }
  ],
  "pages": [
    { "href": "/admin/bookings/new", "label": "New booking", "icon": "plus" },
    { "href": "/admin/borrowers/new", "label": "Add a borrower", "icon": "people" }
  ]
}
```

`widgets` had 37; two are shown. `pages` had 87; two are shown.

## `GET /home/widget`

What one widget shows now. On their Home or not, so an app can show one on a phone’s own home screen. An API key is refused with 409: a Home belongs to a person.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [HomeWidgetNow](/docs/developers/rest/shapes#homewidgetnow).
- **Refuses with:** 400, 401, 403, 409, 429.

| Parameter | Kind | Required | What it is |
| --- | --- | --- | --- |
| `key` | text | yes | The widget’s key, like `core.pickups`. |
| `choice` | text |  | One of its choices. Left out: the first. |
| `size` | `sixth`, `quarter`, `third`, `half`, `full` |  | A wider one lists more rows. |

```http
GET /api/v1/home/widget?key=core.pickups&choice=week&size=half
```

200 OK

```json
{
  "key": "core.pickups",
  "title": "Picking up",
  "body": {
    "title": "Picking up in the next 7 days (1)",
    "empty": "Nobody is picking up in the next 7 days.",
    "rows": [
      {
        "ref": "#1",
        "text": "Jordan Lee (sample)",
        "href": "/admin/bookings/1",
        "when": "9 AM",
        "print": {
          "href": "/admin/bookings/1/list.pdf?kind=pull",
          "label": "Pull list for #1 Jordan Lee (sample)"
        }
      }
    ],
    "links": []
  },
  "failed": false
}
```

## `PATCH /home`

Arrange your Home. One step at a time, the steps Home’s own Edit has. It answers the Home as it is afterwards.

- **Needs:** Any key, or a person signed in from an app.
- **Answers:** 200 with [Home](/docs/developers/rest/shapes#home).
- **Refuses with:** 400, 401, 403, 409, 429.
- **Sent twice:** safe with an `Idempotency-Key`.

The body (`HomeStep`):

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `do` | `add`, `remove`, `earlier`, `later`, `place`, `size`, `choose`, `words`, `shortcut_add`, `shortcut_remove`, `shortcut_earlier`, `shortcut_later`, `shortcut_place`, `shortcut_reset`, `reset`, `first`, `first_reset` | yes | What to do. `first` makes this Home the one everybody without their own starts from and `first_reset` takes that back; both need the right to change settings. |
| `id` | text |  | The widget on this Home: for `remove`, `earlier`, `later`, `place`, `size`, `choose` and `words`. |
| `key` | text |  | Which widget to add. |
| `size` | text |  |  |
| `choice` | text |  |  |
| `text` | text |  | A note’s or a heading’s words. |
| `before` | text |  | With `place`, the widget’s id (or the shortcut’s page) to go before. Left out: to the end. |
| `href` | text |  | The page, for the shortcut steps. |

```http
PATCH /api/v1/home
{ "do": "add", "key": "core.gear", "size": "half" }
```

200 OK

```json
{
  "own": true,
  "widgets": [
    {
      "id": "a1",
      "key": "core.shortcuts",
      "title": "Shortcuts",
      "size": "full",
      "choice": null,
      "text": "",
      "body": {},
      "failed": false
    },
    {
      "id": "a3",
      "key": "core.attention",
      "title": "Needs attention",
      "size": "full",
      "choice": null,
      "text": "",
      "body": { "away": true, "empty": "Nothing needs attention." },
      "failed": false
    }
  ],
  "shortcuts": [
    { "href": "/admin/bookings", "label": "Bookings", "icon": "bookings" },
    { "href": "/admin/who", "label": "Who has what", "icon": "who" }
  ]
}
```

`widgets` had 6; two are shown. `shortcuts` had 8; two are shown.
