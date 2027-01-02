---
title: "Every page and form"
description: "What each page of the app loads, what its forms take and what comes back."
---

What the server answers, address by address, and the code other code can use. It has three parts:

| You want to | Read |
| --- | --- |
| Connect another program, a phone app or an AI assistant | [The REST API](/docs/developers/api) and [AI assistants](/docs/developers/mcp). They keep their addresses and names from version to version |
| Know what a page loads, what its forms take and what comes back | The pages below. These serve the program's own screens and can change with them |
| Use or change the code in `src/lib` | [Shared modules](/docs/developers/code/modules), [server modules](/docs/developers/code/server-modules), [shared components](/docs/developers/code/components) |

To build something on CineCheck from outside, use the REST API. The forms below are for people who work on CineCheck itself.

## Pages, forms and endpoints

| Page | What is in it |
| --- | --- |
| [Bookings, check-out and check-in](/docs/developers/code/bookings) | Today, bookings, scanning, who has what, the day on paper |
| [Gear](/docs/developers/code/catalog) | Models, items, kits, kit models, pictures |
| [People who borrow](/docs/developers/code/people) | The people on file, their student IDs, joining two records |
| [Labels](/docs/developers/code/labels) | Printing and designing labels |
| [Spreadsheets](/docs/developers/code/spreadsheets) | Import, export and undo |
| [Settings](/docs/developers/code/settings) | The program, staff, roles, rules, plugins, email, backups |
| [Setup, signing in and this device](/docs/developers/code/signing-in) | The first administrator, sign-in, kiosks |
| [The demo's own pages](/docs/developers/code/demo) | What a visitor to a [demo server](/docs/hosting/demo) sees around their copy |
| [Public pages](/docs/developers/code/public) | What anyone can open, and `/healthz` |
| [Plugin pages and files](/docs/developers/code/plugin-pages) | The addresses every plugin gets |
| [The REST API](/docs/developers/api) | `/api/v1`: one endpoint file, [`src/routes/api/v1/[...path]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/api/v1/%5B...path%5D/%2Bserver.ts), that hands every request to the API plugin's own table |
| [The REST API, address by address](/docs/developers/rest/) | Each address of `/api/v1` with its fields and statuses, a real request and the real answer |

A test (`tests/unit/docs.test.ts`) reads the code and fails when one of these pages leaves out a page, a form, a field, a permission or an endpoint, or names one that is gone.

## Signing in and `locals`

Staff sign in at `/admin/signin`. The server sets the cookie `cc_session`, which lasts 7 days. On every request, [`src/hooks.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/hooks.server.ts) turns that cookie into `event.locals`:

| Name | Type | What it is |
| --- | --- | --- |
| `locals.staff` | `{ id, name, email, role, roleName, all, perms }` or `null` | Who is signed in. `role` is `'admin'` or `'staff'`. `all` is true for an administrator, and `perms` lists what anyone else may do |
| `locals.kiosk` | `string` or `null` | The page this screen is locked to |
| `locals.kioskHome` | `string` or `null` | The page the lock was made on, when a kiosk has more than one |
| `locals.demo` | `{ kind, mails }`, `null` or not set | On a [demo server](/docs/hosting/demo), the copy this visitor has |

Ask what someone may do with `can(locals.staff, 'bookings')` from `$lib/permissions`, never by role name. An action checks again with `requirePerm(locals, 'bookings')`. The permissions are listed in [Roles](/docs/settings/roles).

Everything under `/admin` needs a sign-in. The hook asks `routePermission()` for the permission each address and action needs, and refuses before the page runs. The other addresses are public, or carry their own proof: a link's secret, a service's signature, an API key.

## Sending a form

Every form works as a plain HTML form, without JavaScript. A form goes to its page's address with the action's name after `?/`, like `/admin/models?/create`. An action called `default` has no name in the address.

A script can send the same form and get JSON back. It needs these headers:

| Header | Value |
| --- | --- |
| `cookie` | The `cc_session` of someone signed in |
| `origin` | This server's own address. A form from anywhere else is refused with 403 |
| `accept` | `application/json` |
| `x-sveltekit-action` | `true` |

**The answer's `type` says what happened.** When a page here says an action "refuses with 400", both `status` and the HTTP status are 400. A `redirect` is the exception: its HTTP status is 200, and the 303 is in `status`. This is SvelteKit's own shape (version 3; before 0.47.0 a refusal came with HTTP status 200):

| `type` | Means | Also has |
| --- | --- | --- |
| `success` | It was done, or a scan was answered | `status`, `data` |
| `failure` | Refused with `fail()`: something to put right | `status`, `data` |
| `redirect` | It was done, and the person goes on to `location` | `status`, `location` |
| `error` | Refused with `error()`: not found, or not allowed | `error.message` |

`data` is a packed string. Open it with `deserialize` from `$app/forms`:

```ts
import { deserialize } from '$app/forms';

const body = new FormData();
body.set('name', 'Slate');
const response = await fetch('/admin/models?/create', {
	method: 'POST',
	body,
	headers: { accept: 'application/json', 'x-sveltekit-action': 'true' }
});
const result = deserialize(await response.text());
if (result.type === 'failure') console.log(result.data?.errors);
```

In the tables, "required" means the action refuses without it. Text is trimmed, and cut at the length given. A box that is ticked sends `yes`. A date and time is `YYYY-MM-DDTHH:MM` in the program's own time zone. A field "for each" is sent once for each value, with the same name.

## Loads

A page's `load` runs on the server and hands its page the names listed under it. To every page the layout, [`src/routes/+layout.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/+layout.server.ts), adds `bar`, `bell`, `demo`, `folds`, `front`, `guides`, `kiosk`, `kioskHome`, `menu`, `path`, `program`, `scanWays`, `scheme`, `search`, `shop`, `source`, `staff`, `terms`, `timeZone`, `tints` and `waiting`.

A long list comes with `more`: how many there are, how many are shown and the address that shows more. It starts at 25 rows, or at what the person chose under the list.

## Errors

| Status | When | What to do |
| --- | --- | --- |
| 303 | Nobody is signed in, or the program isn't set up yet | Sign in, or finish setup |
| 307 | An address from before version 0.26, without `/admin` | Go on to the new one. The form goes with it |
| 400 | Something typed is wrong or missing | Read `errors` or `message`, and send it again |
| 403 | The role doesn't allow it, the form came from another address, or the screen is locked as a kiosk | The message says which |
| 404 | There is no such page or record, or its plugin is off | |
| 409 | It can't be done as things stand: the gear isn't free, a rule says no, somebody changed it | The message says why |
| 413 | Too much was sent at once | Send less. The limit is `BODY_SIZE_LIMIT` |
| 429 | Too many tries or requests | Wait. A page also sends `Retry-After: 60` |
| 500 | Something failed here | The server's log says what. [Troubleshooting](/docs/hosting/troubleshooting) helps to read it |

A page shows an error through [`src/routes/+error.svelte`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/+error.svelte). An endpoint answers `{ "message": "…" }`. The REST API has its own shape, with a `code` to decide on: see [the REST API](/docs/developers/api).

## Limits

| What | Limit |
| --- | --- |
| Public pages | 300 a minute for each network where search engines may look, 60 for the others and for forms |
| Files of a public page | 30 a minute for each network; 600 for files meant for everyone |
| `/in/…` | 120 a minute for each network and plugin, 1 MB each |
| `/signin/with/…`, `/sitemap.xml` | 30 a minute for each network |
| Signing in | Each wrong try slows the next one. Too many from one browser wait 15 minutes |
| Student ID lookups | 10 misses a minute for each staff account |
| REST API | 120 requests a minute for each key, 1 MB each (4.5 MB when adding a picture) |
| Any form | `BODY_SIZE_LIMIT`, 25 MB with `npm start` |
