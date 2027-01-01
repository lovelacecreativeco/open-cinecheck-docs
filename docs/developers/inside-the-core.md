---
title: "Parts of the core, for your own code"
description: "Where a permission is checked, how a rule asks a plugin, how stock is kept, how pictures are fetched, and a reader app of your own."
---

The guide says what these do. This page says how the code does it, for somebody who changes it or writes a plugin.

## Where a permission is checked

- On the server, twice. First the hook: `routePermission(path, method, action)` in `src/lib/permissions.ts` names
  what a core page or action needs and refuses with 403 in words. Then the route itself: every load, endpoint and
  action it names calls `requirePerm(locals, '<permission>')` (`src/lib/server/roles.ts`, the same words) or the
  route's own `can()` helper. Plugin pages need `<id>.use` (or the page's own `permission`, or `<id>.admin` for an
  `admin` page), checked in their route.
- **No route is open by default.** `tests/unit/route-permissions.test.ts` walks `src/routes` and fails unless each
  route is open without sign-in (`OPEN_ADMIN`), named by `routePermission`, guarded by its own check
  (`OWN_GUARD`), or listed in `ANY_STAFF` with a reason; and fails when a named load, endpoint or action has no check
  of its own. A new route is placed on purpose.
- Pages and the menu hide what a person can't use (`can(page.data.staff, …)`); hiding is never the guard.
- **Nobody hands out more than they hold** (`grantProblem`, `targetProblem`, `roleEditProblem`
  in `permissions.ts`, checked in `assignRole`, `saveRole`, `removeRole` and the Settings actions `staff`, `password`,
  `removeStaff`): a role given to anyone must be within the giver's own permissions; only an administrator makes an
  administrator, or changes an administrator's password, role or account; a person whose role can do more than
  yours is an administrator's to change; a role is saved only with what the saver holds, and one holding more is an
  administrator's to change or remove; nobody changes their own role. The pages offer only what passes these rules.
- **The last administrator** can't be given another role, by themselves or anyone (`roleChangeProblem`), so the
  program always has someone holding every permission. Administrators are always the built-in role.
- Making, changing and removing roles is audited (`role_added`, `role_saved`, `role_removed` with the count of
  permissions) as is choosing a person's role (`staff_role_changed` with the role and role ids). Never a name.


## A plugin’s own permissions

Declare permissions in the manifest (`permissions: [{ key: '<id>.approve', label, hint?, admin? }]`, keys must start
with the plugin's id), read them with `ctx.can('<id>.approve')` in a page, and put `permission` on a page or menu
entry to require one. `ctx.staffRole` is still `'admin'` for someone holding `<id>.admin`, else `'staff'`.


## A person’s role, in an app

Someone signed in from a phone or another app ([The REST API](/docs/developers/api), "A person signs in from an app") may do there what their role
allows here, asked again on every request. **Sign in from a phone or app** (`api.connect`) is the permission to make the
code for one.


## Rules, for plugin authors

Rules are rows in the `rules` table (`rule`, `scope` of `all`/`group`/`category`/`model`, `scope_id`, `value`),
groups in `borrower_groups`, and who may borrow what in `lent_only` (`scope` of `category`/`model`, `scope_id`,
`group_id`). The meaning and the choosing are pure, in `src/lib/rules.ts`; the reads and writes in
`src/lib/server/rules.ts`. A plugin's own policy stays in its settings for now and is asked through `beforeBooking`;
its refusals are listed and can be allowed once like core's. Changes to rules and groups are in the activity log with
the names and the value before and after.


## Counted stock, for plugins

See [Writing a plugin](/docs/developers/plugin-contract): a model target may carry `optionId`, `core.available` takes it, and counted handovers reach
`afterCheckout`/`afterCheckin` with `itemId` 0, `qty`, `modelId` and `optionId` (check-in also has `missing` and
`damaged`). `core.modelValues(modelIds)` gives each model's Value (a core field) per counted piece.


## Options, and how what is free is worked out

A model can have **options**: one choice, such as Mount (PL, EF), Size or Color (`model_options`, at most 20,
`models.option_label` names what they are of). Each labeled item belongs to one option (`items.option_id`); a
counted model keeps on hand and in repair per option, with a label per option.

A booking line names an option, or **any** (`booking_lines.option_id` NULL). Any takes whichever option is free.

**No double-booking, exactly.** Counting per instant isn't enough once any lines and option lines share stock: with
one PL and one EF lens, a PL booking and an any booking at the same time are fine, and a third booking for EF is
not, because the any booking can only be the EF. CineCheck decides it exactly (`src/lib/stock.ts`): the bookings
that touch each other in time are grouped, and a search splits each any line between options until every instant
fits or it is proved none does. A property test checks it against brute force on 1,000 random sets, and that a
sequence of bookings is accepted exactly when an allocation exists. Lots lent for the same days count as one, and two
quick tries settle nearly every real calendar before the search starts. The search has a budget that counts every
step, so a question is always answered, in well under a second; a case too big to decide in it is treated as not
fitting (refused, never overbooked).

**At the scan.** An item of another option than the line asks for is refused in words: "Prime lens (A7Q3K9) is
Mount: EF, but this booking asks for Mount: PL. Scan one of those instead." An any line takes either, as long as
the booking's other lines can still be filled.


## How a picture is fetched

A search result is an address a stranger wrote, so the server is careful with it (`src/lib/server/public-fetch.ts`):

- Only `https`, on its usual port, and only public addresses. Nothing at a private address (this machine, your network, a cloud's
  own plumbing) is asked, checked when the connection is made and again at each redirect (three at most). A machine of yours with
  a public address counts as public.
- For a link in a spreadsheet or from a program: only a site on the list in Settings, asked again at each redirect. Allowing a site never opens your own
  network. What follows a `?` in a link is often a key, so it isn’t shown beside the picture.
- For a picture found by searching: only an address that a search here found within the last hour. The page gets a sealed ticket for each result, not the address, so
  nobody can make the server fetch something else.
- 15 seconds and 3 MB at most, counted while it is read, in no more than 50,000 pieces. What comes back is kept only when its bytes are a picture.
- The browser asks this server for the small pictures, so those sites never see who is looking.


## Pictures, from a program

`GET`, `POST`, `PATCH` and `DELETE /api/v1/models/{id}/pictures`, and the same for `/kit-models/{id}`: list them, add one, choose the
main one, take one off ([The REST API](/docs/developers/api)). Searching the web is only on the page.
`POST /api/v1/picture-links` asks for one by its link, and `/api/v1/picture-sites` has the allowed sites; changing them needs a key that may.

A plugin can look somewhere else: answer the `pictureSearch` hook ([The plugin contract](/docs/developers/plugin-contract)). Another place inside this plugin is one entry in
`src/plugins/picture-search/sources.ts`.


## Tags and readers

| To change | Look in |
|---|---|
| How a tag's number is matched | `src/lib/tag-number.ts` |
| The kinds of reader: add one to the list | `src/plugins/tags/readers.ts` |
| A reader that hands numbers over in a new way | a new `by` there, drawn in `src/plugins/tags/Capture.svelte` |
| How a read is sorted, and what confirming does | `src/plugins/tags/reads.ts` |
| What a tag's address shows | `src/routes/g/[code]` |
| Another button beside “Use camera” | `scanWay` in your plugin ([The plugin contract](/docs/developers/plugin-contract)) |


## A reader app of your own

With the API plugin and a key that may check gear out and in:

```
POST /api/v1/tag-reads
{ "way": "out", "booking_id": 12, "reader": "Handheld 2", "tags": ["E28011700000020F1234ABCD", "…"] }
```

The answer is the sorted list. It also waits on Home and on **Read many at once**, where a person confirms it. An app that a
person signed in to can confirm it too. A key can't, unless you turn on **A program with a key may confirm its own lists** in the
plugin's settings. A `look` has nothing to confirm, so it doesn't wait. A list waits only while something on it can be
checked out or in: not once its gear went out or came back another way, not when the same list came twice, and never longer than a day. The answer names who has a piece only when the key may read borrowers.

To confirm it from the app, `POST /tag-reads/{id}/check-out` (or `/check-in`, or `/record` for an audit). With `codes` it does only those
rows; without, every row that is ready. In the answer, `refused` can't go and says why; `nearby` is yours but not needed. Lists are kept 30 days.


## The set-up guide

The questions are data in `src/lib/setup-guide.ts`; a unit test checks every answer's changes can be made. Changes are
checked and made in `src/lib/server/setup-changes.ts` and kept in `setup_proposals`
(`src/lib/server/setup-proposals.ts`). Plugins reach it through `ctx.core.setupNow`, `setupQuestions`, `proposeSetup` and
`setupProposal`; none of them can apply anything.
