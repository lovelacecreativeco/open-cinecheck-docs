---
title: "Public pages"
description: "What anyone can open, and the address that says the server is well."
---

What anyone can open without signing in. Every one of these has a limit for each network, so one visitor can’t slow the counter down.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/`](#) | Page |
| [`/[...short=short]`](#shortshort) | Page, 1 action |
| [`/g/[code]`](#gcode) | Page |
| [`/logo`](#get-logo) | Endpoint |
| [`/theme.css`](#get-themecss) | Endpoint |
| [`/manifest.webmanifest`](#get-manifestwebmanifest) | Endpoint |
| [`/app-icon`](#get-app-icon) | Endpoint |
| [`/robots.txt`](#get-robotstxt) | Endpoint |
| [`/sitemap.xml`](#get-sitemapxml) | Endpoint |
| [`/healthz`](#get-healthz) | Endpoint |

## `/`

Code: [`src/routes/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/%2Bpage.server.ts).

**Load.** The home page, for anyone. Sent to setup before there is an administrator, and to sign-in while the home page is off. `?draft` shows an administrator their unsaved draft. Anyone may open it.

It returns `brand`, `canonical`, `draft`, `home`, `image`, `links`, `mail`, `on`, `site`.

## `/[...short=short]`

Code: [`src/routes/[...short=short]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/%5B...short%3Dshort%5D/%2Bpage.server.ts).

**Load.** The short public addresses (`/gear`, `/packages`, `/cart`, `/about`, `/locations`, `/account`): the page of the installed plugin that names it, or the program's own list of gear at `/gear`. 404 when nothing has it. Anyone may open it.

### `?/act`

As `act` on `/pub/[plugin]/[key]/[...rest]`.

| Field | Value |
| --- | --- |
| `_action` | The action's name; required |
| `_form` | Which form on the page this is, given back in the answer |
| `<field>` | The fields the plugin's form has |

- Answers as there.
- Then goes to where the plugin says.

## `/g/[code]`

Code: [`src/routes/g/[code]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/g/%5Bcode%5D/%2Bpage.server.ts).

**Load.** The address written on a tag. Staff go to the gear's page. Anyone else sees whose it is and how to reach them, the same words whether or not the code is on anything. Anyone may open it.

It returns `brand`, `site`, `tag`.

## `GET /logo`

Code: [`src/routes/logo/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/logo/%2Bserver.ts).

The program’s logo.

- Anyone may open it.

| Status | When |
| --- | --- |
| 200 | The picture |
| 404 | There is no logo |

The request:

```http
GET /logo
```

The answer:

```json
{ "message": "No logo" }
```

## `GET /theme.css`

Code: [`src/routes/theme.css/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/theme.css/%2Bserver.ts).

The program’s own colors as CSS variables, for light and dark.

- Anyone may open it.

| Status | When |
| --- | --- |
| 200 | The stylesheet |

The request:

```http
GET /theme.css
```

The answer:

```css
:root:root {
  --accent: #1e5bc6;
  --on-accent: #ffffff;
  --accent-ink: light-dark(#1e5bc6, #779bdd);
}
```

This is the start of it, with line breaks added.

## `GET /manifest.webmanifest`

Code: [`src/routes/manifest.webmanifest/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/manifest.webmanifest/%2Bserver.ts).

The program’s name, icon and first page, for a phone’s home screen. Staff pages point at it; the customers' pages don't.

- Anyone may open it.

| Status | When |
| --- | --- |
| 200 | The manifest |

The request:

```http
GET /manifest.webmanifest
```

The answer:

```json
{
  "id": "/admin",
  "name": "Harbor Rentals",
  "short_name": "Harbor",
  "start_url": "/admin",
  "scope": "/",
  "display": "minimal-ui",
  "background_color": "#ffffff",
  "icons": [{ "src": "/app-icon", "type": "image/png", "sizes": "512x512", "purpose": "any maskable" }]
}
```

## `GET /app-icon`

Code: [`src/routes/app-icon/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/app-icon/%2Bserver.ts).

The picture a phone puts on its home screen: the program’s logo when it is square and at least 144 pixels wide, else a plain mark.

- Anyone may open it.

| Status | When |
| --- | --- |
| 200 | The picture |

The request:

```http
GET /app-icon
```

The answer is the picture's bytes, with its own type (`image/png`, `image/jpeg` or `image/webp`).

## `GET /robots.txt`

Code: [`src/routes/robots.txt/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/robots.txt/%2Bserver.ts).

What search engines may read: the home page, the gear list and the shop’s pages while each is on, and nothing else.

- Anyone may open it.

| Status | When |
| --- | --- |
| 200 | The file |

The request:

```http
GET /robots.txt
```

The answer:

```text
User-agent: *
Allow: /$
Allow: /gear
Allow: /packages
Allow: /pictures/
Disallow: /

Sitemap: https://gear.example.org/sitemap.xml
```

## `GET /sitemap.xml`

Code: [`src/routes/sitemap.xml/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/sitemap.xml/%2Bserver.ts).

The public pages, for search engines.

- Anyone may open it.

| Status | When |
| --- | --- |
| 200 | The list |
| 429 | More than 30 a minute from one network |

The request:

```http
GET /sitemap.xml
```

The answer:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://gear.example.org/</loc></url>
  <url><loc>https://gear.example.org/gear</loc></url>
</urlset>
```

## `GET /healthz`

Code: [`src/routes/healthz/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/healthz/%2Bserver.ts).

Whether the program is up and its database answers. For a monitor or a container’s health check.

- Anyone may open it.

| Part | Where | Value |
| --- | --- | --- |
| `jobs` | query | Also asks whether the background jobs have run when they should |

| Status | When |
| --- | --- |
| 200 | `ok` |
| 500 | The database doesn’t answer |
| 503 | `jobs`: a background job has stopped |

The request:

```http
GET /healthz?jobs
```

The answer:

```text
ok
```
