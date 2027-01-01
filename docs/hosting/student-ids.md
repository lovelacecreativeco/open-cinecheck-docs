---
title: How student IDs are kept
description: "Scrambled with the server’s key, never readable. How Open CineCheck matches people to a school’s own student IDs without keeping them in the clear."
custom_edit_url: https://github.com/lovelacecreativeco/open-cinecheck/blob/main/docs/student-ids.md
---

A school knows its students by the ID its own system gives them. Open CineCheck uses that ID to match people: a class
roster row joins the person with that ID even when their email changed (the check lists the new email, and the import
writes it unless someone else on file uses it), and staff find a student by typing or scanning the ID into "Find by
student ID" on the list of people (Students at a school, Borrowers by default). A roster row whose ID is one person's
and whose email is another's is left out, naming both.

## What is kept

The ID is never stored readable. The database keeps:

- **a keyed hash** of the ID (HMAC-SHA256, with a key made from the server's `SECRET_KEY`), which finds the person;
- **the end of it**, shown as `•••• 1001` so staff can tell two people apart: four characters of an ID of 8 or more,
  two of an ID of 6 or 7, none of a shorter one (it shows as "On file"). A short ID would otherwise be shown nearly
  whole.

The key lives in the server's environment, not in the database. A copy of the database alone can't be used to read the
IDs or to test guesses against them.

Before it is matched, an ID is made one shape: spaces and dashes are taken out and letters made capitals, so
`s-1001` and `S1001` are the same ID. An ID is 3 to 40 letters and digits (dots, slashes and underscores allowed); a
longer one is refused, never cut short (two long IDs cut to 40 would be one person).

## What that means

- **The key** is `SECRET_KEY`, or without one the server's own: on SQLite it makes one at its first start and keeps it
  in `secret.key` beside the database, not in it. On Postgres `SECRET_KEY` must be set; until it is, no ID is stored,
  and the person's page and the roster import say how to set it.
- **Changing `SECRET_KEY`** makes the stored IDs stop matching. The server keeps a fingerprint of the key (a keyed hash
  of a fixed word, which gives nothing away); when it starts with a different key it clears the dead IDs once, writes
  how many to the audit log, and says so on the list of people. Import the rosters again (with their Student ID column),
  and each person gets their ID back.
- **Looking someone up by ID** is a posted form, so the ID stays out of the address, browser history and logs. Ten IDs
  that match nobody in a minute pause that staff account's lookups until the minute is up. That is enough to stop the
  rest of an ID being found from its shown end by trying (ten thousand guesses take most of a day), and a counter
  worker scanning a queue of students who aren't on file yet waits a minute at most. Setting an ID that someone else
  holds counts as a miss too. A restart clears the count.
- **The roster check** says how many rows matched someone by student ID, and isn't counted against that limit: the
  first roster of a term matches nobody on every row, so a limit would stop every import. Only administrators can
  check a roster, and an administrator can already open every person's page, so a sheet of guessed IDs tells them
  nothing they can't read. This is accepted on purpose.
- **A roster waiting to be imported** keeps only the columns it reads, with each ID already sealed. A "Notes" or an
  unread "SID" column is dropped before anything is kept; a file whose header is refused keeps no rows. "ID" alone
  isn't read as the Student ID (a sheet's row numbers would become everyone's ID), and two Student ID columns stop the
  import, naming both. A check nobody imports is deleted after a day. The database zeroes freed pages
  (`secure_delete`), so a deleted check doesn't linger in the file.
- **Student workers** keeps a worker's student ID for the school's paperwork the same way: sealed, with the end of it
  on the page, the time card and the CSV.
- **An ID can't be shown in full or exported.** A roster's CSV download has the end of it only.
- **Two people can't hold one ID.** Giving someone an ID another person has is refused, with that person's name.
- **The audit log** says that an ID was set or cleared and for whom, never the ID.
