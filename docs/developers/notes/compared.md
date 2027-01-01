---
title: "Compared with paid competitors"
description: "What a rental house would expect that isn’t built yet, and where Open CineCheck is ahead."
---

What a rental house or gear room would expect from the paid equipment-rental products it could buy instead,
and how much of it open CineCheck has.

Each line starts with **Have**, **Partly** or **Missing**. "Size" is a rough guess: S (a day or less), M (a few
days), L (a week or more).

## 1. Inventory

- **Have:** Items with serial numbers and labels; kits; scan by QR/barcode (core, Labels; your own sheets
  and rolls, several across and by the printer's dpi, with Label stocks); label designs with names, for items, kits and counted gear
- **Have:** Spreadsheet import and bulk update (Spreadsheets)
- **Have:** Custom fields on models, items, kits and borrowers (record fields)
- **Have:** **Pictures of gear**: up to 8 per model and kit model, shown wherever gear is listed (a thumbnail on every row of
  Models, Items, Kits and Kit models), with drawn samples (core); a kit model's main model and a kit's main item
  (the lamp head of a light kit) give them their picture and category;
  copy one from a web search and paste it (core), or search the web from the model's page with Brave or your own SearXNG and
  keep one with a link to where it came from (Picture search), or bring hundreds in from the links in a spreadsheet,
  only from sites you allow. See [Pictures of gear](/docs/plugins/picture-search).
- **Have:** **Checkout rules** an administrator tunes: longest checkout, notice, how far ahead, how much, with exceptions
  per group, category or model; every refusal listed and kept; allowed once with a reason (core, [Rules](/docs/settings/rules)).
- **Have:** **Bulk (counted) stock**: cables, sandbags and other unserialized gear by quantity, not one item each
  (core, [Counted stock and options](/docs/catalog/counted-stock)).
- **Have:** **Variants**: one product with options (size, mount, color), each with its own stock (core, [Counted stock and options](/docs/catalog/counted-stock)).
- **Partly:** Prices and catalog: day rates per model and kit (Pricing), a value per model, kit model and item (core); price lists per customer or
  CRM company, a percent off with its own percent per category (Pricing); no duration-based price lists beyond the
  week and weekend rules. S
- **Have:** **Packages**: gear that rents together at one price, taken whole, with more added beside it (Packages: each piece
  still checked for the dates and scanned; one line on the cart, quote and invoice)
- **Have:** **Consignments**: gear owned by someone else that you rent out, with their share recorded (Suppliers and
  subrentals: a percent or a fixed amount a day, owed once an invoice is paid; statements, PDF and payouts). Kit
  lines aren't counted yet. M

## 2. Jobs and projects

- **Have:** A booking with gear, dates, check out and check in by scan (core)
- **Have:** Availability that never double-books, per model and kit (core); a calendar week and an .ics feed (Calendar)
- **Have:** **Projects**: a project groups several jobs (a production with prep, shoot and wrap jobs), with its own
  contacts, location, type, status, files and profitability. L (Projects and jobs: customer and CRM company,
  location, type, status, results; no files or contacts of its own yet)
- **Have:** **Project types and lifecycle**: configurable statuses (enquiry, confirmed, on hire, returned, invoiced). M
  (Projects and jobs: types and statuses are settings, the last status is reached only by Close and lock)
- **Have:** Deliveries and returns: a delivery and a collection per booking with an address, a time window inside the
  booking and a driver; a printable run sheet per day (Projects and jobs). M
- **Have:** **Subrentals**: gear borrowed from another rental house to fill a shortfall, with its cost, dates and
  return to the supplier, counted in availability. L (Suppliers and subrentals; labeled gear only)
- **Have:** **Job results and profitability**: rental income against subrental, crew and transport costs. M (Job profit
  for a booking, Projects and jobs for several: one result from every plugin that knows an income or a cost;
  Time on bookings adds the hours staff worked on it)
- **Have:** Change and close a job: change dates, cancel, extend exist; Close and lock freezes a project's results and
  refuses its jobs' changes until an administrator reopens it (Projects and jobs). S

## 3. Documents

- **Have:** Quotes with a valid-until date, accepted online (Pricing)
- **Have:** **Several versions of one quote**, the customer choosing one (Pricing)
- **Have:** Invoices, credit notes, deposits, partial payment (Pricing)
- **Have:** **Partial invoicing**: invoice by percentage or by period (a long rental billed monthly) (Pricing)
- **Have:** **Proformas** (Pricing)
- **Partly:** **Simplified invoices** (a receipt at the counter). S (Pricing: a numbered receipt with a PDF for each payment
  taken by hand; no quick sale without a borrower and a booking)
- **Have:** **Contracts**: a numbered contract made from the quote or the booking, with a Terms version, locked when
  issued, signed online by the customer and staff, voided and replaced to change it (Pricing)
- **Have:** Terms printed on documents, versioned, each issued or signed document keeping the version it was made with (Terms)
- **Have:** E-signature online and paper signature recorded (checkout agreement)
- **Have:** Numbering rules per document type: prefix, next number, yearly reset, never reused (Pricing)
- **Have:** Delivery notes / pick lists: a printable delivery note with codes, counted stock and signature lines (Pricing)
- **Partly:** Multiple currencies and price templates: price lists per customer or company (Pricing); one currency, one tax
  rate. M

## 4. Money

- **Have:** Card payments through Stripe and PayPal (plugins)
- **Partly:** **Accounts, payments and cash**: bank accounts, a cash count, bank checks; recording payments by method. M
  (Pricing: payment methods administrators list, every payment has one, a counter cash drawer with a float and a
  count, a CSV by method. No bank accounts or bank reconciliation yet.)
- **Missing:** **Accounting integrations**: Xero, QuickBooks Online (send invoices, credit notes, payments, contacts;
  bring payments back). L each
- **Partly:** **Purchase orders and supplier invoices** (buying gear, paying a subrental supplier). S (Suppliers and
  subrentals: purchase orders with a PDF, approved first if you like, received in parts into the catalog; suppliers'
  bills that name their order, with the paper kept. Not yet: what was ordered, received and billed compared side by
  side; asking for something without a price before the order; the last and best price paid)
- **Have:** Insurance on a job (Insurance certificates; the storefront's damage waiver as a percent)
- **Have:** Insurance as a percent of the rental on any invoice, not only storefront orders: a damage waiver staff add or
  remove on a draft, or added by itself for customers without a valid certificate (Pricing, with Insurance). No fixed
  amount and no per-line eligibility yet.
- Spain only (skip unless a Spanish customer asks): Verifactu, Facturae for public bodies, SEPA direct debits
  and remittances with mandates.

## 5. Customers and sales

- **Have:** Contacts and companies, linked to borrowers; timeline; invoices billed to a company (CRM)
- **Have:** **Suppliers** as contacts with their own terms. S (Suppliers and subrentals, linked to a CRM company)
- **Have:** **Pipeline and opportunities**: deals in stages of one's own, won or lost, value (CRM; no forecast by chance)
- **Have:** Customer portal: sign in by email link, rentals, invoices and quotes, pay, insurance, Book again (Customer portal)
- **Have:** Website and online booking catalog (Storefront)
- **Have:** Self-service counter kiosk: walk-in customers pick dates and gear, see the invoice and book, and pay the
  deposit on their phone or at the counter (Kiosks with Storefront and Pricing)
- **Partly:** A chat bubble on the website and a team inbox for portal and website messages. M

## 6. Crew, services, spaces, vehicles

- **Have:** Staff scheduling at the counter (Staffing schedule), and **crew on jobs**: staff, freelancers and companies on a
  booking, asked by a link they answer without a sign-in, on one plan, with what they cost and what is billed. M (Crew on
  jobs; no job board and no papers for each freelancer yet)
- **Have:** **Services**: billable labor and other non-gear lines (a technician day, delivery) priced like gear. S
  (Projects and jobs: by the hour, day or each, on the job's quote and invoice with Pricing)
- **Partly:** **Planner and calendar** across gear, crew, vehicles and spaces in one view. M
- **Have:** Spaces (Room bookings)
- **Have:** **Training and certifications**: gear that only certified people may take (a drone, a Steadicam), with
  certifications that expire after a set number of months; checkout refused without one (Training and certifications).
- **Have:** **Vehicles**: a fleet booked on jobs, with inspections (ITV in Spain: a periodic test) and availability. M
  (Vehicles: each is a kit with its load inside, booked and scanned as one; paid competitors keep the van and its gear apart)

## 7. Maintenance and repairs

- **Have:** Flag damaged gear so it can't go out (Maintenance flags)
- **Have:** Periodic service by checkouts or days (service intervals)
- **Have:** **Incidents list and board** (report, follow up, statuses). M (Incidents and repairs)
- **Have:** **Block damaged gear from booking**, not only from checkout, with a fix when future bookings hold it. S
  (out of service through `core.setServiceStatus`; short bookings named, refused unless forced, then flagged)
- **Have:** **Repair tickets** with costs, turned into an invoice, a quote or a purchase order; charging the
  customer. M (invoice through Pricing; purchase order through a plugin's `repairOrder`; no repair quotes yet)
- **Have:** Damage found on return: the return sign-off records condition; one press opens an incident, and the
  repair can be charged. S

## 8. Communication and notifications

- **Partly:** Email sending (SMTP, Postmark, EmailIt, Gmail and Outlook mailboxes; people's own mailboxes in Mailboxes)
- **Have:** **A built-in email client**: read, organize and reply to email inside the app; labels, templates, a conversation
  tied to a deal or shared with the team (Mailboxes: each person connects their own, and only they see it)
- **Missing:** **Team chat** (channels, direct messages). L
- **Have:** **Notifications center** (the bell, a page, settings per kind, by app or email). M (Notifications; plugins add their own through `core.notify`)
- **Have:** **Slack**: post a message from a workflow; ready-made alerts. S (Slack alerts: ready-made alerts to one channel, and a workflow's own lines)
- **Have:** **Microsoft Teams**: alerts in a channel. S (Microsoft Teams alerts: the same alerts as cards with an Open it button; one channel)
- **Partly:** Calendar: an .ics feed out; no two-way Google or Outlook calendar sync. M

## 9. Automations

- **Partly:** Webhooks out, signed and retried (Webhooks); reminders (Reminders)
- **Have:** **Workflows**: something that happens starts one, then steps with conditions, branches, waits and loops; draft and
  publish; every run kept; ready-made ones (Workflows: [what is there and what isn't, part by part](/docs/developers/workflows))

## 10. AI

- **Partly:** AI booking helper: drafts a booking from a request or an email (Assistant)
- **Missing:** **An assistant across the app** that reads your data and proposes changes for you to confirm. L
- **Missing:** **Smart inbox**: drafts replies, turns an email into a quote, job or task. M (a workflow can draft a booking from an email; no drafted replies)
- **Missing:** **AI quoting**: a quote drafted from a written request. M
- **Missing:** **Reports by asking**: charts and a PDF summary from a question. M
- **Partly:** **MCP server**: an assistant reads and acts on your data with a key's own scopes, and suggests settings a person applies ([AI assistants (MCP)](/docs/developers/mcp)). Connects with a key; assistants that need a sign-in (OAuth) can't yet

## 11. Reports

- **Partly:** Insights cards of counts per person
- **Partly:** **Dashboards**: ready-made, your own and shared ones, with figures, charts and lists. S (Dashboards; no saved versions
  with the figures frozen, and no dashboards taking turns on a screen)
- **Have:** **Goals, alerts and scheduled PDF reports** by email (Dashboards: every day, week or month, as a CSV or a PDF)
- **Have:** **A rotating dashboard for an office screen**. S (Counter screen: pickups, returns due and overdue side by side in large type, reloading every minute, lockable as a kiosk)

## 12. Platform

- **Have:** **REST API** with scoped keys, reading and writing what a person can do on a page (gear, bookings, people, and with their plugins invoices, companies, suppliers and more), rate limits, incremental sync (`updated_since` on every list), an OpenAPI document (API plugin, [The REST API](/docs/developers/api)). Not yet: roles and checkout rules.
- **Have:** Webhooks out (Webhooks plugin); incoming endpoints for plugins (/in)
- **Have:** **Custom roles** with permissions per area: the core and each plugin declare permissions, administrators define roles, Administrator and Staff stay as presets, the last administrator can't be locked out ([Roles and permissions](/docs/settings/roles)).
- **Missing:** **Organizations**: several companies or locations under one account, shared access. L
- **Have:** Audit log of staff changes (core)
- **Have:** Sign in with Google or Microsoft (plugins)
- **Missing:** **Desktop app** (Mac, Windows) and **mobile apps** (iOS, Android). Our pages work on a phone. L (plan for the desktop app: [A desktop app, planned](/docs/developers/notes/desktop))
- **Missing:** **Migration from paid competitors**: bring in their exports of gear, customers and bookings. M
- **Have:** Self-hosted with Docker, SQLite or Postgres: something paid competitors don't offer.

## Where open CineCheck is ahead

- Self-hosted, open source, no per-user fee.
- Lab check-in kiosks, student worker hours and time cards, production numbers, user agreements: school
  programs.
- Inventory audits, and one print list for new and worn labels; holds, strikes and no-shows; a waitlist.

## Suggested order

Built so far, in this order: counted stock and options; projects, jobs, deliveries and services; subrentals,
suppliers and purchase orders; contracts, proformas, quote versions and partial invoicing; incidents and repair
tickets; the API and custom roles; reports, dashboards and scheduled sending; notifications; workflows; mailboxes;
vehicles; what each booking earns, with the staff's time; crew on jobs. Next:

1. Quotes and invoices whose look you can change yourself.
2. Buying: ordered, received and billed side by side; asking before an order; prices paid before.
3. Xero and QuickBooks; several currencies.
4. Team chat and the wider AI features last: they are the largest and the least tied to renting gear.
