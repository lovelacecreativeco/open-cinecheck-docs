---
title: "Where plugins cross"
description: "What plugins do together, and what each one does when the other is off."
---

Which plugins do more together, and how each works alone. It started as a recommendation; the lists below
say what is built (version 0.5.2). Each plugin's card on Settings → Plugins lists its partners ("Works with"), and
`tests/unit/plugin-works-with.test.ts` checks a real call is behind every one. The audience audit is
[Who each plugin is for, and the words it uses](/docs/developers/notes/plugin-audiences).

## The rule

Every plugin works alone. When a partner is on, it does more. Never the other way round.

This already works in code. A plugin offers a service (`provides`) and another asks for it with `core.use(plugin, service)`. When the partner is off, the answer is `null` and the asking plugin does its solo version. Insurance does this with the CRM today: with the CRM, a company's certificate covers its contacts; without it, each person needs their own.

It used to be missing on screen: nobody could see which plugins go together. Now each card says so, and the starter
sets install them together.

## Three additions

### 1. "Works with" on every plugin card

- Each plugin lists its partners, with one plain sentence each. For example: "Works with Class rosters: pick the class on the form, and its students fill the crew."
- On Settings → Plugins the card shows these lines, with Install next to each partner that is off.
- A test checks that every "works with" line has a real crossing behind it (`plugin-works-with.test.ts`). The crossing
  tests run each one with the partner on and off (`crossings.test.ts`, `semesters.test.ts`, `production-form.test.ts`).
- What each does alone is the "When one is off" column of the tables below, and each plugin's row in
  [What each plugin delivers](/docs/developers/notes/plugin-outcomes).

Status: built.

### 2. Starter sets

One press on Settings → Plugins (and on first run) installs a set. You can still turn any plugin off afterwards.
The sets for the site's own kind of program come first, the first of them with the main button; the others wait
under "Sets for other kinds of program". Right after a set installs, "Turn these off again" uninstalls exactly the
plugins that press installed.

| Set | Plugins |
|---|---|
| School | Class rosters, Semesters (new), Productions, Training and certifications, User agreement, Checkout agreement, Holds and strikes, Reminders, Lab check-in, Rooms, Insights, Dashboards, Counter screen |
| School, with student staff | the School set, plus Student workers, Time tracking and Staffing schedule |
| Rental house | Pricing, CRM, Storefront, Customer portal, Insurance, Projects, Suppliers, Reminders, Calendar, Waitlist, Incidents, Maintenance, Insights, Dashboards |

Productions (school shoots) and Projects (rental jobs) do the same job for different people. A set picks one of them,
and installing both stays allowed.

Status: built, on Settings → Plugins ("Start from a set") and as a button in a new school's welcome note. Not yet: the second of
Productions and Projects saying on its card what the first already covers.

### 3. Two plugins that are missing

#### Productions, made to fit each school

This is the hard part, and the part people will judge us on. Here is what it has today and what I'd add.

| Today | What I'd add |
|---|---|
| Up to 12 extra questions, each a line of text | Question types: yes/no, pick one, pick several, short text, long text, date, number |
| Every question is always asked | Follow-ups: "If yes, ask…", for example "Weapons or replicas? Yes → What kind, and who handles them?" |
| One form per production | A repeating section: **Scenes**. The student adds each scene, and each scene asks its own questions (stunts, vehicles, water, fire, heights, minors on set, location and permit) |
| Anyone with "Approve productions" approves | **Who approves** is shown on the Productions page itself, not hidden in Roles. Options: any approver, the class's instructor (with Class rosters), or two people when an answer is flagged |
| Approve or send back | An answer can **flag** the production. For example, "Fire: yes" means it needs a safety review. The approver sees the flagged answers first and ticks a short checklist before Approve works |
| — | Ready-made question sets to start from: "Student film safety", "Short shoot, no risks", "Location shoot". Each can be edited freely |

A production keeps the questions it was sent with. That way, changing the form never changes an answer someone already gave.

Status: built, all of the list, plus student IDs on rosters ([Student IDs](/docs/hosting/student-ids)). Not yet: students sending their
own production (staff send it for them).

#### Semesters

Schools run on terms: first and last days, breaks, and "everything back before finals".

- An administrator names each term with its first day, last day and breaks. Optional: the last day gear can go out, and the day everything must be back.
- No checkout runs past the term's return-by day. The booking is refused in words, with the day to use instead.
- A booking can last at most N days during the term (the longest checkout).
- Before the return-by day, everyone with gear out gets an email, sent once.

Status: built.

Alone, Semesters only limits booking dates. With partners, it does more:

- **Opening hours** (built): One press closes the room on every break day. Without it: breaks refuse checkouts that start or end in them, using Semesters' own dates.
- **Class rosters** (built): A term can take only students in one of its classes (matched by the class's Term). Without it: applies to everyone the same way.
- **Reminders** (not yet): The "all gear back by…" email uses the Reminders wording and timing. Without it: Semesters sends its own plain email. Not yet because Reminders has no service another plugin can send through; its own email works meanwhile.
- **Holds and strikes** (built): Gear still out after the term places a hold (a setting). Without it: a list of what's still out, on the term's page.
- **Certifications** (built): "Valid until the end of the term" when granting to a class (through Class rosters). Without it: months or for good, as now.
- **Calendar** (built): First and last days, last day out, back-by day and breaks on the week.
- **Insights** (not yet): Count cards per term. Not yet because Insights counts by week and month; a term range is a new kind of period.

## The crossings, ranked

Already built: Insights ↔ Labs, Hours, Rooms and Productions · Insurance ↔ CRM · Kiosks ↔ Lab check-in and User agreement · Storefront ↔ Pricing and Insurance · Portal ↔ CRM · Projects ↔ Pricing and CRM · Slack/Teams ↔ Pricing and Incidents · Checkout agreement ↔ User agreement · Price lists ↔ CRM.

New, for schools first:

1. **Rosters × Productions** (built): Pick the class on the form, and the crew is picked from its students. The class's instructor can approve. With one off: crew is typed in. Approvers come from the role, and the production says why.
2. **Productions × Certifications** (built): A production with linked gear warns when its student or crew lacks a certification the gear needs. With one off: checked at the scan, for the person each checkout is for.
3. **Rosters × Certifications** (built): Grant a certification to a whole class after a training session. The class page shows who holds what. With one off: granted one person at a time.
4. **Rosters × Semesters** (built): See the Semesters list.
5. **Productions × Calendar** (built): Shoot days show on the week view.
6. **Productions × Rooms** (not yet): Book a stage or room from the production. With one off: booked on its own. Not yet because a room booking has its own approval, and joining two approvals needs its own design.
7. **Rosters × Lab check-in** (built): A lab can be limited to a class. With one off: open to everyone, and the lab's page says why.
8. **Semesters × Staffing** (not yet): Availability and shifts are planned per term. With one off: planned per week. Not yet because Staffing plans one repeating week; a plan per term changes how it stores availability.

For rental houses:

9. **Incidents × Maintenance** (built): Closing a repair writes the service log, which gives a repair history and restarts the interval. With one off: each keeps its own record.
10. **Waitlist × Suppliers** (not yet): Gear that's waited on offers "Subrent it". With one off: waits for your own stock. Not yet because a subrental is made on a booking, and a wait has none until it is offered.
11. **Insurance × Projects** (not yet): One certificate checked against the whole project's dates. With one off: checked per booking. Not yet because each job is already checked, so this only saves typing; a rental house should ask for it first.
12. **Projects × Calendar** (built): Deliveries and collections show on the week. With one off: only on the run sheet.
13. **Holds × Portal** (built): The customer sees until when they're held and, for strikes, why. With one off: staff tell them.
14. **Tags × Inventory audits** (built): A walk with an RFID reader fills an open audit in one go, from the audit's own page. With one off: a read says what each tag is on; an audit is scanned piece by piece.

## What's next

The crossings marked "Not yet": Productions × Rooms, Semesters × Staffing, Semesters × Reminders and Insights,
Waitlist × Suppliers and Insurance × Projects. Each would follow the same pattern: a service on one side, a
`core.use` call on the other, a "Works with" line on both cards, and a test with the partner on and off.
