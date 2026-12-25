# Open CineCheck docs

The documentation site for [Open CineCheck](https://github.com/lovelacecreativeco/open-cinecheck), built with
Docusaurus. The pages are in `docs/`, the pictures in `static/img/shots/`.

```bash
npm install
npm start          # write, with the page updating as you save
npm run build      # the finished site, in build/ (a broken link or a missing picture stops it)
npm run check      # opens every built page on a desk and a phone, light and dark, and looks for faults
```

## Put it on Cloudflare

Set `SITE_URL` to the address the site will have (like `https://docs.example.org`), so links in the sitemap and
previews are right.

- **Workers:** `npm run deploy` builds the site and sends it up (`wrangler.jsonc`; the first time, Wrangler asks you to
  sign in).
- **Pages:** connect the repository, with the build command `npm run build` and the output folder `build`.

## Reference pages

`docs/_gen/` and the pages in `docs/reference/` that list settings, permissions, columns and plugins are written from the
app's own code. After the app changes, with its repository beside this one:

```bash
npm run plugins
npm run reference
```

It also copies the app's own developer docs (API, MCP, plugins, extending) into `docs/developers/`. Change those in the
app's repository, not here.

Write around them, not in them.

## Pictures

Every picture is taken by a script from sample programs with made-up people and gear, in light and dark, and on a phone
where that helps. Use one on a page with:

```mdx
<Shot name="core/today" alt="The Today page: two pick-ups and one return" />
```

To take them again you need three running copies of the app on fresh databases: a rental house on port 5411, a school on
5412, and one never set up on 5413.

1. Fill them. In the app's repository run `scripts/seed-rental.mjs` for 5411, and `scripts/seed-demo.mjs` and
   `scripts/seed-plugins.mjs` for 5412. Then, here, `node tools/seed.mjs`.
2. `npm run shots` takes the still pictures (`tools/list.mjs`). `npm run shots -- core/items` takes only those.
   Each run also looks for faults in the app: text cut off, controls that overlap, text too faint.
3. `node tools/flows.mjs` takes the ones that need something done first, like a refused scan. It changes the sample
   records, so run it last.

The address and folders of the computer that took them are replaced in every picture (`tidy` in `tools/lib.mjs`).

## License

AGPL-3.0-or-later, like the app.
