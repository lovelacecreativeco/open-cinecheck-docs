---
title: "The demo’s own pages"
description: "What a visitor to a demo server sees around their copy."
---

What a visitor to a [demo server](/docs/hosting/demo) sees around their copy. On any other server these pages aren't there (404).

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/demo`](#demo) | Page, 3 actions |
| [`/demo/emails`](#demoemails) | Page |
| [`/demo/join/[code]`](#demojoincode) | Page, 1 action |

## `/demo`

Code: [`src/routes/demo/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/demo/%2Bpage.server.ts).

**Load.** The two kinds to choose from; for a visitor who chose, the people they can sign in as and a picture that opens their copy on a phone. Anyone may open it.

It returns `ended`, `mine`, `minutes`, `next`, `note`, `phone`.

### `?/start`

Gives this visitor a new copy, in place of the one they had, and signs them in to it as its administrator.

| Field | Value |
| --- | --- |
| `kind` | `rental` or `school`; required |
| `next` | Where to go after, an address on this site |

- No sign-in needed.
- Answers `{ message }` when refused.
- Then goes to the address in `next`, or `/admin`.
- Refuses with 400 (something typed is wrong or missing), 404 (this server isn't a demo), 429 (too many tries), 503 (every place is taken, or the copy couldn't be made).

### `?/as`

Signs this browser in to its own copy as somebody else in it.

| Field | Value |
| --- | --- |
| `id` | The person's id; required |

- No sign-in needed. A visitor without a copy goes to `/demo`.
- Answers `{ message }` when refused.
- Then goes to `/admin`.
- Refuses with 400 (something typed is wrong or missing), 404 (this server isn't a demo).

### `?/end`

Deletes this visitor's copy now.

It takes no fields.

- No sign-in needed.
- Then goes to `/demo`.
- Refuses with 404 (this server isn't a demo).

## `/demo/emails`

Code: [`src/routes/demo/emails/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/demo/emails/%2Bpage.server.ts).

**Load.** What this visitor's copy would have emailed, newest first, 50 at most. Links to this server are links; others are only words. A visitor without a copy goes to `/demo`. Anyone may open it.

It returns `kind`, `mails`.

## `/demo/join/[code]`

Code: [`src/routes/demo/join/[code]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/demo/join/%5Bcode%5D/%2Bpage.server.ts).

**Load.** Whether this code still opens a copy: it does for ten minutes. Opening the page changes nothing. Anyone may open it.

It returns `works`.

### `POST /demo/join/[code]`

Puts this device in the copy the code is for. It isn't signed in yet: `/demo` offers that.

It takes no fields.

- No sign-in needed.
- Then goes to `/demo`.
