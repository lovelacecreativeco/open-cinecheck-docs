---
title: "Plugin pages and files"
description: "The addresses every plugin gets."
---

The addresses the core answers for every plugin. What a plugin puts there is up to the plugin: [Plugins](/docs/developers/plugin-contract) has the contract.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/p/[plugin]/[[sub]]`](#adminppluginsub) | Page, 1 action |
| [`/admin/p/[plugin]/later/[block]/[[sub]]`](#get-adminppluginlaterblocksub) | Endpoint |
| [`/admin/p/[plugin]/files/[name]`](#get-adminppluginfilesname) | Endpoint |
| [`/admin/missing/[...at]`](#adminmissingat) | Page |
| [`/pub/[plugin]/[key]/[...rest]`](#pubpluginkeyrest) | Page, 1 action |
| [`/pub/[plugin]/files/[key]/[...rest]`](#get-pubpluginfileskeyrest) | Endpoint |
| [`/in/[plugin]/[key]`](#get-post-inpluginkey) | Endpoint |

## `/admin/p/[plugin]/[[sub]]`

Code: [`src/routes/admin/p/[plugin]/[[sub]]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/p/%5Bplugin%5D/%5B%5Bsub%5D%5D/%2Bpage.server.ts).

**Load.** A page a plugin adds for staff, as blocks the program draws. 404 when the plugin is off or has no such page. Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.

It returns `blocks`, `group`, `kioskAway`, `kioskable`, `links`, `pageData`, `plugin`, `pluginName`, `sub`.

### `?/act`

Runs one of the page's actions. `?/<name>` does the same for any action named by a plugin that comes with the program.

| Field | Value |
| --- | --- |
| `_action` | The action's name; required |
| `_form` | Which form on the page this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.
- Answers what the plugin's action answers, with `_form`: usually `{ ok, message, errors? }`.
- Then goes to where the plugin says, within the program.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 500 (it failed).

## `GET /admin/p/[plugin]/later/[block]/[[sub]]`

Code: [`src/routes/admin/p/[plugin]/later/[block]/[[sub]]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/p/%5Bplugin%5D/later/%5Bblock%5D/%5B%5Bsub%5D%5D/%2Bserver.ts).

One chart of a plugin’s page. The page opens first and then asks for its charts here, one after another, so that several big questions never reach the database at once.

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.

| Part | Where | Value |
| --- | --- | --- |
| `plugin` | path | The plugin’s id |
| `block` | path | The chart’s id on the page |
| `sub` | path | The plugin’s page, when it isn’t the first one |
| `the page’s own query` | query | As on the page (`days=30`) |

| Status | When |
| --- | --- |
| 200 | The blocks to draw |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | The plugin is off, or has no such page or chart |
| 500 | The plugin failed |

The request:

```http
GET /admin/p/dashboards/later/top_models?days=30
```

The answer:

```json
{
  "blocks": [
    { "type": "bars", "title": "Most borrowed gear", "items": [{ "label": "Camcorder", "value": 1 }], "unit": ["time", "times"] }
  ]
}
```

## `GET /admin/p/[plugin]/files/[name]`

Code: [`src/routes/admin/p/[plugin]/files/[name]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/p/%5Bplugin%5D/files/%5Bname%5D/%2Bserver.ts).

A file a plugin makes for staff: a list as CSV, an invoice as PDF.

- Needs the plugin page’s own permission: `<plugin>.use`, `<plugin>.admin` or the one it names.

| Part | Where | Value |
| --- | --- | --- |
| `plugin` | path | The plugin’s id |
| `name` | path | The file’s name in the plugin |
| `view` | query | `1` shows it in the browser and doesn’t save it |
| `anything else` | query | Goes to the plugin (a booking’s number, say) |

| Status | When |
| --- | --- |
| 200 | The file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it, or it is for administrators |
| 404 | The plugin is off, has no such file, or has nothing to put in it |

The request:

```http
GET /admin/p/crm/files/companies.csv
```

The answer:

```csv
id,name,address,tax_id,phone,email,website,notes
1,Harbor Light Films,12 Harbor St\nLong Beach CA 90802,12-3456789,,billing@harborlight.example,,
2,Rivera Films,,,,,,
```

## `/admin/missing/[...at]`

Code: [`src/routes/admin/missing/[...at]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/missing/%5B...at%5D/%2Bpage.server.ts).

**Load.** The page for a file that isn't there, asked for by the server itself: a browser that opens a missing file gets it, with the words and a way back, and anything else gets the words. Always a 404. Anyone signed in may open it.

## `/pub/[plugin]/[key]/[...rest]`

Code: [`src/routes/pub/[plugin]/[key]/[...rest]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/pub/%5Bplugin%5D/%5Bkey%5D/%5B...rest%5D/%2Bpage.server.ts).

**Load.** A page a plugin shows to anyone, by its long address. One with a short address is sent there. 404 when the plugin is off or has no such page, 429 after too many looks from one network. Anyone may open it.

### `?/act`

Runs one of the public page's actions, with a tight limit for each network. A page may send the browser on to a payment provider.

| Field | Value |
| --- | --- |
| `_action` | The action's name; required |
| `_form` | Which form on the page this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Answers what the plugin's action answers, with `_form`: usually `{ ok, message, errors? }`.
- Then goes to where the plugin says: a page here, or an `https` address.

## `GET /pub/[plugin]/files/[key]/[...rest]`

Code: [`src/routes/pub/[plugin]/files/[key]/[...rest]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/pub/%5Bplugin%5D/files/%5Bkey%5D/%5B...rest%5D/%2Bserver.ts).

A file a plugin gives the public: an invoice by its private link, a picture in the shop.

- Anyone may open it. An address for one person holds a secret that the plugin checks.

| Part | Where | Value |
| --- | --- | --- |
| `plugin` | path | The plugin’s id |
| `key` | path | The file’s name in the plugin |
| `rest` | path | What the plugin asks for after it, like a private link’s secret |
| `view` | query | `1` shows it in the browser and doesn’t save it |

| Status | When |
| --- | --- |
| 200 | The file |
| 404 | There is no such file |
| 429 | More than 30 a minute from one network, or 600 for files the plugin says are for everyone |
| 500 | The plugin failed |

The request:

```http
GET /pub/pricing/files/nope
```

The answer:

```json
{ "message": "There is no such file." }
```

## `GET, POST /in/[plugin]/[key]`

Code: [`src/routes/in/[plugin]/[key]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/in/%5Bplugin%5D/%5Bkey%5D/%2Bserver.ts).

Where other services send word to a plugin: a payment made, a message pressed.

- Anyone may send to it. The plugin checks the sender’s own proof: a signature or a key.

| Part | Where | Value |
| --- | --- | --- |
| `plugin` | path | The plugin’s id |
| `key` | path | The plugin’s name for this address |
| `body` | body | Whatever the service sends, up to 1 MB |

| Status | When |
| --- | --- |
| 200 | The plugin took it (it may answer any status it likes) |
| 303 | Sent on, for a service that sends the person back here |
| 404 | The plugin is off or takes nothing at this address |
| 413 | More than 1 MB |
| 429 | More than 120 a minute from one network for one plugin |
| 500 | The plugin failed. The service usually sends it again |

The request:

```http
POST /in/stripe/nope
content-type: application/x-www-form-urlencoded

a=1
```

The answer:

```json
{ "message": "Not found" }
```
