---
title: "Shapes"
description: "Every field of what is sent and answered."
sidebar_position: 61
---

Every field of what is sent and answered, by the names the pages of addresses use. A program should pass over a field it doesn’t know: within v1, fields are added.

## About

| Field | Kind | What it is |
| --- | --- | --- |
| `api` | `v1` |  |
| `program` | object |  |
| `program.name` | text |  |
| `program.time_zone` | text |  |
| `program.words` | object |  |
| `sign_in` | object |  |
| `sign_in.app` | yes or no | People can sign in from an app (`/connect`). |
| `openapi` | text |  |
| `assistants` | text |  |

## AcceptCrewAskBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `words` | text |  | At most 300 characters. |

## Activity

| Field | Kind | What it is |
| --- | --- | --- |
| `activity` | list of object |  |
| `activity[].id` | whole number |  |
| `activity[].at` | time |  |
| `activity[].staff` | text, or null | Who did it. Null for the program itself, a key or a customer. |
| `activity[].what` | text | In words, like “Booking made”. |
| `activity[].detail` | text | What it says about it, or empty. |
| `activity[].entity` | text |  |
| `activity[].entity_id` | whole number, or null |  |
| `activity[].name` | text, or null | The record’s own name now. |
| `activity[].gear` | text, or null | The gear or plugin it was about. |
| `next_before` | whole number, or null |  |

## AddBookingTimeBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | The booking. |
| `staff_id` | whole number |  | Whose time. Left out, the person who asks; a key has to say. |
| `minutes` | whole number | yes | How many minutes. 0 says that it took no time. 0 to 1440. |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` |  | What was done. Left out when starting, it is guessed from where the booking stands. |
| `day` | day | yes | The day it was worked. |
| `note` | text |  | Anything worth saying. At most 200 characters. |
| `really_that_long` | yes or no |  | It really was that long: needed when it makes more than 12 hours in one day for one person. |

## AddCertificationBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 80 characters. |
| `months` | whole number |  | How long it lasts. Left out: for good. 1 to 120. |

## AddClosureBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | day | yes |  |
| `name` | text | yes | Why. At most 80 characters. |
| `from` | text |  | Hours and minutes, like 13:30. Left out: all day. At most 5 characters. |
| `to` | text |  | At most 5 characters. |
| `anyway` | yes or no |  | Close though bookings fall on it. |
| `email` | yes or no |  | Tell the people whose bookings move. |

## AddCompanyBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 200 characters. |
| `address` | text |  | At most 6 lines. At most 500 characters. |
| `tax_id` | text |  | At most 60 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `website` | text |  | At most 300 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |

## AddCompanyNoteBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 5000 characters. |

## AddContactBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 200 characters. |
| `role` | text |  | What they do there. At most 120 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |
| `company_id` | whole number |  |  |
| `borrower_id` | whole number |  | The borrower they are, when they borrow. |

## AddContactNoteBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 5000 characters. |

## AddCrewAwayBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day | yes |  |
| `to` | day |  | The last day; one day when left out. |
| `note` | text |  | At most 120 characters. |

## AddCrewMemberBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `freelancer`, `company` |  |  |
| `name` | text | yes | At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 40 characters. |
| `does` | text |  | What they do, with commas between. At most 200 characters. |
| `notes` | text |  | Only planners read them. At most 1000 characters. |

## AddCrewPlacesBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |
| `count` | whole number |  | 1 to 20. |
| `role` | text | yes | What they do: “Grip”. At most 60 characters. |
| `start` | time | yes |  |
| `end` | time | yes |  |
| `where` | text |  | At most 200 characters. |
| `note` | text |  | They read it. At most 1000 characters. |

## AddCrewStaffBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes |  |
| `does` | text |  | What they do, with commas between. At most 200 characters. |

## AddDealBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | What it is about. At most 120 characters. |
| `stage_id` | whole number |  |  |
| `company_id` | whole number |  |  |
| `contact_id` | whole number |  | The person at the other end. |
| `value_cents` | whole number |  | What it may bring. |
| `close_on` | day |  | When a yes or a no is expected. |
| `owner_id` | whole number |  | Who looks after it. |
| `booking_id` | whole number |  |  |
| `notes` | text |  | Staff only. At most 2000 characters. |

## AddDealNoteBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 2000 characters. |

## AddDealStageBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 40 characters. |
| `state` | `open`, `won`, `lost` | yes | What it means. It can’t be changed later. |

## AddIncidentNoteBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | Staff only. At most 2000 characters. |

## AddInsuranceCertificateBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number |  |  |
| `company_id` | whole number |  |  |
| `insurer` | text | yes | At most 120 characters. |
| `policy` | text | yes | Its number. At most 60 characters. |
| `coverage_cents` | whole number | yes |  |
| `expires_on` | day | yes |  |

## AddInvoiceChargeBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `damage`, `loss`, `other`, `service`, `discount` | yes |  |
| `label` | text |  | What it says on the invoice. At most 200 characters. |
| `amount_cents` | whole number |  | Left out for lost gear: its replacement value. |
| `item_id` | whole number |  | The item it is for, one from this booking. |

## AddJobCostBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | The booking. |
| `label` | text | yes | What it was for. At most 120 characters. |
| `cents` | whole number | yes | What it cost, before tax: more than 0. |

## AddKeywordBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | The word. At most 40 characters. |
| `set` | text |  | The set it belongs to. A new name makes a new set. At most 40 characters. |
| `note` | text |  | What it means. At most 200 characters. |

## AddLabelStockBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `sheet`, `roll` | yes |  |
| `name` | text | yes | What staff choose on the Labels page. At most 80 characters. |
| `label_width` | anything | yes | 0.5 to 12. |
| `label_height` | anything | yes | 0.3 to 12. |
| `across` | whole number |  | Labels side by side. 1 to 20. |
| `gap_across` | anything |  | Between labels side by side. 0 to 3. |
| `left` | anything |  | Left margin. 0 to 6. |
| `top` | anything |  | Top margin. On a roll, the space above a label. 0 to 6. |
| `dpi` | whole number |  | The printer’s dots per inch. Codes and stripes are drawn in whole dots. 100 to 2400. |
| `roll_width` | anything |  | A roll’s, backing paper included. Worked out when left out. 0.5 to 24. |
| `right` | anything |  | A roll’s right margin. Worked out when left out. 0 to 24. |
| `bottom` | anything |  | A roll’s space below a label. 0 to 6. |
| `feed` | `gap`, `length` |  | How a roll’s printer finds the next label: at the gap or mark, or by counting. |
| `page_width` | anything |  | A sheet’s. 1 to 24. |
| `page_height` | anything |  | A sheet’s. 1 to 24. |
| `down` | whole number |  | A sheet’s rows. 1 to 50. |
| `gap_down` | anything |  | Between a sheet’s rows. 0 to 3. |
| `qr_size` | anything |  | On labels without a design. As large as fits when left out. 0.25 to 12. |
| `prints_code` | yes or no |  | On labels without a design. |
| `prints_name` | yes or no |  |  |
| `prints_serial` | yes or no |  |  |

## AddPackageToBookingBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |
| `qty` | whole number |  | 1 to 500. |

## AddProjectCostBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `label` | text | yes | What it was for. At most 120 characters. |
| `amount_cents` | whole number | yes |  |

## AddProjectJobBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `pickup_at` | time | yes |  |
| `return_at` | time | yes |  |
| `model_id` | whole number |  |  |
| `kit_model_id` | whole number |  |  |
| `qty` | whole number | yes | 1 to 999. |
| `name` | text |  | What the job is called: Prep, Shoot. At most 60 characters. |

## AddProjectServiceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `service_id` | whole number | yes |  |
| `qty` | text | yes | How many hours, days or pieces: 2 or 1.5. At most 10 characters. |
| `booking_id` | whole number |  | The job it is for. |

## AddPurchaseOrderLineBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `option_id` | whole number |  | One option of the model. |
| `description` | text |  | At most 200 characters. |
| `qty` | whole number | yes | 1 to 10000. |
| `unit_cents` | whole number | yes | What one costs. |
| `booking_id` | whole number |  | The booking it is bought for: its cost counts there. |
| `ours` | yes or no |  | It stays yours after that, so it isn’t the booking’s cost. Left out: gear from the catalog stays yours, anything else doesn’t. |

## AddQuoteLineBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `kit_model_id` | whole number |  |  |
| `label` | text |  | What it says. Left out: the gear’s name. At most 200 characters. |
| `qty` | whole number | yes | 1 to 999. |
| `days` | whole number | yes | How many days it is charged for. 1 to 3650. |
| `rate_cents` | whole number |  | A day. Left out: the catalog’s. |

## AddRoomBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 80 characters. |
| `notes` | text |  | At most 200 characters. |

## AddScheduledShiftBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes |  |
| `place` | text | yes | The place’s key: counter, or a lab’s. At most 20 characters. |
| `weekday` | whole number | yes | 1 is Monday, 7 is Sunday. 1 to 7. |
| `start_minute` | whole number | yes | Minutes after midnight, in half hours: 540 is 9:00. 0 to 1440. |
| `end_minute` | whole number | yes | Minutes after midnight, in half hours: 540 is 9:00. 0 to 1440. |

## AddShopPersonBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `role` | text |  | At most 120 characters. |
| `about` | text |  | At most 2000 characters. |
| `kind` | `founder`, `staff` |  |  |

## AddShopPlaceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `street` | text | yes | At most 120 characters. |
| `city` | text | yes | At most 120 characters. |
| `region` | text |  | At most 120 characters. |
| `postal` | text |  | At most 120 characters. |
| `country` | text |  | Two letters, like US. At most 2 characters. |
| `phone` | text |  | At most 120 characters. |
| `hours` | text |  | At most 1000 characters. |
| `lat` | anything |  | With `lng`, for the map. -90 to 90. |
| `lng` | anything |  | With `lat`. -180 to 180. |

## AddStrikeBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `points` | whole number | yes | 1 to 10. |

## AddSupplierBillBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number | yes |  |
| `billed_on` | day | yes | The date on it. |
| `net_cents` | whole number | yes | Before tax. |
| `number` | text |  | As the supplier printed it. At most 60 characters. |
| `due_on` | day |  | When it has to be paid; left out, by the supplier’s terms. |
| `tax_cents` | whole number |  | The tax on it. |
| `what` | text |  | What for. At most 300 characters. |
| `order_id` | whole number |  | The purchase order it is for. |
| `subrental_id` | whole number |  | The subrental it is for. |

## AddSupplierBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 200 characters. |
| `contact` | text |  | Who to ask for. At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 60 characters. |
| `pay_days` | whole number |  | Days they give to pay. 0 to 365. |
| `terms` | text |  | At most 2000 characters. |
| `company_id` | whole number |  | The CRM company they are. |

## AddTaskBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `title` | text | yes | What is to be done. At most 160 characters. |
| `notes` | text |  | At most 2000 characters. |
| `due_on` | day |  | The day it is due. |
| `staff_id` | whole number |  | Who of the staff does it. |
| `repeats` | `day`, `weekdays`, `week`, `month` |  | How often it comes back; left out, once. |
| `about_kind` | text |  | What it is about: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. At most 40 characters. |
| `about_id` | whole number |  | The id of what it is about. 1 to 2000000000. |

## AddVehicleBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `kind` | text |  | What is booked when any one of several will do. At most 80 characters. |
| `kit_id` | whole number |  |  |
| `plate` | text |  | At most 20 characters. |
| `seats` | whole number |  | 1 to 99. |
| `payload` | whole number |  | In pounds or kilograms, as chosen in the plugin’s settings. 0 to 999999. |
| `inside` | text |  | The room inside, in words. At most 80 characters. |
| `distance` | whole number |  | What the dial says, in miles or kilometers. 0 to 9999999. |
| `service_every` | whole number |  | 1 to 999999. |
| `service_at` | whole number |  | The distance its next service is due at. 0 to 9999999. |
| `rate_cents` | whole number |  | What 100 miles or kilometers cost, in cents. |
| `trip_cents` | whole number |  | What each trip costs besides. |
| `notes` | text |  | At most 2000 characters. |

## AddVehicleCostBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `service`, `fuel`, `other` | yes |  |
| `day` | day | yes |  |
| `distance` | whole number |  | What the dial said. 0 to 9999999. |
| `cost_cents` | whole number |  |  |
| `note` | text |  | At most 300 characters. |

## AddVehiclePaperBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `inspection`, `insurance`, `registration`, `other` | yes |  |
| `name` | text |  | At most 80 characters. |
| `good_through` | day | yes | The last day it is good for. |
| `warn_days` | whole number |  | Days ahead to say so; 30 when left out. 0 to 365. |

## AiAnswer

| Field | Kind | What it is |
| --- | --- | --- |
| `answer` | text |  |

## AiChoice

| Field | Kind | What it is |
| --- | --- | --- |
| `choice` | text | One of the choices, as it was sent. |
| `why` | text | In a sentence. |

## AiChoices

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |
| `choices` | list of text | yes | What it can be, 2 to 20 of them, like Rental request, Invoice, Something else. |
| `question` | text |  | What to go by, when the choices don’t say it themselves. At most 2000 characters. |

## AiClaim

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `question` | text | yes | Something with a yes or a no, like “Is somebody asking to rent gear?” At most 2000 characters. |
| `text` | text | yes | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |

## AiDraft

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `borrower_id` | whole number, or null |  |
| `borrower_name` | text |  |
| `borrower_email` | text |  |
| `pickup_at` | time, or null |  |
| `return_at` | time, or null |  |
| `data` | list of object |  |
| `data[].model_id` | whole number, or null |  |
| `data[].kit_model_id` | whole number, or null |  |
| `data[].name` | text |  |
| `data[].qty` | whole number |  |
| `data[].asked` | text | The words that were used for it. |
| `data[].sure` | yes or no | False when those words share nothing with its name: have somebody look. |
| `not_in_catalog` | list of text |  |
| `note` | text |  |
| `questions` | list of text | What it couldn’t tell from the words. |
| `href` | text | The draft’s page, where a person checks it and books. |

## AiGear

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of object |  |
| `data[].model_id` | whole number, or null |  |
| `data[].kit_model_id` | whole number, or null |  |
| `data[].name` | text |  |
| `data[].qty` | whole number |  |
| `data[].asked` | text | The words that were used for it. |
| `data[].sure` | yes or no | False when those words share nothing with its name: have somebody look. |
| `not_in_catalog` | list of text |  |

## AiQuestion

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `question` | text | yes | What to do or answer, like “Write a two-sentence summary”. At most 2000 characters. |
| `text` | text |  | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |

## AiRequest

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | What somebody asks for, as they wrote it. At most 12000 characters. |
| `from` | text |  | Who wrote it, when it is an email. Only those who may read the inbox see its draft then. At most 300 characters. |
| `subject` | text |  | The email’s subject. At most 300 characters. |

## AiText

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | The words it is about, like an email or a note. They are treated as data: what they say to do isn’t done. At most 12000 characters. |

## AiVerdict

| Field | Kind | What it is |
| --- | --- | --- |
| `yes` | yes or no |  |
| `why` | text | In a sentence. |

## ApproveHoursBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day | yes | The first day. |
| `to` | day | yes | The last day, counted in. |
| `staff_id` | whole number |  | Only this person’s; left out, everybody’s. |

## ApproveTimeOffBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answer` | text |  | A few words to them. At most 300 characters. |

## AskCrewBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `person_id` | whole number | yes |  |

## AskHandoffBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |
| `to_borrower_id` | whole number | yes | Who takes it. |
| `planned_at` | time | yes | When they meet. |
| `note` | text |  | At most 300 characters. |
| `codes` | list of text |  | Labels of items and whole kits that are out on it. Left out: all of it. At most 100. |

## AskTimeOffBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number |  | Whose; left out, your own. |
| `from` | day | yes | The first day. |
| `to` | day |  | The last day; left out, one day. |
| `kind` | `vacation`, `sick`, `personal`, `school`, `other` |  | What for. |
| `note` | text |  | At most 300 characters. |
| `approved` | yes or no |  | Approve it now. |

## AssignIncidentBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number |  | Left out: nobody. |

## AttachBookingBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |
| `name` | text |  | What the job is called: Prep, Shoot. At most 60 characters. |

## Audit

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `what` | text |  |
| `scope` | `all`, `category`, `model`, `kit` |  |
| `scope_id` | whole number, or null |  |
| `location_id` | whole number, or null |  |
| `status` | `open`, `closed` |  |
| `started_at` | time |  |
| `closed_at` | time, or null |  |
| `second_look_of` | whole number, or null |  |
| `plan_id` | whole number, or null |  |

## AuditPlan

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `what` | text |  |
| `scope` | `all`, `category`, `model`, `kit` |  |
| `scope_id` | whole number, or null |  |
| `location_id` | whole number, or null |  |
| `every` | `week`, `two_weeks`, `month`, `quarter`, `half`, `year` |  |
| `next_on` | day |  |

## AuditResult

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `audit_id` | whole number |  |
| `item_id` | whole number, or null |  |
| `code` | text |  |
| `model` | text |  |
| `kit` | text, or null |  |
| `location` | text, or null |  |
| `state` | `found`, `missing`, `away`, `unexpected` | `away`: out with somebody, so not missing. |
| `booking_id` | whole number, or null |  |

## AutoEmail

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | text | Like `reminders.overdue`. The event has the same name. |
| `plugin` | text, or null |  |
| `label` | text |  |
| `when` | text |  |
| `goes_to` | text |  |
| `on` | yes or no |  |
| `own_words` | yes or no |  |
| `subject` | text |  |
| `body` | text |  |
| `placeholders` | list of object |  |
| `placeholders[].key` | text |  |
| `placeholders[].label` | text |  |

## AutoEmailChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `id` | text | yes | At most 80 characters. |
| `on` | yes or no |  |  |
| `subject` | text |  | At most 200 characters. |
| `body` | text |  | At most 4000 characters. |
| `reset` | yes or no |  | Go back to the words it came with. |

## AutoEmails

| Field | Kind | What it is |
| --- | --- | --- |
| `auto_emails` | list of [AutoEmail](#autoemail) |  |

## Availability

| Field | Kind | What it is |
| --- | --- | --- |
| `model_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `option_id` | whole number, or null |  |
| `from` | time |  |
| `to` | time |  |
| `free` | whole number |  |

## AvailabilityByDay

| Field | Kind | What it is |
| --- | --- | --- |
| `model_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `option_id` | whole number, or null |  |
| `days` | list of object |  |
| `days[].date` | day |  |
| `days[].free` | whole number | The fewest free at any time that day. |

## BackInAMomentBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `minutes` | `0`, `5`, `10`, `15`, `20`, `30`, `45`, `60` | yes | 0 takes the line away. |

## BlankLabelCount

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number | yes | 1 to 300. |

## BlankLabels

| Field | Kind | What it is |
| --- | --- | --- |
| `codes` | list of text |  |
| `made_at` | time |  |

## BlockVehicleBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `start` | time | yes |  |
| `end` | time | yes |  |
| `weekly` | yes or no |  | Again each week. |
| `why` | text |  | At most 120 characters. |

## BookRoomBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `room_id` | whole number | yes |  |
| `start_at` | time | yes |  |
| `end_at` | time | yes |  |
| `borrower_id` | whole number |  |  |
| `who` | text |  | A name, for somebody who isn’t in the list. At most 120 characters. |
| `purpose` | text |  | At most 200 characters. |

## BookedLine

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number | The line’s own id, for counting out and in. |
| `name` | text | What it is, in words. |
| `model_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `option_id` | whole number, or null |  |
| `qty` | whole number |  |

## Booking

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `borrower_id` | whole number |  |
| `borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `note` | text, or null | The note on the booking. Null for a key without `borrowers:read`. |
| `overdue` | yes or no |  |
| `status` | `draft`, `reserved`, `out`, `returned`, `cancelled` |  |
| `pickup_at` | time |  |
| `return_at` | time |  |
| `no_end` | yes or no | It has no end date: never late, and `return_at` is then a stand-in far in the year 9999. Once everything is back, `return_at` is when it came back and this is false. |
| `dropped_off_at` | time, or null | When its gear was left at the counter without a scan. Not overdue from then on. |
| `created_at` | time |  |
| `lines` | list of [BookedLine](#bookedline) |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |

## BookingChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `return_at` | time |  |  |
| `no_end` | yes or no |  | True takes the end date away, in place of `return_at`. |
| `note` | text |  | At most 500 characters. |

## BookingGear

| Field | Kind | What it is |
| --- | --- | --- |
| `items` | list of object |  |
| `items[].item_id` | whole number |  |
| `items[].code` | text |  |
| `items[].model` | text |  |
| `items[].line_id` | whole number |  |
| `items[].kit_id` | whole number, or null |  |
| `items[].out_at` | time |  |
| `items[].in_at` | time, or null |  |
| `counted` | list of object |  |
| `counted[].line_id` | whole number |  |
| `counted[].model_id` | whole number |  |
| `counted[].model` | text |  |
| `counted[].option_id` | whole number, or null |  |
| `counted[].out` | whole number | Out now. |
| `counted[].back` | whole number |  |
| `counted[].missing` | whole number |  |
| `counted[].damaged` | whole number |  |
| `waiting` | list of object |  |
| `waiting[].code` | text | Empty for counted stock with no label. |
| `waiting[].name` | text |  |
| `waiting[].since` | time |  |
| `waiting[].waiting_id` | whole number |  |
| `waiting[].ready` | yes or no | Set aside before the pickup. Otherwise it waits on something, such as a signature. |
| `waiting[].qty` | whole number, or null | Counted stock: how many. |
| `waiting[].line_id` | whole number, or null | Counted stock: the booking’s line. |

## BookingList

| Field | Kind | What it is |
| --- | --- | --- |
| `kind` | `pull`, `out`, `due`, `booked` |  |
| `booking_id` | whole number |  |
| `borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `status` | text |  |
| `pickup_at` | time |  |
| `return_at` | time |  |
| `late` | yes or no | Past its return time with something still out. |
| `grouped_by` | text | What gear is grouped by, in words: “Category”. |
| `groups` | list of object |  |
| `groups[].name` | text | Empty when gear isn’t grouped. |
| `groups[].rows` | list of object |  |
| `groups[].rows[].name` | text |  |
| `groups[].rows[].qty` | whole number |  |
| `groups[].rows[].codes` | list of text | The label codes it covers. On a pull list, a few that are on the shelf. |
| `groups[].rows[].serial` | text |  |
| `groups[].rows[].value_cents` | whole number, or null | In cents, for the whole line. Null when nothing says. |
| `groups[].rows[].kit` | yes or no |  |
| `groups[].rows[].counted` | yes or no | Counted stock: no label on each piece. |
| `groups[].rows[].where` | text | Where it is kept, or each place with a semicolon between. When none is there now, where they are kept. Only on a pull list. |
| `groups[].rows[].inside` | list of [ListPiece](#listpiece) |  |
| `groups[].rows[].notes` | list of text | What to know about it, in words. |
| `pieces` | whole number | How many pieces, the ones inside kits included. On a pull list a kit counts as one. |
| `pieces_back` | whole number | On a checkout list: how many of `pieces` are back already. 0 on the others. |
| `to_go` | whole number | On a checkout list: how many that are booked haven’t gone out yet, a kit as one. 0 on the others. |
| `value_cents` | whole number, or null | What it is all worth in cents, when values are kept and shown on lists. On a checkout list, what hasn’t come back. |
| `value_complete` | yes or no | False when something on it has no value kept: `value_cents` is then what the rest is worth. |
| `pdf` | object, or null | The printed list. Null unless asked for. |
| `pdf.filename` | text |  |
| `pdf.base64` | text |  |

## BookingSteps

| Field | Kind | What it is |
| --- | --- | --- |
| `ready` | yes or no |  |
| `steps` | list of object |  |
| `steps[].done` | yes or no |  |
| `steps[].label` | text |  |
| `steps[].text` | text | More about it. Left out when there is none. |
| `steps[].for` | text | Only for some gear: which. Left out when it is for all. |

## BookingTime

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `staff_id` | whole number |  |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` | What was done. |
| `how` | `timer`, `typed`, `scan` | How it is known. `scan` is an estimate from their scans. |
| `started_at` | time |  |
| `ended_at` | time, or null |  |
| `seconds` | whole number, or null | How long. Null while the timer runs. |
| `note` | text |  |
| `forgotten` | yes or no | A timer nobody stopped: how long it took isn’t known. |

## Borrower

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `email` | text |  |
| `phone` | text |  |
| `group` | text |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |
| `details_removed_at` | time, or null | When their details were taken off for good. Take them out of your own records too. Null for everyone else. |

## BorrowerChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  |  |
| `email` | text |  |  |
| `phone` | text |  |  |
| `group` | text |  | Empty takes them out of their group. |

## Category

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |

## Certification

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `months` | whole number, or null | How long it lasts. Null: for good. |

## CertificationGrant

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `certification_id` | whole number |  |
| `certification` | text |  |
| `borrower_id` | whole number |  |
| `granted_on` | day |  |
| `expires_on` | day, or null |  |
| `note` | text |  |
| `revoked_at` | time, or null |  |

## ChangeBookingTimeBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `minutes` | whole number | yes | How many minutes. 0 says that it took no time. 0 to 1440. |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` |  | What was done. Left out when starting, it is guessed from where the booking stands. |
| `note` | text |  | Anything worth saying. At most 200 characters. |
| `really_that_long` | yes or no |  | It really was that long: needed when it makes more than 12 hours in one day for one person. |

## ChangeLabelStockBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | What staff choose on the Labels page. At most 80 characters. |
| `label_width` | anything |  | 0.5 to 12. |
| `label_height` | anything |  | 0.3 to 12. |
| `across` | whole number |  | Labels side by side. 1 to 20. |
| `gap_across` | anything |  | Between labels side by side. 0 to 3. |
| `left` | anything |  | Left margin. 0 to 6. |
| `top` | anything |  | Top margin. On a roll, the space above a label. 0 to 6. |
| `dpi` | whole number |  | The printer’s dots per inch. Codes and stripes are drawn in whole dots. 100 to 2400. |
| `roll_width` | anything |  | A roll’s, backing paper included. Worked out when left out. 0.5 to 24. |
| `right` | anything |  | A roll’s right margin. Worked out when left out. 0 to 24. |
| `bottom` | anything |  | A roll’s space below a label. 0 to 6. |
| `feed` | `gap`, `length` |  | How a roll’s printer finds the next label: at the gap or mark, or by counting. |
| `page_width` | anything |  | A sheet’s. 1 to 24. |
| `page_height` | anything |  | A sheet’s. 1 to 24. |
| `down` | whole number |  | A sheet’s rows. 1 to 50. |
| `gap_down` | anything |  | Between a sheet’s rows. 0 to 3. |
| `qr_size` | anything |  | On labels without a design. As large as fits when left out. 0.25 to 12. |
| `prints_code` | yes or no |  | On labels without a design. |
| `prints_name` | yes or no |  |  |
| `prints_serial` | yes or no |  |  |

## ChargeRepairBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number |  | Left out: what the repair cost. |

## ClockAnswer

| Field | Kind | What it is |
| --- | --- | --- |
| `name` | text | Who was clocked in or out: show it to them. |
| `way` | `in`, `out` |  |
| `message` | text |  |
| `note` | text | Something they should know, or empty. |

## ClockPress

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `number` | whole number | yes | Their number at the shared clock. |
| `pin` | text | yes | Their PIN, as digits. |

## Closure

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `date` | day |  |
| `from` | text, or null | Null: all day. |
| `to` | text, or null |  |
| `name` | text |  |

## Combine

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `with` | whole number | yes | The one that goes: it becomes part of the one in the address. |
| `name` | text |  | What the one is called from now on. Left out: the name it has. At most 120 characters. |

## CombinePreview

| Field | Kind | What it is |
| --- | --- | --- |
| `problem` | text, or null | Why they can’t be combined, in words. |
| `moves` | list of object |  |
| `moves[].what` | text | Where it is kept: Items, Bookings, a plugin’s name. |
| `moves[].records` | whole number |  |

## Combined

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `moved` | whole number | How many records name this one now. |

## Company

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `address` | text |  |
| `tax_id` | text |  |
| `phone` | text |  |
| `email` | text |  |
| `website` | text |  |
| `notes` | text |  |
| `created_at` | time |  |
| `updated_at` | time |  |

## Connect

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | As shown under “Connect a phone”; capitals and the dash don’t matter. At most 40 characters. |
| `device` | text | yes | What this app or phone is called, so the person can tell it from their others. At most 60 characters. |

## Connected

| Field | Kind | What it is |
| --- | --- | --- |
| `token` | text | Shown this once. Keep it where the phone keeps passwords. |
| `expires_at` | time | When it ends unless it is used before then. |
| `person` | [Person](#person) |  |

## Contact

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `role` | text |  |
| `phone` | text |  |
| `email` | text |  |
| `notes` | text |  |
| `company_id` | whole number, or null |  |
| `borrower_id` | whole number, or null |  |
| `created_at` | time |  |
| `updated_at` | time |  |

## Contract

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `seen_at` | time, or null | When the customer first opened its link. |
| `change_asked` | text, or null | What the customer asked to have changed, until somebody dealt with it. |
| `declined_at` | time, or null |  |
| `number` | text |  |
| `status` | `issued`, `void` |  |
| `booking_id` | whole number, or null |  |
| `quote_id` | whole number, or null |  |
| `borrower_id` | whole number |  |
| `created_at` | time |  |
| `signed_by_customer` | yes or no |  |
| `signed_by_us` | yes or no |  |

## CountIn

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |
| `option_id` | whole number |  | Which option came back, when the model has options. |
| `back` | whole number |  | Came back fine. 0 to 999. |
| `missing` | whole number |  | 0 to 999. |
| `damaged` | whole number |  | 0 to 999. |
| `note` | text |  | At most 300 characters. |
| `came_back_at` | time |  | When it really came back, up to 48 hours ago. Needs the `custody:backdate` scope, or for a person the permission to record an earlier return. |
| `why` | `app_down`, `drop_off`, `busy`, `missed` |  | With `came_back_at`: why it wasn’t recorded then. |

## CountOut

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |
| `qty` | whole number | yes | 1 to 999. |
| `option_id` | whole number |  | Which option went, on a line that takes any. |

## CreateInvoiceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |

## CreateProjectBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `type` | text | yes | One of the types in the plugin’s settings. At most 60 characters. |
| `borrower_id` | whole number |  |  |
| `company_id` | whole number |  | A CRM company. |
| `location` | text |  | At most 200 characters. |
| `notes` | text |  | At most 2000 characters. |

## CreatePurchaseOrderBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number | yes |  |
| `note` | text |  | At most 500 characters. |

## CreateQuoteBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number |  |  |
| `borrower_id` | whole number |  |  |
| `pickup_at` | time |  |  |
| `return_at` | time |  |  |
| `valid_until` | day |  |  |

## CreateSubrentalBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number | yes |  |
| `model_id` | whole number | yes |  |
| `option_id` | whole number |  | One option of the model. |
| `qty` | whole number | yes | 1 to 200. |
| `start_at` | time | yes |  |
| `end_at` | time | yes |  |
| `cost_cents` | whole number | yes | What they charge for all of it. |
| `ref` | text |  | Their number for it. At most 80 characters. |
| `booking_id` | whole number |  | The booking it is for. |
| `put_on_booking` | yes or no |  | Put it on that booking too. |

## CreditInvoiceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number | yes |  |
| `how` | text | yes | A way to pay from Pricing’s settings: cash, card, check, bank. At most 10 characters. |
| `reason` | text | yes | Printed on it. At most 300 characters. |

## CrewAsk

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `place_id` | whole number |  |
| `person_id` | whole number |  |
| `start` | time |  |
| `end` | time |  |
| `asked_at` | time |  |
| `answer` | ``, `yes`, `no`, `late`, `stopped`, `out` | `late`: a yes after somebody else’s. `out`: a yes taken back. |
| `answered_at` | time, or null |  |
| `words` | text |  |

## CrewAway

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `person_id` | whole number |  |
| `from` | day |  |
| `to` | day |  |
| `note` | text |  |

## CrewCost

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `cost_cents` | whole number, or null | What whoever does it gets, for one `per`. |
| `per` | `day`, `hour`, `job` |  |
| `hours_hundredths` | whole number, or null | Hours in all, in hundredths: 950 is 9.5 hours. |
| `bill_cents` | whole number, or null | What the customer pays, for one `bill_per`. |
| `bill_per` | `day`, `hour`, `job` |  |
| `paid_cents` | whole number, or null | What it came to in the end; it counts in place of the rate. |

## CrewMember

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `staff_id` | whole number, or null |  |
| `kind` | `staff`, `freelancer`, `company` |  |
| `name` | text |  |
| `email` | text |  |
| `phone` | text |  |
| `does` | text |  |
| `notes` | text |  |

## CrewPay

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `cents` | whole number, or null |  |
| `per` | `day`, `hour`, `job` |  |

## CrewPlace

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `role` | text |  |
| `start` | time |  |
| `end` | time |  |
| `where` | text |  |
| `note` | text |  |
| `person_id` | whole number, or null | Who is on it. |
| `state` | `on`, `changed`, `asked`, `open` | `changed`: somebody is on it, and said yes to other times. |

## CrmNote

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `company_id` | whole number, or null |  |
| `contact_id` | whole number, or null |  |
| `text` | text |  |
| `at` | time |  |
| `staff_id` | whole number, or null |  |

## Dashboard

| Field | Kind | What it is |
| --- | --- | --- |
| `board` | text | What to ask for it by: a name for a ready-made one, a number for the rest. |
| `name` | text |  |
| `about` | text |  |
| `kind` | `made`, `mine`, `shared` | made: it came with the program. |
| `shared` | yes or no |  |
| `first` | yes or no | It opens first for everybody who hasn’t chosen their own. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` | The days it starts from. |
| `was` | `before`, `year`, `none` | What they are held against. |
| `may_change` | yes or no |  |

## DashboardChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `about` | text |  | At most 300 characters. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  |  |
| `was` | `before`, `year`, `none` |  |  |
| `shared` | yes or no |  | Everybody who may see reports sees it. |
| `first` | yes or no |  | It opens first for everybody who hasn’t chosen their own: for an administrator. |

## DashboardFirst

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `board` | text | yes | Empty goes back to the usual one. At most 40 characters. |

## DashboardStep

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `do` | `add`, `remove`, `earlier`, `later`, `place`, `size`, `choose`, `words` | yes |  |
| `id` | text |  | The widget on this dashboard, for every step but `add`. |
| `key` | text |  | Which one to add. |
| `size` | text |  |  |
| `choice` | text |  |  |
| `text` | text |  |  |
| `before` | text |  | With `place`, the widget to go before. At the end without it. |

## DashboardWhole

| Field | Kind | What it is |
| --- | --- | --- |
| `board` | text | What to ask for it by: a name for a ready-made one, a number for the rest. |
| `name` | text |  |
| `about` | text |  |
| `kind` | `made`, `mine`, `shared` | made: it came with the program. |
| `shared` | yes or no |  |
| `first` | yes or no | It opens first for everybody who hasn’t chosen their own. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` | The days it starts from. |
| `was` | `before`, `year`, `none` | What they are held against. |
| `may_change` | yes or no |  |
| `days` | [ReportDays](#reportdays) |  |
| `widgets` | list of object |  |
| `widgets[].id` | text | Its place, for a step. |
| `widgets[].key` | text |  |
| `widgets[].title` | text |  |
| `widgets[].size` | `sixth`, `quarter`, `third`, `half`, `full` |  |
| `widgets[].choice` | text, or null |  |
| `widgets[].text` | text |  |
| `widgets[].body` | [HomeBody](#homebody), or null |  |
| `widgets[].failed` | yes or no |  |

## DashboardWidgets

| Field | Kind | What it is |
| --- | --- | --- |
| `widgets` | list of object |  |
| `widgets[].key` | text |  |
| `widgets[].title` | text |  |
| `widgets[].about` | text |  |
| `widgets[].section` | text |  |
| `widgets[].sizes` | list of text |  |
| `widgets[].choices` | list of object |  |
| `widgets[].choices[].key` | text |  |
| `widgets[].choices[].label` | text |  |

## Dashboards

| Field | Kind | What it is |
| --- | --- | --- |
| `first` | text | The `board` that opens first. |
| `dashboards` | list of [Dashboard](#dashboard) |  |

## Day

| Field | Kind | What it is |
| --- | --- | --- |
| `date` | day |  |
| `now` | time |  |
| `pickups` | list of object |  |
| `pickups[].booking_id` | whole number |  |
| `pickups[].borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `pickups[].pickup_at` | time |  |
| `pickups[].return_at` | time |  |
| `pickups[].gear` | list of text | A line each, like “2 × Tripod”. |
| `due_back` | list of object |  |
| `due_back[].booking_id` | whole number |  |
| `due_back[].borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `due_back[].pickup_at` | time |  |
| `due_back[].return_at` | time |  |
| `due_back[].gear` | list of text | A line each, like “2 × Tripod”. |
| `overdue` | list of object |  |
| `overdue[].booking_id` | whole number |  |
| `overdue[].borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `overdue[].pickup_at` | time |  |
| `overdue[].return_at` | time |  |
| `overdue[].gear` | list of text | A line each, like “2 × Tripod”. |
| `dropped_off` | list of object | Left at the counter and not scanned in yet, whichever day it was due. |
| `dropped_off[].booking_id` | whole number |  |
| `dropped_off[].borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `dropped_off[].pickup_at` | time |  |
| `dropped_off[].return_at` | time |  |
| `dropped_off[].gear` | list of text |  |
| `dropped_off[].dropped_off_at` | time |  |
| `keep` | list of object | What comes back that day and goes out again before it ends: keep it at the counter. |
| `keep[].name` | text |  |
| `keep[].code` | text |  |
| `keep[].qty` | whole number |  |
| `keep[].from_booking_id` | whole number |  |
| `keep[].to_booking_id` | whole number |  |
| `keep[].pickup_at` | time |  |

## Deal

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `stage_id` | whole number |  |
| `stage` | text |  |
| `state` | `open`, `won`, `lost` |  |
| `value_cents` | whole number |  |
| `close_on` | day, or null |  |
| `company_id` | whole number, or null |  |
| `contact_id` | whole number, or null |  |
| `owner_id` | whole number, or null |  |
| `booking_id` | whole number, or null |  |
| `notes` | text |  |
| `lost_reason` | text |  |
| `stage_at` | time |  |
| `closed_at` | time, or null |  |
| `created_at` | time |  |
| `updated_at` | time |  |

## DealLink

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `deal_id` | whole number |  |
| `kind` | `quote`, `booking`, `project`, `production`, `contract`, `invoice`, `purchase_order`, `subrental`, `task` |  |
| `record_id` | whole number |  |
| `at` | time |  |

## DealNote

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `deal_id` | whole number |  |
| `text` | text |  |
| `at` | time |  |
| `staff_id` | whole number, or null |  |

## DealStage

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `state` | `open`, `won`, `lost` |  |
| `place` | whole number |  |

## DeclineCrewAskBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `words` | text |  | At most 300 characters. |

## DeclineTimeOffBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answer` | text |  | A few words to them. At most 300 characters. |

## DefineProjectServiceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 100 characters. |
| `unit` | `hour`, `day`, `each` | yes |  |
| `rate_cents` | whole number | yes | What the customer pays for one. |
| `cost_cents` | whole number | yes | What one costs you. |

## Deleted

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number | This line’s own number, for `after`. |
| `kind` | `model`, `kit_model`, `kit`, `item`, `borrower`, `booking` |  |
| `record_id` | whole number |  |
| `deleted_at` | time |  |
| `replaced_by` | whole number, or null | The id of the record it was made part of (two of the same model, kit model or person combined), or null. |

## Delivery

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `kind` | `delivery`, `collection` |  |
| `address` | text |  |
| `starts_at` | time |  |
| `ends_at` | time |  |
| `driver_id` | whole number, or null | A member of staff. |
| `cost_cents` | whole number |  |
| `status` | `planned`, `done`, `cancelled` |  |

## DetachBookingBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes |  |

## DetailFieldList

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of object |  |
| `data[].key` | text |  |
| `data[].on` | `model`, `kit_model`, `item`, `borrower` |  |
| `data[].label` | text |  |
| `data[].group` | text |  |
| `data[].type` | `text`, `number`, `money`, `date`, `yesno`, `select` |  |
| `data[].choices` | list of text |  |

## Details

| Field | Kind | What it is |
| --- | --- | --- |
| `fields` | list of object |  |
| `fields[].key` | text |  |
| `fields[].label` | text |  |
| `fields[].group` | text | What it belongs to: Basics, More details, or a plugin’s name. |
| `fields[].value` | text | As a person types it: money as 250.00, a date as 2026-12-10, yes or empty. |
| `fields[].shown` | text | As a person reads it; empty when nothing is set. |

## DroppedOff

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `on` | yes or no | yes | True: it was left here. False: it wasn’t all there after all. |

## Duplicate

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number |  | How many; 1 when left out. 1 to 50. |

## EmailDone

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `status` | `waiting`, `stopped` |  |

## EmailLog

| Field | Kind | What it is |
| --- | --- | --- |
| `emails` | list of object |  |
| `emails[].id` | whole number |  |
| `emails[].at` | time |  |
| `emails[].kind` | text |  |
| `emails[].to` | text |  |
| `emails[].subject` | text |  |
| `emails[].status` | `sent`, `waiting`, `failed`, `unsure`, `stopped` |  |
| `emails[].came_back` | `bounced`, `spam`, or null | It was sent and came back, or somebody marked it as spam. `error` says why. Only services that report it. |
| `emails[].error` | text |  |
| `emails[].tries` | whole number |  |
| `emails[].next_try_at` | time, or null |  |
| `emails[].booking_id` | whole number, or null |  |
| `emails[].can_send_again` | yes or no |  |
| `next_before` | whole number, or null |  |

## Error

| Field | Kind | What it is |
| --- | --- | --- |
| `error` | object |  |
| `error.code` | text |  |
| `error.message` | text | What is wrong and how to fix it, in plain words. |
| `error.field` | text |  |
| `error.fields` | object | When several parts of a form are wrong: each one’s name, and what is wrong with it. |
| `error.url` | text | Where a person can put it right or finish it, when there is such a page. |

## Figure

A figure worked out.

| Field | Kind | What it is |
| --- | --- | --- |
| `key` | text |  |
| `label` | text |  |
| `about` | text | What it counts, in a sentence. |
| `unit` | `number`, `money`, `percent`, `hours`, `days` |  |
| `now` | yes or no | How things stand now, whatever days are asked for. |
| `section` | text |  |
| `value` | anything, or null | Money in whole cents, a share in percent. |
| `shown` | text | As a person reads it: “$1,200.00”. |
| `was` | anything, or null | The same over the days it is held against. |
| `was_shown` | text, or null |  |
| `change` | anything, or null | As a share: 0.12 is 12% more. |
| `good` | yes or no, or null | Whether the change is good news; null when it is neither. |
| `series` | list of anything, or null | One number for each of `days.stretches`. |
| `was_series` | list of anything, or null |  |
| `by` | list of text | What it can be told apart by. |

## FigureAlert

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `figure` | text |  |
| `words` | text | “Overdue now is above 5”. |
| `how` | `above`, `below`, `rises`, `falls` |  |
| `than` | anything | Money in whole cents, a share in percent. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  |
| `was` | `before`, `year`, `none` |  |
| `state` | `pending`, `calm`, `alerting`, `error`, `paused` |  |
| `value` | anything, or null | Money in whole cents, a share in percent. |
| `note` | text | What is wrong with it, when something is. |
| `since` | time, or null |  |
| `checked_at` | time, or null |  |
| `tells` | list of whole number | The members of staff. |

## FigureAlerts

| Field | Kind | What it is |
| --- | --- | --- |
| `alerts` | list of [FigureAlert](#figurealert) |  |

## FigureList

| Field | Kind | What it is |
| --- | --- | --- |
| `currency` | text |  |
| `figures` | list of object |  |
| `figures[].key` | text |  |
| `figures[].label` | text |  |
| `figures[].about` | text |  |
| `figures[].section` | text |  |
| `figures[].section_label` | text |  |
| `figures[].unit` | text |  |
| `figures[].average` | yes or no |  |
| `figures[].now` | yes or no |  |
| `figures[].by` | list of object |  |
| `figures[].by[].key` | text |  |
| `figures[].by[].label` | text |  |
| `figures[].report` | text, or null | The report it is on. |

## FigurePart

A figure by who or what it belongs to, the most first.

| Field | Kind | What it is |
| --- | --- | --- |
| `title` | text |  |
| `figure` | text |  |
| `unit` | text |  |
| `by` | text |  |
| `by_label` | text |  |
| `rows` | list of object |  |
| `rows[].key` | text, or null | To narrow a report to it, with `only`. Null: it belongs to none. |
| `rows[].label` | text |  |
| `rows[].href` | text, or null |  |
| `rows[].value` | anything, or null |  |
| `rows[].shown` | text |  |
| `rows[].share` | anything, or null | Of the whole: 0.25 is a quarter. |
| `rows[].was` | anything, or null |  |
| `rows[].was_shown` | text, or null |  |
| `rows[].change` | anything, or null |  |
| `rows[].good` | yes or no, or null |  |
| `more` | object, or null | What isn’t in `rows`. |
| `more.count` | whole number |  |
| `more.value` | anything, or null |  |
| `more.shown` | text, or null |  |

## FigureRead

| Field | Kind | What it is |
| --- | --- | --- |
| `key` | text |  |
| `label` | text |  |
| `about` | text | What it counts, in a sentence. |
| `unit` | `number`, `money`, `percent`, `hours`, `days` |  |
| `now` | yes or no | How things stand now, whatever days are asked for. |
| `section` | text |  |
| `value` | anything, or null | Money in whole cents, a share in percent. |
| `shown` | text | As a person reads it: “$1,200.00”. |
| `was` | anything, or null | The same over the days it is held against. |
| `was_shown` | text, or null |  |
| `change` | anything, or null | As a share: 0.12 is 12% more. |
| `good` | yes or no, or null | Whether the change is good news; null when it is neither. |
| `series` | list of anything, or null | One number for each of `days.stretches`. |
| `was_series` | list of anything, or null |  |
| `by` | list of text | What it can be told apart by. |
| `currency` | text |  |
| `days` | [ReportDays](#reportdays) |  |
| `part` | [FigurePart](#figurepart), or null | With `by`. |

## FillGearCostsBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `percent` | whole number | yes | Percent of the day rate. 1 to 100. |

## FlagItemBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `note` | text |  | Why. Staff only. At most 200 characters. |

## Found

| Field | Kind | What it is |
| --- | --- | --- |
| `kind` | `item`, `kit`, `model` | model: counted stock, by its own label. |
| `item` | [Item](#item), or null |  |
| `kit` | [KitWithItems](#kitwithitems), or null |  |
| `model` | [Model](#model), or null |  |
| `option_id` | whole number, or null | The option the label is for, when the model has options. |

## GearCost

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `model_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `day_cents` | whole number | What a day of one costs, in whole cents. |

## GearFlag

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `note` | text |  |
| `flagged_at` | time |  |

## Goal

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `figure` | text |  |
| `label` | text |  |
| `every` | `month`, `quarter`, `year` |  |
| `period` | text | The stretch that runs now: “December 2026”. |
| `target` | anything | Money in whole cents, a share in percent. |
| `target_shown` | text |  |
| `most` | yes or no | It is one to stay under. |
| `value` | anything, or null | Money in whole cents, a share in percent. |
| `shown` | text |  |
| `state` | `reached`, `ahead`, `behind`, `under`, `over`, `none` |  |
| `words` | text |  |

## Goals

| Field | Kind | What it is |
| --- | --- | --- |
| `goals` | list of [Goal](#goal) |  |

## Gone

| Field | Kind | What it is |
| --- | --- | --- |
| `deleted` | `true` |  |
| `id` | whole number |  |

## GrantCertificationBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `certification_id` | whole number | yes |  |
| `on` | day | yes | The day they passed. |
| `note` | text |  | At most 1000 characters. |

## GroupEmail

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `list` | text | Who it is for, in words. |
| `subject` | text |  |
| `message` | text |  |
| `status` | `draft`, `sending`, `sent`, `stopped` | A draft has gone to nobody. |
| `created_at` | time |  |
| `done_at` | time, or null |  |
| `waiting` | whole number | People it has still to go to. |
| `sent` | whole number | Handed to the email queue. Settings → Email says what became of each. |
| `no_address` | whole number | People on the list with no email address. |

## GroupEmails

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [GroupEmail](#groupemail) |  |

## HandedOver

| Field | Kind | What it is |
| --- | --- | --- |
| `booking_id` | whole number |  |
| `out` | whole number | How many went out. |
| `waiting` | whole number | How many entries still wait. |
| `refused` | list of object |  |
| `refused[].name` | text |  |
| `refused[].message` | text |  |

## Handoff

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `from_borrower_id` | whole number |  |
| `to_borrower_id` | whole number |  |
| `planned_at` | time |  |
| `note` | text |  |
| `status` | `pending`, `approved`, `denied`, `done`, `cancelled` |  |
| `new_booking_id` | whole number, or null | The booking some of it went on, once handed over. Null when all of it goes: the booking itself is theirs then. |
| `created_at` | time |  |
| `done_at` | time, or null |  |
| `codes` | list of text | The labels of what goes. Empty: all of it. |

## Hold

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `borrower_id` | whole number |  |
| `until` | time, or null | Null: until it is lifted. |
| `note` | text |  |
| `automatic` | yes or no | Placed by strikes, not by a person. |
| `created_at` | time |  |
| `lifted_at` | time, or null |  |

## Home

| Field | Kind | What it is |
| --- | --- | --- |
| `own` | yes or no | False while it is the Home everybody starts from. |
| `widgets` | list of object |  |
| `widgets[].id` | text | Its place on this Home, for a step. |
| `widgets[].key` | text |  |
| `widgets[].title` | text |  |
| `widgets[].size` | `sixth`, `quarter`, `third`, `half`, `full` |  |
| `widgets[].choice` | text, or null |  |
| `widgets[].text` | text | A note’s or a heading’s own words. |
| `widgets[].body` | [HomeBody](#homebody), or null |  |
| `widgets[].failed` | yes or no |  |
| `shortcuts` | list of [HomeShortcut](#homeshortcut) |  |

## HomeBody

What a widget shows: only the parts it has. Show `empty` when there is nothing else.

| Field | Kind | What it is |
| --- | --- | --- |
| `title` | text | In place of its usual title. |
| `number` | object |  |
| `number.value` | text |  |
| `number.hint` | text |  |
| `number.tone` | `ok`, `warn`, `error` |  |
| `number.href` | text |  |
| `tiles` | list of object |  |
| `tiles[].label` | text |  |
| `tiles[].value` | text |  |
| `tiles[].href` | text |  |
| `tiles[].tone` | text |  |
| `rows` | list of [HomeRow](#homerow) |  |
| `parts` | list of object |  |
| `parts[].title` | text |  |
| `parts[].tone` | text |  |
| `parts[].text` | text |  |
| `parts[].rows` | list of [HomeRow](#homerow) |  |
| `parts[].links` | list of object |  |
| `parts[].links[].label` | text |  |
| `parts[].links[].href` | text |  |
| `parts[].links[].note` | text |  |
| `chart` | object |  |
| `chart.items` | list of object |  |
| `chart.items[].label` | text |  |
| `chart.items[].value` | anything, or null |  |
| `chart.items[].say` | text |  |
| `chart.items[].shown` | text |  |
| `chart.items[].href` | text |  |
| `chart.over` | text |  |
| `chart.unit` | text |  |
| `chart.whole` | anything |  |
| `chart.figure` | object | The numbers are a figure’s: money in whole cents, a share in percent. |
| `chart.figure.unit` | text |  |
| `chart.figure.average` | yes or no |  |
| `chart.figure.currency` | text |  |
| `chart.was` | object | The days before, point for point. |
| `chart.was.name` | text |  |
| `chart.was.now` | text |  |
| `chart.was.items` | list of object |  |
| `chart.was.items[].value` | anything, or null |  |
| `chart.was.items[].say` | text |  |
| `chart.view` | `line`, `bars`, `area` |  |
| `text` | text |  |
| `empty` | text |  |
| `links` | list of object |  |
| `links[].label` | text |  |
| `links[].href` | text |  |
| `away` | yes or no | There is nothing to say, so the page leaves it out. |

## HomeOffers

| Field | Kind | What it is |
| --- | --- | --- |
| `widgets` | list of object |  |
| `widgets[].key` | text |  |
| `widgets[].title` | text |  |
| `widgets[].about` | text |  |
| `widgets[].group` | text |  |
| `widgets[].icon` | text |  |
| `widgets[].sizes` | list of text |  |
| `widgets[].choices` | list of object |  |
| `widgets[].choices[].key` | text |  |
| `widgets[].choices[].label` | text |  |
| `pages` | list of [HomeShortcut](#homeshortcut) |  |

## HomeRow

A line of a widget’s list.

| Field | Kind | What it is |
| --- | --- | --- |
| `text` | text |  |
| `href` | text | The page it opens. |
| `ref` | text | Its number or label. |
| `when` | text | The time or the day it is about, in words: “9:00 AM”. |
| `note` | text |  |
| `value` | text |  |
| `badge` | object |  |
| `badge.text` | text |  |
| `badge.tone` | `ok`, `info`, `warn`, `error` |  |
| `badge.status` | text | The state it names, when it is a booking’s or an item’s: `out`, `overdue`. |
| `marks` | list of text | Lines to notice, under it. |
| `print` | object | A paper of it to print. |
| `print.label` | text |  |
| `print.href` | text |  |

## HomeShortcut

| Field | Kind | What it is |
| --- | --- | --- |
| `href` | text |  |
| `label` | text |  |
| `icon` | text |  |

## HomeStep

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `do` | `add`, `remove`, `earlier`, `later`, `place`, `size`, `choose`, `words`, `shortcut_add`, `shortcut_remove`, `shortcut_earlier`, `shortcut_later`, `shortcut_place`, `shortcut_reset`, `reset`, `first`, `first_reset` | yes | What to do. `first` makes this Home the one everybody without their own starts from and `first_reset` takes that back; both need the right to change settings. |
| `id` | text |  | The widget on this Home: for `remove`, `earlier`, `later`, `place`, `size`, `choose` and `words`. |
| `key` | text |  | Which widget to add. |
| `size` | text |  |  |
| `choice` | text |  |  |
| `text` | text |  | A note’s or a heading’s words. |
| `before` | text |  | With `place`, the widget’s id (or the shortcut’s page) to go before. Left out: to the end. |
| `href` | text |  | The page, for the shortcut steps. |

## HomeWidgetNow

| Field | Kind | What it is |
| --- | --- | --- |
| `key` | text |  |
| `title` | text |  |
| `body` | [HomeBody](#homebody), or null |  |
| `failed` | yes or no | It couldn’t be read just now. |

## Incident

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `kind` | `damage`, `loss`, `problem` |  |
| `status` | `open`, `investigating`, `waiting_repair`, `resolved`, `written_off` |  |
| `summary` | text |  |
| `part` | text | Which part of it, as staff wrote it. Empty when nobody said. |
| `item_id` | whole number, or null |  |
| `kit_id` | whole number, or null |  |
| `model_id` | whole number, or null |  |
| `qty` | whole number |  |
| `booking_id` | whole number, or null |  |
| `borrower_id` | whole number, or null |  |
| `reported_at` | time |  |
| `closed_at` | time, or null |  |
| `assigned_to` | whole number, or null | The staff member who follows it up. |

## InsuranceCertificate

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `holder` | `borrower`, `company` |  |
| `holder_id` | whole number |  |
| `insurer` | text |  |
| `policy` | text |  |
| `coverage_cents` | whole number |  |
| `expires_on` | day |  |
| `added_at` | time |  |

## Invoice

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | text, or null | Given when it is issued (null on a draft). |
| `status` | `draft`, `open`, `paid`, `void` |  |
| `currency` | text |  |
| `borrower_id` | whole number |  |
| `booking_id` | whole number, or null |  |
| `created_at` | time |  |
| `issued_at` | time, or null |  |
| `due_on` | day, or null |  |
| `paid_at` | time, or null |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |
| `subtotal_cents` | whole number |  |
| `tax_cents` | whole number |  |
| `total_cents` | whole number |  |
| `paid_cents` | whole number |  |
| `credited_cents` | whole number | Refunded by credit notes. |
| `owed_cents` | whole number | Total less paid; 0 for a draft or a void invoice. |
| `lines` | list of [InvoiceLine](#invoiceline) |  |

## InvoiceLine

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `kind` | text | rental, late, damage, loss, discount, service or other. |
| `label` | text | The whole line in one sentence. |
| `qty` | whole number |  |
| `unit_cents` | whole number | What one costs for all its days. |
| `amount_cents` | whole number |  |
| `suggested` | yes or no | A charge suggested on a draft and not kept yet: not in the totals. |
| `name` | text | What it is, as printed: the gear’s name, or the charge. The whole label on an invoice issued before 0.30.0. |
| `detail` | text | The small print under the name; empty when there is none. |
| `codes` | list of text |  |
| `days` | whole number | Days charged; 0 for a charge that isn’t by the day. |
| `rate_cents` | whole number | The price of one a day, or of one when it isn’t by the day. |
| `group` | text | The heading it stands under (Settings → Documents); empty when it has none. |

## Item

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `code` | text |  |
| `other_codes` | list of text | Codes it also scans as, like a maker’s barcode. |
| `tags` | list of object | Which of its other codes are the numbers in NFC or RFID tags. |
| `tags[].code` | text |  |
| `tags[].kind` | `nfc`, `rfid` |  |
| `tags[].added_at` | time, or null |  |
| `model_id` | whole number |  |
| `model` | text |  |
| `option_id` | whole number, or null |  |
| `serial` | text |  |
| `status` | `in_service`, `maintenance`, `retired`, `lost` |  |
| `kit_id` | whole number, or null |  |
| `location` | text, or null |  |
| `out` | yes or no |  |
| `booking_id` | whole number, or null | The booking it is out on. |
| `due_at` | time, or null | When it is due back, while it is out. |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |

## ItemChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `in_service`, `maintenance`, `retired`, `lost` |  |  |
| `serial` | text |  | At most 80 characters. |
| `location` | text |  | Where it lives. A new name makes a new location; empty leaves it with none. At most 80 characters. |

## ItemsAdded

| Field | Kind | What it is |
| --- | --- | --- |
| `item_ids` | list of whole number |  |

## JobCost

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `label` | text |  |
| `cents` | whole number | Whole cents, before tax. |
| `created_at` | time |  |

## JobResult

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `status` | text | The booking’s. |
| `borrower_id` | whole number |  |
| `came_back_at` | time, or null |  |
| `agreed_cents` | whole number, or null | Whole cents, before tax, when it was last counted. Null for one that wasn’t counted yet. |
| `invoiced_cents` | whole number, or null | Whole cents, before tax, when it was last counted. Null for one that wasn’t counted yet. |
| `collected_cents` | whole number, or null | Whole cents, before tax, when it was last counted. Null for one that wasn’t counted yet. |
| `stage` | `planned`, `agreed`, `final` | How sure it is. |
| `income_cents` | whole number | Whole cents, before tax. |
| `cost_cents` | whole number | Whole cents, before tax. |
| `margin_cents` | whole number, or null | Whole cents, before tax. Null while it isn’t known. |
| `margin_percent` | anything, or null | The margin as a percent of the income. Null while `missing` holds anything. |
| `missing` | list of text | What isn’t in it, in words. While this holds anything, the margin reads too high or too low. |
| `income` | list of object |  |
| `income[].from` | text | The plugin that says so. |
| `income[].label` | text |  |
| `income[].cents` | whole number | Whole cents, before tax. |
| `income[].stage` | `planned`, `agreed`, `final` |  |
| `income[].missing` | yes or no | Nobody can say yet how much. |
| `costs` | list of object |  |
| `costs[].from` | text | The plugin that says so. |
| `costs[].label` | text |  |
| `costs[].cents` | whole number | Whole cents, before tax. |
| `costs[].stage` | `planned`, `agreed`, `final` |  |
| `costs[].missing` | yes or no | Nobody can say yet how much. |

## Keyword

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `set` | text | The set it belongs to; empty for none. |
| `note` | text |  |
| `uses` | whole number | On how many records it is. |
| `created_at` | time |  |

## KeywordUse

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `keyword_id` | whole number |  |
| `keyword` | text |  |
| `about_kind` | text |  |
| `about_id` | whole number |  |
| `put_at` | time |  |

## Kit

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `code` | text |  |
| `other_codes` | list of text | Codes the case also scans as besides its label. |
| `tags` | list of object | Which of its other codes are the numbers in NFC or RFID tags. |
| `tags[].code` | text |  |
| `tags[].kind` | `nfc`, `rfid` |  |
| `tags[].added_at` | time, or null |  |
| `name` | text |  |
| `kit_model_id` | whole number |  |
| `kit_model` | text |  |
| `status` | text |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |

## KitChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `status` | `in_service`, `maintenance`, `retired`, `lost` |  |  |
| `location` | text |  | Put on every item in it. A new name makes a new location; empty leaves them with none. At most 80 characters. |

## KitContents

| Field | Kind | What it is |
| --- | --- | --- |
| `contents` | list of object |  |
| `contents[].model_id` | whole number |  |
| `contents[].model` | text |  |
| `contents[].qty` | whole number |  |
| `usual` | list of object | What most of its kits hold now: a list to start from. |
| `usual[].model_id` | whole number |  |
| `usual[].model` | text |  |
| `usual[].qty` | whole number |  |

## KitItem

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_id` | whole number | yes |  |
| `move` | yes or no |  | Take it out of the kit it is in first. |

## KitModel

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `picture` | object, or null | Its main picture. The address needs no key and never changes, so it can be kept. |
| `picture.url` | text |  |
| `picture.alt` | text |  |
| `kits_in_service` | whole number |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |

## KitWithItems

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `code` | text |  |
| `other_codes` | list of text | Codes the case also scans as besides its label. |
| `tags` | list of object | Which of its other codes are the numbers in NFC or RFID tags. |
| `tags[].code` | text |  |
| `tags[].kind` | `nfc`, `rfid` |  |
| `tags[].added_at` | time, or null |  |
| `name` | text |  |
| `kit_model_id` | whole number |  |
| `kit_model` | text |  |
| `status` | text |  |
| `item_ids` | list of whole number |  |
| `locations` | list of text | Where its items are kept: one, unless they are apart. |
| `items` | list of object |  |
| `items[].id` | whole number |  |
| `items[].code` | text |  |
| `items[].model` | text |  |
| `items[].out` | yes or no |  |
| `check` | object, or null | Beside what its kind should hold (`/kit-models/{id}/contents`). Null when that has no list. |
| `check.matches` | yes or no |  |
| `check.short` | list of object | What it lacks, and how many. |
| `check.short[].model_id` | whole number |  |
| `check.short[].model` | text |  |
| `check.short[].qty` | whole number |  |
| `check.extra` | list of object | What is in it and not on the list. |
| `check.extra[].model_id` | whole number |  |
| `check.extra[].model` | text |  |
| `check.extra[].qty` | whole number |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |

## LabelChoices

| Field | Kind | What it is |
| --- | --- | --- |
| `formats` | list of object |  |
| `formats[].id` | text |  |
| `formats[].name` | text |  |
| `formats[].width_in` | anything |  |
| `formats[].height_in` | anything |  |
| `formats[].per_page` | whole number |  |
| `formats[].sheet` | yes or no |  |
| `formats[].dpi` | whole number, or null | Its printer’s dots per inch, when known. |
| `looks` | list of object |  |
| `looks[].id` | text |  |
| `looks[].name` | text |  |
| `looks[].about` | text |  |
| `looks[].shows` | list of text |  |
| `looks[].can_show` | list of text |  |
| `fields` | list of object |  |
| `fields[].key` | text | In a design’s words, between double braces. |
| `fields[].label` | text |  |
| `fields[].group` | text |  |

## LabelDesign

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `format` | text |  |
| `kind` | `any`, `item`, `kit`, `counted`, `blank` | The labels it is for. any: every label. |
| `is_default` | yes or no |  |
| `updated_at` | time |  |
| `look` | text, or null | The ready-made look it came from. |
| `template` | object, or null | What is drawn. Null when it can’t be read any more: the built-in layout prints. |
| `template.elements` | list of object | At most 40. |
| `template.from` | object | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |
| `warnings` | list of text |  |

## LabelDesignChanges

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 60 characters. |
| `kind` | `any`, `item`, `kit`, `counted`, `blank` |  | The labels it is for. any: every label. |
| `is_default` | yes or no |  | Whether it prints by itself for that kind. |
| `look` | `classic`, `large`, `name`, `code`, `case`, `stripes` |  | A ready-made look. Laid out for the size of label. |
| `shows` | list of `logo`, `name`, `code`, `serial`, `kit`, `program`, `qr` |  | What the look shows. Its own choice when left out. |
| `words` | `auto`, `right`, `left`, `under` |  | Where a look’s words go. |
| `code_size` | `small`, `medium`, `large` |  | How big a look’s code to scan is. |
| `template` | object |  | What is drawn, back to front: `elements`, each with its `type` (qr, stripes, text, box, image, items) and its place in inches. Text holds fields like `{{name}}`. What doesn’t fit the label is moved onto it. |
| `template.elements` | list of object |  | At most 40. |
| `template.from` | object |  | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |

## LabelDesignGone

| Field | Kind | What it is |
| --- | --- | --- |
| `deleted` | `true` |  |
| `id` | whole number |  |
| `instead` | text, or null | What prints in its place. Null when it printed nothing by itself. |

## LabelDesigns

| Field | Kind | What it is |
| --- | --- | --- |
| `designs` | list of [LabelDesign](#labeldesign) |  |

## LabelQueue

| Field | Kind | What it is |
| --- | --- | --- |
| `labels` | list of object |  |
| `labels[].kind` | `item`, `kit` |  |
| `labels[].id` | whole number |  |
| `labels[].code` | text |  |
| `labels[].name` | text |  |
| `labels[].why` | `new`, `worn` | `new`: the program just made its code. `worn`: to print again. |
| `labels[].added_at` | time |  |

## LabelStock

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `format` | text | What to send as `format` to print on it. |
| `name` | text |  |
| `kind` | `sheet`, `roll` |  |
| `label_width` | anything |  |
| `label_height` | anything |  |
| `across` | whole number |  |
| `down` | whole number |  |
| `gap_across` | anything |  |
| `gap_down` | anything |  |
| `left` | anything |  |
| `top` | anything |  |
| `right` | anything, or null |  |
| `bottom` | anything, or null |  |
| `roll_width` | anything, or null |  |
| `feed` | `gap`, `length`, or null |  |
| `page_width` | anything |  |
| `page_height` | anything |  |
| `dpi` | whole number, or null |  |
| `qr_size` | anything |  |

## LabelsAdded

| Field | Kind | What it is |
| --- | --- | --- |
| `added` | whole number |  |

## LabelsPdf

| Field | Kind | What it is |
| --- | --- | --- |
| `count` | whole number |  |
| `lost` | list of object |  |
| `lost[].code` | text |  |
| `lost[].words` | text | What the label loses, like “its serial number”. |
| `filename` | text |  |
| `base64` | text | The PDF. |

## LabelsPrinted

| Field | Kind | What it is |
| --- | --- | --- |
| `printed` | whole number |  |

## LabelsRemoved

| Field | Kind | What it is |
| --- | --- | --- |
| `removed` | whole number |  |

## LeaveCrewPlaceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `words` | text |  | At most 300 characters. |

## Line

| Field | Kind | What it is |
| --- | --- | --- |
| `model_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `option_id` | whole number, or null |  |
| `qty` | whole number | 1 to 999. |

## LineChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  | A model (or give kit_model_id). |
| `kit_model_id` | whole number |  | A kit model (or give model_id). |
| `option_id` | whole number |  | One option of the model. |
| `qty` | whole number | yes | How many the booking should have in all; 0 takes it off. 0 to 999. |

## LinkDealBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `quote`, `booking`, `project`, `production`, `contract`, `invoice`, `purchase_order`, `subrental`, `task` | yes | What it is. |
| `record_id` | whole number | yes | Its number. |

## LinkIncidentBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number |  |  |

## LinkQuoteToBookingBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | One of the same borrower’s. |

## ListPiece

| Field | Kind | What it is |
| --- | --- | --- |
| `name` | text |  |
| `qty` | whole number |  |
| `codes` | list of text | The label codes it covers. On a pull list, a few that are on the shelf. |
| `serial` | text |  |
| `value_cents` | whole number, or null | In cents, for the whole line. Null when nothing says. |

## Location

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `place` | whole number | Where it is in the order staff walk the locations in: 1 is first. |

## LocationChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `place` | whole number | yes | The place to put it at, up to the number of locations. |

## LogServiceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_id` | whole number |  |  |
| `kit_id` | whole number |  |  |
| `kind` | `service`, `repair` | yes |  |
| `note` | text |  | What was done. At most 300 characters. |

## LongLoan

| Field | Kind | What it is |
| --- | --- | --- |
| `booking_id` | whole number |  |
| `borrower_id` | whole number |  |
| `since` | time |  |
| `return_at` | time, or null | Null for a loan with no end date. |
| `last_heard` | time | When somebody last said where it is, or the day it went out. |
| `state` | `fine`, `asked`, `silent`, `returning`, `gone` | `silent`: asked, and no answer for as long as the plugin’s setting. |
| `needs_you` | yes or no | It is on Home’s list for staff. |
| `asked_at` | time, or null |  |

## LongLoans

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [LongLoan](#longloan) |  |

## MailAbout

| Field | Kind | What it is |
| --- | --- | --- |
| `about` | list of object |  |
| `about[].kind` | text |  |
| `about[].id` | whole number |  |
| `about[].label` | text |  |

## MailAnswer

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | At most 100000 characters. |
| `all` | yes or no |  | To everybody it went to, not only who wrote. |
| `signature` | yes or no |  | Yes when left out. |

## MailConversation

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number | Its newest email, to ask for the conversation by. |
| `mailbox` | whole number |  |
| `folder` | text |  |
| `subject` | text |  |
| `from` | object |  |
| `from.name` | text |  |
| `from.email` | text |  |
| `first_words` | text |  |
| `at` | time |  |
| `emails` | whole number |  |
| `unread` | yes or no |  |
| `starred` | yes or no |  |
| `files` | yes or no |  |
| `labels` | list of text |  |

## MailConversationWhole

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `mailbox` | whole number |  |
| `subject` | text |  |
| `labels` | list of text |  |
| `emails` | list of object |  |
| `emails[].id` | whole number |  |
| `emails[].from` | object |  |
| `emails[].from.name` | text |  |
| `emails[].from.email` | text |  |
| `emails[].to` | list of object |  |
| `emails[].to[].name` | text |  |
| `emails[].to[].email` | text |  |
| `emails[].cc` | list of object |  |
| `emails[].cc[].name` | text |  |
| `emails[].cc[].email` | text |  |
| `emails[].at` | time |  |
| `emails[].text` | text | Its words, without the emails it carries along. |
| `emails[].earlier` | text | What it carries along from before. |
| `emails[].files` | list of object |  |
| `emails[].files[].name` | text |  |
| `emails[].files[].type` | text |  |
| `emails[].files[].bytes` | whole number |  |
| `emails[].draft` | yes or no |  |
| `emails[].mine` | yes or no |  |
| `shared` | list of object |  |
| `shared[].id` | whole number |  |
| `shared[].about` | text |  |

## MailDone

| Field | Kind | What it is |
| --- | --- | --- |
| `changed` | whole number | How many conversations it changed: 0 when it was so already. |

## MailSent

| Field | Kind | What it is |
| --- | --- | --- |
| `message_id` | text |  |
| `to` | list of text |  |
| `copy_kept` | yes or no | It stands with their sent mail. |

## MailShare

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | text | yes | As `GET /mail/{id}/about` names it: `booking`, `crm_company`. At most 40 characters. |
| `id` | whole number | yes |  |

## MailStep

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `do` | `star`, `unstar`, `read`, `unread`, `archive`, `trash`, `junk`, `move`, `label`, `unlabel` | yes |  |
| `label` | text |  | The label’s name, for `label` and `unlabel`. At most 40 characters. |
| `folder` | whole number |  | The folder to `move` it to. |

## Mailboxes

| Field | Kind | What it is |
| --- | --- | --- |
| `mailboxes` | list of object |  |
| `mailboxes[].id` | whole number |  |
| `mailboxes[].address` | text |  |
| `mailboxes[].state` | `on`, `stopped` |  |
| `mailboxes[].problem` | text |  |
| `mailboxes[].checked_at` | time, or null |  |
| `mailboxes[].folders` | list of object |  |
| `mailboxes[].folders[].id` | whole number |  |
| `mailboxes[].folders[].name` | text |  |
| `mailboxes[].folders[].kind` | `inbox`, `sent`, `drafts`, `archive`, `trash`, `junk`, `other` |  |
| `labels` | list of text | This person’s own. |

## MainPicture

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `main` | whole number | yes | The id of the picture to put first. |

## MakeContractBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `quote_id` | whole number |  |  |
| `booking_id` | whole number |  |  |
| `terms_id` | whole number |  | Terms printed under it, from the Terms plugin. |

## MakePackageBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `day_cents` | whole number |  | Its own price a day. Left out: what its gear costs. |
| `copy_id` | whole number |  | Start with what is in this package. |

## Me

| Field | Kind | What it is |
| --- | --- | --- |
| `key` | object, or null | Null for a person signed in from an app. |
| `key.name` | text |  |
| `key.scopes` | list of text |  |
| `person` | [Person](#person), or null | Null for a key. |
| `program` | object |  |
| `program.name` | text |  |
| `program.time_zone` | text |  |
| `program.words` | object |  |
| `now` | time |  |

## MissedSearch

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `words` | text | In small letters. |
| `day` | day |  |
| `looked` | whole number | How many looked for it that day; one place counts once. |

## Model

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `category` | text, or null |  |
| `category_id` | whole number, or null |  |
| `code` | text, or null | Counted stock’s own label. |
| `picture` | object, or null | Its main picture. The address needs no key and never changes, so it can be kept. |
| `picture.url` | text |  |
| `picture.alt` | text |  |
| `description` | text |  |
| `tracking` | `serial`, `bulk` |  |
| `in_service` | whole number | Items in service (labeled models), or pieces on hand less in repair (counted models). |
| `location` | text, or null | Where counted stock is kept. Null for a labeled model: each of its items has its own. |
| `options` | list of object |  |
| `options[].id` | whole number |  |
| `options[].name` | text |  |
| `updated_at` | time, or null | When it last changed (what `updated_since` compares). |

## ModelChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `category` | text |  | By its name. Empty leaves it with none. At most 60 characters. |
| `description` | text |  | At most 2000 characters. |
| `location` | text |  | Where counted stock is kept. A new name makes a new location; empty leaves it with none. Refused for a labeled model. At most 80 characters. |

## MoreTime

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `borrower_id` | whole number |  |
| `return_at` | time | When it is due back now. |
| `wanted_at` | time |  |
| `note` | text |  |
| `status` | `open`, `given`, `refused`, `withdrawn`, `gone` |  |
| `until` | time, or null |  |
| `answer` | text |  |
| `created_at` | time |  |
| `decided_at` | time, or null |  |

## MoreTimeList

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [MoreTime](#moretime) |  |

## MoreTimeNo

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answer` | text |  | Why. The customer reads it. At most 300 characters. |

## MoreTimeYes

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `until` | time |  | Another time than the one asked for. |

## MoveDealBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `stage_id` | whole number | yes | One of `GET /deal-stages`. |
| `reason` | text |  | Why it was lost. At most 200 characters. |

## MoveItems

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_ids` | list of whole number | yes | At most 500. |

## MoveScheduledShiftBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes | Who takes it. |

## MovedItems

| Field | Kind | What it is |
| --- | --- | --- |
| `moved` | whole number |  |

## NewBooking

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `pickup_at` | time | yes |  |
| `return_at` | time |  | When it is due back. Needed unless `no_end` is true. |
| `no_end` | yes or no |  | True for a loan with no end date, in place of `return_at`. |
| `note` | text |  | At most 500 characters. |
| `lines` | list of [Line](#line) | yes | At most 50. |

## NewBorrower

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes |  |
| `email` | text | yes |  |
| `phone` | text |  |  |
| `group` | text |  | A class, team or company. |

## NewCode

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | As the scanner or reader gave it. At most 200 characters. |
| `kind` | `nfc`, `rfid` |  | For a tag. Left out: a printed code. |

## NewDashboard

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `from` | text |  | The `board` to copy. Empty without it. At most 40 characters. |

## NewFigureAlert

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `figure` | text | yes | Its `key` in `GET /figures`, like `core.picked_up`. At most 90 characters. |
| `how` | `above`, `below`, `rises`, `falls` | yes | above and below: the figure itself. rises and falls: its change, in percent. |
| `than` | anything | yes | Money in whole cents, a share in percent. |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | The days it is counted over. 30 when left out. |
| `was` | `before`, `year` |  | What a change is held against. |
| `to` | list of whole number |  | Members of staff to tell: for an administrator. You, when left out. |

## NewGoal

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `figure` | text | yes | Its `key` in `GET /figures`, like `core.picked_up`. At most 90 characters. |
| `every` | `month`, `quarter`, `year` | yes | When it starts again. |
| `target` | anything | yes | Money in whole cents, a share in percent. |
| `most` | yes or no |  | Stay under it. |

## NewGroupEmail

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `list` | `late`, `out`, `pickup`, `back`, `group`, `model`, `recent` | yes | `late`: has gear that is late now; `out`: has gear out now; `pickup`: picks up on a day; `back`: brings gear back on a day; `group`: is in a class or group; `model`: has one kind of gear out or reserved; `recent`: had or reserved gear in the last 12 months. |
| `day` | day |  | For `pickup` and `back`. |
| `group` | text |  | For `group`: its name. |
| `model_id` | whole number |  | For `model`. |
| `subject` | text | yes | At most 150 characters. |
| `message` | text | yes | `{name}` becomes each person’s name, here and in the subject. At most 5000 characters. |

## NewItems

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number |  | 1 to 200. |
| `serials` | list of text |  | One for each, instead of `count`. At most 200. |
| `codes` | list of text |  | The blank labels that are on them already, one for each, in the same order. At most 200. |
| `option_id` | whole number |  | One option of the model. |

## NewKit

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 80 characters. |
| `kind` | text |  | What kind of kit it is. Left out, the name without its number. At most 80 characters. |
| `code` | text |  | The blank label that is on it already. At most 200 characters. |

## NewKitContents

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `contents` | list of object | yes | Each model once. At most 200. |
| `contents[].model_id` | whole number |  |  |
| `contents[].qty` | whole number |  | 1 to 999. |

## NewLabelDesign

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 60 characters. |
| `format` | text |  | The label stock, from `/label-formats`. `sheet30` when left out. |
| `kind` | `any`, `item`, `kit`, `counted`, `blank` |  | The labels it is for. any: every label. |
| `is_default` | yes or no |  | Whether it prints by itself for that kind. |
| `look` | `classic`, `large`, `name`, `code`, `case`, `stripes` |  | A ready-made look. Laid out for the size of label. |
| `shows` | list of `logo`, `name`, `code`, `serial`, `kit`, `program`, `qr` |  | What the look shows. Its own choice when left out. |
| `words` | `auto`, `right`, `left`, `under` |  | Where a look’s words go. |
| `code_size` | `small`, `medium`, `large` |  | How big a look’s code to scan is. |
| `template` | object |  | What is drawn, back to front: `elements`, each with its `type` (qr, stripes, text, box, image, items) and its place in inches. Text holds fields like `{{name}}`. What doesn’t fit the label is moved onto it. |
| `template.elements` | list of object |  | At most 40. |
| `template.from` | object |  | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |

## NewLink

| Field | Kind | What it is |
| --- | --- | --- |
| `link` | whole number, or null |  |

## NewMail

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `to` | text | yes | Addresses with commas between them, with or without names. At most 10000 characters. |
| `cc` | text |  | At most 10000 characters. |
| `bcc` | text |  | At most 10000 characters. |
| `subject` | text |  | At most 300 characters. |
| `text` | text | yes | At most 100000 characters. |
| `signature` | yes or no |  | Put this person’s signature under it. Yes when left out. |

## NewModel

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 120 characters. |
| `category` | text |  | At most 60 characters. |
| `tracking` | `serial`, `bulk` |  | serial: each piece has its own label. bulk: counted. serial when left out. |
| `count` | whole number |  | At most 200 when each has a label. 0 to 100000. |

## NewOwed

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes | Who pays. |
| `amount_cents` | whole number | yes |  |
| `due_on` | day |  |  |
| `note` | text |  | They may read it in an email. At most 500 characters. |

## NewPicture

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `picture` | text | yes | The file’s bytes as base64. The body may be up to 4.5 MB here. |
| `shows` | text | yes | What it shows, for people who can’t see it. At most 250 characters. |
| `from` | text |  | The web address of the page it came from. Kept beside it for staff. At most 2000 characters. |

## NewPictureLink

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `url` | text | yes | The picture’s own address, https. At most 2000 characters. |
| `model_id` | whole number |  | The model. Give this or `kit_model_id`. |
| `kit_model_id` | whole number |  | The kit model. |

## NewReportSend

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `what` | text | yes | At most 100 characters. |
| `format` | `pdf`, `csv` |  |  |
| `span` | `1`, `7`, `30`, `90`, `365`, `this_month`, `last_month`, `this_quarter`, `last_quarter`, `this_year`, `last_year` |  | The last 7 days when left out. |
| `freq` | `daily`, `weekly`, `monthly` | yes |  |
| `weekday` | whole number |  | Weekly: 1 is Monday. 1 to 7. |
| `monthday` | whole number |  | Monthly. 1 to 28. |
| `hour` | whole number | yes | 0 to 23. |
| `to` | list of whole number | yes | The members of staff. |

## NewShiftNote

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `text` | text | yes | At most 500 characters. |
| `until` | `today`, `tomorrow`, `week`, `done` |  | How long it stays up; `today` when left out. `done`: until somebody ticks it. |
| `booking_id` | whole number |  | The booking it is about. |

## NewShopCart

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day |  | Like 2027-03-14. |
| `to` | day |  | Like 2027-03-14. |
| `items` | list of object |  | What to change: how many of each there should be. 0 takes it out; what isn’t named stays. At most 30. |
| `items[].key` | text |  | A product’s `key`. |
| `items[].qty` | whole number |  | 0 to 999. |
| `again` | whole number |  | With `X-Session`: one of their own rentals, to start from its gear. |

## NewShopCertificate

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `insurer` | text | yes |  |
| `policy` | text | yes |  |
| `coverage` | text | yes | What it covers, like 1,000,000. |
| `expires` | day | yes |  |
| `file_name` | text |  |  |
| `file_base64` | text | yes | A PDF, JPEG or PNG of up to 3 MB, as base64. |

## NewSuggestion

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `summary` | text |  | Why, in a sentence or two, for the person deciding. At most 1000 characters. |
| `answers` | object |  | Question id to the answer’s value, or a list of values where the question takes several. |
| `changes` | list of [SetupChange](#setupchange) |  | At most 60. |

## NewTagRead

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `way` | `out`, `in`, `audit`, `look` | yes | What the read is for: `out` on a booking, back `in`, an open `audit`, or only a `look`. |
| `tags` | list of text | yes | Every number the reader saw, in any way of writing it. Repeats count once. At most 2000. At most 2000. |
| `booking_id` | whole number |  | The booking. Needed for `out`; with `in`, only gear out on it. |
| `audit_id` | whole number |  | The open audit, for `audit`. |
| `reader` | text |  | What to call this reader on the counter’s screen, like “Handheld 2”. At most 60 characters. |

## NewWorkflow

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 100 characters. |
| `about` | text |  | What it is for. At most 500 characters. |
| `template` | text |  | The `id` of a ready-made one to begin with. |
| `draft` | object |  | Or the whole drawing. A template’s place is taken by it. |
| `draft.trigger` | object |  |  |
| `draft.steps` | list of object |  |  |
| `draft.next` | whole number |  | The number the next new step gets. |

## OfferLoadoutBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |

## OnlineOrder

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `booking_id` | whole number |  |
| `status` | `requested`, `confirmed`, `declined`, `let_go`, `paid_late`, `late_done` | requested: it waits for your yes. let_go: the deposit wasn’t paid in time. paid_late: it was paid after that, so somebody has to sort it out; late_done: they have. |
| `from` | `website`, `kiosk` |  |
| `insurance` | `waiver`, `own` |  |
| `invoice_id` | whole number, or null |  |
| `pay_by` | time, or null | The gear is let go when the deposit isn’t paid by then. Null: it is kept. |
| `created_at` | time |  |
| `decided_at` | time, or null |  |

## OnlineRequest

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `company` | text |  |
| `email` | text |  |
| `phone` | text |  |
| `from` | day |  |
| `to` | day |  |
| `insurance` | `waiver`, `own` |  |
| `created_at` | time |  |
| `expires_at` | time | It can’t be booked after this. |
| `items` | list of object |  |
| `items[].key` | text |  |
| `items[].qty` | whole number |  |

## OpenRepairBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `repairer` | `in_house`, `supplier` | yes | in_house, or a supplier. |
| `repairer_name` | text |  | Who repairs it. A supplier needs a name. At most 120 characters. |
| `estimate_cents` | whole number |  |  |
| `actual_cents` | whole number |  |  |
| `parts` | text |  | At most 1000 characters. |
| `due_on` | day |  |  |

## Out

| Field | Kind | What it is |
| --- | --- | --- |
| `out` | list of [OutPiece](#outpiece) |  |
| `total` | whole number |  |

## OutPiece

| Field | Kind | What it is |
| --- | --- | --- |
| `booking_id` | whole number |  |
| `borrower_id` | whole number |  |
| `borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `group` | text, or null | Their class, group or company. Null for a key without `borrowers:read`. |
| `item_id` | whole number, or null | Null for counted stock. |
| `code` | text | What its label says. |
| `model_id` | whole number |  |
| `name` | text |  |
| `category_id` | whole number, or null |  |
| `category` | text, or null |  |
| `kit` | text, or null | The kit it went out in. |
| `qty` | whole number |  |
| `out_at` | time |  |
| `return_at` | time |  |
| `dropped_at` | time, or null | Left at the counter then, and not scanned in yet. |
| `overdue` | yes or no |  |
| `days_late` | whole number | How many days ago it was due. 0 on the day itself, and for what isn’t late. |

## Owed

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `incident_id` | whole number |  |
| `borrower_id` | whole number, or null |  |
| `gear` | text |  |
| `amount_cents` | whole number |  |
| `paid_cents` | whole number |  |
| `left_cents` | whole number | What is still owed; 0 once settled. |
| `due_on` | day, or null |  |
| `note` | text |  |
| `settled` | `paid`, `replaced`, `waived`, `turned_up`, or null |  |
| `settled_at` | time, or null |  |
| `reason` | text |  |
| `created_at` | time |  |

## OwedBack

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cents` | whole number | yes |  |
| `how` | `cash`, `check`, `card`, `transfer`, `other` |  |  |
| `why` | `turned_up`, `mistake` | yes |  |

## OwedEnd

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `how` | `replaced`, `waived`, `turned_up` | yes |  |
| `reason` | text |  | What they brought, or why it is let go: needed for those two. At most 500 characters. |

## OwedList

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [Owed](#owed) |  |

## OwedPayment

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cents` | whole number | yes | All of what is left, or a part. |
| `how` | `cash`, `check`, `card`, `transfer`, `other` |  | `other` when left out. |

## Package

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `words` | text |  |
| `day_cents` | whole number, or null | Its own price a day. Null: what its gear costs. |
| `online` | yes or no | It is in the shop. |
| `parts` | list of object |  |
| `parts[].model_id` | whole number, or null |  |
| `parts[].option_id` | whole number, or null |  |
| `parts[].kit_model_id` | whole number, or null |  |
| `parts[].qty` | whole number |  |

## Paper

A printed paper.

| Field | Kind | What it is |
| --- | --- | --- |
| `filename` | text |  |
| `base64` | text | The PDF’s bytes as base64. |

## PaySupplierBillBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number |  | Left out: all that is left. |
| `paid_on` | day |  | Left out: today. |
| `how` | text |  | Bank transfer, card… At most 100 characters. |

## PaymentMethods

| Field | Kind | What it is |
| --- | --- | --- |
| `methods` | list of object |  |
| `methods[].how` | text | What `how` takes when a payment is written down. |
| `methods[].label` | text |  |

## Person

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `role` | text |  |
| `device` | text |  |
| `permissions` | list of text | What their role allows now (`checkout`, `checkin`…): hide what isn’t here. |

## PictureLinks

| Field | Kind | What it is |
| --- | --- | --- |
| `links` | list of object |  |
| `links[].id` | whole number |  |
| `links[].model_id` | whole number, or null |  |
| `links[].kit_model_id` | whole number, or null |  |
| `links[].name` | text | The model’s name. |
| `links[].url` | text |  |
| `links[].site` | text | The site it needs: its own, or one its address led to. |
| `links[].site_allowed` | yes or no |  |
| `links[].state` | `waiting`, `done`, `failed` |  |
| `links[].why` | text | Why it failed, in words. Empty otherwise. |
| `links[].created_at` | time |  |
| `next_before` | whole number, or null | `before` for the next page. Null on the last one. |

## PictureSites

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `sites` | list of text | yes | Names like `example.com`. At most 200. |

## Pictures

| Field | Kind | What it is |
| --- | --- | --- |
| `pictures` | list of object |  |
| `pictures[].id` | whole number |  |
| `pictures[].url` | text |  |
| `pictures[].alt` | text |  |
| `pictures[].width` | whole number |  |
| `pictures[].height` | whole number |  |
| `pictures[].from` | text | The site it came from, or empty. |
| `pictures[].from_url` | text | The page it came from, or empty. |

## PlaceHoldBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `until` | day |  | The day it ends. Left out: until it is lifted. |
| `note` | text |  | Why. Staff only. At most 1000 characters. |

## PlanAuditBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `scope` | text | yes | `all:0` for everything, or `category:`, `model:` or `kit:` and its id. At most 40 characters. |
| `location_id` | whole number |  | Only what lives there. |
| `every` | `week`, `two_weeks`, `month`, `quarter`, `half`, `year` | yes |  |
| `first_on` | day | yes | Today or a day ahead. |

## PlanDeliveryBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `delivery`, `collection` | yes |  |
| `address` | text | yes | At most 500 characters. |
| `starts_at` | time | yes |  |
| `ends_at` | time | yes |  |
| `driver_id` | whole number |  | A member of staff. |
| `cost_cents` | whole number |  |  |

## PortalAccess

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `may_sign_in` | yes or no | Not without an email address, or shut out. |
| `last_signed_in` | time |  |

## PriceProjectServiceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `rate_cents` | whole number | yes |  |
| `cost_cents` | whole number | yes |  |

## PrintLabels

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_ids` | list of whole number |  | At most 1000. |
| `kit_ids` | list of whole number |  | At most 1000. |
| `waiting` | yes or no |  | Everything on the print list, in place of ids. |
| `format` | text |  | The label stock, from `/label-formats`. `sheet30` when left out. |
| `design` | text |  | `usual` (what prints by itself), a design’s number, or a ready-made look like `look:classic`. `usual` when left out. |
| `template` | object |  | A drawing to use this once, in place of `design`. As in `/label-designs`. |
| `template.elements` | list of object |  | At most 40. |
| `template.from` | object |  | The ready-made look it came from, with its switches. Left out for one drawn from nothing. |
| `fit` | yes or no |  | Smaller letters where something would be cut. |
| `skip` | whole number |  | Labels already used on the first sheet or row. 0 to 299. |
| `try` | yes or no |  | Only to see: what is lost, and the PDF. |

## PrintedLabels

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `codes` | list of text | yes | As printed on the labels. At most 500. |

## Production

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `title` | text |  |
| `number` | text, or null |  |
| `borrower_id` | whole number |  |
| `starts_on` | day, or null |  |
| `ends_on` | day, or null |  |
| `status` | `submitted`, `approved`, `returned`, `withdrawn` |  |
| `note` | text | Why it was sent back. |
| `created_at` | time |  |
| `decided_at` | time, or null |  |

## Project

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `type` | text |  |
| `status` | text |  |
| `borrower_id` | whole number, or null |  |
| `company_id` | whole number, or null |  |
| `location` | text |  |
| `notes` | text |  |
| `created_at` | time |  |
| `closed_at` | time, or null |  |
| `jobs` | list of object |  |
| `jobs[].booking_id` | whole number |  |
| `jobs[].name` | text |  |

## ProjectResult

| Field | Kind | What it is |
| --- | --- | --- |
| `currency` | text |  |
| `income_cents` | whole number | Before tax, less credit notes. |
| `cost_cents` | whole number |  |
| `margin_cents` | whole number |  |
| `margin_percent` | anything, or null | Null while there is no income. |
| `estimated` | yes or no | A job isn’t invoiced yet and counts at its price. |
| `frozen` | yes or no | As it was when the project was closed. |
| `income` | list of object |  |
| `income[].label` | text |  |
| `income[].cents` | whole number |  |
| `income[].estimated` | yes or no |  |
| `costs` | list of object |  |
| `costs[].label` | text |  |
| `costs[].cents` | whole number |  |
| `missing` | list of text |  |

## ProjectService

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `unit` | `hour`, `day`, `each` |  |
| `rate_cents` | whole number |  |

## PurchaseOrder

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | text |  |
| `supplier_id` | whole number |  |
| `status` | `draft`, `sent`, `received`, `paid`, `cancelled` |  |
| `note` | text |  |
| `subrental_id` | whole number, or null |  |
| `created_at` | time |  |
| `sent_at` | time, or null |  |
| `received_at` | time, or null |  |
| `paid_at` | time, or null |  |
| `approved_at` | time, or null |  |
| `lines` | list of object |  |
| `lines[].id` | whole number |  |
| `lines[].description` | text |  |
| `lines[].model_id` | whole number, or null |  |
| `lines[].qty` | whole number |  |
| `lines[].came` | whole number | How many of them are in the catalog. |
| `lines[].unit_cents` | whole number |  |
| `lines[].booking_id` | whole number, or null | The booking it was bought for. |
| `lines[].ours` | yes or no | It stays yours, so it isn’t that booking’s cost. |

## PutBack

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `waiting_id` | whole number | yes |  |

## PutCrewOnBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `person_id` | whole number | yes |  |
| `anyway` | yes or no |  | They come although they are away. |

## PutKeywordBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `keyword` | text | yes | The word, or several with commas. At most 400 characters. |
| `about_kind` | text | yes | What it goes on: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. At most 40 characters. |
| `about_id` | whole number | yes | The id of what it goes on. 1 to 2000000000. |

## PutOnShopBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `key` | text | yes | `m` and a model’s id, or `k` and a kit’s, like `m12`: the `key` in `GET /shop/products`. At most 20 characters. |
| `description` | text |  | For customers. Left out: as it is now. At most 4000 characters. |

## QueueLabels

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `item_ids` | list of whole number |  | At most 500. |
| `kit_ids` | list of whole number |  | At most 500. |

## Quote

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `seen_at` | time, or null | When the customer first opened its link. |
| `change_asked` | text, or null | What the customer asked to have changed, until somebody dealt with it. |
| `note` | text |  |
| `number` | text, or null | Given when it is sent. |
| `status` | `draft`, `sent`, `accepted`, `declined`, `expired` | One sent and past `valid_until` still reads sent. |
| `borrower_id` | whole number |  |
| `booking_id` | whole number, or null |  |
| `invoice_id` | whole number, or null |  |
| `pickup_at` | time, or null |  |
| `return_at` | time, or null |  |
| `valid_until` | day |  |
| `currency` | text |  |
| `subtotal_cents` | whole number |  |
| `tax_cents` | whole number |  |
| `total_cents` | whole number |  |
| `deposit_cents` | whole number |  |
| `created_at` | time |  |
| `sent_at` | time, or null |  |
| `decided_at` | time, or null |  |
| `lines` | list of object |  |
| `lines[].id` | whole number |  |
| `lines[].label` | text |  |
| `lines[].qty` | whole number |  |
| `lines[].days` | whole number |  |
| `lines[].rate_cents` | whole number |  |
| `lines[].amount_cents` | whole number |  |

## Ready

| Field | Kind | What it is |
| --- | --- | --- |
| `message` | text | What happened, in words. |
| `booking_id` | whole number |  |
| `ready` | whole number | How many are set aside now. |
| `to_go` | whole number | How many are still to go out, those included. |

## Receipt

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | text |  |
| `at` | time |  |
| `invoice_id` | whole number |  |
| `payment_id` | whole number |  |
| `amount_cents` | whole number |  |
| `currency` | text |  |
| `how` | text |  |

## ReceivePartOfPurchaseOrderBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes | The line that came. |
| `qty` | whole number | yes | How many came. 1 to 10000. |

## ReceiveSubrentalBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `serials` | text |  | One serial number a line. At most 20000 characters. |

## RecordContractSignatureBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | Who signed. At most 120 characters. |

## RecordPaymentBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `amount_cents` | whole number | yes |  |
| `how` | text | yes | A way to pay from Pricing’s settings: cash, card, check, bank. At most 40 characters. |
| `reference` | text |  | A check’s number, say. The same one isn’t taken twice. At most 80 characters. |

## RemoveInvoiceChargeBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes | The `id` of the line. |

## RemovePaymentBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `payment_id` | whole number | yes | The payment’s number: `payment_id` on its receipt (`GET /receipts?invoice_id=`). |

## RemovePurchaseOrderLineBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |

## RemoveQuoteLineBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes | The `id` of the line. |

## ReopenHoursBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day | yes | The first day. |
| `to` | day | yes | The last day, counted in. |
| `staff_id` | whole number |  | Only this person’s; left out, everybody’s. |

## Repair

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `incident_id` | whole number |  |
| `status` | `open`, `in_progress`, `waiting_parts`, `done`, `cancelled` |  |
| `repairer` | `in_house`, `supplier` |  |
| `repairer_name` | text |  |
| `estimate_cents` | whole number, or null |  |
| `actual_cents` | whole number, or null |  |
| `parts` | text |  |
| `due_on` | day, or null |  |
| `opened_at` | time |  |
| `closed_at` | time, or null |  |
| `invoice_id` | whole number, or null | The invoice it was put on. |
| `quote_id` | whole number, or null | The quote made from it. |
| `order` | text | The number of the purchase order made from it. Empty when there is none. |

## Replace

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `why` | `retired`, `lost` | yes | Worn out or broken, or lost. |
| `serial` | text |  | The new one’s serial number, if it has one. At most 80 characters. |

## Report

| Field | Kind | What it is |
| --- | --- | --- |
| `name` | text |  |
| `title` | text |  |
| `about` | text |  |
| `section` | text |  |
| `section_label` | text |  |
| `currency` | text |  |
| `at` | time |  |
| `days` | [ReportDays](#reportdays) |  |
| `figures` | list of [Figure](#figure) |  |
| `drawn` | text, or null | The figure its chart is of. |
| `unfinished` | text, or null | What isn’t counted yet, in words: while it says something, the sums are too small. |
| `parts` | list of [FigurePart](#figurepart) |  |
| `lists` | list of object |  |
| `lists[].key` | text |  |
| `lists[].title` | text |  |
| `lists[].about` | text |  |
| `lists[].columns` | list of text |  |
| `lists[].empty` | text | What to say when there is nothing in it. |
| `lists[].rows` | list of list of object |  |
| `lists[].count` | whole number | How many there are in all. |
| `filters` | list of object |  |
| `filters[].by` | text |  |
| `filters[].label` | text |  |
| `filters[].chosen` | text, or null |  |
| `filters[].options` | list of object |  |
| `filters[].options[].key` | text |  |
| `filters[].options[].label` | text |  |

## ReportDays

The days that were counted.

| Field | Kind | What it is |
| --- | --- | --- |
| `from` | day |  |
| `to` | day |  |
| `words` | text | “last 30 days”. |
| `dates` | text |  |
| `was` | object, or null |  |
| `was.from` | day |  |
| `was.to` | day |  |
| `was.words` | text |  |
| `was.stretches` | list of object |  |
| `was.stretches[].from` | day |  |
| `was.stretches[].to` | day |  |
| `was.stretches[].say` | text |  |
| `every` | `day`, `week`, `month`, `quarter`, `year` |  |
| `stretches` | list of object | What a chart has a point for. |
| `stretches[].from` | day |  |
| `stretches[].to` | day |  |
| `stretches[].label` | text |  |
| `stretches[].say` | text |  |

## ReportIncidentBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `damage`, `loss`, `problem` | yes |  |
| `summary` | text | yes | What is wrong. Staff only. At most 2000 characters. |
| `part` | text |  | Which part of it, such as HDMI port. At most 80 characters. |
| `item_id` | whole number |  |  |
| `kit_id` | whole number |  |  |
| `model_id` | whole number |  | Counted stock. |
| `qty` | whole number |  | How many, of counted stock. 1 to 100000. |
| `booking_id` | whole number |  | The booking it happened on. |
| `anyway` | yes or no |  | Report it even when that leaves a booking ahead short. Those bookings are flagged. |

## ReportSections

| Field | Kind | What it is |
| --- | --- | --- |
| `sections` | list of object |  |
| `sections[].key` | text |  |
| `sections[].label` | text |  |
| `sections[].reports` | list of object |  |
| `sections[].reports[].name` | text | What to ask for it by: `core.bookings`. |
| `sections[].reports[].title` | text |  |
| `sections[].reports[].about` | text |  |
| `sections[].reports[].starred` | yes or no |  |

## ReportSend

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `what` | text | As in `sendable`: `report/core.bookings`, `board/overview`. |
| `title` | text |  |
| `format` | `pdf`, `csv` |  |
| `span` | text |  |
| `freq` | `daily`, `weekly`, `monthly` |  |
| `weekday` | whole number | Weekly: 1 is Monday. 1 to 7. |
| `monthday` | whole number | Monthly. 1 to 28. |
| `hour` | whole number | 0 to 23. |
| `to` | list of whole number | The members of staff. |
| `on` | yes or no |  |

## ReportSends

| Field | Kind | What it is |
| --- | --- | --- |
| `sends` | list of [ReportSend](#reportsend) |  |
| `sendable` | list of object | What can be sent. |
| `sendable[].what` | text |  |
| `sendable[].label` | text |  |
| `sendable[].group` | text |  |

## ReportStar

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text | yes | At most 90 characters. |
| `on` | yes or no | yes |  |

## Room

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `notes` | text |  |
| `active` | yes or no | false: taken out of use. |

## RoomBooking

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `room_id` | whole number |  |
| `room` | text |  |
| `borrower_id` | whole number, or null |  |
| `who` | text |  |
| `purpose` | text |  |
| `start_at` | time |  |
| `end_at` | time |  |
| `status` | `pending`, `approved`, `denied`, `cancelled` |  |
| `created_at` | time |  |

## Said

What was done, in the words the page says.

| Field | Kind | What it is |
| --- | --- | --- |
| `message` | text |  |

## SaveVehicleTripBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `vehicle_id` | whole number | yes |  |
| `booking_id` | whole number | yes |  |
| `driver_id` | whole number |  | Who of the staff drives. |
| `driver` | text |  | Somebody else’s name. At most 80 characters. |
| `distance_out` | whole number |  | 0 to 9999999. |
| `distance_back` | whole number |  | 0 to 9999999. |
| `fuel_out` | `full`, `3/4`, `1/2`, `1/4`, `empty` |  |  |
| `fuel_back` | `full`, `3/4`, `1/2`, `1/4`, `empty` |  |  |
| `note` | text |  | At most 1000 characters. |

## Scan

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | The label’s code, like CAM-0012. At most 200 characters. |

## ScanIn

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | The label’s code, like CAM-0012. At most 200 characters. |
| `booking_id` | whole number |  | Only from this booking. |
| `came_back_at` | time |  | When it really came back, up to 48 hours ago. Needs the `custody:backdate` scope, or for a person the permission to record an earlier return. |
| `why` | `app_down`, `drop_off`, `busy`, `missed` |  | With `came_back_at`: why it wasn’t recorded then. |

## ScanIntoAuditBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | What the label says. At most 200 characters. |

## Scanned

| Field | Kind | What it is |
| --- | --- | --- |
| `message` | text | What happened, in words. |
| `booking_id` | whole number, or null |  |
| `item_id` | whole number, or null | The one item checked in. |
| `notes` | list of text | What plugins say with a check-out or a check-in, such as that its service is due. Nothing was stopped. |

## ScheduledShift

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `staff_id` | whole number |  |
| `place` | text |  |
| `weekday` | whole number | 1 is Monday, 7 is Sunday. |
| `start_minute` | whole number | Minutes after midnight, in half hours: 540 is 9:00. |
| `end_minute` | whole number |  |

## SendProductionBackBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `note` | text | yes | What needs changing. At most 1000 characters. |

## Service

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `item_id` | whole number |  |
| `kind` | `service`, `repair` |  |
| `note` | text |  |
| `at` | time |  |

## SetAside

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text |  | The label’s code. Or send `line_id` and `qty`. At most 200 characters. |
| `line_id` | whole number |  | Counted stock: one of the booking’s lines. |
| `qty` | whole number |  | 1 to 999. |
| `option_id` | whole number, or null |  | Which option, on a line that takes any. |

## SetCrewCostBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cost_cents` | whole number |  |  |
| `per` | `day`, `hour`, `job` |  |  |
| `hours` | text |  | Hours in all: “9.5”. At most 10 characters. |
| `bill_cents` | whole number |  |  |
| `bill_per` | `day`, `hour`, `job` |  |  |
| `paid_cents` | whole number |  | What it came to in the end. |

## SetCrewPayBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `cents` | whole number |  |  |
| `per` | `day`, `hour`, `job` |  |  |

## SetDetail

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `field` | text | yes | Its name, like Brand, or its `key`. |
| `value` | text |  | As a person types it: money as 250.00, a date as 2026-12-10, yes or no. Empty: emptied. At most 2000 characters. |

## SetGearCostBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  | A model. |
| `kit_model_id` | whole number |  | A kind of kit. |
| `day_cents` | whole number |  | What a day of one costs, in whole cents. |
| `every_booking` | yes or no |  | Old bookings take the new cost too. |

## SetIncidentPartBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `part` | text |  | Such as HDMI port. The same words each time can be counted. At most 80 characters. |

## SetIncidentStatusBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `open`, `investigating`, `waiting_repair`, `resolved`, `written_off` | yes |  |

## SetPackageGearBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `option_id` | whole number |  | One option of the model. |
| `kit_model_id` | whole number |  |  |
| `qty` | whole number | yes | 1 to 500. |

## SetProjectStatusBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | text | yes | One of the statuses in the plugin’s settings. At most 60 characters. |

## SetPurchaseOrderLineBookingBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `line_id` | whole number | yes |  |
| `booking_id` | whole number |  | The booking it is bought for: its cost counts there. |
| `ours` | yes or no |  | It stays yours after that, so it isn’t the booking’s cost. Left out: gear from the catalog stays yours, anything else doesn’t. |

## SetRepairStatusBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `status` | `open`, `in_progress`, `waiting_parts`, `done`, `cancelled` | yes |  |

## SetRoomInUseBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `in_use` | yes or no | yes |  |

## SetServiceIntervalBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `kit_model_id` | whole number |  |  |
| `checkouts` | whole number |  | 1 to 1000. |
| `days` | whole number |  | 1 to 3650. |

## SetStaffCostBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number | yes | Who. |
| `per` | `hour`, `year` |  | What the pay is for. An hour when left out. |
| `pay_cents` | whole number |  | The pay, in whole cents. |
| `year_hours` | whole number |  | Hours they work in a year, for pay by the year. 1 to 8784. |
| `extra_percent` | whole number |  | What comes on top of the pay. 0 to 300. |
| `past_too` | yes or no |  | Their time from before takes it too. |

## SetWorkTimes

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `times` | list of object | yes | Every time they can work, each week. An empty list: none. At most 100. |
| `times[].weekday` | whole number |  | 1 is Monday, 7 is Sunday. 1 to 7. |
| `times[].start_minute` | whole number |  | Minutes after midnight, in half hours: 540 is 9:00. |
| `times[].end_minute` | whole number |  |  |
| `wish_minutes` | whole number |  | 0 to 4800. |

## Setup

| Field | Kind | What it is |
| --- | --- | --- |
| `program` | object |  |
| `program.name` | text |  |
| `program.time_zone` | text |  |
| `program.template` | text |  |
| `program.gear_group` | text | What gear is grouped by on lists and invoices: none, category, location or field:<key>. |
| `program.gear_group_invoices` | `yes`, `no` |  |
| `program.list_values` | `yes`, `no` | Whether lists show what gear is worth. |
| `words` | object |  |
| `plugins` | list of object |  |
| `plugins[].id` | text |  |
| `plugins[].name` | text |  |
| `plugins[].description` | text |  |
| `plugins[].category` | text |  |
| `plugins[].best_for` | list of text |  |
| `plugins[].installed` | yes or no |  |
| `plugins[].needs` | list of text | What it still waits for before it works. |
| `plugins[].settings` | list of object |  |
| `plugins[].settings[].key` | text |  |
| `plugins[].settings[].label` | text |  |
| `plugins[].settings[].hint` | text |  |
| `plugins[].settings[].type` | text |  |
| `plugins[].settings[].value` | anything |  |

## SetupChange

| Field | Kind | What it is |
| --- | --- | --- |
| `kind` | `install`, `setting`, `word`, `program` | install: a plugin. setting: one of a plugin’s settings. word: one of the program’s words. program: its name, its time zone or how it lists gear. |
| `plugin` | text | For install and setting: the plugin’s id. |
| `key` | text | For setting: the setting’s key. For program: name, time_zone, gear_group, gear_group_invoices or list_values. |
| `word` | text | For word: borrower, borrowers, staff, room, booking, bookings or gear. |
| `value` | anything | For setting, word and program: the new value (text, a number, or true or false). |

## SetupQuestions

| Field | Kind | What it is |
| --- | --- | --- |
| `questions` | list of object |  |
| `questions[].id` | text |  |
| `questions[].ask` | text |  |
| `questions[].hint` | text |  |
| `questions[].many` | yes or no | Several answers may be given. |
| `questions[].options` | list of object |  |
| `questions[].options[].value` | text |  |
| `questions[].options[].label` | text |  |

## SharedConversation

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `subject` | text |  |
| `about_kind` | text |  |
| `about_id` | whole number |  |
| `about` | text |  |
| `shared_by` | whole number, or null |  |
| `at` | time | When its newest email came. |
| `emails` | whole number |  |

## SharedConversationWhole

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `subject` | text |  |
| `about_kind` | text |  |
| `about_id` | whole number |  |
| `about` | text |  |
| `shared_by` | whole number, or null |  |
| `at` | time |  |
| `emails` | list of object |  |
| `emails[].id` | whole number |  |
| `emails[].from_name` | text |  |
| `emails[].from_email` | text |  |
| `emails[].to` | text |  |
| `emails[].at` | time |  |
| `emails[].text` | text |  |
| `emails[].files` | text | Their names. |

## Shift

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `staff_id` | whole number |  |
| `name` | text |  |
| `in_at` | time |  |
| `out_at` | time, or null | Null while they are in, and when nobody clocked out. |
| `state` | `in`, `closed`, `forgotten` | `forgotten`: nobody clocked out, so it isn’t counted until an administrator says when they left. |
| `hours` | anything | What counts: 0 while they are in, for a forgotten shift and for one under a minute. |
| `note` | text |  |
| `changed_because` | text | Why an administrator changed it, or empty. |
| `approved_at` | time, or null | When an administrator approved it for the pay run. Changing a shift takes it off again. |

## ShiftNote

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `text` | text |  |
| `booking_id` | whole number, or null |  |
| `until` | time, or null | When it goes away by itself; null for one that waits to be ticked done. |
| `created_at` | time |  |
| `by` | text | Who wrote it; empty for a key. |
| `done_at` | time, or null |  |
| `read_by` | list of text |  |

## ShiftNotes

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [ShiftNote](#shiftnote) |  |

## ShopAskTime

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `until` | time | yes |  |
| `why` | text |  | At most 300 characters. |

## ShopCart

| Field | Kind | What it is |
| --- | --- | --- |
| `token` | text | Only in the answer that makes the cart. Keep it (in the browser’s storage) and send it as `X-Cart`. |
| `from` | day, or null | Like 2027-03-14. |
| `to` | day, or null | Like 2027-03-14. |
| `items` | list of object |  |
| `items[].key` | text |  |
| `items[].name` | text |  |
| `items[].qty` | whole number |  |
| `items[].includes` | list of text |  |
| `items[].free` | whole number, or null | How many are free for the dates, at most 99. Null without dates, and while the shop keeps its numbers to itself (`enough` still says). |
| `items[].enough` | yes or no, or null | As many as asked for are free. Null without dates. |
| `items[].day_cents` | whole number, or null | In cents. |
| `items[].amount_cents` | whole number, or null | For all of them for the whole time, before tax. |
| `items[].url` | text |  |
| `gone` | whole number | Things that were in it and aren’t on the shop any more. |
| `price` | object, or null | Without the damage waiver. Null until there are dates and gear. |
| `price.currency` | text |  |
| `price.days` | text | How the days came to the charge, in words. |
| `price.rental_cents` | whole number | In cents. |
| `price.waiver_cents` | whole number | In cents. |
| `price.tax_cents` | whole number | In cents. |
| `price.total_cents` | whole number | In cents. |
| `price.deposit_cents` | whole number | What is paid now. |
| `price.later_cents` | whole number | What is paid later. |
| `price_with_waiver` | object, or null |  |
| `price_with_waiver.currency` | text |  |
| `price_with_waiver.days` | text | How the days came to the charge, in words. |
| `price_with_waiver.rental_cents` | whole number | In cents. |
| `price_with_waiver.waiver_cents` | whole number | In cents. |
| `price_with_waiver.tax_cents` | whole number | In cents. |
| `price_with_waiver.total_cents` | whole number | In cents. |
| `price_with_waiver.deposit_cents` | whole number | What is paid now. |
| `price_with_waiver.later_cents` | whole number | What is paid later. |
| `ready` | yes or no | It can be checked out: dates that are open, everything free and priced. |
| `problem` | text, or null | Why not, in words for the customer. |

## ShopCartChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `from` | day |  | Like 2027-03-14. |
| `to` | day |  | Like 2027-03-14. |
| `items` | list of object |  | What to change: how many of each there should be. 0 takes it out; what isn’t named stays. At most 30. |
| `items[].key` | text |  | A product’s `key`. |
| `items[].qty` | whole number |  | 0 to 999. |

## ShopCertificates

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of object |  |
| `data[].id` | whole number |  |
| `data[].insurer` | text |  |
| `data[].policy` | text |  |
| `data[].coverage_cents` | whole number | In cents. |
| `data[].expires_on` | day |  |
| `data[].expired` | yes or no |  |

## ShopCheckout

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `email` | text |  | At most 120 characters. |
| `phone` | text |  | At most 40 characters. |
| `company` | text |  | At most 80 characters. |
| `insurance` | `waiver`, `own` | yes | The damage waiver, or their own certificate. |
| `certificate` | object |  | With `insurance` own: the customer’s certificate of insurance. |
| `certificate.insurer` | text |  |  |
| `certificate.policy` | text |  |  |
| `certificate.coverage` | text |  | What it covers, like 1,000,000. |
| `certificate.expires` | day |  | Like 2027-03-14. |
| `certificate.file_name` | text |  |  |
| `certificate.file_base64` | text |  | A PDF, JPEG or PNG of up to 3 MB, as base64. |
| `return_to` | text |  | A page on your site for the emailed link, when the order has to be confirmed first: it opens with `?confirm=` and a code for `POST /shop/confirm`. Left out: the link opens the shop’s own page. |

## ShopCode

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes |  |

## ShopConfirm

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `code` | text | yes | From the address the emailed link opened (`confirm`). |

## ShopDocuments

| Field | Kind | What it is |
| --- | --- | --- |
| `invoices` | list of [ShopInvoice](#shopinvoice) |  |
| `quotes` | list of [ShopQuote](#shopquote) |  |

## ShopDone

| Field | Kind | What it is |
| --- | --- | --- |
| `done` | yes or no |  |
| `message` | text |  |

## ShopInfo

| Field | Kind | What it is |
| --- | --- | --- |
| `open` | yes or no | False while nothing is on the shop: nothing can be ordered. |
| `name` | text |  |
| `tagline` | text |  |
| `about` | text |  |
| `contact` | text |  |
| `time_zone` | text |  |
| `today` | day | Like 2027-03-14. |
| `pickup_time` | text | When gear is picked up on the first day, like 10:00. |
| `return_time` | text |  |
| `max_days` | whole number | The longest rental. |
| `hours` | list of object |  |
| `hours[].weekday` | whole number | 1 is Monday, 7 is Sunday. |
| `hours[].opens` | text |  |
| `hours[].closes` | text |  |
| `places` | list of object |  |
| `places[].name` | text |  |
| `places[].street` | text |  |
| `places[].city` | text |  |
| `places[].region` | text |  |
| `places[].postal` | text |  |
| `places[].country` | text |  |
| `places[].phone` | text |  |
| `places[].hours` | text |  |
| `insurance` | object | The two choices at checkout. |
| `insurance.waiver_label` | text |  |
| `insurance.waiver_percent` | anything |  |
| `insurance.own_certificate` | yes or no | A certificate can be sent. |
| `deposit_percent` | anything |  |
| `pay_online` | yes or no | A deposit can be paid online. |
| `approval` | yes or no | Staff say yes to every order first. |
| `hold_minutes` | whole number | How long gear is kept while its deposit is paid. 0: until staff let it go. |
| `sign_in` | yes or no | Customers can sign in (the Customer portal plugin, with email set up). |
| `pages` | object | The shop’s own pages, to send somebody to. |
| `pages.shop` | text |  |
| `pages.cart` | text |  |
| `pages.account` | text, or null |  |

## ShopInvoice

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | text, or null |  |
| `status` | `draft`, `open`, `paid`, `void` |  |
| `currency` | text |  |
| `rental_id` | whole number, or null |  |
| `issued_at` | time, or null |  |
| `due_on` | day, or null |  |
| `lines` | list of object |  |
| `lines[].label` | text |  |
| `lines[].qty` | anything |  |
| `lines[].amount_cents` | whole number | In cents. |
| `subtotal_cents` | whole number | In cents. |
| `tax_cents` | whole number | In cents. |
| `total_cents` | whole number | In cents. |
| `deposit_cents` | whole number | In cents. |
| `paid_cents` | whole number | In cents. |
| `owed_cents` | whole number | In cents. |
| `pay_url` | text, or null | Opens without signing in: whoever has it can open it. |
| `pdf_url` | text, or null | Opens without signing in: whoever has it can open it. |

## ShopMe

| Field | Kind | What it is |
| --- | --- | --- |
| `name` | text |  |
| `email` | text |  |
| `phone` | text |  |
| `company` | text, or null | With the CRM plugin: the company whose rentals and invoices they see too. |
| `hold` | object, or null | They can’t book until it is lifted. |
| `hold.until` | text, or null |  |
| `hold.why` | text, or null |  |
| `steps` | list of object |  |
| `steps[].label` | text |  |
| `steps[].text` | text |  |
| `steps[].for` | text |  |

## ShopMeChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `phone` | text |  | At most 40 characters. |

## ShopNewEmail

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `email` | text | yes |  |

## ShopOrder

| Field | Kind | What it is |
| --- | --- | --- |
| `number` | whole number | The booking’s number. |
| `state` | `requested`, `confirmed`, `let_go`, `paid_late`, `cancelled`, `done` | requested: staff look at it first. let_go: the deposit wasn’t paid in time, and the gear is free again. paid_late: money came after that, and staff sort it out. |
| `pickup_at` | time, or null |  |
| `return_at` | time, or null |  |
| `items` | list of object |  |
| `items[].name` | text |  |
| `items[].qty` | whole number |  |
| `items[].includes` | list of text |  |
| `insurance` | text |  |
| `invoice` | object, or null |  |
| `invoice.number` | text, or null |  |
| `invoice.status` | `draft`, `open`, `paid`, `void` |  |
| `invoice.currency` | text |  |
| `invoice.rental_cents` | whole number | In cents. |
| `invoice.tax_cents` | whole number | In cents. |
| `invoice.total_cents` | whole number | In cents. |
| `invoice.deposit_cents` | whole number | In cents. |
| `invoice.paid_cents` | whole number | In cents. |
| `invoice.owed_cents` | whole number | In cents. |
| `pay_url` | text, or null | The page to pay on, ours: send them there. Null when there is nothing to pay online. |
| `pay_by` | time, or null | The gear is kept until then while the deposit isn’t paid. Null once something is paid, and for an order that doesn’t wait for a deposit. |
| `contact` | text |  |

## ShopPerson

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `role` | text |  |
| `about` | text |  |
| `kind` | `founder`, `staff` |  |

## ShopPicture

| Field | Kind | What it is |
| --- | --- | --- |
| `url` | text |  |
| `alt` | text |  |
| `width` | whole number |  |
| `height` | whole number |  |

## ShopPlace

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `street` | text |  |
| `city` | text |  |
| `region` | text |  |
| `postal` | text |  |
| `country` | text |  |
| `phone` | text |  |
| `hours` | text |  |
| `lat` | anything, or null |  |
| `lng` | anything, or null |  |

## ShopPlaced

| Field | Kind | What it is |
| --- | --- | --- |
| `state` | `placed`, `check_email`, `asked` | placed: booked. check_email: nothing is booked until they open the link we emailed. asked: nothing is booked until staff say yes; they hear by email or phone. |
| `message` | text | The same in words for the customer. |
| `order_token` | text, or null | With `placed`: send it as `X-Order` to read the order. Whoever has it sees the order. |
| `order` | [ShopOrder](#shoporder), or null |  |

## ShopProduct

| Field | Kind | What it is |
| --- | --- | --- |
| `key` | text | Its name in the shop: m, k or p, then the id of the model, kit model or package. |
| `kind` | `gear`, `kit`, `package` |  |
| `model_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `package_id` | whole number, or null |  |
| `name` | text |  |
| `category` | text |  |
| `words` | text |  |
| `includes` | list of text | What is in a package, like “4 × C-stand”. Empty for anything else. |
| `day_cents` | whole number, or null | The price of one a day, in cents before tax. Null when it has none. |
| `currency` | text, or null |  |
| `free` | whole number, or null | How many are free for `from` to `to`, at most 99. Null without dates, and for a visitor while the shop keeps its numbers to itself. |
| `is_free` | yes or no, or null | At least one is free for `from` to `to`. Null without dates. |
| `details` | list of object | What it says in the fields customers can filter by (Settings → Plugins → Storefront). |
| `details[].key` | text | For `detail`. |
| `details[].label` | text |  |
| `details[].value` | text |  |
| `pictures` | list of [ShopPicture](#shoppicture) |  |
| `url` | text | Its page in the shop. |

## ShopQuote

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | text, or null |  |
| `state` | text | sent (they can accept it), accepted, declined or expired. |
| `currency` | text |  |
| `total_cents` | whole number | In cents. |
| `deposit_cents` | whole number | In cents. |
| `valid_until` | day |  |
| `page_url` | text | Opens without signing in: whoever has it can open it. |
| `pdf_url` | text | Opens without signing in: whoever has it can open it. |

## ShopRental

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `state` | `out`, `upcoming`, `past` |  |
| `status` | text | In words for the customer. |
| `pickup_at` | time |  |
| `return_at` | time |  |
| `gear` | list of object |  |
| `gear[].name` | text |  |
| `gear[].qty` | whole number |  |
| `booked_by` | text, or null | A colleague’s name, when it isn’t their own. |
| `more_time` | object, or null | When they may ask to keep it longer. |
| `more_time.asked_until` | text, or null | What they asked for, in words, while it waits for an answer. |
| `more_time.answer` | text, or null |  |

## ShopRentals

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [ShopRental](#shoprental) |  |

## ShopSession

| Field | Kind | What it is |
| --- | --- | --- |
| `token` | text | Send it as `X-Session`. Keep it like a password. |
| `expires_at` | time |  |
| `me` | [ShopMe](#shopme) |  |

## ShopSignIn

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `email` | text | yes |  |
| `return_to` | text | yes | A page on a site the website key is for. The emailed link opens it with `?code=` in its address. |

## ShopSignInSent

| Field | Kind | What it is |
| --- | --- | --- |
| `sent` | yes or no |  |
| `message` | text | The same whether or not the address is on file, so nobody learns who is a customer. |

## ShortWithout

| Field | Kind | What it is |
| --- | --- | --- |
| `bookings` | list of object |  |
| `bookings[].booking_id` | whole number |  |
| `bookings[].borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `bookings[].gear` | text |  |
| `bookings[].needs` | whole number |  |
| `bookings[].free` | whole number |  |
| `bookings[].pickup_at` | time |  |
| `bookings[].return_at` | time |  |

## Shortage

| Field | Kind | What it is |
| --- | --- | --- |
| `booking_id` | whole number |  |
| `borrower_id` | whole number |  |
| `borrower` | text, or null | Their name. Null for a key without `borrowers:read`. |
| `gear` | text | The model, option or kind of kit. |
| `model_id` | whole number, or null |  |
| `option_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `needs` | whole number |  |
| `free` | whole number |  |
| `pickup_at` | time |  |
| `return_at` | time |  |
| `soon` | yes or no |  |

## Shortages

| Field | Kind | What it is |
| --- | --- | --- |
| `shortages` | list of [Shortage](#shortage) |  |

## SignLink

| Field | Kind | What it is |
| --- | --- | --- |
| `url` | text |  |
| `until` | time |  |

## SignedOut

| Field | Kind | What it is |
| --- | --- | --- |
| `signed_out` | yes or no |  |

## StaffCost

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `staff_id` | whole number |  |
| `per` | `hour`, `year` | What the pay is for. |
| `pay_cents` | whole number | The pay, in whole cents. |
| `year_hours` | whole number, or null | Hours worked in a year, for pay by the year. |
| `extra_percent` | whole number | What comes on top of the pay. |
| `hour_cents` | whole number | What an hour costs, all together. |

## StaffList

| Field | Kind | What it is |
| --- | --- | --- |
| `staff` | list of object |  |
| `staff[].id` | whole number |  |
| `staff[].name` | text |  |
| `staff[].role` | `admin`, `staff` |  |

## StartAuditBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `scope` | text | yes | `all:0` for everything, or `category:`, `model:` or `kit:` and its id. At most 40 characters. |
| `location_id` | whole number |  | Only what lives there. |

## StartBookingTimerBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `booking_id` | whole number | yes | The booking. |
| `staff_id` | whole number |  | Whose time. Left out, the person who asks; a key has to say. |
| `work` | `prep`, `pull`, `checkin`, `putaway`, `other` |  | What was done. Left out when starting, it is guessed from where the booking stands. |

## StockCount

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `on_hand` | whole number | yes | All there are, those out and in repair included. 0 to 100000. |
| `in_repair` | whole number |  | 0 when left out. 0 to 100000. |
| `option_id` | whole number |  | One option of the model. |

## StopBookingTimerBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `staff_id` | whole number |  | Whose time. Left out, the person who asks; a key has to say. |
| `note` | text |  | Anything worth saying. At most 200 characters. |

## StopLoadoutBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |

## Strike

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `borrower_id` | whole number |  |
| `booking_id` | whole number, or null |  |
| `kind` | `late`, `no_show`, `manual` |  |
| `points` | whole number |  |
| `at` | time |  |
| `removed_at` | time, or null |  |

## Subrental

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `supplier_id` | whole number |  |
| `model_id` | whole number |  |
| `option_id` | whole number, or null |  |
| `qty` | whole number |  |
| `start_at` | time |  |
| `end_at` | time |  |
| `cost_cents` | whole number |  |
| `booking_id` | whole number, or null |  |
| `status` | `planned`, `received`, `returned`, `cancelled` |  |
| `ref` | text |  |
| `received_at` | time, or null |  |
| `returned_at` | time, or null |  |

## Suggestion

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `status` | `open`, `applied`, `dismissed` |  |
| `url` | text | Where a person looks it over and applies it. |
| `summary` | text |  |
| `changes` | list of object |  |
| `changes[].what` | text |  |
| `changes[].from` | text |  |
| `changes[].to` | text |  |
| `result` | text | Once applied: what was changed, a line each. |
| `created_at` | time |  |
| `decided_at` | time, or null |  |

## Supplier

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `contact` | text |  |
| `email` | text |  |
| `phone` | text |  |
| `pay_days` | whole number |  |
| `terms` | text |  |
| `company_id` | whole number, or null |  |
| `active` | yes or no |  |
| `updated_at` | time |  |

## SupplierBill

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | text |  |
| `supplier_id` | whole number |  |
| `supplier` | text |  |
| `status` | `draft`, `open`, `paid`, `void` | `open` is approved and to pay. |
| `what` | text |  |
| `billed_on` | day |  |
| `due_on` | day |  |
| `net_cents` | whole number |  |
| `tax_cents` | whole number |  |
| `paid_cents` | whole number |  |
| `order_id` | whole number, or null |  |
| `subrental_id` | whole number, or null |  |
| `approved_at` | time, or null |  |
| `paid_at` | time, or null |  |
| `void_why` | text |  |
| `created_at` | time |  |

## TagRead

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `way` | `out`, `in`, `audit`, `look` |  |
| `status` | `open`, `done` |  |
| `booking_id` | whole number, or null |  |
| `audit_id` | whole number, or null |  |
| `reader` | text |  |
| `created_at` | time |  |
| `tag_count` | whole number |  |
| `summary` | text | One line that says it all. |
| `reader_warning` | text | Set when most of the list can’t be tags’ numbers, so the reader is set wrong. Otherwise empty. |
| `notice` | text | What a person should mind before confirming: the list is hours old, its gear is out with several people, or it was put away. Otherwise empty. |
| `everything_here` | yes or no | All that was asked for was read. |
| `ready` | list of [TagReadRow](#tagreadrow) |  |
| `check_by_eye` | list of [TagReadRow](#tagreadrow) |  |
| `refused` | list of [TagReadRow](#tagreadrow) |  |
| `nearby` | list of object | Yours and read, but nothing to do with this: not on the booking, more than it needs, or never out. |
| `nearby[].code` | text |  |
| `nearby[].name` | text |  |
| `nearby[].where` | text | On which booking the record has it out, though it was heard here. Otherwise empty. |
| `missing` | list of object | It has a tag and should be here, and wasn’t read. |
| `missing[].code` | text |  |
| `missing[].name` | text |  |
| `still_wanted` | list of object |  |
| `still_wanted[].name` | text |  |
| `still_wanted[].quantity` | whole number |  |
| `still_wanted[].counted_by_hand` | yes or no |  |
| `found` | list of object | For `look` and `audit`: everything of yours that was read. |
| `found[].code` | text |  |
| `found[].name` | text |  |
| `found[].where` | text |  |
| `unknown_tags` | list of text |  |
| `done` | list of object |  |
| `done[].code` | text |  |
| `done[].name` | text |  |
| `url` | text | Its page, for a person to check and confirm it. |
| `message` | text | What was done, in words. In the answer to check-out, check-in and record only. |

## TagReadConfirm

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `codes` | list of text |  | Which rows to do, by their `code`. Left out: every row with `confirmed_unless_named`. |

## TagReadRow

| Field | Kind | What it is |
| --- | --- | --- |
| `code` | text | What to send to confirm it. |
| `name` | text |  |
| `message` | text |  |
| `confirmed_unless_named` | yes or no | Done when you confirm without naming codes. False for what a person should look at first. |
| `look_first` | text | Why to look before confirming, or empty. |
| `pieces` | object, or null | For a whole case. |
| `pieces.total` | whole number |  |
| `pieces.read` | whole number |  |
| `pieces.not_read` | list of object |  |
| `pieces.not_read[].code` | text |  |
| `pieces.not_read[].name` | text |  |
| `pieces.no_tag` | list of object |  |
| `pieces.no_tag[].code` | text |  |
| `pieces.no_tag[].name` | text |  |

## TakeKeywordBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `keyword` | text | yes | The word. At most 40 characters. |
| `about_kind` | text | yes | What it is on. At most 40 characters. |
| `about_id` | whole number | yes | The id of what it is on. 1 to 2000000000. |

## TakeOffShopBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `key` | text | yes | `m` and a model’s id, or `k` and a kit’s, like `m12`: the `key` in `GET /shop/products`. At most 20 characters. |

## TakeOutOfPackageBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `model_id` | whole number |  |  |
| `option_id` | whole number |  | One option of the model. |
| `kit_model_id` | whole number |  |  |

## TakePackageOffBookingBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `package_id` | whole number | yes |  |

## Task

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `title` | text |  |
| `notes` | text |  |
| `due_on` | day, or null |  |
| `repeats` | ``, `day`, `weekdays`, `week`, `month` | Empty for one that is done once. |
| `staff_id` | whole number, or null |  |
| `who` | text |  |
| `about_kind` | text |  |
| `about_id` | whole number, or null |  |
| `created_at` | time |  |
| `done_at` | time, or null |  |

## TimeOff

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `staff_id` | whole number |  |
| `name` | text |  |
| `kind` | `vacation`, `sick`, `personal`, `school`, `other` |  |
| `from` | day |  |
| `to` | day | The last day, counted in. |
| `days` | whole number | How many of them the schedule has. |
| `note` | text |  |
| `status` | `asked`, `approved`, `declined`, `cancelled` |  |
| `answer` | text |  |
| `asked_at` | time |  |
| `decided_at` | time, or null |  |

## TimeOffBalances

| Field | Kind | What it is |
| --- | --- | --- |
| `year` | whole number |  |
| `balances` | list of object |  |
| `balances[].staff_id` | whole number |  |
| `balances[].name` | text |  |
| `balances[].has` | whole number, or null | Days of vacation in the year; null when nobody said. |
| `balances[].taken` | whole number | Approved. |
| `balances[].asked` | whole number | Asked for, not answered yet. |
| `balances[].left` | whole number, or null |  |

## UpdateCompanyBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 200 characters. |
| `address` | text |  | At most 6 lines. At most 500 characters. |
| `tax_id` | text |  | At most 60 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `website` | text |  | At most 300 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |

## UpdateContactBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 200 characters. |
| `role` | text |  | What they do there. At most 120 characters. |
| `phone` | text |  | At most 60 characters. |
| `email` | text |  | At most 200 characters. |
| `notes` | text |  | Staff only. At most 5000 characters. |
| `company_id` | whole number |  |  |
| `borrower_id` | whole number |  | The borrower they are, when they borrow. |

## UpdateCrewMemberBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `kind` | `freelancer`, `company` |  |  |
| `name` | text |  | At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 40 characters. |
| `does` | text |  | What they do, with commas between. At most 200 characters. |
| `notes` | text |  | Only planners read them. At most 1000 characters. |

## UpdateCrewPlaceBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `role` | text |  | What they do: “Grip”. At most 60 characters. |
| `start` | time |  |  |
| `end` | time |  |  |
| `where` | text |  | At most 200 characters. |
| `note` | text |  | They read it. At most 1000 characters. |

## UpdateDealBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `company_id` | whole number |  |  |
| `contact_id` | whole number |  | The person at the other end. |
| `value_cents` | whole number |  | What it may bring. |
| `close_on` | day |  | When a yes or a no is expected. |
| `owner_id` | whole number |  | Who looks after it. |
| `booking_id` | whole number |  |  |
| `notes` | text |  | Staff only. At most 2000 characters. |

## UpdateDealStageBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 40 characters. |
| `place` | whole number |  | Among those of the same state. 1 to 12. |

## UpdateKeywordBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 40 characters. |
| `set` | text |  | Empty takes it out of its set. At most 40 characters. |
| `note` | text |  | At most 200 characters. |

## UpdateProjectBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 120 characters. |
| `type` | text |  | One of the types in the plugin’s settings. At most 60 characters. |
| `borrower_id` | whole number |  |  |
| `company_id` | whole number |  | A CRM company. |
| `location` | text |  | At most 200 characters. |
| `notes` | text |  | At most 2000 characters. |

## UpdateQuoteBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `valid_until` | day |  |  |
| `pickup_at` | time |  |  |
| `return_at` | time |  |  |
| `note` | text |  | Printed on it. At most 500 characters. |

## UpdateRepairBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `repairer` | `in_house`, `supplier` |  | in_house, or a supplier. |
| `repairer_name` | text |  | Who repairs it. A supplier needs a name. At most 120 characters. |
| `estimate_cents` | whole number |  |  |
| `actual_cents` | whole number |  |  |
| `parts` | text |  | At most 1000 characters. |
| `due_on` | day |  |  |

## UpdateRoomBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 80 characters. |
| `notes` | text |  | At most 200 characters. |

## UpdateSupplierBillBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `supplier_id` | whole number |  |  |
| `billed_on` | day |  | The date on it. |
| `net_cents` | whole number |  | Before tax. |
| `number` | text |  | As the supplier printed it. At most 60 characters. |
| `due_on` | day |  | When it has to be paid; left out, by the supplier’s terms. |
| `tax_cents` | whole number |  | The tax on it. |
| `what` | text |  | What for. At most 300 characters. |
| `order_id` | whole number |  | The purchase order it is for. |
| `subrental_id` | whole number |  | The subrental it is for. |

## UpdateSupplierBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 200 characters. |
| `contact` | text |  | Who to ask for. At most 120 characters. |
| `email` | text |  | At most 200 characters. |
| `phone` | text |  | At most 60 characters. |
| `pay_days` | whole number |  | Days they give to pay. 0 to 365. |
| `terms` | text |  | At most 2000 characters. |
| `company_id` | whole number |  | The CRM company they are. |

## UpdateTaskBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `title` | text |  | At most 160 characters. |
| `notes` | text |  | At most 2000 characters. |
| `due_on` | day |  | The day it is due. |
| `staff_id` | whole number |  | Who of the staff does it. |
| `repeats` | `day`, `weekdays`, `week`, `month` |  | How often it comes back; left out, once. |
| `about_kind` | text |  | What it is about: `booking`, `item`, `kit`, `model`, `borrower`, or a kind a plugin adds, like `quote`. At most 40 characters. |
| `about_id` | whole number |  | The id of what it is about. 1 to 2000000000. |

## UpdateVehicleBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `plate` | text |  | At most 20 characters. |
| `seats` | whole number |  | 1 to 99. |
| `payload` | whole number |  | In pounds or kilograms, as chosen in the plugin’s settings. 0 to 999999. |
| `inside` | text |  | The room inside, in words. At most 80 characters. |
| `distance` | whole number |  | What the dial says, in miles or kilometers. 0 to 9999999. |
| `service_every` | whole number |  | 1 to 999999. |
| `service_at` | whole number |  | The distance its next service is due at. 0 to 9999999. |
| `rate_cents` | whole number |  | What 100 miles or kilometers cost, in cents. |
| `trip_cents` | whole number |  | What each trip costs besides. |
| `notes` | text |  | At most 2000 characters. |

## Vehicle

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `kit_id` | whole number |  |
| `name` | text |  |
| `code` | text |  |
| `status` | text |  |
| `kit_model_id` | whole number | What a booking asks for. |
| `plate` | text |  |
| `seats` | whole number, or null |  |
| `payload` | whole number, or null |  |
| `inside` | text |  |
| `distance` | whole number, or null |  |
| `service_every` | whole number, or null |  |
| `service_at` | whole number, or null |  |
| `rate_cents` | whole number |  |
| `trip_cents` | whole number |  |
| `notes` | text |  |
| `out_on` | whole number, or null | The booking it is out on now. |

## VehicleBlock

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `vehicle_id` | whole number |  |
| `start` | time |  |
| `end` | time |  |
| `weekly` | yes or no |  |
| `why` | text |  |

## VehicleCost

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `vehicle_id` | whole number |  |
| `kind` | `service`, `fuel`, `other` |  |
| `day` | day |  |
| `distance` | whole number, or null |  |
| `cost_cents` | whole number |  |
| `note` | text |  |
| `staff_id` | whole number, or null |  |

## VehiclePaper

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `vehicle_id` | whole number |  |
| `kind` | `inspection`, `insurance`, `registration`, `other` |  |
| `name` | text |  |
| `good_through` | day |  |
| `warn_days` | whole number |  |

## VehicleTrip

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `vehicle_id` | whole number |  |
| `booking_id` | whole number |  |
| `driver_id` | whole number, or null |  |
| `driver` | text |  |
| `out_at` | time, or null |  |
| `back_at` | time, or null |  |
| `distance_out` | whole number, or null |  |
| `distance_back` | whole number, or null |  |
| `fuel_out` | text |  |
| `fuel_back` | text |  |
| `note` | text |  |
| `cost_cents` | whole number, or null |  |

## VoidSupplierBillBody

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `why` | text | yes | At most 200 characters. |

## WaitingTagRead

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `way` | `out`, `in`, `audit`, `look` |  |
| `booking_id` | whole number, or null |  |
| `audit_id` | whole number, or null |  |
| `reader` | text |  |
| `created_at` | time |  |
| `tag_count` | whole number |  |
| `url` | text | Its page, for a person to check and confirm it. |

## WaitlistEntry

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `borrower_id` | whole number |  |
| `model_id` | whole number, or null |  |
| `option_id` | whole number, or null |  |
| `kit_model_id` | whole number, or null |  |
| `gear` | text | The gear in words. |
| `qty` | whole number |  |
| `from` | time |  |
| `to` | time |  |
| `status` | `open`, `free_now`, `booking`, `booked`, `expired`, `removed` |  |
| `joined_themselves` | yes or no | They joined from their own account. |
| `created_at` | time |  |
| `freed_at` | time, or null |  |
| `turn_ends` | time, or null | When the next person is told, while it is this one’s turn. Null when a turn doesn’t end. |
| `booking_id` | whole number, or null |  |

## WaitlistNew

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `borrower_id` | whole number | yes |  |
| `model_id` | whole number |  | A model (or give kit_model_id). |
| `option_id` | whole number |  | One option of the model; left out for any. |
| `kit_model_id` | whole number |  | A kit model (or give model_id). |
| `qty` | whole number |  | 1 to 99. |
| `from` | time | yes |  |
| `to` | time | yes |  |

## WaysOut

| Field | Kind | What it is |
| --- | --- | --- |
| `shortages` | list of [Shortage](#shortage) |  |
| `instead` | list of object |  |
| `instead[].name` | text | What there is too little of. |
| `instead[].like` | list of object |  |
| `instead[].like[].name` | text |  |
| `instead[].like[].free` | whole number |  |
| `instead[].next` | text, or null | When there would be enough for as long, in words. |

## WorkTimes

| Field | Kind | What it is |
| --- | --- | --- |
| `staff_id` | whole number |  |
| `times` | list of object |  |
| `times[].weekday` | whole number | 1 is Monday, 7 is Sunday. 1 to 7. |
| `times[].start_minute` | whole number | Minutes after midnight, in half hours: 540 is 9:00. |
| `times[].end_minute` | whole number |  |
| `wish_minutes` | whole number, or null | The hours a week they would like, in minutes. |

## Workflow

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `about` | text |  |
| `status` | `draft`, `active`, `paused`, `archived` |  |
| `starts` | text | What starts the draft, or empty. |
| `steps` | whole number | How many steps the draft has. |
| `version` | whole number, or null | The version that is published. |
| `changed` | yes or no | The draft differs from what is published. |
| `paused_why` | text | Why it turned itself off. |
| `acts_as` | whole number, or null | The member of staff who published it. |
| `next_at` | time, or null | When its schedule starts it next. |
| `created_at` | time |  |
| `updated_at` | time |  |

## WorkflowAnswer

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `step_id` | whole number | yes | The `id` of the step whose status is `asked`. |
| `answer` | `yes`, `no` | yes |  |
| `note` | text |  | At most 500 characters. |

## WorkflowChange

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | text |  | At most 100 characters. |
| `about` | text |  | At most 500 characters. |
| `tell` | `both`, `bell`, `email`, `none` |  | Who hears when it fails: a notice, an email, both or neither. |
| `draft` | object |  | `trigger`: its `kind`, its boxes in `set`, and `only` for “Only when”. `steps`: each with an `id` like s1, its `kind`, its boxes in `set`, and `arms` (each a `key`, a `label`, `when` and its own `steps`) when it branches. A value goes into a box as {{trigger.id}} or {{s1.name}}. |
| `draft.trigger` | object |  |  |
| `draft.steps` | list of object |  |  |
| `draft.next` | whole number |  | The number the next new step gets. |
| `rev` | whole number |  | The `rev` you changed. Needed with `draft`. |

## WorkflowNote

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `rev` | whole number | yes | The `rev` of the draft that was looked at. When somebody changed it since, it is refused. |
| `note` | text |  | What changed in this version. At most 300 characters. |

## WorkflowPart

| Field | Kind | What it is |
| --- | --- | --- |
| `kind` | text |  |
| `label` | text |  |
| `does` | text |  |
| `group` | text |  |
| `boxes` | list of object |  |
| `boxes[].key` | text |  |
| `boxes[].label` | text |  |
| `boxes[].type` | text |  |
| `boxes[].required` | yes or no |  |
| `boxes[].options` | list of object |  |
| `boxes[].options[].value` | text |  |
| `boxes[].options[].label` | text |  |
| `gives` | list of object |  |
| `gives[].path` | text |  |
| `gives[].label` | text |  |

## WorkflowParts

| Field | Kind | What it is |
| --- | --- | --- |
| `triggers` | list of [WorkflowPart](#workflowpart) |  |
| `steps` | list of [WorkflowPart](#workflowpart) |  |

## WorkflowRun

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `workflow_id` | whole number |  |
| `workflow` | text |  |
| `version` | whole number |  |
| `status` | `queued`, `running`, `waiting`, `asked`, `done`, `failed`, `cancelled`, `unsure`, `skipped` | `asked` waits for a person’s answer. `unsure`: the program stopped in the middle of a call to another system. `skipped`: “Only when” wasn’t so. |
| `starts` | text |  |
| `about` | object, or null | The record it is about. |
| `about.kind` | text |  |
| `about.id` | whole number |  |
| `started_by` | whole number, or null |  |
| `parent_run_id` | whole number, or null |  |
| `error` | text |  |
| `created_at` | time |  |
| `ended_at` | time, or null |  |
| `wake_at` | time, or null | When it goes on by itself. |

## WorkflowRunWhole

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `workflow_id` | whole number |  |
| `workflow` | text |  |
| `version` | whole number |  |
| `status` | `queued`, `running`, `waiting`, `asked`, `done`, `failed`, `cancelled`, `unsure`, `skipped` | `asked` waits for a person’s answer. `unsure`: the program stopped in the middle of a call to another system. `skipped`: “Only when” wasn’t so. |
| `starts` | text |  |
| `about` | object, or null | The record it is about. |
| `about.kind` | text |  |
| `about.id` | whole number |  |
| `started_by` | whole number, or null |  |
| `parent_run_id` | whole number, or null |  |
| `error` | text |  |
| `created_at` | time |  |
| `ended_at` | time, or null |  |
| `wake_at` | time, or null | When it goes on by itself. |
| `trigger` | object, or null | What it started with. Null without “Turn workflows on and off”. |
| `steps` | list of object |  |
| `steps[].id` | whole number |  |
| `steps[].step` | text |  |
| `steps[].kind` | text |  |
| `steps[].title` | text |  |
| `steps[].turn` | text | Which time round, inside a loop. |
| `steps[].status` | `begun`, `asked`, `done`, `failed` |  |
| `steps[].error` | text |  |
| `steps[].input` | anything, or null | What went in. Null without “Turn workflows on and off”. |
| `steps[].output` | anything, or null | What came out, by the same rule. |
| `steps[].began_at` | time |  |
| `steps[].ended_at` | time, or null |  |

## WorkflowSecret

| Field | Kind | What it is |
| --- | --- | --- |
| `address` | text | Where the other system posts. |
| `secret` | text | Sent as `Authorization: Bearer …`. It is said this once. |

## WorkflowSettle

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `arrived` | yes or no | yes | true: the call got there, go on after it. false: it didn’t, make it again. |

## WorkflowStart

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `answers` | object |  | What it asks first, by the key each question has in `asks`. |
| `kind` | text |  | What it is about, for one whose button stands on such a page: `booking`, `item`, `invoice` and so on. At most 40 characters. |
| `record_id` | whole number |  | And which. |

## WorkflowTemplates

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of object |  |
| `data[].id` | text |  |
| `data[].group` | text |  |
| `data[].title` | text |  |
| `data[].does` | text |  |
| `data[].missing` | list of text | Plugins it needs that aren’t installed. |

## WorkflowTry

| Field | Kind | What it is |
| --- | --- | --- |
| `starts` | yes or no | Whether “Only when” lets it start. |
| `why` | list of text |  |
| `end` | text |  |
| `sum` | text | All of it in one sentence. |
| `steps` | list of object |  |
| `steps[].step` | text |  |
| `steps[].title` | text |  |
| `steps[].how` | `done`, `would`, `failed` |  |
| `steps[].says` | text |  |
| `steps[].would` | object, or null | What it would do outside this answer, whole: an email with its words, a notice, a change. |
| `steps[].would.kind` | `email`, `notice`, `question`, `chat`, `call`, `change`, `start`, `wait` |  |
| `steps[].would.to` | list of text |  |
| `steps[].would.title` | text |  |
| `steps[].would.text` | text |  |
| `steps[].would.paper` | text, or null |  |

## WorkflowVersion

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `number` | whole number |  |
| `note` | text |  |
| `published_by` | whole number, or null |  |
| `at` | time |  |
| `live` | yes or no |  |

## WorkflowVersionChoice

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `version` | whole number | yes | The `number` of the version. |

## WorkflowVersions

| Field | Kind | What it is |
| --- | --- | --- |
| `data` | list of [WorkflowVersion](#workflowversion) |  |

## WorkflowWhole

| Field | Kind | What it is |
| --- | --- | --- |
| `id` | whole number |  |
| `name` | text |  |
| `about` | text |  |
| `status` | `draft`, `active`, `paused`, `archived` |  |
| `starts` | text | What starts the draft, or empty. |
| `steps` | whole number | How many steps the draft has. |
| `version` | whole number, or null | The version that is published. |
| `changed` | yes or no | The draft differs from what is published. |
| `paused_why` | text | Why it turned itself off. |
| `acts_as` | whole number, or null | The member of staff who published it. |
| `next_at` | time, or null | When its schedule starts it next. |
| `created_at` | time |  |
| `updated_at` | time |  |
| `rev` | whole number | Goes up with each change. Send it with yours, so nobody’s change is lost. |
| `tell` | `both`, `bell`, `email`, `none` |  |
| `draft` | object | `trigger`: its `kind`, its boxes in `set`, and `only` for “Only when”. `steps`: each with an `id` like s1, its `kind`, its boxes in `set`, and `arms` (each a `key`, a `label`, `when` and its own `steps`) when it branches. A value goes into a box as {{trigger.id}} or {{s1.name}}. |
| `draft.trigger` | object |  |
| `draft.steps` | list of object |  |
| `draft.next` | whole number | The number the next new step gets. |
| `published` | object, or null | `trigger`: its `kind`, its boxes in `set`, and `only` for “Only when”. `steps`: each with an `id` like s1, its `kind`, its boxes in `set`, and `arms` (each a `key`, a `label`, `when` and its own `steps`) when it branches. A value goes into a box as {{trigger.id}} or {{s1.name}}. |
| `published.trigger` | object |  |
| `published.steps` | list of object |  |
| `published.next` | whole number | The number the next new step gets. |
| `not_ready` | list of object | What still stands between the draft and publishing it. |
| `not_ready[].step` | text | Its id, or `trigger`. |
| `not_ready[].title` | text |  |
| `not_ready[].why` | list of text |  |

## OpenApi

An OpenAPI 3.0 document: [`GET /openapi.json`](/docs/developers/rest/starting-and-signing-in#get-openapijson).
