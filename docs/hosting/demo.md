---
title: A demo server
description: "Let anybody try the app: each visitor gets a sample program of their own."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/demo.md
---

One server where strangers can try the program before they install it. Each visitor says whether they run a **rental
house** or a **school**, and gets a copy of their own, filled with made-up people, gear and bookings that start today (New York
time).

:::warning
Use a server of its own. A demo server is for strangers: don't keep real records on it.
:::

## Turn it on

```bash
DEMO=on
```

That is all it needs, in `.env` or wherever your host keeps the environment. Unset, or `off`, nothing about the program
changes and its demo pages aren't there.

| Variable | Usual | What it does |
| --- | --- | --- |
| `DEMO_MINUTES` | 60 | How long a copy stays after the visitor last used it |
| `DEMO_VISITORS` | 40 | How many visitors can have a copy at once. When all places are taken, the page says so and when one is free |

With four places or more, one network can hold half of them at most, so one classroom or one script can't take them all.

## What a visitor gets

- **A copy nobody else can reach.** They may change prices, settings, roles, passwords and plugins: only their copy changes.
- **Six or seven people to be.** From `/demo` they sign in as the administrator, the manager, somebody at the counter, accounting and so
  on, to see what each sees. A page that asks for a password again gets the one `/demo` shows.
- **The emails it would have sent**, to read on `/demo/emails`, with links and codes that work.
- **Their phone too**: a picture on `/demo` opens the same copy on it for ten minutes.
- **A way to start over**, or to switch from rental house to school, in the strip at the top of each page.

A copy is deleted an hour after its last use, after twelve hours whatever happens, when the visitor says so, and when the
server restarts.

## What it never does

- **Nothing leaves the server.** No email, payment, webhook, picture search or sign-in with another service: the server
  refuses to open any connection to the outside, whatever a visitor sets up.
- **It never opens your records.** It makes its own files in the system's temporary folder and ignores `DATABASE_PATH`. With
  `DATABASE_URL` set it doesn't start.
- **No uploaded plugins**, whatever `PLUGIN_UPLOADS` says: such code would run outside a visitor's copy.
- **No nightly backup.** Search engines are told to stay away.
- **The API answers only in a visitor's own browser.** A key made in a copy isn't enough from elsewhere, because the key
  doesn't say whose copy it is for: send the `cc_demo` cookie too.
- **Your mail account stays yours.** `SMTP_*` and `EMAIL_FROM` are ignored, so no visitor sees them on Settings → Email.

**One visitor can't hold up the others.** Long work gives way to everybody else as it goes, and each visitor has one long
thing under way at a time: a PDF, an import, an export or a backup. What a demo takes:

| | At most |
| --- | --- |
| One copy | 48 MB and 800 pieces of gear. After that it says it is full, and the visitor starts over |
| A spreadsheet or gear list | 500 rows, 500 pieces and 1 MB, twenty a minute from one network |
| Any other text sent at once | 1 MB and 600 lines |
| A photo or file | 8 MB |

## Put one online

Any host that runs a container or Node 22 will do: there is no database to set up and no disk to keep.

1. Make a service from this repository. The `Dockerfile` is all it needs.
2. Set `DEMO=on` and `ORIGIN` to its address, exactly, like `https://try.example.org`.
3. Behind the host's proxy, which is nearly always, also set `ADDRESS_HEADER=x-forwarded-for` and `XFF_DEPTH=1`. Without them
   all visitors look like one network, and half of the places stay empty. If the pages then say that a request came without a
   proxy, there is none, or fewer than `XFF_DEPTH` says: leave both out, or lower it.
4. Let the host ask `/healthz` whether it is up. It answers a few seconds after the start, while the samples
   are being made. `/healthz?jobs` also says whether the demo's minute timer runs.
5. Open the address in two different browsers, change a name in one, and see that the other doesn't have it.

**What it needs.** With 40 visitors at once, each opening ten pages, the server used about 320 MB of memory; at rest about
200 MB, and with one visitor doing their worst to slow it down about 430 MB. A host with less than 512 MB wants a smaller `DEMO_VISITORS`. A copy takes 2 to 3 MB of disk, at most 48.

**A free host that sleeps** works too. [Render](https://render.com/docs/free), for example, stops a free service after 15
minutes without visitors, takes about a minute to wake for the next one, and loses its files when it does: here that only
means a visitor starts again. Look up its memory limit before you choose; this page can't promise it.

## See also

- [Every setting](/docs/hosting/configuration)
- [A test site](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/test-site.md): one copy with sample records for your own team, that stays.
- [The demo's own pages](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/api/demo.md), for people who change the code.
