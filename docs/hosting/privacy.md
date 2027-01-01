---
title: What it keeps about people
description: "What the app and each plugin store, who sees it, and how to answer a request."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/privacy.md
---

CineCheck is run by the program that installs it, on its own server. Nothing is sent to us. This page says what
the app keeps about people, and who on staff sees it, so the program can write its own notice.

## The core

- **Borrowers:** name, email, phone, a group (class, team or year) and staff notes, with their bookings, what
  went out and came back, and when.
- **Student IDs** (a school, or Class rosters): never readable. A keyed hash made with the server's key (`SECRET_KEY`,
  or its own `secret.key` file, which a backup leaves out), to match a roster row or a typed ID, and the end of the ID to show (none of an ID under 6 characters). Student workers
  keeps a worker's ID the same way. See [student-ids.md](/docs/hosting/student-ids).
- **Staff:** name, email, role and a password hash, and a hash of a link to choose one while it waits, at most three days (or a Google or Microsoft account, with those plugins).
  For each browser they are signed in on: which browser and system it is ("Chrome on Windows"), when they signed in and when it was last
  used, to the quarter of an hour. No address and no version. Only they see that list. It goes when they sign out, and is no use after 7 days.
- **A second step at sign-in** ([Your team](https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/guides/team.md#signing-in)): for a passkey its public key and the name its owner gave it, never a
  fingerprint or a face: those stay on the device. For an authenticator app its key, encrypted with the server's key. Backup codes as hashes only.
  With each, when it was added and last used. An administrator sees that somebody has one, and can take it away.
- **The audit log** says which staff member did what and when, about which record (by id). Settings → Activity shows it in
  words to people with the `settings` permission. A return typed in late keeps both times and the reason picked.
- **The day on paper** (`/admin/paper`) lists who is late, due and picking up. Phone numbers are on it only for people who may
  see borrowers. Paper has no sign-in: shred it when the day is done.
- **The logo in an email** is fetched from your own server when somebody opens it. Nothing notes who or when, and there is no other picture
  in it.
- **An ID card scanned as gear** is refused in words, and its number is never shown back or kept.
- **Two records of one person** can be merged by an administrator. The second record is then deleted.
- Staff see borrowers and bookings; administrators change settings, plugins and staff. With custom roles
  ([Roles and permissions](/docs/settings/roles)) a role may see less; `borrowers` is the permission that shows borrowers.
- **Picture search** (off until an administrator installs it): the words a staff member types to find a picture of gear are
  sent from the server to the search it is set to, Brave (api.search.brave.com) or your own SearXNG. The server fetches the
  small pictures and the one chosen from the sites they are on, so those sites see this server, never the person. Nothing about
  a person is sent. A kept picture stores its title and the address of its page. The plugin counts searches per month, not
  their words.
- **Find on Google Images** is a plain link: pressing it opens Google in your own browser with the model's name.

## How long it is kept

Everything stays until an administrator chooses otherwise under **Settings → What is kept**:

| What | Choices | What goes |
|---|---|---|
| Emails that were sent | 30, 90 or 180 days, or a year | Who was emailed, the subject and whether it went. An email still waiting to go stays |
| Activity | 1, 2, 3 or 5 years | The oldest lines of the audit log |
| Details of people who stopped coming | 1, 2, 3 or 5 years after their last booking | Name, email, phone, notes, student ID, custom fields, what plugins keep about them, and the emails they got |

- **You see it first.** The page names who would go before you save. The first removal is a week later, and then every night.
- **Some people stay**, with the reason: gear out or booked, an unpaid invoice, a hold, a place on the waitlist, an open incident.
- **What always stays:** every booking and each item's history, under "Removed person". Signed agreements, contracts and issued
  invoices stay as they were signed, with the name on them.
- **Somebody asks to be forgotten?** On their page, **Remove their details** does the same at once.
- **Old backups still have it.** Delete those too, when you have to.

## The API plugin

- Keeps each key's name, scopes, who made it, when it was made, last used and turned off, and the SHA-256 of its
  secret (never the key). A key with `borrowers:read` reads borrowers' name, email, phone and group, nothing more.
- **Phones and apps** (off until an administrator turns it on): keeps for each app signed in whose it is, what they called the
  phone, when it was connected and last used, and the SHA-256 of its token (never the token). Signing it out removes the row.
- Keeps no record of each request; writes are in the audit log with the key's id, or under the person whose app it was.

## The CRM plugin

The CRM is for keeping people's details, so it keeps more than the core:

- **Companies:** name, billing address, tax ID, phone, email, website and notes.
- **Contacts:** name, role or title, phone, email, notes, their company, and optionally which borrower they are.
- **Notes** staff add to a company or a contact, with who wrote them and when.
- **Deals:** a name, the company or the contact it is with, what it is worth, whose it is, why one was lost, its notes, and when
  it moved from stage to stage.
- **Who an invoice or quote is billed to:** the company's name, address and tax ID as they were when the invoice was
  issued or the quote sent (with the Pricing plugin), so it prints the same later. A new one for a company's contact
  starts billed to the company; nothing more about the person is kept for it.

**Who sees it:** every staff member sees and changes companies, contacts and notes. Only administrators import,
export (all companies, all contacts, or one contact as JSON or CSV) and delete.

**The audit log** records that a company or contact was added, changed, exported, imported or deleted, by id and
with counts only: never a name, phone number, email address, tax ID, a note's words, or what a deal is called or why it was lost. Webhooks posted for CRM
events carry the same ids and counts.

**When someone asks:**

- *What do you keep about me?* An administrator opens their contact and downloads **Export what the CRM holds
  about them** (JSON or CSV): their details, every note about them, and their deals with the notes on those.
- *Delete me.* An administrator deletes the contact for good (behind a confirm). The contact, every note
  about them and every deal with them alone are removed from the CRM's tables (`p_crm_*`), and so is email somebody shared about
  them. A deal with their company stays, without them. Their bookings and invoices stay, because the program
  needs them for its own records; delete or anonymize the borrower separately if that is wanted too. Database
  backups keep older copies until they are rotated (the nightly copy keeps as many as Settings → Backup says).
- A deleted company takes its notes with it; its contacts stay, with no company. An issued invoice keeps the
  company's name, address and tax ID it printed.

**Exports** hold names, phone numbers and email addresses. Keep the files where only staff can open them, and
delete them when you are done. Cells a spreadsheet would read as a formula start with `'`.

## The Vehicles plugin

A trip keeps who drove, by staff member or by a name somebody typed, with a note. The typed name and the note are cleared when the
customer of that booking is removed. A staff member who leaves gives their planned trips on; past ones keep their name, as shifts do.
The activity record holds ids and days, never a driver's name.

## The Crew on jobs plugin

The crew list keeps a freelancer's or a company's name, email, phone, usual pay, days away and notes. For staff it keeps only what they
do, their pay and days away: the name and email stay on their staff record.

- **Who sees pay:** administrators, and roles with "See and set what crew costs". Everybody else gets the plan without a figure.
- **The link in a question** opens that one question: the job, when, where, and what is offered. It shows no customer and no other person.
- **Taking somebody off the list** deletes their email, phone, pay, notes, days away and the words of their answers. Their name stays on
  the jobs they did. The activity record holds ids and days, never a name or an amount.

## The Mailboxes plugin

People connect their own email, so this is the most private thing the program holds.

- **Kept for the list:** who wrote, to whom, the subject, the date and the first words of each email. The email itself stays at the
  mail service and is fetched when its owner opens it.
- **The way in** (a password or a sign-in's key) is stored encrypted.
- **Who sees it:** the owner, and nobody else. Administrators have no page, address or export that shows it. Somebody with the server
  and its database could read the list, as with everything here.
- **What is shared** is copied: that one conversation, with its later emails, for every staff member who may open Mailboxes. File names
  are listed; the files aren't copied. Whoever shared it, or an administrator, can stop it, and the copy is deleted.
- **The activity record** says that a mailbox was connected, that an email was sent and that something was shared. Never to whom or
  what about.
- **Workflows** hear of an email only when a label its owner made says so, or in a conversation that is shared.
- **Disconnecting** deletes the list, the labels on it and the way in. So does leaving the staff.
- Nothing in an email is loaded from outside, so a sender can't see that it was opened.

## The Suppliers and subrentals plugin

It keeps a supplier's business details: the company's name, a contact person's name, an email address, a phone
number, payment terms and notes, and documents staff upload (price lists, rental terms). These are about a company,
but the contact person is a person: staff see them on the supplier's page only, and an administrator removes a
document for good with **Remove**. Editing the supplier replaces the old details. The audit log holds ids and counts
only (`supply_*` actions): never a name, email, phone, note, amount or a document's contents. Nothing about
borrowers is kept beyond the booking id a subrental is for.

Consignments keep who owns the gear (a supplier or a CRM company, by id), the share, the dates, each owed amount
(with its invoice, booking and line ids) and each payout's amount, day, reference (a check number) and which staff
member recorded it. Statements are for staff; nothing about a borrower is kept beyond the booking and invoice ids.
The audit log holds ids and counts only, never an amount or a reference.

## The Projects and jobs plugin

Projects keeps, in its own tables (`p_projects_*`):

- **Projects:** a name, type, status, which borrower and which CRM company it is for (ids), a location and notes.
- **Deliveries and collections:** the address the driver goes to, the window, which staff member drives, a cost.
- **Services and costs:** what was added, how many, prices and internal costs. No person's details.

**Who sees it:** every staff member sees and changes projects, deliveries, services and costs; only administrators
define services and reopen a closed project. Borrowers see nothing of it (a job's services appear on their quote
and invoice as lines, with Pricing).

**The audit log** records that a project, job, service, delivery or cost was added, changed, closed or reopened,
by id and with counts only: never an address, a note, a name or an amount.

**When someone asks:** a delivery address is kept with the booking it belongs to. To remove one, remove the
delivery (a planned one, from the project or the booking's delivery page) or change the project's location and
notes; deleting a borrower is refused while bookings point at them, as in the core. Database backups keep older
copies until they are rotated.

## The Incidents and repairs plugin

- **Incidents** keep which item, kit or counted stock, what happened (a short summary), the booking and the
  borrower it came back from when known, who reported it and when, and its status.
- **Follow-up notes** staff add to an incident, with who wrote them and when. Staff only: never shown to a
  borrower, never in the audit log, never in an email.
- **Repair tickets**: who repairs it (in house or a supplier's name), costs, parts, a due date, and the invoice it was
  charged on.
- **What is owed** for lost or damaged gear: who pays, how much, by when, a note for them, each payment with who took it, and how it was
  settled with the reason. The person gets it by email only when staff turn those emails on.

**Who sees it:** every staff member. **The audit log** records that an incident was opened, moved, noted, ticketed, paid or
charged, by id with statuses and counts: never a summary, a note, a cost or an amount charged. Uninstalling keeps the
tables; the gear an open incident took out of service stays out until someone puts it back on its page.

## Contracts (the Pricing plugin)

A contract keeps a copy of what it was made from: the customer's name and billing lines (or their company's, with the
CRM), the gear, the dates, the totals and the terms as printed. Signing keeps the name the customer typed, their drawn
signature (a PNG, at most the shared pad's size) and when; a staff countersignature keeps the typed name, which staff
member and when. Signatures can't be changed or deleted (the database refuses), so a signed contract prints the same
later; a wrong contract is voided and kept. Anyone with the contract's link (a long random token) can read and sign it,
so staff send it to the customer only. Staff see contracts on their pages; administrators void them. The audit log
records that a contract was made, signed, countersigned or voided, by id (and the total and Terms version when made):
never a name or a signature. Counter receipts, proformas, delivery notes and the numbers register keep document numbers
and ids only.

**Issued invoices, sent quotes and credit notes** (the Pricing plugin) keep what they printed when they were fixed, in
their own row (`kept`, JSON): who they were to as printed (the borrower's name, email and group, or the company's name,
address and tax ID with the CRM), Pricing's address and tax number, the terms sections as printed, the time zone its
dates are written in, your word for a booking, and whom to ask about it. So renaming or
deleting the borrower, or uninstalling the CRM or Terms, doesn't change an issued invoice; a request to remove someone
from those records means voiding and reissuing them, or editing the database by hand. Drafts keep nothing and follow
today's values. Records fixed before this was kept have none and print today's values: there is no
back-fill.

## The Notifications plugin

- **Notifications** keep who they are for (a staff account), the kind, a short title, a link inside the app, when,
  whether it was read and whether it was emailed. Titles carry ids only ("Incident #5 opened on booking #12",
  "Booking #8 is overdue"): never a borrower's name, note or contact details. Kept 60 days, then deleted.
- **Choices**: per staff member and kind, under the bell or not, by email or not.

**Who sees it:** each person sees only their own. **The audit log** records that someone saved their choices, with a
count. Emails go only to staff accounts' own addresses.

## The Reports and dashboards plugin

- **Reports** keep nothing. They count the records there are, and name people only to staff whose role may see reports. When a
  person's details are removed, their name leaves the reports too.
- **Dashboards** keep each staff member's widgets, their order, and the words of a note.
- **Goals and alerts** keep a figure, a number, who set it, and which staff accounts are told.
- **Reports sent by themselves** keep the report, how often, and which staff accounts it goes to (ids, never a typed address), and
  each run's time, status and how many emails went. The email holds what its reader may see, names and money included.

**Who sees it:** a dashboard is its maker's own until they share it; goals are everybody's who may see reports; an alert is seen by
whoever set it and whoever it tells. **The audit log** records a dashboard, goal, alert or schedule added or removed, an alert that
spoke with its figure, and a report sent, with ids and counts.

The cash drawer keeps the float, the counted amount, what was expected, who opened and closed it and when, and a
staff-only note about a difference; each payment keeps its method and the drawer it counted in. Nothing about a
borrower is added. The audit log records that a drawer was opened or closed and how many payments it held, never an
amount or the note.

## The Customer portal plugin

Customers sign in to see their own records. To do that it keeps:

- **Sign-in links**: the borrower's id, what the link is for, when it was made, when it stops working (15 minutes) and
  when it was used, and a SHA-256 hash of the link's secret, never the secret itself. A link's row is deleted a day
  after it stops working.
- **A new email address** while the customer is confirming it: on the link's row only, cleared when the link is used
  or expires. The borrower's email changes only when the link sent to the new address is pressed, and the old address
  is told.
- **Sessions**: the borrower's id, when they signed in, when they last used it (to the nearest five minutes), when it
  ends (30 days) and whether it was ended early, and a hash of the cookie's secret. Rows go 30 days after the session
  ends. The cookie (`ps_portal_session`) is httpOnly and is never a staff session. It is sent with
  every page of this site, so the menu can say **My account** on the home page and in the shop.
- **Who has used the portal**: the borrower's id and the first and last time. Staff see this on the borrower's page.
- **Who asked for more time**: the booking, the time asked for, what they wrote, the answer, and which staff member gave it.
  They go with the booking.
- **Counts for its limits**: a hash of each address that asked for a link, and a key for each network (a keyed hash,
  never the address), with the time; deleted after a day.
- **A handoff to the shop** (Book again): the gear and the session, usable for 10 minutes, deleted a day later.

Nothing about a person goes into an address or the audit log: the audit log says a customer signed in, signed out
everywhere, changed their email or downloaded their records, with their borrower id only. Everything the portal keeps
is deleted with the borrower (`ON DELETE CASCADE`).

**What a customer sees** is their own record: their rentals, invoices, quotes and certificates. With the CRM, a contact
linked to a company also sees the rentals and invoices of the company's other contacts (the colleague's name on
each), and the page says so; nobody else's. **Download your records** gives their own record as JSON: their details,
rentals and gear, invoices, quotes, certificates (not the files) and their portal sessions.

The Storefront holds an online order whose email is already on file (the gear, the dates, the insurance choice and,
if one was uploaded, the certificate) until that address confirms it, for 24 hours; the row is deleted a day later.
Somebody new who has to confirm first, or wait for staff's yes, isn't a borrower yet: their name, email, phone and
company stand on that row only. A request waits 14 days for staff, and goes at once when they turn it down.

To stop one person from booking the whole shelf, the Storefront counts orders and emailed links for two hours, by a
hash of the address and a key for the network (a keyed hash, never the address). An order that waits for its deposit
carries the network's key until it is paid, kept or let go.

A search of the shop that finds nothing is counted by its words and the day, for 90 days, so staff see what to buy next. Nothing says who
searched, and words that read like an email, a phone number or an address aren't kept.

**On your own website** ([a website key](/docs/developers/shop-api)) the same is kept, and a customer's session also names the sites
it is for. The site's page keeps the visitor's cart, order and session tokens in the visitor's browser. Your website's
own privacy page should say so.

- **Shut out**: that somebody may not sign in, since when, and who said so. Taking it back deletes it.

## The Time on bookings plugin

It holds what people are paid, so ask yourself who needs to see it.

- **What a person costs you:** their pay by the hour or the year, and the percent on top. Administrators see it, and every
  role with **See and set what staff cost**. Of the ready-made roles, *Manager*, *Accounting* and *Human Resources* have it.
- **Their time on each booking:** what they did, when it began and ended, how it was found (a timer, typed, or read from scans), a note,
  and what the hour cost then. Everybody whose role has **Use Time on bookings** sees the hours. Whoever sees margins sees what they came to together.
- **A cost can be guessed** from a booking one person did alone. **Count everybody at the average**, in the plugin's settings, prevents it.
- **The activity record** says whose time or cost was changed and how long it was. Never what somebody is paid.
- Somebody who leaves keeps their row, so old margins stay right.

## Tasks, keywords, time off, and what customers open

- **Tasks** hold what staff write in them, and which record they are about. Done ones are deleted after a year.
- **Keywords** can be put on people. Write only what you would say to them. They go when the person's details are deleted.
- **Time off** keeps the days, the kind (vacation, sick, personal, school) and a note if somebody writes one. Everybody on the staff sees
  who is off and when. What for, and the note, only that person and administrators see.
- **Quotes, contracts and invoices** keep when their link was first opened, and what the customer asked to change. Not from where, and
  not with what device.

## The AI booking helper plugin

What somebody wrote is sent to the model you chose: yours, or a company's. That holds for the helper's page, for an API key with
`ai:use`, and for a workflow with an AI step. Finding gear and drafting a booking also send the names of your gear. Nothing is sent
until a model is set, and the app keeps no copy of the question outside the draft it makes.
