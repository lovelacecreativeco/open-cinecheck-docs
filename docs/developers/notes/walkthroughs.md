---
title: "Two days at the counter"
description: "Two worked days, at a school and at a rental house, and what got in the way."
---

A walk through one day at a school media room and one at a small rental house, done by hand in the browser on a fresh
install (version 0.18.0), mostly at phone width (375 px) with a check at 1280 px. The aim is not to find every bug
but to rank what gets in the way of a real day. Fix from the top.

## The scripts

**School media room (Northside High Media).** A teacher runs the room between classes.

1. First run: High school media program, the School set, Repairs and damage, Return reminders.
2. Bring in the gear list the room already keeps: name, category, serial, quantity, kit.
3. A student who isn't in the system yet walks up for a camcorder and a tripod.
4. The camcorder doesn't come back: mark it lost.
5. Bring in the class roster for Video 2.

**Small rental house (Harbor Rentals).** One person at the counter, the phone ringing.

1. First run: Rental house, with its sample, and the Rental house set.
2. Hand over the sample rental's gear (no labels yet).
3. It comes back with one piece damaged.
4. A new customer from a company with a price list phones for a camera, lights and batteries, Friday to Monday,
   and asks what it will cost.
5. Look at the same rental at desk width.

## What gets in the way, worst first

| # | Who | What happened | Why it matters | Suggested fix |
|---|---|---|---|---|
| 1 | School | A walk-up checkout asked for **two signatures in a row**: the yearly user agreement, then the checkout agreement, each a full screen of ticks and a signature. One camcorder took about 15 taps and 6 page loads. | This is the most common thing a school does. It sets the pace of every class change. | When both are due, one signing screen with both. Let the School set turn on one agreement, not both. |
| 2 | School | **"Start scanning instead" stops adding after a signature.** It promises each label scanned is added; after the signing screen sends you back, the next label (the tripod) was refused: "Tripod isn't on this checkout." | The person at the counter thinks it went out. It didn't. | Keep the scan-first mode on the checkout itself, not in the page address, so any page that links back keeps it. |
| 3 | Rental | **No price while booking.** New rental shows no rates and no total. The quote comes two pages after booking (a page with one button, then the draft). The rental's own page never shows a total. | "What will it cost?" is the first question on the phone. | Show each line's rate and a running total on New rental, and the total on the rental's page. Make the quote in place. |
| 4 | Rental | **Two different "companies".** The customer form has a free-text Company; CRM has real companies with price lists. A customer typed in as from Bright Lane Films got the full rate, billed to the person. "Bill a company instead" is a manual step on the quote. | Price lists are the reason a production house rents from you. | The customer's company is the CRM company (pick or add), and its price list applies when the rental is priced. |
| 5 | School | **Class rosters can't be imported out of the box.** The roster matches by student ID, which needs a SECRET_KEY on the server. The import refuses with a message about environment variables. It is step 1 of the School set's getting-started list. | A teacher can't fix a server setting. The set promises rosters and they don't work. | Make a key on first run and keep it, or have the School set match by email until a key is set. |
| 6 | School | **Today's "Import your gear" goes to the wrong importer.** It opens the Items sheet, which drops the quantity column, so "8 tripods" comes in as one. The short gear list reads quantity, but you have to find its link in a warning. | It's the first thing a new room does. | One importer: the Items sheet reads a quantity column and adds that many. |
| 7 | School | **Small things each become a labeled item.** 12 SD cards came in as 12 items, each needing a label. Counted stock exists but the import never offers it. | Nobody labels SD cards. | Let the gear list mark a row as counted (no labels), or ask when a quantity is over some number. |
| 8 | Both | **The item page says "In service" while it's out with someone.** Who has it is only in the History list near the bottom. | "Where is this camera?" is asked every day. | Put "Out with Ada Park, due Wed" at the top, next to the status. |
| 9 | Rental | **Damage is reported on its own page after the return.** Check-in doesn't ask how it came back, and marking it Lost isn't offered there (the plan's step 3b). | The return is when you notice. | A "came back damaged / missing" choice on the check-in result. |
| 10 | Rental | **The Check out and Check in scan boxes are on the page at once** while gear is still to go out. | Easy to scan into the wrong box at a busy counter. | Show Check in only once everything booked is out, or behind a tab. |
| 11 | Both | **Setup shows every goal to everyone.** A rental house sees "Classes and terms" and "Lab check-in"; a school sees "A website to rent from". Only rental houses get sample gear to try. | First run is when people decide whether this is for them. | Show the kind's goals, fold the rest. Give schools a sample too. |
| 12 | Both | **New booking: changing the dates needs a press** ("Show what's free for these dates"), and the gear list has no search. | Fine at 7 models; slow at 300. | Update the counts when the dates change (keeping the button without JavaScript), and add a filter box. |
| 13 | Rental | Friday 9 AM to Monday 5 PM was priced as 4 days. I didn't check whether Pricing has a weekend rule. | Rental houses often charge a weekend as one day. | Check; if missing, a "weekend counts as" setting. |
| 14 | Rental | The Customers list at phone width shows unlabeled "— — 2". The menu's "Shop" area opens Reminders. | Small, but it reads as unfinished. | Label the cells; open the Shop area on its first page. |
| 15 | Both | The sample-data scripts (`scripts/seed-rental.mjs`, `seed-demo.mjs`) fail on the current setup page. | The README and the gallery depend on them. | Update them for the "Start with" question. |

**Fixed while walking:** Today kept offering "Install the School set" after Setup had installed it
(`src/routes/+page.server.ts`).

**Fixed since (0.19.0):**

- Item 1: the two agreements are signed in one hand-over. On a checkout with no gear yet, the user agreement no longer
  asks to be signed first; it waits for the gear. Signing either one goes straight on to the other when it is due,
  locked screen or not, and back on the checkout a "Check it out now" button in the Signed notice sends the waiting
  gear out. It is still two pages to sign, one after the other, not one combined page: each stays its own signed
  record.
- Item 2: a checkout started by scanning remembers it on the booking (migration 032), so every later visit keeps adding
  each label scanned. `tests/e2e/57-walk-up-signing.spec.ts` walks both.
- Items 3 to 15 are fixed too (0.20.0 to 0.22.0):
  - 3: New booking shows day rates and a running total, and the booking's page its price, both what the draft invoice
    comes to.
  - 4: the Company on a customer's page is the CRM's company, with its price list and billing.
  - 5: a server on SQLite makes a key of its own, so rosters and saved passwords need no setting. Postgres still needs
    `SECRET_KEY`.
  - 6 and 7: the Items sheet reads a quantity column, and its check asks which things are only counted.
  - 8: the item's page says who has it and when it is due, at the top.
  - 9: a check-in's answer has "Came back damaged?", and each item still out "Missing or damaged?".
  - 10: Check in is folded while gear is still to go out.
  - 11: Setup shows the goals for the kind of place chosen and folds the rest; schools can start with a sample.
  - 12: the free numbers follow the dates, and the gear list has a search.
  - 13: Pricing already had it: Settings → Pricing → "Weekends count as days".
  - 14 and 15: phone lists name every value, the Shop area opens on the shop, and the sample scripts run.
  - `tests/e2e/60-first-day.spec.ts` walks the first day of each on a server with no settings.
- Still there: a label scanned after the checkout agreement is signed is added, but waits for a new signature, since
  that agreement covers one list of gear. Scanning everything before handing the screen over avoids it.

## What worked

- Handing over gear without labels: open the line, press a code, the list stays open for the next one.
- Scanning a return: a clear "is back, 2 still out" answer.
- The import check before anything is saved, with each problem by row and plain reasons.
- The signing screens: readable at phone width, a lock for handing the phone over, a typed-name fallback.
- The rental page at desk width: the scan box, what's on the rental and what's handed over side by side.

## The pattern

The custody loop at the center (book, scan out, scan in) holds up for both. The friction is where a plugin meets the
counter: agreements stack up on a checkout, pricing lives on pages after the booking, rosters need a server setting,
and two importers split one job. That points to the next work being the seams, not new features: items 1–6 above.
