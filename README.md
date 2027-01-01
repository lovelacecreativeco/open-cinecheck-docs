# Open CineCheck docs

The documentation site for [Open CineCheck](https://github.com/lovelacecreativeco/open-cinecheck), built with
Docusaurus and served at [opencinecheck.com/docs](https://opencinecheck.com/docs). The pages are in `docs/`, with their
pictures in `static/img/shots/`. The main page at opencinecheck.com isn't part of it.

```bash
npm install
npm start          # write, with the page updating as you save
npm run build      # the finished site, in build/ (a broken link or a missing picture stops it)
npm run check      # opens every built page on a desk and a phone, light and dark, and looks for faults
```

## Put it online

The site is on Cloudflare Workers. `npm run deploy` builds it and sends it up (`wrangler.jsonc`; the first time, Wrangler
asks you to sign in). Run `npm run check` before.

Everything in it answers under `/docs`, and the main site has the rest of the address. `worker.js` sends
docs.opencinecheck.com to the docs.

For a copy at an address of your own, change the addresses in `wrangler.jsonc` and `worker.js`, and set `SITE_URL` (like
`https://example.org`) when you build, so links in the sitemap and previews are right.

## Reference pages

`docs/_gen/` and the pages in `docs/reference/` that list settings, permissions, columns and plugins are written from the
app's own code. After the app changes, with its repository beside this one:

```bash
npm run plugins
npm run reference
```

They look for the app in `../open-cinecheck`; name another folder after the command, like `npm run reference -- ../my-copy`.

Four more are written by the app's own scripts, run in the app's folder: the spreadsheet columns, `docs/developers/rest/`, and
`modules`, `server-modules` and `components` in `docs/developers/code/`. [Working on the code](docs/developers/working-on-the-code.md)
has the commands. The plugin contract is the one page kept with the app, which shows it too: change it there.

The app's tests read every page here: an address, a field, a setting or a command that is gone from the code is named. Run
`npm test` in the app's folder after changing a developer page.

Write around them, not in them.

## Pictures

Every picture is taken by a script from sample programs with made-up people and gear, in light and dark, and on a phone
where that helps. Use one on a page with:

```mdx
<Shot name="core/staff-home" alt="Home at a rental house: who is picking up and what is late" both />
```

`both` shows the phone picture beside the desk one, `phone` only the phone one. Names starting with `paper/` are real PDFs, as
they print.

To take them again you need three running copies of the app on fresh databases: a rental house on port 5411, a school on
5412, and one never set up on 5413. Give each its own `DATABASE_PATH`, never a database somebody uses.

Start the school with `BRAVE_API_URL=http://127.0.0.1:6203/brave` and `PICTURES_TEST_ORIGIN=http://127.0.0.1:6203` too: the picture
search then finds the samples' own pictures and asks nobody outside.

Set `ZONE` (and `TZ`) to the same time zone for the three copies and for every command below. Pick one where it is morning
on a weekday now, like `ZONE=Asia/Dhaka`, so the counter is open in the pictures. The pictures don't show the zone.

1. Fill them. In the app's repository run `scripts/seed-rental.mjs` for 5411, and `scripts/seed-demo.mjs` and
   `scripts/seed-plugins.mjs` for 5412. Then, still there, `ONLY=nothing node scripts/gallery-shots.mjs http://localhost:5411
   http://localhost:5412 "" <any folder>`: it installs every plugin and adds suppliers, incidents and audits, and with
   `ONLY=nothing` takes no pictures. Then, here, `node tools/seed.mjs`: it installs
   the plugins each one shows and gives them something to show.
2. `node tools/past.mjs <database file>`, once for the rental house and once for the school: eight weeks of finished bookings,
   so reports have something to show.
3. `node tools/mail.mjs`, and leave it running: a pretend mail server (ports 6205 and 6206). No email leaves the computer.
   `node tools/letters.mjs <the app's folder> <the rental house's database file>` too: the letters Mailboxes reads.
4. `MAIL_PORT=6205 node tools/seed2.mjs`: colleagues with roles, bills, shifts, time off, tasks, deals, goals.
5. `npm run shots` takes the still pictures (`tools/list.mjs`). `npm run shots -- core/items` takes only those.
   Each run also looks for faults in the app: text cut off, controls that overlap, text too faint.
6. `node tools/flows.mjs` takes the ones that need something done first, like a refused scan. It changes the sample
   records, so run it last, and keep a copy of the databases from before. With words after it, it takes only those.
7. `npm run reference` writes the list of pictures the pages may use.

Then look at them. A picture can be sharp and still show an empty list.

The address and folders of the computer that took them are replaced in every picture (`tidy` in `tools/lib.mjs`).

## License

AGPL-3.0-only, like the app.
