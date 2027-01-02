---
title: "Setup, signing in and this device"
description: "The first administrator, sign-in, second steps and kiosks."
---

The first administrator, staff sign-in, your own account, Find and the guides, screens locked as a kiosk, and the choices
kept on one device.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/setup`](#adminsetup) | Page, 1 action |
| [`/admin/signin`](#adminsignin) | Page, 3 actions |
| [`/admin/signin/second`](#adminsigninsecond) | Page, 5 actions |
| [`/admin/signin/second/codes.pdf`](#post-adminsigninsecondcodespdf) | Endpoint |
| [`/admin/signin/ask`](#post-adminsigninask) | Endpoint |
| [`/admin/signin/password/[token]`](#adminsigninpasswordtoken) | Page, 1 action |
| [`/signin/with/[plugin]`](#get-signinwithplugin) | Endpoint |
| [`/signin/with/[plugin]/back`](#get-signinwithpluginback) | Endpoint |
| [`/admin/me`](#adminme) | Page, 9 actions |
| [`/admin/find`](#adminfind) | Page |
| [`/admin/find/rows`](#get-adminfindrows) | Endpoint |
| [`/admin/learn`](#adminlearn) | Page |
| [`/admin/learn/[guide]`](#adminlearnguide) | Page |
| [`/admin/kiosk`](#adminkiosk) | Page, 2 actions |
| [`/admin/rows`](#adminrows) | Page, 1 action |
| [`/scheme`](#scheme) | Page, 1 action |

## `/admin/setup`

Code: [`src/routes/admin/setup/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/setup/%2Bpage.server.ts).

**Load.** Sends the person to sign-in once an administrator exists. This page works once, for the first one. Anyone, until the first administrator exists.

### `POST /admin/setup`

Makes the program and its first administrator, signs them in, and installs what they ticked.

| Field | Value |
| --- | --- |
| `name` | The program's or shop's name, up to 80 characters; required |
| `template` | Which kind of place it is; required, one of the templates on the page |
| `staffName` | The administrator's name; required |
| `email` | The address they sign in with; required |
| `password` | At least 10 characters; required |
| `time_zone` | A time zone's name, like `America/New_York` |
| `goals` | What they came for, one field for each tick |
| `set` | A starter set's id, or empty |
| `roles` | Ready-made roles to make, one field for each |
| `second` | Who needs a second step at sign-in: `admins`, `managers` or `everyone`; empty for nobody |
| `sample` | `yes` adds the rental sample, for a rental house |
| `sample_gear` | `yes` adds sample gear, for a school |

- Answers `{ errors, values }` when refused.
- Then goes to `/admin?welcome=1` (by the page that sets up a second step, when administrators need one), or to `/admin/signin` when an administrator exists already.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/signin`

Code: [`src/routes/admin/signin/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/signin/%2Bpage.server.ts).

**Load.** Where to go after signing in, from `?next`, and the other ways to sign in that plugins add. Anyone may open it.

It returns `next`, `passkeys`, `ssoMessage`, `ways`.

### `?/signin`

Signs in with an email and password. Wrong tries slow the next one down, and too many from one browser wait 15 minutes.

| Field | Value |
| --- | --- |
| `email` | Required |
| `password` | Required |
| `next` | Where to go after, an address on this site |

- No sign-in needed.
- Answers `{ email, message }` when refused.
- Then goes to the address in `next`, or `/admin`; first to `/admin/signin/second` when they have a second step or their role needs one.
- Refuses with 400 (something typed is wrong or missing), 429 (too many tries).

### `?/passkey`

Signs in with a passkey and no password.

| Field | Value |
| --- | --- |
| `answer` | What the device answered, as the page’s script puts it in the form; required |
| `next` | Where to go after, an address on this site |

- No sign-in needed.
- Answers `{ email, message }` when refused.
- Then goes to the address in `next`, or `/admin`.
- Refuses with 400 (something typed is wrong or missing), 429 (too many tries).

### `?/signout`

Ends this session.

It takes no fields.

- No sign-in needed.
- Then goes to `/admin/signin`.

## `/admin/signin/second`

Code: [`src/routes/admin/signin/second/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/signin/second/%2Bpage.server.ts).

**Load.** The second step of a sign-in: what this person is asked for, or how to set one up. It opens only for somebody whose password was right a moment ago (15 minutes); such a session opens nothing else. Anyone may open it.

It returns `has`, `next`, `offer`, `passkeys`, `person`, `waits`.

### `?/code`

Goes on with a code from an authenticator app, or a backup code. After ten wrong ones, codes are refused for 15 minutes.

| Field | Value |
| --- | --- |
| `code` | Six digits, or a backup code; required. Each works once |

- No sign-in needed.
- Answers `{ which, message }` when refused.
- Then goes to where they were going.
- Refuses with 400 (something typed is wrong or missing).

### `?/passkey`

Goes on with a passkey.

| Field | Value |
| --- | --- |
| `answer` | What the device answered, as the page’s script puts it in the form; required |

- No sign-in needed.
- Answers `{ which, message }` when refused.
- Then goes to where they were going.
- Refuses with 400 (something typed is wrong or missing).

### `?/app`

Sets up an authenticator app, for somebody whose role needs a second step and who has none.

| Field | Value |
| --- | --- |
| `held` | The key that was offered, sealed, as the page gave it; required |
| `code` | The code the app shows for it; required |

- No sign-in needed.
- Answers `{ which: 'kept', codes }` with ten backup codes, shown once; `{ which, message, offer }` when refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/addPasskey`

Sets up a passkey, for somebody whose role needs a second step and who has none.

| Field | Value |
| --- | --- |
| `answer` | What the device answered, as the page’s script puts it in the form; required |

- No sign-in needed.
- Answers `{ which: 'kept', codes }` with ten backup codes, shown once; `{ which, message }` when refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/goOn`

Goes on once the backup codes are kept. It takes no fields.

- No sign-in needed.
- Then goes to where they were going.

## `POST /admin/signin/second/codes.pdf`

Code: [`src/routes/admin/signin/second/codes.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/signin/second/codes.pdf/%2Bserver.ts).

Somebody's backup codes as a PDF, to keep. The codes come with the form from the page that just showed them: the server keeps only what it checks them against, so it can't print them later.

- For somebody signed in, or whose password was right a moment ago and who is still setting up their second step.

| Field | Value |
| --- | --- |
| `code` | One code, like `ABCD-EFGH-JKLM`; once for each, 20 at most |

| Status | When |
| --- | --- |
| 200 | The PDF |
| 400 | Those aren't backup codes |
| 401 | Nobody is signed in or signing in |
| 403 | The form came from another site |
| 500 | The PDF couldn't be made |

The request:

```http
POST /admin/signin/second/codes.pdf
origin: https://gear.example.org
content-type: application/x-www-form-urlencoded

code=ABCD-EFGH-JKLM&code=NPQR-STUV-WXYZ
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
```

## `POST /admin/signin/ask`

Code: [`src/routes/admin/signin/ask/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/signin/ask/%2Bserver.ts).

A question for a passkey to sign, which counts for five minutes and once. The body is `{"for": "in"}` for signing in or `{"for": "add"}` for a new passkey. Anyone may ask for the first.

- Answers `{ question, host, program, known }`, with `person` for a new passkey. `known` has the ids of the asker's own passkeys, and only once their password was right.
- Refuses with 403 (a new passkey, and nobody is signed in), 409 (passkeys don't work at this address), 429 (too many tries).

## `/admin/signin/password/[token]`

Code: [`src/routes/admin/signin/password/[token]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/signin/password/%5Btoken%5D/%2Bpage.server.ts).

**Load.** Whose link this is. A link that no longer works says so, and what to do. Anyone may open it.

It returns `other`, `person`.

### `?/choose`

Sets the password, uses the link up, and signs the person in here. Everywhere else they were signed in is signed out.

| Field | Value |
| --- | --- |
| `password` | At least 10 characters; required |
| `again` | The same again; required |

- No sign-in needed.
- Answers `{ errors, message }` when refused.
- Then goes to `/admin`; first to `/admin/signin/second` when they have a second step or their role needs one.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand), 429 (too many tries).

## `GET /signin/with/[plugin]`

Code: [`src/routes/signin/with/[plugin]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/signin/with/%5Bplugin%5D/%2Bserver.ts).

Starts a sign-in with another service (Google or Microsoft). It sets a cookie for ten minutes and sends the person there.

- Anyone may open it. Connecting a mailbox needs `settings`.

| Part | Where | Value |
| --- | --- | --- |
| `plugin` | path | The plugin’s id |
| `next` | query | Where to go after, an address on this site |
| `purpose` | query | `mailbox` connects the mailbox email is sent from |

| Status | When |
| --- | --- |
| 303 | Sent to the other service. Or to `/admin/signin?sso=off` when the plugin isn’t set up, or straight to `next` when already signed in |
| 403 | Connecting a mailbox without `settings` |
| 429 | More than 30 a minute from one network |

The request:

```http
GET /signin/with/google?next=/admin/items
```

The answer:

```http
HTTP/1.1 303 See Other
location: https://accounts.google.com/o/oauth2/v2/auth?client_id=…&state=…
```

## `GET /signin/with/[plugin]/back`

Code: [`src/routes/signin/with/[plugin]/back/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/signin/with/%5Bplugin%5D/back/%2Bserver.ts).

Where the other service sends the person back. It signs them in when their address belongs to a staff account. It never makes an account.

- Anyone may open it. It counts only with the cookie the step before set.

| Part | Where | Value |
| --- | --- | --- |
| `plugin` | path | The plugin’s id |
| `state` | query | What the step before sent, checked against the cookie |
| `code` | query | What the service gives to finish |
| `error` | query | Why the service refused |

| Status | When |
| --- | --- |
| 303 | Signed in and sent on, or back to `/admin/signin?sso=<why>` |
| 429 | More than 30 a minute from one network |

The request:

```http
GET /signin/with/google/back?state=…&code=…
```

The answer:

```http
HTTP/1.1 303 See Other
location: /admin/items
set-cookie: cc_session=…; Path=/; HttpOnly; SameSite=Lax
```

## `/admin/me`

Code: [`src/routes/admin/me/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/me/%2Bpage.server.ts).

**Load.** Your account: your name, email and role, and the browsers and apps you are signed in on. Anyone signed in may open it.

It returns `apps`, `browsers`, `has`, `just`, `me`, `needs`, `offer`, `passkeys`, `second`.

### `?/name`

Changes the name others see beside what you do.

| Field | Value |
| --- | --- |
| `name` | Your name, up to 80 characters; required |

- Refuses with 400 without a name.
- Answers `{ which, ok, message }`.

### `?/password`

Changes your own password and signs your other devices out.

| Field | Value |
| --- | --- |
| `current_password` | The one you have now; required |
| `new_password` | The new one, by the same rules as when an account is made; required |

- Refuses with 400 when the current one is wrong or the new one is too weak: `errors` has the message for each box.
- Answers `{ which, ok, message, errors }`.

### `?/addApp`

Adds an authenticator app as your second step, or puts a new one in the old one's place.

| Field | Value |
| --- | --- |
| `held` | The key that was offered, sealed, as the page gave it; required |
| `code` | The code the app shows for it; required |
| `current_password` | Your password; required when you signed in more than 15 minutes ago |

- Answers `{ which, ok, message, codes }`; `codes` has ten backup codes when you had none. `offer` comes back when refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/addPasskey`

Adds a passkey, ten at most.

| Field | Value |
| --- | --- |
| `answer` | What the device answered, as the page’s script puts it in the form; required |
| `name` | What to call it, up to 60 characters |
| `current_password` | Your password; required when you signed in more than 15 minutes ago |

- Answers `{ which, ok, message, codes }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/dropStep`

Takes your app or a passkey away. The last one stays while your role needs one.

| Field | Value |
| --- | --- |
| `which` | `app`, or a passkey’s id |
| `current_password` | Your password; required when you signed in more than 15 minutes ago |

- Answers `{ which, ok, message }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/backups`

Ten new backup codes. The old ones stop working.

| Field | Value |
| --- | --- |
| `current_password` | Your password; required when you signed in more than 15 minutes ago |

- Answers `{ which, ok, message, codes }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/signOutOthers`

Signs you out everywhere but here. It takes no fields.

- Answers `{ which, ok, message }`.

### `?/endBrowser`

Signs you out of one browser.

| Field | Value |
| --- | --- |
| `ref` | Which one, from `browsers` |

- Refuses with 404 when you aren't signed in there any more.
- Answers `{ which, ok, message }`.

### `?/endApp`

Signs one of your apps out.

| Field | Value |
| --- | --- |
| `ref` | Which app, from `apps` |

- Refuses with 404 when that app isn't signed in as you.
- Answers `{ which, ok, message }`.

## `/admin/find`

Code: [`src/routes/admin/find/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/find/%2Bpage.server.ts).

**Load.** Find: records, pages, settings and guides that match `q`, up to 100 characters. Only what the person may open. Anyone signed in may open it.

It returns `exact`, `groups`, `q`.

## `GET /admin/find/rows`

Code: [`src/routes/admin/find/rows/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/find/rows/%2Bserver.ts).

What the Find box shows while somebody types: the same answer as the page, as JSON.

- In the address: `q`.

## `/admin/learn`

Code: [`src/routes/admin/learn/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/learn/%2Bpage.server.ts).

**Load.** Education: every guide of [docs/guides](/docs), and with `q` the places in them that match. Anyone signed in may open it.

It returns `found`, `guides`, `q`.

## `/admin/learn/[guide]`

Code: [`src/routes/admin/learn/[guide]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/learn/%5Bguide%5D/%2Bpage.server.ts).

**Load.** One guide, and the one after it. 404 when there is no such guide. Anyone signed in may open it.

It returns `guide`, `next`.

## `/admin/kiosk`

Code: [`src/routes/admin/kiosk/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/kiosk/%2Bpage.server.ts).

**Load.** Which page this screen is locked to, if any. Anyone signed in may open it.

It returns `locked`, `passkey`, `second`.

### `?/lock`

Locks this screen to one page, for a kiosk.

| Field | Value |
| --- | --- |
| `page` | The page's address; required, one that can be a kiosk |

- Anyone signed in may do it.
- Answers `{ message }` when refused.
- Then goes to the locked page.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/unlock`

Unlocks the screen with the signed-in person's password, and their second step when they have one. Wrong tries slow the next one down, up to 10 seconds.

| Field | Value |
| --- | --- |
| `password` | Required, unless a passkey answers |
| `code` | A code from their app or a backup code; required when they have a second step |
| `answer` | What their passkey answered, in place of both |

- Anyone signed in may do it.
- Answers `{ message }` when refused.
- Then goes to the page that was locked.
- Refuses with 400 (something typed is wrong or missing), 429 (too many tries).

## `/admin/rows`

Code: [`src/routes/admin/rows/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/rows/%2Bpage.server.ts).

**Load.** Sends the person to Home. There is nothing to see here. Anyone signed in may open it.

### `POST /admin/rows`

Sets how many rows long lists show on this device, in a cookie.

| Field | Value |
| --- | --- |
| `rows` | `10`, `25`, `50` or `100` |
| `back` | The list to go back to, an address on this site |

- Anyone signed in may do it.
- Then goes to the address in `back`.

## `/scheme`

Code: [`src/routes/scheme/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/scheme/%2Bpage.server.ts).

**Load.** Sends the person to the home page. There is nothing to see here. Anyone may open it.

### `POST /scheme`

Sets light, dark or the device's own colors on this device, or how wide the left bar is, each in a cookie.

| Field | Value |
| --- | --- |
| `scheme` | `light` or `dark`; anything else follows the device |
| `bar` | `names` shows the names in the left bar; anything else is icons only. When it is sent, `scheme` isn’t read |
| `next` | The page to go back to, an address on this site |

- Then goes to the address in `next`.

## An example

The request:

```http
POST /admin/signin?/signin
origin: https://gear.example.org
accept: application/json
x-sveltekit-action: true
content-type: application/x-www-form-urlencoded

email=owner%40example.org&password=not-the-password
```

The answer:

```json
{
  "type": "failure",
  "status": 400,
  "data": "[{\"email\":1,\"message\":2},\"owner@example.org\",\"That email and password don’t match an account.\"]"
}
```
