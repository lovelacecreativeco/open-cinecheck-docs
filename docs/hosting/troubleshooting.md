---
title: Troubleshooting
description: "Find the message you see, and what to do about it."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/TROUBLESHOOTING.md
---

Find the message you see, and what to do about it. Messages in curly quotes are CineCheck's own words. Messages in `code` come from Node, npm or the database.

Not here? Settings → System status says what works and what stopped. The server's log says why: `docker compose logs cinecheck`, or the window `npm start` runs in.

- [It won't install or start](#it-wont-install-or-start)
- [Signing in](#signing-in)
- [Forms and pages](#forms-and-pages)
- [Scanning](#scanning)
- [Email](#email)
- [Backups, keys and updates](#backups-keys-and-updates)
- [Plugins](#plugins)
- [Working on the code](#working-on-the-code)
- [The REST API](#the-rest-api)
- [What the log says](#what-the-log-says)

## It won't install or start

### `gyp ERR! find VS` or `npm error path …better-sqlite3`

`npm install` is trying to build SQLite's driver, and this computer has no C++ compiler. The driver comes with ready-made files for the usual computers, so skip the build:

```bash
npm install --ignore-scripts
```

If the next command then says `Could not locate the bindings file`, there is no ready-made file for your computer. Install a compiler (on Windows, Visual Studio Build Tools with "Desktop development with C++"; on a Mac, `xcode-select --install`) and run `npm install` again. Docker needs none of this.

### `Cannot find module '…/build/index.js'`

There is no build yet. Run `npm run build`, then `npm start`.

### `Unknown file extension ".ts"`

Node is older than 22.18. Check with `node --version`, and install a newer one.

### `listen EADDRINUSE: address already in use`

Another program has that port, often a CineCheck you started before. Stop it, or choose another port and say so in `ORIGIN`:

```bash
PORT=3100 ORIGIN=http://localhost:3100 npm start
```

### `connect ECONNREFUSED`, and the server stops

`DATABASE_URL` is set and no Postgres answers there. Check that Postgres runs, and the host, port and password in the address. Without `DATABASE_URL`, CineCheck uses a SQLite file.

### `file is not a database`

`DATABASE_PATH` names a file that isn't a CineCheck database, or one that was cut short while it was copied. Look at the path first. If the file is damaged, put back a copy: [Backups](/docs/hosting/backups).

### `database is locked`

Something else has been writing to the SQLite file for more than 5 seconds. Only one server may use a file. Keep it on the computer's own disk, not in a shared or synced folder. For more than one server, use [Postgres](/docs/developers/database).

### It asks to set up again, and the records are gone

The server opened another database. `DATABASE_PATH` is read from the folder the server starts in, and the default is `data/cinecheck.db`. Stop the server without setting up, find the old file and start with its path. In Docker, check that the volume is still in `compose.yaml`.

## Signing in

### “That email and password don’t match an account.”

It says the same for a wrong email and a wrong password, so nobody can find out who has an account. An administrator can send a link to choose a new password under Settings → People. If the only administrator is locked out: [Locked out?](/docs/hosting/backups#locked-out)

### “Too many wrong tries from this browser. Wait 15 minutes, or ask an administrator to change the password.”

Wait, or have the password changed. “Too many tries for this account right now. Wait a minute and try again.” means somebody, maybe not you, is trying that address again and again.

### Everybody gets “Too many sign-in tries from this network right now. Wait a minute and try again.”

Behind a proxy, every visitor can look like the proxy. Set `ADDRESS_HEADER` and `XFF_DEPTH` as in [Behind a proxy](/docs/hosting/reverse-proxy).

### Signed out after a while

A sign-in lasts 7 days. It also ends when the password is changed, or when an administrator signs the account out.

### The second step

| Message | What to do |
| --- | --- |
| “That isn’t the code the app shows for this program. Type the one it shows now.” | While you set up the app: look for this program's name in it, not another one, and type the six digits before they change |
| “That code isn’t right, or it was used already. Type the one your app shows now, or a backup code.” | Wait for the next code. Still refused? The phone's clock is off: set it to the network's time |
| “Too many wrong codes. Wait 15 minutes, or use your passkey if you have one.” | Ten wrong ones shut codes for 15 minutes. A passkey still works |
| “This server has a new key, so it can’t check your app’s codes any more. Use a backup code or a passkey, or ask an administrator to take your second step away.” | `SECRET_KEY` was changed or lost. Sign in as it says, then set up the app again on Your account |
| “This server has no key of its own right now, so it can’t keep an app for you. …” | Set `SECRET_KEY` ([Configuration](/docs/hosting/configuration)) and restart |
| “Your role needs a second step at sign-in, and this is your only one. Add another first. …” | Add the new one before you remove the old one |

**No passkey button?** The program needs an address of its own that starts with `https://`, set in `ORIGIN`. An address made of
numbers can't have passkeys. Use an authenticator app there.

**Phone and backup codes both gone?** An administrator opens the person under Settings → People and takes the second step away. For the
only administrator, whoever runs the server uses [one command](/docs/hosting/backups#locked-out).

### Signing in with Google or Microsoft

| Message | What to do |
| --- | --- |
| “That sign-in had expired or started in another browser. Try again.” | It must be finished within 10 minutes, in the browser that started it |
| “No staff account uses that email. An administrator adds people under Settings → People who run the counter.” | Signing in this way never makes an account. Add the person first, with exactly that email |
| “The sign-in didn’t finish. Try again, or sign in with your password.” | The log has a line that starts with `[sso]`. Usually the return address set at Google or Microsoft isn't the one the plugin's page shows |
| “That way to sign in is switched off.” | The plugin was uninstalled, or its keys are missing |

## Forms and pages

### “This page was opened at … but CineCheck was started for …”

Every form is refused with 403 when the browser's address isn't the one the server was told. Set `ORIGIN` to the address people type, exactly: `https` or `http`, the name, and the port if there is one. Then restart. `http://localhost:3000` and `http://127.0.0.1:3000` are two addresses.

### “Your role doesn’t allow this. Ask an administrator if you need it.”

An administrator gives the permission under Settings → Roles: [Roles](/docs/settings/roles).

### “This screen is locked as a kiosk. A staff member can unlock it at /admin/kiosk.”

Open `/admin/kiosk` on that screen and type your password.

### “That was too much to send at once”

The form was larger than `BODY_SIZE_LIMIT`, 25 MB with `npm start`. Send fewer pictures at a time. A proxy may have a limit of its own: with nginx it is `client_max_body_size`, 1 MB unless you set it, and its answer is a plain "413 Request Entity Too Large".

### “Too many requests”

A public page was opened too often from one network in a minute. If ordinary visitors see it, the server is taking all of them for one: see [Behind a proxy](/docs/hosting/reverse-proxy).

### “This page is switched off”

The page belongs to a plugin that was uninstalled. Install it again under Settings → Plugins: its records are still there.

### Times are off by some hours

Dates are read and shown in the program's own time zone, not the server's. Set it under Settings → General.

## Scanning

### “The camera didn’t start. Allow the camera for this site, or type the code.”

Allow the camera in the browser's settings for this site. A camera already in use by another program doesn't start either.

### There is no “Use camera” button

The page must be opened over `https` or on `localhost`, or the browser keeps the camera to itself. The button is also left out on a computer with no camera.

Every browser reads the square codes on the labels printed here. Barcodes with stripes are read only where the browser can do it by itself: Chrome and Edge on Android and on a Mac. For those, use a USB or Bluetooth scanner, which types into the box.

### The scanner types, but nothing happens

The scanner must press Enter after the code. Most do; the setting is often called "suffix CR". Click once into the scan box, and check that the scanner's keyboard language is the computer's.

### The same label is refused

The refusal says why, and nothing has moved. Each reason, and what to do, is in [the counter guide](/docs/counter/scan-out).

## Email

Settings → Email has a button that sends a test, and a list of what became of each email. One that can't be sent waits and is tried again
by itself for up to three days, so nothing is lost while you put this right.

| Message | What to do |
| --- | --- |
| “The SMTP server refused the user name or password.” | Many providers want an app password made for this, not the one you sign in with |
| “Nothing answered at that SMTP server and port.” | Check the port. Some hosts block outgoing mail ports: use port 587, or one of the email plugins |
| “That SMTP server name can’t be found.” | Look for a typing mistake in the server's name |
| “The SMTP server didn’t answer in time, or the security setting doesn’t match its port (587 is usually STARTTLS, 465 TLS).” | Change the port or the security setting so they fit |

Nothing arrives, and nothing failed? Look in the spam folder, then check that the "from" address belongs to a domain your provider may send for.

## Backups, keys and updates

### The nightly backup has failed

The line says why. Usually the disk is full, or the app may not write to the folder in `BACKUP_DIR` (with Docker it needs user 1000).
Put that right, then press **Make a copy now** in Settings → Backup. The copies made before are still there.

### “SECRET_KEY is too short: use at least 16 characters and restart.”

Make a long one with `openssl rand -hex 32`, put it in the server's environment and keep it: passwords saved in Settings can only be read with the same key.

### “This server was using another key before, and it isn’t here now.”

Passwords in Settings were saved with a key this server no longer has. Put back `SECRET_KEY`, or the `secret.key` file that was beside the database, and restart. If it is really lost, Settings → Backup can start with a new key. Then type the saved passwords and keys again; student IDs are cleared too.

### A minute job stopped

`/healthz?jobs` answers 503 when the jobs that run by themselves have stopped, or one has failed for an hour. Settings → System status says which and since when. With several servers on one Postgres, exactly one has them on: see `JOBS` in [Configuration](/docs/hosting/configuration).

### Something is wrong right after an update

Database changes run by themselves when the server starts, and there is no way back to an older version on the same database. Put back the copy you made before updating, together with the version you had: [Updating](/docs/hosting/updates).

## Plugins

### “Uploads are off on this server. The server’s owner turns them on with PLUGIN_UPLOADS=on.”

An uploaded plugin can do anything the program can, so only the person who runs the server can allow it. Set `PLUGIN_UPLOADS=on` and restart.

### “Its update couldn’t be applied, so it was switched off”

The plugin's own database change failed. Its records are still there, and everything else goes on. Its card under Settings → Plugins has the reason. For a plugin of your own, fix the migration and install it again.

### An uploaded plugin isn't on the list

The log says why, after `plugin file`. The file's name must be the plugin's id with `.mjs`. [Plugins](/docs/developers/plugin-contract) lists every check.

## Working on the code

### `Cannot find module './$types'`

SvelteKit writes those types itself. `npm run check` does it first. For your editor, run `npx svelte-kit sync` once.

### `Property 'name' is missing in type '{}' but required in type '$$ComponentProps'`

The component needs a prop you didn't pass. Its header says which props it takes, and so does [Shared components](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api/components.md).

### `This reference only captures the initial value of …`

A warning from Svelte 5 through `svelte-check`. `$state(prop)` copies the prop once, and later changes to it don't arrive. Use `$derived(prop)`. When a copy is what you want, as in a form somebody types in, say so with `untrack(() => prop)`.

### `Cannot find module '…'` from a script or a test, though the file is there

Node runs these files without a build, so an import between files that Node reads ends in `.ts`. The short names `$lib` and `$plugins` work in routes and components, not in a file a script loads.

### `Cannot import … into code that runs in the browser`

A component imported something from `src/lib/server`. Load it in `+page.server.ts` and hand the page the data. For a type alone, `import type` is fine.

### `route-permissions.test.ts` fails after you add a page

Everything under `/admin` is opened on purpose. Name the permission your address needs in `routePermission()` in `src/lib/permissions.ts`, or list it in `ANY_STAFF` with the reason, and check it again in the route with `requirePerm`. The test says which address is missing.

### A browser test fails alone and passes with the others

The browser tests share one database and run in the order of their names: `01-first-run.spec.ts` makes the people the later ones use. Run it together with yours. See [Tests](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/DEVELOPMENT.md#tests).

### `Executable doesn't exist at … chromium`

Get Playwright's browser once: `npx playwright install chromium`.

## The REST API

Each refusal has a `code` to decide on and a `message` to show a person.

| Status and code | Why |
| --- | --- |
| 401 `no_key` | No key, a wrong one, or one that was revoked. Send `Authorization: Bearer …` |
| 404 `api_off` | The API plugin isn't installed |
| 403, a page that says "Wrong address" | The body was sent as a form. Add `content-type: application/json` |
| 413 `too_large` | More than 1 MB, or 4.5 MB when adding a picture. Send less at once |
| 401 `signed_out` | The person's app was signed out. Connect it again with a new code |
| 429 `too_many` | More than 120 requests a minute with one key. Wait the seconds in `Retry-After` |

The whole list is in [the REST API](/docs/developers/api).

## What the log says

| A line that starts with | Is about |
| --- | --- |
| `[jobs]` | Something that runs by itself |
| `[email]` | One email that wasn't sent |
| `[sso]` | Signing in with another service |
| `[key]` | The server's own key file |
| `[payments]`, `[inbox]` | Something a plugin does after a payment or an incoming message |
| `[after commit]` | Something that follows a saved change. The change itself is saved |
| `[plugins]`, `[plugin <id>]`, `plugin <id>` | One plugin. Its page or its part of a page is left out, and the rest goes on |

The log never has passwords or keys in it. It can have names and addresses, so read it through before you post it somewhere.
