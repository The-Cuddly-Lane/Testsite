# The Cuddly Lane CRM — Requirements & Rebuild Handoff

> **Purpose.** This document hands the project to a new developer (Katie & Osbert's brother) who will **rebuild** the app. It describes **what the app must do** — the business, the data, the rules, and especially the **outstanding v86 update requests** — independent of the current implementation, so you can rebuild on any stack.
>
> **Status (2026-11).** The live app is **v85**, deployed via GitHub Pages at `the-cuddly-lane.github.io/thecuddlylane-crm/` (repo `github.com/The-Cuddly-Lane/thecuddlylane-crm`). A **v86** batch of changes was built and verified locally but **never deployed** — those are the freshest requirements and are listed in full in Part 6. The authoritative running log is `TO_CHANGE_LIST.md`; a current-state overview is `APP_OVERVIEW.md`; the end-user guide is `The Cuddly Lane CRM — User Guide.docx`.

---

## 1. What the app is

A **mobile-first CRM and operations app for a home-based dog boarding & daycare business** ("The Cuddly Lane", Bristol UK, run by two operators, Katie & Osbert). It manages the whole customer journey — enquiry → availability/overlap check → meet & greet → quote → booking → daily care → payment → post-stay review — plus the business admin (rates, costs, P&L, analysis, staff CPD training records).

- **Primary device:** phone (~375px). Also used on laptop.
- **Users:** the two owner-operators. No multi-tenant, no public login; access is controlled by who holds the Google credentials + a PIN screen.
- **Not a consumer app** — it is an internal operations tool.

## 2. Existing technical approach (you may keep or replace)

| Layer | Current |
|---|---|
| Frontend | Plain HTML + vanilla JS PWA (`index.html` + `app.js` + `sw.js` + `manifest.json` + `icon-192.png`). No framework. |
| Backend / DB | **A single Google Sheet** (many tabs). The sheet IS the database; the app is the only UI. |
| Data access | Google Sheets API over OAuth + a service-account key; **read/write by column header name**. |
| Hosting / deploy | **GitHub Pages** serving the repo's `main` branch. "Deploy" = push the files to `main`. |

**If you keep Google Sheets:** honour these hard-won rules (each caused a real bug):
- **Service worker must NOT cache cross-origin API reads** (the Sheets/OAuth calls). Cache only the same-origin app shell; go network-only for cross-origin. Caching API reads made saved edits appear to "revert" on re-entry. Bump the cache name every release so old caches purge.
- **Map sheet data by header NAME, never by column position.** New columns are always **appended to the RIGHT**, never inserted/reordered, so that existing data and formulas are untouched.
- **Safe writes:** before updating a row, re-resolve the target row by its key (CustomerID / booking ID) from a fresh read. A stale row index caused status/edit reverts.
- **Records retention:** logs must be retained **3 years** and be inspection-ready (licence requirement) — don't auto-delete.

**If you rebuild on a real backend** (recommended for reliability): keep the same entities and business rules below; the Google-Sheet-specific rules then no longer apply, but the **data model and workflow requirements do**.

## 3. Business context & compliance (drives several requirements)

- **Licence:** Bristol City Council home-boarding licence under the *Animal Welfare (Licensing of Activities Involving Animals) (England) Regulations 2018*. **Licensed for 4 dogs at a time** → the app shows occupancy as **N/4**.
- **Resident dog:** the owners' own dog **Tong Tong** (canonical CustomerID `TCL-TO1001`). Every boarding dog must get along with Tong Tong (meet & greet assesses this).
- **Policy & Procedure Pack** governs operations (meet & greet, trial nights, feeding, medication, walking, dog-fight prevention, daily records, consent). Key rules the app must respect:
  - **Trial night** required for a **new dog boarding > 3 nights** before accepting the main stay.
  - **Dogs fed SEPARATELY** unless the owner consented to feed-together; aggressive-at-food dogs always separate.
  - **Group walks ≤ 6 dogs**; on-lead unless consent; off-lead only with consent.
  - **Dogs under 1 year are NOT accepted** (handled by referral to another boarder — see #85).
  - **Compulsory vaccinations:** parvovirus, distemper, hepatitis (adenovirus), leptospirosis; titre certificate not accepted.
  - **Consent form** items (each a yes/no): vet treatment + euthanasia · flea/worm at owner cost · mix with other households · **feed together** · walk outside · **off-lead** · **group walk (≤6)** · kept together (multi-dog) · crate · **photos/videos for marketing incl. Facebook, Instagram, Rover** · T&C.
- **Pricing model:** **50% prepayment** to confirm (non-refundable but **transferable** to other dates); **final balance due before drop-off** (target: 2 days / 48h before).
- **Services offered** (each has an emoji in the UI): 💤 Boarding · ☀️ Day Care · 🏅 Training · 🐕 Dog Walk · 🔑 Drop-in · 🪑 Dog Sit · 🚕 Pet Taxi.
- **Communication channels:** new customers via **WhatsApp / Rover**; during a booking via **WhatsApp / Signal**; internal staff via a WhatsApp group. The app **generates message text to copy**, it does not send.
- **Rover** bookings carry a commission and have their own pricing (there are `RoverCommissionPct/GBP` + `Channel` fields). Loyalty/discounts apply to **direct (non-Rover) bookings only**.

## 4. Core data model (entities)

One row per record. Primary keys and key fields:

| Entity | Key | Notes |
|---|---|---|
| **Dog + owner profile** ("Dogs") | `CustomerID` (CID) | One row per dog. Holds owner + emergency contacts, food/medical, behaviour, vaccination, insurance, photo, meet-&-greet date, service, status, staff remarks. CID format `TCL-XX####` (e.g. `TCL-CB1017`), uniqueness-checked. |
| **Booking / stay** ("Bookings") | `ID` = `BK-BD-YYMM-XXXX` | One row per booking. Dates/times, service, revenue/prepay/final, channel, status, + workflow flags (`WF_*`). Resolve edits by row index, not booking ID. |
| **Daily-Log** | CID + Date | Per-dog per-day: feeding, medication, walks (AM/PM/garden), hygiene/cleaning checklist, notes. |
| **Health-Log** | — | Health incidents / safety / regulatory records. |
| **Fight-Log** | — | Dog-fight / incident records (injuries, prevention). |
| **Transport-Log** | — | Pet-taxi / outing / journey records. |
| **Trial-Log** → rename to **Compatibility** (#69) | — | Which dogs met + the result (drives the compatibility engine). Result vocabulary: **Friends / Good / Ignore / Not Good / Fight / Did not meet**. |
| **Consent** | CID (latest row wins) | The consent-form answers (photo, feed-together, off-lead, group-walk, mixing, crate, etc.) + T&C version/date. |
| **Costs / Targets** | — | Expenses + revenue targets (for P&L). |
| **Staff-Training** | — | CPD records + repeat reminders. |
| **Templates** | — | Shared message-template library (categories: Meet & Greet, Payment, Overlapped, Arrival/Departure, Require Info, Review, …). |
| **Activities / Activity-Log** | — | Enrichment-activity library + logged activities. |
| **Rates** | key/value | Pricing + app settings (e.g. T&C version, loyalty config). |

**Booking nights rule (important, was a recurring bug):** nights = **calendar-date difference** (pick-up date − drop-off date). An extra part-day is charged **only when the pick-up time-of-day is later than the drop-off time-of-day** (bands: <8h +50%, ≥8h +100%). Use ONE shared function for this everywhere.

## 5. Functional areas (baseline the rebuild must cover — this is roughly v85)

1. **Today's Board (home):** on-site & upcoming dogs as cards; service, a LIVE badge, a red outstanding-task count, per-dog alerts; "all other dogs" collapsed for performance.
2. **Dog profiles:** sections (Basic Info · Food & Health · Behaviour & Routine · Staff Remarks · Owners & Contacts), per-section inline editing, alerts at top, Register new dog, duplicate for same owner, add-log chooser. Tabs: Profile · History · Consent · Services.
3. **Calendar:** resource calendar of drop-offs/pick-ups/occupancy; intact-dog ⚠️ flags; date-range availability search.
4. **Check Dates (availability + overlap):** month-grid of who's on-site; compatibility risk per overlapping dog from the Compatibility log; a **message builder** that fills the owners' own templates (new-customer availability reply + existing-customer overlap approval) with each dog's breed/age/gender/neuter/weight/photo link.
5. **Bookings & the workflow checklist:** per-booking checklist (pre-arrival → during → post-stay); modal with Details · Checklist · Logs tabs; completed steps hidden by default.
6. **Quote:** multi-service, multi-dog quote calc; generates the Get-Quote / Book-with-Us / Prepayment-Received / Final-Payment WhatsApp messages; creates bookings from the quote.
7. **Feeding board / daily care:** one page of every on-site dog's food + medication + today's routine, with bulk "mark all done" and per-dog status chips.
8. **To-Do:** auto-computed pending actions per booking (missing daily logs, checklist steps, high-priority reminders: vaccination expired/missing, emergency contact missing, selfie, staff-training repeats). Grouped Live > New > Completed with filter pills.
9. **Templates:** editable shared message library.
10. **Business:** Analysis (revenue, average stay, occupancy, Customer LTV, year filter + All Time), Costs, P&L vs targets, Staff Training (CPD + repeat reminders + Bristol-licence export).
11. **Settings:** connect Google Sheets, PIN, text-size/zoom, T&C version.

---

## 6. ⭐ The v86 update requests (THE KEY HANDOFF — built but not deployed)

These are the changes Katie & Osbert requested after v85. Each has the **requirement**, the **business reason**, and **acceptance criteria**. Treat them as the current requirements for the rebuild. (Item numbers match `TO_CHANGE_LIST.md`, which has fuller detail and verification notes.)

### A. The order should be the home of its journey — "Order hub" (#40) — *the biggest one*
**Requirement:** each booking is a single, resumable place that holds its **entire journey** as tickable steps, with the right message one tap away on each step. The journey, in order:
`WhatsApp group · Quote sent · Meet & greet · Overlap approval · Trial night · Prepayment · Documents & consent · Docs received · Consent signed · Packing list · Update database · Final payment reminder · Drop-off reminder` → during: `Pick-up reminder · Daily logs · Compatibility` → after: `Post photos · Review request · Review logged · Staff notes`.
**Reason:** today the one job (enquiry → confirmed booking) is scattered across many screens; there are long time-gaps between steps; operators lose their place and re-derive "where is this order up to?". They hop in and out around work/study schedules.
**Acceptance:**
- Reopen a booking → see what's done and what's left → continue; no hunting across Quote/Templates/profile.
- Each step that has a message shows an inline **"Copy message"** button, pre-filled with THAT booking's owner/dog/dates/amounts (uses the existing templates).
- Steps can be ticked and persist; some auto-satisfy (e.g. prepayment when a deposit is recorded; meet-&-greet when the profile has a meet-&-greet date; quote when status is past "enquiry").
- A **"Next: …"** cue shows the first outstanding step.
- **Explicitly NOT wanted:** a pipeline/kanban board, stage labels, assignee, "who's following up", staleness tracking.

### B. Required contact details (#66)
**Requirement:** owner and emergency contact must provide **Address and Email** (new fields: owner email, emergency address, emergency email). Show them on the profile; when a dog has an upcoming/current booking and any are missing, raise a **To-Do reminder** listing exactly what's missing.
**Reason:** compliance + reachability (the licence booking form requires these).
**Acceptance:** fields captured/edited/displayed; reminder fires only when missing + an upcoming paid booking exists; "warn + To-Do", not a hard block.

### C. Trial night for new dogs (#67)
**Requirement:** any **new dog** (first-time boarder) with a **Boarding** booking of **3+ nights** must do a **trial night before the main stay**. The trial night is a **normal, charged 1-night Boarding booking** (its own prepay/final/documents/consent).
**Reason:** policy §1 — assess sociability (with Tong Tong), new environment, handling, before accepting a long stay.
**Acceptance:** a new-dog 3+ night Boarding booking surfaces an urgent "Trial night required before [drop-off]" task + a one-tap action to create the linked 1-night Boarding booking (dated before the stay). Requirement self-clears once a trial (or any prior boarding) exists before the stay; returning dogs and <3-night stays are exempt.

### D. Compatibility on the profile + Tong Tong (#68, #70) and rename (#69)
**Requirement:** on each dog's profile, show **all of that dog's compatibility history in one place** — every logged meeting + result with every other dog, colour-coded (Friends/Good 🟢 · Ignore ⚪ · Not Good 🟡 · Fight 🔴), worst-first. Put the **"friendly with Tong Tong (resident dog)"** result prominently at the top. **Rename "Trial-Log" → "Compatibility"** throughout the UI.
**Reason:** the compatibility engine is strong but a dog's own history isn't visible where you'd expect it; Tong Tong must get on with every boarder.
**Acceptance:** profile shows the Tong-Tong result + the full partner list; terminology reads "Compatibility" everywhere a user sees it.

### E. Compatibility-result bug (#71)
**Requirement (bug fix):** when logging a compatibility result, the **result label** must save to the correct column and the free-text note to the Observations column — never both into the same column, and never lost. *(Root cause in v85: the code wrote the result under header "Suitable" but the sheet column is named "Good".)*
**Acceptance:** result lands in the result column; note lands only in Observations; reads/displays show the result correctly.

### F. Meet & greet ↔ quote either order (#72)
**Requirement:** meet & greet and quote are **independent**, can happen in **either order**, and each is logged with its own date. Usually meet-&-greet first, but some customers want a quote first.
**Acceptance:** neither step gates the other; both carry a date on the order.

### G. Documents & consent before prepayment (#73, extended by #84)
**Requirement:** collect required **documents** (vaccination card, insurance) and a **signed consent form** as an explicit step, normally **before prepayment** (a soft gate — warn, don't hard-block). Capture the **full consent set** (see Part 3), and **honour it operationally** — notably: **bulk-feeding (feed all dogs together) only includes dogs whose owner consented to feed-together**; others are fed & logged separately (policy). Group-walk logging respects group-walk consent (≤6).
**Acceptance:** an order shows "documents/consent outstanding" until done, warns before prepay; the daily feeding bulk action skips non-feed-together-consented dogs.

### H. Final payment timing (#74)
**Requirement:** final payment is **due 2 days (48h) before drop-off**. Surface it as a To-Do with the **due date**, flag it **OVERDUE (red)** once past due, and only chase it when a **balance is actually outstanding**.
**Acceptance:** due date shown; overdue styling after the date; no task when fully paid; consistent with the "settle 48 hours before drop-off" message wording.

### I. Watch list (#75)
**Requirement:** a gentle "extra care" marker (NOT called "blacklist") on a dog (and optionally owner), with a **required reason note**. Surface a calm ⚑ flag on the profile, board cards, calendar, and **most importantly at enquiry / Check-Dates**, so a new request involving a watch-listed dog/owner is flagged before you commit. **Internal only — never shown in customer-facing messages.**
**Acceptance:** flag + reason captured; shows everywhere above; never leaks to customers.

### J. Owner-approval log for overlaps (#81) — merged into Compatibility
**Requirement:** when a new dog's dates overlap existing bookings, you ask each existing owner for approval. Record each **"not happy"** rejection **in the Compatibility log** (as a Not-Good/Fight result with the **reason** in Observations). **Reason for the merge (owner's own):** if a similar breed/dog requests again, the compatibility **reference panel** (which lists the breed/gender/age of dogs that didn't get along) will flag it, so you remember the owner rejected a similar dog before.
**Acceptance:** logging a bad overlap result captures a reason; it surfaces in the dog's compatibility history + the reference panel for similar future dogs.

### K. Concurrent dogs, individual needs + staggered times (#76)
**Requirement:** it's common to have several dogs on-site at once, each with **different food / medication / walk schedule / temperament** and **different drop-off & pick-up times**. The daily view must surface each dog's **individual** needs and **individual times** at a glance; **batch actions only where things are genuinely shared** (and gated by consent, see G). Specifically:
- A time-sorted **"Arrivals today" / "Pick-ups today"** strip at the top of the daily home (staggered times live here, not buried in each card).
- A **"Care board"** one-pager to log feed/med/walk/travel for everyone, with each dog's diet + medication shown inline, bulk per-column actions, and per-dog overrides always visible.
**Acceptance:** staggered times are scannable; one page both shows requirements and logs; one dog differing is always visible.

### L. Post-stay review request (#77)
**Requirement:** after a stay completes, prompt to **ask the customer for a review** (a pre-filled message with the review link); mark done so it isn't nagged twice.

### M. Social-media photo consent + posting (#78)
**Requirement:** capture per-customer/dog **photo-for-marketing consent**; show a clear **📷 OK to post / 🚫 no photos** indicator wherever staff handle dogs (board, feeding board, profile) so a no-consent dog is **never posted**; add a post-stay **"Post photos (consented dogs only)"** step. The app tracks consent + the to-do; it does not auto-post. Default to **NO** consent.

### N. Packing list + document request after meet & greet (#86)
**Requirement:** after the meet & greet, send the customer a **packing list** (the owners send an **image** for this — no text template needed, just the step/reminder + a way to attach the image) and a **document-request** message (vaccination card, insurance, signed consent). Document-request templates already exist.

### O. Bulk travel / activity logging (#82)
**Requirement:** log a **group outing (travel) or activity for all on-site dogs at once** (one tap), since they're often taken out together. Respects group-walk consent + the max-6 rule.

### P. Loyalty / annual price model (#80)
**Requirement:** prices rise annually; reward returning customers. Build a **configurable module supporting ALL THREE schemes, each independently toggle-able, all OFF by default:**
1. **Free-night accrual** — every X nights → 1 free (and X days for Day Care).
2. **Price-lock** — returning customer keeps last year's rate within a window.
3. **Past-customer discount %.**
**Key decisions (from the owners):**
- **Dog-level** (per CustomerID), **not** account-level.
- **Annual campaign, January–December, resets each 1 Jan.**
- **Auto-computed** from bookings — **no manual stamp-card, no expiry dates to track, no reminders**. The only thing recorded is **when a free night is redeemed**, noted in the booking's **`DiscountNotes`** (so it isn't given twice).
- **Direct (non-Rover) bookings only.**
- They previously gave **10–15% off** returning customers. Equivalent free-night ratio: **"buy 6 nights, get the 7th free" ≈ 14%** (recommended headline; buy-9-get-1 ≈ 10%).
- **Where to log any discount/offer:** the booking's **`DiscountNotes`** field (past bookings' Revenue already reflects the net amount).
**Acceptance:** config in Settings; per-dog progress shown ("X/N nights — M to a free night" / "1 free night available"); the quote applies the chosen scheme(s) and shows the combined effect before sending.
**Follow-on not yet built:** actually deducting the free night / applying the discount / price-lock **inside the quote calculation** (the config + display were built; the quote-apply step was left for the rebuild).

### Q. Easier multi-dog quoting (#87)
**Requirement:** make quoting an owner with **2+ dogs** easy — pick the owner (or one dog → "add their other dogs"), default all to the same dates with per-dog override, show a **per-dog breakdown + one combined total**, one message covering all their dogs. **This is a quoting UX convenience only — the data stays strictly dog-level (one booking per dog); no owner-level booking concept.**

### Dropped (explicitly not wanted)
- **#83 Push notifications** — would need a backend/push service; the owners said skip.
- **#85 Dogs under 1 year** — not accepted per licence, but handled **manually** (the owners check age at enquiry and refer to another known boarder; there's already a reject/refer message template). No in-app feature.
- **Old-booking tasks never auto-expire** — the owners want outstanding tasks visible until manually cleared (no age cap).

---

## 7. Cross-cutting UX direction (from a flow review the owners agreed with)

The single biggest weakness of v85 is that **work is organised by where data lives (Dogs / Customers / Business tabs), not by the job being done**, so one task cuts across sections. For the rebuild, prefer organising around **jobs**:
- **Today** — the daily operations home (board + to-do + feeding/care in one place).
- **Orders** — each booking as its resumable hub (requirement A / #40).
- **Dogs** — the reference (profiles, compatibility history, watch list) — checked, not worked-from.
- **Business** — rates, costs, P&L, analysis, training.
And give **"＋ New enquiry"** a prominent front door (in v85 the availability check is buried behind a 🔎 icon inside the Calendar).

## 8. Known pitfalls to avoid (lessons from v85)

- Don't cache API reads in a service worker (stale-edit bug).
- Map by header name; append columns right; never reorder.
- Re-resolve rows by key from a fresh read before writing.
- One shared function for boarding-nights math (the 11-vs-12 night bug recurred because the formula was copy-pasted in 4 places).
- Dog/booking IDs must stay unique and dup-name-safe (resolve by CID, not by name — two dogs can share a name).
- The resident dog **Tong Tong = `TCL-TO1001`** (one legacy record used a wrong CID — reconcile to `TCL-TO1001`).
- Keep customer-facing messages free of internal flags (watch list, etc.).

## 9. Source documents in this folder (for the rebuild)

- `TO_CHANGE_LIST.md` — the full running change log with per-item specs, decisions, and verification notes (the detailed source for Part 6).
- `APP_OVERVIEW.md` — current-state architecture + data model + nav map.
- `The Cuddly Lane CRM — User Guide.docx` — how the owners actually use the app (end-user view).
- `124654 The Cuddly Lane - licence 2025-26.pdf` — the licence.
- The **Policy & Procedure Pack** (in the owners' Google Drive) — the operating procedures the app must align to; ask Katie/Osbert for the link.
- Live app (v85): `https://the-cuddly-lane.github.io/thecuddlylane-crm/` · Repo: `https://github.com/The-Cuddly-Lane/thecuddlylane-crm`

---

*Prepared as a rebuild handoff, 2026-11. The v86 requests (Part 6) are the current requirements; v85 (Parts 4–5) is the working baseline. Where the two differ, Part 6 wins.*
