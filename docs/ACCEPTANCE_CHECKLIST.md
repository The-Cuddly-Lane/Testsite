# v86 acceptance checklist — Testsite

One line per v86 request (Part 6 of *The Cuddly Lane CRM app requirement.md*). For each one: what "done" means, where it lives in the Testsite app, and how to check it in a couple of minutes. Tick the box when you have tried it yourself.

**Status key**
- **Built (v86)**: built by Katie in v86, merged into Testsite on 29 Nov 2026. Checked in v86's own preview, not re-tested here.
- **Built + tested**: built or finished in Testsite and covered by an automatic test (fake data).
- **Partly**: works, with a known gap (written next to it).

Use the **test sheet** (green "Test sheet" bar under the header) while checking, so nothing lands in real customer data.

| | Item | Status |
|---|---|---|
| A | Order hub (#40) | Built (v86) |
| B | Required contact details (#66) | Built (v86) + new columns added to the sheet automatically |
| C | Trial night for new dogs (#67) | Built (v86) |
| D | Compatibility on the profile, Tong Tong (#68, #70, #69) | Built (v86) |
| E | Compatibility result bug (#71) | Built (v86) |
| F | Meet & greet and quote in either order (#72) | Built (v86) |
| G | Documents & consent before prepayment (#73, #84) | Built (v86); feed-together gate built + tested |
| H | Final payment 48h before drop-off (#74) | Built (v86) |
| I | Watch list (#75) | Built (v86) |
| J | Overlap rejections in Compatibility (#81) | Built (v86) |
| K | Several dogs, staggered times (#76) | Built (v86) |
| L | Review request after the stay (#77) | Built (v86) |
| M | Photo consent (#78) | Built (v86) |
| N | Packing list + document request (#86) | Built (v86) |
| O | Group outing / activity for everyone (#82) | Built + tested (consent and max 6) |
| P | Loyalty in the quote (#80) | Built + tested; price-lock is a reminder only |
| Q | Multi-dog quote (#87) | Built + tested |
| — | Customer request: no PM care when collected before noon | Built + tested |
| — | Customer request: flag a failed trial on new requests | Built + tested |

---

## A. Order hub (#40)
**Done means:** a booking holds its whole journey as ticks, each step with a message has a Copy button filled with that booking's details, ticks stay ticked, some tick themselves, and a "Next: …" line shows the first step left. No kanban, stages or assignees.
**Check:**
- [ ] Bookings → open a booking → Checklist shows the steps in order (WhatsApp group … Review logged).
- [ ] Tap Copy on "Quote sent": the message has the right owner, dog, dates and amount.
- [ ] Tick a step, close and reopen the booking: still ticked.
- [ ] Record a prepayment amount: the Prepayment step ticks itself.
- [ ] "Next: …" names the first unticked step.

## B. Required contact details (#66)
**Done means:** owner email, emergency address and emergency email can be entered, are shown on the profile, and a To-do lists exactly what is missing when the dog has an upcoming or current paid booking. Warning only, never a block.
**Check:**
- [ ] Edit a dog → the three new fields are there → save → they show on the profile.
- [ ] A dog with a paid upcoming booking and an empty email gets a "Missing contact details" To-do naming the email.
- [ ] Fill it in → the To-do goes away. A dog with no upcoming booking gets no To-do.

## C. Trial night for new dogs (#67)
**Done means:** a first-time dog with a Boarding stay of 3+ nights gets an urgent "Trial night required before [date]" task and a one-tap button that creates a charged 1-night Boarding before the stay. Returning dogs and stays under 3 nights are exempt.
**Check:**
- [ ] New dog + 4-night boarding → To-do shows "Trial night required before …".
- [ ] Tap the create button → a 1-night Boarding booking appears, dated before the stay.
- [ ] The task clears. A returning dog, or a 2-night stay, never shows it.

## D. Compatibility on the profile (#68, #70, #69)
**Done means:** the profile lists every compatibility result for that dog, worst first and colour-coded, with the Tong Tong result at the top. The word "Trial-Log" is gone from the screens ("Compatibility").
**Check:**
- [ ] Open a dog that has met others → Compatibility panel, Tong Tong first, worst result first.
- [ ] No screen says "Trial-Log".

## E. Compatibility result bug (#71)
**Done means:** the result (Good / Not good / Fight …) saves in the result column and the note saves in Observations only.
**Check:**
- [ ] Log a result with a note → in the sheet's Trial-Log tab the result and the note are in different columns → the profile shows the right result.

## F. Meet & greet and quote in either order (#72)
**Done means:** neither step blocks the other; each has its own date on the booking.
**Check:**
- [ ] Tick "Quote sent" before "Meet & greet" on a booking — allowed, and the other way round too.

## G. Documents & consent before prepayment (#73, #84)
**Done means:** the booking shows documents/consent as outstanding until done and warns (not blocks) before prepayment. Feeding everyone at once only includes dogs whose owner agreed to feed-together. Group walks respect group-walk consent and max 6 (see O).
**Check:**
- [ ] Booking without docs/consent → steps show as outstanding; recording prepayment shows a warning, not a block.
- [ ] Feeding board → mark a meal for everyone → a dog without feed-together consent is left out and stays to do on its own.

## H. Final payment 48h before drop-off (#74)
**Done means:** a To-do with the due date (2 days before drop-off), red OVERDUE after it, and no task once the balance is paid.
**Check:**
- [ ] Booking with a balance and drop-off in 5 days → To-do shows a due date 2 days before.
- [ ] Drop-off tomorrow and still unpaid → OVERDUE in red.
- [ ] Mark fully paid → the task goes.

## I. Watch list (#75)
**Done means:** a "watch list" flag with a required reason, shown as ⚑ on the profile, board cards, calendar and at Check dates / New enquiry. Never in a customer message.
**Check:**
- [ ] Put a dog on the watch list without a reason → not allowed; with a reason → saved.
- [ ] ⚑ shows on the profile, the Today card, the calendar and when you pick the dog in Check dates.
- [ ] Copy any quote or template for that dog → no watch-list text in it.

## J. Overlap rejections in Compatibility (#81)
**Done means:** logging a Not good / Fight result asks for a reason, saves it in Observations, and it shows in the dog's history and in the reference panel for similar dogs later.
**Check:**
- [ ] Log "Not good" → reason asked → saved → visible on the profile and in Check dates' reference panel for a similar breed.

## K. Several dogs, staggered times (#76)
**Done means:** "Arrivals today" and "Pick-ups today" strips sorted by time at the top of Today; the Feeding board shows each dog's own food and meds and logs for everyone, with one dog that differs always visible.
**Check:**
- [ ] Two arrivals at different times today → both in the strip, earliest first.
- [ ] Feeding board shows each dog's diet and meds next to its ticks.

## L. Review request (#77)
**Done means:** after a stay ends, a step to send the review link with a pre-filled message, marked done so it doesn't nag twice.
**Check:**
- [ ] Booking that ended yesterday → "Review request" step with Copy → tick it → it doesn't come back.

## M. Photo consent (#78)
**Done means:** 📷 / 🚫 shown wherever staff handle dogs (Today, Feeding board, profile), default is no consent, and a post-stay "Post photos (consented dogs only)" step.
**Check:**
- [ ] Dog with no consent row → 🚫. Dog with photo consent Yes → 📷.
- [ ] Ended stay → "Post photos" step exists.

## N. Packing list + document request (#86)
**Done means:** after the meet & greet there is a step to send the packing list (an image) and the document-request message.
**Check:**
- [ ] Booking with meet & greet done → packing-list step and a Copy button for the document request.

## O. Group outing / activity for everyone (#82)
**Done means:** one tap logs an outing or activity for the on-site dogs. Outings only include dogs with group-walk consent, max 6. Activities have no limit.
**Check:**
- [ ] Feeding board → Outing → dogs without group-walk consent are greyed out with the reason; a 7th dog can't be ticked; a destination is required.
- [ ] Activity → every on-site dog can be ticked.
**Tested:** `group outing` test, 6/6.

## P. Loyalty in the quote (#80)
**Done means:** set in Settings (all off by default), dog level, January to December, direct (non-Rover) bookings only. The profile shows progress. The quote offers what each dog has earned, shows the combined saving before you send, puts it in the message, and records a used free night/day in the new booking's DiscountNotes so it isn't given twice.
**Check:**
- [ ] Settings → Loyalty: turn on "Free night every 6" and "Past-customer 10%" → Save.
- [ ] Quote a dog that has 6+ direct nights this year → "Loyalty this year" box shows "1 free night for …" ticked, with the amount; the total drops by that amount.
- [ ] Untick it → the total goes back up.
- [ ] Copy Get Quote → the message has a "🎁 Loyalty: …" line and the new total.
- [ ] Create booking(s) from quote → that booking's DiscountNotes says "Loyalty free night …" → quote the same dog again → no free night offered (until 6 more nights).
**Known gap:** price-lock only shows a reminder. Last year's rates aren't stored anywhere, so the app can't work out the old price. Type it in "Manual rate" when it applies.
**Tested:** `quote` test, 15/15.

## Q. Multi-dog quote (#87)
**Done means:** pick one dog and add the owner's other dogs in one tap; all dogs share the dates by default, with a per-dog override; the price shows each dog's subtotal and one total; one message covers all dogs. Bookings stay one per dog.
**Check:**
- [ ] Quote → pick a dog whose owner has another dog → "Same owner — add their other dog" bar → tap → both selected.
- [ ] Add a Boarding line → both dogs on it; "Dogs on this line" chips let you take one dog off that line (then add another line with its own dates).
- [ ] Price card shows each dog with its own lines and subtotal, then the total.
- [ ] Copy Get Quote → the message has a "Per dog:" block.
- [ ] Create booking(s) → one booking per dog; their revenue adds up to the quote total.
**How "same owner" is matched:** same phone number (last 10 digits) or same owner name. If an owner uses two phone numbers and two spellings of their name, the bar won't find the other dog — pick it from the list as before.
**Tested:** `quote` test, 15/15.

## Customer request: no PM care when collected before noon
**Done means:** a dog going home before 12:00 shows PM walk, dinner and PM meds as grey "–" (not needed) on Today, the Feeding board and the single-dog view.
**Check:**
- [ ] Booking ending today at 11:00 → PM items are grey "–".
**Tested:** `customer requests` test.

## Customer request: flag a failed trial on new requests
**Done means:** a dog with a failed compatibility trial (Fight / Not suitable / Not good) shows a red "Failed trial" banner with the reason in the booking form, Check dates, the profile and the Bookings list.
**Check:**
- [ ] Pick Bruno (or any dog with a failed trial) in Check dates → red banner with the date, the other dog and the reason.
**Tested:** `customer requests` test. Bruno's real record wording not yet checked against the live sheet.

---

### Not built on purpose
- #83 push notifications, #85 dogs under 1 year, and auto-expiring old tasks — the owners said no (see the requirement doc, "Dropped").

### Since v86 (Testsite only)
Brand colours and glass look, cleaner desktop layout, smaller text, quick notes (Notes tab), To-do grouped by urgency, new P&L dashboard, the September P&L fix, and boarding pick-up time defaulting to the drop-off time in quotes. See `FEATURES.md`.
