---
title: "Options still missing"
description: "The options each plugin still lacks, and those that were added."
---

A plugin can do its main job and still miss the options that fit it to a program: who decides, who is told, what a
form asks, and which records carry its data. This list comes from reading each plugin's settings, permissions and
record fields (December 2026). Use it to pick the next work. When a gap is closed, move it to **Done** with the
version.

How to read it:

- **Who decides**: an approval held by "administrators" only, where a role should be able to hold it (a named
  permission, like `productions.approve`).
- **Who is told**: something happens and nobody is emailed or alerted outside the app.
- **What it asks**: fixed form fields where a program needs its own questions or required details.
- **On the records**: per-model, per-item or per-person data kept in the plugin's own table. It belongs in the core's
  record fields, so it shows on the record's page, in bulk edit, and as a spreadsheet column ([Spreadsheets](/docs/reference/spreadsheet-columns)).

## Done

| Plugin | What was added | Version |
|---|---|---|
| Productions | Who is told when one is sent; the sender is emailed the decision; required dates and "what it is"; up to 12 extra questions (a trailing `*` makes one required); an **Approve productions** permission for any role; an approver's own production can wait for a second person | 0.5.1 |
| Maintenance flags | Service intervals moved to two fields on each model (`service_checkouts`, `service_days`): on the model's page and in the models spreadsheet | 0.5.1 |
| Class rosters (new) | Group from class, as a setting | 0.5.1 |
| Microsoft Teams alerts (new) | The same choice of events as Slack alerts | 0.5.1 |
| Insurance certificates | The coverage a model or kit model needs, a floor whatever it is worth: a field (`min_coverage`, Coverage needed) on its page, the bulk bar and the sheets | 0.18.0 |
| Holds and strikes | A return recorded at its real earlier time takes back a late strike that wasn't one, and lifts the hold those points placed | 0.23.0 |
| Storefront | What is on the shop is a field (`online`, On the shop, on until somebody unticks it) on each model and kit model: its page, the bulk bar and the sheets; the shop's words and picture stay on the Storefront page | 0.18.0 |

## Open

What a real counter still needs, wherever it ends up, is in [lessons](/docs/developers/lessons): settling lost gear, shift notes, the
end of a term.

| Plugin | Gap | Kind | Size |
|---|---|---|---|
| Room bookings | Only administrators approve, and nobody is emailed when a request comes in. Needs a `rooms.approve` permission and a "who is told" setting, plus per-room rules (who may book it, longest booking). | Who decides, who is told | M |
| Equipment handoff | Only administrators approve. Needs a `handoff.approve` permission, and an email to both borrowers when it is approved. | Who decides, who is told | S |
| Certifications | Which gear needs which certification is kept in the plugin's table. It should be a field on the model, so the models spreadsheet can set it. Expiry reminders are not sent. | On the records, who is told | M |
| Insurance certificates | Only the expiry reminder emails anyone. | Who is told | S |
| Holds and strikes | Strike weights are fixed per program; there is no per-group setting (stricter for first-years). Nobody is told when a hold starts except on the person's page. | Who is told | S |
| Waitlist | No setting for how many people may wait. | What it asks | S |
| Incidents and repairs | No required fields (cost, photos), and nobody is emailed when one is opened. | What it asks, who is told | S |
| Inventory audits | No schedule ("audit cameras every term") and no one is told about missing items when an audit closes. | Who is told | S |
| Checkout agreement / User agreement | One agreement text for everyone; groups (a class, a rental customer) can't have their own. | What it asks | M |
| Projects and jobs | Statuses and types are settable. Missing: required fields per type, and who is told when a status changes. | What it asks, who is told | M |
| Supply (subrentals) | A model's usual supplier and cost aren't kept on the model. | On the records | S |
| Lab check in | Lab rules are text only. Needs required questions at check in (what project, which course), like Productions now has. | What it asks | S |
| Time tracking / Staffing | No overtime limit per person, and no one is told about a missed shift. | Who is told | S |
| Reminders | Times are per program. A per-group override (rental customers get 48 hours, students 24) is missing. | What it asks | M |
| Class rosters | One group per person (the last class imported). Classes don't drive rules by themselves, and there is no link to a school system. | On the records | M |
| Bookings, all plugins | No plugin can add a field to a booking: `booking` isn't a record kind yet, so plugin data about a booking (a production number, a project, a purpose) isn't in the bookings spreadsheet. The core needs `booking` in `RECORD_KINDS`, fields on the booking page and form, and columns on the bookings sheet (import adds only, so a field is set when a booking comes in). | On the records | L |

Plugins with nothing missing that we could find: Quick checkout, Walk-in, Borrowing limits, Opening hours, Calendar,
the email senders, Stripe, PayPal, Google and Microsoft sign-in, Webhooks, API, Notifications, Dashboards, Insights,
Label stocks, Counter screen, Slack and Teams alerts, Terms, CRM, Customer portal, Kiosks, AI booking helper, Student
workers.

## Checks that keep it true

- `tests/unit/plugin-sheet-columns.test.ts`: every installed plugin's record fields are columns of their spreadsheets,
  and leave when it is uninstalled.
- `tests/unit/plugin-outcomes-doc.test.ts`: every plugin has a part in [What each plugin delivers](/docs/developers/notes/plugin-outcomes).
