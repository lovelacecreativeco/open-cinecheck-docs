---
title: What it keeps about people
description: What the app and each plugin store, who sees it, and how to answer a request.
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/privacy.md
---

CineCheck is run by the program that installs it, on its own server. Nothing is sent to us. This page says what
the app keeps about people, and who on staff sees it, so the program can write its own notice.

## The core

- **Borrowers:** name, email, phone, a group (class, team or year) and staff notes, with their bookings, what
  went out and came back, and when.
- **Student IDs** (a school, or Class rosters): never readable. A keyed hash made with the server's key (`SECRET_KEY`,
  or its own `secret.key` file, which a backup leaves out), to match a roster row or a typed ID, and the end of the ID to show (none of an ID under 6 characters). Student workers
  keeps a worker's ID the same way. See [student-ids.md](/hosting/student-ids).
- **Staff:** name, email, role and a password hash (or a Google or Microsoft account, with those plugins).
- **The audit log** says which staff member did what and when, about which record (by id). Settings → Activity shows it in
  words to people with the `settings` permission. A return typed in late keeps both times and the reason picked.
- **The day on paper** (`/admin/paper`) lists who is late, due and picking up. Phone numbers are on it only for people who may
  see borrowers. Paper has no sign-in: shred it when the day is done.
- **An ID card scanned as gear** is refused in words, and its number is never shown back or kept.
- **Two records of one person** can be merged by an administrator. The second record is then deleted.
- Staff see borrowers and bookings; administrators change settings, plugins and staff. With custom roles
  ([roles](/settings/roles)) a role may see less; `borrowers` is the permission that shows borrowers.
- **Picture search** (off until an administrator installs it): the words a staff member types to find a picture of gear are
  sent from the server to the search it is set to, Brave (api.search.brave.com) or your own SearXNG. The server fetches the
  small pictures and the one chosen from the sites they are on, so those sites see this server, never the person. Nothing about
  a person is sent. A kept picture stores its title and the address of its page. The plugin counts searches per month, not
  their words.
- **Find on Google Images** is a plain link: pressing it opens Google in your own browser with the model's name.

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
- **Who an invoice or quote is billed to:** the company's name, address and tax ID as they were when the invoice was
  issued or the quote sent (with the Pricing plugin), so it prints the same later. A new one for a company's contact
  starts billed to the company; nothing more about the person is kept for it.

**Who sees it:** every staff member sees and changes companies, contacts and notes. Only administrators import,
export (all companies, all contacts, or one contact as JSON or CSV) and delete.

**The audit log** records that a company or contact was added, changed, exported, imported or deleted, by id and
with counts only: never a name, phone number, email address, tax ID or a note's words. Webhooks posted for CRM
events carry the same ids and counts.

**When someone asks:**

- *What do you keep about me?* An administrator opens their contact and downloads **Export what the CRM holds
  about them** (JSON or CSV): their details and every note about them.
- *Delete me.* An administrator deletes the contact for good (behind a confirm). The contact and every note
  about them are removed from the CRM's tables (`p_crm_*`). Their bookings and invoices stay, because the program
  needs them for its own records; delete or anonymize the borrower separately if that is wanted too. Database
  backups keep older copies until they are rotated.
- A deleted company takes its notes with it; its contacts stay, with no company. An issued invoice keeps the
  company's name, address and tax ID it printed.

**Exports** hold names, phone numbers and email addresses. Keep the files where only staff can open them, and
delete them when you are done. Cells a spreadsheet would read as a formula start with `'`.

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

**Who sees it:** every staff member. **The audit log** records that an incident was opened, moved, noted, ticketed or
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
address and tax ID with the CRM), Pricing's address and tax number, and the terms sections as printed. So renaming or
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

## The Dashboards and scheduled reports plugin

- **Dashboards** keep each staff member's chosen cards and their order (and the administrator's default). The cards
  are counts; none is about one person.
- **Scheduled reports** keep the report, how often, and which staff accounts it goes to (ids, never a typed address),
  and each run's time, status and how many emails went.

**Who sees it:** dashboards are each person's own; scheduled reports are administrators'. **The audit log** records a
schedule added, paused, deleted or sent, with ids and counts.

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
