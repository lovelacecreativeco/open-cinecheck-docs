---
title: "Shared components"
description: "What the pages are made of, one component at a time."
---

What the pages are made of. Import one from `$lib/components/…`. A new page uses these before anything new is drawn: they carry the keyboard, the phone and the dark look with them. [DESIGN.md](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/DESIGN.md) says how they should look together.

Written by `node scripts/api-docs.ts` from the comment each component starts with: change that, not this page.

| Component | What it is |
| --- | --- |
| [`AddWidget.svelte`](#addwidgetsvelte) | "Add a widget": every widget this person may put on Home, by group or by words, each with what it shows, a look at it, and a button for each size. |
| [`AllowOnce.svelte`](#allowoncesvelte) | What stands where rules refused a change (Settings → Rules): each refusal by its rule and, for somebody with the permission, "Allow this once" with a reason. |
| [`AlsoLinks.svelte`](#alsolinkssvelte) | What other plugins offer for the record a page shows (a workflow's button): one quiet list at the foot of the page, and nothing at all when there is nothing. |
| [`AnswerLink.svelte`](#answerlinksvelte) | Where an answer leads next, after its words: "Saved. |
| [`AppOffer.svelte`](#appoffersvelte) | Setting up an authenticator app: the QR, the key to type, and the box for the code that proves it was read. |
| [`BackupCodes.svelte`](#backupcodessvelte) | Backup codes, shown once: to print, or to copy somewhere safe. |
| [`BlockForm.svelte`](#blockformsvelte) | A plugin's form made of data (a `form` block, [src/lib/plugin-api.md](/docs/developers/plugin-contract)): its boxes one under another, two to a line, in groups or in folds, with what went wrong beside the box it is about. |
| [`BlockTools.svelte`](#blocktoolssvelte) | The line over a plugin's long table: a search in it, its filters and order, and its columns, then what it is narrowed to. |
| [`Blocks.svelte`](#blockssvelte) | Draws a plugin's page made of data ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Pages as data"): text, tables, forms, facts, charts. |
| [`BorrowerForm.svelte`](#borrowerformsvelte) | The fields of a person: name, email, phone, group and notes. |
| [`BulkBar.svelte`](#bulkbarsvelte) | Changes several rows of a list at once. |
| [`CameraScan.svelte`](#camerascansvelte) | "Use camera" beside a box that takes labels. |
| [`Chart.svelte`](#chartsvelte) | Numbers over time: a smooth line with a soft fill, or rounded columns for up to 12 of them. |
| [`ChooseShortcuts.svelte`](#chooseshortcutssvelte) | Choosing Home's shortcuts: the ones on it, numbered in order, and every other page this person may open, with a box to find one. |
| [`CombineGear.svelte`](#combinegearsvelte) | The page that makes two models, or two kinds of kit, one: pick the other, see what moves, say yes. |
| [`CopyLine.svelte`](#copylinesvelte) | One line of text to copy, such as a link shown only once: a box that selects itself, and Copy where the browser can. |
| [`DeleteRecord.svelte`](#deleterecordsvelte) | Deletes a record that has no history. |
| [`EarlierReturn.svelte`](#earlierreturnsvelte) | "It came back earlier" for a check-in box: a line to open, then a plain GET form that puts the time and the reason in the page's address. |
| [`ErrorSummary.svelte`](#errorsummarysvelte) | The list of what to fix after a post that failed. |
| [`Field.svelte`](#fieldsvelte) | The older name for a field. |
| [`FindBox.svelte`](#findboxsvelte) | "Find" over any page: Ctrl K (or ⌘ K) opens it, arrow keys and Enter go to what was found. |
| [`FormName.svelte`](#formnamesvelte) | What a form is for, as boxes nobody sees: its action, its own name (so an answer is said at the form it came from), and any numbers that go with it. |
| [`FoundList.svelte`](#foundlistsvelte) | What "Find" found, under the kind of thing it is. |
| [`FreeDays.svelte`](#freedayssvelte) | How many of a model or kit model are free on each of 14 days, and which bookings hold the rest. |
| [`GearList.svelte`](#gearlistsvelte) | The program's own list of gear for visitors, at `/gear` when no shop is installed: look, search, then ask. |
| [`GearTabs.svelte`](#geartabssvelte) | The tabs between Models, Items, Kits and Kit models, the same on each of those pages. |
| [`HomeGrid.svelte`](#homegridsvelte) | Widgets in their places, on Home and on a dashboard, and, while they are arranged, the tools on each: earlier and later, its sizes, its words, Remove. |
| [`HomeWidget.svelte`](#homewidgetsvelte) | One widget on Home: its icon, title and view to choose, and what it shows. |
| [`Icon.svelte`](#iconsvelte) | One icon from the app's own family: a 24 px grid, 2 px round strokes, no fills, in the color of the text. |
| [`KioskTop.svelte`](#kiosktopsvelte) | The top row of a kiosk page: the logo or initials with the name on the left, the page's way back on the right. |
| [`KitCheckLine.svelte`](#kitchecklinesvelte) | How a kit compares with what its kind should hold: matches, or what is short and what is extra. |
| [`KitWaits.svelte`](#kitwaitssvelte) | A kit that can't go out because a piece of it is in maintenance: which piece, and the bookings that count on a kit of its kind. |
| [`LabelInk.svelte`](#labelinksvelte) | What is printed on a label, drawn inside an `svg` whose units are inches: the same steps the PDF draws. |
| [`LabelPicture.svelte`](#labelpicturesvelte) | A small picture of one label as it prints, as large as its place allows and never larger than twice life size. |
| [`Later.svelte`](#latersvelte) | A chart its page left for later: a box with its title at once, and the chart when it comes near the screen. |
| [`List.svelte`](#listsvelte) | A list as a spreadsheet has it (DESIGN.md, Lists): one line to a row, headings that sort, the columns this device chose, and under it how many there are, the same rows as a CSV file, and more rows. |
| [`ListColumns.svelte`](#listcolumnssvelte) | The Columns button of a list: a tick for each column, kept on this device. |
| [`ListNarrow.svelte`](#listnarrowsvelte) | The Filter button of a long list: a fold with one box for each thing the list can be narrowed to, and its order. |
| [`ListTools.svelte`](#listtoolssvelte) | The line over a list made with `List`: its search, its filters, its columns and its views with their counts. |
| [`LongMenu.svelte`](#longmenusvelte) | A menu that may be long (`menu.ts`). |
| [`Markdown.svelte`](#markdownsvelte) | Draws a guide's blocks (`readMd` in src/lib/md.ts) as headings, text, lists, tables and code. |
| [`ModelPictures.svelte`](#modelpicturessvelte) | The pictures of a model or kit model on its page: the main one first, Make main and Remove on each, finding one on the web when a plugin can look, and the form to add one. |
| [`NarrowedBy.svelte`](#narrowedbysvelte) | What a list is narrowed to now: a small pill for each filter that is on, with a cross that takes that one off. |
| [`NoticeList.svelte`](#noticelistsvelte) | What several parts of the app want said about one record (a signature still to come, an unpaid invoice), on one tray: a row each, with what to do about it at the right. |
| [`OpenHours.svelte`](#openhourssvelte) | Opening hours as a visitor reads them: open now or when next, the usual week with today marked, and closed days coming up. |
| [`OtherCodes.svelte`](#othercodessvelte) | The other codes of an item or a kit, each with what it is when it is the number in a tag. |
| [`OverPage.svelte`](#overpagesvelte) | A panel that opens over the page for one job, such as adding widgets, with its own Done. |
| [`PaletteForm.svelte`](#paletteformsvelte) | Settings → Colors. |
| [`PaperLink.svelte`](#paperlinksvelte) | A link to a paper to print: the printer, the paper's name, and a tab of its own, so the page it was pressed on stays where it was. |
| [`PasskeyButton.svelte`](#passkeybuttonsvelte) | Asks the device for a passkey and posts the form it stands in with the answer. |
| [`PictureForm.svelte`](#pictureformsvelte) | Adds a picture to a model or a kit model: search the web in a new tab and paste the picture back, drop one here, or choose a file. |
| [`PictureInput.svelte`](#pictureinputsvelte) | A file box that takes pictures. |
| [`PluginSettingsForm.svelte`](#pluginsettingsformsvelte) | A plugin's settings: the fields it declares ([src/lib/plugin-api.md](/docs/developers/plugin-contract)), saved by the `settings` action under Settings → Plugins. |
| [`PublicPage.svelte`](#publicpagesvelte) | A plugin's page as anybody sees it, with what search engines and link previews read about it. |
| [`RecordFields.svelte`](#recordfieldssvelte) | The fields an administrator or a plugin adds to a record, drawn inside the record's own form and saved with it. |
| [`RecordParts.svelte`](#recordpartssvelte) | What switched-on plugins know about one record, on the record's own page (the `recordParts` hook, [src/lib/plugin-api.md](/docs/developers/plugin-contract)): a tray for each, with its facts and short forms. |
| [`ScanBox.svelte`](#scanboxsvelte) | A box for a scanner that types the code and presses Enter. |
| [`ScanWays.svelte`](#scanwayssvelte) | The ways to scan that installed plugins add, as buttons beside a scan box (Tags: hold a phone to a tag). |
| [`SentEmails.svelte`](#sentemailssvelte) | Emails that went, or are waiting to go: what each said it was about, when, who to and what became of it. |
| [`ShowMore.svelte`](#showmoresvelte) | Under a long list: how much of it is shown, and a press for the next rows (`more.ts`). |
| [`SidePage.svelte`](#sidepagesvelte) | A plugin's public page, slid in over the page somebody is on: a cart while they still look around. |
| [`SortHead.svelte`](#sortheadsvelte) | A column's heading that sorts the list by it: once, once more for the other way round, and a third time to put it back. |
| [`ThemePicker.svelte`](#themepickersvelte) | Light, dark or the device's own, for this device: a plain form, so it works without JavaScript; with it, choosing is enough. |
| [`TickAll.svelte`](#tickallsvelte) | The tick in the header of a list with a bulk bar: it ticks every row shown. |
| [`WidgetBody.svelte`](#widgetbodysvelte) | What a widget on Home shows: its figures, lists, chart or words, drawn from plain data, so a plugin's widget looks like the app's own. |
| [`ZoneSelect.svelte`](#zoneselectsvelte) | The program's time zone, grouped by region, so the list isn't 400 names in one run. |
| [`ui/Card.svelte`](#uicardsvelte) | A panel. |
| [`ui/CategoryTag.svelte`](#uicategorytagsvelte) | A gear category's name in its tint (`Tag`). |
| [`ui/ChoiceList.svelte`](#uichoicelistsvelte) | A list of radio choices, each a bold name with a line under it that says what it does. |
| [`ui/ConfirmDialog.svelte`](#uiconfirmdialogsvelte) | The one way to ask before something that can't be undone. |
| [`ui/EmptyState.svelte`](#uiemptystatesvelte) | What stands where content would be when there is none: a boxed message with a title, a line of help and one thing to do next. |
| [`ui/Fact.svelte`](#uifactsvelte) | One label and its value inside a `FactGrid`, for a value that needs a link or other markup. |
| [`ui/FactGrid.svelte`](#uifactgridsvelte) | Labels and their values, the facts on a detail page. |
| [`ui/Field.svelte`](#uifieldsvelte) | A control with its label, a hint and its error. |
| [`ui/Fold.svelte`](#uifoldsvelte) | A section that folds to one line: a `<details>` that looks like a card, with the heading and a short note on it ("3 sent"), so a full page reads as a list of headings. |
| [`ui/Notice.svelte`](#uinoticesvelte) | A message in the page: "Saved.", a warning, an error. |
| [`ui/PageHeader.svelte`](#uipageheadersvelte) | The top of a page: where it sits and its title on the left, its actions on the right, and a line about the page under the bar. |
| [`ui/StatusBadge.svelte`](#uistatusbadgesvelte) | A state as a pill. |
| [`ui/Tabs.svelte`](#uitabssvelte) | Tabs that are links. |
| [`ui/Tag.svelte`](#uitagsvelte) | Which group a thing is in (a category, a class, a company, a project), as a small tag in that group's own color. |
| [`ui/Thumb.svelte`](#uithumbsvelte) | A row's small picture on a list, 48 × 36: the gear's main picture or, when it has none, its category's tint with an icon. |
| [`ui/Tip.svelte`](#uitipsvelte) | An ⓘ beside a label that opens a longer hint in a small bubble. |

## `AddWidget.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/AddWidget.svelte)

"Add a widget": every widget this person may put on Home, by group or by words, each with what it shows, a look at it,
and a button for each size. Its groups and search are ordinary links and a form, so it works without JavaScript.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `offered` | `Offered[]` | required | What may be added. |
| `placed` | `PlacedWidget[]` | required | What is on Home already. |
| `group` | `string` | `''` | The group chosen in the address, or none. |
| `q` | `string` | `''` | The words looked for. |
| `quiet` | `SubmitFunction` | required | How its small forms are sent without the page moving. |
| `plugins` | `boolean` | `false` | This person may install plugins: say where more widgets come from. |

It takes no snippets.

```svelte
<AddWidget offered={data.home.offered} placed={data.home.widgets} {quiet} />
```

## `AllowOnce.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/AllowOnce.svelte)

What stands where rules refused a change (Settings → Rules): each refusal by its rule and, for somebody with the
permission, "Allow this once" with a reason. It goes inside the form that was refused.

Only the refusals listed here are allowed. Their keys go back with the form and are compared, so a rule that
starts to refuse in the meantime isn't let through unseen.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | Starts the ids of the fields, so several can be on a page. |
| `refused` | `Array<{ source: string; message: string; key: string }>` | required | Each refusal: the rule's name, what it says, and the key that comes back. |
| `mayAllow` | `boolean` | required | This person may allow it. Without that, they only see why. |
| `error` | `string \| null` | `null` | What is wrong with the reason. |
| `button` | `string` | required | The words on the button that sends it again. |
| `allow` | `boolean` | `false` | The box is ticked, after a post that failed. |
| `reason` | `string` | `''` | The reason, after a post that failed. |

It takes no snippets.

```svelte
<AllowOnce id="set-4" refused={answer.refused} mayAllow={answer.mayAllow} button="Save it anyway" />
```

## `AlsoLinks.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/AlsoLinks.svelte)

What other plugins offer for the record a page shows (a workflow's button): one quiet list at the foot of the page, and
nothing at all when there is nothing.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `links` | `Array<{ label: string; href: string; plugin?: string }>` | none | The links, from `aboutLinks` in `$lib/server/plugins`, and the page's own after them. |

```svelte
<AlsoLinks links={data.links} />
```

## `AnswerLink.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/AnswerLink.svelte)

Where an answer leads next, after its words: "Saved. See the booking". Nothing is drawn for an address outside this app.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `link` | `{ label: string; href: string; print?: boolean }` | none | The link. `print`: it opens a page to print. |

It takes no snippets.

```svelte
<Notice tone="ok">{form.message}<AnswerLink link={form.action} /></Notice>
```

## `AppOffer.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/AppOffer.svelte)

Setting up an authenticator app: the QR, the key to type, and the box for the code that proves it was read. It stands in a form.

| Prop | Type | Default | What it is |
|---|---|---|---|
| `offer` | `{ qr, key, held }` | required | From `offerApp` |
| `error` | `string \| null` | `null` | What is wrong with the code |
| `id` | `string` | `'app-code'` | The box’s id |

Example:

```svelte
<form method="POST" action="?/app"><AppOffer offer={data.offer} /><button class="btn">Turn it on</button></form>
```

## `BackupCodes.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/BackupCodes.svelte)

Backup codes, shown once: to print, or to copy somewhere safe.

| Prop | Type | Default | What it is |
|---|---|---|---|
| `codes` | `string[]` | required | The codes |

Example:

```svelte
<BackupCodes codes={form.codes} />
```

## `BlockForm.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/BlockForm.svelte)

A plugin's form made of data (a `form` block, [src/lib/plugin-api.md](/docs/developers/plugin-contract)): its boxes one under another, two to a line, in groups or in
folds, with what went wrong beside the box it is about. It works without JavaScript.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `b` | `Block` | none | The form. |
| `id` | `string` | none | Its own name on the page, so the answer to it is shown on it. |
| `ans` | `BlockAnswer` | none | The answer to the last post, when that was this form. |
| `act` | `string` | none | Where it posts. |
| `level` | `2 \| 3` | none | The size of its heading. |
| `within` | `string` | `''` | The title of the section or fold around it: a form named the same shows no second heading. |

It takes no snippets.

```svelte
<BlockForm {b} id="pay" ans={form} act="?/act" level={2} />
```

## `BlockTools.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/BlockTools.svelte)

The line over a plugin's long table: a search in it, its filters and order, and its columns, then what it is narrowed to.
The table is made a list on the server (`src/lib/server/blocks-list.ts`); a plugin says nothing about it. Each part is a
plain form in the address, so it works without JavaScript.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `list` | `Listed` | required | What the table can be sorted by, narrowed to and made to show, and what is chosen. |
| `title` | `string` | required | The table's name, for screen readers. |

It takes no snippets.

```svelte
<BlockTools {list} title="Contacts" />
```

## `Blocks.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/Blocks.svelte)

Draws a plugin's page made of data ([src/lib/plugin-api.md](/docs/developers/plugin-contract), "Pages as data"): text, tables, forms, facts, charts.
Nothing a plugin sends becomes HTML, so no plugin can put a script on a page.

Every form posts to the page's one `act` action, with `_action` for which of the plugin's actions it is and
`_form` for which form, so the answer is shown on it. It works without JavaScript. A section draws the blocks
inside it with this same component.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `page` | `BlocksPage` | none | The whole page: title, intro and blocks. |
| `form` | `Answer` | `null` | The answer to the last post. |
| `nested` | `boolean` | `false` | These blocks are part of a page, not the page: no header is drawn. |
| `boxed` | `boolean` | `false` | With `nested`: they stand on the page itself and not in a section, so each group has its tray. |
| `blocks` | `Block[]` | none | The blocks, when there is no `page`. |
| `context` | `{ group?: string; back?: { href: string; label: string } }` | none | The page's context line: its menu group, or a link back to the plugin's main page. |
| `path` | `string` | `''` | Where these blocks sit inside sections and folds (`2-0-`), so two forms in two folds never share an id. |
| `act` | `string` | the page's own `act` | Where its forms post. |
| `within` | `string` | `''` | The title of the section or fold around them. A table or a form named the same shows no second heading. |

It takes no snippets.

```svelte
<Blocks page={data.pageData} {form} context={{ group: 'Reports' }} />
```

## `BorrowerForm.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/BorrowerForm.svelte)

The fields of a person: name, email, phone, group and notes. The page brings the form around them, so adding and
changing use the same fields.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `values` | `{ name?: string; email?: string; phone?: string; group_name?: string; notes?: string }` | required | What to fill in: the person, or what was typed when the post failed. |
| `errors` | `Record<string, string>` | `{}` | An error for each field that is wrong. |

It takes no snippets.

```svelte
<BorrowerForm values={form?.values ?? data.borrower} errors={form?.errors ?? {}} />
```

## `BulkBar.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/BulkBar.svelte)

Changes several rows of a list at once. The rows carry tick boxes that name this form (`form="bulk"`), so the
table and the bar are apart in the page and it all works without JavaScript. With it, the bar counts what is
ticked.

On a flat list, `bar` holds the list's own tools. Ticking a row puts what can be done with the ticks in their
place, at the same height, so no row moves under the pointer. "Change them" then opens the form. Without
JavaScript the tools stay and the form is a fold above the list.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `fields` | `BulkField[]` | required | The fields that can be changed. One left empty leaves every row as it is. |
| `many` | `string` | required | What the rows are, in the plural ("models"). |
| `action` | `string` | `'?/bulk'` | Where the form posts. |
| `form` | `{ bulk?: { ok: boolean; message: string; errors?: Record<string, string> } } \| null` | none | The page's answer; `bulk` in it is this bar's. |
| `id` | `string` | `'bulk'` | The form's id, which the tick boxes name. |
| `labels` | `boolean \| 'kits'` | `false` | Offer to print the labels of what is ticked; `'kits'` when the rows are kits. |
| `matching` | `{ query: string; total: number; shown: number }` | none | The list's own address and how long it is: offers to change every row that matches, drawn or not. The page reads it with `meantIds`. |
| `bar` | `Snippet` | none | The list's own tools: its search and chips. |

Snippets: `bar`.

```svelte
<BulkBar fields={data.bulk} many="models" {form}>
  {#snippet bar()}<input type="search" name="q" aria-label="Find a model" />{/snippet}
</BulkBar>
```

## `CameraScan.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/CameraScan.svelte)

"Use camera" beside a box that takes labels. It uses the browser's own barcode reader where there is one
(`BarcodeDetector`: Chrome and Edge on Android or a Mac). Elsewhere (Safari on an iPhone, Firefox, Windows) it loads our
own reader (`qr-read.ts`), which reads QR codes, the kind our labels carry, and not the barcodes with stripes. The
button appears wherever the browser can use a camera, which takes an https address.

It reads until it is closed, so a pile can be scanned one label after another. A label still in the picture
counts once, and again only after two seconds out of sight.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | Starts the ids of its parts. |
| `onscan` | `(raw: string) => void` | required | Called with each label read. |
| `onclose` | `() => void` | none | Called when the camera closes, for example to put the keyboard back in the box. |
| `once` | `boolean` | `false` | Close after the first label. |
| `able` (can be bound) | `boolean` | `false` | Bind it to know whether this browser can read labels. |
| `open` (can be bound) | `boolean` | `false` | Bind it to know or decide whether the camera is on. |
| `say` (can be bound) | `string` | `''` | What is said under the picture: the answer to the last label. |

It takes no snippets.

```svelte
<CameraScan id="code" onscan={(raw) => take(raw)} bind:open bind:say />
```

## `Chart.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/Chart.svelte)

Numbers over time: a smooth line with a soft fill, or rounded columns for up to 12 of them. The server draws it,
so it is there without JavaScript. With it, the chart is laid out at its real width, and a finger, the mouse or
the arrow keys read out each point. The numbers fold open under it, with a CSV of them.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `title` | `string` | required | What the chart shows. The CSV is named after it. |
| `items` | `Item[]` | required | The points in order. `say` is the label in full, for reading out and the table ("Monday, March 8"). |
| `unit` | `string \| [string, string]` | none | What is counted ("rentals"), or the word for one and for many. |
| `was` | `{ name, now, items }` | none | The days before, point for point, drawn quietly behind: what they and these days are called, and their numbers. |
| `view` | `'line' \| 'bars' \| 'area'` | by itself | Columns up to 12 points and a filled line after that, unless one is asked for: `line` has no fill. |
| `write` | `(v: number, short?: boolean) => string` | none | How a number is written (money, percent), in place of `unit`; `short` for the scale. |
| `straight` | `boolean` | `false` | Straight lines with a dot on each point: for a share, where a curve would show days there never were. |

It takes no snippets.

```svelte
<Chart title="Checkouts by day" items={[{ label: 'Mon', value: 4 }, { label: 'Tue', value: 7 }]} unit={['checkout', 'checkouts']} />
```

## `ChooseShortcuts.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ChooseShortcuts.svelte)

Choosing Home's shortcuts: the ones on it, numbered in order, and every other page this person may open, with a box to find one. A row is dragged up
or down by its handle, with a mouse or a finger. The same handle takes the arrow keys, and pressing it and then another row's
moves it there. Without JavaScript there are small Up and Down buttons instead.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `chosen` | `Shortcut[]` | required | The ones on Home, in order. |
| `pages` | `Shortcut[]` | required | Every page that could be one. |
| `quiet` | `SubmitFunction` | required | How its small forms are sent without the page moving. |

It takes no snippets.

```svelte
<ChooseShortcuts chosen={data.home.shortcuts} pages={data.home.pages} {quiet} />
```

## `CombineGear.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/CombineGear.svelte)

The page that makes two models, or two kinds of kit, one: pick the other, see what moves, say yes. Plain forms, so it
works without JavaScript.

| Prop | What it is |
| --- | --- |
| `kind` | "model" or "kit model", for the words. |
| `list` | The list the page belongs to: its address and name. |
| `data` | What the page's load returns: the two sides, what was found and what would move. |
| `form` | The answer to the form, when it was refused. |

```svelte
<CombineGear kind="model" list={{ href: '/admin/models', label: 'Gear' }} {data} {form} />
```

## `CopyLine.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/CopyLine.svelte)

One line of text to copy, such as a link shown only once: a box that selects itself, and Copy where the browser can.

| Prop | Type | Default | What it is |
|---|---|---|---|
| `id` | `string` | required | The box's id |
| `label` | `string` | required | What it is, over the box |
| `value` | `string` | required | The text |
| `hint` | `string` | none | Said under the label |

Example:

```svelte
<CopyLine id="link" label="The link" value={link} hint="Shown only now." />
```

## `DeleteRecord.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/DeleteRecord.svelte)

Deletes a record that has no history. A box has to be ticked first, so a stray click deletes nothing, with or
without JavaScript. Posts to `?/delete`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `what` | `string` | required | The record in words ("this item"). |
| `can` | `boolean` | required | It can be deleted. If not, only the reason is shown. |
| `why` | `string` | none | Why it can't be. |
| `error` | `string \| null` | none | What went wrong with the last try. |
| `also` | `string[]` | `[]` | What goes with it, a line for each. |

It takes no snippets.

```svelte
<DeleteRecord what="this item" can={data.times === 0} why="It has been out before, so it stays for the history." />
```

## `EarlierReturn.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/EarlierReturn.svelte)

"It came back earlier" for a check-in box: a line to open, then a plain GET form that puts the time and the
reason in the page's address. While it is on, a notice above the box says so and has the way out. Put it on the
page twice, once for each part.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `view` | `EarlierView` | required | What the server offers this person (`earlierView`). With null nothing is drawn: they may not do it. |
| `part` | `'on' \| 'form'` | required | `on` is the notice, above the box. `form` is the fold, under it. |
| `to` | `string` | `''` | The page's own address without the time. |
| `done` | `number` | `0` | How many this person has recorded at that time so far. |

It takes no snippets.

```svelte
<EarlierReturn view={data.earlier} part="on" to="/admin/checkin" />
```

## `ErrorSummary.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ErrorSummary.svelte)

The list of what to fix after a post that failed. It takes the focus, and each line links to its field, so
somebody with a keyboard or a screen reader starts at the problem. With no errors nothing is drawn.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `errors` | `Record<string, string> \| null \| undefined` | required | An error by the field's id. |
| `labels` | `Record<string, string>` | required | The field's name by its id. |
| `brief` | `string[]` | `[]` | Fields whose message is long and stands under the field already: here only their name shows. |

It takes no snippets.

```svelte
<ErrorSummary errors={form?.errors} labels={{ email: 'Email', name: 'Name' }} />
```

## `Field.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/Field.svelte)

The older name for a field. It draws `ui/Field.svelte`, so hints, "(optional)" and the ⓘ are the same
everywhere. New pages use that one.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | The control's id. |
| `label` | `string` | required | The words above it. |
| `hint` | `string` | none | A line that helps to fill it in. |
| `error` | `string \| null` | none | What is wrong with it. |
| `class` | `string` | `''` | Extra classes on the outside. |
| `control` | `Snippet<[{ id: string; 'aria-invalid': 'true' \| undefined; 'aria-describedby': string \| undefined }]>` | required | The control itself. It is handed the id and the two ARIA attributes to spread on it. |

Snippets: `control`.

```svelte
<Field id="email" label="Email" error={form?.errors?.email}>
  {#snippet control(a)}<input type="email" name="email" {...a} />{/snippet}
</Field>
```

## `FindBox.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/FindBox.svelte)

"Find" over any page: Ctrl K (or ⌘ K) opens it, arrow keys and Enter go to what was found. A setting opens its page
at that setting, with the cursor in it. What was found stands below the words as they are typed. Without JavaScript the link that opens it leads to the page of the same name.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Shows it. Bind it. |
| `words` | `string` | `''` | The kinds of things it finds, for the box's hint. |

It takes no snippets.

```svelte
<FindBox bind:open words="a page, a person, gear" />
```

## `FormName.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/FormName.svelte)

What a form is for, as boxes nobody sees: its action, its own name (so an answer is said at the form it came from), and any numbers that go with it.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `action` | `string` | none | The plugin's action the form asks for. |
| `of` | `string` | none | The form's own name on the page. |
| `extra` | `Record<string, string \| number>` | `{}` | More that goes with it, like the rental it is about. |

It takes no snippets.

```svelte
<form method="POST" action="?/act"><FormName action="signout" of="signout" /><button>Sign out</button></form>
```

## `FoundList.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/FoundList.svelte)

What "Find" found, under the kind of thing it is. The page and the box over a page draw it the same.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `groups` | `FoundGroup[]` | required | What was found (`find` in src/lib/server/find.ts). |
| `first` | `string` | none | The address that Enter opens: its row is marked. |

It takes no snippets.

```svelte
<FoundList groups={data.groups} />
```

## `FreeDays.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/FreeDays.svelte)

How many of a model or kit model are free on each of 14 days, and which bookings hold the rest. The number on a day is
the fewest free at any time in it. Links move on two weeks and pick an option, so it works without JavaScript.

| Prop | What it is |
| --- | --- |
| `free` | What `freeView` returns. |
| `name` | What the gear is called. |
| `kit` | It is a kit model: the number in service needs no word about pieces inside kits. |
| `options` | The model's options, or an empty list. |
| `book` | The start of a New booking address with this gear on it, or null when whoever looks can't make one. |
| `terms` | The program's words. |

```svelte
<FreeDays free={data.free} name={m.name} options={[]} book="/admin/bookings/new?m_4=1" terms={data.terms} />
```

## `GearList.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/GearList.svelte)

The program's own list of gear for visitors, at `/gear` when no shop is installed: look, search, then ask. It
never says how many there are, where they are or who has them.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `list` | `List` | required | Everything on the page, from the server (`gear-list.ts`): the title, the search, the kinds, the gear and how to ask for it. |

It takes no snippets.

```svelte
<GearList list={data.list} />
```

## `GearTabs.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/GearTabs.svelte)

The tabs between Models, Items, Kits and Kit models, the same on each of those pages.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `here` | `'models' \| 'items' \| 'kits' \| 'kit_models'` | required | The page these tabs are on. |
| `bar` | `boolean` | `false` | Draw them as the quiet row a flat list has under its header. |

It takes no snippets.

```svelte
<GearTabs here="items" bar />
```

## `HomeGrid.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/HomeGrid.svelte)

Widgets in their places, on Home and on a dashboard, and, while they are arranged, the tools on each: earlier and later, its sizes, its words,
Remove. With a mouse or a finger a widget is also moved by its grip and made wider or narrower by its right edge. Every
one of these is a small form, so it works without JavaScript and from the keyboard.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `widgets` | `PlacedWidget[]` | required | In their order. |
| `shortcuts` | `Shortcut[]` | `[]` | This person's shortcuts. |
| `editing` | `boolean` | `false` | Home is being arranged. |
| `quiet` | `SubmitFunction` | required | How the small forms are sent without the page moving. |
| `place` | `Place` | Home's | The addresses of the page it stands on (`HomeWidget` has the list). |
| `fixed` | `boolean` | `false` | This person can't change it. |
| `urgent` | `string` | none | The key of a widget that comes first on a phone, where only one is in sight. |

It takes no snippets.

```svelte
<HomeGrid widgets={data.home.widgets} shortcuts={data.home.shortcuts} editing={false} {quiet} />
```

## `HomeWidget.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/HomeWidget.svelte)

One widget on Home: its icon, title and view to choose, and what it shows. A slow one opens empty and asks for its
contents when it comes near the screen, one at a time.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `w` | `PlacedWidget` | required | The widget as this person placed it (`homeFor` in `src/lib/server/widgets.ts`). |
| `shortcuts` | `Shortcut[]` | `[]` | This person's shortcuts, for the widget that shows them. |
| `editing` | `boolean` | `false` | Home is being arranged: a widget with nothing to say stands there all the same. |
| `quiet` | `SubmitFunction` | required | How its small form is sent without the page moving. |
| `place` | `Place` | Home's | The addresses of the page it stands on: `from` answers a widget, `all` draws every chart, `edit` opens the arranging, `act` takes a change. |
| `fixed` | `boolean` | `false` | This person can't change it: no view to choose. |

It takes no snippets.

```svelte
<HomeWidget w={data.home.widgets[0]} quiet={quiet} />
```

## `Icon.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/Icon.svelte)

One icon from the app's own family: a 24 px grid, 2 px round strokes, no fills, in the color of the text. Always
decoration, hidden from screen readers: the words beside it say the same thing. `ICONS`, exported from this
file, holds the drawings.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `IconName` | required | Which icon. |
| `class` | `string` | `''` | Extra classes on the drawing. |

It takes no snippets.

```svelte
<Icon name="calendar" />
```

## `KioskTop.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/KioskTop.svelte)

The top row of a kiosk page: the logo or initials with the name on the left, the page's way back on the right.
Every kiosk page draws this row, so the start screen, renting and a check-in look like one screen. On a locked
screen it takes the place of the usual header.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | The name to show. |
| `action` | `Snippet` | none | The way back, such as "Start over". |

Snippets: `action`.

```svelte
<KioskTop name={data.program.name}>
  {#snippet action()}<a class="btn quiet" href={data.kioskHome}>Start over</a>{/snippet}
</KioskTop>
```

## `KitCheckLine.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/KitCheckLine.svelte)

How a kit compares with what its kind should hold: matches, or what is short and what is extra. In a list, `brief` says
only how many.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `check` | `KitCheck` | required | From `checkKits` on the server. |
| `brief` | `boolean` | `false` | Counts only, for a row of a table. |

```svelte
<KitCheckLine check={data.check} />
```

## `KitWaits.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/KitWaits.svelte)

A kit that can't go out because a piece of it is in maintenance: which piece, and the bookings that count on a kit of
its kind. It stands on the kit's page and the piece's. Nothing shows when `waits` is null.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `waits` | `{ kit, pieces, short } \| null` | required | From `kitWaits` on the server. |

It takes no snippets.

```svelte
<KitWaits waits={data.waits} />
```

## `LabelInk.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/LabelInk.svelte)

What is printed on a label, drawn inside an `svg` whose units are inches: the same steps the PDF draws. The page that uses
it loads `$lib/styles/label-fonts.css`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `ops` | `Op[]` | none | What is drawn, from `layout`. |
| `qr` | `{ path, n } \| null` | none | The code's squares and how many across (`qrPath`). Without them the code stays empty. |
| `look` | `string \| number` | none | The version of the program's logo, so a new one is fetched. |

```svelte
<svg viewBox="0 0 2 1"><LabelInk {ops} qr={label.qr} look={data.look} /></svg>
```

## `LabelPicture.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/LabelPicture.svelte)

A small picture of one label as it prints, as large as its place allows and never larger than twice life size.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `ops` | `Op[]` | none | What is drawn, from `layout`. |
| `qr` | `{ path, n } \| null` | none | The code's squares and how many across (`qrPath`). |
| `w` | `number` | none | The label's width, in inches. |
| `h` | `number` | none | Its height. |
| `look` | `string \| number` | none | The version of the program's logo. |
| `title` | `string` | none | What the picture shows, read aloud. Without it, it is only decoration. |
| `most` | `[number, number]` | `[230, 170]` | The most room it takes, in pixels. |

```svelte
<LabelPicture ops={card.ops} qr={card.qr} w={2} h={1} look={data.look} title="CAM001, as it prints" />
```

## `Later.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/Later.svelte)

A chart its page left for later: a box with its title at once, and the chart when it comes near the screen.
Never two at a time (`in-turn.ts`), so a page of charts opens fast and is easy on the database. Without
JavaScript a link asks for the page with its charts drawn.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | The block's id on its page. The server is asked for it. |
| `title` | `string` | required | The chart's title. |

It takes no snippets.

```svelte
<Later id="busy-days" title="Busiest days" />
```

## `List.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/List.svelte)

A list as a spreadsheet has it (DESIGN.md, Lists): one line to a row, headings that sort, the columns this device
chose, and under it how many there are, the same rows as a CSV file, and more rows. On a phone a row is two lines. Its
rows are plain data (`src/lib/server/booking-lists.ts`), so a plugin's column is drawn like one of the program's own.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `on` | `ListColumn[]` | required | The columns to draw. |
| `rows` | `ListRow[]` | required | The rows to draw. |
| `sort` | `string` | required | How the list is sorted now. |
| `more` | `More` | required | How much of it is shown. |
| `count` | `string` | required | How many there are, in words: "41 rentals". |
| `many` | `string` | required | What the list holds, in the plural. |
| `ticks` | `{ form: string; what: string }` | none | Rows can be ticked: the form the boxes belong to (`BulkBar`'s), and what the box over them ticks. |
| `csv` | `string` | none | Where the CSV file is, for whoever may have it. |

It takes no snippets.

```svelte
<List on={data.list.on} rows={data.list.rows} sort={data.list.sort} more={data.more} count="41 rentals" many="rentals" />
```

## `ListColumns.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ListColumns.svelte)

The Columns button of a list: a tick for each column, kept on this device. It is a plain form (posted to
`/admin/columns`), so it works without JavaScript. The first column of a list has no tick: without it nobody knows what
a row is about.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `list` | `string` | required | The list's name, for what is kept: `bookings`. |
| `columns` | `ListColumn[]` | required | Every column there is. |
| `on` | `ListColumn[]` | required | The ones in sight. |

It takes no snippets.

```svelte
<ListColumns list="bookings" columns={data.list.columns} on={data.list.on} />
```

## `ListNarrow.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ListNarrow.svelte)

The Filter button of a long list: a fold with one box for each thing the list can be narrowed to, and its order. It is a
plain form in the address, so it works without JavaScript. What is chosen is drawn by `NarrowedBy`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `choices` | `NarrowChoice[]` | required | What the list can be narrowed to: lists to choose from, and days (`date`). |
| `sorts` | `Array<{ value: string; label: string }>` | `[]` | The orders to choose from, beside the usual one. |
| `sort` | `string` | `''` | The order now. |
| `by` | `string` | `'sort'` | What the address calls this list's order, where a page has more than one list. |

It takes no snippets.

```svelte
<ListNarrow choices={data.narrow} sorts={[{ value: 'due', label: 'Due back first' }]} sort={data.sort} />
```

## `ListTools.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ListTools.svelte)

The line over a list made with `List`: its search, its filters, its columns and its views with their counts. Under it,
what it is narrowed to and anything that couldn't be done. Everything in it is a link or a plain form.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | The list's name, for the columns this device keeps. |
| `list` | `ListAnswer` | required | The list, from `src/lib/server/booking-lists.ts`. |
| `views` | `Array<{ k: string; label: string }>` | required | Its views, in the order things move through. The first is the usual one. |
| `find` | `string` | required | What the search is for, for screen readers. |
| `hint` | `string` | required | What can be typed in it, shown while it is empty. |
| `around` | `Snippet<[Snippet]>` | none | For a list whose rows can be ticked: see below. |
| `view` | `string` | `'show'` | The name of the view in the address. |

Snippets: `around`, for a list whose rows can be ticked: it is handed the tools and puts them in `BulkBar`'s own bar.

```svelte
<ListTools name="bookings" list={data.list} views={[{ k: 'live', label: 'Current' }]} find="Find a rental" hint="A name or a number" />
```

## `LongMenu.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/LongMenu.svelte)

A menu that may be long (`menu.ts`). Past 40 choices it is one box: type in its top line and the choices open under it,
narrowed as you type; the only match is picked. What is chosen already stays in the list. It is a plain menu when short, and a whole one without
JavaScript.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | The menu's id. |
| `name` | `string` | required | Its name in the form. |
| `groups` | `MenuGroup[]` | required | The choices, in groups. A group without a label stands on its own. |
| `value` | `string \| number \| boolean \| null` | `''` | What is chosen. |
| `empty` | `string` | none | The first line, for nothing chosen ("Choose…"). Left out, the first choice stands. |
| `what` | `string` | required | What is chosen here, for the box's own name ("Find in gear"). |
| `search` | `boolean` | `false` | Show the box however few the choices. |
| `min` | `number` | `0` | With `search`: list nothing until this many letters are typed. |
| `required` | `boolean` | none | The form can't be sent without a choice. |
| `disabled` | `boolean` | none | It can't be changed. |
| `attrs` | `Record<string, unknown>` | `{}` | More attributes for the menu, such as those a `Field` hands out. |

It takes no snippets.

```svelte
<LongMenu id="model" name="model" groups={[{ options: [{ value: 1, label: 'Tripod' }] }]} what="models" empty="Choose…" />
```

## `Markdown.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/Markdown.svelte)

Draws a guide's blocks (`readMd` in src/lib/md.ts) as headings, text, lists, tables and code. Every piece is text or a
link: no HTML from the file reaches the page.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `blocks` | `MdBlock[]` | required | What to draw. |

It takes no snippets.

```svelte
<Markdown blocks={data.guide.blocks} />
```

## `ModelPictures.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ModelPictures.svelte)

The pictures of a model or kit model on its page: the main one first, Make main and Remove on each, finding one
on the web when a plugin can look, and the form to add one. Plain forms, so it works without JavaScript. The
server checks the permission; `pictureActions` answers the posts.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | The model's name, for what is searched and said. |
| `pictures` | `Pic[]` | required | Its pictures, the main one first. |
| `max` | `number` | required | The most it can have. |
| `from` | `string \| null` | `null` | Who can search from here (an installed plugin's search), or null. |
| `form` | `Answer \| null` | required | The page's answer. Only what is marked `pictures` is this section's. |

It takes no snippets.

```svelte
<ModelPictures name={m.name} pictures={data.pictures} max={data.maxPictures} from={data.searchFrom} {form} />
```

## `NarrowedBy.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/NarrowedBy.svelte)

What a list is narrowed to now: a small pill for each filter that is on, with a cross that takes that one off. Nothing
is drawn while no filter is on.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `choices` | `NarrowChoice[]` | required | The list's filters, from `gear-narrow.ts`. |

It takes no snippets.

```svelte
<NarrowedBy choices={data.narrow} />
```

## `NoticeList.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/NoticeList.svelte)

What several parts of the app want said about one record (a signature still to come, an unpaid invoice), on one tray: a
row each, with what to do about it at the right. Plugins' notices on a booking and on a person's page are drawn here,
whichever plugin they come from, so ten plugins with something to say are one list and not ten boxes.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `notices` | `Array<PluginNotice & { icon?: string; area?: AreaKey }>` | none | What is said, in the order it is shown. |
| `title` | `string` | none | The tray's heading, shown when there is more than one. |
| `headingId` | `string` | `'notices-h'` | The heading's id. |
| `act` | `boolean` | `true` | Whether what to do about it is offered. |
| `narrow` | `boolean` | `false` | In a side column: what to do stands under the words, as a link. |

It takes no snippets.

```svelte
<NoticeList title="Before anything else goes out" notices={data.notices} />
```

## `OpenHours.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/OpenHours.svelte)

Opening hours as a visitor reads them: open now or when next, the usual week with today marked, and closed days
coming up. The home page and any plugin's public page use it, so they look the same.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `hours` | `NonNullable<HomePart['hours']>` | required | The hours, as a plugin's `home` hook gives them. |
| `now` | `boolean` | `false` | Say "Open now" here too. Leave it out where the page has said it already. |

It takes no snippets.

```svelte
<OpenHours hours={h.hours} now />
```

## `OtherCodes.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/OtherCodes.svelte)

The other codes of an item or a kit, each with what it is when it is the number in a tag. A long number breaks
inside, so it never widens a phone's page. With none it says "Not set".

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `codes` | `Array<Pick<GearCode, 'code' \| 'kind'>>` | required | The codes and their kinds. |

It takes no snippets.

```svelte
<OtherCodes codes={[{ code: '04A2245B6C1D80', kind: 'nfc' }]} />
```

## `OverPage.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/OverPage.svelte)

A panel that opens over the page for one job, such as adding widgets, with its own Done. It is in the page's address, so
without JavaScript it stands in the page instead.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `title` | `string` | required | What the job is. |
| `done` | `string` | required | The address of the page without the panel. |

| Snippet | What goes in it |
| --- | --- |
| `children` | The panel's content. It scrolls inside the panel. |

```svelte
<OverPage title="Add a widget" done="/admin?edit=1">…</OverPage>
```

## `PaletteForm.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PaletteForm.svelte)

Settings → Colors. One main color makes the second and the third (either can be picked by hand), with a choice
of main buttons and a light tint for the grays. The preview shows light and dark: as saved without JavaScript,
and live with it, by the same sums as `/theme.css`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `palette` | `Palette` | required | The colors as saved. |
| `isAdmin` | `boolean` | required | This person may change them. |
| `form` | `{ which; saved; reset; errors }` | required | The page's answer. |

It takes no snippets.

```svelte
<PaletteForm palette={data.palette} isAdmin={data.isAdmin} {form} />
```

## `PaperLink.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PaperLink.svelte)

A link to a paper to print: the printer, the paper's name, and a tab of its own, so the page it was pressed on stays
where it was. A paper to send is a download instead: a plain link named “Download … (PDF)”.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `href` | `string` | required | The PDF. It has to open in the browser (`inline`), not download. |
| `label` | `string` | required | The paper's name: Pull list, Delivery note. |
| `of` | `string` | none | Whose it is, for a screen reader, where several stand in one list. |
| `class` | `string` | `'btn quiet'` | Classes of the link. |
| `icon` | `boolean` | `false` | Only the printer is drawn; the name is read out. |

It takes no snippets.

```svelte
<PaperLink href="/admin/bookings/12/list.pdf?kind=pull" label="Pull list" />
```

## `PasskeyButton.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PasskeyButton.svelte)

Asks the device for a passkey and posts the form it stands in with the answer. Drawn only where that can work.

| Prop | Type | Default | What it is |
|---|---|---|---|
| `what` | `'in' \| 'add'` | required | Sign in with one, or make a new one |
| `label` | `string` | required | The words on the button |
| `main` | `boolean` | `false` | The main button of its page |
| `without` | `string` | none | Said where the browser can’t |

Example:

```svelte
<form method="POST" action="?/passkey"><PasskeyButton what="in" label="Sign in with a passkey" /></form>
```

## `PictureForm.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PictureForm.svelte)

Adds a picture to a model or a kit model: search the web in a new tab and paste the picture back, drop one here,
or choose a file. With JavaScript it is made to fit and shown first. Without it, the file box and the link do
the job.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | What the picture is of. The web search starts with it. |
| `first` | `boolean` | required | It has no picture yet. |
| `left` | `number` | required | How many more it can have. |
| `mine` | `Kept \| null` | required | What was typed and what was wrong, after a post that failed. |

It takes no snippets.

```svelte
<PictureForm name="Tripod" first left={8} mine={null} />
```

## `PictureInput.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PictureInput.svelte)

A file box that takes pictures. With JavaScript, a photo too large to send is made smaller first, one at a time and the
right way up, and a kind of picture the server doesn't take is made a JPEG when this browser can read it. A PDF or
anything else is left alone. Without JavaScript it is an ordinary file box. Every other attribute goes on the box.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `accept` | `string` | `''` | The kinds it takes, as for any file box. Pictures are only touched when it names one. |
| `max` | `number` | `2097152` | The most bytes a picture may be when it is sent. |

It takes no snippets.

```svelte
<PictureInput id="photo" name="photo" accept="image/jpeg,image/png,image/webp" />
```

## `PluginSettingsForm.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PluginSettingsForm.svelte)

A plugin's settings: the fields it declares ([src/lib/plugin-api.md](/docs/developers/plugin-contract)), saved by the `settings` action under Settings →
Plugins. A secret is never shown, only whether one is set, with a tick to remove it.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | The plugin's id. |
| `name` | `string` | required | Its name, for the button and the messages. |
| `fields` | `Fl[]` | required | The fields it declares. |
| `values` | `Record<string, unknown>` | required | What is saved now. |
| `action` | `string` | `'?/settings'` | Where the form posts. |
| `error` | `{ field: string; message: string }` | none | What was refused, said beside its box. |

It takes no snippets.

```svelte
<PluginSettingsForm id={p.id} name={p.name} fields={p.fields} values={p.values} />
```

## `PublicPage.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/PublicPage.svelte)

A plugin's page as anybody sees it, with what search engines and link previews read about it. It draws the
plugin's own Svelte page when it has one, and its blocks when it hasn't. The long address and the short one both
use it.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `data` | `PageData` | required | What `loadPublic` gave. |
| `form` | `ActionData` | required | The answer to the last post. |
| `drawer` | `boolean` | `false` | It is slid in over another page, whose head stays: the plugin's page is told, and draws itself narrow. |

It takes no snippets.

```svelte
<PublicPage {data} {form} />
```

## `RecordFields.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/RecordFields.svelte)

The fields an administrator or a plugin adds to a record, drawn inside the record's own form and saved with it.
Custom fields are one group, each plugin's another. A field only administrators change is shown to others, not
offered.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `fields` | `FieldView[]` | required | The fields, with their values and whether this person may change them. |
| `errors` | `Record<string, string>` | `{}` | An error for each field that is wrong. |
| `values` | `Record<string, string>` | `{}` | What was typed, after a post that failed. |

It takes no snippets.

```svelte
<RecordFields fields={data.fields} errors={form?.errors ?? {}} values={form?.values ?? {}} />
```

## `RecordParts.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/RecordParts.svelte)

What switched-on plugins know about one record, on the record's own page (the `recordParts` hook, [src/lib/plugin-api.md](/docs/developers/plugin-contract)): a tray
for each, with its facts and short forms. A form presses an action of the plugin's own page, and the answer is shown here.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `parts` | `PartShown[]` | none | The parts, from `recordParts` in `$lib/server/plugins`. |
| `form` | `unknown` | `null` | The page's answer to the last post: a part reads only its own. |

It takes no snippets. The page needs the `part` action of `$lib/server/record-part`.

```svelte
<RecordParts parts={data.parts} {form} />
```

## `ScanBox.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ScanBox.svelte)

A box for a scanner that types the code and presses Enter. It works as a plain post. With JavaScript the code is
taken at Enter and the box cleared at once, so the next label can arrive while this one is still being answered.

Scans are sent one after another, in the order they came, and the last few answers stay on screen, so a refusal
isn't wiped by the next answer. A refusal may offer the next step as a button ("Add Action camera and check it
out").

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `action` | `string` | required | Where a scan is posted. |
| `id` | `string` | required | The box's id. |
| `label` | `string` | required | The words above it. |
| `button` | `string` | required | The button's word. |
| `result` | `Result` | required | The page's last answer. |
| `hint` | `string` | none | A line that helps. |
| `focus` | `boolean` | `true` | Put the keyboard in the box when the page opens. |
| `quiet` | `boolean` | `false` | Draw the button as a quiet one. |
| `next` | `{ text: string; href: string; label: string } \| null` | none | A link shown after a good scan, for what usually comes next. |
| `onanswer` | `(a: NonNullable<Result>) => void` | none | Called with every answer. |
| `addAction` | `string` | none | Where the button under a refusal posts the code. |
| `countAction` | `string` | none | Where "how many came back" is posted, for counted stock's label. |

It takes no snippets.

```svelte
<ScanBox action="?/scan" id="code" label="Scan a label" button="Scan" result={form?.result} />
```

## `ScanWays.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ScanWays.svelte)

The ways to scan that installed plugins add, as buttons beside a scan box (Tags: hold a phone to a tag). The
code of each one is fetched after the page has opened, and only where its plugin is installed.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `onscan` | `(raw: string) => void` | required | Called with what was read. |

It takes no snippets.

```svelte
<ScanWays onscan={(raw) => take(raw)} />
```

## `SentEmails.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/SentEmails.svelte)

Emails that went, or are waiting to go: what each said it was about, when, who to and what became of it. Never the
words of one. On a booking's and a person's page; Settings → Email has the same list with a button beside each.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `emails` | `Sent[]` | required | The emails, newest first, from `emailsAbout` or `recentEmail`. |
| `to` | `boolean` | `true` | Say who each went to. Off where everything went to one person. |
| `after` | `Snippet<[Sent]>` | none | Drawn after each: a button, say. |
| `more` | `More` | none | With a `ShowMore` below: how much of the list this is, so a press lands on the first new one. |

```svelte
<SentEmails emails={data.emails} />
```

## `ShowMore.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ShowMore.svelte)

Under a long list: how much of it is shown, and a press for the next rows (`more.ts`). It is a plain link, so it
works without JavaScript. With it the new rows join the list in place, ticks stay, the page doesn't move, and
the keyboard goes to the first new row.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `more` | `More` | required | How much is shown and how much there is, from `moreOf` or `cut` on the server. |
| `many` | `string` | required | What the list holds, in the plural ("rentals"). |

It takes no snippets.

```svelte
<ShowMore more={data.more} many="rentals" />
```

## `SidePage.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/SidePage.svelte)

A plugin's public page, slid in over the page somebody is on: a cart while they still look around. `openSide` and
`sideways` in `$lib/side-page` open it, and the layout draws it. The plugin's component gets `drawer`, to draw itself
narrow. Its forms are sent from here, and the page under it follows what they change.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `side` | `Side` | required | The page's address and what stands on top of it. |

It takes no snippets.

```svelte
{#if page.state.side}<SidePage side={page.state.side} />{/if}
```

## `SortHead.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/SortHead.svelte)

A column's heading that sorts the list by it: once, once more for the other way round, and a third time to put it back.
It is a plain link. The heading's own cell says which way it is sorted, with `aria-sort={sortedAs(data.sort, 'code')}`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `by` | `string` | required | The column's name in the address (`sort=code`). |
| `sort` | `string` | required | How the list is sorted now. |
| `name` | `string` | `'sort'` | What the address calls this list's order, where a page has more than one list. |
| `people` | `boolean` | `false` | People's names are in it: beside the words is a link to sort by last name, and back to first. |
| `children` | `Snippet` | required | The heading's words. |

Snippets: `children`.

```svelte
<th aria-sort={sortedAs(data.sort, 'code')}><SortHead by="code" sort={data.sort}>Code</SortHead></th>
```

## `ThemePicker.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ThemePicker.svelte)

Light, dark or the device's own, for this device: a plain form, so it works without JavaScript; with it, choosing is
enough. It stands on Your account for the staff, and in the footer of a page for anyone else.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `scheme` | `string` | required | What this device has now: `device`, `light` or `dark`. |
| `next` | `string` | required | The page to come back to. |

It takes no snippets.

```svelte
<ThemePicker scheme={data.scheme} next="/admin/me" />
```

## `TickAll.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/TickAll.svelte)

The tick in the header of a list with a bulk bar: it ticks every row shown. It is drawn only with JavaScript,
since it does nothing without it.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `form` | `string` | required | The id of the bulk bar's form. |
| `what` | `string` | required | What it ticks, for screen readers ("every model shown"). |

It takes no snippets.

```svelte
<TickAll form="bulk" what="every model shown" />
```

## `WidgetBody.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/WidgetBody.svelte)

What a widget on Home shows: its figures, lists, chart or words, drawn from plain data, so a plugin's widget looks like
the app's own.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `body` | `Shown` | required | What there is to show (`WidgetBody` in `src/lib/plugin-api.ts`). |
| `title` | `string` | required | The widget's title: a chart's file is named after it. |
| `preview` | `boolean` | `false` | A look at it before it is added: nothing in it can be pressed. |

It takes no snippets.

```svelte
<WidgetBody title="Out now" body={{ number: { value: 7, hint: 'on 2 rentals' } }} />
```

## `ZoneSelect.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ZoneSelect.svelte)

The program's time zone, grouped by region, so the list isn't 400 names in one run.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | The menu's id. |
| `name` | `string` | `'time_zone'` | Its name in the form. |
| `value` | `string` | required | The zone chosen now. |
| `guess` | `boolean` | `false` | Pick the browser's own zone once the page loads, for a new program. Without JavaScript the server's stands. |
| `disabled` | `boolean` | `false` | It can't be changed. |
| `attrs` | `Record<string, unknown>` | `{}` | More attributes for the menu, such as those a `Field` hands out. |

It takes no snippets.

```svelte
<ZoneSelect id="time_zone" value={data.timeZone} guess />
```

## `ui/Card.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Card.svelte)

A panel. Its padding and the gap below come from the density tokens, so a page sets neither. Other attributes go
on the panel. To style one from the page, aim at it with `:global(.your-class)`.

When the heading needs markup of its own, leave `title` out, write the heading as the first child and pass its
id as `labelledby`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `title` | `string` | none | The heading. |
| `headingId` | `string` | none | The heading's id. Made from the title when left out. |
| `labelledby` | `string` | none | The id of a heading you write yourself. |
| `level` | `2 \| 3` | `2` | The heading's level. |
| `tone` | `'plain' \| 'danger'` | `'plain'` | `danger` for a panel where something is taken away. |
| `weight` | `'main' \| 'normal' \| 'quiet'` | `'normal'` | How much it matters on its page: `main` is the one task the page is for (at most one), `quiet` is side information that steps back. |
| `icon` | `string` | none | An icon tile before the heading. Where the trays on a page are of different kinds (a record, Home), never on a form of settings. |
| `area` | `AreaKey` | none | Whose color the tile wears: the area its things belong to. |
| `tile` | `'warn'` | none | The tile in the color of something to look at. |
| `as` | `'section' \| 'article' \| 'aside' \| 'div' \| 'li'` | `'section'` | The element, for a card that is a list item, an article or an aside. |
| `class` | `string` | `''` | Extra classes on the panel. |
| `action` | `Snippet` | none | Buttons on the right of the heading. |
| `children` | `Snippet` | required | What is in the panel. |

Snippets: `action`, `children`.

```svelte
<Card headingId="hours-h" title="Hours"><p>Open until 5.</p></Card>
```

## `ui/CategoryTag.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/CategoryTag.svelte)

A gear category's name in its tint (`Tag`). It says which group a thing is in, never its state, so it has square corners and
is no pill. The word always shows; the color only helps the eye find the same group again.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | The category. |

It takes no snippets.

```svelte
<CategoryTag name="Cameras" />
```

## `ui/ChoiceList.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/ChoiceList.svelte)

A list of radio choices, each a bold name with a line under it that says what it does. Put it inside a `Field`
with a `legend`. The whole label can be pressed, 44 px high.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | The name in the form. |
| `choices` | `Choice[]` | required | The choices: `value`, `label`, and maybe a `hint`, `disabled` or a `class`. A class lets a page show a choice only together with another, by a `:has()` rule and no JavaScript. |
| `checked` | `string` | `''` | The choice to start with. After a post that failed, what was sent. |
| `idPrefix` | `string` | none | Gives each choice the id `<idPrefix>_<value>`, so a page or a test can point at one. |
| `describedby` | `string` | none | The id of text that explains the choices. |

It takes no snippets.

```svelte
<Field legend="How did it come back?">
  <ChoiceList name="condition" idPrefix="condition" choices={[{ value: 'ok', label: 'Everything is fine' }, { value: 'issues', label: 'Something is wrong', hint: 'Say what in the note' }]} />
</Field>
```

## `ui/ConfirmDialog.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/ConfirmDialog.svelte)

The one way to ask before something that can't be undone. It is the browser's own `<dialog>`: the focus stays in
it and Escape closes it.

- With `trigger` it draws the button that opens it. Without JavaScript that button posts the form at once, so
  the action still works.
- With `bind:open` and no trigger, the page opens it.
- With `form` the dialog has no form of its own. Its button sends that form on the page, so what was typed there
  goes with it.
- With `onconfirm` nothing is posted: the button calls it and closes the dialog. It draws no form then, so it
  can sit inside another one.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `action` | `string` | `''` | Where the form posts. |
| `onconfirm` | `() => void` | none | Called when it is confirmed, in place of a post. |
| `title` | `string` | required | The question. |
| `trigger` | `string` | none | The words on the button that opens it. |
| `triggerLabel` | `string` | none | That button's name for screen readers, when its word is short ("Remove: Sam Rivera, Tue 9:00 am"). |
| `open` (can be bound) | `boolean` | `false` | Bind it to open the dialog from the page. |
| `confirm` | `string` | `'Confirm'` | The word on the button that does it. |
| `cancel` | `string` | `'Cancel'` | The word on the button that doesn't. |
| `danger` | `boolean` | `true` | Draw the button in red. |
| `small` | `boolean` | `false` | A small trigger. |
| `quiet` | `boolean` | `false` | An outlined trigger, for an action that isn't the row's main one. |
| `enhance` | `boolean` | `false` | Send the form without loading the whole page. |
| `children` | `Snippet` | none | What will happen, in a sentence. |
| `fields` | `Snippet` | none | The hidden inputs the action needs. |
| `form` | `string` | none | The id of a form on the page to send. |
| `name` | `string` | none | With `form`: the name sent with it. |
| `value` | `string` | none | With `form`: the value sent with it. |

Snippets: `children`, `fields`.

```svelte
<ConfirmDialog action="?/remove" title="Remove this location?" trigger="Remove">
  <p>Its items stay, without a location.</p>
  {#snippet fields()}<input type="hidden" name="id" value={l.id} />{/snippet}
</ConfirmDialog>
```

## `ui/EmptyState.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/EmptyState.svelte)

What stands where content would be when there is none: a boxed message with a title, a line of help and one
thing to do next.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `title` | `string` | none | The message in a few words. |
| `inline` | `boolean` | `false` | One quiet line inside a card ("No repairs yet."). |
| `plain` | `boolean` | `false` | The same without the box, inside a panel that has one. |
| `class` | `string` | none | Extra classes on the outside. |
| `children` | `Snippet` | none | The line of help. |
| `action` | `Snippet` | none | The one thing to do next. |

Snippets: `children`, `action`.

```svelte
<EmptyState title="No models yet">
  Add one, or bring in a sheet.
  {#snippet action()}<a class="btn" href="/admin/sheets">Bring in a sheet</a>{/snippet}
</EmptyState>
```

## `ui/Fact.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Fact.svelte)

One label and its value inside a `FactGrid`, for a value that needs a link or other markup.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `label` | `string` | required | What it is. |
| `class` | `ClassValue` | none | Extra classes on the pair. |
| `children` | `Snippet` | required | The value. |

Snippets: `children`.

```svelte
<FactGrid><Fact label="Kind"><a href="/admin/kits/models/3">Camera kit</a></Fact></FactGrid>
```

## `ui/FactGrid.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/FactGrid.svelte)

Labels and their values, the facts on a detail page. A long value without a space, such as an email address,
takes the whole width on a phone, so it doesn't break in the middle of a word.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `facts` | `Item[]` | `[]` | Plain facts. A line break in a value starts a new line (an address). `mono` is for codes, `href` makes the value a link, `flagged` marks one that needs a look, `row` gives it a row of its own. |
| `wide` | `boolean` | `false` | Wider tiles, so a page with many facts wraps into two or three rows and doesn't squeeze narrow columns. |
| `class` | `string` | `''` | Extra classes on the list. |
| `children` | `Snippet` | none | `Fact`s, for values with markup. |

Snippets: `children`.

```svelte
<FactGrid facts={[{ label: 'Serial number', value: 'SN-0001', mono: true }]} />
```

## `ui/Field.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Field.svelte)

A control with its label, a hint and its error. An error summary links to `#<id>`; the hint's id is `<id>-hint`
and the error's `<id>-error`. A long hint goes behind an ⓘ.

Pass the control as the `control` snippet and spread what it is handed, or as children when the control sets its
own `id`, `aria-describedby` and `aria-invalid`.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | `''` | The control's id. |
| `label` | `string \| Snippet` | none | The words above it. |
| `legend` | `string` | none | In place of `label`: makes a group of tick boxes or choices, with this as its name. |
| `hint` | `string` | none | A line that helps to fill it in. |
| `hintAfter` | `boolean` | `false` | Put the hint under the control. |
| `keepHint` | `boolean` | `false` | Keep a long hint on the page: a rule somebody needs while typing. |
| `error` | `string \| null \| false` | none | What is wrong. `false` and null are no error. |
| `optional` | `boolean` | `false` | Say "Optional." beside the label. |
| `class` | `string` | `''` | Extra classes on the outside. |
| `labelClass` | `string` | none | Extra classes on the label. |
| `control` | `Snippet<[Attrs]>` | none | The control, handed its id and the two ARIA attributes. |
| `children` | `Snippet` | none | The control, when it sets those itself. |

Snippets: `label`, `control`, `children`.

```svelte
<Field id="name" label="Name" hint="As on your ID" error={errors.name}>
  {#snippet control(a)}<input name="name" {...a} />{/snippet}
</Field>
```

## `ui/Fold.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Fold.svelte)

A section that folds to one line: a `<details>` that looks like a card, with the heading and a short note on it
("3 sent"), so a full page reads as a list of headings. It works without JavaScript, and a link to its id or its
heading's id opens it.

`open` only opens: a fold somebody opened is never shut by the page. Open it when it holds an error, the answer
to a post, or something typed. Don't use `bind:open`: a click before the page's script has loaded would be
undone.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | none | The fold's id. |
| `title` | `string` | required | The heading. |
| `headingId` | `string` | none | The heading's id. |
| `note` | `string` | none | A few words on the right: a count, or what it needs. |
| `noteTone` | `'ok' \| 'warn' \| 'danger' \| 'info'` | none | Draw the note as a badge of this tone, so a fold that differs stands out. |
| `open` | `boolean` | `false` | Open it. |
| `force` | `boolean` | `false` | The same as `open`: opens it whenever this turns true. |
| `remember` | `boolean` | `false` | With an `id`: keep what somebody last did with it on that device, unless the page opens it. |
| `badge` | `Snippet` | none | A badge in place of `note`. |
| `tone` | `'plain' \| 'quiet' \| 'danger'` | `'plain'` | `quiet` for a section that matters less, `danger` for one that takes something away. |
| `level` | `2 \| 3 \| 4` | `2` | The heading's level. |
| `variant` | `'summary' \| 'show'` | `'summary'` | `summary` makes the heading the thing to press. `show` keeps the heading outside, with a "Show" and "Hide" control under it, for pages that borrowers see: some screen readers don't read a heading inside a summary as one. |
| `class` | `string` | `''` | Extra classes on the outside. |
| `children` | `Snippet` | required | What is in the fold. |

Snippets: `badge`, `children`.

```svelte
<Fold title="Past repairs" note="3" open={!!form?.errors}><p>…</p></Fold>
```

## `ui/Notice.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Notice.svelte)

A message in the page: "Saved.", a warning, an error. Other attributes go on the box. Pass `role="status"` or
`role="alert"` when it appears without the focus going to it.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `tone` | `string` | `''` | `ok`, `info`, `warn` or `error`. `danger` is another word for `error`. |
| `title` | `string` | none | A bold first line. |
| `focus` | `boolean` | `false` | Move the focus here when it appears. Use it for the answer to a post, so somebody with a keyboard or a screen reader lands on it. |
| `pulse` | `boolean` | `false` | A short pulse when it appears, for answers at the counter. |
| `class` | `string` | `''` | Extra classes on the box. |
| `children` | `Snippet` | required | The message. |

Snippets: `children`.

```svelte
<Notice tone="ok" focus>Saved.</Notice>
```

## `ui/PageHeader.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/PageHeader.svelte)

The top of a page: where it sits and its title on the left, its actions on the right, and a line about the page
under the bar. Every page uses it, so none writes this markup itself.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `title` | `string` | none | The title. |
| `heading` | `Snippet` | none | The title with markup, in place of `title`. |
| `eyebrowClass` | `string` | none | Extra classes on the `context` line. |
| `context` | `Snippet` | none | Markup that says where you are, above the title. |
| `back` | `Link` | none | One link back. |
| `crumbs` | `Link[]` | none | The pages above this one, each a link. |
| `trail` | `Snippet` | none | Crumbs with markup, in place of `crumbs`. |
| `crumbsClass` | `string` | none | Extra classes on the crumbs. |
| `subtitle` | `string` | none | A line about the page, under the bar. |
| `sub` | `Snippet` | none | That line with markup. |
| `status` | `Snippet` | none | A badge beside the title. |
| `actions` | `Snippet` | none | Buttons on the right, with one main button at most. |
| `class` | `string` | none | Extra classes on the header. |

Snippets: `heading`, `context`, `trail`, `sub`, `status`, `actions`.

```svelte
<PageHeader title="Tripod" back={{ href: '/admin/models', label: 'Models' }}>
  {#snippet actions()}<a class="btn" href="/admin/bookings/new">New booking</a>{/snippet}
</PageHeader>
```

## `ui/StatusBadge.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/StatusBadge.svelte)

A state as a pill. The words always show, so it never depends on color alone. Give it a booking's or an item's
`status` and it picks the words and the color (`STATUS_TONES` in `$lib/format`); gear in service is quiet words, no pill. For anything else give it a tone and words of your own.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `status` | `string` | none | A state such as `out` or `in_service`. |
| `label` | `string` | none | Other words for that state. |
| `tone` | `string` | none | The color: `ok`, `warn`, `danger`, `info` and the names `blue`, `teal`, `violet`, `pink`, `gold`. |
| `ok` | `boolean` | `false` | The tone `ok`, when true. |
| `warn` | `boolean` | `false` | The tone `warn`, when true. |
| `danger` | `boolean` | `false` | The tone `danger`, when true. |
| `info` | `boolean` | `false` | The tone `info`, when true. |
| `as` | `'span' \| 'p'` | `'span'` | `p` when it stands on a line of its own. |
| `class` | `string` | `''` | Extra classes. |
| `children` | `Snippet` | none | The words, in place of a label. |

Snippets: `children`.

```svelte
<StatusBadge status="overdue" /> <StatusBadge tone="warn">Email pending</StatusBadge>
```

## `ui/Tabs.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Tabs.svelte)

Tabs that are links. The tab is in the page's address, so they work without JavaScript and can be bookmarked. On
a phone the row scrolls sideways and brings the current one into view.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `tabs` | `Tab[]` | required | The tabs, with a count or a badge if you like. |
| `current` | `string` | none | The address of the tab this page is on, unless one of the tabs says `current` itself. |
| `label` | `string` | required | What the tabs are for, for screen readers. |
| `variant` | `'underline' \| 'chips' \| 'bar' \| 'filter'` | `'underline'` | `underline` for sections of a page, `chips` for saved views of one list, `bar` for the quiet row under a flat list's header, `filter` for states with their counts beside a search. |

It takes no snippets.

```svelte
<Tabs label="Bookings" variant="chips" tabs={[{ href: '?show=out', label: 'Out', count: 12, current: true }]} />
```

## `ui/Tag.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Tag.svelte)

Which group a thing is in (a category, a class, a company, a project), as a small tag in that group's own color. The
same name has the same color on every page. It is never a state: that is `StatusBadge`, a round pill. The word always
shows; the color only helps the eye find the same group again.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `name` | `string` | required | The group's name. |

It takes no snippets.

```svelte
<Tag name="Video Production 1" />
```

## `ui/Thumb.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Thumb.svelte)

A row's small picture on a list, 48 × 36: the gear's main picture or, when it has none, its category's tint with
an icon. It is decoration: the row's name says what it is.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `picture` | `{ src: string } \| null` | none | The picture. |
| `category` | `string \| null` | `null` | The category, for the tint. |
| `kit` | `boolean` | `false` | Draw a box in place of a camera. |
| `dense` | `boolean` | `false` | 40 × 28 on a desk screen, for a flat list's lower rows. |

It takes no snippets.

```svelte
<Thumb picture={data.pictures[m.id]} category={m.category} />
```

## `ui/Tip.svelte`

[Source](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/src/lib/components/ui/Tip.svelte)

An ⓘ beside a label that opens a longer hint in a small bubble. It is the browser's own popover, so it opens
without JavaScript and closes on Escape or a press elsewhere. The text keeps the hint's id, so the field reads
it out even while the bubble is closed.

| Prop | Type | Default | What it is |
| --- | --- | --- | --- |
| `id` | `string` | required | The field's id. The hint gets `<id>-hint`. |
| `text` | `string` | required | The hint. |

It takes no snippets.

```svelte
<Tip id="deposit" text="Taken when the gear is booked." />
```
