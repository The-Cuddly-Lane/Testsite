# The Cuddly Lane CRM — To-Do / To-Change List (combined)

> **This is the single running list of requested CODE changes** — the short status summary first, then the full detailed log (spec + verification notes) for every item. Each item is built BEFORE implementing and verified in the fake-data preview before confirming (see memory `preview-with-fake-data`).
> *(Merged 2026-10-07: the former `TODO_LIST.md` short-summary and this detailed log are now one file.)*
> Status keys: 🔲 not started · 🛠 in progress · ✅ done & verified

---

## 📌 STATUS SUMMARY

**Current state:** v85 is **DEPLOYED** (2026-09-13). **v86 is the working folder** (`tcl-v86b1`) — now carrying the backlog build-out (NOT yet deployed). **Edit v86, never touch deployed v85.** The authoritative project state + clone routine live in `CRM_APP_CONTEXT.md`.

**🔨 BUILD PROGRESS (v86, as of 2026-10-14):** ✅ #71 (compat-reminder column fix) · ✅ #40 order-hub **Stage 1+2** (booking Checklist = full journey with inline ✉️ Copy buttons; early steps + 5 new WF cols; auto-flags) · ✅ #74 (final-payment To-Do due −2d + OVERDUE flag) · ✅ #79 (pick-up reminder 2d before) · ✅ **#68 + #70** (🐾 Compatibility panel on profile) · ✅ **#69** (Trial→Compatibility) · ✅ **#67** (trial-night rule + 🌙 Create linked booking + urgent To-Do) · ✅ **#75** (watch list ⚑) · ✅ **#80** (loyalty config + profile display; quote-apply is a follow-on) · ✅ **#76** (arrivals/pick-ups time strip on daily board; Care-board grid served by existing Feeding board) · ✅ **#66** (owner email + emergency address/email) · ✅ **#82** (bulk travel/activity on Feeding board) · ✅ **#78 + #84** (consentMap loaded; 📷/🚫 photo-consent marks; feed-together gate on bulk-feed) · ✅ **#40 Stage 3** (▶ Next-step banner atop the booking Checklist). Order-hub also covers #77 (review copy), #86 (docs-req step/copy; packing list = image), and most of #72 (quoteSent/meetGreet independent ticks) + #73 (docs/consent checklist steps).  · ✅ **#78 post-stay step** (`WF_PhotosPosted` col added to live Bookings 2026-10-18 + wired) · ✅ **#81** (user chose merge-into-Compatibility: logging a Not Good/Fight now prompts for a reason → saved in Observations → reference panel flags similar breeds on future requests). **Remaining:** #87 (multi-dog quote UX — DATA STAYS DOG-LEVEL, just a faster multi-select, pending user OK) · #80 quote-apply (deduct free night / apply discount / price-lock inside the Quote calc — mechanism agreed: read config + log redemption in `DiscountNotes`). Dropped: #83, #85. All verified in the fake-data preview; nothing deployed yet.

### 🔲 Open / not started
| # | Type | One-liner |
|---|---|---|
| #40 | flow | "Flow hub" — make each order a resumable per-order view (no page-hopping). |
| #66 | ✨ | Owner & emergency contact must provide **Address + Email** (+ To-Do reminder for missing). |
| #67 | ✨ | **Trial night** = a normal charged 1-night Boarding booking (its own prepay + final payment); required for new dogs boarding 3+ nights. |
| #68 | ✨ | Dog profile: **one place** showing all compatibility history. |
| #69 | ✨ | Rename **"Trial-Log" → "Compatibility"** (incl. the sheet tab). |
| #70 | ✨ | Compatibility: log whether each dog is friendly with **Tong Tong** (+ To-Do reminder). |
| #71 | 🐞 | BUG — Compatibility Reminder data writes to BOTH `Observations` and `Good` columns. |
| #72 | ✨ | **Meet & greet ↔ quote in either order**, both logged with a date (flow must not force a sequence). |
| #73 | ✨ | **Documents + signed consent** collected as an explicit step, usually **before prepayment**. |
| #74 | ✨ | **Final payment due 2 days (48h) before drop-off** — To-Do/checklist due-date + overdue flag. |
| #75 | ✨ | **Watch list** (gentle "blacklist") — mark a dog/owner for extra care; flag on any new request. |
| #76 | ✨ | **Concurrent dogs, individual needs** — daily view surfaces each dog's own food/med/walk/temperament + individual drop-off/pick-up times; batch actions only where genuinely shared. |
| #77 | ✨ | **Post-stay review request** — after pick-up, prompt + message to ask the customer for a review. |
| #78 | ✨ | **Social-media photo consent + posting** — capture per-customer/dog photo consent; post-stay "post photos" step only for consented dogs. |
| #79 | ✨ | **Pre-pick-up reminder** — remind the owner 1–2 days before pick-up (can combine with the final-payment reminder #74). |
| #80 | ✨ | **Loyalty / price model** — configurable module supporting ALL three (free-night accrual · price-lock · past-customer discount), each toggle-able in Rates/Settings, default off (user: "want all options"). Suggested headline ratio ≈ "buy 6 nights, 7th free" (~14%). |
| #81 | ✨ | **Owner-approval log** — when a new dog overlaps, record each existing owner's response (happy / not happy + reason) to the mixing request. |
| #82 | ✨ | **Bulk travel + activity logging** — log a group walk/outing/activity for several dogs at once (extends the Care board). |
| ~~#83~~ | ⏸️ | **Push notifications — DROPPED** (user, 2026-10-11: skip). See Deferred. |
| #84 | ✨ | **Full consent set** — columns already on the Consent tab; app must capture + **enforce** (feed-together gates Care-board bulk-feed). |
| ~~#85~~ | ⏸️ | **Under-1-year — DROPPED** (user: they check age at request & refer out manually, no app log). See Deferred. |
| #86 | ✨ | **Packing-list + document-request message after Meet & Greet** (Bookings `WF_PackingList` / `WF_DocsReq` exist; doc-request templates exist but **a packing-list template must be created**). |
| #87 | ✨ | **Multi-dog quoting made easy** — owner with 2+ dogs: quote all their dogs in one go (user finds this hard today). |

> *(During-stay logging — food / medication / walks / travel / accidents — already exists as Daily-Log / Health-Log / Transport-Log / Fight-Log; these are shown in the lifecycle user story, not a new build. See licence note below.)*

> **📜 Licence context (from `124654 The Cuddly Lane - licence 2025-26.pdf`):** Osbert (King Yim Osbert Cheung) t/a The Cuddly Lane, home boarding for dogs, **licensed for 4 dogs** (→ the app's N/4 occupancy), under the Animal Welfare (Licensing of Activities Involving Animals) (England) Regulations 2018, Schedule 2 (General) + Schedule 4 (Specific). Licence period 2025-10-10 → 2026-10-09.

> **📘 POLICY & PROCEDURE PACK v8 — alignment (accessed 2026-10-11 via Drive).** The pack validates/extends several items:
> - **Booking Form requires Owner AND Emergency-contact _Address + Email_** → confirms **#66** exactly.
> - **Trial Night required for a new dog boarding > 3 nights**; "only one dog trialled at a time unless same household"; mixing recorded in Trial-Log → confirms **#67** and the compatibility logging.
> - **Meet & Greet assesses sociability with the _resident dog_ (= Tong Tong)** → confirms **#70**; also new-environment/handling tolerance.
> - **Consent form** items (each a tickable consent): vet treatment + euthanasia · flea/worm at owner cost · **mix with other households** · **fed together with other households (same time/place)** · walked outside · **off-lead** · **group walk (max 6)** · kept together (multi-dog) · crate · **photos/videos for marketing incl. Facebook, Instagram, Rover** (name may be used, withdraw anytime) · T&C → **#73 / #78 / #84**.
> - **Feeding: all dogs fed SEPARATELY unless the owner consented to feed-together; aggressive-at-food dogs always separate** → the Care-board bulk-feed MUST respect feed-together consent (**#84**). Dogs are fed in separate rooms; no interaction 30 min after meals.
> - **Dogs under 1 year: NOT accepted** → **#85**.
> - **Compulsory vaccinations:** parvovirus, distemper, hepatitis (adenovirus), leptospirosis; up-to-date card required; titre NOT accepted → strengthens **#1** vacc reminder (could list required vaccines).
> - **Records: Daily-Log · Health-Log · Trial-Log · Fight-Log · Transport-Log · Training-Log — all kept 3 YEARS, available for inspection.** These tab names already match the app → **the app IS the compliance record system**; retention/record-keeping is a first-class reason the logs matter.
> - **Walking:** dog-walking clients kept separate from boarding dogs; group walk ≤ 6; on-lead unless consent. **Crate:** ≤ 3 hrs/24h, owner-provided + consent. **Luggage:** photograph client items, share to internal WhatsApp, cross-check at pickup (possible future app feature).
> - NB the pack references a separate "Pet boarding issue log _v4" sheet (ID `[issue-log sheet ID: ask Katie]`) distinct from the app's live sheet — the app's log tabs mirror it; confirm whether to consolidate.

> **Suggested order** (from the Flow Review): start with the biggest flow wins + data hygiene — **#40 / front-door surfacing / #71** — then #68+#70 (compatibility home), #67 (trial night). Items #72–#75 fold naturally into the #40 order-hub build (they are all "steps that live on the order"); #66, #75 and #74 can ship alongside.

### ⏸️ Deferred / won't-do
- **Finding B — old-booking tasks accumulate: WON'T DO** (user, 2026-08-11). Old-booking review + missing-log tasks stay in the To-Do with no age cap — keep them visible until manually dealt with.
- **#83 Push notifications — DROPPED** (user, 2026-10-11). "Skip this." (Would need a push backend anyway.)
- **#85 Dogs under 1 year — DROPPED** (user, 2026-10-11). They learn the dog's age when the customer requests a booking, don't keep a log, and refer those to another known dog boarder. No app feature.

### 📌 Google-Sheet changes — RE-CHECKED against the LIVE sheet (2026-10-11). User prefers NOT to change the sheet; good news — almost everything is already provisioned.

**✅ ALREADY EXIST on the live sheet — NO change needed, app code just needs to USE them:**
- **Bookings tab** already has: `WF_WhatsApp`, **`WF_PackingList`**, **`WF_DocsReq`**, **`WF_ConsentSent`**, **`WF_DocsReceived`**, **`WF_ConsentSigned`**, **`WF_DropoffReminder`**, **`WF_PickupReminder`**, **`WF_FinalPayReminder`**, **`WF_ReviewRequest`**, `WF_Review`, `WF_DailyLogs`, `WF_Compat`, `WF_StaffNotes`, `WF_DatabaseUpdated`, `DiscountNotes`, `RoverCommissionPct`, `RoverCommissionGBP`, `Channel`, `Rating`, `Feedback`, `BookingRef`, `Prepayment`, `FinalPayment`, `PrepaymentRef`, `FinalPaymentRef`. → covers **#73 · #74 · #77 · #79 · #86** (packing list + docs request) with **no new columns**.
- **Consent tab** already has the full set: `PhotoConsent`, `OffLeash`, `Mixing`, `WalkOutside`, `GroupWalk`, `FeedTogether`, `Crate`, `SameRoom`, `MedCost`, `VetConsent`, `TCSigned`, `TCVersion`, `TCSignedDate`. → covers **#78 · #84 · #73 consent** with **no new columns**.
- **Transport-Log / Activity-Log** structured for **#82** (bulk travel/activity) — no change.

**✅ ADDED to the live sheet 2026-10-11 (by Claude, via the service account, at the user's request — append-only, existing data untouched):**
- **Dogs** — #66: `Email` (BR), `EmergencyAddress` (BS), `EmergencyEmail` (BT); #75: `WatchList` (BU), `WatchNote` (BV). (grid expanded 69→75)
- **Bookings** — #40 Stage 2: `WF_QuoteSent` (BB), `WF_MeetGreet` (BC), `WF_OverlapApproval` (BD), `WF_Trial` (BE), `WF_Prepay` (BF). (grid expanded 53→59)
- *(App read ranges already cover these, so no read-range change needed.)*

**🔲 STILL need a small addition (only when that feature is built):**
- **#80:** a few **Rates** config rows (loyalty rule + rate version) — TBD when built.
- **#81:** owner-approval log — small new tab or a couple of fields (TBD).
- **#69:** **recommend UI-labels-only rename** (keep the `Trial-Log` tab name) so **no sheet change** — the user prefers not to touch the sheet. (Only rename the tab if they later want it.)
- **#72:** no `QuoteSentDate` exists → **infer "quote sent" from Status (`Quoted`)** instead of adding a column.
- **#67:** trial = its own Boarding booking row; link via existing refs / a note — avoid a new column if possible.

### ⚠️ Data issue — Tong Tong CID: **`TCL-TO1001` is CANONICAL** (confirmed by user 2026-10-11)
Dogs / Daily-Log / Trial-Log correctly use **`TCL-TO1001`**. The **Fight-Log** row referencing **`TCL-TO9205`** is a typo. Fix: either the user corrects that one Fight-Log cell to `TCL-TO1001`, OR #70/compat code also matches Tong Tong by name as a fallback (since user prefers not to edit the sheet). Use `TCL-TO1001` as the reserved Tong-Tong party for #70.

### Existing live-sheet dependencies (already added — don't forget on deploy)
- **Bookings:** `WF_StaffNotes`, `WF_DatabaseUpdated`, `WF_Selfie` (+ other `WF_*`). Read range `A1:BZ`.
- **Dogs:** batch `Barking … Sociability, InsuranceURL, EmergencyName/Phone/Relationship` (BF–BQ). Read range `A1:CZ`.
- **Consent:** `TCVersion`, `TCSignedDate`. **Rates:** `tcl_tc_version`.

### How to work this list
1. Confirm the working folder is the latest **un-deployed** clone (currently **v86**); if v86 is already deployed, clone v87 first (clone routine in `CRM_APP_CONTEXT.md`).
2. Build → **verify in the fake-data preview** → log the spec + verification against the item below → update the `CRM_APP_CONTEXT.md` header.
3. Delete any `__preview*` scratch files before deploy.

> Everything below is the **full detailed log**. Items #1–#65 are all ✅ done & verified; #40 and #66–#71 are the open batch.

---

## 1. ✅ DONE (v76b1) — To-Do high-priority "ask for vaccination" task
> Built in `CRM App v76`, verified in preview. `computePendingActions` returns `vaccReminders` (dog with expired OR missing `Vaccination` + an upcoming/in-service Booked/Prepaid/Fully-Paid booking); `renderPendingPanel` renders a red-bordered banner inside that dog's row ("💉 Vaccination EXPIRED (date)/record missing — ask the owner before {Service} {date}"), sorts vacc-alert dogs first, counts them in the outstanding total + badge (New/Live bucket). Verified: Molly(expired)+Daisy(missing)+Hank(expired) show banners; Maybelle/Bertie (valid) don't.

**Requested (user, 2026-08-11):** On the To-Do list page, add a task into the checklist and remind us in **high priority** to ask owners for an updated vaccination record when a dog has an **upcoming booking** that is **Booked / Prepaid / Fully Paid ("Paid")** AND the **vaccination has expired**.

**What already exists (reuse):**
- `vaccExpired` logic already computed in `app.js` (~576 board card, ~702 profile): `dog.vacc` = last-vaccination date; expired when `vaccDate < today − 1 year`. Already shown as a red "Vacc expired" card chip + a profile banner. NOT yet surfaced in the To-Do.

**Spec:**
- **Trigger condition:** a dog has ≥1 booking with `startDate >= today` (upcoming; **confirm whether in-service/ongoing bookings also count**) AND `status ∈ {Booked, Prepaid, Fully Paid}` AND `vaccExpired(dog)` is true.
- **Surface in To-Do (`computePendingActions` / `renderPendingPanel`) as a HIGH-PRIORITY item** — pinned above normal WF tasks, red styling. Suggested text: `⚠️ Ask [Owner1] for updated vaccination — expired [vacc date], [Service] booking on [startDate]`.
- Tapping it opens the dog profile (or booking) so staff can action it.
- Counts toward the "outstanding" total; **confirm** whether it lands in the New / Live / Completed buckets or sits in its own "⚠️ Priority" group at the top.

**Confirmed by user (2026-08-12):**
1. **Missing vaccination date** (`dog.vacc` blank) → **YES, also prompt** (treat blank same as expired).
2. **In-service (ongoing) bookings COUNT** — trigger on upcoming AND currently-ongoing bookings (status Booked/Prepaid/Fully Paid).
3. **Placement: tag it inside each dog's existing row** in the To-Do (not a separate top group), but styled high-priority/red.

---

## 2. ✅ DONE (v76b1) — Customer LTV: filter by year + "All Time" option
> Built in `CRM App v76`, verified. Gave the LTV report its **own** year selector (`#ltvYear`, default All Time) next to the heading — deliberately NOT the global `#anYear`, because a global "All Time" would break the month-based occupancy reports (`ds.startsWith(yr)` + `yrN`). LTV now filters bookings to the selected year (in-year revenue via `bkMonthFractions`) or all-time; the "(All time · Top 10)" label updates to the chosen year. Verified: All Time shows Roxy(2025); 2026 drops Roxy; 2025 shows only Roxy £500. **Note for user:** other Analysis reports still follow the global year dropdown; only LTV has its own + All Time.

**Requested (user, 2026-08-12):** The Customer Lifetime Value report is currently hard-coded ALL-TIME. Change it to respect the year selector (**by year**), and **add an "All Time" option** to the `#anYear` dropdown.

**Findings (v74 code):**
- `#anYear` dropdown already drives the whole Analysis page (`renderAnalysis` reads `yr=document.getElementById('anYear')?.value||'2026'`).
- The **LTV block (`app.js` ~2187) ignores `yr`** — it loops ALL `bookings` (filtered only by status `active`), hence "ALL TIME · TOP 10".

**Spec:**
- Add `<option value="all">All Time</option>` to the `#anYear` `<select>` (`index.html`) — decide placement (top or bottom of the year list).
- In `renderAnalysis`, when `yr==='all'` skip the year filter everywhere (whole page = all-time); otherwise filter by year as today.
- LTV: when a specific year is selected, only count bookings whose service falls in that year (match the same in-year rule the other reports use — e.g. `Month`/date-in-year). Update the LTV header label from static "ALL TIME" to reflect the current selection (e.g. "2026 · TOP 10" / "ALL TIME · TOP 10").
- **Confirm:** does "All Time" apply to the WHOLE Analysis page (all reports), or should LTV specifically stay all-time-capable while others stay year-bound? *(Assumption: the dropdown is global, so "All Time" makes every report all-time; LTV additionally now honours a specific year.)*

---

## 3. ✅ DONE (v76b1) — To-Do blank/nameless entries: code guard
> Built in `CRM App v76`, verified. Added `_real(b)=(b.dog||'').trim()&&b.sd` guard to `computePendingActions` (both `wfTasks` and `pendingCompletion`), so blank/malformed booking rows never surface as nameless To-Do cards. Verified: a fully-blank mock booking row produces 0 tasks. (Live data already cleaned in 3b.)

**Reported (user, 2026-08-12, screenshot):** To-Do shows several cards with a blank dog (just 🐶, name empty, booking row reads "✅ · - ✏️") each carrying WhatsApp / docs / Update-database checkboxes. **NOT caused by the column/emergency work** — separate issue.

**Root cause (confirmed via live sheet):** the **Bookings sheet has 8 completely-blank rows** (no DogName / dates / Status). Because their Status is empty (≠ Quoted/Cancelled), `computePendingActions` surfaces pre-arrival WF tasks for them; `renderPendingPanel` renders a dog header from `bk.dog` (empty) → nameless 🐶 card. These 8 map to the "New 41" noise.

**Fix (recommend BOTH):**
- **Code guard (robust):** in `computePendingActions` / `renderPendingPanel`, **skip any booking with no DogName** (and/or no dates) so blank/malformed rows can never surface. Defends against future blank rows.
- **Data cleanup (optional, needs user OK):** clear/delete the 8 empty rows in the live Bookings sheet (they hold no data). Would immediately drop the phantom To-Do items.

---

## 3b. ✅ DONE (2026-08-12) — Cleared 8 phantom blank Bookings rows on live sheet
Deleted 3 fully-empty + 5 nameless WF-junk rows (no dog/dates/status; only stray `WF_*`/`Manual_value_check`). Bookings 166→158 rows. Backups: `_sheet_backups/Bookings_snapshot_*_predelete*.json`. **Code guard (item 3) still worth adding** so blank rows can never resurface in the To-Do.

---

## 4. ✅ Overlap workflow redesign — v75: 4a/4b/4c/4d/4e ALL DONE & verified

> **v75b1 (2026-08-12):** all five sub-items built in `CRM App v75` on the Check-Dates screen (`sc-checkdates`), verified in the fake-data preview (Roxy search 15–20 Aug), no console errors, mobile 375px no h-scroll. ⚠️ **delete `__preview*` + `__preview_boot.js` from v75 before deploy.**
> - ✅ **4a** month-grid overlap view — `_availPeriodGrid`/`_availMonthBlock`; searched days ringed purple, occupant names per day, occupancy N/4.
> - ✅ **4b** compat risk tiers — `_availRiskInfo`/`_riskTier` from Trial-Log 'Not Suitable' history: 🔴🔴 exact dog · 🔴 same breed · 🟡 same gender+neuter (parsed via `_gsGender`/`_gsNeuter` from the combined GenderStatus string) · 🟢 none; list sorted by severity; shows "🐾 Met before (date): result" + "N days overlap".
> - ✅ **4c/4d** overlap message builder — `buildOverlapMsg('new'|'existing')` + `fmtDogDescPhoto` (age·gender/neuter·breed + clickable Drive photo link); NEW-customer msg lists overlapped dogs, EXISTING-customer msg describes the searched new dog; merges an authored "Overlapped" template if present; editable textarea + copy.
> - ✅ **4e** quick-add booking — `quickAddBooking` creates a minimal Dog (name/customer/gender/spay-neuter, Status 'Enquiry', CID via `genId`, reuses existing dog on name+owner match) + a Booking (searched dates/service/status) via `appendRow`; re-runs the availability check. Verified: bookings 5→6, new dog `TCL-TE1820` GenderStatus "Spayed female".
>
> **Follow-ups to consider:** authored "Overlapped" templates could add a `{{overlapDogs}}` placeholder to control block position; breed-risk could later add a curated breed-combo list (currently risk is purely from logged history).

**User's real workflow (2026-08-12):** ① customer requests order → ② search calendar for overlaps → ③ check the dogs get along → ④ message the NEW customer listing which dogs overlap (+ each dog's age/breed/gender/spay-neuter/photo) → ⑤ message EACH existing overlapped customer to get approval (same dog info) → ⑥ once all happy, add booking + generate quote.

**Pain points in the current app (each = a sub-item to build):**

- **4a. Overlap results are hard to read → want a MONTHLY calendar view.** On the Check-Dates / availability search (`sc-checkdates`, `initAvail`/`renderOverlapCheck` in `app.js`), the current list ("8 bookings during this period" with green dots + date ranges) makes it hard to tell **how many days overlap with which dog**. Want a **month-grid view of the searched period** showing which dogs are present each day, so overlaps are visible at a glance. (Reuse the existing month calendar renderer, scoped/highlighted to the searched range + the candidate booking.)

- **4b. Compatibility cues.** In the overlap results, **flag dogs likely NOT to get along** — by **breed** (define a risk/heuristic list) or by the **specific dog** (staff-flagged). Also **surface prior meetings**: if two dogs have met before, show the logged **compatibility result** (reuse the Trial-Log / `logCompatResult` pair records — already stored per unordered CID pair). i.e. next to each overlapped dog show "met [date]: Friends / Ignore / Not good" or "breed caution".

- **4c. Generate the NEW-customer message by searching dog name(s).** Let staff **search/pick the overlapped dog(s)** and auto-generate a filled message from a template with each dog's **age, breed, gender, spayed/neutered, photo** pulled from the profile. Ties into the "Overlapped" message-template category (screenshot: "Overlap booking / – new booking / – existing booking"). **Also: let staff download each dog's image from its profile** (photos are Google-Drive links → provide an open/download-image action; note a copied text message can't embed an image, so images are shared as links/files alongside).

- **4d. Generate the EXISTING-customer message — same as 4c.** Same dog-info auto-fill + image download, for the "existing booking" template sent to each already-booked customer whose dog overlaps.

- **4e. Add a booking from the Search page with a SIMPLE dog profile.** Today a booking can't be added at the search step (some bookings have no meet & greet yet). Want an **"add booking" action on the search/availability page** that creates a booking with a **minimal/quick dog profile** (name + basics), to be completed later.

**CONFIRMED by user (2026-08-12):**
- **4c/4d photos → CLICKABLE LINK, not download.** The generated message embeds a clickable Drive **link** to view each dog's photo (`gdriveDirect(photoUrl)`); no image download/attach needed.
- **4b compatibility risk = data-driven tiers from past Trial-Log results** (a dog that previously "Not good"/didn't get along with dog X):
  - 🔴🔴 **Super-high risk** = the **exact same dog** that didn't get along last time.
  - 🔴 **High risk** = **same breed** as a dog that didn't get along.
  - 🟡 **Low risk (still flag)** = **same gender + same spay/neuter status** (spayed/neutered/intact) as a dog that didn't get along.
  - Example: Roxy didn't get along with Maybelle (spayed female Schnauzer) → any Schnauzer = high; any spayed female = low; Maybelle herself = super-high.
- **4e quick-add minimum fields = Dog name · Customer name · Dog gender · Spayed/neutered status.** (Complete full profile / meet&greet later; reuse CID scheme [[crm-id-scheme]] to avoid dup dog records.)

**Build order (v75+):** 4a (month view) + 4b (compat risk tiers) first → 4c/4d (message gen w/ photo link) → 4e (quick add). Big item, likely spans multiple version bumps.

---

## 5. ✅ DONE (v76b1) — Overlap message builder uses the user's authored templates
> Reworked `buildOverlapMsg` (Check-Dates page) to pull the user's own "Overlapped"-category templates from the Templates page (kept there, not removed) and auto-fill their real placeholders: `{{breed}}/{{dogs_breed}}/{{gender}}/{{neutered_spayed}}/{{age}}/{{He_or_she}}/{{month}}/{{dogs_name}}` (via `_dogFactVars`, `_gsGender`/`_gsNeuter`, `ageYears`). NEW-customer = one message describing overlapped dog(s) (first fills singular fields, rest listed) + `{{dog_owner}}` left for staff. EXISTING-customer = **one message per overlapped owner** (their dog/owner fill `{{dogs_name}}`/`{{dog_owner}}`, new dog's facts fill the rest), divider-separated. Photo view-links appended (templates lack them). Unknown/unresolved placeholders left intact for staff. Falls back to a built-in block if no template loaded. Verified in preview. Note: user templates reuse `{{He_or_she}}` mid-sentence ("with She staying") — cosmetic template wording, `{{he_or_she}}` lowercase var is available if they edit it.

## 6. ✅ DONE (v76b1) — Checklist label "Update database" → "Update database (dog profile)"
> `WF_STEPS` (checklist) + `bkWfPendingItems` (To-Do) label updated. Verified.

## 7. ✅ DONE — Overlap/Search page v2 (v77: 7a/7b/7c · v78: 7d/7e/7f/7g/7h)
> ✅ 7a (To-Do Live>New>Completed, vacc/emergency no longer top) · ✅ 7b (compat model: met-before colours Friends/Good🟢·Ignore⚪·Not Good🟡·Fight🔴 + "not met before" + reference panel of past Not-Good/Fight partners w/ breed·age·gender·neuter·weight; removed breed/gender auto-tiers; fixes Fight-shows-green) · ✅ 7c (colour dot left + weight + actual overlap time-window) · ✅ 7d (owner/dog input fields on the message builder) · ✅ 7e (removed standalone "Copy Availability Reply"; "To NEW customer" now generates the availability reply) · ✅ 7f (existing-customer = owner-picker dropdown, one message at a time) · ✅ 7g ("✏️ Edit templates" link → Templates page) · ✅ 7h (availability/new-customer overlap block lists dogs by breed·gender·spay-neuter/full·weight, NO names/dates; `avail` template `{{ownerName}}`/`{{dogs}}` filled from inputs). Verified in v77+v78 preview, no console errors. (Dead `copyAvailReply()` left in app.js, no longer called.)

**7a. To-Do ordering — stop pushing vaccination-alert dogs to the top.** The vacc "record missing/expired" banner is good, but dogs with it should NOT jump to the top. Keep the existing **Live > New > Completed** priority ordering; the vacc banner stays inside the dog's row. → Remove the `if(!!a.vacc!==!!c.vacc)return a.vacc?-1:1;` first-key in the `renderPendingPanel` dogList sort; instead sort dogs by bucket Live(in-service) → New(upcoming) → Completed(ended), then by date.

**7b. 🐞 Compatibility model REDESIGN (fixes the "Fight shows green" bug + simplifies).** Reported: Roxy × Maybelle is logged "Fight" but the search flags it green. **Root cause:** `logCompatResult` stores the result verbatim in Trial-Log `Suitable` (`suitMap` identity) → one of exactly **Friends / Good / Ignore / Not Good / Fight / Did not meet** (these are the ONLY values — no need to handle others). `_availRiskInfo` (~395) & met colour (`metCol` ~463) only flag when `suitable.includes('not')`, so **"Fight" is missed**.
> **New model (user, 2026-08-12) — replace the old breed/gender auto-tiers entirely.** For each overlapped dog vs the searched dog, show ONE of two states:
> - **Met before** (a Trial-Log record exists between the two dogs) → show "Met before (date): <result>" coloured by result: **Friends / Good = 🟢 green · Ignore = ⚪ white/grey · Not Good = 🟡 yellow · Fight = 🔴 red** ("Did not meet" → treat as *not met before*).
> - **Not met before** (no record) → label plainly "**not met before**" (neutral, NO breed/gender guessing).
> - **Reference panel** (separate, shown once): list the searched dog's **Not Good** and **Fight** partners from history, each with **breed · age · gender · spayed/neutered/full**, so staff can eyeball whether any not-met overlapped dog resembles a known-bad one. (Informational only — no auto colour from it.)
> **Remove** `_riskTier`'s same-breed/same-gender tiers (`info.breeds`/`info.gn`) and the old legend ("same breed / same sex+neuter"). New calendar/day + list colours use the met-before scheme above. Add one shared `_compatColour(result)` helper. Update the month-grid legend accordingly.

**7c. Overlap list layout — compact + more info.** In the "N bookings during this period" list: move the **colour dot to the LEFT** of the dog name/info (saves vertical space). Also show the dog's **weight** and the **actual overlapping time frame** (the real overlap window incl. times, e.g. "overlaps 14 Aug 09:00 → 15 Aug 18:00"), not just each booking's full date range.

**7d. Copy-message customised inputs.** On the search page's New/Existing message builder, let staff **fill placeholder values via input fields** (owner name, dog name, etc.) before copying — same UX as the Templates page copy panel (`openCopyTpl`/`tplFieldHtml`/`ctplv_*`). Currently the search page auto-fills facts but leaves `{{dog_owner}}`/`{{dogs_name}}` as raw placeholders; give inputs for those.

**7e. Merge "Copy Availability Reply" INTO the "To New customer" message.** Per user, the availability reply IS the new-customer message → replace the separate "Copy Availability Reply" button with the new-customer overlap message (one flow). See 7h for the new content.

**7f. Existing-customer — pick which owner to send to.** Instead of generating all overlapped-owner messages concatenated, add a **picker to choose one overlapped dog/owner** → generate that single message → copy → repeat for the next. (Copy them one by one.)

**7g. Template-sharing design — ANSWER (no change needed, keep as-is).** User worried that showing the same templates on the Templates page AND the search page causes issues. **It doesn't — there is only ONE copy of each template (the Google-Sheet `Templates` tab).** The Templates page is the *editor*; the search page just *reads* the same synced `msgTpls`. Edits on the Templates page sync to all devices via the sheet and immediately apply on the search page. This IS the right design (single source of truth, cross-device). **User confirmed (2026-08-12): keep it + add a small "✏️ Edit templates" link on the search page that jumps to the Templates page**, so it's clear they're the same source.

**7h. Availability-reply / new-customer template — customer inputs + attributes not names.** Change the availability-reply (= new-customer message, see 7e) so it:
- Allows customer-detail inputs: **dog owner's name** + **the (new) dog's name** (`{{ownerName}}`/`{{dogs}}` style, filled via 7d inputs).
- For the overlapped-dogs block, **do NOT show the overlapped dogs' names** — instead list each by **breed · gender · spayed/neutered/full · weight** (drop the name + booking-date line).
- Current template (`TP_AVAIL` + generated overlap block) for reference — replace the "Dogs already booked … • Skye (Boarding, dates)" name/date lines with attribute lines. Example target line: `• Schnauzer, female, spayed, 9 kg`.

> **Suggested build order (own clone, e.g. v77):** 7b (bug) + 7a (quick) first; then 7c/7h (layout + attribute reply) + 7e merge; then 7d/7f (input fields + owner picker). 7g = no build.

## 8. ✅ DONE (v77b1) — To-Do "emergency contact not recorded" reminder (mirror of vaccination)
> `emergReminders` in `computePendingActions` (no usable phone/name/legacy contact + upcoming/in-service paid booking) → red 📞 banner inside the dog's To-Do row, counts to outstanding/badge. Verified: Skye (no emergency) shows the banner.
### (spec) 8. To-Do: high-priority "emergency contact not recorded" reminder (mirror of the vaccination one)

**Requested (user, 2026-08-12):** Same warning as the vaccination "record missing" To-Do (item 1), but for a **missing emergency contact**.

**Spec (mirror item 1 / `vaccReminders`):**
- **Trigger:** a dog with an **upcoming or in-service** booking whose status ∈ {Booked, Prepaid, Fully Paid} AND **no emergency contact on record**.
- **"No emergency contact" definition** (post-v74 split — fields `EmergencyName`/`EmergencyPhone`/`EmergencyRelationship` + legacy `Emergency`): treat as missing when there's **no usable phone contact** — i.e. `emergPhone` blank AND `emergName` blank AND the legacy `emergency` value is blank or a non-contact placeholder (`TBC`/`NA`/`N/A`/`-`/`yes`/`no`). *(Recommend: key off "no phone reachable in an emergency".)*
- **Surface:** a red high-priority banner **inside the dog's To-Do row**, same style as the vacc banner: `📞 Emergency contact not recorded — ask the owner before {Service} {date}`. Tapping opens the dog profile.
- Count toward the outstanding total + badge, same bucket rules as the vacc reminder. Build alongside item 1's `vaccReminders` (add a parallel `emergReminders`, or generalise into one `profileGaps` list producing both banners).

## 9. ✅ DONE (v77b1) — To-Do "Update staff notes" task for completed bookings
> Added `WF_StaffNotes` step (After-service group) + `bkWfPendingItems` surfaces "Update staff notes" for ended bookings + `mapBk`/`bkFieldMap`/`doCreateSheet` wired. **Live sheet: `WF_StaffNotes` column added to Bookings (AY, backed up).** Verified: Oscar (completed booking) shows the task.
### (spec) 9. To-Do: "Update staff notes" task for completed bookings
**Requested (user, 2026-08-12):** For **completed** bookings (service ended, `ed < today`), surface a To-Do item **"Update staff notes"**. Currently ended bookings only surface review tasks (v69 declutter). Add this as a wrap-up task in `bkWfPendingItems` for ended bookings (and a matching `WF_*` step if it should be tickable/persist — likely a new `WF_StaffNotes` column on Bookings, appended right; confirm). Group under After-service.

## FIX-A. ✅ DONE (v76b1) — Dogs read range too narrow: appended columns not read (Emergency showed "old")
**Reported:** Charlie (TCL-CL1039) has `EmergencyName`/`EmergencyPhone` in the sheet but the app profile showed "Emergency (old)". **Root cause:** `refreshBoard` read `Dogs!A1:BG` (59 cols) but the appended v66/v68/v74 columns run to **BQ (69 cols)** — so `EmergencyName`(BO), `EmergencyPhone`(BP), `EmergencyRelationship`(BQ), `InsuranceURL`(BN), `Sociability`(BM) + several `Remark*` were **never read** → fell back to legacy `Emergency`. **Fix:** widened Dogs range `A1:BG`→**`A1:CZ`** and Bookings `A1:AZ`→`A1:BZ` (headroom for future appends). Verified with a **range-faithful preview harness** (`_preview_harness/genboot_v76_emerg_rangefaithful.py` — honours A1:XX column caps, unlike the old mock): old A1:BG omits EmergencyName, new A1:CZ reads it; Charlie now shows "Emergency name: [name redacted] / Emergency phone [phone redacted] (WhatsApp) / Insurance document", no "(old)". **Note:** the standard preview mock ignored ranges, which masked this class of bug — prefer the range-faithful harness going forward.

## 10. ✅ DONE (v79b1, rebuilt) — Linked date-range on Check-dates / Quote / Create-bookings
> `_linkStart(startId,endId)`: picking the start date sets the end's `min`, defaults end=start if empty/earlier, and auto-opens the end picker. Wired to `av_sd/av_ed` (initAvail), `bm_sd/bm_ed` (openBkModal), `ml_sd/ml_ed` (quote). Verified: start 20 Aug → end min+default = 20 Aug.
> **v80:** added `_linkStart(sId,eId)` — on picking a start date it sets the end input's `min`, prefills end=start if empty/earlier, and auto-opens the end picker (`showPicker()`), so a range is one flow. Wired to `av_sd→av_ed` (Check-dates), `q_dd→q_pd` + `ml_sd→ml_ed` (Quote), `bm_sd→bm_ed` (booking). Dependency-free (kept native date inputs, not a custom range calendar). Verified: setting av_sd sets av_ed min+value.
### (spec) 10. Date-RANGE picker
**Requested (user, 2026-08-12):** Replace the separate "From date" + "To date" inputs with a **single date-range selector** on the Check-dates (`av_sd`/`av_ed`), Quote, and Create-booking flows, to speed entry. (Consider a lightweight range UI — two linked native date inputs with auto-advance, or a small range picker — keeping it dependency-free / self-contained.)

## 11. ✅ DONE (v79b1, rebuilt) — Check-dates dog search typeahead
> `av_dog` is now a hidden input holding the CID; `av_dog_search` (visible) drives `filterAvDog()` → live `#av_dog_results` list; `pickAvDog(cid)` sets the hidden CID + fills the name. Verified: typing "b" lists both same-name "Bella" dogs distinguished by CID+breed; picking sets the correct CID.
> **v80:** `av_dog` changed from a `<select>` to a hidden `<input>` + a live results dropdown (`#av_dog_results`). `filterAvDog()` now renders matching dogs as you type (name/CID, "no dog" option); `pickAvDog(cid)` sets the hidden CID + fills the search box with the name; click-away closes it. Verified: typing "bel" lists both "Bella"s with distinct CIDs; picking sets `av_dog=TCL-BE0001`.
### (spec) 11. Check-dates dog search — live typeahead dropdown
**Requested:** On Check-dates, when typing a dog name in the search box, **filter/expand the dropdown to matching options as you type** (typeahead), rather than needing an exact selection. Speeds up picking. (Wire the `av_dog_search` input to filter the `av_dog` options live.)

## 12. ✅ DONE (v79b1) — Compatibility now resolves "CID Name" tokens (Fight-flag bug fixed) + age shown
> **v79:** `_availRiskInfo(searchCid)` rewritten to be **CID-keyed** — each Trial-Log party (record owner + every `MixedWith` token) is resolved to a canonical dog via `_resolveParty` (handles "TCL-XX Name" / "Name - TCL-XX" / bare name/CID). `_availFlag(cid,info)` matches overlapped dogs by CID (`_bkCid`). **Verified:** searching **Maybelle** now flags **Roxy** as 🔴 "Met before: Fight" (was "Not met before") + reference panel shows "Roxy — Labrador Retriever · 6y · spayed female · 28kg (Fight)". **Age added** to the overlap list line + attribute block.
### (spec) 12. Compatibility not flagged when partner stored as "CID Name" token
**Reported (user, 2026-08-12, screenshot):** Searching a booking for **Maybelle** did NOT flag Roxy even though Roxy × Maybelle is logged "Not Good"; it showed "Roxy — Not met before"; the reference panel showed Maybelle × Skye but not Roxy and printed a raw token "tcl-sk1010 skye"; and neither the list nor the To-NEW message showed **age**.
**Root cause (confirmed via live Trial-Log):** `MixedWith` is stored as a partner **token that includes the CID** — two formats coexist: `"TCL-MA1055 Maybelle"` (CID first) and `"Maybelle - TCL-MA1055"` (name - CID). But `_availRiskInfo` matches parties by **bare lowercase name** and keys `met`/`conflicts` by that raw token. So: (a) when the searched dog appears *inside* a partner token (e.g. Roxy's row `MixedWith='TCL-MA1055 Maybelle'`), `parties.includes('maybelle')` is false → the record is skipped → not flagged / "not met before"; (b) partner names render as the raw token ("tcl-sk1010 skye"); (c) `_availFlag(overlappedDogName)` looks up `met` by bare name but keys are tokens → miss.
**Fix:** parse every party token → extract CID (`/TCL-[A-Z]{2}\d+/i`) and/or bare name, resolve to a canonical dog via `allDogs` (by CID first, else name); key `met`/`conflicts` by **canonical CID**; match the searched dog and each overlapped dog by **CID or name**. Then Roxy flags correctly (🟡 Not Good, "met before"), reference shows real names + attributes, and pair matching is direction-agnostic. **Also add AGE** back to the overlap list line and the To-NEW-customer attribute block (breed · **age** · gender · spayed/neutered/full · weight). *(Note: the pair-record model itself is fine — this is purely the token-parsing/lookup.)*

## 13. ✅ DONE (v79b1) — Check-dates: works without a profile + inline minimal-profile create
> Message gen already works profile-free (free-typed owner/dog inputs, 7d). Added: when the Check-dates typeahead query has no match, a **"➕ Create new dog '{name}' (minimal profile)"** option → `quickAddDogFromSearch()` creates a name-only Dog (genId + appendRow, Status 'Enquiry') and selects it — no booking required. Verified: typing "Pippin" → create → new dog TCL-PI5307 added + selected. **Quote-merge design Q = deferred** (not clearly beneficial; revisit if the quote/booking dog handling is reworked).
### (spec) 13. Check-dates: generate the message/quote even without a dog profile
**Requested:** In Check-dates, let staff **generate the overlap message / proceed even when the searched dog has no profile**. If no profile exists, allow creating a **minimal profile inline** (name + basics) right there. Today only "Quick-add booking (minimal profile)" (4e) exists. **Design Q from user:** would combining the quick-add-minimal-profile with the **Quote page's** dog handling simplify the code? — evaluate consolidating the minimal-dog-create + booking + quote paths into one shared flow (reuse `genId`, avoid duplicate dog records — see [[crm-id-scheme]]).

## 14. ✅ DONE (v79b1) — Daily logs: med tiles auto-default to "—" (N/A) when no medication
> `buildTodayLog` default loop: `medAm`/`medPm` default to `'na'` when BOTH `curDog.med` and `curDog.medSchedule` are in the no-med set (blank/no/none/n-a/-); others stay `'todo'`. **Current-date only** — `openAddPastLog` (backfill) left unchanged (edge-case: past med status may differ). Verified: Nomed dog → med tiles 'na'; Withmed dog → 'todo'.
### (spec) 14. Daily logs: auto-default med tiles to "—"
**Requested (user, 2026-08-12):** For the current-date (and outstanding) daily log, **default the med tiles (`medAm`/`medPm`) to the "—" (na) state** when the dog's profile Medication (volume) & Medication schedule are "N/A"/"No"/blank — saving staff from marking them each time.

**Current mechanics:** `buildTodayLog` (~794) defaults ALL unset tiles to `'todo'` when a booking is active (written to localStorage only, not the sheet). Tile states: yes✓/refused✗/todo○/na—/unset. Past logs are read from the sheet (`svFromSheet`) and are immutable to profile changes.

**Build spec:** in the default loop, special-case `medAm`/`medPm`: if BOTH `curDog.med` and `curDog.medSchedule` are in the no-med set (`''|no|none|n/a|na|-`, reuse the existing `skipAlert` test) → default those tiles to `'na'`; otherwise `'todo'` like today. Keep it a **visible, overridable pre-selection** (do NOT auto-mark the whole log complete / do NOT auto-write the sheet).

**Edge-case analysis (med status changes over time) — mostly safe, 2 caveats:**
- Past SAVED logs come from the sheet → **unaffected** by later profile changes (historical accuracy kept). The default only pre-fills *unset* tiles from the *current* profile.
- "no-med → need-med": future logs correctly stop auto-na'ing. Narrow risk: a same-day profile flip after today's log was already saved 'na' could leave a med marked '—' → consider re-defaulting today's unsaved med tiles when the profile med fields change.
- **Caveat 1 (safety):** if a dog that DOES need meds is wrongly marked "No", auto-'na' could mask a missed dose → keep it visible/overridable, never a silent auto-complete.
- **Caveat 2 (outstanding/past days):** defaulting a PAST day's med to 'na' from the CURRENT profile can be wrong if med status changed since → **recommend applying auto-'na' only for the current date**, not for backfilled outstanding past days (or flag for staff review there).

## 15. ✅ DONE (v79b1) — SYSTEMIC: use DogID (CID) as the identifier (booking form + search)
> **v79:** dog `<option>` values changed name→CID for `bm_dog` (booking form) and `av_dog` (Check-dates); readers resolve via `_dogByCid`. `saveBk` now takes the selected CID as CustomerID + resolves the display name from it (dupe-name safe); `openBkModal` sets the option by `ed.customerId`; `updateDogIdHint`, the live-quote dog resolve, and `renderOverlapCheck`/`logCompatResult` all CID-based. **Verified with two "Bella" dogs:** dropdown options carry distinct CIDs, saving a booking for the 2nd Bella stored `CustomerID=TCL-BE0002` (correct). Shared helpers added: `_dogByCid`, `_parseParty`, `_resolveParty`, `_bkCid`, `_otherPartyLine`. (Analysis/aggregate keys `customerId||b.dog` left as-is — fine once bookings carry CIDs; legacy back-fill still optional. Dead `copyAvailReply()` still present, unused.)
### (spec) 15. SYSTEMIC: use DogID (CID) as the identifier everywhere, never Dog Name (audit 2026-08-12)
**Requested (user):** many dogs share names → name-as-identifier causes wrong-dog bugs. Full app.js audit findings, by severity. Root pattern: **dog `<select>`/inputs carry the NAME as their value**, then code does `allDogs.find(d=>d.name===…)` to derive the CID → ambiguous for duplicate names.

**🔴 HIGH (money/data/safety):**
- **Add/Edit Booking form** — `bm_dog` options use `value=d.name` (`refreshDogDropdowns` ~750, `filterBmDog` ~751, ~1649); `saveBk` (~1889) does `allDogs.find(d=>d.name===dog)` → **derives the wrong CustomerID for a duplicate-name dog**; `updateDogIdHint` (~1863) same. **Fix:** option `value=d.cid`, read the CID directly, resolve CustomerID from it. (Editing already preserves CID when the dog is unchanged — keep that.)
- **Check-dates search** — `av_dog` options use `value=d.name` (`initAvail` ~380, `filterAvDog` ~390/400); `runAvailCheck`/message builders resolve `allDogs.find(d=>d.name===dogName)` (~458/534/598). **Fix:** option `value=d.cid`; drive the searched dog + compatibility by CID. (Overlaps with item 12.)
- **Compatibility** — item 12 (Trial-Log `MixedWith` "CID Name" tokens + `bkMatchesDog` name fallback + `logCompatResult` ~1828 `find(d=>d.name===dogName)`). Resolve/store by CID.

**🟠 MEDIUM:**
- **`bkMatchesDog`** (~668) falls back to `b.dog`-name when a booking has no `customerId`. Once bookings always carry a CID (fix above), this rarely triggers; consider back-filling legacy bookings' `CustomerID` and/or matching name+dates. 
- **`logCompatResult`** and other incident writes (Health/Fight/Transport/Trial "mixed with", Activity-Log) resolve/store the dog via name-bearing option strings ("name - cid"). Parse the CID out; store CID.

**🟡 LOW (aggregates tolerate it, but fix for consistency):**
- Analysis keys use `b.customerId||b.dog` (LTV ~2353, repeat/new ~2309, breed ~2292, occupancy, `_computeNewRis` ~2069). Fine when the CID exists; the name fallback only mis-groups legacy CID-less rows — resolved once all bookings carry CIDs.
- To-Do `dogEntry(bk.customerId||bk.dog,…)` (~337) — same; CID present → fine.

**✅ Already CID-based (no change):** Quote flow (`_selDogs`=CIDs, `_nm(cid)`), daily-log read (`svFromSheet` by CID), profile/history open (`openDogByCid`).

**Approach:** (1) change every dog `<option>` value from name → cid (booking form, av_dog, incident "mixed with" pickers); (2) read `.value` as a CID and resolve via `allDogs.find(d=>d.cid===…)`; (3) keep name for DISPLAY only; (4) item 12's token parser for existing mixed-with data; (5) optional data pass to back-fill missing `CustomerID` on legacy Bookings/log rows (by name+dates, manual review for dupes). Ship behind a version; verify with two same-name dogs in the fake-data preview.

## 16. ✅ DONE (v79b1, Trial) — History shows the OTHER dog + its info
> **v79:** Trial history summary now uses `_otherPartyLine(CustomerID,DogName,MixedWith)` → picks the party that isn't `curDog` (owner or a parsed MixedWith token), resolves via CID/name, renders **name · breed · age · gender · spayed/neutered/full** + result. **Verified:** on Scarlett's history, a record owned by Winter (MixedWith "Scarlett - TCL-SC0030") now reads "Mixed with: **Winter** (Whippet · 6y · neutered male · 18kg) — Not Suitable" instead of Scarlett herself. **Fight `OtherDogs` display not yet changed** (Trial was the reported case) — can reuse `_otherPartyLine` later if wanted.
### (spec) 16. History Trial/Fight entries show the WRONG party
**Reported (user, 2026-08-12, screenshot):** On Scarlett's History, Trial rows read "Mixed: **Scarlett** - TCL-ST1030 - No interaction" — i.e. Scarlett herself, so you can't tell **which dog she mixed with**. Also wants the other dog's **name · breed · age · gender · spayed/neutered/full**.
**Root cause:** history includes any row that *contains* the dog's CID or name (`~891`), so a trial record belonging to the OTHER dog (`DogName=OtherDog`, `MixedWith="Scarlett - TCL-ST1030"`) shows up on Scarlett's history; the Trial summary (`~924`) just prints `MixedWith`, which here is Scarlett → prints herself, hiding the real partner (`DogName`). Same class as #12/#15 (name/token, not CID).
**Fix:** in the Trial (and Fight `OtherDogs`) history summary, compute the **OTHER party relative to `curDog`**: parties = `DogName`(+`CustomerID`) plus each parsed `MixedWith` token; drop whichever is `curDog` (match by CID or name); resolve the remaining party via `allDogs` (CID first, else name) and render **name · breed · age · gender · spayed/neutered/full** + the result. Handles both directions (curDog is `DogName` or is inside `MixedWith`). **Build with #12/#15** (shared CID-token parser/resolver).

## 17. ✅ DONE (v79b1, rebuilt) — To-Do New/Live/Completed pills are clickable filters
> `_todoFilter`/`setTodoFilter(b)`: tapping a pill filters the rendered list to that bucket (tap again / "show all" clears); active pill is filled; counts stay full. Bookings + missing-log + vacc/emerg reminders all filtered by bucket. Verified: 8 bookings → Live 3 / New 3 / Completed 2, counter unchanged.
> **v80:** `_todoFilter` state + `setTodoFilter(bucket)` (toggle); pills in `#todoCounter` are now clickable + highlight when active, with a "clear filter" link. `renderPendingPanel` only renders items whose booking bucket matches (counts stay full). Verified: New→only the New dog, Completed→only the ended dog, toggle-off restores all.
### (spec) 17. To-Do: make the New / Live / Completed counter pills clickable to filter
**Requested (user, 2026-08-12):** The "🆕 New / 🔴 Live / ✅ Completed" pills in the To-Do header (`#todoCounter`) should be **tappable to filter the list by that booking-status bucket** (tap again = clear/show all).
**Spec:** add a `_todoFilter` state (`''|New|Live|Completed`); make each pill an `onclick` that toggles it + highlights the active pill; in `renderPendingPanel`, when a filter is set, only include bookings whose bucket matches (New=`sd>today`, Live=in-service, Completed=`ed<today`) — and drop dog cards left with nothing. Keep the totals showing full counts; the filter only affects the rendered list. (Reminders: vacc/emergency banners follow their dog's bucket, computed as today.)

## 18. ✅ DONE (v79b1) — Consent: log T&C signed DATE + VERSION (latest-only)
> **Live Consent sheet: `TCVersion` (O) + `TCSignedDate` (P) added** (grid had room, backed up). Current version stored in Rates sheet row `tcl_tc_version` (`getTCVersion`/`setTCVersion`, synced cross-device via `syncSettingsFromSheet`). Consent tab: a "Current T&C version" input + "Set as current"; `saveConsent` stamps `TCVersion`=current + `TCSignedDate`=today when Signed T&Cs=Yes (latest-only: keeps prior date if same version already signed, else today); the T&C row shows "Last signed: {date} · T&C version {v}". `buildConsent` reads `A2:P`, matches by **CID** (dupe-safe), loads `_tcVersion`/`_tcSignedDate`. Verified: set version "2026-08" → sign → stamped 2026-08 / today, UI shows it.
### (spec) 18. Consent: log T&C signed DATE + which T&C VERSION
**Requested (user, 2026-08-12):** record when a customer signed the T&Cs and which **version** of the T&Cs they saw.
**Current state:** `saveConsent` (~1068) is **append-only** — every save writes a Consent row with `Date=today` + `TCSigned` (Yes/No). So a dated history already exists, but there is **no T&C version** captured and the date isn't surfaced.
**Recommended design:**
- **Consent sheet — append 2 cols (rightmost):** `TCVersion` (the T&C version at signing) + `TCSignedDate` (stamped only when TCSigned flips to Yes, so it isn't churned by edits to other consent toggles). Append-only Consent already preserves history → old signings retained.
- **Central "current T&C version" setting** in the Rates sheet (like `tcl_rates`/`tcl_hol_ranges` JSON, synced cross-device): `tcl_tc_version` = {version, effectiveDate, docUrl}. Bump it whenever the T&Cs text changes.
- **App (Consent tab):** on save with "Signed T&Cs"=Yes, auto-stamp `TCSignedDate=today` (editable, for back-dated sign-offs) + `TCVersion`=current version; show read-only "Signed · v{version} · {date}" under the T&C row; a Settings field to view/bump the current version (+ optional version-log tab: version → effective date → doc link for full audit).
**Confirmed (user, 2026-08-12):** stamp the **latest only** (no full signing history) — the current row holds the latest `TCVersion`/`TCSignedDate`. (Version format still to pick: semantic "v3" vs date "2026-01".) **Note:** needs live-sheet columns (Consent `TCVersion`,`TCSignedDate`) + a Rates setting — additive, backed up.

## QA-79. ✅ v79 pre-deploy QA (2026-08-15) — PASS
Rich range-faithful mock (full 69-col Dogs header; dupe-name Bellas, no-med/med dogs, vacc-expired, emergency, cross-year/Rover/cancelled/quoted/completed/blank bookings, templates, trial CID-Name tokens, consent w/ TCVersion). **13/13 screens clean** (no NaN/undefined/Invalid Date/errors). Spot-checks all pass: board Alert (Maybelle yes / Hank no) + vacc-expired chip; **emergency far-col read** (Roxy emergName="[name redacted]" via A1:CZ); compat CID-token flag (Maybelle→Roxy Not Good) + age; med tiles auto-'na' (Nomed); To-Do vacc/emergency/staff-notes banners; Channel Direct £2168 / Rover £176; P&L reconciles; consent shows "Last signed 2026-07"; message builder attrs-not-names + age; typeahead/create-dog/date-range/pill-filter (verified in build). **1 minor fix applied:** the searched dog was included in its own overlap results + existing-owner picker → now excluded (`_bkCid(b)===dogCid` guard in `runAvailCheck` + `_overlapDogs`). Re-verified. **v79 = deploy-ready.**

## 19. ✅ DONE (v79b1) — Overlap list: dog photo on left + flag icon beside the name
> Each overlap-result row now leads with the dog's **photo avatar** (`resolvePhotoUrl`, 🐶 fallback) on the left; the **compat flag dot moved inline just before the dog's name** (was a far-left dot). Verified: Roxy (photo) → `<img>`; others → 🐶; 🟡 dot sits before "Roxy".

## 20. ✅ DONE (v79b1) — Check-dates: Service selector + "Create quote" button (prefilled)
> Added an `av_svc` Service `<select>` to the Check-dates search, and a **"🔢 Create quote for this dog →"** button → `quoteFromSearch()` opens the Quote page prefilled: `_selDogs=[cid]`, `ml_svc` (mapped from av_svc), `ml_sd/ml_ed/ml_st/ml_et`, owner, and auto-adds the service line. Works for existing dogs (and ones just created via the typeahead item 13). Verified: → Quote screen, boarding, 13→19 Aug, Roxy selected, owner [owner name redacted], 1 service line. (Answers "does quick-add allow a quote?" — quick-add still makes a booking; this new button is the quote path.)

## 21. ✅ DONE (v79b1) — Existing-customer overlap template text
> The built-in fallback for the existing-customer overlap message now uses the user's exact wording ("Hope you and {{dogs_name}} are both keeping well! … Would you be comfortable with {{He_or_she}} staying alongside {{dogs_name}} …"), filled via `_fillTplVars`. The authored "Overlap booking - existing booking" sheet template (which already matches) still takes precedence when loaded.

## 22. ✅ DONE (v79b1) — Overlap list polish: avatar left + highlighted met chip + met period
> Row now `align-items:center` so the **dog photo avatar sits on the left of all its info** (🐶 fallback; broken photo-URLs hide the img per existing behaviour). The met/not-met note is a **filled coloured chip** (much more visible): met = result-coloured pill "🐾 Met before · {period} · {N}× — {result}"; not-met = grey pill "🐾 Not met before". **Period they met** = first–last meeting date across all logged trials for the pair (`_availRiskInfo` now tracks `firstDate`/`lastDate`/`count`, latest result wins). Verified: Roxy shows "Met before · 05/01/2026 – 01/08/2026 · 2× — Not Good".

## 23. ✅ DONE (v80b1) — Analysis: unified sticky year filter + All Time (occupancy sums all years)
> Removed the standalone `#ltvYear` dropdown; **LTV now driven by the global `#anYear`**. Added **"All Time"** to `#anYear`. **Header (title + dropdown) is `position:sticky;top:0`** (bg `var(--hnxl)`) so you can change year at any scroll. `renderAnalysis`: `allTime=(yr==='all')`; `inYr()`/`fracInYr` include every year when all-time; **occupancy sums across all years with data** — `_occYears` = distinct years in active bookings, `_dimMo(i)` = days-in-month-i summed across those years, `daysInYr` = total days across them (verified: 2026=15/365, 2025=10/365, All Time=25/730). Guarded `yrN`/age-default so nothing is NaN. Verified: LTV 2026 £600 vs All Time £1100; "All Time Total" label. (Cosmetic: a couple of report-notes print "all" under All-Time — harmless.)
### (spec) 23. Analysis: unify the year filter (LTV shares the top filter) + make it STICKY
**Requested (user, 2026-08-15):** The LTV report currently has its OWN year dropdown (item 2) separate from the page's top `#anYear`. Make LTV **share the same top filter as the rest of the page** (one control, not two), and **pin that year filter sticky to the top of the Analysis screen** so staff can change the year at any scroll position.
**Spec:**
- Remove the standalone `#ltvYear` dropdown; drive LTV from the global `#anYear` (so one selection filters the whole page including LTV).
- Add **"All Time"** to `#anYear` (LTV already supports `all`; extend page-wide).
- Wrap the Analysis header (title + `#anYear`) in a `position:sticky;top:0;z-index` block (like the To-Do sticky header) with a solid background so it stays visible while scrolling.
- **Occupancy under "All Time" — DECIDED (user, 2026-08-15): sum across ALL years.** For `yr==='all'`, occupancy counts boarding-days-present + day-care visits across every year (not just one), and the **capacity denominator scales to match** (4 × the days in every month/year that has data). Implementation: drop the `ds.startsWith(yr)` year gate + replace `yrN`-based `daysInMonth` with a running per-(year,month) tally; the 12-month grid cells sum the same month across years with a summed capacity (e.g. "Jan" = all Januaries present / 4 × all-Jan days across years), and the grand total = all boarding+daycare days / total capacity across all covered years. Guard `yrN`/`daysInYr` so nothing is NaN. The sum/count/LTV reports (revenue, AOV, channel, breed, age, repeat, LTV) are already fine all-time.

## 24. ✅ DONE (v80b1) — Unify History Trial compatibility options with the booking-overlap vocabulary
> New shared `const COMPAT_OPTS=['Friends','Good','Ignore','Not Good','Fight','Did not meet']` used in all three History/incident trial `<select>`s (daily-log `itr_suit`, edit-trial `ef_suit`, add-past `ef_suit`), label "Suitable?" → "How did they get on?". Edit form keeps a legacy value (Suitable/Partial/Not Suitable) selectable if present so old rows aren't clobbered. Verified: add-trial dropdown = the 6 options. So editing a "Fight"/"Not Good" record in History no longer downgrades it.
### (spec) 24. Unify History Trial compatibility options with the booking-overlap vocabulary
**Reported (user, 2026-08-15, screenshot):** Dog > History → Trial "Edit Record" offers only **Suitable / Partial / Not Suitable**, but the booking-overlap compat buttons use **Friends / Good / Ignore / Not Good / Fight / Did not meet**. Both write the SAME Trial-Log `Suitable` column, so editing a "Fight"/"Not Good" record in History downgrades/clobbers it to one of the 3 old options. They should share ONE vocabulary.
**Fix:** replace the `['Suitable','Partial','Not Suitable']` `<select>` options in all three History/incident trial forms with the 6-option compat set (Friends/Good/Ignore/Not Good/Fight/Did not meet):
- daily-log incident trial form (`itr_suit`, ~app.js 812),
- edit-trial form (`ef_suit`, ~922),
- add-past trial form (`ef_suit` in `openAddHistEntry`, ~1004).
Relabel "Suitable?" → "Compatibility"/"How did they get on?". Keep the compat-colour mapping (`_compatMeta`) which already handles legacy Suitable/Partial/Not Suitable so old rows still render. (Both surfaces already update the same pair record, so once the vocab matches they're fully consistent.)

## 25. ✅ DONE (v79b1) — three fixes from user testing (2026-08-15)
- **🐞 Compat "Not Good" press showed no change (Ami × Roxy).** Root cause: when a pair has **duplicate** Trial records, `renderOverlapCheck`'s display-match used `[...trialLogs].reverse().find` (latest) but `logCompatResult`'s update-match used `trialLogs.find` (first) → the update changed a *different* record than the one shown → looked like nothing changed. **Fix:** aligned `logCompatResult`'s `existing` to `[...trialLogs].reverse().find` (latest) so the update targets the displayed record. Verified: 2 dupes (Did not meet + Not Good) → press Fight → the latest updates in place, no new dup. *(Underlying duplicate-pair records are a separate data-quality item.)*
- **🐞 Health record for Maybelle showed on Obi's History.** Root cause: history filter matched the dog by **loose name substring** (`row.join(' ').includes('obi')`) — a short name matched inside other text. **Fix:** new `_rowRefersToDog(row,dog)` matches by CID (exact cell or embedded token), the dog's NAME as a whole cell, or a party token (MixedWith/OtherDogs) — never a substring. Verified: Maybelle row with "obi" in free text no longer matches Obi; Trial "TCL-RO4599 Roxy" still matches Roxy.
- **✨ Staff Training log missing Materials Link.** Added a **Materials Link** field (`st_materials`) to the training form, wired into save (9th col `MaterialsLink`, previously written blank), edit-load, and clear. Live sheet already has the `MaterialsLink` column. Verified: field present + saves.

## 26. ✅ DONE (v80b1) — Folder renamed v79→v80 + Staff-Training repeat reminders in To-Do
- **Renamed `CRM App v79` → `CRM App v80`, version `tcl-v79b1`→`tcl-v80b1`** (v79 was the user's deployed build — should not have been edited in place; going forward each change batch gets a new version/folder).
- **Staff Training "Next repeat date" + reminder → To-Do (new "Training" filter).** Added `NextRepeat` (date) + `ReminderLead` (No reminder / 1 month / 1 week / 1 day before) to the training form + Staff-Training sheet (live cols J/K added, backed up) + `doCreateSheet`. `refreshBoard` now loads `trainRecords` (so To-Do can use them). `computePendingActions` returns `trainingReminders` (records where `today ≥ NextRepeat − lead`). `renderPendingPanel`: a "🎓 Training N" counter pill (clickable filter, purple) + a "🎓 Training repeats due" section ("Re-do: {category} · {objective} · Due {date} · reminder {lead} before · {staff}"), tapping opens the Training screen; the `noTrainingThisMonth` nag now also respects the filter. Also fixed a latent bug: the training-list edit payload was missing MaterialsLink. Verified: only the in-window repeat surfaces; Training pill + filter work; form saves NextRepeat/ReminderLead.

## 27. ✅ DONE (v80b1) — CID-identifier audit + 2 remaining fixes; Google-Sheet data confirmed clean
**Full app.js audit for name-as-identifier.** Findings + actions:
- **🟠 FIXED `hasActiveBookingToday`** — used `(customerId===cid) || (b.dog===dog.name)`; the `||name` fired even when the booking had a *different* CID → two same-name dogs both showed "active today". Now uses `bkMatchesDog` (CID-first).
- **🔴 FIXED add-past-trial "Mixed with" datalist** — options were `value="{name}"` (no CID) so a trial logged there stored plain names. Now `value="{name} - {cid}"` (parsed by `_resolveParty`). (The daily-log Fight/Trial multi-selects already used "Name - CID".)
- **Acceptable (CID-first, name only as legacy fallback — no fix needed):** `bkMatchesDog`, `_bkCid`, To-Do `dogEntry(bk.customerId||bk.dog)`, Analysis keys `b.customerId||b.dog`, `openBkModal`/`logCompatResult`/`_availRiskInfo` resolves — all prefer CID, fall to name only when a row lacks CustomerID. `copyAvailReply` (line ~675) is dead code (its button was removed in v78); its name lookup is harmless.
- **✅ Google-Sheet data is CLEAN — no changes needed:** live query found **0 duplicate dog names** and **0 rows missing CustomerID** across Bookings/Daily/Health/Fight/Transport/Trial/Activity/Consent. So the name-fallbacks never trigger on real data; the dupe-name bugs were purely code using name when a CID was present (fixed across v79/v80). No backfill required. Screen sweep after fixes: all clean, no regressions.

## 30. ✅ DONE (v81b1) — Staff-Training "Edit" button did nothing
Root cause: the Edit button inlined `JSON.stringify([...])` into `onclick="editTrainingRow(ri,[...])"`; the JSON's double-quotes prematurely closed the double-quoted `onclick` attribute → dead button. **Fix:** `editTrainingRow(ri)` now looks the record up in `trainRecords` by `ri` (no JSON in the attribute). Verified: Edit populates the form incl. next-repeat/reminder. Also added a "↻ {date}" repeat badge on records that have a next-repeat date.

## 28. ✅ FIXED in v81b1 (awaiting deploy) — T&C consent (item 18) — two bugs
> **Re-confirmed by user on the DEPLOYED build 2026-08-18** (Oscar: "v3" saved blank + Save Consent creates a new DB record). These are the SAME two bugs already fixed in **v81** — the live app still shows them because v81 isn't deployed yet; deploying v81 resolves both. (No duplicate item created.)
**A. ✅ FIXED** — `saveConsent` now reads `tc_version_input` directly (persists to localStorage + Rates sheet, then uses it), so typing "v3" + Save Consent stamps v3 in one step; "Set as current" stays an optional shortcut. Verified: typed v3 (no "Set as current") → saved version = v3.
**B. ✅ FIXED** — `saveConsent` now finds the dog's latest Consent row by CID and `updateRow`s it (append only if none exists), so re-saving no longer creates duplicate rows. Verified: 2nd save on Oscar used update (not append).

## 29. ✅ DONE (v80b1) — Removed the grey sub-line under "THE CUDDLY LANE" header
Removed `#hdrSub` (the "Staff Portal"/screen-name grey text under the logo) to save vertical header space, per user.

## 31. ✅ DONE (v81b1) — Text-size / zoom control (Osbert dislikes small fonts on laptop)
**Built:** Settings → "Text size" row with 4 buttons (A− / A / A+ / A++ → `setZoom(1/1.15/1.3/1.5)`) that set `document.documentElement.style.zoom` and persist per-device in `localStorage.tcl_zoom`. `getZoom()` defaults to **1.25× on desktop** (`matchMedia('(min-width:768px)')`) and 1× on phones; `applyZoom()` runs at boot (added to the INIT sequence) so the saved/default zoom applies before use. **Verified** in preview: buttons apply + persist, boot applies the default. *(Preview pane is 510px so it correctly stayed 1×; the ≥768px desktop default is what Osbert's laptop hits.)*

## 31-OLD. Text-size / zoom control (superseded by the ✅ above)
**Requested (user, 2026-08-18):** make the app text bigger when opened in a laptop/desktop browser.
**Recommended approach:** the app uses hard-coded px font-sizes (8–13px) mobile-first, so a base-font media query won't cascade. Instead add a **"Text size" control in Settings (A− / Normal / A+ / A++)** that sets `document.documentElement.style.zoom` (or a `transform:scale` fallback for Safari) and **persists per-device in localStorage** (`tcl_zoom`). `zoom` scales everything uniformly incl. inline px. **Auto-default larger on desktop:** on first load, if `matchMedia('(min-width:768px)')` / `pointer:fine`, default to ~1.2–1.3× so it's comfortable on a laptop out of the box; phones stay 1×. Apply the saved zoom at boot before first paint. Low-risk, self-contained CSS/JS.

## 32. ✅ DONE (v81b1) — To-Do header: move "N outstanding" up beside the title so the filter pills fit one row
**Built:** added a right-aligned `#todoOutstanding` span in the "📋 To-Do" title row; `renderPendingPanel` now writes the total there (`_oc.textContent=totalOut+' outstanding'`) and `#todoCounter` renders only the four pills (New/Live/Completed/Training) on one row. **Verified** in preview ("28 outstanding" top-right; pills on one row).

## 33. ✅ DONE (v81b1) — Missing daily log persisted after saving a past-day log
`saveAddPastLog` wrote the row to the sheet but never updated the in-memory `dailyLogSet`/`dailyLogRows`, nor re-rendered the To-Do → the day still counted as "missing" until a full Sync. **Fix:** on success it now `dailyLogSet.add(cid+'_'+date)`, updates `dailyLogRows`, and calls `renderPendingPanel()`+`updatePendingBadge()`. (`saveLog` for today already did this.)

## 34. ✅ DONE (v83b1) — History add-type dropdown mistaken for a filter (UX)
**Fixed:** wrapped the date + type + "+ Add" controls in a dashed light-grey box led by a "➕ ADD RECORD" label, visually separating the add-record area from the filter chips above; the type option is relabelled "Daily log" with a "Which type of record to add" tooltip. **Verified** in preview.

## 34-OLD. History add-type dropdown mistaken for a filter (UX)
The History screen has BOTH the chip filters (All/Daily/Health/…) AND a `hist_add_type` dropdown next to "+ Add". The dropdown is the **"which record type to ADD"** selector (used only by the "+ Add" button, via `openHistAddLog`) — changing it alone does nothing, so users read it as a broken second filter. **Fix options:** (a) label/position it clearly as "Add: [type]" beside the + Add button; (b) or make it also filter the list on change; (c) or drop it and infer the add-type from the active chip. Pick one.

## 35. ✅ DONE (v83b1) — keep the 2 non-standard CIDs, but guarantee new ones are always the house format
**Done (user agreed to keep the 2 legacy CIDs):** hardened `genId` so it can only ever emit `TCL-` + exactly 2 uppercase A–Z letters + a 4-digit number — the prefix is now force-normalised (`(letters+'XX').replace(/[^A-Z]/g,'X')`) so odd/empty/non-Latin names still yield a valid prefix, and the number is always 1000–9999. Added `CID_RE`/`isValidCid`. `genId` is the single CID source (registerDog, quickAddBooking, quick-add-from-search, and the mapDog fallback for CID-less rows). The retired generator that produced `TCL-OSVRRWN3` no longer exists, so a bad-format CID can't recur from the app. **Verified**: Oscar→TCL-OS####, Reggie→TCL-RE####, and edge cases (empty, "123", "O'Malley", "狗仔Max") all pass `isValidCid`.

## 35-OLD. 2 dogs have non-standard CIDs
Only 2 of 64 dogs; the other 62 are standard `TCL-XX####`. These were generated by an older/different path. **They still function correctly** (unique CID; the app matches by CID regardless of format). **Recommendation: leave them** — normalising would require rewriting the CID across Bookings + every log tab + Trial-Log `MixedWith` tokens + Consent (risky migration) for a purely cosmetic gain. Only fix if the user really wants uniform IDs (then: pick new `TCL-XX####` ids, backfill all references per dog, backup first). `genId` already produces the correct format for new dogs.

## 36. ✅ DONE (v81b1) — Colour-code the Register/Edit dog form like the profile info sections
**Built:** new `.rsec` header class (coloured left-border card + emoji, mirroring the profile `.psec`); the 6 register/edit section headers now read 🐾 Dog Details (orange) · 🩺 Food & Health (red) · 🦴 Behaviour & Routine (honey) · 📞 Owner Details (blue) · 🛎️ Service (green) · ⭐ Staff Remarks (cinnamon), matching the profile palette. **Verified** in preview (Dog Details orange card, Food & Health red card render correctly).

## 37. ✅ DONE (v81b1) — New To-Do item: "Take a selfie with the dog" — warn while the dog is boarding (TICKABLE + persisted, per user 2026-08-20)
**Built (tickable, syncs between Katie & Osbert):** `computePendingActions` returns `selfieReminders` — dogs with a **Boarding** booking (status Booked/Prepaid/Fully Paid) whose range covers today (on-site) **AND not already ticked** (`!bk.wf.selfie`). `renderPendingPanel` shows a purple 📸 banner with a **checkbox** under the Live filter; ticking calls `toggleSelfie(bkId,bkRi)` → sets `bk.wf.selfie='✓ '+today`, writes the whole row via `updateRow` (mirrors `quickToggleWf`), toasts "Selfie logged", and the nudge disappears. **Not counted** in "N outstanding" (soft task). Wiring: `mapBk`→`bk.wf.selfie=rv('WF_Selfie')`; `bkFieldMap`→`WF_Selfie:wf.selfie`; createSheet Bookings header gains `WF_Selfie`. **Verified** in preview: pre-ticked Milk hidden; Oscar/Roxy shown; ticking Oscar wrote `✓ 2026-08-20` to the correct row/column (col=WF_Selfie idx), banner vanished, toast shown.

⚠️ **REQUIRES a live Google-Sheet change before it persists in production:** add a **`WF_Selfie`** header column to the **Bookings** tab (next empty column, after `WF_StaffNotes`). Until then the code degrades gracefully — the tick just won't save (rowFromMap has no slot for it). Add it via the service-account script (needs the Spreadsheet ID / `tcl_sid`, backup Bookings first) **or** the user types the `WF_Selfie` header into the first empty column of Bookings row 1 (rows left blank = not ticked).

## 38. ✅ DONE (v81b1) — Click-to-copy the dog ID
**Built:** the `#profId` `TCL-…` chip on the profile hero is now tap-to-copy (`copyText(curDog.cid)` + "Copied {cid} ✓" toast, cursor:pointer, title tooltip). Reused the existing `copyText` helper.

## 39. ✅ DONE (v81b1) — Booking status update doesn't persist (reverted after re-sync/login)
**Root cause = stale `ri`** (confirmed by user repro: Oscar+Milk Prepaid→Fully Paid; Osbert logged in between = concurrent access). The cached sheet row number goes stale if the Bookings sheet gains/loses a row after load, so `updateRow` wrote to the WRONG row and the target booking kept its old status. **Fix (`saveBk` edit path):** re-resolve the row by booking **ID** from a FRESH read of Bookings at save time (ignore the cached `ri`), then `updateRow`; plus a read-back verify (toast if the Status didn't land) and in-memory update by ID. **Verified:** with the cached `ri` deliberately corrupted to a wrong value, the save still wrote to the correct row (resolved by ID). *(Note: this class of write also exists in `quickToggleWf`/`persistAutoWf`/auto-WF saves using cached `bk.ri` — lower risk but consider the same ID re-resolve later.)*

### (original) 39. CRITICAL — Booking status update doesn't persist
**Reported (user, 2026-08-19):** editing a booking's status + Save appears to save, but a few minutes later (on re-login/sync) it reverts to the old status. Data-loss risk.
**Static review (v81) found no obvious flaw:** `updateRow(tab,ri,vals)` PUTs the full row to `Tab!A{ri}` (USER_ENTERED); `saveBk` resolves `ri` from `bm_ridx` (falls back to `bookings.find(b=>b.id===eid).ri`) and **throws if editing without a `ri` (never appends)** — so it either updates the right row or errors. Bookings map `ri=i+2` with no post-map filter, so `ri` should equal the sheet row. **Needs live reproduction to pin down.** Hypotheses to check: (1) **stale `ri`** — if the Bookings sheet gained/lost rows since load (another device, or a row insert), the in-memory `ri` points at the wrong sheet row → the PUT overwrites a different booking and the target keeps its old status; a Sync-before-save (re-read to re-resolve `ri` by booking ID) would fix it. (2) the write returns an error that's swallowed/not surfaced. (3) a background refresh/auto-sync racing the save. **Action:** add write-verification (re-read the row after PUT and confirm Status matches; toast on mismatch) + resolve `ri` by matching booking `ID` in a fresh read at save time rather than trusting the cached `ri`. **Ask user for repro:** which booking, old→new status, single vs multiple devices, and whether a Sync was pressed between save and revert.

## 40. 🔲 Make each order a resumable "flow hub" — jump back in and continue without page-hopping
**Pain (user, 2026-08-19, refined):** the journey (quote → meet&greet → overlap approval → prepay → checklist → final) has big time gaps between steps. They **just want to reopen an order and carry on** from wherever it's at — NOT a pipeline board, NOT stage labels/assignee/"who's following up"/staleness (explicitly not wanted).
**Solution — one place per order that holds the whole flow + the message you need at each step**, so resuming = open the order, see what's left, tap. Concretely:
- Extend the per-booking **checklist/To-Do** (already resumable for pre-arrival WF steps) to also cover the **earlier stages** — Quote sent, Meet & greet, Overlap approval sent — as tickable steps (a few lightweight new flags/cols, or infer from Status/`MeetGreetDate`).
- Put a **"✉️ Copy message" button on each step** (inline, in the checklist / booking modal), pre-loaded with the right template + the booking's owner/dog/amounts filled — so you never leave the order to hunt in Templates/Quote (ties to the item-39-friction ideas: Meet&Greet, prepay, final, docs all copyable from the order).
- Result: reopen the booking → the remaining steps + their copy buttons are right there → continue.
**Confirm before building:** fold into the existing per-booking checklist vs a small dedicated "Flow" section on the booking; and which early stages to make tickable.

## 41. ✅ DONE (v82b1) — Intact (unneutered/unspayed) alert across Profile + Calendar + Calendar search
**Built:** helper `isIntact(dog)` (structured `genderStatus` via `_gsNeuter`; legacy `neut`='No'/'Intact' fallback; blank ⇒ not flagged) + shared amber `_intactMark(cid)` (⚠, colour `INTACT_COL` #D97706 — distinct from red compat-Fight). Surfaces: **Profile** = amber banner "⚠️ Not neutered/spayed — take extra care with mixing, marking and escape risk…" + amber "⚠️ Intact" on the Gender & Neuter row; **Calendar** = ⚠ before intact names in month (`_dogChip`), week + slots bars; **Calendar search** = ⚠ in the mini month-grid + a solid amber "⚠️ Intact" pill in each overlap row. **Verified** in preview: Rocky & Roxy (Intact) flagged everywhere; Oscar (Neutered) & Milk (Spayed) not.

## 41-OLD. Intact alert (superseded by ✅ above)
**Requested (user, 2026-08-21):** intact dogs are harder to manage — surface a clear **warning wherever we plan/see a dog** so staff notice at a glance. Three surfaces:
1. **Dog profile** — a warning badge on the hero/Dog section (the neuter status already renders in the profile `.psec` Dog block, ~app.js:972).
2. **Calendar** (availability month calendar) — flag intact occupants on the day cells / occupant chips (`occupantsOn(ds)`, avail calendar render ~app.js:2228).
3. **Calendar search / Check-dates overlap view** — flag intact dogs in the overlap month-grid + the "bookings during this period" list (render ~app.js:513–582, alongside the existing compat risk colouring).
**Recommended approach:** add one helper `isIntact(dog)` = `dog.genderStatus` contains "Intact" (fallback legacy `dog.neut` = "No"/"Intact"; treat unknown/blank as NOT intact so we don't false-alarm). Then a small shared badge (e.g. amber ⚠️ "Intact" or a ✂️🚫 icon) reused on all three surfaces. Keep it distinct from the red compat-Fight colour so the two warnings don't blur. **Confirm:** exact wording/icon, and whether the calendar flag should sit on the dog chip vs the whole day cell.

## 42. ✅ DONE (v82b1) — Photo-link dialog: after OK, sync to Google Sheet + refresh the image immediately
**Built:** replaced the old fire-and-forget `updateRow(...).catch(()=>{})` (kept errors silent, used a possibly-stale `rowIdx`) with `savePhotoToSheet(dog)` — re-resolves the Dogs row by **CustomerID** from a fresh read (item-39 safe-write), `await updateRow`, toasts "Photo updated ✓" (or an error toast), then re-renders the board + To-Do so thumbnails refresh right away (the profile hero `<img>` already swaps instantly in `setPhotoFromUrl`). Register context unchanged (still stages `_regPhotoUrl`, saved on Register/Save). **Verified** in preview: OK wrote to the correct Dogs row (A2 = Oscar, resolved by CID) with the direct URL in the `PhotoURL` column.

## 43. ✅ DONE (v82b1) — Red outstanding-task count bubble on each dog card (first page)
**Requested (user, 2026-08-26):** on the Profiles first page (Today's Board dog cards), show each dog's number of outstanding tasks as a **red bubble in the top-right corner**.
**Built:** `dogOutstandingMap()` → `{cid:n}` counting the same items the To-Do "outstanding" total uses (missing daily logs + workflow checklist steps + vaccination + emergency-contact reminders; training/selfie excluded). `renderBoard` computes it once and passes to `renderCards`, which draws a `.dc-badge` (red pill, `99+` cap) top-right of each card when `n>0`. The green **LIVE** badge moved to the top-**left** so the two don't collide. **Verified** in preview (bubbles 11/10/8/3; LIVE on the left).

## 44. ✅ DONE (v82b1) — CRITICAL: saved edits revert on app re-entry (service-worker was caching sheet reads)
**Reported (user, 2026-08-26):** edit a template → Save → exit & re-open the app → the template shows the OLD version; navigate to another page and back → now it shows the NEW version.
**Root cause:** `sw.js` fetch handler applied **stale-while-revalidate to EVERY GET — including the Google Sheets API reads** (`readSheet` GETs `sheets.googleapis.com`). On re-entry the first read returned the *cached OLD* response and only refreshed the cache in the background; the next navigation then read the now-fresh cache → NEW. Affected all sheet data (templates were just the visible case).
**Fix:** the SW now caches **only the same-origin app shell** (html/js/css/icons) and returns early — straight to the network, never cache — for **cross-origin requests** (`new URL(req.url).origin!==self.location.origin`), i.e. the Sheets & OAuth APIs. Sheet reads are always live again. On the v82 deploy the cache-name bump (tcl-v81b1→v82b1) also purges the old cache that still holds stale API responses. **Verified** in preview: app boots, SW registers cleanly, Templates hub renders, same-origin assets 200/304, no regression. *(The stale-cache path itself can't be reproduced under the preview mock — the mock's `window.fetch` shim bypasses the network layer the SW sits on — but the origin-bypass logic is straightforward and the shell still caches/serves correctly.)*

## 45. ✅ DONE (v83b1) — Feeding view — one-tap big-screen food + medication + today's feeding ticks
**Verified** in preview: opens from the profile-hero 🍽️ FEED button and the Live board-card 🍽️ shortcut (`openFeedingViewForCid`); shows big food measurement + type/diet, big med schedule + medical, red Allergies banner; ✏️ inline edit of food/med measurement writes to the correct Dogs row/column (`saveDogRow`, resolved by CID); today's Breakfast/Med AM/Dinner/Med PM/Snack tiles cycle ''→todo→yes→refused→na into `log_{cid}_{today}` and 💾 Save writes the Daily-Log row (`saveFeedingLog`) + refreshes board/badge; ✕ closes. No console errors; the Live card now carries LIVE (top-left) + red count (top-right) + 🍽️ (bottom-right) without collision.
**Refined (user, 2026-08-27): one-pager — no scrolling while preparing meal/meds.** Rebuilt `renderFeedingView` as a full-height flex column (`min-height:100dvh`): compact header, allergy line, Food + Medication cards (measurement ~21px), today tiles in a **2-column grid**, and 💾 Save **pinned at the bottom**. **Verified** on a 375×812 phone with the fullest dog (allergy + food + med + tiles): `scrollHeight===clientHeight`, no scroll. `overflow-y:auto` kept as a safety net for very small screens / very long text.
**Restructured (user, 2026-08-27): consolidated all-dogs Feeding board + per-dog log.** New **"🍽️ Feeding board" button on the board page header** → `openFeedAll()` renders a read-only one-page list of **every on-site dog** (`_fvOnSiteDogs()` = non-cancelled booking covering today) — each card shows allergies, food measurement + type/diet, medication, and a compact read-only today-status row, plus a **"📋 Update log"** button → opens that dog's own one-pager (`openFeedingViewForCid(cid,'all')`, with tiles + inline edit). **Back navigation:** the per-dog view's header is now **← Back** (`fvBack()`) — returns to the Feeding board when opened from it (`_fvFrom='all'`), or closes to the board when opened from a board card / profile hero; the Feeding board's **← Back** closes to the board. **Verified** in preview (375×812): board button present; Feeding board lists all 4 on-site dogs with Update-log buttons; full nav flow board→feeding-board→per-dog→back→feeding-board→back→board all correct; per-dog still one-pager (no scroll). The board's per-card 🍽️ shortcut and the profile-hero 🍽️ FEED button still open the single view directly.
**Refined again (user, 2026-08-27):** (a) **Feeding board is now a one-pager, 2 dogs per row** — full-height flex + `grid-template-columns:1fr 1fr`; per-dog cell shows name, allergy, food measurement, diet, med schedule, meal-status chips, and its Update-log button pinned at the cell bottom (`margin-top:auto`). **Verified** at 375×812 with 4 on-site dogs: `scrollHeight===clientHeight`, no scroll (`overflow-y:auto` kept as fallback for many dogs). (b) **Meal status now uses plain-word chips** (Breakfast / Med AM / **Dinner** / Med PM / Snack) coloured green=done / amber=to-do / red=refused / grey=N-A, with a legend in the header — the bare 🍖 was ambiguous (it meant Dinner). (c) **Removed the per-dog 🍽️ shortcut on the board Live cards** (redundant now that the Feeding board is the entry). Profile-hero 🍽️ FEED button kept.
**Requested (user, 2026-08-27):** while feeding, open the app → the Live dog's profile → one icon button → a **full-page, large-text** view of food measurement + medication, so it's easy to read/act on at feeding time.
**Confirmed scope (user picked the full version):** (a) **big display + inline quick-edit** of the food & med measurement (writes to the Dogs sheet on save); (b) include **today's feeding log as tickable tiles** (Breakfast/Med AM/Dinner/Med PM/Snack) tied to the existing `log_{cid}_{today}` + Daily-Log; (c) **two entry points** — an icon on the profile hero AND a shortcut icon on the first-page (Today's Board) Live dog cards.
**Approach:** a full-screen overlay `#feedingOverlay` built by `renderFeedingView()` off `curDog`. FOOD section = `foodMeasure` big + `food`/`dietNotes` + red Allergies banner; MED section = `medSchedule` big + `med`; both have ✏️ inline edit → `saveDogRow(dog)` (re-resolve Dogs row by CID from fresh read → `updateRow(mapDogToRow)`, item-39 safe-write). TODAY section = big tiles cycling ''→todo→yes→refused→na into `log_{cid}_{today}` (same store as the LOGS tab) + a Save that writes the Daily-Log row (`saveFeedingLog`, mirrors `saveLog`'s daily-log write without the incident/notes UI) and refreshes board/badge. Entry: 🍽️ button in the profile hero + `event.stopPropagation` 🍽️ icon on Live board cards (`openFeedingViewForCid(cid)` sets curDog + opens).

## 46. ✅ DONE (v83b1) — Feeding view/board refinements (status format, one dynamic font, photos)
**Requested (user, 2026-08-27/29):** (a) status display aligned to the daily-log format; (b) one font size for all text, maximised with a cap; (c) font dynamic to device size; (d) add dog photos to the Feeding board.
**Built:** shared `_fvState()` → daily-log-aligned styling (light tint + coloured border/text + **✓ done / ○ to-do / ✗ refused / — N-A**), used by both the single-view tiles and the board status chips. Both views use a **single `font-size:clamp(min, vmin, cap)`** on the wrapper and everything inherits it (single view `clamp(16px,4.6vmin,26px)`; board `clamp(13px,3.3vmin,20px)`) — one uniform, device-dynamic, capped size. Board cells re-added the **dog photo** (fallback 🐶). Meal labels are plain words (Breakfast/Med AM/**Dinner**/Med PM/Snack) — the bare 🍖 was ambiguous. **No Google-Sheet change** — reads existing dog fields + Daily-Log; edits write existing columns. **Verified** 375×812: both no-scroll; tiles match the LOGS-tab look.

## 47. ✅ DONE (v83b1) — Removed per-dog 🍽️ shortcut on board Live cards (superseded by Feeding board)

## 48. ✅ DONE (v83b1) — Red outstanding badge on board cards → jump to that dog in To-Do
`openDogTodo(cid)` clears the To-Do filter, shows sc-todo, and scroll-into-views `#todo-dog-{cid}` (anchor added to each pending dog card). Badge is now `cursor:pointer` with `event.stopPropagation`. **Verified**: tapping opens sc-todo with the dog anchor present.

## 49. ✅ DONE (v83b1) — BUG: "Open in Quote" (Modify Booking) did nothing
`quoteFromBk()` referenced an undefined `_dd` → ReferenceError aborted before the tab switch. Fixed to `const dogData=cid0?_dogByCid(cid0):null;`. **Verified**: now switches to the Quote screen without throwing.

## 50. ✅ DONE (v83b1) — Overlap NEW-customer message now attaches each overlapped dog's photo link
**Done (user, 2026-08-29):** the `{{overlapBlock}}` in the availability (new-customer) reply now appends `— 📷 {link}` to each already-booked dog's line when that dog's profile has a `PhotoURL` (`_photoViewLink(d)`). Attributes still shown (breed/age/gender-neuter/weight); no names. **Verified**: message listed 2 of 4 overlapped dogs with 📷 links (the two given a photo). *(Existing-customer message already appended the new dog's photo — unchanged.)* Note for the user: this shows other customers' dogs' photos to a prospect — their call.

## 51. ✅ DONE (v83b1) — Removed the profile-hero 🍽️ FEED button
**Done (user, 2026-08-29):** the per-dog FEED button on the dog profile is removed — the board's "🍽️ Feeding board" (→ per-dog "Update log") is now the single entry to feeding. `openFeedingView()` kept (harmless/unused); `openFeedingViewForCid(cid,'all')` still drives the board→per-dog path. **Verified**: profile has no `feedBtn`; Feeding board + Update-log intact.

## 50-OLD. Overlap message templates — add the new dog's photo
**Reported (user, 2026-08-29):** the Check-dates overlap message for a new dog didn't include the dog's photo URL. **Findings:** NEW-customer reply uses `TP_AVAIL` (or their authored one / `tcl_tpls.avail`) with `{{ownerName}}/{{dates}}/{{dogs}}/{{availability}}/{{overlapBlock}}` and **no photo**. EXISTING-customer message uses an authored "Overlapped/existing" template or `FALLBACK_EXIST`, and **auto-appends** `📷 {new dog}: {link}` — but only when `_photoViewLink(nd)` is non-empty (dog has a PhotoURL) AND the message has no URL yet. **Proposed (awaiting user):** add a proper `{{photo}}` placeholder (new dog's photo link) usable in BOTH templates, and/or auto-append to the availability template. Discuss/edit templates together before changing.

## 52. ✅ DONE (v84b1) — CRITICAL: boarding quote nights mis-counted (recurring) — unified into ONE function
Skye 04/09 18:30 → 16/09 14:00 quoted "£38 × 11 + extra £38" instead of "£38 × 12". Root cause: nights = `Math.floor(totalHours/24)` drops a night when pick-up time-of-day < drop-off time-of-day (14:00<18:30 ⇒ 283.5h ⇒ 11 + bogus 19.5h extra); AND the formula was copy-pasted in 4 places (boarding text + amounts + dog-sit text + amounts) so fixes never stuck. Fix: single `stayNightsHrs(sd,st,ed,et)` called by all 4. nights = CALENDAR nights (pick-up date − drop-off date). Extra hours only when pick-up time-of-day > drop-off time-of-day (`exHrs=max(0,pickMin−dropMin)`), bands <8h +50% / ≥8h +100%. Verified: Skye £38×12=£456 (no extra); late pickup drop09:00→pick18:00 3 nights = £114+9h£38=£152.

## 53. ✅ DONE (v84b1) — Final-payment message: "*48 hours*" bold before drop-off
`TP_FINAL` → "Please settle the balance *48 hours* before drop-off." Verified in `getTpls().final`.

## 54. ✅ DONE (v84b1) — Board date drops the year (one line on mobile)
`#boardDate` formats weekday/day/month only → "· Sat 29 Aug".

## 55. ✅ DONE (v84b1) — Board perf: "All other dogs" collapsed by default + lazy card photos
`otherCards` (the biggest section — every dog with no upcoming booking, each card = a Drive photo fetch) now stays COLLAPSED; header "▸ All other dogs (N) — tap to show" toggles it (`toggleOtherDogs`, `_showOther`), rendering its cards on demand. Other-section card `<img>` got `loading="lazy"`. Big first-paint / bandwidth win. Verified: collapsed by default, display:none, 0 rendered until tapped.

## 56. ✅ DONE (v84b1) — Dog-profile UX redesign
(a) **Profile is now the default/first tab**; Logs tab removed (tabs = Profile / History / Consent / Services). (b) **Alerts moved to the TOP of Profile** (`#profAlerts`, "⚠️ Alerts" with Medical/Med-schedule/Allergies); the grey name/breed/owner summary sentence is dropped (`buildSummary` rewritten). (c) New **"➕ ADD LOG"** button on the hero → `openAddLogChooser()` shows 4 buttons: 🍽️ Routine Log · 🩺 Health · 🐾 Dog Compatibility · 🚕 Transport. Routine Log = the daily tiles (Food & Medicine + Activity + Hygiene) in `#routineLogModal` (`saveLog` unchanged; the old inline Incidents block is hidden `#logIncidents`). Health/Transport → `openAddHistEntry(type,today)` (editModal → Health-Log / Transport-Log). **Dog Compatibility** = one entry, two records: Mixing/Trial → Trial-Log, Fight/Incident → Fight-Log (`_renderAddLogChooser('compat')`). Verified in preview (375×812): default tab, alerts on top, chooser + sub-choice, Routine Log tiles + save (Daily-Log append), Trial form fields present; no JS errors.
NOTE (answered for user): the **Compatibility Reminder** inside a booking IS the Trial-Log (same data — dog + who-they-met + result); the whole compatibility engine reads Trial-Log. Dog **Fight** was separate (Fight-Log: incident/injuries) and now shares the one "Dog Compatibility" entry point but keeps its own sheet (no migration).

## 57. ✅ DONE (v84b1) — Feeding board tweaks (user feedback from real data)
(a) "Update log" bottom button → a compact **"+Log"** on the RHS of the dog's name. (b) **Snack removed** from the feeding board status + the single feeding view tiles (`_FV_TILES` / board `MEALS`); Daily-Log still keeps the Snack column, and the Routine Log daily tiles still include it. (c) **No medication ⇒ Med AM / Med PM default to N/A (—)** on both the board and single feeding view (`noMeds = !medSchedule && !medical`). (d) **Dog name is now a link** → closes the feeding overlay and opens that dog's profile (`closeFeedingView();openDogByCid`). Cells pack to the top (`align-content:start`) now the bottom button is gone. Verified: 4 "+Log", 0 old buttons, no Snack, Rocky/Roxy (no meds) show —, name opens profile.

## 58. ✅ DONE (v84b1) — Profile: "+ Duplicate (same owner)" moved to the bottom (rarely used)
Now sits after the profile info body instead of near the top. Verified order: alerts → edit buttons → info → duplicate.

## 59. ✅ DONE (v84b1) — Profile edit buttons (3), "Basic Info" rename, booking modal 3 tabs
(a) **3 edit buttons** on the Profile tab: **🍽️ Edit Feeding / Medication** (new focused editor for Food type / measurement / Diet-notes[the grey text] / Allergies / Medical / Med-schedule → `openFeedMedEdit`/`saveFeedMedEdit`, writes via `saveDogRow`, re-renders alerts+info), 📝 Edit Staff Notes, ✏️ Edit Full Profile. **Recommendation kept Edit Full Profile** as the complete fallback — the two quick-editors are fast shortcuts; per-section inline editing wasn't worth the build since Full Profile already covers everything. (b) Profile first section renamed **"Dog" → "Basic Info"**. (c) **Modify Booking now has 3 tabs: Details (was About Booking) · Checklist · Logs.** Post-Stay Review stays in Checklist; **Compatibility Reminder moved to Logs**; Logs also shows **all log history for this booking** — `renderBkLogs()` reads Daily/Health/Fight/Transport/Trial filtered to the booking's dog + date range, newest first, colour-coded. Verified: 3 buttons + Basic Info + prefilled feeding editor; tabs Details/Checklist/Logs; compat in Logs (not Checklist); Post-Stay in Checklist; log history renders Daily + Trial rows. No JS errors.

## 60. ✅ DONE (v84b1) — Design: selected states use an orange BORDER, not a solid orange fill
`.subtab.active` (Profiles/Calendar/…), `.main-dog-pill.active`, `.tpl-cat-btn.active` → white bg + 2px orange border + orange bold text (was solid orange fill). DOGS top-nav and profile tabs already used an underline. Action CTAs (Sync, Feeding board, ADD LOG, Save) kept orange on purpose — can soften on request.

## 61. ✅ DONE (v84b1) — Profile: per-section editing (replaces the 3 buttons + full-profile editor)
Each profile section header now has its own **✏️ Edit** — Basic Info / Food & Health / Behaviour & Routine / Staff Remarks / Owners & Contacts. `openSectionEdit(key)`/`saveSectionEdit(key)` are schema-driven (`_PROF_SECTIONS`), edit only that section's fields, and save the whole row via `saveDogRow` (CID-resolved), then re-render alerts + info + hero. The "Edit Feeding/Medication", "Edit Staff Notes" and "Edit Full Profile" buttons were removed (per user — no more full-page editor). Name is required in Basic Info. Verified: 5 section Edit buttons, editor prefilled, save writes to sheet.

## 62. ✅ DONE (v84b1) — Modify Booking → Checklist: completed tasks hidden by default + "Show all"
`renderWfChecklist` now hides done steps by default (`_wfShowAll=false`, reset each time a booking opens); a group header only shows if it has visible (incomplete) steps; a bottom button toggles **"Show all (N completed hidden)" ↔ "Hide completed tasks"**. Verified: 2 done steps hidden, Show-all button appears, toggle reveals them.

## 63. ✅ DONE (v85b1) — Feeding board: bulk "mark all done" + walks + tappable chips
Since dogs are fed/walked together: a green **"✅ Mark all done — N dogs"** bar at the top of the Feeding board with one button per routine item — **AM Walk · Breakfast · Med AM · PM Walk · Dinner · Med PM** (`fvBulkMark(key)` sets that item ✓ for every on-site dog and writes each Daily-Log row; no-med dogs get N/A for the med items). Per-dog status chips now include **AM Walk / PM Walk** and are **tappable** (`fvBoardTog` cycles blank→✓→✗→N/A, saving that dog). Shared writer `saveDailyLogFor(cid,name,preRead)` (bulk reads Daily-Log once, then writes each dog). Verified in preview: 6 bulk buttons, bulk AM-Walk marked all 4 dogs (4 writes), Med-AM bulk gave no-med dogs N/A, single chip tap cycles ✓→✗; no console errors.

## 64. ✅ DONE (v85b1) — Per-dog feeding page: drop meal ticks, add existing log types
The per-dog feeding view (opened via +Log / Update log) no longer has the Breakfast/Med/Dinner tick tiles or "Save feeding log" (those are on the Feeding board now). It keeps 🍽️ Food + 💊 Medication (with ✏️ inline edit) and adds an **"Add a log — <date>"** row of buttons for the app's EXISTING log types: 🩺 Health · 🐾 Compatibility (Trial-Log) · 🚕 Transport · ⚠️ Incident (Fight-Log) — each closes the feeding overlay and opens the existing `openAddHistEntry(type, today)` form for that dog. Verified: meal tiles gone, 4 add-log buttons present, Compatibility opens the trial form for the right dog.

## 65. ✅ DONE (v85b1) — Service emoji in front of service names
New `svcIcon`/`svcDisplay` (💤 Boarding · ☀️ Day Care · 🏅 Training · 🐕 Dog Walk · 🔑 Drop-in · 🪑 Dog Sit · 🚕 Pet Taxi) applied to Booking Records (`renderBk`), the profile Services tab (`buildServices`), and the board dog cards (`renderCards`). `svcDisplay` strips any existing leading emoji so it never doubles. Verified in Booking Records.

---

# ===== NEW BATCH (requested 2026-10-06) — target folder v86, not yet built =====
> All 🔲 not started. Build in `CRM App v86` (`tcl-v86b1`, current working folder), verify each in the fake-data preview before confirming.

## 66. 🔲 Owner & emergency contact — require ADDRESS and EMAIL
**Requested (user, 2026-10-06):** owner must provide **Address** and **Email**; emergency contact must provide **Address** and **Email** too.
**Current state:** `_PROF_SECTIONS.owners` has owner `addr` + `postcode` but **no email**; emergency contact has only `emergName`/`emergPhone`/`emergRel` — **no address, no email**.
**Spec:**
- Add new fields: **owner email**, **emergency address**, **emergency email**. (Owner address already exists as `addr`/`postcode`.)
- **Live-sheet:** append new Dogs columns to the RIGHT (read by header name — never reorder), e.g. `Email`, `EmergencyAddress`, `EmergencyEmail`. Wire into `doCreateSheet` header, `mapDog`, `dogToFieldMap`, register `fieldMap`, `openEditProf` load, `startReg` clear, and the profile Owners & Contacts render.
- Make the four values (**owner address, owner email, emergency address, emergency email**) **required** on the Register + per-section edit forms.
**Confirmed (user, 2026-10-06):** existing dogs missing these → **YES, raise a To-Do reminder** (mirror the vaccination / emergency-contact reminders). 📌 **Google-Sheet change is the user's to make, not the app's** — flag in chat, do NOT touch the live sheet.
**Still open (sensible default if unanswered):** hard-block save vs warn-only when a required field is blank — default to **warn + allow save + To-Do reminder** (don't hard-block quick entry) unless the user asks for a hard block. Email format validation: light (`x@y.z`).

## 67. 🔲 Trial nights on bookings (mandatory for new boarding dogs, 3+ nights)
**Requested + confirmed (user, 2026-10-06):** **The rule** — any **NEW dog** (first-time boarder) with a **Boarding** booking of **3+ nights** must have a **trial night BEFORE the main stay begins**. Example: a dog booked 1–14 Dec must do a trial night *before 1 Dec*.
**Spec (as understood — confirm the data shape only):**
- On creating a Boarding booking for a **new dog** where nights ≥ 3, the app must **require/record a trial night scheduled before the drop-off date** — i.e. don't let the booking be considered complete/confirmed without a trial night logged before the stay.
- Surface as a **To-Do / checklist reminder**: "🌙 Trial night required before [drop-off date]" for the booking, cleared once the trial night is recorded.
- "New dog" = no prior **completed** Boarding stay with us (reuse booking history by CID). Returning dogs are exempt.
**Confirmed data shape (user, 2026-10-07 → refined 2026-10-10):** a trial night **IS a separate 1-night Boarding booking**, treated as a **normal booking** — it is charged (standard Boarding nightly rate) and goes through the **same payment flow (its own prepayment + final payment)** and documents/consent as any booking. So it shows on the board/calendar, is quoted, paid and reviewed like any Boarding night.
*(Operational note from Claude — not a rejection: for a single trial night, a split prepay + final is extra messaging for a small amount. Consider allowing a one-off "pay in full" for the trial to save steps. Your call; building it as a normal booking either way.)*
**Implementation:** when creating a Boarding booking for a **new dog** with nights ≥ 3, the flow must create/require a **linked 1-night Boarding trial booking dated before the main drop-off**. Add a link/flag tying the trial booking to its main booking (e.g. a `TrialForBookingID` column, or reuse the dog CID + "trial" marker). Create-booking validation (new dog + Boarding + nights≥3 ⇒ trial booking required before the stay). To-Do / checklist step "🌙 Trial night required before [drop-off]" cleared once the trial booking exists. 📌 Any new Bookings column is a user sheet task.

## 68. 🔲 Dog profile — one place showing ALL compatibility history
**Requested (user, 2026-10-06):** clicking a dog's profile should show **all of that dog's compatibility history in one place** (every logged meeting + result with every other dog).
**Current state:** compatibility records (Trial-Log) drive Check-Dates risk and appear in the booking modal Logs tab, but there is **no single per-dog compatibility view on the profile**.
**Spec:** add a profile section/tab that reads the Compatibility log (Trial-Log, → renamed in #69) for this dog's **CID** and lists each record: **partner dog · date · result**, colour-coded via the existing `_compatColour` scheme (Friends/Good 🟢 · Ignore ⚪ · Not Good 🟡 · Fight 🔴; "Did not meet" = not met). Reuse `_resolveParty`/`_dogByCid`/`_parseParty` to resolve the other party from `MixedWith` tokens. Ties to #70 (show TT result here too). **Confirm:** new tab vs a section under History.

## 69. 🔲 Rename "Trial-Log" → "Compatibility"
**Requested + confirmed (user, 2026-10-06):** rename **Trial-Log** to **Compatibility**, **including the Google Sheet tab**. 📌 **The sheet-tab rename is the user's manual task** — flag in chat; the app must NOT rename the live sheet tab itself.
**Coordination (important — reads break if mismatched):** `Trial-Log` is both the Google Sheet tab name and `TABS.TRIAL` in `app.js`. When built:
1. App: change all user-visible labels ("Trial"/"Trial-Log" → "Compatibility") in the add-log chooser, booking Logs, History type dropdown, Check-Dates, per-dog compatibility view (#68).
2. App: set `TABS.TRIAL = 'Compatibility'` so reads/writes point at the renamed tab.
3. **User (manual, same deploy): rename the Google Sheet tab `Trial-Log` → `Compatibility`.** Steps 2 and 3 must happen together or the compatibility data won't load.
**Alternative if the user prefers zero sheet change:** UI-labels-only, keep the tab name + `TABS.TRIAL` as-is. (User chose to rename the tab, so the manual step above applies.)

## 70. 🔲 Compatibility — log whether a dog is friendly with Tong Tong (TT)
**Requested + confirmed (user, 2026-10-06):** **TT = Tong Tong, the Cuddly Lane resident/house dog.** Record whether each dog is friendly with Tong Tong, as part of compatibility.
**Spec:** make Tong Tong a first-class party in the Compatibility log (Trial-Log → "Compatibility", #69). Every boarding dog needs a "friendly with Tong Tong?" result. Options:
- Easiest: a dedicated **"Friendly with Tong Tong"** result per dog — reuse the compat result vocabulary (Friends/Good 🟢 · Ignore ⚪ · Not Good 🟡 · Fight 🔴 · not met), stored as a Compatibility record where the other party = Tong Tong (give Tong Tong a fixed CID, e.g. a reserved `TCL-TT####`, so the existing `_resolveParty`/pair logic just works).
- Surface the Tong Tong result prominently on the profile compatibility view (#68) and flag it in Check-Dates.
**Confirmed (user, 2026-10-07):** (1) **Tong Tong already has a Dog profile** — use its existing CID as the fixed party (look it up by name in the Dogs sheet; don't create a new row). (2) **YES — add a To-Do reminder** when a boarding dog has no Tong Tong compatibility result yet (mirror the vaccination / emergency-contact reminders: trigger on dogs with an upcoming/current Boarding booking).

## 71. ✅ DONE (v86b1, 2026-10-11) — Compatibility Reminder wrote result to the wrong column
**Root cause (confirmed against live sheet):** the code used the header key **`Suitable`** for the result column, but the live Trial-Log result column is named **`Good`**. So the result label was never written (Good stayed blank) and the auto-observation text ("Happy together"/"Did not meet"/"Fought") landed inconsistently — matching the user's "falls into both Observations & Good".
**Fix:** every Trial-Log write map now sets the result under BOTH keys (`Suitable` + `Good`) so it lands in whichever column the sheet has, with the note only in `Observations`; reads/displays fall back `Suitable`→`Good` (`logCompatResult` ×2, incident-trial save, editModal trial save ×2, history read, booking-logs scan, hist summary, edit dropdown). **Verified** in the v86 preview via `rowFromMap`: with the live `Good` header → Observations="Fought", Good="Fight" (result), no obs leak; legacy `Suitable` header also correct. No sheet change needed.
*(Legacy rows with obs in the wrong column remain — optional data cleanup; the read-fallback tolerates them.)*

**Reported (user, 2026-10-06):** saving a **Compatibility Reminder** writes the data into **BOTH** the `Observations` **and** the `Good` columns of the Trial-Log sheet (should populate only its own/correct column).
**Likely cause:** the Compatibility-Reminder save path maps a field to two headers, or the `Good` / `Observations` column mapping is crossed. Investigate the Trial-Log write (`logCompatResult` and/or the booking Compatibility-Reminder save) against the actual sheet headers.
**Fix + verify:** correct the mapping so a saved reminder lands in exactly one correct column; confirm in the fake-data preview (and spot-check the live sheet headers). Note the live Trial-Log may already hold rows with data duplicated across `Observations`/`Good` — ask the user whether to clean those up.

---

# ===== BATCH 3 (requested 2026-10-10) — order-flow refinements, target folder v86 =====
> From the user's review of the Flow Review. All 🔲 not started. These mostly live on the per-order hub (#40) — build them together. **Claude's verdict: all five accepted** (two carry operational notes, none rejected).

## 72. 🔲 Meet & greet ↔ quotation in EITHER order, both logged
**Requested (user, 2026-10-10):** usually meet & greet happens before the quote is shared, but some customers ask for a quote first. The flow must **not force a sequence** — allow either order and **keep a log of when each happened**.
**Spec:** on the order/booking, treat **"Meet & greet"** and **"Quote sent"** as two independent, tickable steps, each stamped with its own date — neither is a prerequisite for the other. Meet-&-greet date already exists (Dogs `meetgreet`); add a **`QuoteSentDate`** on the booking (set when a quote is generated/sent). The order hub (#40) shows both with their dates in whatever order they occurred.
**Verdict: accepted** — low cost, removes a false dependency. 📌 Likely one new Bookings column (`QuoteSentDate`).

## 73. 🔲 Documents + signed consent as an explicit step (usually before prepayment)
**Requested (user, 2026-10-10):** need to **request all required documents** from the customer and have them **sign the consent form** — this usually happens **before prepayment**.
**Spec:** add an explicit **"Documents & consent"** step on the order, normally gating prepayment (soft gate — warn, don't hard-block, so edge cases aren't stuck). Covers: required docs collected (vaccination record + insurance doc already have Drive-link fields; a short checklist of what's required) and **consent signed** (reuse the existing Consent tab / `TCVersion` + `TCSignedDate`). Surface a "⚠️ Documents/consent outstanding" state on the order + To-Do until done. Place it in the flow **before** the prepayment step.
**Verdict: accepted** — closes a real compliance gap and fits the order-hub. **Confirm when building:** the exact list of "required documents", and whether prepay should be a soft warning or a hard block without them (recommend soft warning). 📌 Likely new Bookings `WF_*` flags (e.g. `WF_DocsReceived`, `WF_ConsentSigned`).

## 74. 🔲 Final payment due 2 days (48h) before drop-off — reminder + overdue flag
**Requested (user, 2026-10-10):** final payment should be completed **before the dog is dropped off**, ideally **received 2 days before drop-off**.
**Spec:** compute a **final-payment due date = drop-off date − 2 days** for each booking; surface it as a To-Do / order-checklist item ("💷 Final payment due by [date]") and **flag it overdue/red** once that date passes while payment isn't marked received. This aligns with the existing final-payment message wording (**#53** already says "*48 hours* before drop-off" — 48h = 2 days, so copy and rule are consistent). No contradiction to resolve.
**Verdict: accepted** — turns an existing message into an enforced, visible deadline. No new sheet column expected (derived from drop-off date + payment status).

## 75. 🔲 Watch list (a gentle "blacklist") + flag on new requests
**Requested (user, 2026-10-10):** be able to **"blacklist"** certain dogs, described gently (e.g. **"Watch list" / "Special watch list"**), and be **flagged whenever there's a request** involving them.
**Spec:** add a **Watch-list flag + note** on a dog (and/or owner). When flagged, show a calm, non-judgemental marker (e.g. **"⚑ Watch list"** in amber, with the reason on hover/tap) on the dog's profile, the board card, and — most importantly — **at enquiry/Check-Dates time**, so a new request involving a watch-listed dog/owner is surfaced before you commit. Keep it **internal only — never shown in any customer-facing message**.
**Verdict: accepted.** *(Note — not a rejection: frame it as safety/extra-care, not punishment; make the reason note required so the flag is actionable; and keep it strictly internal. Consider whether it attaches to the dog, the owner, or both — recommend the dog, with an optional owner-level flag.)* 📌 New Dogs columns `WatchList` + `WatchNote`.

## 76. 🔲 Concurrent dogs with individual needs — daily view must surface differences
**Noted (user, 2026-10-10):** it's common to have **several dogs on-site at once**, each with **different food / medication / walk schedule / temperament**, and **different drop-off & pick-up times**.
**Design principle (accepted):** the daily home / board must make each dog's **individual** needs and **individual drop-off/pick-up times** obvious at a glance; **batch actions (e.g. the feeding board "mark all done") stay only for things genuinely done together**, with per-dog overrides always visible. Concretely:
- Board/feeding view: keep per-dog food/med (already there) + per-dog **walk schedule** and a **temperament/compatibility** cue (incl. watch-list #75 and Tong-Tong #70) visible per card.
- Today timeline: show each dog's **own drop-off and pick-up time** (the Calendar hour view already has times; bring the staggered times onto the daily board, not just the calendar).
- Keep bulk bars, but never let a batch action hide that one dog differs (e.g. a dog whose walk time or meds differ should still read clearly).
**Verdict: accepted as a guiding principle** — partly already served (per-dog feeding, AM/PM walks, calendar times); the gap is bringing individual schedules + staggered times onto the one daily view. Fold into the daily-home work (Flow Review R8) and the board.
**Concrete layout (refined with user, 2026-10-11 — the earlier per-dog card list was hard to read for times):**
- **Staggered drop-off/pick-up times go on a time-sorted strip at the TOP of the daily home**, not buried in each card: two short lists — **"⬇️ Arrivals today"** and **"⬆️ Pick-ups today"**, each line = `time · dog · owner`, sorted by time. Each dog card then shows only its one relevant "today" line in bold (e.g. "Out today 17:00"); the full in/out date+time lives on the booking/order.
- **Logging one-pager = evolve the Feeding board into a "Care board": a grid of dogs (rows) × routine items (columns)** — 🍽️ Breakfast · 💊 Med AM · 🐕 AM Walk · 🍽️ Dinner · 💊 Med PM · 🐕 PM Walk · 🚕 Outing. **Each dog's diet + medication requirement shows inline in its row** (the reference you need while doing it), so you check the requirement and tick the log in the same place. **Bulk bar ticks a whole column** for every on-site dog at once (feed/walk/med done together); dogs that differ (no med, different walk) show their own value / auto-N/A and never get hidden by the batch. Per-cell tap cycles done/refused/N-A; a quick "＋ note/incident" per row for exceptions. This is the single one-pager that serves both "check diet/med" and "log feed/walk/travel" together.

## 77. 🔲 Post-stay review request
**Requested (user, 2026-10-10):** after a stay completes, we want to **ask the customer for a review**.
**Spec:** add a post-stay step on the order (part of close-out / #40) + a To-Do item "⭐ Ask [owner] for a review" once the booking is completed and (recommended) final payment is settled. Provide a pre-filled review-request message (new Templates category, e.g. a Google-review / testimonial link). Mark done with a `WF_ReviewRequested` flag so it clears and isn't nagged twice.
**Verdict: accepted.** **Confirm when building:** where the review goes (Google, Instagram, a form) so the message links the right place; and whether to only ask after a positive stay (no incidents) or always.

## 78. 🔲 Social-media photo consent + post-stay posting
**Requested (user, 2026-10-10):** **post photos on social media only if the customer gave consent.**
**Spec:** (1) **Capture consent** — a clear per-customer/per-dog "may we post photos of your dog on social media?" flag, collected with the other consent/documents (#73) and stored (Consent-sheet `SocialMediaConsent`, or Dogs `PhotoConsent`). (2) **Surface it** — show a small "📷 OK to post" / "🚫 no photos" indicator on the dog profile, board card and the during-stay feeding/selfie flow, so staff never post a no-consent dog. (3) **Post-stay step** — a close-out item "📱 Post photos (consented)" listing the stay's consented dogs, marked done via `WF_PhotosPosted`. The app does not post to social itself — it tracks consent + the to-do and gathers the selfies/photos already captured.
**Verdict: accepted.** *(Note: this is a consent/compliance feature — keep it strict: default to NO consent, only green-light an explicit yes, and never surface a no-consent dog as postable.)* **Confirm:** consent at owner level (all their dogs) or per dog; and whether existing dogs need a one-off consent backfill prompt.

## 79. 🔲 Pre-pick-up reminder (1–2 days before)
**Requested (user, 2026-10-11):** remind the owner **1–2 days before the pick-up date**.
**Spec:** compute a reminder date = pick-up − (1 or 2) days; surface a To-Do / order step "📩 Remind [owner] — pick-up [date/time]" with a pre-filled message (pick-up date & time, and any outstanding balance). **Recommended:** combine with the final-payment reminder (#74, due −2 days) into a single message where both land together, so the owner isn't pinged twice. Mark done with a `WF_PickupReminded` flag.
**Verdict: accepted.** **Confirm:** 1 or 2 days lead; and whether to merge with the final-payment reminder.

## 80. 🔲 Loyalty / annual price model (DECISION NEEDED)
**Raised (user, 2026-10-11):** prices rise annually; want to reward past customers. Options floated: a **discount for past customers**, or **1 free night per X nights** (and the same for Day Care).
**Claude's recommendation — free-night accrual (a loyalty "stamp card"), optionally plus a price-lock:**
- **Free-night accrual is the most trackable + drives repeat.** The app already counts nights/visits per customer (LTV). Store the rule in Rates (`loyalty_nights_per_free`, `loyalty_daycare_days_per_free`); derive each customer's **completed nights → earned/used free nights**; surface on the quote ("🎁 7/10 nights to a free night" / "1 free night available — apply?"). Day Care mirrors it on days.
- **Flat past-customer discount** is simpler to say but harder to track (who qualifies?), erodes margin evenly, and doesn't reward volume.
- **Optional hybrid:** keep the annual increase for all, but **price-lock returning customers** (a dog that boarded within 12 months keeps last year's nightly rate for their next booking). Clear loyalty signal without a separate currency.
**Where to log:** Rates (the rule + the annual rate version/effective date — `tcl_rate_version` style, mirrors `tcl_tc_version`); per-customer tally derived from bookings (new Rates cols + maybe a small Customer tally, or computed live).

**DECISION (user, 2026-10-11): "Can we have all options? Not sure yet" → build a CONFIGURABLE loyalty module that SUPPORTS ALL THREE, each independently toggle-able in Rates/Settings, so they trial and decide later.** Spec:
- Settings/Rates hold the config: free-night accrual (`loyalty_nights_per_free`, `loyalty_daycare_days_per_free`, on/off), price-lock (on/off + window, e.g. 12 months), past-customer discount (on/off + %). All default OFF.
- The quote engine reads whichever rule(s) are ON and shows the benefit ("🎁 free night available", "returning rate held", "−10% loyalty").
- Annual rate version/effective date stored so a price-lock can reference "last year's rate".
- ⚠️ **Guardrail (Claude's note):** running several at once can unintentionally stack/over-discount. Recommend they activate **one primary scheme at a time**; if more than one is ON, either make them mutually exclusive or clearly show the combined effect on the quote before it's sent. Confirm stacking behaviour when building.
**Verdict: accepted — build the configurable module (all three supported, default off).**
**Ratio guidance (user, 2026-10-11 — was giving 10–15% off):** for the free-night scheme, "buy X get 1 free" ≈ `1/(X+1)` off. Buy 9→1 ≈ 10% · buy 7→1 ≈ 12.5% · **buy 6→1 ("every 7th night free") ≈ 14.3%** (closest to their generous end, accrues fast, memorable). Same model for Day Care (buy X days get 1 free). Recommend **buy 6 get 1** as the headline, dial X up to tighten cost.

**Mechanics — Claude's recommendation (user asked, 2026-10-11):**
- **Stamp across orders, NOT single-order.** The goal is rewarding *returning* customers, so count a customer's **completed, paid nights across all their bookings** (the app already has this from Bookings). Single-order ("7 nights in one stay") only rewards long stays, not loyalty. Progress persists on the customer.
- **Does the trial night count?** **Yes** — it's a paid Boarding night, so it counts toward the stamp (simplest + fairest). (Easy to exclude later if they prefer.)
- **Level = DOG / per-CustomerID (user decided 2026-10-11).** Their database is dog-level (Dogs row per CustomerID; Bookings key on CustomerID), so the stamp accrues **per dog**. Each dog has its own nights count. (Simple in their schema — just sum that dog's completed Boarding nights.)
- **🔑 Keep the CRM burden near zero — the app DERIVES everything, no manual stamp-card:** the user worried about logging start/expiry dates + expiry reminders. **Don't build that.** Bookings already has every stay (CustomerID + nights), so the app **computes "nights banked" live per dog**. The only thing to record is **when a free night is redeemed** (one note on that booking, e.g. `DiscountNotes` → "loyalty free night"), so it isn't given twice. No balance table, no per-credit dates.
- **Campaign window = ANNUAL, JAN–DEC, resets each 1 January (user decided 2026-10-11).** Count that dog's completed nights within the current calendar year; the counter resets on 1 Jan. Easy to explain, auto-resets, no per-credit expiry dates/reminders.
- **Direct bookings only.** **Rover bookings carry a commission** (`RoverCommissionPct/GBP`, `Channel`) + Rover's own pricing — count/redeem loyalty on **direct (TCL channel) bookings only**.
- **Display:** on the quote/order show the derived progress — "🎁 Loyalty: 4/6 nights — 2 to a free night" and, when earned, "🎁 1 free night available — apply? (−£X)". Optional one-liner in the post-stay message. No customer-facing expiry date to manage.
- All three schemes still built + toggle-able; the above is how the **free-night** one behaves when on, deliberately low-maintenance.

## 81. 🔲 Owner-approval log (happy / not happy + reason)
**From the workflow (user, 2026-10-11):** when a new dog's dates overlap existing bookings, you message each existing owner for approval. Need a place to **record each owner's response** — happy or not happy — and, if not happy, **the reason**.
**Spec:** on the new dog's Check-Dates / order, list each overlapped owner with a quick **✅ happy / ⛔ not happy** toggle + a reason field (reasons like: doesn't want their dog mixing, bad past experience, breed/size concern, intact, timing). Store per (new dog × existing owner/dog) so it's auditable and feeds compatibility/watch-list. If "not happy", offer to log it as a **Compatibility (#69) note** and/or a **watch-list (#75)** flag with the reason. Surface the approval status on the order before confirming the booking.
**Verdict: accepted** — this is the missing record behind the overlap-approval step. 📌 Likely a small log tab or Bookings/Compatibility fields.

## 82. 🔲 Bulk travel + activity logging
**Requested (user, 2026-10-11):** can we **bulk-add travel log / activity log**? (We often walk/travel several dogs together.)
**Spec:** extend the Care board's batch bars to **Transport-Log and Activity-Log**: a "🚕 Outing / group walk" action logs the same trip/activity for all selected on-site dogs at once (respecting group-walk consent + max 6, per policy §7), writing one Transport/Activity row per dog. Per-dog opt-out before committing.
**Verdict: accepted** — natural extension of #76 Care board + the real "we do it together" pattern. Note policy caps group walks at 6 and needs off-lead/group consent (#84).

## 83. ⏸️ DROPPED — Push notifications for outstanding tasks
**UPDATE (user, 2026-10-11): "Please skip this."** Not building. (Rationale retained below for if it's ever revisited.)
**Requested (user, 2026-10-11):** push notifications for outstanding tasks.
**Reality check (not a rejection):** the app is a static PWA backed by Google Sheets with **no server of our own**. True push needs (a) a service-worker Push subscription AND (b) a backend/push service to *send* the pushes on a schedule — which doesn't exist today. Installed PWAs do support web push (incl. iOS 16.4+), but something must trigger it.
**Options:**
- **(Lightweight, no backend):** local reminders while/after the app is open, + a daily in-app "today's outstanding" summary; optionally a scheduled device reminder the user sets. Limited (won't fire reliably when app closed).
- **(Full push, needs infra):** add a small backend (e.g. a Google Apps Script time-trigger, or a tiny cloud function + a push service like Firebase Cloud Messaging / web-push VAPID) that reads the sheet daily and pushes outstanding tasks. A real new piece of infrastructure to stand up + maintain.
**Verdict: accepted in principle — needs a scoping decision.** Recommend the Apps Script time-trigger route (closest to the existing Google stack). **Confirm:** appetite for adding a backend; which tasks warrant a push (e.g. final-payment due, pick-up tomorrow, vaccination expired).

## 84. 🔲 Full consent set + feed-together gate (from policy pack)
**From policy pack (2026-10-11):** the Owner Consent Form has a specific set of consents. The app should capture them all (extends #73/#78) and **honour them in operations**.
**Spec:** consent fields per owner/dog: vet-treatment+euthanasia · flea/worm-at-cost · **mix with other households** · **fed together (same time/place)** · walked outside · **off-lead** · **group walk (≤6)** · kept-together (multi-dog) · crate · **photos/marketing (FB/IG/Rover)** · T&C version+date (exists). **Operational gates:** the Care-board **bulk-feed only includes dogs whose owner consented to feed-together** (others stay separate, per policy); group-walk bulk (#82) only includes group-walk-consented dogs; a no-photo dog is never postable (#78). Show a compact consent summary on the dog/order.
**Verdict: accepted** — turns the paper consent form into enforced app behaviour (good compliance + safety). 📌 New Consent/Dogs columns per consent item.

## 85. ⏸️ DROPPED — Dogs under 1 year
**UPDATE (user, 2026-10-11): not building.** "We will know the age of the dog when the customer requests a booking. We won't keep a log and will refer them to another dog boarder we know." Handled manually, outside the app.

## 86. 🔲 Packing-list + document-request message after Meet & Greet
**Requested (user, 2026-10-11):** after the Meet & Greet, send the customer a **packing list** and a **document-request** message. (Missing from the earlier workflow.)
**Good news — columns already exist:** Bookings has **`WF_PackingList`** and **`WF_DocsReq`** (and `WF_ConsentSent`), so this is **app-code only, no sheet change**.
**Spec:** add two steps on the order, placed **after Meet & Greet** (and before / alongside Documents & consent #73):
- **📦 Send packing list** — pre-filled template: food (owner to bring +1–2 days extra, per policy §5), bedding/blanket, bowls, medication + instructions, lead/harness, toys/enrichment, crate if used, vaccination card. Mark `WF_PackingList` done.
- **📄 Request documents** — pre-filled template: up-to-date vaccination card (parvo/distemper/hepatitis/lepto; no titre), insurance details, signed consent form (link). Mark `WF_DocsReq` / `WF_ConsentSent` done.
- Both have a **Copy message** button; send via WhatsApp/Rover (new) or WhatsApp/Signal. A "Request to fill a form" template already exists in the Templates tab (First Touch) — reuse/extend.
**Verdict: accepted** — small, uses existing columns + templates, closes the gap after M&G.
**Packing list = an IMAGE (user, 2026-10-11)** — they send a packing-list picture, so **no text template needed**. The app just needs the **📦 Send packing list** step/reminder (mark `WF_PackingList`); optionally let them attach/store that image link so it's one tap to re-send. Doc-request side already has templates: **[Require Info] "Request documents & info"** (vaccination card photo, emergency contact incl. **address + email + relationship**, consent form link, insurance), "Request full information", and "Vaccination Card Expired" (EN + TW).

## 87. 🔲 Multi-dog quoting made easy
**Reported (user, 2026-10-11):** for an owner with **more than one dog**, getting a quotation is difficult.
**Today:** the Quote screen DOES support multiple dogs ("Select dogs first" multi-select, `buildQDogMS`), and the payment templates already use `{{dogs}}` (plural) + a `{{service}}` block, so a combined quote is possible. The difficulty is UX: adding each dog, setting per-dog dates/service, and reading the combined total.
**Spec (improve):** make multi-dog quoting first-class — pick the owner (or pick one dog → "＋ add this owner's other dog(s)"), each dog gets its own service/dates line, the quote shows a clear **per-dog breakdown + one combined total**, and one **Book with Us / Prepay / Final** message covers all their dogs. Tie into the order-hub (#40) so a multi-dog booking is one order.
**Verdict: accepted.** **Confirm when building:** do multi-dog owners usually share identical dates (common) — if so, default all dogs to the same dates with per-dog override.

## 📋 Payment-template usage guide (reviewed 2026-10-11) — where & when to copy, incl. EXISTING bookings
The live Templates tab has these [Payment] templates; here is when/where each is used (today), to be surfaced inline on the order by #40/R7:
| Template | WHEN to send | WHERE to copy (today) |
|---|---|---|
| **Get Quote** | Enquiry, before booking — give the price | Quote screen → select dog(s)/dates → Copy quote |
| **Book with Us** | Customer says yes → request the 50% prepay + confirm | Quote screen → "Copy Book with Us" |
| **Prepayment Received** | Right after the 50% prepay lands | Quote screen → "Copy Prepayment Received" |
| **Final Payment** | ~2 days before drop-off (balance due before drop-off, #74) | **Existing booking → "Open in Quote" (`quoteFromBk`) → "Copy Final Payment"** |
| **Arrival reminder** / **Departure reminder** (+ "No doorbell" variants) | ~1 day before drop-off / pick-up (#79) | Templates page → copy & send |
| **Overlap booking – new / existing** | When a new dog overlaps — ask owners (#81) | Check Dates → Ask owners |
| **Request Google Business Review** (EN + TW) | After pick-up (#77) | Templates page (future: order → ⭐) |
**Key point for existing bookings:** today you reach prepay/final by opening the booking → **"Open in Quote"** → the relevant Copy button (the quote re-computes for that booking's dog/dates). The #40 order-hub will put these **Copy buttons directly on the booking step**, so no re-selecting. Note the prepay model is **50% prepayment, non-refundable but transferable**; final balance **before drop-off**.
