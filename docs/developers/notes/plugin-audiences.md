---
title: "Who each plugin is for"
description: "Which rooms each plugin suits, and how its words follow the program’s."
---

Open CineCheck serves schools (high school and college media, theater and music programs) and rental houses. This is
the audit of every bundled plugin: who it is for, how its wording follows the program, and which kind of person it
works with. The tags are each plugin's `bestFor` (Settings → Plugins filters by them); `tests/unit/plugin-audiences.test.ts`
checks them and `tests/unit/plugin-audience-words.test.ts` opens every shared plugin's page at a rental house and at a
school and checks the words.

## How wording follows the program

- **The site's words.** First run picks a template, and the template picks the words: a school says Student and
  Checkout (a theater program Pull, a music program Loan), a rental house Customer and Rental, a library Member and
  Loan. An administrator can change them under Settings → General, in Words. Plugins write "borrower", "booking" and "gear" and the
  site's words go in their place: on cards and settings always, and on a plugin's pages through `inSiteWords` or by
  reading `ctx.terms` ([Writing a plugin](/docs/developers/plugin-contract)).
- **Shared plugins never name one audience.** A plugin both kinds use never says student, class, teacher or school,
  nor customer, rental or shop, in its own words. What an administrator or staff member typed (a rule, a note, a
  closure's name) is shown as typed.
- **One-audience plugins use their audience's words.** Class rosters says students and classes; Pricing says customers
  and invoices. They show only where they fit: the "Best for" filters and starter sets keep a school from meeting
  Pricing first, and a rental house from meeting Class rosters.
- **Where a partner's words appear.** A "Works with" line may use its partner's words ("a held customer sees why in the
  portal" reads "a held borrower…" and becomes Customer at a shop): the line only matters when both are in use.

## People and how plugins tie to them

| Kind of person | At a school | At a rental house | Plugins that use it |
|---|---|---|---|
| The borrower record | A student, with a student ID kept as a keyed scramble plus its last four ([Student IDs](/docs/hosting/student-ids)) | A customer, often a contact at a company (CRM) | every plugin |
| Their group | Their class (Class rosters can set it) | Their company (CRM) | Borrowing limits, Insights |
| Who approves | The class's instructor, or anyone with the role (Productions) | An administrator | Productions, Room bookings, Equipment handoff |
| Who works the counter | Staff and student workers (Student workers, Time tracking) | Staff | Staffing schedule, Counter screen |
| How they sign in to see their own | The user agreement on the kiosk; no student accounts | The customer portal, by an emailed link | User agreement, Kiosks, Customer portal |

## Every plugin

"Both" plugins are checked at a rental house and at a school by the words test above.

| Plugin | For | Wording | Works with |
|---|---|---|---|
| AI booking helper | Both | Site's words (`inSiteWords`) | |
| API | Both | Names its resources (bookings, borrowers) for programmers | Pricing |
| Borrowing limits | Both | Site's words | |
| Calendar | Both | Site's words | Productions, Projects, Semesters |
| Checkout agreement | Both | Site's words; the first default text says "school work" only until a rental house's template replaces it | User agreement, Terms, Customer portal |
| Counter screen | Both | Site's words | |
| Reports and dashboards | Both | Site's words; money only with a plugin that counts it | Pricing, Semesters, Workflows, Insights |
| Email (Postmark, EmailIt), Notifications, Slack, Teams, Webhooks | Both | Site's words; invoice events only appear with Pricing | |
| Google and Microsoft sign-in | Both | No audience words | |
| Holds, strikes and no-shows | Both (was School) | Hold, strike and no-show suit both: a three-strikes late policy is as common at a rental house as at a school | Semesters, Customer portal |
| Incidents and repairs | Both | Site's words on its pages (`inSiteWords`); what staff typed is kept | Maintenance, Pricing |
| Insights | Both | Site's words | Dashboards |
| Job profit | Rental house | Site’s words; costs and margins, no school words | Pricing, Suppliers, Vehicles, Incidents |
| Time on bookings | Rental house | Site’s words; hours and what they cost, no school words | Job profit, Time tracking |
| Group email, Inventory audits, Label stocks, Long loans, Mailboxes, Maintenance flags, Morning list, Picture search, Quick checkout, Reminders, Shift notes, Tags, Waitlist, Workflows | Both | Site's words | Maintenance: Incidents |
| Kiosks | Both | Site's words ("Self-service screens for students") | Pricing |
| Opening hours and closures | Both | Site's words on its pages (`inSiteWords`) | Semesters, Storefront |
| Staffing schedule | Both (was School) | Counter and lab shifts, no school words | |
| Training and certifications | Both | Site's words | Class rosters, Productions |
| Class rosters | School | Students, classes, instructors, student IDs | Productions, Semesters, Certifications, Lab check in |
| Equipment handoff, Walk-in checkout | School | Site's words | |
| Lab check in and out | School (was College only) | Labs and their rules | Class rosters |
| Productions | School (was College only) | Productions, scenes, crew, instructors | Calendar, Class rosters, Certifications |
| Vehicles | Rental house, college | Vans and trucks, whoever drives them; no school words | Packages |
| Crew on jobs | Rental house, school, college | Places, the crew and what they do; no school words | Vehicles, Staffing schedule, Projects, Calendar, Pricing, Job profit |
| Tasks | Both | Staff and what they have to do; no school words | Calendar, Notifications |
| Keywords | Both | Whatever words you make | |
| Room bookings | School | Staff request a room and an administrator approves | |
| Semesters | School | Terms, breaks, return-by days | Calendar, Opening hours, Class rosters, Holds |
| Student workers, Time tracking | College | Student workers and their hours | |
| User agreement | School | The program's use policy, signed once | Checkout agreement, Terms |
| CRM, Customer portal, Insurance, Pricing, PayPal, Stripe, Projects, Storefront, Suppliers, Terms | Rental house | Customers, companies, quotes, invoices, jobs | each other |

## What changed in this audit

- Holds, strikes and no-shows and Staffing schedule are tagged for rental houses too.
- Productions and Lab check in and out are tagged for high schools too.
- Opening hours said "each rental's page" and Incidents "the rental's invoice" at every program; Kiosks and two
  "Works with" lines said "customers". All now use the site's words.
- Opening hours and Incidents put their own page words in the site's words, so a school reads Checkout and Student
  where they said Booking and Borrower.

## Not yet

- Room bookings is for staff booking rooms. A rental house renting a studio to a customer would need prices on rooms.
- Student workers and Time tracking are tagged College: a high school that pays student staff can still install them.
- The words test opens each shared plugin's main page empty. Pages that only appear with records (an incident, a
  kiosk) are checked by their own tests.
