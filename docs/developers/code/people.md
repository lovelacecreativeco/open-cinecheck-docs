---
title: "People who borrow"
description: "The pages and forms behind the people on file."
---

The people on file. Your program may call them students, members or customers. Staff accounts are under [settings](/docs/developers/code/settings).

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/borrowers`](#adminborrowers) | Page, 3 actions |
| [`/admin/borrowers/new`](#adminborrowersnew) | Page, 1 action |
| [`/admin/borrowers/[id]`](#adminborrowersid) | Page, 4 actions |
| [`/admin/borrowers/[id]/merge`](#adminborrowersidmerge) | Page, 1 action |

## `/admin/borrowers`

Code: [`src/routes/admin/borrowers/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/borrowers/%2Bpage.server.ts).

**Load.** The people on file who match `?q`, with what each has out. A group and a field with a list of answers narrow it; `?sort` is a column's name, `-name` for the other way round, `name.last` by last name. A student ID is never searched here, since the address would keep it. Needs `borrowers`.

It returns `bulk`, `ids`, `isAdmin`, `list`, `more`, `portal`, `reset`.

`list` has the columns there are, the ones this device shows, the rows with a cell for each, and how many match.

### `?/resetSeen`

Puts away the notice that a new server key cleared the student IDs. Administrators only.

It takes no fields.

- Needs `borrowers`.
- Refuses with 403 (this person may not).

### `?/findId`

Opens the person with this student ID. Posted, so the ID stays out of the address. Ten misses a minute for one account, then it waits.

| Field | Value |
| --- | --- |
| `student_id` | The whole ID, typed or scanned; required |

- Needs `borrowers`.
- Answers `{ findId: message }` when refused.
- Then goes to `/admin/borrowers/<id>`.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 429 (too many tries).

### `?/bulk`

Changes the group, and plugins' and custom fields, on every ticked person.

| Field | Value |
| --- | --- |
| `ids` | The ticked people's ids, one field for each; at least one, at most 500 |
| `group_name` | The new group, up to 80 characters |
| `group_name__clear` | `yes` empties the group |
| `f_<plugin>__<field>` | A custom or plugin field's new value; empty changes nothing |
| `f_<plugin>__<field>__clear` | `yes` empties that field |

- Needs `borrowers`.
- Answers `{ bulk: { ok, message, errors? } }`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/borrowers/new`

Code: [`src/routes/admin/borrowers/new/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/borrowers/new/%2Bpage.server.ts).

**Load.** The groups to choose from. Needs `borrowers`.

It returns `groupField`, `groupNames`, `portal`.

### `POST /admin/borrowers/new`

Adds a person. With `?then=book`, goes on to a new booking for them.

| Field | Value |
| --- | --- |
| `name` | Required |
| `email` | An email address, or empty |
| `phone` | Free text, or empty |
| `group_name` | Their class, group or company, or empty |
| `notes` | Free text, or empty |

- Needs `borrowers`.
- Answers `{ values, errors }` when refused.
- Then goes to `/admin/borrowers/<id>?created=1`, or to a new booking for them with `?then=book`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/borrowers/[id]`

Code: [`src/routes/admin/borrowers/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/borrowers/%5Bid%5D/%2Bpage.server.ts).

**Load.** One person: details, bookings, what they have out, the emails they got, and what plugins say about them. 404 when there is no such person; one who was merged into another goes on to that one. Needs `borrowers`.

It returns `back`, `bookings`, `borrower`, `created`, `emails`, `fields`, `groupField`, `groupNames`, `links`, `merged`, `more`, `notices`, `outNow`, `parts`, `signed`, `stays`, `studentId`.

### `?/delete`

Deletes someone who never had a booking.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `borrowers`.
- Answers `{ deleteError }` when refused.
- Then goes to `/admin/borrowers`.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/forget`

Takes somebody's details off for good. Their bookings stay, without the name.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ forgotten: true }`, or `{ forgetError }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/studentId`

Saves or removes the person's student ID. It is kept scrambled, and only its end is shown again.

| Field | Value |
| --- | --- |
| `student_id` | The ID; required unless `clear` is ticked |
| `clear` | `yes` removes it |

- Needs `borrowers`.
- Answers `{ idSaved }` or `{ idError }`.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/save`

Saves the person's details, with any fields plugins add.

| Field | Value |
| --- | --- |
| `name` | Required |
| `email` | An email address, or empty |
| `phone` | Free text, or empty |
| `group_name` | Their class, group or company, or empty |
| `notes` | Free text, or empty |
| `f_<plugin>__<field>` | A custom or plugin field's value |

- Needs `borrowers`.
- Answers `{ saved: true }`, or `{ values, errors, typed }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there), 409 (it can’t be done as things stand).

### `?/part`

Presses a form of a plugin's part of this page (its `recordParts`). The action is one of the plugin's own page.

| Field | Value |
| --- | --- |
| `of` | In the address: the plugin |
| `page` | In the address: which of its pages has the action; empty for the first |
| `_action` | The action's name; required |
| `_form` | Which form this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Needs `borrowers`, and the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.
- Answers `{ part }`: what the plugin's action answers, with `of`.
- Then goes to where the plugin says, within the program, if it says.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 500 (it failed).

## `/admin/borrowers/[id]/merge`

Code: [`src/routes/admin/borrowers/[id]/merge/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/borrowers/%5Bid%5D/merge/%2Bpage.server.ts).

**Load.** The person to keep, people found with `?q`, and with `?with` what would move over from the other record. Needs `settings`.

It returns `bothIds`, `found`, `keep`, `moves`, `other`, `q`.

### `POST /admin/borrowers/[id]/merge`

Moves everything from the other record to this one and deletes the other.

| Field | Value |
| --- | --- |
| `with` | The other person's id; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ message }` when refused.
- Then goes to `/admin/borrowers/<id>?merged=<moved>`.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## An example

The request:

```http
POST /admin/borrowers/new
origin: https://gear.example.org
accept: application/json
x-sveltekit-action: true
content-type: application/x-www-form-urlencoded

name=Sam Rivera&email=sam%40example.org&group_name=Rivera Films
```

The answer:

```json
{ "type": "redirect", "status": 303, "location": "/admin/borrowers/5?created=1" }
```
