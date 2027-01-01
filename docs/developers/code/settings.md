---
title: "Settings"
description: "The pages and forms behind everything under Settings."
---

Everything under Settings: the program itself, staff and roles, rules, plugins and the server.

Requests, answers and errors work the same everywhere: see the [API reference](/docs/developers/code/pages-and-forms).

## On this page

| Address | What it is |
| --- | --- |
| [`/admin/settings`](#adminsettings) | Page |
| [`/admin/settings/general`](#adminsettingsgeneral) | Page, 5 actions |
| [`/admin/settings/colors`](#adminsettingscolors) | Page, 1 action |
| [`/admin/settings/home`](#adminsettingshome) | Page, 4 actions |
| [`/admin/settings/people`](#adminsettingspeople) | Page, 7 actions |
| [`/admin/settings/people/[id]/remove`](#adminsettingspeopleidremove) | Page, 1 action |
| [`/admin/settings/roles`](#adminsettingsroles) | Page, 4 actions |
| [`/admin/settings/rules`](#adminsettingsrules) | Page, 8 actions |
| [`/admin/settings/fields`](#adminsettingsfields) | Page, 3 actions |
| [`/admin/settings/locations`](#adminsettingslocations) | Page, 4 actions |
| [`/admin/settings/email`](#adminsettingsemail) | Page, 4 actions |
| [`/admin/settings/email/automatic`](#adminsettingsemailautomatic) | Page, 1 action |
| [`/admin/settings/email/automatic/[id]`](#adminsettingsemailautomaticid) | Page, 2 actions |
| [`/admin/settings/documents`](#adminsettingsdocuments) | Page, 2 actions |
| [`/admin/settings/documents/sample.pdf`](#get-adminsettingsdocumentssamplepdf) | Endpoint |
| [`/admin/settings/plugins`](#adminsettingsplugins) | Page, 7 actions |
| [`/admin/settings/plugins/[id]`](#adminsettingspluginsid) | Page |
| [`/admin/settings/plugins/guide/[file]`](#get-adminsettingspluginsguidefile) | Endpoint |
| [`/admin/settings/guide`](#adminsettingsguide) | Page, 3 actions |
| [`/admin/settings/sample`](#adminsettingssample) | Page, 1 action |
| [`/admin/settings/activity`](#adminsettingsactivity) | Page |
| [`/admin/settings/keep`](#adminsettingskeep) | Page, 1 action |
| [`/admin/settings/pictures`](#adminsettingspictures) | Page, 4 actions |
| [`/admin/settings/status`](#adminsettingsstatus) | Page |
| [`/admin/settings/backups`](#adminsettingsbackups) | Page, 3 actions |
| [`/admin/settings/backup`](#get-adminsettingsbackup) | Endpoint |

## `/admin/settings`

Code: [`src/routes/admin/settings/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/%2Bpage.server.ts).

**Load.** Every settings page this person may open, with a line on how each stands. With `?find`, what those words find among the settings and the installed plugins' pages. Needs `settings.see`.

It returns `find`, `settingsMenu`.

## `/admin/settings/general`

Code: [`src/routes/admin/settings/general/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/general/%2Bpage.server.ts).

**Load.** The program's name, logo, words and time zone, and this device's colors. Needs `settings.see`.

It returns `isAdmin`, `scheme`, `settings`, `termKeys`, `termLabels`.

### `?/scheme`

Sets light, dark or the device's own colors on this device, in a cookie.

| Field | Value |
| --- | --- |
| `scheme` | `light` or `dark`; anything else follows the device |

- Anyone signed in may do it.
- Answers `{ which: 'scheme', saved: true }`.

### `?/plugin`

Installs or uninstalls a plugin. The Plugins page uses its own actions; this one stays for older pages.

| Field | Value |
| --- | --- |
| `id` | The plugin's id; required |
| `on` | `yes` installs it; anything else uninstalls it |

- Needs `settings`.
- Answers `{ which: 'plugin', saved, message }`, or `{ which: 'plugin', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/pluginSettings`

Saves a plugin's settings.

| Field | Value |
| --- | --- |
| `id` | The plugin's id; required |
| `<setting>` | One field for each of the plugin's settings |

- Needs `settings`.
- Answers `{ which: 'plugin', of, saved?, message }`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/program`

Saves the name, logo and time zone.

| Field | Value |
| --- | --- |
| `name` | Up to 80 characters; required |
| `logo` | A PNG, JPEG or WebP picture under 300 KB |
| `logo_alt` | What the logo shows, for people who can't see it |
| `remove_logo` | `yes` removes the logo |
| `time_zone` | A time zone's name, like `America/New_York` |
| `accent` | The main color, `#rrggbb` |

- Needs `settings`.
- Answers `{ which: 'program', saved: true }`, or `{ which: 'program', errors }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/terms`

Saves the program's own words for a borrower, a booking and the rest.

| Field | Value |
| --- | --- |
| `<word>` | One field for each word, up to 40 characters; empty takes the usual word |

- Needs `settings`.
- Answers `{ which: 'terms', saved: true }`.
- Refuses with 403 (this person may not).

## `/admin/settings/colors`

Code: [`src/routes/admin/settings/colors/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/colors/%2Bpage.server.ts).

**Load.** The program's colors. Needs `settings.see`.

It returns `isAdmin`, `palette`.

### `?/colors`

Saves the colors.

| Field | Value |
| --- | --- |
| `accent` | The main color, `#rrggbb`; required |
| `harmony` | How the matching colors are made; required, one of the choices on the page |
| `own_secondary` | `yes` uses `secondary` |
| `secondary` | The second color, `#rrggbb` |
| `own_tertiary` | `yes` uses `tertiary` |
| `tertiary` | The third color, `#rrggbb` |
| `buttons` | `brand` colors the main buttons; anything else keeps them dark |
| `tint` | `yes` tints the page |
| `reset` | `yes` forgets the second and third color |

- Needs `settings`.
- Answers `{ which: 'colors', saved: true, reset }`, or `{ which: 'colors', errors }` when refused.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/settings/home`

Code: [`src/routes/admin/settings/home/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/home/%2Bpage.server.ts).

**Load.** The home page's settings, and the unsaved draft if there is one. Needs `settings.see`.

It returns `adds`, `draft`, `home`, `isAdmin`, `live`, `menu`, `origin`, `published`, `sections`, `shop`, `usual`.

### `?/save`

Saves the home page.

| Field | Value |
| --- | --- |
| `on` | `yes` shows the home page; anything else sends visitors to sign-in |
| `headline` | Up to 80 characters; empty uses the usual one |
| `words` | Up to 300 characters |
| `notice` | Up to 200 characters, shown at the top |
| `address` | Up to 5 lines of up to 80 characters |
| `phone` | A phone number, or empty |
| `email` | An email address, or empty |
| `showGear` | `yes` shows the kinds of gear |
| `showList` | `yes` shows the list of gear at `/gear` |
| `showSteps` | `yes` shows the three steps |
| `step1` | The first step's title, up to 60 characters; fill in all three steps or none |
| `step1text` | The first step's words, up to 200 characters |
| `step2` | The second step's title |
| `step2text` | The second step's words |
| `step3` | The third step's title |
| `step3text` | The third step's words |
| `photo` | A picture of the place |
| `photoAlt` | What the photo shows, up to 250 characters |
| `removePhoto` | `yes` removes the photo |
| `keep` | `top`, `bottom` or neither: which part of the photo stays when it is cut |

- Needs `settings`.
- Answers `{ saved: true, on }`, or `{ errors, values }` when refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/draft`

Keeps the same fields as an unsaved draft and shows the page as it would be, to administrators only.

The fields are those of `?/save`.

- Needs `settings`.
- Answers `{ errors, values }` when refused.
- Then goes to `/?draft`.
- Refuses with 400 (something typed is wrong or missing).

### `?/publish`

Makes the draft the home page.

It takes no fields.

- Needs `settings`.
- Then goes to `/admin/settings/home?published`.

### `?/drop`

Throws the draft away.

It takes no fields.

- Needs `settings`.
- Then goes to `/admin/settings/home`.

## `/admin/settings/people`

Code: [`src/routes/admin/settings/people/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/people/%2Bpage.server.ts).

**Load.** The staff, their roles, and which roles this person may give. Needs `settings.see`.

It returns `canStaff`, `emailsLinks`, `grantable`, `left`, `leftMore`, `meId`, `roles`, `staffList`, `staffWord`.

### `?/staff`

Adds a staff account. Nobody can give a role that allows more than their own. With no password, they get a link to choose their own.

| Field | Value |
| --- | --- |
| `sname` | Their name; required |
| `semail` | The address they sign in with, not used by another account; required |
| `spassword` | At least 10 characters; empty for a link to choose their own |
| `srole` | `admin`, `staff`, or `r<role id>` |

- Needs `staff`.
- Answers `{ which: 'staff', saved: true, given }`, or `{ which: 'staff', errors, values }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/password`

Changes a password: your own, or that of someone you manage. Their other sessions end.

| Field | Value |
| --- | --- |
| `who` | The staff account's id; empty for your own |
| `current_password` | Your own password now; required for your own |
| `new_password` | At least 10 characters; required |

- Anyone signed in may do it.
- Answers `{ which: 'password', who, saved: true }`, or `{ which: 'password', who, errors }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there).

### `?/passwordLink`

Gives someone you manage a link to choose their own password: shown once in the answer, and emailed when that is on. It works once, for three days, and takes the place of any they had.

| Field | Value |
| --- | --- |
| `who` | The staff account's id; required |

- Needs `staff`.
- Answers `{ which: 'link', who, saved: true, given }`, or `{ which: 'link', who, message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there).

### `?/signOutOthers`

Signs you out on your other devices, or someone you manage everywhere.

| Field | Value |
| --- | --- |
| `who` | The staff account's id; empty for your own |

- Anyone signed in may do it.
- Answers `{ which: 'devices', who, saved, message }`.
- Refuses with 403 (this person may not), 404 (it isn’t there).

### `?/resetStep`

Takes somebody's second step away, for a lost phone, and signs them out everywhere. Not your own: that is on Your account.

| Field | Value |
| --- | --- |
| `who` | The staff account's id; required |
| `sure` | `yes`; required |

- Needs `staff`, and to be able to do all that they can.
- Answers `{ which: 'step', who, saved, message }`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 409 (it can’t be done as things stand).

### `?/role`

Gives someone a role. The last administrator stays one.

| Field | Value |
| --- | --- |
| `who` | The staff account's id; required |
| `role` | `admin`, `staff`, or `r<role id>`; required |

- Needs `staff`.
- Answers `{ which: 'role', who, saved?, message }`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 409 (it can’t be done as things stand).

### `?/removeStaff`

Removes a staff account and ends its sessions. What they did keeps their name. Never the last administrator. What they still hold stays in their name: [the page that removes](#adminsettingspeopleidremove) lists it and gives it on in the same step.

| Field | Value |
| --- | --- |
| `who` | The staff account's id; required |
| `sure` | `yes`; required |

- Needs `staff`.
- Answers `{ which: 'remove', saved?, message }`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 409 (it can’t be done as things stand).

## `/admin/settings/people/[id]/remove`

Code: [`src/routes/admin/settings/people/[id]/remove/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/people/[id]/remove/%2Bpage.server.ts).

**Load.** What somebody on the staff still holds, from every installed plugin, and who could get it. Also for somebody who has left. Needs `staff`.

It returns `held`, `mine`, `others`, `person`.

### `POST /admin/settings/people/[id]/remove`

Removes them when they are still on the staff, then gives on or stops what was ticked. The account goes first, so a plugin that fails keeps nobody signed in.

| Field | Value |
| --- | --- |
| `held` | Each ticked thing, one field for each: `<plugin>.<key>`, from `held` in the load |
| `to` | The staff account that gets what is given on; empty to leave it without anyone |
| `sure` | `yes`; required unless they have left already |

- Needs `staff`.
- Answers `{ saved: true, message, values, notes, failed }`: what the plugins say, and the names of those that failed.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 404 (it isn’t there), 409 (it can’t be done as things stand).

## `/admin/settings/roles`

Code: [`src/routes/admin/settings/roles/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/roles/%2Bpage.server.ts).

**Load.** The roles, who has each, and the permissions this person may give. Needs `staff`.

It returns `admins`, `canGive`, `coreCount`, `editing`, `groups`, `plain`, `ready`, `refusedEdit`, `roles`, `second`, `staffKeys`, `total`.

### `?/save`

Makes a role, or changes one. Nobody can put in a permission they don't have.

| Field | Value |
| --- | --- |
| `id` | The role's id; empty for a new one |
| `name` | Up to 60 characters; required |
| `perm` | The ticked permissions, one field for each |

- Needs `staff`.
- Answers `{ which: 'save', id, errors, values }` when refused.
- Then goes to `/admin/settings/roles?saved=<id>#role-<id>`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/ready`

Makes some of the ready-made roles. One whose name is taken is left out.

| Field | Value |
| --- | --- |
| `role` | Which ones, one field for each |

- Needs `staff`, and to be an administrator.
- Answers `{ which: 'ready', saved, message }`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/second`

Says which roles need a second step to sign in.

| Field | Value |
| --- | --- |
| `who` | `admin`, `staff` or `r<id>`, one field for each role that needs one |
| `sso` | `yes`: signing in with Google or Microsoft is enough by itself |
| `now` | `yes` signs out those who need one and have none |

- Needs `staff`, and to be an administrator.
- Answers `{ which: 'second', saved, message }`.
- Refuses with 400 (the server has no `SECRET_KEY` to keep an app's key with), 403 (this person may not).

### `?/remove`

Removes a role nobody has.

| Field | Value |
| --- | --- |
| `id` | The role's id; required |
| `sure` | `yes`; required |

- Needs `staff`.
- Answers `{ which: 'remove', saved, message }`, or `{ which: 'remove', id, message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 409 (it can’t be done as things stand).

## `/admin/settings/rules`

Code: [`src/routes/admin/settings/rules/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/rules/%2Bpage.server.ts).

**Load.** Every rule with its default and exceptions, the groups, and what a try-out in the address would answer. Needs `settings.see`.

It returns `allowed`, `alsoAsked`, `borrowers`, `canEdit`, `categories`, `groupRows`, `groups`, `kits`, `models`, `only`, `refusals`, `rules`, `tried`, `tryValues`.

### `?/setDefault`

Sets a rule for everyone, or turns it off.

| Field | Value |
| --- | --- |
| `rule` | The rule's key; required |
| `value` | The number, or empty for no limit |
| `on` | `yes` keeps the rule on; anything else turns it off and keeps its numbers |
| `sure` | `yes` saves a Time between bookings that some bookings already break |

- Needs `settings`.
- Answers `{ which: 'rule', rule, ok?, field?, message }`. When bookings are already closer than a new Time between bookings, nothing is saved: it is refused with `message` naming them, `ask` (what was typed) and `action`, to send again with `sure`.
- Refuses with 400 (something typed is wrong or missing).

### `?/addException`

Gives one group, category or model its own number.

| Field | Value |
| --- | --- |
| `rule` | The rule's key; required |
| `for` | `group:<id>`, `category:<id>` or `model:<id>`; required |
| `value` | The number; required unless `nolimit` is ticked |
| `nolimit` | `yes` lifts the limit for them |
| `sure` | As for `setDefault` |

- Needs `settings`.
- Answers as for `setDefault`.
- Refuses with 400 (something typed is wrong or missing).

### `?/removeException`

Removes an exception. The default counts there again.

| Field | Value |
| --- | --- |
| `rule` | The rule's key; required |
| `for` | As for `addException`; required |

- Needs `settings`.
- Answers as for `setDefault`.
- Refuses with 400 (something typed is wrong or missing).

### `?/lendOnly`

Lends a category or a model only to a group, or to one more group.

| Field | Value |
| --- | --- |
| `for` | `category:<id>` or `model:<id>`; required |
| `group` | The group's id; required |

- Needs `settings`.
- Answers `{ which: 'only', ok?, field?, message, for?, group? }`. The first group ends lending it to everyone.
- Refuses with 400 (something typed is wrong or missing).

### `?/stopLending`

Takes a group off who may borrow a category or a model. Without the last one, everyone may.

| Field | Value |
| --- | --- |
| `for` | As for `lendOnly`; required |
| `group` | The group's id; required |

- Needs `settings`.
- Answers `{ which: 'only', ok?, message }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/addGroup`

Adds a group of people that rules can name.

| Field | Value |
| --- | --- |
| `name` | Up to 120 characters; required |
| `note` | Up to 200 characters, or empty |

- Needs `settings`.
- Answers `{ which: 'groups', ok, message }`, or `{ which: 'groups', field, message, name }` when refused.
- Refuses with 400 (something typed is wrong or missing).

### `?/renameGroup`

Renames a group.

| Field | Value |
| --- | --- |
| `id` | The group's id; required |
| `name` | Up to 120 characters; required |

- Needs `settings`.
- Answers `{ which: 'groups', ok?, id?, message }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/removeGroup`

Removes a group.

| Field | Value |
| --- | --- |
| `id` | The group's id; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ which: 'groups', ok?, id?, message }`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/settings/fields`

Code: [`src/routes/admin/settings/fields/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/fields/%2Bpage.server.ts).

**Load.** The program's own fields, and how many records use each. Needs `settings.see`.

It returns `editing`, `fields`, `isAdmin`, `types`, `use`.

### `?/add`

Adds a field.

| Field | Value |
| --- | --- |
| `entity` | What it is kept on: `model`, `kit_model`, `item` or `borrower`; required |
| `label` | Up to 80 characters; required |
| `type` | One of the kinds on the page; required |
| `choices` | For a list: one choice on each line |
| `hint` | A line of help, or empty |
| `list_column` | `yes` shows it as a column in the list |

- Needs `settings`.
- Answers `{ which: 'add', errors, values }` when refused.
- Then goes to `/admin/settings/fields?added=<id>#field-<id>`.
- Refuses with 400 (something typed is wrong or missing).

### `?/change`

Changes a field.

| Field | Value |
| --- | --- |
| `id` | The field's id; required |
| `entity` | As for `add` |
| `label` | As for `add` |
| `type` | As for `add` |
| `choices` | As for `add` |
| `hint` | As for `add` |
| `list_column` | As for `add` |

- Needs `settings`.
- Answers `{ which: 'change', id, errors, values }` when refused.
- Then goes to `/admin/settings/fields?saved=<id>#field-<id>`.
- Refuses with 400 (something typed is wrong or missing).

### `?/remove`

Removes a field and every value in it.

| Field | Value |
| --- | --- |
| `id` | The field's id; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ which: 'remove', ok, message }`, or `{ which: 'remove', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

## `/admin/settings/locations`

Code: [`src/routes/admin/settings/locations/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/locations/%2Bpage.server.ts).

**Load.** The places gear is kept, and how many items are at each. Needs `settings.see`.

It returns `editing`, `isAdmin`, `locations`, `more`.

### `?/add`

Adds a location.

| Field | Value |
| --- | --- |
| `name` | Required |

- Needs `settings`.
- Answers `{ which: 'add', error, name }` when refused.
- Then goes to `/admin/settings/locations?saved=<id>#loc-<id>`.
- Refuses with 400 (something typed is wrong or missing).

### `?/move`

Moves a location one place in the order staff walk them in.

| Field | Value |
| --- | --- |
| `id` | The location's id; required |
| `way` | `up` or `down` |

- Needs `settings`.
- Then goes to `/admin/settings/locations?saved=<id>#loc-<id>`.

### `?/rename`

Renames a location.

| Field | Value |
| --- | --- |
| `id` | The location's id; required |
| `name` | Required |

- Needs `settings`.
- Answers `{ which: 'rename', error, name }` when refused.
- Then goes to `/admin/settings/locations?saved=<id>#loc-<id>`.
- Refuses with 400 (something typed is wrong or missing).

### `?/remove`

Removes a location. Items there have no location after.

| Field | Value |
| --- | --- |
| `id` | The location's id; required |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ which: 'remove', ok, message }`, or `{ which: 'remove', error }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn’t there).

## `/admin/settings/email`

Code: [`src/routes/admin/settings/email/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/email/%2Bpage.server.ts).

**Load.** How email is sent, the ways plugins add, how many automatic emails are on, and the last emails: waiting ones first. Needs `settings`.

It returns `auto`, `config`, `me`, `more`, `moreRecent`, `recent`, `secrets`, `ways`.

### `?/save`

Saves how email is sent. What the server's own variables set can't be changed here.

| Field | Value |
| --- | --- |
| `via` | `off`, `smtp`, or a way a plugin adds; required |
| `from` | The address email comes from: `gear@example.org` or `Media Center <gear@example.org>` |
| `reply_to` | Where answers go, or empty |
| `booking_notice` | Left out by the page now: its switch is under Automatic emails. `yes` still turns it on |
| `smtp_host` | The mail server's name |
| `smtp_port` | 1 to 65535; empty is 587 |
| `smtp_user` | The mail account's name |
| `smtp_security` | How the connection is made safe, one of the choices on the page |
| `smtp_pass` | The mail account's password; empty keeps the saved one |
| `smtp_pass_clear` | `yes` forgets the saved password |

- Needs `settings`.
- Answers `{ which: 'save', saved: true }`, or `{ which: 'save', errors }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/test`

Sends one test email. 502 when the mail server refuses it.

| Field | Value |
| --- | --- |
| `to` | The address to send it to; required |

- Needs `settings`.
- Answers `{ which: 'test', sent }`, or `{ which: 'test', failed }` or `{ which: 'test', errors }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 502 (another server refused).

### `?/again`

Sends one again that wasn't sent, may have gone, or was stopped.

| Field | Value |
| --- | --- |
| `id` | The email's number in the log; required |

- Needs `settings`.
- Answers `{ which: 'again' }`, or `{ which: 'again', failed }` when refused.
- Refuses with 403 (this person may not), 409 (something else is in the way).

### `?/stop`

Stops one that is waiting.

| Field | Value |
| --- | --- |
| `id` | The email's number in the log; required |

- Needs `settings`.
- Answers `{ which: 'stop' }`, or `{ which: 'stop', failed }` when refused.
- Refuses with 403 (this person may not), 409 (something else is in the way).

## `/admin/settings/email/automatic`

Code: [`src/routes/admin/settings/email/automatic/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/email/automatic/%2Bpage.server.ts).

**Load.** Every automatic email, grouped by what sends it, and whether email is set up. Needs `settings`.

It returns `groups`, `on`, `ready`, `total`.

### `?/switch`

Turns one automatic email on or off. Its event is raised either way.

| Field | Value |
| --- | --- |
| `id` | The email's id, like `reminders.overdue`; required |
| `on` | `yes` turns it on; anything else turns it off |

- Needs `settings`.
- Answers with a redirect to the list, at that email.
- Refuses with 404 (it isn't there).

## `/admin/settings/email/automatic/[id]`

Code: [`src/routes/admin/settings/email/automatic/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/email/automatic/%5Bid%5D/%2Bpage.server.ts).

**Load.** The email, as it is sent now. Needs `settings`.

It returns `email`.

### `?/save`

Saves its words and its switch.

| Field | Value |
| --- | --- |
| `on` | `yes` sends it; left out turns it off |
| `subject` | Up to 200 characters; required |
| `body` | Up to 4,000 characters; required |

- Needs `settings`.
- Answers with a redirect to the same page, or `{ errors, subject, body, on }` when refused.
- Refuses with 400 (something typed is wrong or missing), 404 (it isn't there).

### `?/reset`

Goes back to the words it came with.

- Needs `settings`.
- Answers with a redirect to the same page.
- Refuses with 404 (it isn't there).

## `/admin/settings/documents`

Code: [`src/routes/admin/settings/documents/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/documents/%2Bpage.server.ts).

**Load.** The lines printed at the top of invoices and agreements. Needs `settings`.

It returns `gaps`, `group`, `groups`, `groupsInvoices`, `lineMax`, `lines`, `max`, `pricingOn`, `termsOn`, `values`.

### `?/letterhead`

Saves those lines.

| Field | Value |
| --- | --- |
| `lines` | Up to 5 lines of up to 120 characters |

- Needs `settings`.
- Answers `{ saved: true }`, or `{ errors, kept }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/lists`

Saves how gear is listed on papers.

| Field | Value |
| --- | --- |
| `group` | One of the `groups` the page gives: `none`, `category`, `location` or `field:<key>` |
| `invoices` | `yes` to group invoices and quotes too |
| `values` | `yes` to print what gear is worth on lists |

- Needs `settings`.
- Answers `{ listsSaved: true }`, or `{ listErrors }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

## `GET /admin/settings/documents/sample.pdf`

Code: [`src/routes/admin/settings/documents/sample.pdf/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/documents/sample.pdf/%2Bserver.ts).

A made-up paper with the program’s own name, logo and lines at the top: an invoice where a plugin makes papers with
prices (`pricedPapers`), else a checkout list.

- Needs `settings`.

| Status | When |
| --- | --- |
| 200 | The PDF |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 500 | It couldn’t be drawn |

The request:

```http
GET /admin/settings/documents/sample.pdf
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/pdf
content-disposition: inline; filename="sample-invoice.pdf"
```

## `/admin/settings/plugins`

Code: [`src/routes/admin/settings/plugins/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/plugins/%2Bpage.server.ts).

**Load.** Every plugin, whether it is on, its settings, and the starter sets. Needs `settings.see`.

It returns `deleted`, `find`, `isAdmin`, `kind`, `missing`, `plugins`, `sets`, `uploads`.

### `?/install`

Installs a plugin, with its tables. One that needs a key first opens its settings.

| Field | Value |
| --- | --- |
| `id` | The plugin's id; required |

- Needs `settings`.
- Answers `{ which: 'plugin', of, saved?, newMenu?, message }`.
- Then goes to `/admin/settings/plugins/<id>?installed=1`, when the plugin needs a key first.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/installSet`

Installs the plugins of a starter set that aren't on yet. One that fails is named and the rest go on.

| Field | Value |
| --- | --- |
| `set` | The set's id; required |

- Needs `settings`.
- Answers `{ which: 'set', added, saved, message, next }`, or `{ which: 'set', message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/uninstallSet`

Turns off again what a set just installed. One that now holds live things stays on and is named.

| Field | Value |
| --- | --- |
| `id` | The plugins' ids, one field for each |

- Needs `settings`.
- Answers `{ which: 'set', saved, message }`.
- Refuses with 403 (this person may not).

### `?/uninstall`

Uninstalls a plugin and keeps its records. One that still has live things asks first.

| Field | Value |
| --- | --- |
| `id` | The plugin's id; required |
| `sure` | `yes`, when it asked |

- Needs `settings`.
- Answers `{ which: 'plugin', of, saved?, message }`, or `{ which: 'uninstall', of, message }` when it asks (409).
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not), 409 (it can’t be done as things stand).

### `?/settings`

Saves a plugin's settings.

| Field | Value |
| --- | --- |
| `id` | The plugin's id; required |
| `<setting>` | One field for each of the plugin's settings |

- Needs `settings`.
- Answers `{ which: 'settings', of, field?, saved?, message }`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/upload`

Adds a plugin from a file. Only where the server allows it (`PLUGIN_UPLOADS=on`).

| Field | Value |
| --- | --- |
| `file` | A `.mjs` file of at most 256 KB; required |

- Needs `settings`.
- Answers `{ which: 'upload', saved, of, message }`, or `{ which: 'upload', problems }` when refused.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

### `?/removeFile`

Uninstalls an uploaded plugin and deletes its file.

| Field | Value |
| --- | --- |
| `id` | The plugin's id; required |

- Needs `settings`.
- Answers `{ which: 'plugin', of, message }` when refused.
- Then goes to `/admin/settings/plugins?deleted=1`.
- Refuses with 400 (something typed is wrong or missing), 403 (this person may not).

## `/admin/settings/plugins/[id]`

Code: [`src/routes/admin/settings/plugins/[id]/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/plugins/%5Bid%5D/%2Bpage.server.ts).

**Load.** One plugin: what it does, its settings, and what it still needs. 404 when there is no such plugin. Needs `settings.see`.

It returns `isAdmin`, `justInstalled`, `plugin`.

## `GET /admin/settings/plugins/guide/[file]`

Code: [`src/routes/admin/settings/plugins/guide/[file]/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/plugins/guide/%5Bfile%5D/%2Bserver.ts).

How to write a plugin, as this version has it, and an example plugin to start from.

- Needs `settings.see`.

| Part | Where | Value |
| --- | --- | --- |
| `file` | path | `plugins.md` or `notice-board.mjs` |
| `raw` | query | With `plugins.md`: the Markdown and not a page |

| Status | When |
| --- | --- |
| 200 | The page or file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 403 | The role doesn’t allow it |
| 404 | No such file |

The request:

```http
GET /admin/settings/plugins/guide/plugins.md?raw
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: text/plain; charset=utf-8
```

## `/admin/settings/guide`

Code: [`src/routes/admin/settings/guide/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/guide/%2Bpage.server.ts).

**Load.** The setup guide's questions, and the suggestions waiting for an answer. Needs `settings.see`.

It returns `decided`, `fresh`, `isAdmin`, `open`, `questions`.

### `?/ask`

Turns the answers into a list of suggested changes. Nothing changes yet.

| Field | Value |
| --- | --- |
| `<question>` | One field for each question answered; at least one |

- Needs `settings`.
- Answers `{ which: 'ask', ok: false, message, answers }` when refused.
- Then goes to `/admin/settings/guide?new=<id>#suggestion-<id>`.
- Refuses with 400 (something typed is wrong or missing).

### `?/apply`

Makes the ticked changes.

| Field | Value |
| --- | --- |
| `id` | The suggestion's id; required |
| `change` | The ticked changes' numbers, one field for each |

- Needs `settings`.
- Answers `{ which: 'decide', ok, message }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/dismiss`

Puts a suggestion away.

| Field | Value |
| --- | --- |
| `id` | The suggestion's id; required |

- Needs `settings`.
- Answers `{ which: 'decide', ok, message }`.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/settings/sample`

Code: [`src/routes/admin/settings/sample/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/sample/%2Bpage.server.ts).

**Load.** What removing the sample would delete, and what it would keep. Needs `settings`.

It returns `plan`.

### `?/remove`

Deletes the sample that setup made. Refused once real work hangs on it.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ done }`, or `{ sure }` or `{ problem }` when refused.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `/admin/settings/activity`

Code: [`src/routes/admin/settings/activity/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/activity/%2Bpage.server.ts).

**Load.** The audit log, newest first, narrowed by `?kind`, `?who` and `?booking`, and continued with `?before`. Needs `settings`.

It returns `ask`, `kinds`, `newest`, `older`, `rows`, `staffList`.

## `/admin/settings/keep`

Code: [`src/routes/admin/settings/keep/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/keep/%2Bpage.server.ts).

**Load.** What is kept, and for how long. With `?look=1` and the three times in the address, what they would remove, with the people named; nothing changes. Needs `settings`.

It returns `asked`, `choices`, `last`, `rules`, `wait`, `would`.

### `?/save`

Saves how long each is kept. A new or shorter time starts a week later.

| Field | Value |
| --- | --- |
| `emails` | Days: 30, 90, 180 or 365. Anything else keeps them for good |
| `activity` | Months: 12, 24, 36 or 60. Anything else keeps it for good |
| `people` | Months: 12, 24, 36 or 60. Anything else keeps them for good |
| `sure` | `yes`; required when a time is new or shorter |

- Needs `settings`.
- Answers `{ saved: true }`, or `{ message }` when refused.
- Refuses with 400 (something typed is wrong or missing).

## `/admin/settings/pictures`

Code: [`src/routes/admin/settings/pictures/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/pictures/%2Bpage.server.ts).

**Load.** The sites pictures may be fetched from by their links, and how the queue stands. Needs `settings`.

It returns `failed`, `going`, `held`, `more`, `moreHeld`, `moreSites`, `sites`.

### `?/allow`

Allows one or more sites. Links that waited for one go.

| Field | Value |
| --- | --- |
| `site` | A site’s name or a link from it; several with a space or comma between. Required |

- Needs `settings`.
- Answers `{ error, site }` when refused.
- Then goes to `/admin/settings/pictures?added=<how many links go now>`.
- Refuses with 400 (something typed is wrong or missing).

### `?/remove`

Takes a site off the list. Pictures already here stay.

| Field | Value |
| --- | --- |
| `site` | The site’s name; required |

- Needs `settings`.
- Then goes to `/admin/settings/pictures?removed=1`.

### `?/again`

Tries links that couldn’t be fetched again.

| Field | Value |
| --- | --- |
| `link` | One link’s id. Every failed one when it is left out |

- Needs `settings`.
- Then goes to `/admin/settings/pictures?again=<how many>`.

### `?/forget`

Gives up on links that aren’t fetched.

| Field | Value |
| --- | --- |
| `link` | One link’s id |
| `site` | Those waiting for this site, when there is no `link`. Every failed one when both are left out |

- Needs `settings`.
- Then goes to `/admin/settings/pictures?forgot=<how many>`.

## `/admin/settings/status`

Code: [`src/routes/admin/settings/status/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/status/%2Bpage.server.ts).

**Load.** The checks on System status: jobs, email, backups, disk and the rest. Needs `settings`.

It returns `checks`.

## `/admin/settings/backups`

Code: [`src/routes/admin/settings/backups/+page.server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/backups/%2Bpage.server.ts).

**Load.** How this server's data is backed up, and whether its key is safe. Needs `settings.see`.

It returns `backup`, `isAdmin`, `keyLost`, `keyPath`, `nightly`, `ownKey`.

The nightly part is null on Postgres. It lists the 7 newest copies, or every one with `?copies=all`.

### `?/nightly`

Saves whether a copy is made every night, at what hour, and how many stay.

| Field | Value |
| --- | --- |
| `on` | `yes` to make one every night |
| `hour` | 0 to 23, in the program's time zone |
| `keep` | how many copies stay, 2 to 90 |

- Needs `settings`.
- Answers `{ night: { ok, message } }`.
- Refuses with 400 (something typed is wrong or missing).

### `?/copy`

Makes a copy in the same folder now, and checks it.

- Needs `settings`.
- Answers `{ night: { ok, message } }`.
- Refuses with 409 (it can’t be done as things stand).

### `?/newkey`

Starts with a new server key after the old one was lost. Saved passwords for email and services have to be typed again, and student IDs are cleared.

| Field | Value |
| --- | --- |
| `sure` | `yes`; required |

- Needs `settings`.
- Answers `{ started: true, cleared }`, or `{ message }` when refused.
- Refuses with 400 (something typed is wrong or missing), 409 (it can’t be done as things stand).

## `GET /admin/settings/backup`

Code: [`src/routes/admin/settings/backup/+server.ts`](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/routes/admin/settings/backup/%2Bserver.ts).

A copy of the whole database, made while the program runs. It is one file and can be put back as it is. The audit log keeps that it was downloaded. With `?copy=` it is one of the copies made at night instead, by its name in the list of the Backup page.

- Needs `settings`.

| Status | When |
| --- | --- |
| 200 | The SQLite file |
| 303 | Nobody is signed in: sent to `/admin/signin`, and back here after |
| 400 | The data is in Postgres, so there is no file. The message says the command to run |
| 403 | Not an administrator |
| 404 | That copy isn’t there any more |

The request:

```http
GET /admin/settings/backup
```

The answer is the file:

```http
HTTP/1.1 200 OK
content-type: application/vnd.sqlite3
content-disposition: attachment; filename="cinecheck-backup-2027-03-08.db"
cache-control: no-store
```

## An example

Installing a plugin that isn’t there:

The request:

```http
POST /admin/settings/plugins?/install
origin: https://gear.example.org
accept: application/json
x-sveltekit-action: true
content-type: application/x-www-form-urlencoded

id=nope
```

The answer:

```json
{
  "type": "failure",
  "status": 400,
  "data": "[{\"which\":1,\"of\":2,\"message\":3},\"plugin\",\"nope\",\"No plugin has that name.\"]"
}
```
