---
title: "What each plugin delivers"
description: "For each plugin: what a person does, and what changes because of it."
---

One part per bundled plugin: the outcome someone gets from installing it, how it works alone (without the plugins it
works with; [Where plugins cross](/docs/developers/notes/plugin-crossings) has each pair), the tests that prove it, and what it still doesn't do. Every
plugin is installed in one go and each page it adds is opened and checked with axe by
`tests/e2e/18-every-plugin.spec.ts`. The API every plugin is written against is [Writing a plugin](/docs/developers/plugin-contract).

## Checkout

### Quick checkout

A few items for a short time, built by scanning; a scan past the limit is refused at the scan. When today's return time has passed it says so and links an ordinary booking.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `department-plugins.test.ts`, `agreements.test.ts` (limit while scans wait), `07-department-plugins.spec.ts`
- **Not yet:** Limits are fixed per booking once started; no way to turn one into an ordinary booking.

### Walk-in

Choose who, picked up now, back the next day at a set hour, straight to scanning.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `department-plugins.test.ts`, `07-department-plugins.spec.ts`

### Kiosks

An administrator makes a named kiosk, ticks what it offers (rent gear, check in to a lab, sign the user agreement, find my booking; a choice from a plugin not installed reads “Install X to use this”), and opens its address on a staff device and locks it. Customers see big buttons, or go straight to the one choice; a walk-in customer picks dates and gear, sees the invoice with tax, the damage waiver and the deposit, gives name, email and phone, ticks the rental terms, and books: the same booking and invoice a website order makes, paid on their phone by a scanned code or at the counter. Each page goes back to the start after a few quiet minutes.

- **Alone:** Yes. Without Pricing, a kiosk rental shows no invoice; a choice from a plugin not installed reads "Install X to use this".
- **Proven by:** `kiosks.test.ts` (offers ready only from installed plugins, one choice against several, a kiosk order booked and invoiced like a website order, the lock opening only its choices' pages, uninstalling releases them, Find my booking's one answer for a wrong number or email, the plugin API and [Writing a plugin](/docs/developers/plugin-contract) naming the same members), `42-kiosks.spec.ts` (a two-choice start screen, rent at a locked kiosk to “Pay at the counter”, axe light and dark at 320 px, uninstall)
- **Not yet:** No card reader at the kiosk (the deposit is paid on the customer's phone or at the counter); no certificate upload on a shared screen; a customer whose email is on file confirms by email, as on the website; the checkout agreement is signed at pick-up, not at the kiosk.

### Equipment handoff

A live booking passes to another borrower on a planned day, approved by an administrator; the new borrower signs again when agreements are on. Or only some of what is out: tick the pieces, and they go straight onto a booking of the other person's, due at the same time, without coming back to the counter. The first person's record says they were handed on, when, and by whom.

- **Alone:** Yes. Without Checkout agreement, nobody signs again.
- **Proven by:** `department-plugins.test.ts` (some of it: all of what was ticked or none, with holds, a short kit, a late booking and a signature), `agreements.test.ts`, `07-department-plugins.spec.ts`
- **Not yet:** Counted gear can’t be ticked: count it back and out. An email to both people.

### Opening hours and closures

Pick-ups and returns outside the room's hours are refused with the reason, under the box it is about; a return on a closed day, booked or changed later, is refused with the next open time to use ("Use Mon, Dec 21, 5 PM, or an earlier day."), never moved and billed without a word; a moment away reads "Back at 2:40 PM" on the home page and the shop until then; closing a day first shows what it falls on, then moves the returns already due then (the rental's page says from when to when, and each person can be emailed) and keeps a list of what a person has to settle: pick-ups on that day, and returns that can't move because the gear is promised next. With Semesters, one press closes the room on every break day. The home page says whether you are open now and when next, with the week and closed days soon (never the staff’s name for one).

- **Alone:** Yes. Without Semesters, break days are closed one at a time; without the Storefront, only staff bookings are checked.
- **Proven by:** `hours.test.ts` (a holiday and a part-day closure, a closed-day return refused when booked and when changed, a moved return said on the rental, what is left listed until it is settled), `83-bad-days.spec.ts` (closing a day with a return and a pick-up on it), `19-hours.spec.ts` (a Sunday pick-up and a Sunday return refused under their boxes, a return changed to a Sunday refused), `semesters.test.ts` (break days closed once), `home.test.ts`
- **Not yet:** The suggestion is words, not a button that fills the box in.

### Semesters

An administrator adds each term: its first and last day, breaks, the last day gear goes out, the day everything must be back and, optionally, the longest checkout. A checkout that starts in a term and would come back after that day, start after the last day out, last too long or start or end in a break is refused in words under the box it is about; changing a return later is held to the same day. Each checkout's page says the term's back-by day. A few days before it, each person with gear out is emailed once. From two weeks before that day, the term's page has a list for closing it: gear still out, bookings nobody collected or due back too late, what each other plugin still has open (damage, repairs, counts, shifts, time cards), and whether the next term is there. Home says how much is left. With Opening hours, one press closes the room on every break day; with Class rosters, a term can take only students in one of its classes; with Holds and strikes, anyone still out after the term can be held.

- **Alone:** Yes. Without Class rosters, a term takes everyone; without Opening hours, breaks are refused but not closed; without Holds, nobody is held after the term; without Calendar, term days show only on its page.
- **Proven by:** `semesters.test.ts` (each rule refused with its box, between terms nothing limited, the latest return, one reminder per person, the partners on and off, what is left at the end), `50-semesters.spec.ts`
- **Not yet:** No repeating terms (each is added by hand).

### Reminders

Pick-up soon, due soon, overdue and thank-you emails, each once per booking and time, in the admin's words. The overdue one names only what is still out, can carry it as a PDF list, and can go again every so many days while something is out (ten times at most).

- **Alone:** Yes: needs no other plugin (email goes through the core).
- **Proven by:** `reminders.test.ts` (two runs at once send one), `20-reminders.spec.ts` (SMTP catcher)
- **Not yet:** No text message (SMS).

### Morning list

One email a day, at the hour you choose, to the addresses you choose: what is overdue, what goes out today with its gear, and what is due back. The same list is on its page.

- **Alone:** Yes: needs no other plugin (email goes through the core).
- **Proven by:** `every-day.test.ts` (once a day, never late in the day, no phone numbers), `84-every-day.spec.ts`
- **Not yet:** One list for everybody: no list per person or per location.

### Long loans

Gear somebody keeps for months, or with no end date, is asked after every so many days: "Still have it?" They answer with one press from the email. Whoever hasn't answered, is bringing it back or doesn't have it any more is on Home until somebody deals with it. Staff can also press **Seen**, on the list or **Seen today** on the booking itself. It changes no booking and no gear.

- **Alone:** Yes: needs no other plugin. With its email off, the question is on Home for staff to ask in person.
- **Proven by:** `no-end.test.ts` (asked once from two runs, opening the link answers nothing, an old link is settled, seen on the booking itself), `99k-long-loans.spec.ts`
- **Not yet:** One question for each booking, not for each piece.

### Shift notes

Leave a short note for whoever is next at the counter. It shows on Home until they press **Got it**, until its time is over, or, for a thing to do, until somebody ticks it done. A note about a booking shows on that booking's page too, and each says who has read it.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `staff-words.test.ts` (ends at midnight in your time zone, counted for whoever hasn't read it, only its writer takes it down), `92-staff-words.spec.ts`
- **Not yet:** A note goes to everyone on staff: not to one person, and not to one location.

### Calendar

A week of pick-ups and returns per day, filtered by model, with status in words; a private calendar feed link a phone subscribes to, shown once, turned off at once (then 404, the same as a made-up link). With Productions, Projects, Room bookings and Semesters on, shoot days, deliveries and collections, booked rooms, and term days and breaks show on the week too; booked rooms are in the feed as well.

- **Alone:** Yes: pick-ups and returns only. Shoot days, deliveries, rooms and term days need Productions, Projects, Room bookings or Semesters.
- **Proven by:** `calendar.test.ts` (escaping, folding, times read back, token kept as a hash), `24-calendar.spec.ts` (week, feed read signed out, turned off), `crossings.test.ts` (shoot days and term days on and off)
- **Not yet:** No month view; the feed shows bookings and rooms, not shoot days or deliveries.

### Waitlist

Someone waiting for a model, one option of it or a kit is told once when it frees up, oldest first; staff book it in one press through the usual checks. A booking refused because the gear isn’t free offers to put the person on, filled in. With the Customer portal, people join by themselves when you let them. A turn can end after a number of hours, and then the next person is told. Past dates expire, and an entry closes by itself when the person books the gear another way.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `waitlist.test.ts` (free only after a cancel, one email from two runs at once, oldest first, kits and options, turns, joining by yourself, random lists never promising more than is free, expiry), `24-calendar.spec.ts`, `27-portal.spec.ts` (joining from a cart), `95-what-else.spec.ts` (from a refused booking)
- **Not yet:** Several things as one wait (a camera and its lens together); packages.

### Borrowing limits

At most N bookings per person at once, at most M of one model per person over the same days, a webhook event when someone reaches the limit. The worked example of the booking hooks.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `hooks.test.ts`
- **Not yet:** No page of its own (settings only).

### AI booking helper

A typed request or an email becomes a draft booking a person checks and books; nothing books on its own. Its model address and name are required settings.

- **Alone:** Yes: drafts from typed requests. Reading a mailbox needs Google or Microsoft sign-in.
- **Proven by:** `assistant.test.ts`, `assistant-live.test.ts`, `11-business.spec.ts`
- **Not yet:** A draft doesn't link back to its email; no reply to the sender. Its steps in a workflow (ask, yes or no, sort, find gear, draft) were tested against a stand-in, and a small model may answer less well.

## Agreements and documents

### Checkout agreement

The borrower signs for the gear before it goes out; a change of gear or borrower asks again. Staff lock the sign page before handing the screen over (no menu, the staff password to leave), and signing leaves it on a thank-you; with the User agreement due too, the borrower signs both, one after the other, before handing it back (locked or not). One signature per list of gear. Staff sign off at checkout (optionally required) and at return (condition and note). The signed record is a PDF with the gear in groups and a fingerprint, emailed to the borrower. Staff can print the agreement instead, have it signed by hand and record where the paper is; a paper for gear that has changed is refused. Or the borrower scans a code at the counter and signs on their own phone; the counter's screen says when it is done.

- **Alone:** Yes. Without Terms, a signature keeps no terms version; without the portal, staff hand over the PDF.
- **Proven by:** `agreements.test.ts` (hold, stale, sign-off, PDF read back), `02-agreements.spec.ts`, `15-documents.spec.ts`, `57-walk-up-signing.spec.ts`
- **Not yet:** No scan of the signed paper is kept, only where it is.

### User agreement

Each borrower signs once a period, or staff record a paper signature; a PDF per signature, emailed on signing. The sign page can be locked while the borrower holds the screen.

- **Alone:** Yes. Without Checkout agreement, it is signed in its own visit; with it, a checkout with no gear yet asks for both together once the gear is scanned. Without Terms, no terms version is kept.
- **Proven by:** `agreements.test.ts`, `02-agreements.spec.ts`, `57-walk-up-signing.spec.ts`
- **Not yet:** No renewal reminder; a paper record can't be corrected.

### Terms

Terms written once, with placeholders (the due date, the booking's and invoice's numbers among them), printed on the documents an administrator chooses with their version number; every change a new version, and an issued invoice, a sent quote, a credit note or a signed agreement keeps the version it was made with (pinned then, part of a signature's fingerprint).

- **Alone:** Yes: printed on the documents chosen. Pinning a version needs Pricing or an agreement plugin.
- **Proven by:** `terms.test.ts` (a probe: v1, invoice issued and agreement signed, v2, both PDFs still v1 and the fingerprint unchanged, a new invoice v2; a user agreement pinned at v2 survives v3; `inForce` and its refusals; pins once per record; both sign pages show the terms they would pin, each with its own tick, and refuse a missing tick or terms changed since the page was shown; an empty placeholder takes its comma with it), `15-documents.spec.ts`, `36-terms-pinned.spec.ts` (the same in a browser, PDFs read back; the sign page shows the terms, signing without their tick is refused, terms changed in another tab are refused and shown again, the record prints what was shown; axe light and dark at 320 px)
- **Not yet:** Not yet: the rich editor (a plain text box with "- " and "## " marks); quotes and credit notes are pinned like invoices but have no browser test of their own; the user agreement's sign page with terms is unit-tested, not browser-tested; a paper user agreement pins the terms in force without anyone seeing them on screen (staff record that the paper was signed).

## People and spaces

### Training and certifications

An administrator names certifications (each valid for a number of months, or for good). Each is a tick, Needs, on every model and kit model: on its page, for many at once in the list, and in the spreadsheet; a kit model also needs what its kits' parts need, and its page says so. Staff grant one on a borrower's own page (the day, who granted it, a note), renew it there in one press, and revoke it (kept on record, marked revoked). Checkout of gear that needs a certification the borrower doesn't hold, or holds expired, is refused in words naming the person, the gear and the certification, with a link to grant it. A booking is made anyway and its page says what is missing (time to train before pickup), unless "Refuse the booking too" is on. That page lists what they hold and when each expires, and warns at the top when one has run out; the plugin's own page shows who holds each, the gear that needs it and what expires in the next 30 days. Uninstalled: nothing is refused, every record kept. With Class rosters, one form grants a certification to a whole class (until the end of its term with Semesters) and the class page shows who holds what; with Productions, a production warns when its student or crew lacks one the linked gear needs.

- **Alone:** Yes: granted one person at a time. Whole classes need Class rosters; production warnings need Productions.
- **Proven by:** `certifications.test.ts` (grant, expiry by months, revoke, the needs of an older version kept, checkout refused and allowed, a kit refused through a part, booking warned by default and refused with the setting, plugin off), `39-certifications.spec.ts` (a certification defined, a model needs it, the scan refused with Grant link, granted, out; axe light and dark at 320 px on its pages), `crossings.test.ts` (class grant, partner off; a production's warning)
- **Not yet:** No reminder email before one expires; no expiry at a set day of the year; a certification can't be retired (remove the gear that needs it instead); gear added to a booking later isn't refused at booking (only at checkout).

### Productions

An administrator builds the form on its own page: questions of seven kinds (yes or no, pick one, pick any, short and long answer, date, number), each asked once or for each scene, required or not, a follow-up asked only after a given answer, and an answer that flags the production for review with a note; or starts from a ready-made set (student film with a safety check per scene, short shoot, location shoot). Staff make a draft, add its scenes one at a time and send it; it gets a number once approved. Who approves is a setting: anyone whose role has Approve productions, or the class's instructor (with Class rosters; without it, or with no staff account by the instructor's name, it says so and falls back); a flagged one needs a tick that every flagged answer was reviewed, and can need two different people. A production keeps the questions it was sent with, so changing the form never changes an answer. Optionally gear waits until one is linked. Decisions and links are audited.

- **Alone:** Yes. Without Class rosters, the crew is typed in and anyone who approves productions decides; without Calendar, shoot days show only on the production.
- **Proven by:** `production-form.test.ts` (each kind drawn and read back, follow-ups asked and dropped, refused answers, flags with where they came from, a question checked as typed, a ready-made set, a draft with two scenes sent once, the review tick, the instructor rule and its fallbacks, two approvers), `department-plugins.test.ts`, `07-department-plugins.spec.ts`
- **Not yet:** Students don't send their own production yet: staff send it for them.

### Tags (NFC and RFID)

Staff put a tag on an item or a whole case: scan its label, then hold an Android phone to the tag or read it with a USB reader. “Tap tags” beside “Use camera” then scans by tapping. The tag holds a link: any phone held to it opens the gear's page for signed-in staff, and tells anyone else whose it is. With an RFID reader (the kind is a setting: one that types, a serial port, a list its app makes, or its app sending the list by itself) a whole case is read at once and sorted against the booking, what is missing by name, and nothing changes until a person confirms: a reader that types into an ordinary scan box moves nothing either, and its tags open that list.

- **Alone:** Yes: needs no other plugin. The numbers are the core's, so a tag still scans with this plugin off. A reader app needs the API plugin; an audit needs Inventory audits.
- **Proven by:** `tags.test.ts`, `tag-reads.test.ts` (sorting agrees with scanning one by one and changes nothing), `scan-stop.test.ts` (every page that scans asks first), `79-tags.spec.ts` (made-up phone and serial readers)
- **Not yet:** No real tag or reader was tried in making it. Tapping needs Chrome on Android and an https address. No door gates.

### Picture search

An administrator picks where to look (Brave with a key, or their own SearXNG) and presses Test it, which says in words what is wrong. On a model's or kit model's page staff type words, see pictures and press Use this: the picture is on the gear, with a link to where it came from. A monthly limit stops a paid search even when several people search at once. Uninstalled, the search is gone and the pictures stay.

- **Alone:** Yes. Without it, everyone still has Find on Google Images, copy and paste.
- **Proven by:** `web-pictures.test.ts` (nothing on this machine or its network is fetched, a ticket is good for an hour, the limit holds at once), `48-web-pictures.spec.ts` (Brave and SearXNG stand-ins, paste, no JavaScript)
- **Not yet:** Tried only against stand-ins, not a real Brave key or SearXNG.

### Group email

Write one message to everyone on a list the program keeps by itself: late now, out now, picking up or bringing back on a day, in a class, with one kind of gear, or here in the last year. You read it as the first of them will, see everyone it goes to, and only then send it. Each person gets their own email, 30 a minute, and you can stop the rest.

- **Alone:** Yes: needs no other plugin (email goes through the core).
- **Proven by:** `staff-words.test.ts` (each list, one address one copy, only the people shown, stopped part of the way, switched off, taken over by a workflow), `92-staff-words.spec.ts`
- **Not yet:** No picking people one by one, no attachments and no unsubscribe link: it is for news about bookings, not advertising.

### Rooms

Rooms booked for a time; staff requests wait for an administrator; two approved bookings never overlap. Administrators hear of a request, and whoever it is for hears yes, no or cancelled, by email (each off until turned on) and under the bell.

- **Alone:** Yes: needs no other plugin. With Calendar on, booked rooms stand on its week and in its feed.
- **Proven by:** `department-plugins.test.ts`, `room-and-shift-emails.test.ts` (nothing sent until turned on, once each, never to whoever pressed), `07-department-plugins.spec.ts`
- **Not yet:** A borrower can't ask for a room themselves.

### Lab check-in

Labs with their own rules; people check in at a kiosk and out when they leave. With Class rosters, a lab can be for one class, and anyone else is told so; with Class rosters off it is open to everyone and its page says why.

- **Alone:** Yes. Without Class rosters, every lab is open to everyone and its page says why.
- **Proven by:** `department-plugins.test.ts`, `07-department-plugins.spec.ts`, `crossings.test.ts` (a lab for one class, rosters off)

### Time tracking

Staff clock in and out, on their own page or at one shared screen with a number and a PIN, where their name shows large. A shift nobody clocked out of ends by itself and isn't counted until an administrator says when they left; Home tells them. Administrators see and fix hours, CSV.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `shared-clock.test.ts` (one answer for a wrong number and a wrong PIN, five tries even all at once, a double press, forgotten shifts, random days against a plain clock, the API), `department-plugins.test.ts`, `07-department-plugins.spec.ts`, `96-shared-clock.spec.ts` (locked, and without JavaScript)
- **Not yet:** No pay-period or rounding settings (Student workers rounds its own cards).

### Staffing schedule

Availability, how busy each place gets as charts (and a CSV), needs from busy times, suggested shifts accepted and published; each person hears of their new shifts, and of one taken off, under the bell and by email (off until turned on); suggestions start with the busiest half hours (a greedy starting point with a swap repair, not an optimum).

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `staffing.test.ts` (1,000 random weeks; a busy afternoon covered before a quiet morning with one person's 2 hours; a peak hour's second person before the morning's first, with needs set from 8 weeks of handovers; with hours short, 2 hours around a lone busy half hour and the rest to a busier block the next day; a weekday with fewer than 4 days of history keeps one person when needs are set from busy times), `16-staffing.spec.ts` (the schedule says when needs were set from busy times)
- **Not yet:** Suggestions are not optimal: on some weeks with short hours a quieter block is covered while a busier one is left (a search found this in about 2 to 7 percent of small weeks); a 2-hour minimum shift can still put two people on a half hour; public holidays aren't known: close the days under Opening hours. Vacation days are whole days, counted by the year.

### Student workers

Worker details, weekly hours rounded to 15 minutes, a time card PDF and CSV.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `staffing.test.ts`, `16-staffing.spec.ts`

## Reports and gear care

### Insights

An administrator installs it with Dashboards, and its count cards (bookings, checkouts, items out, overdue, checkouts over time, most borrowed, gear nobody took out, the share of the time each category is out, what the gear is worth, and lab, hours, room and production cards when those are installed) appear on the Dashboard and in scheduled reports. Each count stands beside the same number of days before, or the term before. It has no page of its own.

- **Alone:** No page of its own: its cards show only on Dashboards.
- **Proven by:** `department-plugins.test.ts` (a count matches a hand count; no card names a person), `report-days.test.ts` (which days are held against which, over random dates in five time zones; each figure against a count made another way), `07-department-plugins.spec.ts` (no menu link or page; its cards on the Dashboard), `37-notify.spec.ts`
- **Not yet:** Seen only through Dashboards; the share of time out leaves out counted stock and pieces retired since.

### Reports and dashboards

Somebody opens a report, chooses the days, and sees each figure beside the days before, drawn, listed, and split by who and what. They narrow it, save it as a PDF or a CSV, or put a figure on Home. They make a dashboard of their own and share it. An administrator sets goals. Anybody sets an alert, and is told once when a figure crosses the line. Reports and dashboards go out by email every day, week or month, each person getting what they may see themselves.

- **Days:** The last 1, 7, 30, 90 or 365, this or last month, quarter or year, any two dates, or a term (with Semesters).
- **Alone:** Yes: the program's own bookings, gear, people and profit. Other plugins add their figures to it.
- **Proven by:** `figures.test.ts` and `reports.test.ts` (every figure against a count made another way; a part somebody may not see hides Profit), `report-days.test.ts` (no day counted twice, half a term never beside a whole one), `dashboards.test.ts` (two people arranging at once; old cards carried over; a run sent once by two servers), `report-pages.test.ts` (goals and alerts: told once, and again only after it was back), `98-reports.spec.ts`, `37-notify.spec.ts`, `70-charts-and-long-bookings.spec.ts`
- **Not yet:** No dashboard that turns its pages by itself on a wall screen; no copy of a report frozen as it was on a day, other than its PDF; a run missed while the server was down is not made up.

### Notifications

A bell in the top bar says how many are new (a number and words); its page lists a booking made online, gear overdue, an incident opened and a payment received (from fixed audit actions, by id), plus other plugins' own through `core.notify`; mark read and mark all read; each person chooses per kind under the bell and by email (claimed before sending, so never twice); kept 60 days. The person who did something isn't told about it.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `notify.test.ts` (input refusals, defaults, fixed actions only; incident told once and not to its opener; payments to admins only; choices off store nothing; email claimed once; overdue once per return time; `core.notify` with and without the plugin; kept 60 days), `37-notify.spec.ts` (a worker opens an incident → the admin's bell says 1 new → listed → Mark read → nothing new; choices saved; axe light and dark at 320 px)
- **Not yet:** No push to phones (Slack alerts posts to a channel); the list isn't searchable; plugins' kinds appear in the choices once one has arrived.

### Counter screen

A screen for the office or the counter, read from across the room: three panels side by side (stacked on a phone) with what is picked up today, what is due back today and what is overdue, each a big count and the first names with booking numbers and times ("and 4 more" for the rest), in the program's words. It updates itself every minute (in place with JavaScript; a meta refresh without it); with the setting, first names only. Names and booking numbers only: no emails, notes or gear.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `counter-screen.test.ts` (each panel's count and names against pickups, returns due and overdue bookings, cancelled, returned and empty bookings left out; first names; fewer names with the rest counted; no email or note on the page; knows when it is locked), `40-counter-slack.spec.ts` (a booking for Ada Park counted and named; locked as a kiosk, the menu hidden and other pages bring it back; the no-JavaScript refresh there; axe light and dark at 320 px, unlocked and locked)
- **Not yet:** Panels side by side, not rotating; no rooms or lab panels; the time of the last update is the page's, not each booking's.

### Insurance certificates

With the setting on, checkout is refused without a valid certificate, with an expired one, or with coverage below the gear's value or below the Coverage needed set on its model; adding one (with its file) lets the gear out. A person's certificates are on their own page, with their company's, to add and remove; the plugin's page lists everybody's and adds a company's.

- **Alone:** Yes: checked per person. Without the CRM, no company certificate; without Pricing, no waiver dropped; without the portal, staff upload.
- **Proven by:** `insurance.test.ts` (none, expired, too low, fine; values from a plugin; a company's certificate counts only while the CRM is installed, asked through its `companyScope` service, and with the CRM never installed checkout is refused in words without an error; added and removed on the person's page), `25-insurance.spec.ts` (refused, upload, out, file opens)
- **Not yet:** Coverage is compared with Pricing's replacement values (its itemValues hook); without Pricing only expiry counts. The e2e can't make an expired certificate through the form (it refuses one), so expiry is proven in the unit test.

### Holds and strikes

A hold refuses booking and checkout; lifting it lets the gear out. Both are done on the person's own page, where their strikes stand too, or on the list of everybody. Late returns and no-shows strike once each; enough points place a hold; uncollected bookings are let go, counting only time the room was open when Opening hours is on, and one press puts a booking back with its strike gone. With the Customer portal, a held customer sees until when and, for strikes, why (never the staff note); with Semesters, anyone still out after a term can be held. Strikes can stop counting after a number of days, and people can be shown theirs and ask about one: staff take it back, with the hold it led to, or keep it.

- **Alone:** Yes. Without the portal, staff tell the person; without Semesters, nobody is held after a term.
- **Proven by:** `put-back.test.ts` (closed days never count, put back takes the strike and its hold away, refused when the gear is taken), `holds.test.ts` (sweep, points, auto hold, note never audited), `strikes.test.ts` (emails off until turned on, old strikes stop counting, asked once, taken back with its hold, kept, only one's own; held, explained and lifted on the person's page, the note for administrators only), `23-holds.spec.ts` (refused scan, lifted, out), `crossings.test.ts` (holdOf with and without Holds), `semesters.test.ts`
- **Not yet:** One question for each strike, answered yes or no; a hold itself can't be asked about in the account.

### Inventory audits

Scan a model, kit, category, one place or everything; found, missing, turned up and out with somebody (never counted as missing). Closing it keeps the list as it was that day, for good and as a CSV. “Look again” goes round once more for what wasn't found, and only what isn't found twice can be marked lost. Tick items (or every one not scanned) onto the program’s print list and print them together. Something can be counted every week, month or year: on its day it is on Home, under the bell and, when turned on, in an email, and closing it sets the next day.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `audits.test.ts` (out isn't missing, the list stays as it was closed, a second look before lost), `83-bad-days.spec.ts`, `21-audits.spec.ts` (two not scanned, put on the print list, the PDF read back), `label-queue.test.ts` (what waited in the older queue joins the list)
- **Not yet:** Kits are audited item by item.

### Label stocks

An administrator describes a label sheet by its numbers (page size, rows, columns, label size, margins, gaps), or a roll for a label printer (roll width, label size, how many side by side, the gap between them, left and right margins, the space above and below, the printer's dots per inch, how it finds the next label). A stock whose labels would run off the page or the roll, overlap or leave no room is refused field by field in words. With the dots known, every bar and square is a whole number of them. Each stock gets a test page, its own designs, and says what to set the printer to; the Labels page and the print list offer it beside the sheet of 30 and the 2 × 1 roll, and the core checks every number again before it prints. Uninstalled: only the two built-ins, and a stock's address is refused.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `label-rolls.test.ts` (2 and 3 side by side; margins that don't add up refused; over 800 random rolls no label leaves the roll or lies on another; each bar and square on a whole dot at 203, 300 and 600 dpi, read out of the PDF; a row partly used; the API), `label-stocks.test.ts` (every value range-checked in words; property: over 1,000 random valid stocks no two labels overlap and none leaves the page, the QR and words stay inside the label; the PDF's page size and codes; a failing stock prints nothing), `32-label-stocks.spec.ts` (a too-wide stock refused, a 3 × 10 stock added, its test page read back (30 labels, Letter), two items printed on it (both codes, one Letter page), uninstalled leaves two formats; axe light and dark at 320 px on its pages and Labels)
- **Not yet:** Metric sizes are typed in inches. It makes a PDF; it doesn't send a label printer its own commands. Not tried on a real label printer.

### Incidents and repairs

Damage at a return opens an incident with one press, from the check-in's answer (“Came back damaged?”) or the booking (tick the piece, then “Missing or damaged?”); without this plugin the same links mark the item in repair or lost; the gear is out of service, so a booking for it is refused in words and bookings it leaves short are named and flagged; a supplier's repair ticket with a cost is charged on the borrower's invoice; closing the ticket puts the gear back and it can be booked again. An item's, a kit's and a model's own page say what is wrong with it now and what was before, and take a report there. Staff add photos of the damage (several at once, with a caption) when they report it, from the returned booking, or later on the incident; the incident shows them as a grid that opens each full picture, the booking's notice says how many, and only signed-in staff can open them. Somebody who pays for lost or damaged gear is written down on the incident with an amount and a day; payments come in whole or in parts, each with a receipt; an administrator can settle it another way with a reason; a list shows what is still owed; and gear that turns up after somebody paid says so at the scan and asks for a decision about the money.

- **Alone:** Yes. Without Maintenance, a finished repair writes no service log; without Pricing, no charge goes on an invoice, and what is owed still works.
- **Proven by:** `incidents.test.ts` (rules and refusals; out of service, short bookings named and refused, forced and flagged, item out until checked in, checkout hook, kit, counted stock, charge once, audit holds no words or amounts; reported on the item's page and seen on its kit's and model's; SQLite and Postgres), `incident-photos.test.ts` (photo limits by bytes, several in one upload, the most an incident keeps, removal by uploader or administrator only, staff-only fetch refused signed out and to a borrower, private cache, a post too big answered in words, the migration; SQLite and Postgres), `31-incidents.spec.ts` (the whole path, axe light and dark at 320 px), `incident-owed.test.ts` (lost is its own state, one debt an incident, never on an invoice too, parts that always add up, reasons, receipts that stay the same, reminders once, nothing private in the audit log, the API), `93-owed-for-gear.spec.ts` (lost, paid in part, found, money back; without JavaScript), `45-incident-photos.spec.ts` (damage reported on a returned booking with two photos, seen on the incident and counted on the booking)
- **Not yet:** No swap of another unit into a short booking from the incident (staff swap on the booking); photos are kept as they were sent (no thumbnails made, no rotation, no editing a caption after upload); a quote for a repair needs Pricing, and a purchase order needs Suppliers; counted pieces aren't split between several repairs by item; what is owed isn't paid online, only written down; one person pays for one incident.

### Maintenance flags

A flagged item can't go out; it is flagged and cleared on its own page, or flagged by a scan; flagging again moves its time; a booking holding one says so; audited by id only.

- **Alone:** Yes. Without Incidents, the service log is written by hand.
- **Proven by:** `plugins.test.ts`, `hooks.test.ts`, `service-due.test.ts` (flagged and cleared on the item's page), `08-plugin-uploads.spec.ts`
- **Not yet:** Any staff member clears a flag.

### Service intervals (Maintenance)

Every N checkouts or days per model, two fields on each model (its page, bulk edit and the models spreadsheet's service_checkouts and service_days columns); Service due lists items past it; an item's and a kit's own page say what was done last and when the next is, and a service or repair is logged there, which starts the count again. A label can say when the next one is, for gear serviced by days.

- **Alone:** Part of Maintenance flags.
- **Proven by:** `service-due.test.ts` (the rule; due after 2 checkouts, cleared by a log entry; last and next on the item's and the kit's page; the day on a label, from the last service or the day it was added)
- **Not yet:** Not a block on checkout: a list to work from.

## Business and connections

### CRM

Companies (name, billing address, tax ID, phone, email, website, notes) and their contacts, each contact linked to a borrower; notes on either, and a timeline per company and contact of its bookings, invoices and payments, newest first. A company's page says what it owes now and has paid. An invoice or quote can be billed to the company, and its PDF prints the company's name, address and tax ID; a new invoice or quote of a company's contact starts billed to the company, with a link on the draft to bill the person instead. The Company on a person's own page is the same company: a name typed there links them to it (a new one is added), prices their bookings with its price list, and an administrator links everyone who came in with a company typed in from one page. CSV import and export (formula cells guarded). Deals go through the owner's own stages on a board, dragged or moved with a button, until they are won or lost with a reason; each is somebody's, and one whose day has passed asks on Home. Deleting a contact removes them from the CRM's tables, with deals that were with them alone and email shared about them. Uninstalling keeps the tables, warns first, and hands nothing to other plugins while off (`core.use('crm', …)` answers nothing); drafts then bill the borrower, while issued invoices keep the company they printed.

- **Alone:** Yes: companies and contacts. Price lists and billing need Pricing; company certificates need Insurance.
- **Proven by:** `crm.test.ts` (timeline order, deletion leaves nothing, CSV guards, company bill-to on the PDF; a contact's new invoice billed to the company with its address and tax ID on the PDF, billed to the person on request, a quote likewise; CRM off → the person), `crm-deals.test.ts` (stages, what a move does to each figure, a leaver's deals given on, no names in the activity record, what deleting a contact takes), `17-crm.spec.ts` (a company, its people, a booking and an invoice billed to it)
- **Not yet:** One board for everybody, not one for each kind of work; email campaigns; merging duplicate companies.

### Pricing and invoices

Rates and rules on the catalog; New booking shows each day rate and a running total, and a booking says its price before there is an invoice, both the total the draft invoice will have; invoices from a booking, with one short line for each kind of gear (its codes, how many, days, the price a day, the total), grouped as Settings → Documents says with a sum for each group, a PDF with letterhead and terms for staff and the borrower, attached to the invoice email. Quotes the borrower accepts or declines from a link (accepting books catalog gear), invoiced with the same totals, from the quote's page or the rental's Make an invoice (a draft priced by the rules before the quote was accepted says so, with a button to use the quote); a person's page says what they owe on open invoices and have paid; deposits paid alone through the payment providers; credit notes for refunds, each with its own PDF. The PDF prints the tax rate each invoice was totalled at, a Days column with the day rate, names in Latin Extended and Cyrillic, and Pricing's address under the letterhead when Settings → Documents has none. An issued invoice, a sent quote and a credit note print what they printed when fixed (who they were to, Pricing's address, the terms), after a borrower is renamed, the address changed, or Terms or the CRM uninstalled; a draft follows today's. A hand payment above what is owed and a discount above the charges are refused in words; a credit note gives back at most what was paid, up to the total. The list of bookings gains what each one comes to and what is still owed, to sort by, hide and save with the rest.

- **Alone:** Yes. Without the CRM, no company price lists; without Insurance, the waiver is always offered; without Terms, invoices keep no terms version.
- **Proven by:** `pricing.test.ts`, `pricing-money.test.ts`, `documents.test.ts`, `pricing-documents.test.ts`, `pricing-kept.test.ts` (probes: rename and a new address after issue, Terms and the CRM uninstalled, PDFs read back; a draft follows), `11-business.spec.ts`, `22-money.spec.ts`; payment methods and the cash drawer: `cash.test.ts` (expected = float + in − out over 2,000 random shifts, refusals), `30-consign-cash.spec.ts` (a cash payment counts, a short count shows the difference)
- **Not yet:** One tax rate (exact to three decimals: 8.875% taxes $1,000.00 as $88.75, `pricing-tax-exact.test.ts`; a fourth decimal is refused in words in Settings). Arabic, Hebrew, Greek, Chinese, Japanese and Korean characters print as "?" on PDFs (the page says so first, on the booking too). Invoices made before this change print "Tax" without a rate until recalculated; invoices, quotes and credit notes fixed before the `kept` column print today's borrower name, address, terms and bill-to (no back-fill). An overpayment through Stripe or PayPal is kept, not turned into a credit. Refunds are recorded, never sent to Stripe or PayPal. One cash drawer at a time (not one per till); no bank accounts or reconciliation.

### Packages

A rental house sets up its 1, 2, 3 and 5-ton grip and electric packages: the gear in each, and one price a day. Staff book one from the top of New booking and customers from the shop as one line that opens to show what is inside; nobody can take gear out of it, and anything else in stock can be added beside it. It is offered only while every piece in it is free. The counter still scans each piece out and in; the quote and invoice show the package once at its price, and late or never-collected packages are charged the same way. Changing a package changes no booking already made.

- **Alone:** Yes: packages book whole with no other plugin. Prices need Pricing, the website the Storefront.
- **Proven by:** `packages.test.ts`, `72-packages.spec.ts`
- **Not yet:** Prices are by the day only: no separate week price for a package.

### Storefront

A company's public rental site that search engines can read. All the gear there is to rent is on it. A checkbox on a model's or kit model's own page keeps it off, and the page holds its description for customers and, if wanted, a picture only the shop shows; the list and the spreadsheet do many at once. It opens with the first gear there is to rent: until then, and again once the last is taken off, nobody outside can open it, and the staff page says so. Then customers pick dates (with Opening hours, a closed day is refused there with the next day to use), search and filter by kind, price, what is free and the program's own fields, see how many are free (or only whether any is, where that is switched off), add to a cart that slides in over the page, check out with a damage waiver (or their own certificate, with Insurance), and land on a confirmation with the total, the deposit due now and a Pay button that opens Pricing's pay page; staff see the booking and, optionally, confirm each order first. Without email set up, orders wait on the staff page for a yes or a no. Its dates, packages and kinds of gear are on the home page, and its pages at `/gear`, `/packages`, `/cart`, `/about` and `/locations`; the old long addresses go on to them. An order holds gear only while something stands behind it: a deposit being paid (30 minutes, a setting), a link opened from an email, a signed-in customer, or staff who said yes. A website of the owner's own can do all of it through the API, with a key that may stand in a public page ([A shop on your own website](/docs/developers/shop-api)). What visitors searched for and didn’t find is counted, by its words only, so staff see what to buy next or what to call the gear they have.

- **Alone:** Yes, with no prices: an order is booked with no invoice. Prices, tax and payment need Pricing.
- **Proven by:** `shop-filters.test.ts` (each filter and the number beside it, the program's own fields, no number of free gear anywhere once it is kept back), `99y9c-shop-filters-and-cart.spec.ts` (filters, the cart over the page, too many asked for, and all of it without JavaScript), `shop-missed.test.ts` (each place once a day, nothing like a person’s details, gone after 90 days), `storefront.test.ts` (escaped structured data, sitemap and robots, dates, free never above `core.available`, the cart priced as the invoice comes out, an Opening hours refusal in its own words with nothing booked, `core.use` null when uninstalled, `findOrCreateBorrower`), `portal.test.ts` (an email on file held, confirmed once, expiring), `26-storefront.spec.ts` (installed, listed with a picture, signed out: no noindex, canonical, JSON-LD parses, dates, cart, keyboard-only checkout with an error summary, confirmation and pay page by keyboard, axe light and dark at 320 px on every customer page, staff see the booking), `74-home-page.spec.ts` (from the home page’s dates to the cart without JavaScript), `shop-guard.test.ts` (unpaid orders let go, limits per person and network, a payment that came too late), `shop-visitor.test.ts` (website keys: only listed sites, only a visitor's addresses, never another's order), `99p-shop-website.spec.ts` (the example website on another address, in a browser)
- **Not yet:** No address of its own (it lives under `/pub/storefront/`); one picture per product, not resized (no image library); no discount codes. A customer who types an email already on file waits for that address to confirm (or signs in to the Customer portal first); order history is the Customer portal's.

### Customer portal

Customers sign in with a one-time emailed link (no password) and see their own rentals, invoices and quotes, pay the deposit, accept a quote, upload a renewed certificate, book the same gear again, keep their name and phone up to date, change their email by a link to the new address, and download their records; with the CRM, their company's too. Staff see who has used it and sign them out; two customers with one email are each told which record the portal goes to. The Storefront holds an order whose email is already on file until that address confirms it. With Holds and strikes, a held customer sees until when and why. If it is switched on, they ask for more time: told at once when somebody else has the gear, and otherwise answered by staff in one press, which moves the return. With the Waitlist, they ask to be told when gear is free. A short list says what they still need before they can book: a hold, a payment, an agreement, training. With Incidents, once switched on, they report broken or lost gear while it is with them, with a picture. It is at `/account`, with Sign in, or My account, in the menu of the home page and the shop.

- **Alone:** Yes: rentals and details. Invoices, certificates, signed papers and holds show only with their plugins.
- **Proven by:** `portal-more-time.test.ts` (off by default, refused at once without saying who has it, the latest day that works, one open ask, one answer, a rule allowed once, a cancelled booking, the API), `portal.test.ts` (same answer for an unknown address, link kept as a hash, single use, expiry, per-address and per-network limits, sign out and out everywhere, staff sign-out, an expired session, every record and file checked against the signed-in customer, a quote of someone else's refused, CRM company scope, held orders confirmed once and expiring, signed in books at once, Book again), `27-portal.spec.ts` (order on the shop, sign in from the caught email, rental and invoice, the deposit paid through Stripe's stand-in, a certificate uploaded, Book again books at once, another customer refused every id, a held order confirmed by email, staff sign-out; axe light and dark at 320 px on every portal page; keyboard only from sign-in to the Pay button), `crossings.test.ts`, `74-home-page.spec.ts`, `counter-helpers.test.ts` (the list of what is needed; a problem reported on one's own gear only, a second report a note, off by default), `99j-counter-helpers.spec.ts`
- **Not yet:** No text-message sign-in; counted gear can't be reported from the account; no saved payment cards; a customer can't cancel or change a rental themselves (they call, or ask for more time); extra days aren't added to the invoice; the company view lists colleagues' rentals but Book again books under the signed-in customer only.

### Suppliers and subrentals

A booking short of gear gets it from a supplier for set dates: counted only for bookings wholly inside them, labeled on arrival, scanned out and in, sent back (retired) and never counted as yours afterwards; shortening or cancelling it is refused while a booking relies on it, naming the booking. Its cost shows on the booking and is offered to other plugins. Purchase orders with a PDF; receiving one adds the gear in one step. Gear that belongs to somebody else says whose it is and what they get on its own page, an item's or a counted model's: it is consigned there, and their share changed.

- **Alone:** Yes. Without the CRM, suppliers are typed in; without Pricing, no consignment payouts.
- **Proven by:** `supply.test.ts` (lent stock against a brute force over 1,000 random sets, inside-the-dates rule, shortening and cancelling, PO totals and statuses, refusals), `supply-db.test.ts` (availability inside the dates only, a booking named on a refused shorten and cancel, a fill that fails makes nothing, scanned outside the dates refused, return refused while out, items retired, PO received once with items and counted stock, a failed receive adds nothing, ledger checks), `consign.test.ts` (shares never more than a line, owners plus house exactly the net over 2,000 random invoices, counted units, statement, refusals), `consign-part.test.ts` (consigned on the item's and the counted model's page, another share from now on, no more pieces than are left), `30-consign-cash.spec.ts` (consigned at 40%, booked, paid, 40% owed, payout to zero, end refused while out then done), `35-supply.spec.ts` (short by 2, subrented from the notice, cost on the booking, labels, return refused then done; PO received adds 2 items; axe light and dark at 320 px)
- **Not yet:** Counted gear can't be subrented (labeled only). Consignments count labeled items and counted pieces, not items inside kits; the owner's share is owed only once an invoice is paid in full (part payments add nothing until then); one currency per statement. Overdue gear on a subrented item past the subrental's end is counted twice (safe: never overbooks). A bill can name its order, and the two aren't compared line by line. Paying a bill writes the payment down: no money moves.

### Job profit

Every booking says what it earned: what comes in, less what was rented in, ordered, driven and repaired for it, and what a day of your own gear costs you. Say once what a day of each thing costs: on the model's or kit model's own page, for many at once in the list, in the spreadsheet, or filled in as a share of the day rate. The margin is on the booking's page with where each sum comes from, and what isn't known yet stands beside it. A list shows the bookings that lose money, planned ones too, right after anything of theirs changed, and reports show what bookings earned and how much of what is booked is paid. Changing a cost leaves old margins as they were.

- **Alone:** Yes, but it needs something that says what comes in. Without Pricing there are only costs.
- **Proven by:** `job-result.test.ts` (missing is never nothing, two currencies never added, a plugin that fails is said), `profit.test.ts` (with the real plugins: an accepted quote, then its invoice in its place; deposits, discounts and credit notes; gear put on after the invoice; late days; a bill in place of its order, shared over its lines to the cent, kept gear not charged, gear rented in not charged as your own, old margins untouched by a new cost, final said once, a loss in the list, the widget and the reports at once, only administrators, no margin to a key that may only read reports), `99y-job-profit.spec.ts`
- **Not yet:** Rent, wages for hours on no booking, and gear you bought aren't in it. One currency.

### Time on bookings

Staff press Start on a booking when they begin to prep, pull, check in or put away, and Stop when they are done, or write the minutes down afterward, for whoever helped too. Where nobody did, their scans stand in, said to be an estimate. Say what each person is paid and what comes on top, and every hour gets its cost, kept as it was that day. With Job profit it is a cost of the booking, before the work is done too, from what the last ones took. Reports show which bookings, customers and gear take the most work, and how many paid hours were on no booking.

- **Alone:** Yes: hours by booking. Margins need Job profit, and the share of paid hours needs Time tracking.
- **Proven by:** `booking-time.test.ts` (one timer a person, a timer left on counts nothing and is said, clocking out stops it; no minute on two bookings or beside a timer, breaks left out, a timer for one job never hides the scans of another, an estimate taken off stays off, a day too long is asked about; a raise changes nothing old; what isn't known is said and never a zero; a booking that was over before the plugin came keeps its margin; no cost on any page, report or address without the right), `99y2-booking-time.spec.ts` (Start and Stop from the booking's page, minutes after, a cost an hour, the margin, a phone without JavaScript, light and dark)
- **Not yet:** One cost an hour for each person: overtime and weekend pay aren't told apart. Time belongs to a booking, not to one piece of gear on it. Time on a project that is no booking's stays a cost line in Projects.

### Projects and jobs

A project groups bookings as jobs (prep, shoot, wrap) for a customer or CRM company, with a type and an administrator-set status list; deliveries and collections with an address, a window inside the booking and a driver, on a printable day's run sheet; services (hour, day or each, with a price and an internal cost) on a job's quote and invoice through Pricing; job results, income against costs; Close and lock freezes the results and refuses the jobs' gear and return-time changes, in words, until an administrator reopens it. With Calendar, deliveries and collections show on the week. The list of bookings and Who has what gain the project, in its own color.

- **Alone:** Yes. Without Pricing, no rental total; without the CRM, no company; without Calendar, only the run sheet shows deliveries.
- **Proven by:** `projects.test.ts` (status list moves, never into the closed status or while locked; money and quantities as typed; a window outside its booking and a driver in two places refused; results added up with invoiced, estimated, cancelled and project-level lines; in the database: two jobs, one project per booking, a service on Pricing's invoice, another plugin's cost counted, close refusing `setLine`, `changeReturn` and the project's own writes, reopen by an administrator only; the audit log holds no names or addresses), `33-projects.spec.ts` (a service refused then added, a project with two jobs, a service on the shoot, a delivery refused outside its booking then planned with a driver, the run sheet, the booking's notice and link, costs $440.00, Close and lock, the gear change refused on the booking page, reopened and the change goes through; axe light and dark at 320 px on every Projects page), `crossings.test.ts`
- **Not yet:** No files on a project; no contacts of its own beyond the customer and CRM company; its page doesn't list the crew of its jobs (Crew on jobs keeps them by booking); a delivery names no vehicle (Vehicles keeps those by booking); no delivery note PDF (the run sheet prints from the browser); what gear hired in cost comes from Suppliers and subrentals; results are before tax and in the program's one currency; changing a booking's pick-up time isn't a core action, so the lock guards gear lines and the return time.

### Rental documents (Pricing)

A quote in two versions is chosen by the customer (B accepted, A not chosen; an expired or decided quote refused); a contract from it signed online by the customer and countersigned by staff, its PDF with a fingerprint; a booking billed 50% then the rest, the parts adding up to the whole; proformas with their own numbers converted into invoices; counter receipts; a delivery note PDF with the checkout list's table; numbering rules that never hand out a number twice.

- **Alone:** Part of Pricing.
- **Proven by:** `rental-documents.test.ts` (numbering and its register, a yearly reset and skipping; partial totals with a 2,000-run property test and refusals; versions chosen and refused; contract signing order, locked signatures, the PDF's fingerprint; proforma and receipt numbers; the pick list), `34-rental-docs.spec.ts` (two versions, B chosen signed out, contract signed by drawing and countersigned, 50% then the rest, delivery note text read back, axe light and dark at 320 px on each new page)
- **Not yet:** Not yet: contract templates (one Terms document per contract), an email for the contract link (staff copy it), staff drawing a countersignature (typed name), a partial-fill of an uneven period plan's calendar (staff pick each period), a public page for proformas and receipts (staff download them), and a delivery note per handover (one per booking).

### Price lists and damage waiver (Pricing)

An administrator makes a named price list (a percent off day rates, a category with its own percent) and gives it to a borrower (the Price list on their page, many at once in the list, or the spreadsheet) or to a CRM company; new invoices and quotes for that customer, or a contact of that company, price rental lines with it and each line says so ("at the Production house rate, 15% off $45.00"); a person's own list comes before their company's; issued invoices keep what they printed. A damage waiver (a percent and a name in Pricing's settings, off by default) is added to or taken off a draft invoice by staff, or added by itself to new invoices for customers without a valid certificate (Insurance); it is one line worked out from the rental lines, taxed with them, and the Storefront and its kiosks charge this same percent (the Storefront has no waiver setting of its own; an old one is moved into Pricing's the first time the shop asks).

- **Alone:** Part of Pricing. Without the CRM, a price list is set per customer only.
- **Proven by:** `price-lists.test.ts` (per-category prices rounded to the cent, company against person, an issued invoice unchanged after the list changes and is deleted while a draft takes it, quotes from a booking and catalog gear added, administrators only, a reused borrower id doesn't inherit a list, lists given in an older version kept, a shop order at the shop's rates), `waiver.test.ts` (the amount and its tax adding up, worked out again when the rental changes, added and taken off, none with a valid certificate, issued kept, the Storefront's waiver and total the same as staff's), `41-price-lists.spec.ts` (a list given from a company's page, a contact's invoice priced and worded, the waiver added, the PDF read back, the list changed and the issued invoice not; axe light and dark at 320 px on the price list pages and the draft invoice)
- **Not yet:** Price lists are a percent off, not a separate rate per model or a rate for a length of rental; one list per customer; Storefront orders are priced at the shop's public rates whatever list the customer has. The waiver is a percent of the rental only (no fixed amount, no per-line choice) and isn't on quotes. Changing a list or the waiver percent changes drafts only when they are recalculated.

### Stripe, PayPal

A Pay button on open invoices; paid only when the provider says so, once.

- **Alone:** They take payment on Pricing’s invoices: alone, there is nothing to pay.
- **Proven by:** `pricing.test.ts`, `11-business.spec.ts`
- **Not yet:** PayPal has no webhook: a tab closed before it comes back here takes no money, and the invoice stays open.

### Postmark, EmailIt

The program's email through that service, attachments included. Once connected, an email that comes back is marked in the email log, on the person's page and under the bell, and can start a workflow.

- **Alone:** Yes: they replace SMTP for all email.
- **Proven by:** `email.test.ts`

### Mailboxes

Somebody reads, answers and sorts their own email here, beside the bookings it is about. Nobody else sees it, administrators included. They share one conversation on a booking, a company or a deal, and the team reads it there, with what comes in later. An email becomes a contact or a deal in one press. Invoices and quotes go from their own address when they choose so.

- **Alone:** Yes, with an address and an app password. The sign-in buttons need Google or Microsoft sign-in, and making a contact or a deal needs the CRM.
- **Proven by:** `mailbox.test.ts` (against a pretend mail server: nobody reads another person's mail, in a page, a file or the API; sharing copies one conversation and taking it back removes it; one press sends one email), `mail-server.test.ts`, `mail-reading.test.ts`, `99n-mailboxes.spec.ts`
- **Not yet:** HTML email is shown as words, without its pictures. Mail from before the last 30 days isn't listed. No real Gmail or Outlook account was used in the tests.

### Vehicles

Somebody books the van in one press, with everything that lives in it, and with a loadout for the job when they want one. One label takes it all out. The program writes the trip: who drives, what the dial said going out and coming back, what it cost. The van is never promised twice, and not on days it is in the shop. A month before its insurance runs out, the program says so. The kit's own page has the plate, the next paper to run out and the next service.

- **Alone:** Yes. Loadouts need Packages.
- **Proven by:** `vehicles.test.ts` (a blocked van can't be booked, a block a booking needs is refused, two of a kind are counted right, trips open and close with the scans, a trip's cost by hand, each paper is told of once, the weekly time keeps its hour when the clocks change, plate and next paper on the kit), `99o-vehicles.spec.ts`
- **Not yet:** A customer isn't charged by the mile: put a line on the invoice. The load's weight isn't added up against what the vehicle may carry. A delivery in Projects names a driver, not a vehicle.

### Crew on jobs

A booking needs two grips and a driver. Somebody writes the places on it, drags a name onto each on one plan, or asks three people at once: each gets a page of their own, and the first yes has the place. Nobody is put on two jobs at a time, and somebody who is away is said by name first. When the booking moves, one press moves the places, and the plan shows who hasn't said yes to the new times. What each person costs and what the customer pays for them stand on the booking, and count in its profit.

- **Alone:** Yes. Staff who are on a shift or have time off show as taken with Staffing schedule, drivers with Vehicles and Projects. Without them, only the crew's own jobs and days away count.
- **Proven by:** `crew.test.ts` (no one on two jobs at once, the first yes has it and the second is told so, a yes counts only for the times it was said to, a refusal changes nothing, a link opens one question, whoever may not see pay never gets it, costs by the hour, the day and the job), `99y6-crew.spec.ts` (dragged both ways, asked and answered without a sign-in, the same without JavaScript)
- **Not yet:** What a customer pays for crew isn't put on the invoice by itself. There is no job board, and no contracts or papers for each freelancer. Travel time between two jobs isn't added: leave the gap yourself.

### Tasks

Somebody writes down what has to be done, by when and by whom, on the page of the booking, the customer or the piece it is about. It stands on that person's Home and under the bell, and on the Calendar. When it is done, one press says so. One that comes back each week makes the next by itself. When somebody leaves the staff, their tasks go to somebody else.

- **Alone:** Yes. With Calendar, a task stands on its day.
- **Proven by:** `tasks.test.ts` (whose it is, what is late by the shop's calendar, one that repeats made once, a record that is deleted or whose number is given out again, a leaver's tasks given on, the API by the same rules)
- **Not yet:** No steps inside a task and no files on one. A task is one person's, not a group's.

### Keywords

Somebody puts their own words on anything: "Needs two people" on a crate, "Pays late" on a customer. They are added and taken off on the record's own page, kit models too. Words can stand in sets. Pressing a word shows everything it is on, whatever kind it is.

- **Alone:** Yes.
- **Proven by:** `keywords.test.ts` (one word is one word however it is typed, only an administrator changes or deletes one, the words of a person who is merged go along, and a deleted record's aren't on the next one that gets its number; added and taken off on a person's and a kit model's page)
- **Not yet:** The gear lists can't be narrowed by a keyword: open the word to see its gear. People don't see the words on them.

### Workflows

Somebody who runs the place says "when this happens, do that" by putting steps in a row, and sees it drawn. A try walks through with a real record and changes nothing. Once it is published it works by itself, as the person who published it, and each run has a page that says what every step did. It can take the place of any automatic email. How to use it: [Workflows](/docs/developers/workflows).

- **Alone:** Yes: every step of the core is there. Each plugin that is installed adds its own.
- **Proven by:** `workflow-engine.test.ts` (one press sent twice, two processes at once, a stop in the middle, a call cut off, a role made smaller), `workflow-flow.test.ts`, `workflow-pages.test.ts`, `99l-workflows.spec.ts` (built in a browser, at phone width and without JavaScript)
- **Not yet:** No code of your own and no web search, on purpose. Asking an AI model needs the AI booking helper with a model set. A run is looked at once a minute, so a wait can end up to a minute late.

### Webhooks

Signed posts to other systems, retried, with a log; plugins' own events offered beside the core's. In the menu for administrators.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `webhooks.test.ts`, `hooks.test.ts`, `12-checks-and-uninstall.spec.ts`
- **Not yet:** Events while uninstalled aren't sent later (by design).

### Slack alerts

An administrator pastes a Slack incoming-webhook address (stored encrypted) and ticks what posts: a booking made, gear out, gear back (scans on one booking in the same minute are one message with the count), gear overdue (once per booking), a payment received (Pricing) and an incident reported (Incidents and repairs). Each message is a short sentence with a link to the record when ORIGIN is set (the page says when it isn't). Sent in the background from the audit log, retried after 1, 5, 30, 120 and 360 minutes, so a checkout never waits on Slack. Only `https://hooks.slack.com/services/…` is posted to. Send a test message; the page lists recent sends and failures with Try again. Booking numbers only unless names are ticked; a name can't mention the channel.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `slack.test.ts` (the sentences; once per event; scans grouped; overdue once; payment and incident from their audit rows; only ticked events; a 500 retried after its backoff and a 404 failed after the last try; a non-Slack address refused by the test button and nothing queued for it; nothing while uninstalled or from the gap), `40-counter-slack.spec.ts` (test button refused without an address, then a test and a booking reach a stand-in Slack; axe light and dark at 320 px)
- **Not yet:** One channel; no buttons or threads in Slack; no other chat services.

### Microsoft Teams alerts

An administrator makes a webhook for a Teams channel (Workflows: “Post to a channel when a webhook request is received”, or an older Incoming Webhook), pastes its address (stored encrypted) and ticks what posts: a booking made, gear out, gear back (scans on one booking in the same minute are one card with the count), gear overdue (once per booking), a payment received (Pricing) and an incident reported (Incidents and repairs). Each is a card in the channel: one sentence and an Open it button to the record when ORIGIN is set. Sent in the background from the audit log and retried, so a checkout never waits on Teams. Only Microsoft's webhook hosts are posted to. Send a test message; the page lists recent sends and failures with Try again. Booking numbers only unless names are ticked; a name can't add bold text or links.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `teams.test.ts` (the card's sentence and button; Microsoft hosts only; once per event and scans grouped; names escaped; payment and incident; a 429 retried after its backoff; the test button refusing another host and reaching a stand-in; nothing while uninstalled)
- **Not yet:** One channel; no replies, mentions or chats with people (that needs Microsoft sign-in, the Microsoft plugin's); cards carry one sentence.

### Class rosters

An administrator downloads the template, fills in a class per row (Class, Student name or First name and Last name, Student ID, Student email; Instructor and Term optional; a row with an ID needs no email; a file with no Student ID column is matched by email, and the check says so) or exports one from the school's system (Section or Period is read as the class, SIS User ID as the student ID, a login that is all emails as the email, “Lopez, Ana” as Ana Lopez), and chooses the file (or pastes it). A file with no class column is asked which class it is. A heading it doesn't know can be said to be one of these: the answer is remembered, and the file is chosen again, because nothing from an unknown column is kept. The header row is checked first. Then every row is shown before anything is saved: the classes, how many people are on file (matched by student ID first, then email) and how many will be added, and each row left out with its line number and the reason (no student ID in a file that has them, one that isn't 3 to 40 letters and digits, the same ID on two rows with different emails). Where nobody has a row's ID or email but somebody of that name is already here, Import asks whether they are the same person: the same person gets the email, ID and class, someone new is added, and nothing is imported until it is answered. The student ID is scrambled before the check is stored, so a roster waiting to be imported holds no readable ID. Import adds the new people, gives each their student ID (kept as a keyed scramble plus the last four characters, see [Student IDs](/docs/hosting/student-ids)), puts everyone in their classes and, with the setting, makes each one's group their class. Importing again changes nothing. Each class has a page of its students (ID shown as its last four) with what each has out. Matching by email only, even when a file has IDs, is a setting. Removing a student or a class never deletes the person. Productions, Semesters and Insights ask it for classes and their students. The list of bookings and Who has what gain each person’s classes and who teaches them, to sort and narrow by.

- **Alone:** Yes: classes and students. Without Productions, Semesters, Certifications or Lab check-in, nothing else uses the classes.
- **Proven by:** `rosters.test.ts` (header names, rows checked with line numbers, a name already here asked about and never added twice, the ID decides who a row is, an email on file with another ID refused, no table holding a readable ID, old IDs moved to the person and wiped), `department-plugins.test.ts`
- **Not yet:** CSV only, no school-system link; a student needs an email or an ID (a list of names alone is refused, saying so); one group per person (the last class imported).

### Google, Microsoft

Staff sign in with their work account; with Email features, one mailbox sends and is read by the AI helper.

- **Alone:** Yes: needs no other plugin.
- **Proven by:** `sso.test.ts`, `11-business.spec.ts`
- **Not yet:** One mailbox each; no menu entry (Settings only).

### API

Other programs, phone apps and AI assistants (over MCP) read the catalog, availability, bookings, borrowers and (with Pricing) invoices; make, change and cancel bookings; check gear out and in; change items; add borrowers; and suggest settings an administrator applies. All through the core's own rules, with scoped keys shown once and turned off at once; every list takes `updated_since`, and deletions are listed, so a copy stays right. **Phones and apps** (a setting, off to begin with): a person makes a code that works once for 10 minutes, scans it with an app, and the app does what their role allows, under their name, until it is signed out. Other plugins add addresses of their own.

- **Alone:** Yes. Invoices need Pricing.
- **Proven by:** `api.test.ts` (`updated_since` on every list: only rows changed since, a booking through its lines, a model through its items; invoices through Pricing's services with totals and lines, a payment shows up since, 404 in words without Pricing; every route in the OpenAPI document and every handler routed; keys hashed and compared in constant time; scope refusals; a booking made through the core, refused when not free and by Borrowing limits; cancel; audit holds the key's id only; a turned-off key refused; the per-key limit), `api-writes.test.ts` (each scope opens only its own addresses; items found and changed a field at a time; lines, return time, check-out and check-in by the core's rules; an `Idempotency-Key` does a thing once; MCP: a tool answers what its address does, only a key's own tools, both protocol versions, the refusals the protocol asks for), `api-apps.test.ts` (a code works once and not late; a role changed counts at once; an app's token opens no page and a browser's no address; every way of ending it; a scan looked up, counted, sent late; deletions; a made-up plugin's addresses answered, documented and offered as tools), `api-contract.test.ts` (nothing released is taken away), `76-phones-and-apps.spec.ts` (the setting, a code and its picture, an app connected and signed out, without JavaScript, 320 px, light and dark), `59-setup-guide-and-mcp.spec.ts` (an assistant suggests a change and a person dismisses it), `29-api-roles.spec.ts` (a read-only key reads and is refused a POST; a write key books and the booking shows on its page; turned off; axe light and dark at 320 px)
- **Not yet:** No adding or deleting models and items, no writes to invoices; assistants that only connect by signing in can't use a key; borrowers can't sign in from an app, and nothing is sent to a phone; limits are in memory.

### Set-up guide (core)

An administrator answers ten questions, sees which plugins, settings and words would change, and applies the ones they leave ticked; an assistant's suggestions wait in the same place.

- **Alone:** Core: always on.
- **Proven by:** `setup-guide.test.ts` (every answer can be applied; nothing changes before Apply; only what is ticked, once; not by someone without Settings; a saved password kept and never shown), `59-setup-guide-and-mcp.spec.ts` (start to finish without JavaScript; axe light and dark)
- **Not yet:** It only adds: it never uninstalls or turns a setting off for a "no".

### Custom roles (core)

Administrators define roles from permissions the core and plugins declare; Administrator and Staff are presets that work as before; the last administrator keeps every permission.

- **Alone:** Core: always on.
- **Proven by:** `roles.test.ts` (property test over 2,000 random roles: allowed exactly when the role holds the permission; presets; the route table; the last administrator refused a change, by themselves too; a role in use can't be removed; audit with ids and counts), `29-api-roles.spec.ts` ("Counter only" checks gear out, has no Settings or Borrowers link, and Settings, Borrowers and New booking answer 403; axe on Roles light and dark at 320 px)
- **Not yet:** No per-record permissions (only their own bookings, one location); no role for borrowers.
