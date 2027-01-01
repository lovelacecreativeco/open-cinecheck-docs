---
title: "What a real counter taught us"
description: "The lessons behind the rules the code keeps, and what is still open."
---

These lessons come from running a gear room's checkout day after day: what went wrong, what people did instead of what
the screen expected, and what was missing on the day it was needed. `PRODUCT.md` has the principles they became.
`DESIGN.md` has what they mean for a screen. This page says where each one stands in this app, so the next feature can
be held against them.

## The record tells the truth

| Lesson | Here |
|---|---|
| **When it happened isn't always when it was typed.** The app is down, the line is long, a case is left in the drop box. If the record can only say "now", people are marked late for the counter's bad day. | **Built, 0.23.0.** "It came back earlier?" on Scan, Check in and a booking: up to 48 hours back, never before the piece went out, with a reason from a list. Both times are kept. It is its own permission (`backdate`). **0.31.0:** a pile left at the counter with no time to scan it is said in one press on the booking: not late from then on, still out until each piece is scanned, and then back at that time. |
| **A wrong strike must come off by itself.** Nobody remembers to. | **Built, 0.23.0.** Holds and strikes takes a late strike back when the return turns out to have been on time, and lifts a hold those points placed. A hold a person placed stays. |
| **People will skip the scan. Ask why, from a list.** A free-text box gets "x". A reason that is picked can be counted. | **Built, 0.23.0**, for a whole kit. One loose item marked back by hand still takes a typed reason. |
| **Undo is part of the counter.** | Built: a scan-in is undone where it was made, an import has its Undo. |
| **The same person turns up twice.** A new email, a name typed another way. | **Built, 0.23.0.** An administrator merges two records on a person's page. Everything moves, installed or not, or nothing does. |
| **So does the same gear.** Two people type it in, two years apart, and each half looks short. | **Built, 0.31.0.** Two models, or two kinds of kit, are combined the same way. What was signed for still counts as signed, a printed label still scans, and a spreadsheet with the old name finds the one that was kept. |
| **Gear changes in ways nobody planned.** One breaks and a new one takes its place, a case is split up, somebody typed the wrong model. If that takes five forms, it isn't done, and the shelf and the screen part ways. | **Built, 0.31.0.** Each is one step on the item's or kit's page: replace it, move it to this kit, break the kit up, or move items to the model they are. None of them changes what is out, or leaves a booking short. |
| **Photos come as phones take them**: too heavy, sideways, or in a format half the world can’t open. | **Built, 0.31.0.** Every place that takes a photo makes a large one smaller first, the right way up, in the browser. An iPhone hands over a JPEG by itself; a HEIC file this browser can’t read gets words that say what to do. Where it was taken is removed. |
| **The pull list is for whoever is new.** Sandbags and cables are what nobody can find, and they are the ones with no label to look up. | **Built, 0.34.0.** Counted gear has a place too, and a kit's is set in one step for everything in it. A pull list says where each line is. |
| **New gear goes on the shelf without a label**, and a worn one stays worn: nobody prints one label. | **Built, 0.31.0.** One print list. New gear joins it by itself, a worn label or an audit adds to it, printing takes it off, and a jammed sheet goes back. |
| **Lost is a state, not an ending.** Someone pays, or it is found in March. | **Built, 0.31.0.** Gear can be lost and found again; an incident keeps who pays, by when and how it was settled, and says so when the gear turns up after somebody paid. |

## Plan for the day it is down

| Lesson | Here |
|---|---|
| **Nobody looks at the status page.** A backup fails for three weeks, on a page that says so. | **Built, 0.31.0.** An email to every administrator when a part has been failing for a quarter of an hour, once each time it breaks. Off until turned on. |
| **The counter opens whether or not the server does.** | **Built, 0.23.0.** [The day the app is down](/docs/counter/when-it-is-down), and `/admin/paper`: the day's list and two blank forms, linked from Today. |
| **What runs by itself stops by itself, and nobody notices for a week.** | **Built, 0.23.0.** Settings → System status says when each job last worked. Today tells whoever can fix it. `/healthz?jobs` tells a monitor. |
| **A backup nobody has made is not a backup.** | **Built, 0.23.0**, as far as the app can see: System status says when one was last downloaded here. **0.31.0:** a copy every night, opened and checked before it counts, and Today says when one failed. |

## The person at the counter

| Lesson | Here |
|---|---|
| **They look at the gear, not the screen.** | **Built, 0.23.0.** Scan sounds: one for yes, one for no, one for "look at the screen". Off until someone turns them on, kept on that device. |
| **Gear comes back in piles.** | **Built, 0.23.0.** The camera keeps reading until it is closed. |
| **The next booking is waiting for what is in your hand.** | **Built, 0.23.0.** Checking in says "Keep it out: it goes out again today" when nothing else on the shelf can fill it. |
| **Whatever can be scanned will be.** ID cards end up under the gear scanner. | **Built, 0.23.0.** The app says it is an ID card, and never shows the number. |
| **A refusal without a next step is a dead end.** | Built, and a principle: scanning a kit's label back now links to checking the kit in. |
| **A switch on a page nobody visits is never used.** The cost of a camera was on a page named "What our gear costs", and stayed empty. | **Built, 0.46.0.** What a plugin adds is on the model, the item, the person or the booking it is about, and for many at once in the list. |
| **A list that can't be sorted is copied into a spreadsheet**, and the copy is out of date by lunch. | **Built, 0.46.0.** Every list and every plugin's table sorts by any column, people by last name too, filters, and shows the columns you chose. |
| **The same button on every line is a wall.** Nobody finds the one they want, and the rest is noise. | **Built, 0.46.0.** Tick the pieces, then press it once. A thing is said in one place on a page. |
| **A shared computer and a time clock don't go together.** People sign in as each other, or not at all. | **Built, 0.31.0.** One screen, a number and a PIN each. The name shows large, so a wrong number is seen at once. |
| **Somebody always forgets to clock out.** Forty paid hours, or an argument. | **Built, 0.31.0.** The shift ends by itself and counts nothing until somebody asks them when they left. Today keeps asking. |
| **Some gear is only for some people.** A sign on the shelf says so, and the booking page doesn't. | **Built, 0.31.0.** A category or a model can be lent only to chosen groups. Every way of booking asks, and says who it is for. |
| **"It isn't free" sends people away.** They wanted it for that week, and nobody writes down that they asked. | **Built, 0.31.0.** A refused booking says when the gear is free for as long and what is like it. With the Waitlist, one press puts the person on it, or they join from their own account. |
| **Free isn't booked, and asking isn't getting.** Somebody reads "it is free" as "it is mine". | **Built, 0.31.0.** Every message about waiting says it isn't booked yet, and a turn can end so the next person is told. |
| **The rush is at pickup, the quiet is before it.** Gear fetched early and left on a table goes out with somebody else. | **Built, 0.31.0.** Gear is scanned onto its booking ahead and set aside: another booking is told whose it is, Home says how much is ready, and one press hands it over. Cancelling says what to put back. |
| **Some gear is never coming back on a date.** The teacher’s own camera gets a made-up return time, is late every June, and the late list stops being read. | **Built, 0.31.0.** A loan can have no end date: never late, never reminded, never free. The Long loans plugin asks every few months whether they still have it, and Today says who didn’t answer. |
| **Every place has its own "and then we always…".** Somebody remembers it until they are ill. | **Built, 0.32.0.** Workflows, a plugin: the rule is drawn once and done each time, as the person who made it, with a page for every run that says what it did. A question in the middle goes to a person. |
| **The agreement is in one person's inbox.** They are ill, and nobody knows what was promised. | **Built, 0.32.0.** Mailboxes, a plugin: a person's email stays theirs, and one press puts the conversation with the booking or the deal it is about, with every answer after it. |
| **Work that might come is in nobody's list.** Somebody asked in March, and it is remembered in May. | **Built, 0.32.0.** Deals, in the CRM: each has a stage, an owner and a day to hear by, and one whose day has passed asks on Home. |
| **Shift changes lose things.** "The strap is on order" lives in one person's head. | **Built, 0.31.0.** Shift notes, a plugin: a note stays on Home until each person has read it, its time is over or somebody ticks it done, and says who read it. One about a booking shows there too. |
| **One front page doesn't fit two jobs.** The counter wants today's pickups, the office wants what is owed, and both scroll past the other's. | **Built, 0.32.0.** Home is each person's own: which widgets, how big, in what order, and their own shortcuts. What must be seen (late gear, what waits for you) is on the one everybody starts from. |
| **Two pages, two numbers for the same thing.** One counts cancelled bookings and one doesn't, and nobody trusts either. | **Built, 0.32.0.** Each figure is written once, with a sentence that says what it counts. Reports, dashboards, goals, alerts and emails all ask for that one. |
| **Nobody opens the report until something is wrong.** | **Built, 0.32.0.** An alert says it when a figure crosses a line, once. It says so on its own row when it can't look any more. |
| **The van's insurance ran out, and nobody knew until the police did.** | **Built, 0.32.0.** Vehicles, a plugin: each paper has its last day, and the program says it ahead, once, and again on every booking that would drive without it. |
| **The van is on two jobs.** A list of vans beside a list of gear, and nobody compares them. | **Built, 0.32.0.** A vehicle is a kit with its gear inside, so the rule that keeps a camera off two bookings keeps the van off two as well. |
| **The gaffer is on two jobs.** Each was agreed on the phone, by a different person. | **Built, 0.42.0.** Crew on jobs, a plugin: one plan shows who is where, and somebody who is on a job then can't be put on another. |
| **"I asked Kai, I think he said yes."** Three people were asked, two said yes, and the job moved to Friday. | **Built, 0.42.0.** Each question and its answer is kept, the first yes has the place, and a yes counts only for the times it was said to: move the job and the plan says who hasn't said yes to the new ones. |
| **Someone books the whole shelf and never pays.** A cart is free to fill, and Saturday's cameras are gone. | **Built, 0.33.0.** Something has to stand behind an online order before gear is kept: a deposit paid in time, an address that answered its email, or staff's yes. Unpaid gear goes back by itself, and a payment that comes too late is put in front of staff. |
| **A menu that grows with every feature stops being read.** | **Built, 0.32.0.** Seven areas with their names always shown, the same whatever is installed. Find goes straight to a page, a person, a booking or a setting. |
| **The room is closed on Friday, and thirty people don't know.** A list typed by hand into a mail program shows everyone's address to everyone, and misses whoever booked this morning. | **Built, 0.31.0.** Group email, a plugin: the list comes from the records, the people shown are the people who get it, each gets their own copy, a few a minute, and the rest can be stopped. |

## People's trust

| Lesson | Here |
|---|---|
| **"Who changed this?" is asked every week.** | **Built, 0.23.0.** Settings → Activity: the audit log in words, by person, kind and booking. |
| **"It used to work" means somebody changed a setting.** The log says who and when, and not what. | **Built, 0.31.0.** Activity says what a setting was and what it is now, never a password. |
| **Phones get lost and shared computers stay open.** | **Built, 0.23.0.** Sign out other devices, your own or someone's you manage. |
| **The bad news comes with the gear.** It broke on day one, and the next person finds out at the counter. | **Built, 0.31.0.** People report a problem from their account, with a picture, while the gear is with them. Staff know before it is back. Off until switched on. |
| **"Why can't I book?" is asked at the busiest hour.** | **Built, 0.31.0.** The account lists what is still missing, in words for the person, before they come. |
| **A strike nobody may question feels unfair.** The bus broke down, and the counter hears about it for weeks. | **Built, 0.31.0.** People can see their strikes and ask about each one once. Staff take it back, with the hold it led to, or keep it. Old strikes can stop counting. Off until switched on. |
| **When someone leaves the staff, their work stays in their name.** The schedule looks full, and nobody comes. | **Built, 0.31.0.** Removing someone shows what they still hold and gives it on in one step. Shifts of people who left cover nothing. Links and keys they made are named, because those keep working. |
| **No one signs in as someone else.** "View as" makes every record doubtful. | Decided: not here, and not planned. |
| **Keep less, and say so.** | **Built, 0.31.0.** Settings → What is kept takes old emails, old activity and the details of people who stopped coming off on a schedule. It names who would go first, waits a week, and says who stays and why ([what is kept](/docs/hosting/privacy)). A person's own download is in the Customer portal. |
| **A term ends on one bad Friday.** What is out, who leaves and what to count live in five places. | **Built, 0.31.0.** From two weeks before, the term's page lists what is left to close, worked out from the records. Every plugin can add its line. |
| **Never send what nobody approved.** New messages start off. | Built: every message belongs to a plugin or a setting that is off until chosen. |
| **The reminder went to an address with a typo.** The log said Sent, the camera stayed out, and everybody thought they knew. | **Built, 0.34.0.** An email that comes back says so in the log, on the person's page and under the bell (Postmark and EmailIt, once connected). |
| **The room was given away and nobody said.** A request answered on a page nobody was looking at; a shift taken off the week, and somebody comes in anyway. | **Built, 0.34.0.** Yes, no and cancelled each have an email and a line under the bell, for whoever it is about and never for whoever pressed. So have new shifts and a shift taken off. The emails start off. |
| **"We count the lenses every quarter."** Until the quarter nobody remembers. | **Built, 0.34.0.** An audit can repeat: on its day it is on Home until somebody starts it, and closing it sets the next day. |
| **"Do people ask for gear we don't have?"** Nobody knows: a search that finds nothing leaves no trace. | **Built, 0.34.0.** The shop's staff page and the reports list what was searched for and not found, with how often. Only the words are kept. |
| **"I think I left myself signed in on the counter computer."** Signing out everywhere also signs out the screen that is working. | **Built, 0.34.0.** Your account lists each browser by name with when it was last used, and signs out just one. |
| **Forty boxes arrive, and the list isn't ready.** Labels wait for the list, so the gear goes on the shelf without one. | **Built, 0.34.0.** Blank labels are printed ahead and stuck on while unpacking. Scanning them makes the items, and until then a scan says the label is blank instead of "no such code". |
| **"I gave the lights to Ben on set."** The record says Ada has them until somebody is chased for gear they don't have. | **Built, 0.34.0.** Tick what goes: it leaves Ada's booking at that moment and stands on one of Ben's, due when it was. The rules and signatures Ben would meet at the counter are asked, and all of it goes or none. |
| **It broke on Tuesday, and Friday's crew found out on Friday.** The booking still looked fine. | **Built, 0.35.0.** A booking that can't be filled any more says so on its page, on Home and in the list, with what is free instead, and can start a workflow. |
| **"I'll do it after lunch."** What has to be done lives on a sticky note, and the note goes home with somebody. | **Built, 0.35.0.** Tasks stand on the record they are about and on a person's Home, and go to somebody else when that person leaves. |
| **"Did they ever open the quote?"** Nobody knows, so nobody calls. | **Built, 0.35.0.** The quote says when it was first opened. A customer can ask for a change from the same page. |
| **The label prints, and half the serial number is missing.** Somebody notices when the tape measure is already back in the drawer and thirty are stuck on. | **Built, 0.36.0.** The page draws the very labels you picked before anything prints, names each one that loses something, and offers smaller letters. A label nobody could scan is not printed. |

## Open, in the order we would build them

Nothing on the list is open now.

Left out on purpose: dating a **check-out** back. Typing a check-out in late makes nobody late, and a check-out that
claims an earlier time could make someone late who wasn't.
