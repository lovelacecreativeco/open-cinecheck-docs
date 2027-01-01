---
title: Made to be extended
description: "The rules the code keeps, and where to go for each kind of change."
---

Every program that runs CineCheck will want something it doesn't do, and somebody will want to change what it does.
So one question comes before any other when something is built here:

> **When the next person wants this to be different, what do they have to touch?**

The best answer is a setting. Then a plugin. Then one file. "Several places in the core" means it isn't finished.

## The rules

1. **A seam before a special case.** The core never asks for one plugin by name. It asks every installed plugin the
   same question (a hook, or a member of `Plugin`) and works with the answers, none included. If a feature needs a
   question that doesn't exist, add the question first, then have the first plugin answer it.
2. **One place says it.** A list, a rule or a shape is written once, and everything else is made from it. The API's
   route table is the example: the addresses, the OpenAPI document, the assistant's tools and the scopes all come from
   the one row.
3. **A new way in uses the same rules.** A page, the API, an assistant, a kiosk and a phone app all book, check out and
   check in through the same functions. None has a rule of its own, so changing a rule changes it everywhere.
4. **What others build on only grows.** An address, a field, a hook or a block, once released, keeps its name and its
   meaning. New things are added beside it, and are optional. `tests/unit/api-contract.test.ts` holds the API to this.
5. **Words, choices and looks are data.** A program changes its words, its colors, its fields, its documents and its
   roles on a page. If it needs code, a setting is missing.
6. **Off leaves nothing behind, and on again brings it back.** A plugin that is uninstalled adds nothing to any page,
   menu or address, and its records wait for it.
7. **A feature goes where somebody already is.** What is known about a record is shown and changed on the record, and for many
   at once in its list. A page of its own is for what belongs to no record.
8. **A list is made once.** Every table sorts by each column, filters and shows the columns somebody chose, a plugin's too, because one
   place does it. A new list uses it, and adds none of its own.
9. **Say how far there is to go.** Where the core still names a plugin, `tests/unit/made-to-change.test.ts` lists the
   file and why. That list may only get shorter.

## Before building something

- Could a setting do it? A field an administrator adds? A set of words?
- Is it core? The test in [What is core, what is a plugin](/docs/developers/core-and-plugins) decides. If it isn't, it is a plugin.
- Which question would the core ask, and would a second, different plugin be able to answer it?
- Can another program do it too? If a person can do it on a page, it has an address in the API, or the docs say why not.
- What happens with it switched off, and with nobody answering?
- What would somebody need to read to change it next year? If it is more than one file and one page here, say so there.

## I want to change…

| I want to… | Use | Read |
|---|---|---|
| Call things by our own names | Settings → Wording | [Set-up guide](/docs/settings/setup-guide) |
| Keep something more about gear or people | Settings → Custom fields | [What is core, what is a plugin](/docs/developers/core-and-plugins) |
| Decide who may do what | Settings → Roles, and a plugin's own `permissions` | [Roles](/docs/settings/roles) |
| Add pages, tables or a menu link | A plugin: `pages`, `migrations`, `menu` | [The plugin contract](/docs/developers/plugin-contract) |
| Refuse or hold a booking or a check-out | The hooks `beforeBooking` and `beforeCheckout` | [The plugin contract](/docs/developers/plugin-contract) |
| Send something other than our emails | An automatic email's event, or the `autoEmail` hook | [The plugin contract](/docs/developers/plugin-contract#automatic-emails) |
| Do something after gear moves | `afterCheckout`, `afterCheckin`, or an event for Webhooks | [The plugin contract](/docs/developers/plugin-contract) |
| Scan another way (a phone's tag reader, a scale) | `scanWay`, a button at every scan box | [The plugin contract](/docs/developers/plugin-contract#another-way-to-scan-scanway) |
| Work with another kind of RFID reader | One entry in `src/plugins/tags/readers.ts` | [Tags (NFC and RFID)](/docs/plugins/tags) |
| Look for pictures of gear somewhere else | `pictureSearch`, or one entry in `src/plugins/picture-search/sources.ts` | [Picture search](/docs/plugins/picture-search) |
| Put a button on an item's or a kit's page | `recordLinks` | [The plugin contract](/docs/developers/plugin-contract) |
| Put a button on any other record's page: a person's, an invoice's, one of another plugin's | `aboutLinks` | [The plugin contract](/docs/developers/plugin-contract) |
| Offer something for a whole list on Home, like everybody who is late | `listLinks` | [The plugin contract](/docs/developers/plugin-contract) |
| Put a column on Bookings and Who has what | `bookingColumns` | [The plugin contract](/docs/developers/plugin-contract#columns-on-lists) |
| Let Find know what your plugin has | `find` | [The plugin contract](/docs/developers/plugin-contract) |
| Build a shop website of your own | The API with a website key | [A shop on your own website](/docs/developers/shop-api) |
| Let a visitor to somebody's website call your plugin's address | `visitor` on the route | [The plugin contract](/docs/developers/plugin-contract#adding-to-the-api) |
| Let other plugins put buttons on your page | `record` on the page | [The plugin contract](/docs/developers/plugin-contract) |
| Offer something when gear isn’t free | `notFree` | [The plugin contract](/docs/developers/plugin-contract) |
| Put a button under an answer at Scan | `scanLinks` | [The plugin contract](/docs/developers/plugin-contract) |
| Stop a tag's number from checking gear out or in by itself | `beforeScan` | [The plugin contract](/docs/developers/plugin-contract) |
| Show something on staff's Home | `homeWidgets` | [A widget or a figure of your own](/docs/developers/your-own-widget-or-figure#a-widget-of-your-own) |
| Count something in reports, dashboards and alerts | `figures`, `dimensions` and `reports` | [A widget or a figure of your own](/docs/developers/your-own-widget-or-figure#a-figure-of-your-own) |
| Add to the home page or its menu | `home`, `siteMenu` and `addresses` | [Home page](/docs/settings/home-page) |
| Take payments or send email another way | A payment or email provider plugin | [The plugin contract](/docs/developers/plugin-contract) |
| Let another program or a phone app in | The API plugin | [The REST API](/docs/developers/api) |
| Give a plugin's records an address in the API | `apiRoutes`, with `apiSchemas` and `apiScopes` | [The plugin contract](/docs/developers/plugin-contract#adding-to-the-api) |
| Let one plugin use another | `provides`, called through `ctx.core.use` | [The plugin contract](/docs/developers/plugin-contract) |
| Change what comes ready when a program starts | The sets in `src/lib/plugin-sets.ts` | [Who each plugin is for](/docs/plugins) |
| Write a plugin without building the app | One `.mjs` file | [The plugin contract](/docs/developers/plugin-contract#write-your-own) |

Nothing here fits? That is a missing seam: say what you wanted to change, and add the question to `Plugin` before the
answer.
