---
title: "A widget or a figure of your own"
description: "Add to everybody’s Home, or count something in the reports, from a plugin."
---

A plugin adds to two places people look at every day: [Home](/docs/counter/home), and [the reports](/docs/plugins/dashboards). It says what to show. The app draws it, in the same look as its own.

## A widget of your own

A plugin adds widgets with `homeWidgets`: a list, or a function that answers one.

```ts
homeWidgets: [
  {
    key: 'waiting',                    // '<plugin>.waiting' in a layout: never change it
    title: 'Forms to answer',          // may hold {bookings} and the program's other words
    about: 'Forms sent in and not answered, the oldest first.',
    group: 'planning',                 // which kind it is under in "Add a widget": 'general' or a menu group
    icon: 'film',
    sizes: ['half', 'third', 'full'],  // the first is what it is added as
    choices: [{ key: '7', label: 'Next 7 days' }, { key: '30', label: 'Next 30 days' }],
    async load(ctx) {                  // ctx.choice, ctx.rows (how many fit), ctx.can('…'), ctx.staffId, and all a hook gets
      const rows = await ctx.db.all('SELECT id, title FROM p_forms_items WHERE status = ? LIMIT ?', 'sent', ctx.rows);
      return {
        rows: rows.map((r) => ({ text: r.title, href: `/p/forms/view?id=${r.id}` })),
        empty: 'No form is waiting.',
        links: [{ label: 'View all', href: '/p/forms' }]
      };
    }
  }
]
```

A widget answers any of these, and the page draws them in this order:

| Part | What it is |
|---|---|
| `title` | In place of its usual title ("Picking up today (3)") |
| `number` | One figure: `{ value, hint, tone, href }` |
| `tiles` | Up to 8 figures side by side: `{ label, value, href, tone }` |
| `rows` | A list. A row is `{ text, href, ref, note, value, badge, marks, print }`. A `badge` that is a booking's or an item's state names it (`status: 'out'`) and gets the color it has everywhere |
| `parts` | Up to 6 lists under titles of their own, each with a `tone`, and up to 4 `links` under it |
| `chart` | `{ items: [{ label, value, say, shown }], over: 'time', unit, whole }` |
| `text` | A sentence |
| `empty` | What it says when there is nothing |
| `links` | Up to 4 links under it |
| `away` | `true`: there is nothing to say, so it isn't drawn at all |

- It is offered to whoever may use the plugin. Name another `permission` when it shows more than that.
- Mark it `slow: true` when it reads a lot: Home opens first, then asks for it.
- Links stay inside the app. Any other address is dropped.
- `src/plugins/home-kit.ts` has the short ways the bundled plugins use for a list or one figure.


## How Home works

| What | Where |
|---|---|
| The rules of a layout: what may be added, moved and resized | `src/lib/widgets.ts`. No database, so a phone app can keep the same rules |
| The program's own widgets, and each person's layout | `src/lib/server/widgets.ts` |
| The page | `src/routes/admin/+page.server.ts`, with its one form action `arrange` |
| What is kept | One row for each person in `home_layouts`: the widgets in order, each with its size, its choice and a note's words, and the shortcuts. No row means the usual Home |

- **A widget that fails costs its own place.** It says it couldn't be read, and the rest of Home works.
- **Slow ones come after the page.** Home asks for them one at a time at [`/admin/widget`](/docs/developers/code/bookings#get-adminwidget).
- **It works without JavaScript**: every step is a button in a form. Dragging is only a quicker way to do the same.
- **An app can do all of it** for the person signed in: [`/home` in the API](/docs/developers/rest/#your-own-home). An API key has no Home.
- Arranging your own Home isn't on the activity record. Choosing the one everybody starts from is.


## A figure of your own

A plugin says what it counts with `figures`, what those can be told apart by with `dimensions`, and which pages they make with
`reports`. The chart, the days, the files, the alerts and the API come by themselves.

```ts
figures: [
  {
    key: 'answered',                      // '<plugin>.answered' everywhere: never change it
    section: 'bookings',                  // which part of the reports it is under
    label: 'Forms answered',              // may hold {bookings} and the program's other words
    about: 'Forms somebody answered in these days. One sent back counts too.',
    good: 'up',                           // more of it is good news. Leave it out when it is neither
    by: ['borrower', 'form_kind'],        // what its rows say they belong to
    async load(ctx) {                     // from ctx.from, up to (not with) ctx.to
      const rows = await ctx.db.all('SELECT answered_at, borrower_id, kind FROM p_forms_items WHERE answered_at >= ? AND answered_at < ?', ctx.from.toISOString(), ctx.to.toISOString());
      return rows.map((r) => ({ at: r.answered_at, value: 1, in: { borrower: r.borrower_id, form_kind: r.kind } }));
    }
  }
],
dimensions: [
  { key: 'form_kind', label: 'Kind of form', names: async (ctx, keys) => Object.fromEntries(keys.map((k) => [k, { label: KINDS[k] ?? k }])) }
],
reports: [
  { key: 'forms', section: 'bookings', title: 'Forms', about: 'How many are answered, and which kind.', figures: ['answered'],
    parts: [{ title: 'By kind', figure: 'answered', by: 'form_kind' }] }
]
```

- **A row is one thing**, with when it was. The program adds them up by day, week or month, and by what they belong to.
- **What a row leads to comes by itself.** Say the `model`, and the report can also be told apart by category. The program knows
  `borrower`, `group`, `booking`, `item`, `model`, `category`, `location`, `status`, `staff`, `weekday` and `hour`.
- **Money is in whole cents.** Say `unit: 'money'`. Say `counts: 'income'` or `counts: 'cost'` and it is in Profit.
- **A share or an average** gives each row an `of`: 1 for a late return, 0 for one on time, each `of: 1`.
- **How things stand now** is `now: true`, and its rows have no time.
- **A figure made of others** says `sum` or `over` in place of `load`. With `needs`, it reads "None" while that other figure
  is empty: a margin with no cost written down isn't 100%.
- **Deals** (CRM) says what is open and worth, what was won and lost and why, and how long it took.
- **Not counted yet.** A report whose sums are worked out by a minute job says so with `unfinished(ctx)`: a sentence with `{bookings}`
  for the program's word, or null. It stands above the figures, in the files and in the API, so nobody takes $0.00 for an answer.
- **Another plugin's report** can be added to: a report with `of: 'pricing.sales'` puts its parts under that one.
- It is offered to whoever may use the plugin. Name a `permission` when it shows more than that.


## How the reports work

| What | Where |
|---|---|
| The arithmetic: days, stretches, shares, changes | `src/lib/figures.ts`. No database, so a phone app can use the same |
| The program's own figures and reports | `src/lib/server/core-figures.ts` |
| Putting everybody's together, by what one person may see | `src/lib/server/figures.ts` |
| The pages, dashboards, goals, alerts and files | `src/plugins/dashboards` |

- **One figure, one meaning.** Reports, dashboards, goals, alerts, Home, the API and workflows all ask for it by its name, such as
  `core.picked_up`. Its words and its counting are written once.
- **Nothing keeps a total.** Every number is counted from the records when it is asked for.
- **It works without JavaScript.** Then every widget comes with the page. With it, they come one after another.
- **An app and a program can do all of it**: [reports in the API](/docs/developers/rest/#reports-and-dashboards). A key has no dashboard and no
  alert of its own, since those belong to a person.
- A workflow reads a number with the step **One figure, over any days**, and decides by it.
