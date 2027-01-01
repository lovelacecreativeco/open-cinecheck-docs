---
title: Workflows in full
description: "Every trigger, step and rule, what a run does, and how a program starts one."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/workflows.md
---

A workflow does something by itself when something happens: "when an invoice is issued, wait until it is due, look whether it
is paid, and if it isn't, write to the customer". You put it together from steps, on a page where it is drawn as you build it.
Nothing is written in code.

Install **Workflows** on **Settings → Plugins**. It is under **Workflows** in the menu.

- [Your first one](#your-first-one)
- [What starts one](#what-starts-one)
- [The steps](#the-steps)
- [Putting values in](#putting-values-in)
- [Try it, publish it, turn it off](#try-it-publish-it-turn-it-off)
- [What a run did](#what-a-run-did)
- [What it may do](#what-it-may-do)
- [Instead of an automatic email](#instead-of-an-automatic-email)
- [From and to other programs](#from-and-to-other-programs)
- [Limits](#limits)
- [What there is for each part of the work](#what-there-is-for-each-part-of-the-work)

## Your first one

1. Open **Workflows**. The first three it shows need nothing filled in, and each says what it would do this minute. Press one to
   see that whole: every email with its name, subject and words. **Turn it on** makes it yours and starts it.
2. For more, open **Workflows → Ready to use** and pick one, such as **Nobody came to pick it up**. You get a copy as a draft.
3. Click a card in the drawing to read or change what it does, in the panel beside it. A small form tells you when it is saved.
4. Press **Try it**. It walks through with a real booking and says in one sentence what would happen, then shows each email and
   notice as the person would get it. Nothing is sent or changed. **Every step** opens what went in and came out.
5. Press **Publish**. It says when it runs next.

To draw your own, press **New workflow** and choose what starts it.

## What starts one

| It starts | When |
|---|---|
| Something happens | Any of the things the app writes in its activity record: a booking made, gear out, an item changed, an invoice paid. One workflow can wait for several |
| On a schedule | Every 5, 15 or 30 minutes, every hour, every day, on weekdays, each week or month, or by a cron line of your own, in the program's time zone |
| By hand | A button on the page of the record it is about, or on the workflow itself: a booking, an item, a kit, a model, a person, and what plugins add, such as an invoice, a quote, a contract, a project, an incident, a vehicle, a deal or a purchase order. It can ask a few questions first |
| An automatic email is due | One of the emails on **Settings → Email → Automatic emails** is about to go |
| Another system calls | A web address with a secret |
| A signal | Another workflow raised a signal with that name |
| Another workflow runs it | It gets what that workflow hands it |

A workflow another one runs, or that waits for a signal, says who may do that: you and anybody who may do all it does (as it
comes), or every workflow here.

**Only when** narrows it: only when the booking has more than five lines, only when the item is a camera.

**Each time or once.** One event can come several times for the same record: every scan of a checkout is "Gear went out". Choose
**Only the first time** when it should start once for that booking, however long ago that was.

## The steps

| Kind | Steps |
|---|---|
| Which way it goes | Condition, Switch, For each, Repeat until, Try (and what to do when it fails), Go back to a step, Stop here |
| Waiting | Wait, Wait until (a day and time, or some time before or after one) |
| Values and lists | Set a value, Move a date, Add up a list, Filter a list, Find in a list |
| Telling people | Notify staff, Send an email (with a PDF if you like), Post in a chat, Ask a person |
| Other systems | Send a web request |
| Other workflows | Run a workflow, Raise a signal |
| Everything else | Each thing the [API](/docs/developers/api) can read or do is a step: make a booking, check gear in, place a hold, issue an invoice, approve a room |

**Ask a person** asks somebody on the staff a yes or no question, waits for the answer, and goes one way or the other. When
nobody answers in time it takes a third way.

**Send an email** can carry one PDF: a booking's pull list, checkout list or still-out list, its delivery note, an invoice, a
quote, a contract, a purchase order or a signed agreement. It is printed when the email goes, so it says how things stand then.

A step that belongs to a plugin is there while the plugin is installed. Without it the workflow says so and can't be published.

## Putting values in

Press **Put something in** beside a box and choose: what started the workflow, or what an earlier step gave. It shows in the box
as a small tile with its name. Behind it is `{{trigger.booking.pickup_at}}`, and you can type that too. A word after a `|` says
how to write it:

| You write | You get |
|---|---|
| `{{s2.total_cents\|money}}` | $420.00 |
| `{{trigger.booking.return_at\|date}}` | Fri, Dec 18, 5:00 PM |
| `{{trigger.booking.return_at\|day}}` | Fri, Dec 18 |
| `{{s1.data\|count}}` | 3 |
| `{{s1.data\|names}}` | Ada Park, Leo Grant |
| `{{s1.data\|lines}}` | One line for each |
| `{{s4.note\|or:No reason given}}` | What stands there, or those words when it is empty |

## Try it, publish it, turn it off

- Every change is saved as a draft at once, and **Undo** goes back up to 100 of them. What runs is always the version you published last.
- **Publish** checks that nothing is missing: an empty box, a value from a step that may not have run, a step your role doesn't allow.
  When somebody else changed the draft while you were looking at it, it says so and shows you theirs first.
- Each published version is kept. **Versions** shows them and puts an old one back as a draft. A run keeps the version it began with.
- One on a schedule has **Run it now**, for people who may publish: one more run, for real. Its next time stays as it was.
- **Turn it off** stops new runs at once. Runs that wait stay where they are and go on when you turn it on again, or you cancel them.

## What a run did

**Runs** lists every time a workflow ran: what started it, how it ended, how long it took. Open one to see each step, what it was
given and what came back. A run that failed can go on from the step that failed, once you put right what was wrong.

When a workflow fails, whoever published it hears about it, under the bell, by email, both or not at all, as you choose in its
settings. A workflow that runs 500 times in an hour looks like something going round and round: it turns itself off and says so.

Runs are kept for 90 days, ones that ended at "Only when" for 7.

## What it may do

A workflow acts as **the person who published it**, never as whoever set it off. It can do what that person's role allows and no
more, and when their role gets smaller, so does what the workflow can do. When they leave the staff, or may not build workflows any
more, their workflows turn themselves off at the next step, a run that is half way included, and the administrators are told.

So nobody reaches further through somebody else's workflow than their own role goes. **Run a workflow** starts only one that
**Another workflow runs it** starts, not one that waits for its time or for another system, and only when whoever published the
step may do all the other one does, unless its publisher opened it to every workflow here. A signal starts the same ones. A
published workflow's secret can be renewed only by somebody who may do all it does.

What a step read about people can stand in a run, so only people who may build workflows can open one.

Nothing is done twice. A step and the note that it was done are saved together. The one exception is a step that reaches outside: a
call to another system, an email from somebody's own mailbox, an invoice, a quote or a report sent now. When it breaks off half way
nobody can know whether it arrived, so it isn't tried again by itself. The run stops there and asks you.

## Instead of an automatic email

Every email the app sends by itself can be taken over. Choose **An automatic email is due** as the start, tick the emails,
and choose that it takes their place. The app then doesn't send its own, and your workflow decides: another wording, a chat message,
a wait first, or nothing at all. The app's own email still goes to everybody the workflow doesn't start for: when **Only when**
says no, when it is off, or when whoever published it may not publish any more. A sign-in link is never taken over.

## From and to other programs

**In:** choose **Another system calls**. You get an address and a secret, shown once:

```
POST /in/workflows/start?w=12
Authorization: Bearer <the secret>
Content-Type: application/json

{"email": "ada@example.org", "name": "Ada Park"}
```

It answers `202` at once, and the workflow begins right after. What was sent is under **What it was given**. With an `Idempotency-Key` the same call sent twice starts it once.

**Out:** **Send a web request** calls any address on the internet and reads the answer. Put a password in the step's secret box:
it is encrypted, and shown to nobody, not in a run either. It posts over https. The server itself and
machines on your own network can be called only when the server's owner allows it, since the answer is there to read (`WEBHOOKS_ALLOW_HTTP`, [configuration](/docs/hosting/configuration)).

Programs can also build, publish and read workflows over the [API](/docs/developers/api).

## Limits

| | |
|---|---|
| Steps in one workflow | 100, up to 6 deep |
| Steps one run may do | 10,000 |
| Things **For each** goes through | 1,000 |
| Times **Repeat until** goes round | 100 |
| Workflows starting each other | 10 in a row |
| Runs of one workflow in an hour | 500, then it turns itself off and says so |

One thing is left out on purpose. **Running your own code** would let one box do anything the server can. **Send a web request** to a
program of your own stands in for it.

**Asking an AI model** is there when the *AI booking helper* is installed and has a model: ask, yes or no, sort, find gear, draft a
booking. What it was asked and what it said stand in the run, so somebody can look later. Nothing it says is done by itself unless your next
step does it: put **Ask a person** in between where it matters.

## What there is for each part of the work

With every plugin installed, 412 things that happen can start a workflow, besides the six other ways, there are 514 steps, and 71 workflows are ready to use. This is what there is, area by area.

| Part | Can start one | Steps | Not here |
|---|---|---|---|
| Bookings | Made, changed, cancelled, refused, ready, given over, dates changed, gear changed, dropped off, finished, opened again; short of gear, still short near the pickup, and enough again | Make, change, cancel, move dates, read, list, what is out on a day, its lists as PDFs; what is short, and what is free instead | Archiving: a finished booking stays in the list and can be found |
| Checkout and check-in | Scanned out, counted out, scanned in, counted in, marked back, set aside | Hand over, take back, undo, set aside, replace | |
| Gear | Item, model and kit added or changed; replaced, moved, retired, lost, deleted; stock changed; labels printed, a label design changed; sheet brought in | Add and change models, items, kits; status, place, stock, codes, tags, print list, labels as a PDF and their designs, your own fields; more like one; delete one put in by mistake | Deleting what was ever booked or out: its history stays |
| People | Added, changed, combined; hold, strike, training, insurance, agreement signed | Add, change, find; place and lift holds; give training; certificates | |
| Money | Invoice made, changed, issued, emailed, opened by the customer, paid, partly paid, refused, voided, credited, deleted; a payment taken off; proforma; quote made, changed, sent, opened, asked to change, accepted, declined; contract made, opened, asked to change, turned down, signed, voided; delivery note; receipt; drawer; what a booking earned is final, or too low; a cost written or changed | Make, issue, email, void, credit; payments; what a booking earns, and its costs; quotes and contracts, with a yes by phone or a signature on paper; every PDF | Bank accounts and collection files: that is accounting software’s work |
| Projects | Made, changed, status, booking added or taken off, service, cost, delivery, driver; the list of services and its prices | The same, and what a project costs and earns | |
| Suppliers | Gear rented in: made, changed, received, returned; orders made, approved, sent, received in parts or whole, closed, paid, a line put on a booking; bills written down, approved, paid, due, voided; consigned gear | The same, and the PDFs |  |
| Incidents and repairs | Opened, given to somebody, put on a booking, status, note, picture, which part, repair opened, changed, quoted or ordered, money owed and paid, deleted | The same, and the repair ticket’s PDF |  |
| Rooms and labs | Room asked for, approved, denied, cancelled; a room added, changed, out of use, deleted; in and out of a lab | Ask, approve, deny, cancel; add, change and delete rooms; who is in |  |
| Vehicles | Out, back, trip planned, paper or service due, added, details changed, cost written down, off the road and on it again | Add, change, trips, papers, costs, days off the road, loadouts | A status set by hand: where it is comes from the scans |
| Crew on jobs | Somebody asked, answered, put on or taken off; a place added, changed or removed; a job near with nobody on it; a cost or somebody’s pay changed; somebody added, changed or taken off the list | Add places, ask, put on, take off, move with the booking; add and change people and their days away; costs | |
| The team | Clocked in and out, forgot to, hours approved; a timer started, stopped or left on, time written on a booking, what somebody costs changed; shifts published, added, given to somebody else, taken off; time off asked for, approved, declined, taken back | Shifts, clock, approving hours, staff time on a booking and what an hour costs, time off and vacation days, when somebody can work, shift notes, notices | Freelancer offers |
| Companies and deals | Company and contact saved or deleted, note added; deal added, moved, won, lost, tied to a quote or a project | Add, change, find, link, note; add, move and tie deals |  |
| Mailboxes | A conversation is shared, an email comes in to a shared one, a label says so | Read shared conversations | Reading somebody's own mail: that is theirs alone |
| Customers' own pages | Signed in, asked for more time, ordered on the website | Answer them, approve or decline an order | |
| Tasks and keywords | A task added, changed, due, done, opened again, removed; a keyword put on something or taken off | Add, change, finish and list tasks; put a keyword on any record and see what has it | |
| The AI model | A draft booking made from an email | Ask, yes or no, sort, find gear, draft a booking | Searching the web |
| Reports | A figure passes the limit you set for it, and is back within it | Read a figure, a report or a dashboard; goals and alerts |  |
| Emails | Any automatic email is due | Send one, take one over, list what was sent | |
| The program | A plugin or a rule changed, a backup made, staff joined or left | Who is on the staff, and the history of any record | Adding and removing staff: a person does that |

Each plugin adds its own while it is installed, and a plugin of yours does too ([writing one](/docs/developers/plugin-contract)).

## Held against a paid competitor

We read the whole list of a paid competitor, name by name, and looked for each one here. Of the 224 things that can start a workflow
there, **181 have an answer here**. Of the 278 steps, **230** do. Some of theirs share one of ours: their "job created" and "job scheduled" are
both a booking being made. Ours that they don't have (tags, training, holds, agreements, labels, the scans themselves) aren't counted.

| Part | Can start one | Steps | Not here |
|---|---|---|---|
| Starting one, and web requests | 4 of 4 | 1 of 2 | Running your own code (one box could do anything the server can) |
| Calendar and tasks | 4 of 4 | 18 of 18 |  |
| Bookings | 14 of 17 | 20 of 22 | Archiving (finished records stay in their list, and can be found); holding a plan apart from a booking (a booking holds its gear from the start) |
| Projects | 7 of 9 | 7 of 8 | Linking an incident to a project (it goes on the booking, which is in the project); a proposal written by an AI model |
| Gear rented in | 6 of 6 | 4 of 4 |  |
| Figures, reports and AI | 2 of 2 | 7 of 10 | Searching the web; drawing a new chart; a frozen copy of a report |
| Gear | 13 of 13 | 17 of 18 | Stock moving between places as a record (an item’s place is changed, and the activity record says so) |
| The team | 14 of 16 | 16 of 31 | Job offers, a job board and freelancers; papers and a private area for each of the team; adding, changing and removing staff (a person does that, in Settings); kinds of hour; a list of what is wrong with a schedule |
| Vehicles | 3 of 3 | 8 of 8 |  |
| Rooms | 4 of 4 | 6 of 6 |  |
| Quotes, contracts and invoices | 37 of 56 | 32 of 37 | A second, simpler kind of credit note (one country’s rule); drafts of credit notes and receipts (ours are written whole, at once, and never change); taking a credit note back; a proforma signed or approved by itself (it follows its invoice); deleting a quote; taking in documents made elsewhere |
| Orders and bills | 20 of 20 | 13 of 13 |  |
| Payments and the cash drawer | 7 of 10 | 5 of 16 | Bank accounts, transfers and collection files (accounting software’s work); changing a payment (take it off and write the right one down); giving a deposit back (a credit note does it) |
| People and companies | 4 of 6 | 10 of 10 | Archiving (finished records stay in their list, and can be found) |
| Incidents and repairs | 10 of 12 | 16 of 16 | An incident about a room; deleting a repair ticket (it is cancelled) |
| Deals | 11 of 11 | 12 of 15 | A second person on a deal; more than one deal board |
| Services | 3 of 7 | 4 of 8 | A second sort of service |
| Customers’ own pages | 18 of 24 |  | Opening, signing and changing a proforma by its link (it is a PDF); a customer looking over a delivery note |
| Choosing and repeating |  | 8 of 8 |  |
| Waits |  | 2 of 2 |  |
| Working on values |  | 5 of 5 |  |
| Telling the staff |  | 3 of 3 |  |
| Other workflows |  | 2 of 2 |  |
| Emails and notes |  | 3 of 3 |  |
| The account |  | 11 of 13 | Renaming a set of keywords in one step; reading the account’s own settings |
| **All of it** | **181 of 224** | **230 of 278** | |

What isn't here falls into five groups:

- **The rules of one country:** a simpler credit note, collection files for its banks.
- **Another program's work:** bank accounts, a marketplace for freelancers, papers for each of the team to sign.
- **Left to a person on purpose:** making and removing staff accounts. A workflow that can do that can let anybody in.
- **We keep it another way:** nothing is archived, credit notes and receipts have no drafts, a proforma follows its invoice, and there is one sort
  of service and one deal board.
- **Nobody could check it:** your own code, and what a model found on the web.

**Send a web request** reaches a tool that does any of them.

They have 59 workflows ready to use, we have 71. Of theirs, 46 are here, 12 in part and 1 not. Ours for holds, training,
production forms, room requests, more time and a van's trips have none there.

<details>
<summary>Theirs, one by one</summary>

| What it does there | Here | Ours, or why not |
|---|---|---|
| The day in one email: what went out, what came back | Yes | The day in one email |
| A serious incident reaches more people the longer it is open | In part | An incident nobody picked up. Incidents here have no degree of seriousness to go by |
| What leaves tomorrow, only when something does | Yes | Tomorrow’s pickups, the evening before |
| Invoices past their day | Yes | What is past due, each Monday |
| The delivery paper to the warehouse the day before | Yes | The pull list, the day before |
| Not enough gear for a job: a notice and a task | Yes | A booking is short of gear |
| A new job gets its preparation in the calendar | Yes | A big booking gets its preparation |
| A reminder two days before a pickup | Yes | A reminder two days before pickup |
| Look the gear over when a job is back | Yes | Look the gear over when it is back |
| A cancelled job: what is free again | Yes | A cancelled booking within two days |
| A new item gets three tasks | Yes | New gear gets its first tasks |
| Incoming email is sorted | Yes | An email is sorted by what it asks (needs the AI booking helper with a model) |
| Not returned on time | Yes | Write to everybody who is late |
| Tasks past their day | Yes | Tasks past their day |
| Tomorrow’s deliveries nobody drives | Yes | Deliveries tomorrow without a driver |
| Quotes that end this week | Yes | Quotes that run out this week |
| Stock below its least, on Mondays | No | No least number for a model. Reports says what there is too little of |
| A vehicle’s inspection is due | Yes | A van’s papers run out |
| Rented-in gear to bring back | Yes | Rented-in gear has to go back |
| Open incidents, asked about again and again | Yes | Open incidents, each Monday |
| Prepare a delivery the day before | Yes | The pull list, the day before |
| The dates of a job changed | Yes | The dates of a booking changed |
| A repair is closed | Yes | A repair is done |
| Somebody’s shift is published | Yes | The new schedule is out |
| Somebody asks for leave | Yes | Time off, with one press |
| A figure goes past its limit | In part | Reports does it by itself: an alert on any figure, under the bell and by email |
| A new job in the team’s chat | Yes | New bookings in the chat |
| An incident in the team’s chat | In part | The same one, with another thing that starts it |
| Tomorrow in the team’s chat | In part | Tomorrow’s pickups, with the chat step in place of the notice |
| An unpaid invoice, on its day and a week later | Yes | An invoice nobody paid |
| The invoice goes out when it is made final | Yes | Send each invoice when it is issued |
| A quote without an answer after five days | Yes | A quote nobody answered |
| Bring it back tomorrow | Yes | Bring it back tomorrow |
| Thank you for a payment | Yes | Thank you for paying |
| Thank you for a payment on the customer’s page | Yes | Thank you for paying |
| A form that makes a new customer and welcomes them | In part | Another system adds a person, and Welcome somebody new |
| The booking is confirmed | In part | One of the automatic emails, on by itself. A workflow can take it over |
| A contract nobody signed | Yes | A contract nobody signed |
| An invitation to the customer’s own page | Yes | Invite somebody new to their own page |
| Ask how it went, two days later | Yes | Ask how it went |
| A button that sends the delivery note | Yes | A button: send the delivery note |
| A quote was looked at, and then nothing | Yes | A quote was looked at, and then nothing |
| A quote without an answer becomes a task | In part | A quote nobody answered writes to the customer. Put the task step in its place, or beside it |
| A quote is declined: call them | Yes | Somebody declined a quote |
| A payment to look at, by how it came | Yes | A payment to look at |
| A purchase arrived: label it | Yes | An order arrived: label it |
| A supplier’s bill gets its payment planned | Yes | A supplier’s bill to pay |
| A customer reports a problem | Yes | An incident nobody picked up |
| A deal moves when its quote is sent | Yes | A deal moves when its quote goes out |
| A deal is won when its quote is accepted | Yes | A deal is won when its quote is accepted |
| A deal goes to another stage | Yes | A deal moves on |
| A won deal gets somebody to look after it | In part | A deal is won: get going. It names nobody |
| Rented-in gear arrived | Yes | Rented-in gear arrived |
| The week’s bookings, by email | Yes | Last week in an email |
| The week’s money, by email | Yes | What is open, each Friday |
| The month’s bookings, by email | In part | Reports sends any report or dashboard as a PDF, each week or month |
| The month’s money, by email | In part | Reports sends any report or dashboard as a PDF, each week or month |
| The month’s gear, by email | In part | Reports sends any report or dashboard as a PDF, each week or month |
| The month’s customers, by email | In part | Reports sends any report or dashboard as a PDF, each week or month |

</details>
