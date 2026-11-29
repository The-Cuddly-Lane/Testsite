# The Cuddly Lane — CRM App Context Document
> 🚫 **WORKFLOW RULE (user, 2026-08-17): NEVER make changes in a folder before cloning the next version, once a version has been deployed. Never edit a deployed version in place.** The user will tell me when the app is deployed — that is the signal that the current folder is now "live" and the NEXT change must start with a fresh clone + version bump. When unsure whether the current folder is deployed, ask before editing.
>
> 📋 **CLONE ROUTINE (user, 2026-08-27 — follow this EVERY time the user asks to clone the folder, and do NOT make any feature edits during a clone):**
> 1. `cp -R "CRM App vNN" "CRM App v(NN+1)"` (next integer; the newest `CRM App vNN` folder is the source).
> 2. Bump the version string in BOTH files: `sw.js` → `const CACHE='tcl-v(NN+1)b1';` and `index.html` #verFooter → `THE CUDDLY LANE · tcl-v(NN+1)b1`.
> 3. Verify the clone: no `__preview*` leftovers, no stray old-version strings (`grep -rn "vNN"`), and the new `tcl-v(NN+1)b1` string present in both files.
> 4. Point the preview at the new folder: update `/Users/katiengai/Claude Code/.claude/launch.json` (`name` + `--directory`).
> 5. Update THIS doc's header line: bump "Last updated", set the new folder as the WORKING folder, and mark the prior built-but-undeployed folder as **FROZEN / awaiting deploy** (deploy that one, edit the new one, never touch the deployed one).
>
> Last updated: 2026-10-11 · **v85 is the DEPLOYED build** (deployed 2026-09-13; it shipped the v85 batch below). Current WORKING folder for any NEW edits: **CRM App v86** (`tcl-v86b1`) — clone of v85, now carrying the Batch-1/2/3 backlog build-out (see `TO_CHANGE_LIST.md`). **So: edit v86, never touch the deployed v85.**
>
> **v86 (WORKING — in progress, NOT yet deployed):** ✅ **#82 bulk travel/activity** — Feeding board "Log for all" bar: `fvBulkLog('travel'|'activity')` appends one Transport-Log (JourneyType Outing + destination) or Activity-Log row per on-site dog. · ✅ **#78 + #84 consent** — Consent sheet now loaded at boot into `consentMap` (latest row per dog); `_photoOk`/`_feedTogOk`/`_photoMark`; **#84 the Feeding board bulk-feed (breakfast/dinner) now only marks dogs whose owner consented to feed-together** (others "fed separately", toasted); **#78** 📷/🚫 photo-consent marker on the Feeding board + board cards (so a no-consent dog is never posted), plus a post-stay **"📱 Post photos (consented dogs only)"** checklist step (new live `WF_PhotosPosted` Bookings col added 2026-10-18, wired into mapBk/bkFieldMap/WF_STEPS). All verified in preview. · ✅ **#66 required contact details** — `mapDog`/`dogToFieldMap` now read/write the live Dogs `Email`/`EmergencyAddress`/`EmergencyEmail` cols; added to `_PROF_SECTIONS.owners` (editable) + shown on the profile Owners section; the emergency-contact To-Do reminder broadened to fire when **owner email / emergency address / emergency email** are missing too (lists exactly what's missing; "warn + To-Do", not a hard block). · ✅ **#76 arrivals/pick-ups strip** — `renderTodayMoves()` puts two time-sorted lists ("⬇️ Arrivals today" / "⬆️ Pick-ups today", each `time · dog · owner`, with ⚑/⚠ marks) at the top of the daily board, so staggered times live there not buried in cards. *(The Care-board grid part of #76 is largely served by the existing Feeding board; full dogs×routine grid rebuild deferred unless wanted.)* Both verified in preview. · ✅ **#80 loyalty (config + display)** — shared config in Rates row `tcl_loyalty` (mirrored to localStorage, loaded on boot + Settings open): three independently toggle-able schemes, all OFF by default — free-night accrual (`freeN`), Day Care free-day (`dcN`), price-lock (`lockM`), past-customer discount (`discP`); Settings panel UI + `saveLoyalty`. `loyaltyInfo(cid)` auto-computes per-dog, **dog-level, current calendar year (resets 1 Jan), direct (non-Rover) settled Boarding/Day Care only**, free-nights redeemed tracked via a `DiscountNotes` "loyalty free" note. `buildLoyalty` shows a green panel on the Profile ("🎁 X/N nights — M to a free night" / "🎁 1 free night available"). *Verified in preview.* **Follow-on:** applying the free night / discount / price-lock inside the Quote calc (this stage is config + status display). · ✅ **#75 watch list** — `isWatched(dog)` (Dogs `WatchList`='Yes') + `_watchMark(cid)` (amber ⚑); set via a new **⚑ Watch list (Yes/No) + reason note** in the profile Staff Remarks section (`_PROF_SECTIONS`, read/written by `mapDog`/`dogToFieldMap` → the live `WatchList`/`WatchNote` cols); amber banner on the Profile; ⚑ marker on board cards, calendar chips, and the Check-Dates overlap list. Internal only — never in customer messages. Verified in preview. · ✅ **#67 trial night** — `needsTrialNight(bk)` = Boarding & nights≥3 & no prior Boarding before this stay (new dog); `wfStepValue('trialReady')` auto-satisfies when not needed / a trial exists / ticked; To-Do shows an urgent "🌙 Trial night required before [date]" when needed; the Checklist trial step gets a **🌙 Create** button → `createTrialNight(eid)` appends a linked 1-night Boarding booking (day before, 17:00→09:00, note "Trial night (before BK…)") to quote & confirm like any booking. Self-clears once the trial exists. Verified in preview (needs/exempt logic + self-clear; live append pending real-device like other writes). · ✅ **#68 + #70 compatibility on profile** — new `buildCompat(dog)` renders a **🐾 Compatibility** panel on the Profile tab (`#profCompat`, after alerts): the **Tong Tong (resident, `TCL-TO1001`) result up top** (coloured chip or "Not met yet"), then every other dog met, colour-coded worst-first — reuses `_availRiskInfo`/`_compatMeta`. · ✅ **#69** UI rename Trial→Compatibility (History filter + add-record dropdown + booking-logs label; type badge "Compat"; internal `trial`/sheet tab unchanged). Verified in preview. · ✅ **#74 final-payment To-Do** — `bkWfPendingItems` now shows the final-payment task only when a balance is outstanding, with the **due date (drop-off − 2 days)** in the label and a red **⚠️ OVERDUE** flag once past due (`taskRow` gained `urgent` red styling). · ✅ **#79 pick-up reminder** — moved from 1→**2 days before** pick-up, label shows the pick-up date/time. Both verified in preview. · ✅ **#40 order-hub Stage 2** — the booking Checklist "before" group now covers the FULL early journey as tickable steps: Quote sent · Meet & greet · Overlap approval · Trial night · Prepayment (new `WF_QuoteSent/WF_MeetGreet/WF_OverlapApproval/WF_Trial/WF_Prepay` Bookings cols, added to the live sheet 2026-10-11). New steps with a message have the "✉️ Copy" button too (quoteSent→Get Quote, meetGreet→Request a meet & greet, prepaid→Book with Us). `wfStepValue` auto-satisfies prepaid (prepay>0/settled), meetGreet (profile MeetGreetDate set) and quoteSent (status past Enquiry). Verified in preview (step order, WF_MSG, auto-flags, filled messages). · ✅ **#40 order-hub Stage 1** — each booking Checklist step that has a message (docsReq / final-payment / drop-off / pick-up / review) now shows an inline **"✉️ Copy"** button: `bkMsg(bk,kind)` builds the right template pre-filled from THAT booking's owner/dog/dates/amounts (payments use built-in TP_* / keyed Payment templates; arrival/departure/docs/review pull the named Templates), `copyBkMsg` copies it. Verified in preview (`bkMsg` fills Final Payment with £total/£balance + service line, no leftover placeholders). · ✅ **#71** Compatibility-Reminder result now writes to the correct column — code used header `Suitable` but the live Trial-Log result column is `Good`; every Trial-Log write now sets the result under both `Suitable`+`Good` (note stays in `Observations`), reads fall back `Suitable`→`Good`. Verified in preview via `rowFromMap`. · *(Live Dogs tab also had 5 columns appended 2026-10-11 for #66/#75: `Email`, `EmergencyAddress`, `EmergencyEmail`, `WatchList`, `WatchNote`.)* · More items building next: #86 + #73/#74/#77/#79 (use existing Bookings `WF_*` cols), then #40 order-hub.
>
> **Shipped in v85 (now DEPLOYED, 2026-09-13):** #63 Feeding board **bulk "Mark all done"** bar (one tap marks an item ✓ for every on-site dog; `fvBulkMark`) + **AM/PM Walk** added + per-dog status chips now **tappable** (`fvBoardTog`, blank→✓→✗→N/A) + shared writer `saveDailyLogFor(cid,name,preRead)`; no-med dogs auto-N/A for Med AM/PM · #64 **per-dog feeding page** (via +Log) dropped the meal-tick tiles + "Save feeding log" — keeps 🍽️ Food/💊 Medication (✏️ edit) and adds an **"Add a log"** row using the EXISTING log forms (🩺 Health · 🐾 Compatibility/Trial · 🚕 Transport · ⚠️ Incident/Fight → `openAddHistEntry(type,today)`) · #65 **service emoji** everywhere a service shows (`svcIcon`/`svcDisplay`: 💤 Boarding · ☀️ Day Care · 🏅 Training · 🐕 Dog Walk · 🔑 Drop-in · 🪑 Dog Sit · 🚕 Pet Taxi) — Booking Records, profile Services tab, board cards. **Deferred: #40 flow-hub.**
>
> **Shipped in v84 (now DEPLOYED):** #52 CRITICAL boarding-quote nights recount — one shared `stayNightsHrs(sd,st,ed,et)` (nights = calendar-date diff; extra hours only when pick-up time-of-day > drop-off time-of-day) fixing the recurring 11-vs-12 bug across all 4 duplicated call sites · #53 Final-payment message says "*48 hours* before drop-off" · #54 board date drops the year · #55 "All other dogs" board section collapsed by default (`_showOther`/`toggleOtherDogs`) + `loading="lazy"` on card photos (load-time win) · #57 Feeding board: "+Log" beside the name, Snack removed, no-med dogs show Med AM/PM = N/A, dog name → profile · #58 Duplicate button moved to profile bottom · #59 booking modal 3 tabs (Details/Checklist/**Logs**) — Compatibility Reminder moved to Logs + `renderBkLogs` shows all daily/health/fight/transport/trial for the booking's dog within its dates; Feeding/Med quick-editor · #60 selected states use orange BORDER not fill (`.subtab.active` etc.) · #61 per-section profile editing (`openSectionEdit`/`_PROF_SECTIONS`; removed the 3 top buttons + full-profile editor) · #62 booking Checklist hides completed tasks by default + "Show all" (`_wfShowAll`/`toggleWfShowAll`). Also earlier: profile "Dog" section renamed "Basic Info". **Deferred: #40 flow-hub.**
>
> **Prior line — v83 was the DEPLOYED build** (deployed 2026-08-29; it superseded v82 — deploying v83 shipped everything from v82 **and** v83). (v82 was never deployed on its own; v83 = v82 + more, and v83 went live.)
>
> **Shipped in the v82→v83 line (now DEPLOYED):** #44 CRITICAL SW stale-cache fix (cache only same-origin shell, network-only for Google APIs) · #41 intact/unneutered alert (Profile + Calendar + Calendar search, `isIntact`/`_intactMark`) · #42 photo-link dialog saves to Dogs sheet on OK (`saveDogRow`) · #43 red outstanding-count bubble on board cards (`dogOutstandingMap`) · **#45 Feeding view**: **"🍽️ Feeding board" button on the board header** (`openFeedAll`) → one-pager, **2 dogs/row**, of every on-site dog (`_fvOnSiteDogs`) with allergies/food/med + daily-log-aligned status chips (✓/○/✗/— green/amber/red/grey) + per-dog **📋 Update log** → that dog's one-pager (`openFeedingViewForCid(cid,'all')`, big food/med, ✏️ inline-edit `saveDogRow`, tiles→`log_{cid}_{today}`, 💾 `saveFeedingLog`), **← Back** via `fvBack`/`_fvFrom` · #50 new-customer overlap message attaches each overlapped dog's photo link (`_photoViewLink`) · #51 removed the profile-hero FEED button (Feeding board is the sole entry; the board-card 🍽️ shortcut was also removed) · #34 History add-type dropdown UX · #35 CID format hardened. **Deferred: #40 flow-hub.**
> **⚠️ Live Google-Sheet dependency (from v81): a `WF_Selfie` header column is on the Bookings tab (after `WF_StaffNotes`). App reads/writes it by header name; if a selfie tick fails to persist, first check the header is spelled exactly `WF_Selfie`.**
>
> **v82 (WORKING — built + preview-verified, NOT yet deployed):** **44 CRITICAL — saved edits reverted on app re-entry**: `sw.js` was doing stale-while-revalidate on *every* GET incl. the Google Sheets API reads, so the first read after re-entry served the cached OLD sheet then refreshed in the background (next navigation showed NEW). Fixed by caching **only the same-origin app shell** and bypassing the SW (network-only) for cross-origin API reads (`new URL(req.url).origin!==self.location.origin`). *(Same bug existed in deployed v81; the v82 cache-name bump also purges the old stale cache on deploy. Real-device confirm recommended — mock can't reproduce it.)* · **41** Intact (unneutered/unspayed) alert — `isIntact(dog)` (via `_gsNeuter`; legacy `neut` fallback) + amber `_intactMark(cid)` shown on Profile (banner + gender row), Calendar (month/week/slots `_dogChip`/bars) and Calendar search (grid + "⚠️ Intact" row pill) · **42** photo-link dialog now writes straight to the Dogs sheet on OK (`savePhotoToSheet` — re-resolves row by CID from a fresh read, toast, refreshes board+To-Do) instead of the old silent fire-and-forget · **43** red outstanding-task count bubble (`.dc-badge`, top-right) on each Profiles-board dog card via `dogOutstandingMap()` (same items the To-Do "outstanding" total counts); the green LIVE badge moved to top-left. **Backlog deferred: 40 flow-hub · 34 History add-type dropdown UX · 35 non-standard CIDs (leave).**
>
> **v81 (DEPLOYED) shipped:** 38 click-to-copy dog ID (`#profId`→`copyText`) · 32 To-Do "N outstanding" moved to the title row (`#todoOutstanding`), 4 filter pills on one row · 31 Text-size/zoom control in Settings (`getZoom`/`applyZoom`/`setZoom`, `tcl_zoom`; desktop ≥768px defaults 1.25×, applied at boot) · 37 "📸 Take a selfie" To-Do — **tickable + persisted** for on-site Boarding stays (`selfieReminders`; `toggleSelfie` writes Bookings `WF_Selfie`; skips already-ticked; not counted in outstanding) · 36 colour-coded register/edit form section headers (`.rsec`, mirrors profile `.psec` palette) · 23 Analysis unified sticky year filter + All Time (occupancy summed across years). Plus the earlier v81 fixes: **39 CRITICAL booking-status-revert** (re-resolve row by booking ID from a fresh read in `saveBk` + read-back verify), 33 missing-daily-log persistence, 28 T&C version/date, 30 training-record edit.
>
> Prior line — Current version: **tcl-v81b1** · working folder was **CRM App v81** (v80 → v81). **⚠️ v79 was edited in place AFTER the user deployed it — mistake; renamed v79→v80. Going forward: bump version + a NEW folder per change batch, never edit a deployed version.** **`TO_CHANGE_LIST.md` is the authoritative running log — items 1–26 all DONE, backlog EMPTY.** (Latest v80: Staff-Training repeat reminders + wrong-dog/compat/Materials-Link fixes; item 23 Analysis unified **sticky** year filter + **All Time** with occupancy summed across all years; item 24 unified History-Trial compat options to the 6-option set.) v80 adds: folder rename + **Staff-Training repeat reminders** (`NextRepeat`/`ReminderLead` cols J/K on live sheet; To-Do "🎓 Training" filter pill + section) + fixes: wrong-dog History (name-substring → `_rowRefersToDog` CID/exact/token match), compat "no-change" on duplicate pair records (aligned display/update to latest), Staff-Training Materials-Link field. v79 contains: **17** To-Do pill filter (`_todoFilter`/`setTodoFilter`), **11** Check-dates dog typeahead (`av_dog` hidden CID + `#av_dog_results`/`pickAvDog`), **10** linked date-range (`_linkStart` on av/bm/ml), **13** create-minimal-profile from search typeahead (`quickAddDogFromSearch`), **14** daily-log med tiles auto-'na' for no-med dogs (current-date only), **18** Consent T&C version+date (live Consent cols `TCVersion`/`TCSignedDate` added; `tcl_tc_version` in Rates sheet; `getTCVersion`/`setTCVersion`). v79 = 🔴 **CID-identifier refactor (items 12/15/16)**: dog dropdowns (`bm_dog`,`av_dog`) now carry the **CID** not the name; `saveBk`/booking-modal/compat/search all resolve by CID (dupe-name safe — verified with two "Bella" dogs → correct CustomerID); compatibility parses "CID Name"/"Name - CID" `MixedWith` tokens via new `_resolveParty`/`_dogByCid`/`_parseParty`/`_bkCid` (fixes "Fight shows as not-met"; searching Maybelle now flags Roxy Fight) + age added to overlap list; History Trial summary shows the OTHER dog + breed·age·gender·neuter·weight (`_otherPartyLine`). **Backlog remaining (TO_CHANGE_LIST): 10 date-range picker · 11 dog typeahead · 13 no-profile flow · 14 daily-log med auto-na · 17 To-Do pill filter · 18 T&C version/date (latest-only).** v78 = overlap message-builder rework (owner/dog inputs; "To NEW customer" = availability reply listing overlapped dogs by breed·gender·spay-neuter·weight, no names; existing-customer owner-picker one-at-a-time; "Edit templates" link; removed standalone Copy-Availability-Reply). v77 = To-Do order Live>New>Completed (vacc/emergency no longer top) + compat model redesign (met-before colours Friends🟢/Ignore⚪/Not Good🟡/Fight🔴 + "not met before" + reference panel; fixes Fight-shows-green) + overlap list (dot left, weight, real overlap window) + 📞 emergency-contact-missing To-Do reminder + "Update staff notes" To-Do for completed bookings (live Bookings col `WF_StaffNotes` added, AY). v76 = vaccination high-priority To-Do reminder + LTV by-year (own dropdown) + All-Time + To-Do blank-row guard + "Update database (dog profile)" checklist label + overlap message builder now uses the user's authored "Overlapped" templates (auto-fills breed/gender/spay-neuter/age/month + photo link; existing-customer = one message per overlapped owner) + **🐞 FIX: widened Dogs read range `A1:BG`→`A1:CZ` (Bookings→`A1:BZ`) — the appended v66/v68/v74 cols (Sociability/Insurance/split-Emergency at BM–BQ) were beyond BG so never read → profiles showed "Emergency (old)". Verified via a new range-faithful preview harness (`_preview_harness/genboot_v76_emerg_rangefaithful.py`; the old mock ignored ranges and masked this).** v75 = overlap-workflow redesign on Check-Dates (4a month-grid overlap view · 4b compatibility risk tiers from Trial-Log · 4c/4d overlap message builder · 4e quick-add booking with minimal dog profile). v74 = insurance-doc link + emergency split cols.
>
> ✅ **LIVE GOOGLE SHEET (all done 2026-08-11/12, backups in `_sheet_backups/`):** Dogs 12-col batch appended `BF1:BQ1` (`Barking`,`RemarkAtHome`,`RemarkOutdoor`,`RemarkIndoor`,`RemarkSleeping`,`RemarkFood`,`RemarkWithDogs`,`Sociability`,`InsuranceURL`,`EmergencyName`,`EmergencyPhone`,`EmergencyRelationship`); **Bookings `WF_DatabaseUpdated` added** (grid expanded, col AX); **Emergency free-text split → 26 rows written to EmergencyName/Phone/Relationship, 20 messy/multi-contact rows left in old `Emergency`**; **8 phantom blank Bookings rows deleted** (166→158). Live sheet ID = `[live sheet ID: ask Katie]`; service-account key `[service-account key file: held by Katie, never commit]` (edit access; **no Drive quota → can't `files.copy`**, back up by local values-dump). No further live-sheet columns pending.
>
> 📌 **Open items for next chat:** **CRM App v76 is the deploy candidate** (full QA pass 2026-08-12: 13 screens clean, Alert/discount/occupancy/P&L/Analysis all verified correct). **Before deploy: delete `__preview*`/`__preview_boot.js` from the v76 folder** (regenerate for testing via `scratchpad/genboot_v76_full.py`). Running to-change list = `TO_CHANGE_LIST.md`. Verify each change in the fake-data preview (see memory `preview-with-fake-data`). Finding B (old-booking tasks accumulate) = **WON'T DO** per user. Reply to this user in **Cantonese**.
>
> ⏮ earlier: tcl-v72b1 · CRM App v72 = auto-check gate first pass (`if(today<ed)return false`) + "Sociability with dogs" rename (Intro→Extro removed). ·
> ⏮ earlier: tcl-v71b1 · latest folder: CRM App v71 · v71 = sticky To-Do header + Today's-Board date inline (same size) + in-app version number (`#appVer` from footer) + Review #4: old bugs #3/#5/#6 verified fixed with test data (discount reconciles £76−30%→−£23/£53; buggy `calcQ` is dead code, 0 callers). Same live-sheet cols as v68 (WF_DatabaseUpdated, Sociability). ·
> ⏮ earlier: tcl-v70b1 · latest folder: CRM App v70 · v70 = To-Do redesign (dog photo + breed·age; per-booking 🆕/🔴/✅ status emoji; removed 🟠/⚪ + phase sub-headers; missing-log dates are tap-to-add-log buttons). Same live-sheet cols as v68 (WF_DatabaseUpdated, Sociability). ·
> ⏮ earlier: tcl-v69b2 · latest folder: CRM App v69 · v69 = calendar NEW badge → prefix (survives long-name truncation); To-Do ended-booking declutter (review/logs only, no "Finish checklist"); daily-logs WF key fix; "Current & upcoming" label; verified older bugs #3/#5/#6 already fixed. Same live-sheet cols as v68 (WF_DatabaseUpdated, Sociability). ·
> ⏮ earlier: tcl-v68b1 · latest folder: CRM App v68 · v68 = checklist redesign (3 phase groups + progress bar + tappable rows + new step list) + To-Do New/Live/Completed counter & tick-inline + Sociability level + profile header re-layout + Activities LOCATION label removed. Needs live-sheet cols: Bookings→`WF_DatabaseUpdated`, Dogs→`Sociability` (both rightmost). ·
> ⏮ earlier: tcl-v67b1 · latest folder: CRM App v67 · v67 = Activities-page redesign DONE & verified (chip filters + Category/Weather removed + Location 4-way + per-activity "+ log"). v66 = Staff-Remark restructure + "Edit Staff Notes" quick editor + checklist patch (finalpay auto-tick, To-Do ✏️→Checklist tab). · v61 = orange/yellow review flags (visible save-failures via toast, last-synced indicator, fewer blocking alerts) + colour-coded emoji-led dog profile + calendar rework (3-Day→Hour resource grid, 🔎 date-search button, Dates tab removed) + Activities "Paid dog field" + P&L monthly averages + Analysis per-report filter alignment (Fully-Paid-only where specified) with a filter note on every report. All verified in fake-data preview. Backlog empty.

### v74b1 — Insurance-doc link + split emergency contact (name/phone/relationship) with WhatsApp (2026-08-11)
- **4 new Dogs-sheet columns (appended RIGHT — user must add to the live Dogs sheet, no reorder):** `InsuranceURL`, `EmergencyName`, `EmergencyPhone`, `EmergencyRelationship`. Added to `doCreateSheet` Dogs header, `mapDog` (`insUrl`/`emergName`/`emergPhone`/`emergRel`), `dogToFieldMap`, registerDog `fieldMap`.
- **Register/edit form:** the single "Emergency Contact" input replaced by **Emergency contact name + Emergency relationship + Emergency phone** (`reg_emerg_name`/`reg_emerg_rel`/`reg_emerg_phone` type=tel); new **Insurance document (Google Drive link)** field `reg_ins_url` under Insurance. Wired into openEditProf + duplicateDog loads (replaced `reg_emergency`) and startReg clear.
- **Profile Owners & Contacts:** shows Emergency name / Emergency phone (as **WhatsApp `waLink`** like owner phones — `EmergencyPhone` saved via `sheetPhone` so the +country code survives) / Emergency relationship, and **Insurance document → "View document 📄"** link (`gdriveDirect(insUrl)`). Legacy combined `Emergency` value still shows (labelled "Emergency (old)") only when the new name+phone are both blank — graceful migration.
- Verified in preview with test data (Molly: [contact name redacted] · [phone redacted] · Sister · insurance Drive link): profile renders all 4, phone is a `wa.me/[phone redacted]` link, insurance shows "View document", edit-form round-trips all 4.

### v71–v73 — sticky To-Do header, board date, version, auto-check gate, Sociability rename + QA pass (2026-08-11)
- **Sticky To-Do header** (`index.html` sc-todo): title + "Pending actions…" + the `#todoCounter` (N outstanding · New/Live/Completed) wrapped in `position:sticky;top:0;z-index:6`. Counter moved to `#todoCounter` (rendered in both empty + non-empty states). Verified: scrolled 500px, header stays pinned.
- **Today's Board date inline** — `#boardDate` now sits next to "Today's Board" at the same size (`· Tue, 11 Aug 2026`), no smaller sub-line.
- **App version in header** — `#appVer` next to "THE CUDDLY LANE" reads the footer's `tcl-vXX` at boot (shows e.g. `v73b1`).
- **To-Do redesign** (v70): dog header = avatar + name + breed·age (small); removed 🟠/⚪ + Upcoming/Past sub-headers; each booking row prefixed with 🆕/🔴/✅ status emoji. Missing-logs now has "+date" quick-add buttons (`todoAddLog`).
- **Checklist auto-check gate** (v72→v73b2): `wfAutoLogs` + `wfAutoCompat` `return false` when **`today <= ed`** (was `< ed`) — "Daily logs completed" auto-ticks ONLY once **all service days have passed** (today > ed) AND every day sd..ed is logged; not mid-service, **not even on the last day itself**. If all days passed but a log is missing → no auto-tick, and the missing-log to-do shows it. Verified v73b2: mid-service=false, last-day-today=false, ended+allLogged=true, ended+1missing=false. Bullet-1 (per user): missing PAST-day logs during an ongoing service already show via `computePendingActions` (endD=yesterday during service) — verified 08-10 shown, today 08-11 excluded.
- **Review #1 (ended→wrap-up only):** `bkWfPendingItems` returns only review tasks for ended bookings; removed the "Finish checklist" nag. Review #2 (logs key `logs`→`dailyLogs`) + NEW-dog **dark-orange name** (no badge) also in v69/v70.
- **Sociability → "Sociability with dogs"**, removed "Intro→Extro" (profile + staff-notes modal + register form).
- **🔎 QA pass with test data (v73, 2026-08-11):** all screens render with **no console/render errors, no NaN/undefined/Invalid Date**. Verified: discount reconciles (£190−30%→shown £57, total £133), booking-edit preserves CustomerID, occupancy correct, version/date/sticky all render.
  - **Finding A — ✅ DONE v73b3.** Deleted the dead `calcQ()` + `onQSvc()` (old single-service quote calc with the unrounded discount); the live quote uses `calcMultiQ`. Verified: `calcQ` undefined, `calcMultiQ` still returns £133 for the 30%-discount case.
  - **Finding B — WON'T DO (user decision 2026-08-11):** old-booking review + missing-log tasks stay in the To-Do until manually cleared — **no age cap** (user wants to keep them visible until dealt with).

### v66b1 — Staff-Remark restructure (DONE) + Activities redesign (PENDING) (CRM App v66, from v65b1)
- **Dog-profile "Staff Remark" section — DONE & verified.** Profile "Dog" section no longer shows Nervous/Sep.anxiety/Jogging; a new **⭐ Staff Remarks** section (`buildSummary`) now holds **Nervous level · Sep. anxiety · Jogging suitability · Barking level** (new) + six structured remarks **At home · Outdoor · Indoor · Sleeping pattern · Food · With other dogs** + a General remark (old `Remarks` kept). New register/edit form: a **Barking level (1–5)** slider (`reg_barking` + `updBarkBar`, red at ≥4) after Jogging, and 6 remark textareas under a "Staff Remarks" form section. Wired through `mapDog` (`barking`,`rmHome`,`rmOut`,`rmIn`,`rmSleep`,`rmFood`,`rmDogs`), `dogToFieldMap`, register `fieldMap`, `openEditProf` (load), `startReg` (clear). Verified in preview: Dog section keys = Name/Breed/Birthday/Age/Gender only; Staff Remarks shows all 10 keys; edit form Barking=4 + remarks loaded.
  - **⚠️ USER ACTION (live sheet):** append these **7 new columns to the RIGHT** of the Dogs sheet (never reorder existing): `Barking, RemarkAtHome, RemarkOutdoor, RemarkIndoor, RemarkSleeping, RemarkFood, RemarkWithDogs`. App maps by header name, so until they exist the fields read blank and writes are dropped — no crash. `doCreateSheet` header already includes them for fresh sheets.
- **Activities-page redesign — STILL TO DO** in this same v66 folder (chip filters, Location Home/Garden/Indoor/Outdoor via repurposed `IndoorOutdoor`, remove Category, per-activity "+ log"). See the confirmed spec under "📋 NEXT UPDATE".

### v70b1 — To-Do list redesign (CRM App v70, from v69b2)
- **Dog header now identifies the dog:** profile photo (`resolvePhotoUrl`, 🐶 fallback) on the left + **name + breed · age** (small grey print) on the right. Removed the 🟠/⚪ priority emoji.
- **Removed the "Current & upcoming" / "Past" phase sub-headers.** A dog's bookings render in one list (soonest upcoming first, then most recent past).
- **Per-booking status emoji on the LEFT** of each booking row (`bkStatusEmoji`): 🆕 upcoming (New, sd>today) · 🔴 in service (Live) · ✅ ended (Completed, ed<today) — matches the counter pills.
- **Missing daily logs are now tap-to-add:** each missing date is a `+ DD/MM/YYYY` button → new `todoAddLog(cid,date)` sets `curDog` and opens the existing past-log editor (`openAddPastLog`). Verified: opens the editModal with log tiles for that date.

### v69b1 — NEW-badge redisplay + review fixes #1/#2/#3 + verified #3/#5/#6 (CRM App v69, from v68b1)
- **Calendar new-dog cue = dark-orange name (v69b2, user's preferred fix).** Instead of a NEW badge (took horizontal space and cramped long names), `_dogChip` now colours **new dogs' names dark orange + bold (`--cn`)** while returning dogs stay blue — zero extra width, so names aren't squeezed. Legend: "orange name = new dog". (Long names like "Maybelle-Rose" can still truncate to fit the narrow month cell — full names are seen by tapping the day → Hour view; a fuller month-layout rethink (heatmap / agenda) was discussed and deferred.)
- **Review #1 — To-Do ended-booking declutter.** `bkWfPendingItems`: **ended bookings (ed<today) now only surface REVIEW tasks** (request/log review); all pre-arrival/setup/reminder steps are suppressed once the service is over. Removed the "Finish checklist → mark Completed" nag from `renderPendingPanel` + `updatePendingBadge`. Result in mock: outstanding **121→46**, Completed bucket **94→15**. (Missing daily logs still surface separately.)
- **Review #2 — daily-logs WF key fix.** Renamed the step key `logs`→`dailyLogs` (matches the stored `WF_DailyLogs`/`bk.wf.dailyLogs`) in `WF_STEPS`, `wfStepValue`, and the renderWfChecklist auto-tag — so a manual tick of "Daily logs completed" now persists instead of reverting to the auto value.
- **Review #3 — label** "Upcoming (soonest first)" → **"Current & upcoming (soonest first)"** (the group includes in-service bookings).
- **Review #4 — older bugs re-verified in current code (NO fix needed, all already implemented):**
  - **#3 discount rounding — FIXED:** `calcMultiQ` (~1224) computes `subtotal=roundGBP(total)`, `finalTotal=roundGBP(subtotal×(1−disc%))`, shown discount `= subtotal−finalTotal`, so line + total reconcile (e.g. £44 −30% → shown −£13, total £31). ✓
  - **#5 friendliness confirm — FIXED:** `logCompatResult` (~1695) opens `confirm(...)` before writing. ✓
  - **#6 compat one-record-per-pair — FIXED:** `logCompatResult` (~1705) matches the pair in EITHER direction within the overlap period → `updateRow`s the one record (keeps its direction), else appends one; no reverse duplicate. ✓

### v68b1 — Checklist redesign + To-Do counter + Sociability + profile header + Activities label (CRM App v68, from v67b1)
- **Checklist rebuilt** (`WF_STEPS` + `WF_GRP`): 3 lifecycle groups — **Before arrival** (whatsapp, docs&consent [merged docsReq], docsReceived, consentSigned, **dbUpdated=NEW**, packingList, finalpay, dropoff), **During service** (pickup, logs, compat), **After service** (reviewReq, review). Old `consentSent` step dropped; During-service dropoff duplicate removed. `renderWfChecklist` = **progress bar + grouped, full-width tappable rows** (tap toggles) with green fill/strikethrough when done + (auto) tag.
- **`bkWfPendingItems` timing:** setup steps show once **committed** (status ≠ Quoted/Cancelled, was Prepaid-only); packing list **7 days** before (was 14); finalpay/dropoff 48h; pickup ed-1; reviewReq ed+1. finalpay stays auto-satisfied for Fully Paid.
- **New `WF_DatabaseUpdated`** column: added to `doCreateSheet` BK header (rightmost), `mapBk` (`dbUpdated`), `bkFieldMap`. **User must add this column to the live Bookings sheet (rightmost).**
- **To-Do (`renderPendingPanel`):** header shows **`N outstanding` + 🆕 New / 🔴 Live / ✅ Completed** pills (bucketed by booking timing: New=sd>today, Live=in service, Completed=ended<today). Each task is now an **inline checkbox — tick straight from the To-Do** via new `quickToggleWf(bkId,bkRi,key)` (resolves the booking directly, no modal). Verified: tick decrements the count and removes the task.
- **Sociability (Introvert↔Extrovert, 1–5)** staff-note level: `sn_socia`/`reg_socia` sliders + `updSociaBar` + `mapDog`(`socia`)/`dogToFieldMap`/registerDog/openStaffNotes/saveStaffNotes/buildProfInfo (purple bar "Intro→Extro") + `doCreateSheet` Dogs header `Sociability` (rightmost). **User must add `Sociability` to the live Dogs sheet (rightmost).**
- **Profile header re-layout:** photo LEFT, name/breed/weight/age/CustomerID RIGHT (beside photo); **Copy URL button removed**; tapping the photo now **pre-fills the prompt with the existing Drive link** (`promptGdriveUrl` shows `curDog.photoUrl`).
- **Activities:** removed the "LOCATION" facet label so the 4 location chips fit one row.
- Verified all in preview with mock data (today 2026-08-09).

#### 🔎 Overall app review — findings to consider before deploy (2026-08-09)
1. **🟠 To-Do "Completed/ended" bucket accumulates forever.** `computePendingActions` surfaces EVERY ended booking whose checklist isn't fully done — so historical bookings (whose pre-arrival steps were never ticked) pile up indefinitely (mock showed **Completed 94**). Over time the To-Do becomes noisy/unusable. **Recommend:** for ended bookings, only surface *wrap-up* tasks (review / mark completed), OR cap "Completed" to bookings ended within ~30 days, OR add a "mark all older bookings done/archived" action.
2. **🟡 "Daily logs completed" manual tick doesn't persist.** `wfStepValue('logs')` reads `sv.logs`, but `bkFieldMap` writes `WF_DailyLogs:wf.dailyLogs` — so a manual tick (`bk.wf.logs`) is lost on reload (auto-computed value is used anyway). Low impact; fix by aligning the key to `dailyLogs`.
3. **🟡 To-Do "Upcoming (soonest first)" sub-header** also covers in-service (Live) bookings (`up` = ed≥today). Cosmetic relabel ("Current & upcoming").
4. **🟡 Older documented bugs still unverified in current code:** #3 discount rounding, #5 friendliness confirm dialog, #6 compatibility one-record-per-pair — worth a verification pass before deploy.

### v67b1 — Activities page redesign (CRM App v67, from v66b2) — spec fully delivered & verified
- **Chip-group filters** replace the category pill row + dropdowns + number inputs. Facets: **Location** (Home/Garden/Indoor/Outdoor, stored in `a.io`), **Energy** (Low/Medium/High), **Cost** (Paid/Free), **Duration** (≤30/≤1h/≤2h/>2h), **Travel** (<15/≤30/≤1h/>1h). State in `_actF`; `toggleActChip(btn,single)` — loc/energy/cost multi-select OR, dur/travel single-select caps; `clearActFilters()`; live **`N / M match`** count. New `.af-grp/.af-lbl/.af-chip` CSS. Verified: within-facet OR, across-facet AND, caps, clear all all correct (`<15` is strict).
- **Category + Weather removed** from the add/edit form; the old Indoor/Outdoor select became the 4-way **Location** (`act_io`). `saveAct` writes `cat:''`/`weather:''` (Activities-sheet Category/Weather columns kept but unused — leave blank). Energy options simplified to Low/Medium/High (filter also normalises legacy "Low Energy").
- **Per-activity "+ log" button** on each card → `#actLogModal`: pick ≥1 dog (chip toggles, searchable) + date (default today) + optional Duration(prefilled)/Staff/Notes; **"↩ Fill today's on-site dogs"** pre-selects boarding+day-care occupants (editable before save). `saveActLog` appends one `Activity-Log` row per dog and updates `actLogs` so the card's "last done" refreshes. Verified: fill→6 on-site, save 2 dogs→2 rows, card shows the date.
- **Kept:** Show all matches / 🎲 Surprise me / Sort (incl. Least recently done). Version **tcl-v67b1**.

### v66 — "Edit Staff Notes" quick editor (this session now owns v66; user chose to consolidate to one session)
- **Two edit options on the profile:** **✏️ Edit Full Profile** (existing `openEditProf`) and new **📝 Edit Staff Notes** (`openStaffNotes`). Duplicate button moved to its own row.
- **`openStaffNotes()` / `saveStaffNotes()`** (`app.js`, after `updBarkBar`) + a `#staffNotesModal` (`index.html`, after `editModal`): a focused modal to edit ONLY the Staff Remarks section — the 4 levels (nervous/anxiety/jogging/barking, `sn_*` range inputs with live readouts) + 6 remark textareas + general. Save resolves the real Dogs-sheet row by CID (row-shift safe), `updateRow`s the full `dogToFieldMap(curDog)` (so untouched columns are preserved), updates `allDogs`, and re-renders via `buildProfInfo(curDog)` (NOT buildSummary — buildProfInfo is what writes `#profInfoBody`). Verified in preview: open → populated from dog; change barking+food → save → profile Staff Remarks reflects it.
- **NEXT (this session, v66):** the **Activities-page redesign** (spec already confirmed in the NEXT UPDATE section) — still to build in this same folder.

### v66 checklist patch (this session; alongside the parallel Staff-Remark work in the same v66 folder)
- **Final-payment reminder auto-satisfied for settled bookings.** `wfStepValue(bk,'finalpay')` now returns true when `bk.status` ∈ {Fully Paid, Credit, Completed} (unless already ticked). So a Fully Paid booking no longer shows "Send final payment reminder" in the To-Do checklist, and it can reach "all done". Unsettled (Booked/Prepaid) bookings still require it. Verified in preview (Molly Fully Paid → not pending; Hank Prepaid → still pending).
- **To-Do ✏️ opens the booking's Checklist tab.** `openBkModal` gained a 4th arg `tab=1`; the To-Do pending row now calls `openBkModal(id,false,ri,2)` so tapping ✏️ lands on the Checklist tab (tab 2) instead of About. Verified.
- **Checklist logic reference (answer to user Q):** WF = 13-step `WF_STEPS`, stored in Bookings `WF_*` columns → `bk.wf`. `wfStepValue` marks a step done if its column is truthy; only `logs` (all daily logs present via `wfAutoLogs`), `compat` (`wfAutoCompat`), `review` (done/na), and now `finalpay` (settled) are auto-computed — everything else is manual. `bkWfPendingItems` gates which steps surface by timing (Prepaid→intro steps; ≤14d→packing; ≤2d→finalpay+dropoff; ≤1d to end→pickup; after end→review). Version bumped to **tcl-v66b2**.

### v65b1 — Hour-view vertical names + Month day→Hour navigation (CRM App v65, from v64b1)
- **Hour view — dog names now read vertically (bottom→top).** Each bar's name span uses `writing-mode:vertical-rl;transform:rotate(180deg)` (const `vnm` in `_calSlotsHtml`), so columns can be narrow. Column min width dropped 52px→30px (min-width `40+nCol*34`), bars centre their content. Result: a busy day (5 boarders + 2 overbooked + 1 walk = 7 columns) fits on a mobile screen with no horizontal scroll. Verified in preview.
- **Month view — tapping a day jumps to that day's Hour view.** Day cells now call new `openDayHour(ds)` (`_calAnchor=ds;_calView='slots';renderCalendar()`) instead of `selCalDay`. Verified with a real DOM click on 2026-08-07 → Hour view for that day.
- **Month view — day-detail summary panel removed.** Deleted the `#calDayDetail` panel, the `selCalDay` function, its call in `renderCalendar`, and the now-unused `_calDayDetailHtml` function. Footer hint → "tap a day → hour view".
- **Confirmed (no change needed):** day-care and boarding intentionally share the same 4 places (they compete for space), so the Hour view's overbook counting stays as-is (per user).

### v64b1 — LTV "no upcoming" removed + Hour view merge/overbook/colour (CRM App v64, from v63b1)
- **LTV drops "no upcoming".** Analysis → Customer LTV row footer (`app.js` ~2182) no longer prints "no upcoming" when a customer has no future booking — the else branch is now `''`. "next: <date>" still shows when there is a future booking. Verified in preview (no "no upcoming" text present).
- **Hour view — merged cells (name shown once).** `_calSlotsHtml` (~2005) previously re-rendered the dog's name in every hour row (e.g. "Obi" repeated down the column). Now each booking is ONE cell spanning its hours via `grid-row: start/end` (new `rowSpan()` helper), name shown once at the top of the bar.
- **Hour view — overbooked dogs shown by name.** Instead of one "⚠ Over" column showing a count ("1"), each overbooked lane (beyond #4) now gets its own **⚠ column showing the dog's name** in red. Verified with 5 concurrent boarders + 1 daycare → #1–#4 + two ⚠ columns (Bertie, Oscar).
- **Hour view — softer block colours.** Replaced the heavy full-saturation solid fills (blue/orange/red, white text) with **light tints + dark text + a coloured left accent**: board = `--bll` blue / daycare = `--orxl` orange / overbooked = `--rdl` red / visits = `--pul` purple. Names top-aligned. (User said the saturated blocks "looked quite bad".)

### v63b1 — Photo edit bug fix + 3 small enhancements (CRM App v63, from v62b1)
- **🐞 Wrong photo on Edit Profile (fixed).** `openEditProf` (`app.js` ~938) set the edit photo circle only when the dog HAD a `photoUrl` (`if(p){…}` with no `else`), so editing a dog **without** a photo left the *previously-edited* dog's image lingering in `regPhotoImg` (reported: Reggie, no photo, showed a white Bichon on the edit page). Added an `else` that resets `regPhotoImg` (src cleared, hidden) + restores the `+` emoji + clears `_pd`, matching `startReg`. Verified in preview: seeded a stale image, opened edit for a no-photo dog → circle reset to `+`.
- **Quote tab emoji 🧮 → 🔢** (`SECTIONS.customers`, `app.js` ~193).
- **Dogs board search now matches breed** (`renderBoard` ~526 adds `||(d.breed||'').includes(q)`); placeholder → "Search dog name, breed or ID…". Verified: "husky"→Hank, "poo"→Dora.
- **Removed photo helper text + Drive-URL CTAs** — dropped "Tap circle to add photo" + the "🔗 Drive URL" buttons on both the register/edit form and the profile hero (`index.html`); tapping the photo circle still opens the paste-link prompt (added a `title` tooltip). Profile keeps the "📋 Copy URL" button.

### v62b1 — todayStr() uses local date, not UTC (CRM App v62, from v61b1)
- **`todayStr()` (`app.js:4`) now builds the date from LOCAL components** (`getFullYear`/`getMonth`/`getDate`) instead of `new Date().toISOString()` (UTC). Under Europe/London BST (UTC+1), between local 00:00–00:59 the UTC date was still the previous day, so the board "today", calendar/Hour anchor, pending-actions and occupancy could sit a day behind the wall clock. Verified in preview: at a simulated local Thu 6 Aug 00:30 BST, new=2026-08-06 (correct) vs old UTC=2026-08-05. The other `new Date().toISOString()` uses are sheet `UpdatedAt` audit timestamps (kept as UTC); `Date.now()` uses are timers.

### v61b1 — Orange/yellow review flags + profile readability (CRM App v61, from v60b1)
- **🟠 Silent save failures now surface.** Added a non-blocking `toast(msg,type)` helper (`app.js` top; `.toast`/`.toast-wrap` CSS + `#toastWrap` in `index.html`). `saveHolRangesToSheet` used to swallow errors in an empty catch — now it `toast('… local only','err')` on failure and `toast('… saved','ok')` on success, so a failed holiday write to the sheet is visible instead of a silent cross-device inconsistency.
- **🟡 "Last synced" indicator.** `refreshBoard` stamps `_lastSync=Date.now()` on success; `#syncInfo` span in the header shows "Synced just now / Nm ago / Nh ago", refreshed every 60s (`updateSyncInfo`). Staff can see how fresh the on-screen data is.
- **🟡 Fewer blocking alerts.** `createBookingsFromQuote` success now uses `toast(...,'ok')` instead of `alert()`. (Destructive typed-confirm dialogs kept as-is.) Toast helper is in place for converting more alerts later.
- **🟡 Cost table mobile width:** no change needed — the table is already inside `.tw` (`overflow-x:auto`), so it scrolls horizontally on phones.
- **📋 Dog profile redesigned for readability/navigation.** `buildProfInfo` sections were all identical tiny orange `.isec` headers → hard to scan. Now each section is a colour-coded card (`.psec`, coloured left border + emoji header via `--sc`): 🐾 Dog (orange), 🩺 Food & Health (red), 🦴 Behaviour & Routine (honey), 📝 Notes (grey), ⭐ Staff Remarks (caramel), 📞 Owners & Contacts (blue), 🆔 Identifiers (grey). On-brand warm palette led + semantic red/blue accents. Empty optional sections (Notes/Remarks) still auto-hide. `.isec` CSS left in place but now unused.
- **📅 Calendar: removed 3-Day; added "Hour" view** (`_calSlotsHtml`) — **places = COLUMNS (#1–#4), hours = ROWS** (06:00–21:00). Boarding=blue / daycare=orange cells; a dog fills its place column down the hours it's present (lane assignment identical to the week grid). Two extra columns appear **only when that day has data**: **⚠ Over** (count of dogs beyond the 4 places per hour) and **Other** (walk/drop-in/taxi/training dogs at their hour). Overnight-baseline note above. Button label "Hour"; `calShift` steps ±1 day in this view. Helpers `_minOf`/`_slotPresent` (`_slotDogs` now unused). NOTE: this replaced an earlier horizontal-scroll 30-min grid per user feedback (they wanted the transposed layout).
- **📅 Calendar: 🔎 date-search button** in the control row opens `sc-checkdates` as a pushed screen (Back button); **"Dates" sub-tab removed** from `SECTIONS.dogs` (still reachable via 🔎).
- **🎯 Activities: new category "Paid dog field"** added at the top of the `act_cat` `<select>`.
- **📈 P&L: monthly averages** — Avg Cash In / Avg Cost / Avg Profit tiles under the KPI cards; `updatePL` divides the year totals by `activeMonths` (months with any cash-in or cost) + a note.

### Fake-data preview harness (verify before confirming — see memory `preview-with-fake-data`)
- `CRM App/_preview_harness/genboot.py` + `throwaway.pem` write `__preview_boot.js` (mock `fetch` + fake dogs/bookings/costs + throwaway RSA key, skips PIN — never the live sheet) into a version folder. Then create `__preview.html` (index.html copy with the boot `<script>` before `app.js`), serve the folder (`python3 -m http.server 8177`), open `/__preview.html`. **Delete both `__preview*` files before shipping.** SW is cache-first — if a reload shows stale code, unregister service workers + clear caches first.

### ✅ Analysis per-report status-filter alignment (done v61b1, verified in preview)
User chose "align to Fully-Paid-only + add notes". `renderAnalysis` (~app.js:2045): kept `paid`/`active`, added `fpBks=bookings.filter(b=>b.status==='Fully Paid'&&…yr)`.
- **Cash-in (unchanged, `yBks`+`actualRev`):** Revenue by Service, Service Type revenue share. Note: "💰 Cash in — Fully Paid + Prepaid deposits (+ Credit/Completed)".
- **Fully-Paid-only (switched to `fpBks`):** Bookings Count & AOV, Rover vs Direct, Repeat vs New (both `firstBk` filter + loop), Breed distribution, Dog age at booking, Average stay length (`b.status==='Fully Paid'`). Note: "✅ Fully Paid bookings only".
- **Exclude quoted & cancelled (`active`):** Occupancy by day, Occupancy by places (already `active`); Customer LTV switched `paid`→`active` (ltvMap + nextBk). Note: "📅 Excludes quoted & cancelled".
- Notes are static italic lines inserted under each report heading in `index.html`.
- Verified: mock with mixed statuses → Service-share total £8414.80 (cash-in, incl a £66 Prepaid deposit) vs Bookings-Count revenue £8348.80 (Fully-Paid-only) — the £66 difference reconciles.

### v60b1 — Review red-flag fixes + Payment-link visibility (CRM App v60, from v59b3)
- **🔴 Cost delete now syncs to the sheet.** The cost table's ✕ used to only `costs.splice()` locally, so a deleted cost reappeared on the next Sync (`saveCosts` only updates rows with a `.ri` and appends new ones — never clears). New `deleteCostRow(i)` (`app.js` ~1774): confirms, then `clearRow(TABS.COSTS, c.ri)` for saved rows (unsaved `ri=null` rows just drop), then splice + `updatePL`. Also the cost **loader** (`refreshBoard` ~434) now `.filter(c=>c.date||c.notes||c.amount)` so cleared/blank sheet rows don't load back as empty costs (map runs before filter so `.ri` stays = real sheet row).
- **🔴 Edit-booking preserves the original CustomerID.** `saveBk` (~1710) used to re-derive `customerId` from the dog **name** on every save, so two same-name dogs could get a booking reassigned to the wrong CID. Now: if editing and the dog wasn't changed (`existingBk.dog===dog`), keep `existingBk.customerId`; only re-derive from the dropdown when the dog was actually changed.
- **🔴 Copying a quote no longer writes Quoted rows to the Bookings sheet.** Removed the `markBookingsQuotedFromQuote()` call from `genQuote('quote')` and deleted the function. It appended a Quoted booking on every quote-copy when no exact sd+ed match existed → duplicate/clutter rows in Bookings (the mechanism behind HoHo-style dups). Bookings are now created only via the explicit **Create booking(s) from quote** button or **Add Booking**. (If auto-flagging quoted dogs on the calendar is wanted back, add it as an explicit button — noted for user.)
- **Payment-link block is now Payment-category-only.** The "Payment link & reference" panel (`index.html` — wrapper now `id="paySettingsWrap"`, default `display:none`) shows only when the 💳 Payment category chip is selected; `setTplCat` (`app.js`) toggles it (`cat==='Payment'?block:none`).

### v59b3 — Customer LTV "last / next" date fix
- **Bug:** in the Analysis → Customer LTV list, `last` took the max end-date across **all** bookings incl. future ones, so a future booking (e.g. Skye 2027-01-09) showed as "last" — later than "next".
- **Fix (`app.js` #11 LTV block):** `last` now only counts bookings that have already started (`sd <= today`), so it can never be a future date. Display shows `last` only when a past booking exists and `next` only when a future booking exists — so a single future booking shows just `next`, a single past booking shows just `last`. "no upcoming" shows only for repeat customers (count>1) with no future booking.

### v59b2 — Sync button now re-renders the new screens
- The Sync button (`refreshBoard`) already re-pulls rates/holidays/daily-log (synced in `refreshBoard`). Extended `syncCurrentScreen()` so after a sync the **current** screen actually redraws with the fresh data: added `sc-rates`→`loadQSettings`, `sc-holidays`→`renderHolYrBtns` (previously only the cache updated, not the on-screen fields), plus `sc-calendar`/`sc-analysis`/`sc-todo`/`sc-checkdates` for completeness.

### v59b1 — daily-log / holidays / rates now Google-Sheet-backed (CRM App v59, from v58b1)
- **Rates + holiday ranges** stored in the **Rates sheet** (rows `tcl_rates` / `tcl_hol_ranges`, JSON). New `syncSettingsFromSheet()` reads both into the localStorage cache on every `refreshBoard` (sync) so pricing is consistent across devices; `saveRates` already writes the sheet; `addHolRange`/`removeHolRange` now call `saveHolRangesToSheet()`. `getRates`/`getHolRanges` still read the (now-fresh) cache.
- **Daily-log** now reads the latest **saved** log from the sheet: `refreshBoard` keeps full `dailyLogRows` in memory; `svFromSheet(cid,date)` maps sheet values → tile states (`parseState`); `buildTodayLog` loads sheet-first (falls back to local working copy); `saveLog` writes the sheet AND updates the in-memory `dailyLogRows`/`dailyLogSet` so a re-open shows the just-saved state. So all staff see each other's saved ticks. (Trade-off: opening today's log adopts the last *saved* sheet state — unsaved local ticks from a prior un-saved session are replaced. Credentials + PIN remain local.)

### v58b1 — Bug-fix batch (CRM App v58, from v57b1)
- **#2 edit creates new** → `openBkModal` now resolves the booking via `bkByRef(editId,editRi)` (ri-first, unique) so `bm_ridx` is always set → edits `updateRow` the right row (never append). `saveBk` already throws rather than appends when editing without a row.
- **#3 discount rounding** → shown discount = `subtotal − roundGBP(subtotal×(1−disc%))`, so `final = subtotal − shownDiscount` reconciles (e.g. £44 −30% → −£13, total £31). (Dead `calcQ` copy left.)
- **#4 Alert badge** → card `hasAlert` now tests med + medSchedule + allergies with the same skip set (''/no/none/n/a/na/-).
- **#5 friendliness confirm** → `logCompatResult` opens a `confirm()` before writing.
- **#6 compat one-record-per-pair** → `logCompatResult` + `renderOverlapCheck` match the pair **either direction** (`{cidA,cidB}` via the CID token in `MixedWith`) within the period; edit `updateRow`s the existing record (keeps its direction), no reverse duplicate.
- **#7 occupancy inclusive** → occupancy-by-day (#9) + by-places (#10) boarding loops `while(d<end)`→`while(d<=end)` to match the calendar's inclusive presence (Aug → 31/31 = 100%); labels "nights"→"days present".
- **#1 quote-dup** was already cid-based in v57 (only appends when no matching booking; never edits a booking that has a status) — no code change needed; existing live dup rows are data-only.
- Sub-tab **"Check Dates"→"Dates"**, **Rates+Holidays merged** into one Rates screen, and **To-Do emoji tint** (🟠 upcoming / ⚪ past) were already present in v57.
- **Photo storage removed → Drive-URL only (DONE).** Deleted `compressPhoto`/`trigPh`/`handlePh`/`handleRegPh`/`syncPhotoToSheet`, the Rates-sheet `photo_` sync, and all `dog_photo_` localStorage. `resolvePhotoUrl` reads `dog.photoUrl` only; the photo circles now call `promptGdriveUrl(...)` (paste a Drive link); a profile Drive URL saves to the dog's Dogs-sheet `PhotoURL` row (`updateRow(TABS.DOGS, rowIdx, …)`) so it's consistent across devices. **Removed feature:** in-app photo *capture* (no Drive upload target) — staff paste a Drive share link instead. File `<input type=file>` elements removed.
- **BACKLOG (deferred by user):** move `log_<cid>_<date>` (daily-log), `tcl_hol_ranges`, `tcl_rates` to Google-Sheet-backed (save→writes sheet, smooth UX). Credentials + `tcl_pin` MUST stay local. See the Local-storage audit item below for the full inventory.

---

## ⏭️ OUTSTANDING — requests & open bugs
> **UPDATE (v58b1, CRM App v58):** Bugs #1–#7 + the 3 sub-tab/To-Do requests are **DONE** (see "### v58b1" below). **Only 2 items remain:** remove local photo storage, and move daily-log/holidays/rates to Google-Sheet-backed (save→writes sheet). The bug list below is kept for reference. Per user: **do NOT touch the live sheet** (code only) — existing HoHo/compat duplicate rows stay for manual cleanup.

### 📋 NEXT UPDATE — planned (not yet built)

#### 🆕 Enhancement batch (added 2026-08-09 pm) — ✅ ALL DONE in v71b1 (verified in preview)
- ✅ Sticky To-Do header — title+subtitle+counter in a `position:sticky;top:0` block; counter now renders into `#todoCounter` (in the sticky head) instead of prepending to `#pending_results`. Verified pinned at scrollTop 600.
- ✅ Today's Board date inline, same size — `boardDate` span now sits inside `.brd-t` (17px, lighter weight): "Today's Board · Mon, 10 Aug 2026" (short format).
- ✅ App version in-app — `#appVer` span next to the header logo, auto-filled from `#verFooter` (`tcl-vXX` → "v71b1"); only the footer + `sw.js` CACHE need bumping.
- ✅ **Review #4 — old bugs verified with test data (all already fixed):** #3 discount rounding — live `calcMultiQ` reconciles (2 nights £76 −30% → "-£23.00", total £53); the buggy copy is in `calcQ()` which has **0 callers = dead code** (safe to delete later). #5 friendliness confirm — `logCompatResult` opens `confirm()` before writing. #6 compat one-record — `renderOverlapCheck` matches the pair either direction (line ~1686), edit updates the existing row.

<details><summary>original spec (done)</summary>

1. **Sticky To-Do header.** The To-Do screen's top block — "📋 To-Do" title + "Pending actions — tap an item…" subtitle + the "N outstanding · 🆕 New · 🔴 Live · ✅ Completed" counter row — should **stick to the top when scrolling** so the counts stay visible. (`sc-todo` screen; make that header block `position:sticky;top:0` with a solid background + z-index, or move it out of the scroll container.)
2. **Today's Board — date same size, inline.** On the Dogs home board, show **today's date NEXT TO the "Today's Board" heading, in the SAME font size** (not the current smaller sub-line below). Find the board title (`renderBoard` / the `#sc-board` heading) and put the date inline with the title at the same size.
3. **Show the app version number in-app.** Surface the current version (matching the duplicated folder, e.g. `v70`) somewhere visible — e.g. next to the title/header or in Settings — so staff can tell which version they're running. The footer already has `tcl-vXX`; promote it to a visible spot. Keep it auto-in-sync with the `sw.js` CACHE / footer bump on each clone.
</details>


#### 🆕 Enhancement batch (added 2026-08-09)
1. **Activities — drop the "LOCATION" facet label** so the 4 chips (Home/Garden/Indoor/Outdoor) fit on ONE row. Options: remove the `.af-lbl` for the Location group only (chips flow full-width), or shorten. Same could apply to other facet labels if space is tight; check the `.af-grp`/`.af-lbl` widths (`index.html`). (Location chips carry emojis so they read fine without the "LOCATION" word.)
2. **Dog profile header re-layout.** Put the **profile picture on the LEFT** and **name · breed · weight · age · Customer ID on the RIGHT** (beside the photo, not below). **Remove the "📋 Copy URL" button.** Tapping the photo should **show the existing Drive link** (pre-fill the `promptGdriveUrl` prompt with the current `curDog.photoUrl` so staff can see/copy/replace it) instead of a blank paste box. Files: `.p-hero` block (`index.html` ~994–1010) + `promptGdriveUrl`/`copyPhotoUrl` (`app.js`). (Note: `copyPhotoUrl`/`updateCopyPhotoBtn` can then be removed.)
3. **Staff Notes — add a 5-degree Introvert ↔ Extrovert scale.** New level like nervous/barking (`sn_*` + `reg_*` sliders + a new Dogs-sheet column appended to the RIGHT, e.g. `Sociability`). **Recommended term: "Sociability" (1 = Introvert … 5 = Extrovert)** — label the ends "Introvert"/"Extrovert". Wire into `mapDog`/`dogToFieldMap`/registerDog/openStaffNotes/saveStaffNotes/buildProfInfo like Barking. Needs 1 new column on the live Dogs sheet (right side, no reorder).
4. **Checklist usability redesign (revisit — user says still hard to use).** *Why the current `renderWfChecklist` is hard:* 13 flat 13px checkboxes, no phase grouping/order, not-yet-due steps shown same as active, buried in booking-modal tab 2, and the To-Do panel only links to the booking (can't tick there).
   **UI approach (agreed):** ① **three collapsible phase groups** with headers; ② full-width tappable rows (tap anywhere toggles) + bigger checkbox + green fill/strikethrough when done; ③ progress bar instead of "X/13"; ④ **make items tickable directly in the To-Do list** (`renderPendingPanel`) — biggest win.
   **Confirmed step list & grouping (user, 2026-08-09)** — rebuild `WF_STEPS` + `bkWfPendingItems` timing to match:
   - **Before arrival:** (1) *WhatsApp group created / name updates* — **surface as a to-do as soon as a booking is created with status NOT 'Quoted'/'Cancelled'** (currently only gated on 'Prepaid'); (2) *Send docs request **& consent request*** (merge the two current steps docsReq+consentSent into one line); (3) *Docs received*; (4) *Consent signed*; (5) ***Updated database*** — **NEW step** (needs a new `WF_*` column on Bookings sheet, e.g. `WF_DatabaseUpdated`, appended right); (6) *Send packing list* — **To-Do 1 week (7 days) before service** (currently 14 days); (7) *Final payment reminder sent* — **48 h before** (already `sd-2`; keep — and stays auto-satisfied for Fully Paid per v66); (8) *Drop-off reminder sent* ⚠️.
   - **During service:** (9) *Drop-off reminder sent* ⚠️ **[DUPLICATE of #8 — CONFIRM which group; keep ONE, likely here]**; (10) *Pick-up reminder*; (11) *Daily logs completed* — auto (`wfAutoLogs`); (12) *Compatibility / overlap logged* — auto (`wfAutoCompat`).
   - **After service:** (13) *Review request sent* — **1 day after** service; (14) *Review logged / no review needed*.
   - ⚠️ **Open items to confirm before building:** the drop-off duplication (#8 vs #9); the "Updated database" new column name.
5. **To-Do list — show an outstanding-task counter, broken down by New / Live / Completed.** Add a count of outstanding tasks at the top of the To-Do screen with a breakdown (tabs or pills) by **New / Live / Completed**. ⚠️ **Confirm definitions** — likely: **New** = committed bookings still in the pre-arrival setup phase (WhatsApp/docs/consent/db not done); **Live** = service is currently on / imminent with pending reminders/logs; **Completed** = all checklist steps done. (`renderPendingPanel` / `computePendingActions` already compute pending WF items per booking — extend to bucket + count.)

**Claude's other recommendations (for the user to consider):**
- **Tick-from-To-Do** (see 4④) — highest-value checklist fix.
- Older documented open bugs still unverified in current code: **#3 discount rounding**, **#5 friendliness confirm dialog**, **#6 compatibility one-record-per-pair** — worth a verification pass.
- Minor: "Synced Xm ago" is manual-only; a subtle "data may be stale" cue after N minutes could help.


#### 🎨 Activities page redesign — ✅✅ BUILT & VERIFIED in v67b1 (see the v67b1 changelog entry above). Original spec kept below for reference.
**Goal:** the Activities page has too many filters (a category pill row + 3 dropdowns + 3 number inputs + a sort dropdown) and is hard to navigate. Replace with tappable chip groups.

**Remove:**
- The top **category pill row** (`act-main-cat-btn` row, `index.html` ~944–950) and the **`Category` column from the Activities Google Sheet** + the `act_cat` select in the add/edit form (~1281) + the `a.cat` chip in `renderActs`. (Live-sheet write needed that session; guard old rows that still carry a Category value.)
- The **Weather** filter (`act_fWeather`) — dropped (the new Location facet covers rainy-day = Home/Indoor). *Confirmed.*

**Filter = tappable chip groups.** Rule: **within a facet = multi-select OR; across facets = AND. A facet with nothing selected applies NO filter** (i.e. "any"). *Confirmed.*
- **Location (multi-select, replaces old category + Indoor/Outdoor):** **Home · Garden · Indoor · Outdoor**. Semantics = home/away × indoor/outdoor: **Home** = indoors at home · **Garden** = outdoors at home · **Indoor** = indoors out of the house (venue) · **Outdoor** = outdoors out of the house (field/park). ("Paid dog field" = Outdoor + Cost:Paid.)
- **Energy (multi-select):** Low · Medium · High
- **Cost (multi-select):** Paid (`cost>0`) · Free (`cost` empty/0)
- **Duration — single-select max/bucket:** **≤30 min · ≤1 hour · ≤2 hours · > 2 hours**. First three are "up to" caps; last = longer than 2 h. Nothing selected = any duration. *(NB: not labelled "Any" — the last chip is the >highest bucket, per user.)*
- **Travel time — single-select max/bucket:** **<15 min · ≤30 min · ≤1 hour · > 1 hour**. Nothing selected = any travel.

**Keep:** the two action buttons **Show all matches** · **🎲 Surprise me**; add **Clear all** + a live **match count** ("12 activities match").

**Keep a compact Sort** (small dropdown/chip) — especially **Least recently done** / Least frequently done (drives fresh rotation). *Confirmed useful.*

**Per-activity "+ log" button** (right of each card): opens a logger to **select ≥1 dog** (reuse the Quote multi-dog picker) **+ pick a date** (default today) + optional Duration/Staff/Notes → appends to `Activity-Log` (cols: Date, Activity, DogName, Staff, Duration, Notes; existing `actLogs` shape reads a single `DogName` string, so multi-dog → comma-join or one row per dog). **Add a "Fill today's on-site dogs" button** inside the logger that pre-populates the dog list + today's date, which staff can **edit before saving** (do NOT auto-fill — user rarely logs same-day, so it's opt-in). *Confirmed.*

**Files:** `index.html` ~936–988 (filter bar + buttons) & ~1281 (add/edit form category select); `app.js` `getFilteredActs`/`renderActs`/`sortActs`/`setActMainCat` (~2347–2390), `saveAct` (~2385), `syncActsFromSheet`, Activities sheet header in `doCreateSheet` (~167). Verify in preview with mock data before confirming (see [[preview-with-fake-data]]).

**Editing activities after redesign (answer to user Q, 2026-08-06):** the redesign also **simplifies the add/edit form** (Category select + Weather removed; Indoor/Outdoor → the 4-way Location). Best practice = edit activities **in the app form** (validated). The app maps sheet columns **by header NAME, not position**, so: reuse the existing **`IndoorOutdoor` column** to store the 4 Location values (no new column, no reorder); `Category` + `Weather` columns become unused — **leave them blank** (zero-risk) or delete (also safe, since mapping is by name). Sheet columns to maintain directly: Title, IndoorOutdoor(Home/Garden/Indoor/Outdoor), EnergyLevel, Cost, DurationMins, DistanceMins(travel), Notes, MapsURL.

#### ✨ Other enhancements (next update, added 2026-08-06)
> **GLOBAL SHEET RULE (user):** only **add new columns to the RIGHT** of existing data on the Google Sheet; **never reorder existing columns.** (App maps by header name, so appended columns are safe.)
1. ✅ **DONE v63b1** — **Quote tab emoji 🧮 → 🔢.**
2. ✅ **DONE v63b1** — **Search dog by breed on the Dogs board** + placeholder updated.
3. **Dog profile "Staff Remark" section (restructure).** In the profile view (`buildSummary`, `app.js` ~679) add a new **Staff Remark** section:
   - **Move into it** (display only — keep their existing sheet columns/positions): **Nervous level** (`Nervous`), **Sep. anxiety** (`SepAnxiety`), **Jogging suitability** (`Jogging`). **Add new: Barking.**
   - **Break the free remark into 6 fields:** **At home · Outdoor · Indoor · Sleeping pattern · Food · With other dogs.**
   - **New Dogs-sheet columns (append to the RIGHT, keep order):** `Barking`, `RemarkAtHome`, `RemarkOutdoor`, `RemarkIndoor`, `RemarkSleeping`, `RemarkFood`, `RemarkWithDogs` (7 new). Add matching fields to the register/edit form + `mapDog` (`app.js` ~478) + `dogToFieldMap` (~921). Keep the existing `Remarks`/`AdditionalNotes` columns where they are. Live-sheet header edit needed (append-right only).

---

### 🐞 Open bugs (highest priority — money/data)
1. **Getting a quote duplicates an existing booking.** Reported: HoHo's old Boarding 07/04–27/04 (£760 Fully Paid) appeared **3×** in Bookings after only *generating a quote* for HoHo — no other change.
   - **Likely cause:** `markBookingsQuotedFromQuote()` (`app.js` ~1359) iterates `_selDogs` as if they are dog **names**, but since v54 `_selDogs` holds **CIDs**. So `allDogs.find(d=>d.name===cid)` fails → `customerId=''` → the "find existing booking" match fails → it **appends a new booking** every time a quote is generated. Fix: resolve by cid (`allDogs.find(d=>d.cid===cid)`, use the cid directly, `dog=_nm(cid)`).
   - ⚠️ **Caveat to check first:** the observed duplicates were exact copies of the *Fully Paid £760* row, not `£0 Quoted` rows — so another path may be involved (re-append on sync? `createBookingsFromQuote`? `saveBk`). **Reproduce + confirm the exact path before fixing.** Also check `markBookingsQuotedFromQuote` isn't firing multiple times per quote.
   - **Then clean the live sheet**: remove the duplicate HoHo rows (keep 1), via the service-account script pattern used before (backup first). Re-scan for other dup clusters while there.
2. **Editing a booking creates a NEW booking instead of updating it.**
   - Trace: `openBkModal(id, fromProf, ri)` (~1445) sets hidden `bm_eid` + `bm_ridx`; `saveBk` (~1619) should `updateRow` when `eid && ri`, else `appendRow`. Callers pass `ri` (bookings list ~1707, profile ~851). **Suspect:** `bm_eid` empty on save, or `ri` not parsed/resolved → falls to the `appendRow` path. Verify `saveBk`'s eid/ri read + `bkByRef` resolution; guarantee an edit can NEVER append. (Both bugs share the "append instead of update/match" family — fix together.)
3. **Quote discount doesn't reconcile with the rounded total.** Screenshot: 1 holiday night = £44; discount line shows **"Discount 30%: -£13.20"**; **"Total: £31.00"**. But £44 − £31 = **£13**, so the shown discount should be **£13.00**, not £13.20.
   - **Cause:** in `calcMultiQ`, the `%`-discount amount `da = total*disc/100` (= £13.20) is computed/displayed **before** `total = roundGBP(total)` rounds £30.80 → £31. The shown discount and the rounded total then diverge (£44 − £13.20 ≠ £31).
   - **Fix:** make the displayed discount = (pre-discount subtotal) − (final rounded total), so it always reconciles (`final = subtotal − shownDiscount`). Round the subtotal to whole £ first, compute the rounded final, then set the discount line to their difference. Same for `£`-discount if the total is rounded after.
4. **Dog-card "Alert" badge shows when there's nothing to warn about.** Board cards (e.g. Molly, whose summary only has "Fears…", a note not an alert) still show a red **Alert** chip.
   - **Cause:** the card badge (`renderBoard`, `app.js` ~530) uses `hasAlert = dog.med && dog.med.toLowerCase()!=='none' && dog.med.trim()` — it only excludes empty/`none`, so `med="No"`/`"N/A"` still trips it, and it **ignores allergies + med-schedule**. Inconsistent with `buildSummary`'s `skipAlert` (~626, excludes `''`/`no`/`none`/`n/a`/`na`/`-`).
   - **Fix:** make the card reuse the same `skipAlert` test across all three fields: `hasAlert = !skipAlert(dog.med) || !skipAlert(dog.medSchedule) || !skipAlert(dog.allerg)`, so the "Alert" chip only appears for a genuine medical/med-schedule/allergy warning.
6. **Compatibility / trial-log records are duplicated per-direction AND editing creates a new row.** (Screenshots confirm.)
   - **Duplication:** a pair is logged from **both perspectives** as separate rows — e.g. `Trial` sheet row 131 = `Maybelle → Molly` and row 133 = `Molly → Maybelle`, same date `2026-08-03`, both "Friends". Molly's History shows several confusing Trial entries for the same day (Molly–Ignore, Bertie–Ignore, Molly–Friends, Maybelle–Friends).
   - **Edit creates new:** changing Bertie from **Ignore → Not Good** appended a *new* trial-log row instead of updating the old one (the `existing`-match in `logCompatResult` ~1619 fails → append). Same "append-instead-of-update" family as bugs #1/#2.
   - **Desired model:** **ONE record per unordered dog-pair per overlapping booking period.** e.g. Molly (1–8 Aug) × Maybelle (1–4 Aug) → a single record that **reads both ways** (appears on both dogs' bookings). Editing it must **update that one row** (Ignore→Not Good changes the existing record), never add another.
   - **Fix approach:** canonical pair key = the two CIDs **sorted** (so Molly×Maybelle == Maybelle×Molly); the `existing` lookup must be **direction-agnostic** (`{cidA,cidB}` set match) + within the overlapping period, and `updateRow` on change; stop writing the reverse-direction duplicate; when rendering a dog's compatibility reminder, find the pair record in **either** direction. Pairs with **#5** (add a confirm before writing).
7. **Occupancy reports don't match the calendar (Aug shows 97%, user expects 100%).** ✅ *Root cause confirmed via live data.*
   - The **missing day is 2026-08-**19**, not the 31st.** Occupancy-by-day (report #9, `app.js` ~2061) and occupancy-by-places (#10, ~2073) count boarding **nights** (`while(d<end)` = sd..ed-1, **excludes the pick-up day**). But the calendar month/week was changed to **inclusive presence** (sd..ed). Aug 19 is a pick-up-only day (Roxy 08→19; no overnight that night), so it shows on the calendar but isn't counted → **30/31 = 97%**. Verified: by-nights = 30/31 (missing 08-19); by-inclusive-presence = 31/31 = 100%. (Aug 31 is fine — Oscar 21 Aug→04 Sep sleeps the 31st.)
   - **Fix:** make both occupancy reports use the **same inclusive boarding span** as the calendar (`while(d<=end)` for boarding; day-care is already inclusive) so they reconcile → Aug = 31/31 = 100%, and yearly totals recompute to match. Update the header note ("boarding nights" → "boarding days present").
   - **Trade-off to flag to user:** inclusive counts both drop-off + pick-up days (kennel held), not strict overnight capacity. If a true night-capacity metric is also wanted, keep a separate one.
   - **Also review occupancy-by-places (#10):** same nights→inclusive change; confirm boarding + day-care days aren't double-counted for a dog on the same date, and the `4 × daysInMonth` capacity denominator still reads correctly with inclusive presence.

### 🔧 Requested changes
3. **Sub-tabs are too many — trim:**
   - Rename Dogs sub-tab **"Check Dates" → "Dates"** (`SECTIONS.dogs`, `lbl`).
   - **Combine Rates + Holidays into ONE tab named "Rates"** (`SECTIONS.customers`): merge `sc-holidays` content into `sc-rates` (or show both `sp-rates` + `sp-holidays` blocks on one screen), drop the Holidays sub-tab.
4. **To-Do prioritisation:** in the To-Do list, **colour the emoji in front of the dog's name** for dogs that have an **upcoming** booking to-do (so upcoming items stand out from past ones). (`renderPendingPanel` already groups by dog + splits upcoming/past — just tint the leading emoji per group when it has an upcoming task.)
5. **Friendliness/compatibility buttons write to DB with no confirmation.** In the overlap/compatibility check, tapping a result (Friends / Good / Ignore / Not Good / Fight / Did not meet) calls `logCompatResult(...)` (onclick ~1611 → writes trial-log ~1619) **immediately**, so a mis-tap saves straight away. **Add a confirm dialog** ("Confirm add friendliness?" → **Yes** writes to DB, **No** cancels back to the buttons) before `logCompatResult` persists.
6. **"Payment link & reference" block should only show on the Payment category.** ✅ **DONE in v60b1.** (Reported 2026-08-05.) On the Customers → Templates screen, the "Payment link & reference" settings panel (Payment link + Pay ref prefix + Save & Sync) is currently **always visible** at the bottom regardless of the selected category chip. It should appear **only when the "💳 Payment" category is selected**.
   - **Code:** the panel is static HTML in `index.html` ~882–891 (`.sp-panel` wrapping `#sp-templates`, with `#tpl_paylink`/`#tpl_payref_pfx`), sitting after `#tplHubList` — outside the filtered list, so category filtering never hides it. Category switching is `setTplCat(cat)` (`app.js:2162`, sets `_tplCat` → `renderTplHub`).
   - **Fix approach:** give the payment-settings `.sp-panel` (and consider the "Payment fallback drafts" panel ~892–898) an id, and in `setTplCat` toggle its `display` based on `cat==='Payment'` (hide on 'All'/other cats). Set the initial state on load too (default cat is `''`/All → hidden).

### 🔎 To verify on next device test (reported earlier, code-fixed but unconfirmed)
- **Quote → additional-dog checkboxes** (`buildAddDogChecks` → `#q_add_dog_wrap`/`#q_add_dog_btns`): user reported "no checkbox to mark additional dog." The v56 `_orderedSel()` fallback should make selection/attach work; confirm the Primary/Additional toggle rows actually render when ≥1 dog is selected. Earlier symptom "Dog (primary) ×2" should be gone.
- **Pricing** for a real multi-night + multi-dog quote (the £220 case is verified; confirm 1 primary + 1 additional and per-dog extra hours look right in the live message).

### 🗄️ Local-storage audit — request: avoid device-local data so all staff see the same latest info
**Requested:** remove **storing images locally on the phone** (Take Photo / Photo Library / Choose File → `compressPhoto()` ~953 → base64 in `localStorage['dog_photo_'+cid]` + `syncPhotoToSheet`). Goal: simplify code + cut update tokens, and rely only on the **Google Drive URL (`PhotoURL` in Dogs sheet)** so photos stay consistent across devices.
- **To remove:** `compressPhoto()`, the file-picker→base64 path, `localStorage 'dog_photo_'+cid` writes, `syncPhotoToSheet`, and the Rates-sheet `photo_<cid>` sync (~443). **Keep** the "Drive URL" / "Copy URL" flow; `resolvePhotoUrl()` reads `PhotoURL` (Drive) only. ⚠️ This drops in-app photo *capture* (no upload target without a Drive API) — capturing becomes "upload to your Drive, paste the share link."

**Full `localStorage` key inventory (for the wider consistency goal):**
- **MUST stay local (security rule — do NOT move):** `tcl_sid`, `tcl_email`, `tcl_keyid`, `tcl_key` (service-account credentials) + `tcl_pin`.
- **Local-only ⇒ cross-device INCONSISTENCY (candidates to make sheet-sourced):**
  - `log_<cid>_<date>` — **daily-log tile states** (Fed/Walked/Med/…) live locally, only pushed to `Daily-Log` on submit → staff don't see each other's in-progress ticks. (Real-time sync = per-tile sheet writes = more API calls — weigh trade-off.)
  - `tcl_hol_ranges` — **holiday date ranges, local only** → devices can have different holiday dates → different quote prices. Should be sheet-sourced.
  - `tcl_rates` — service rates (pricing). Has manual Load/Save-to-Sheet but stored locally → devices can differ.
  - `tcl_tpls` — quote settings (payLink/payRef + legacy quote/book/prepay/final); only partly synced (`prepay-quote` row).
  - `tcl_train_month` — "training logged this month" marker.
- **Local cache of already-synced sheet data (fine — just a cache):** `tcl_acts` (Activities), `tcl_msg_tpls` (Templates), `tcl_tgts_<yr>` (Targets), `dog_photo_<cid>` (has Rates-sheet `photo_` sync).

---

### v57b1 — Calendar 3-day view + service rows (CRM App v57, from v56b1)
- Week grid refactored into shared `_calGridHtml(start, nDays)` (used by both week=7 and 3-day=3). `_calWeekHtml`/`_cal3DayHtml` add the header; `_calGridHdr()` helper.
- **New 3-Day view** (button `data-v="3day"`, dispatch in `renderCalendar`, `calShift` steps by 3). Shows drop-off/pick-up times per the same resource layout.
- **Non-overnight service rows** added below the 4 places: 🐕 Walk / 🔑 Drop-in / 🚕 Taxi / 🎓 Train — each row (shown only if it has entries in the window) lists that day's visits as `HH:MM Dog` chips (`.cw-svclbl`, `.cw-visit`). Quoted visits hatched. Verified: over-capacity spills to `⚠` lanes, daycare counts as a place, Walk/Taxi land in their own rows.

### v56b1 — Bug fixes + to-do redesign (CRM App v56, from v55b3)
- **Pricing night off-by-one FIXED** (all 4 boarding/dog-sit night loops in `calcMultiQ` + `_computeDogRevMap` started at `sd+1` → now `sd`). Verified: 30/07 09:00→03/08 19:00 = 4 holiday nights £176 + extra £44 = £220 (was wrongly 3+1 split = £208).
- **Quote multi-dog:** service branches now fall back to `_orderedSel()` (live selection) instead of a "Dog" placeholder, so selected dogs always attach; **boarding extra-hours is now per-dog** (each dog present the extra hours is charged on its own rate). Verified 1 primary + 1 additional = £400.
- **Calendar:** boarding now **inclusive** (`sd..ed`) so dogs show on both drop-off and pick-up days (fixes "Hank only 1 day"). NOTE: `n/4` now counts drop→pickup presence. `_fmtT` normalises times to `HH:MM`; week bars use `HH:MM-HH:MM`. Over-capacity lanes (>4) labelled `⚠` ("Overbooked").
- **To-Do redesigned** (`renderPendingPanel`): grouped **by dog**, split **🔜 Upcoming (soonest first)** / **🕓 Past (most recent first)**, each row opens the booking (no checkboxes); missing-logs + no-training still shown.
- **`wfAutoCompat`:** no overlapping dogs → **auto-tick true** (nothing to check) — reverses the old v49b3 behaviour per user.
- **STILL OPEN (#5):** Calendar 3-day view, and extra week-grid rows for non-overnight services (walk/drop-in/taxi/training) — not yet done.

---

## 1. Project Overview

A Progressive Web App (PWA) CRM for a dog boarding business called **The Cuddly Lane**.

**File structure** (single-folder per version):
```
CRM App v49/
├── index.html   — all UI, CSS, HTML screens
├── app.js       — all JS logic (single file, ~1900+ lines)
├── sw.js        — service worker (bump CACHE string on every release)
└── manifest.json
```

**Security rule (non-negotiable):**
> Credentials (Google Sheets Spreadsheet ID, service account email, private key) are stored in device `localStorage` ONLY. Never hardcoded in source. GitHub exposure = zero risk.

**Versioning convention:**
- Folder clone on major feature sets: `CRM App v48` → `CRM App v49`
- Build bumps within a version: `v49b1`, `v49b2`, `v49b3`, `v49b4`
- `sw.js` CACHE string and `index.html` footer must both match the build

---

## 2. Google Sheets Integration

- API: **Google Sheets API v4** via service account JWT
- Key functions: `readSheet()`, `appendRow()`, `updateRow()`, `batchUpd()`, `clearRow()`
- **CRITICAL rule**: Never use column position. Always use header names via `mkHdr()` and `rowFromMap()`

### Sheet Tabs (`TABS` object)
```js
TABS = {
  DOGS:      'Dogs',
  BK:        'Bookings',
  DAILY:     'Daily-Log',
  HEALTH:    'Health-Log',
  FIGHT:     'Fight-Log',
  TRANSPORT: 'Transport-Log',
  TRIAL:     'Trial-Log',
  COSTS:     'Costs',
  TARGETS:   'Targets',
  TRAIN:     'Staff-Training',
  CONSENT:   'Consent',
  TPLS:      'Templates',
  ACTS:      'Activities',
  ACTLOG:    'Activity-Log',
  RATES:     'Rates'
}
```

---

## 3. Key Data Structures

### Booking fields
| Field | Description |
|-------|-------------|
| `b.id` | Booking ID (format: `TCL-XX####XX`) |
| `b.ri` | Row index in sheet (used for targeted update/delete) |
| `b.svc` | Service type |
| `b.ch` | Channel: `'Rover'` or `'TCL'` |
| `b.sd` / `b.ed` | Start date / end date (ISO string) |
| `b.st` / `b.et` | Start time / end time |
| `b.customerId` | Customer ID |
| `b.dog` | Dog name |
| `b.status` | See statuses below |
| `b.prepay` / `b.finalPay` / `b.tips` | Payment fields |
| `b.wf` | Workflow checklist object |

**Booking statuses:**
- Active/paid: `['Prepaid', 'Fully Paid', 'Credit']`
- Active (incl. upcoming): `['Quoted', 'Booked', 'Prepaid', 'Fully Paid', 'Credit', 'Completed']`
- Cancelled: `['Cancelled', 'Canceled']`

### Dog fields
| Field | Description |
|-------|-------------|
| `d.breed` | Breed |
| `d.birthday` | Birthday (ISO string) |
| `d.cid` | Customer ID |
| `d.name` | Dog name |

### Revenue helper
```js
// actualRev(r):
// Prepaid status → r.prepay
// Fully Paid / Credit / Completed → r.prepay + r.finalPay + r.tips
// else → 0
```

---

## 4. Key Global Variables & Functions

```js
MOS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

normDate(date)        // normalises dates to ISO format
fmtGBP(n)            // formats number as £ GBP
todayStr()           // returns today as ISO string
genId(n)             // generates CUSTOMER ID: TCL- + 2 chars + base36 timestamp + 4 random chars (v50: bumped 2→4 for fewer collisions)
nextBkId()           // generates BOOKING ID: sequential BK-BD-### (max existing + 1). NOTE: concurrent creation on two devices can still collide — always mutate by b.ri, not b.id
```

### Workflow functions
```js
wfAutoCompat(bk)     // auto-checks compatibility: returns true only if ALL overlapping dogs have trial logs
persistAutoWf(bk, key)  // saves WF step to Sheet + in-memory
renderOverlapCheck() // renders compatibility reminder inside booking modal
```

### Modal
```js
openBkModal(editId=null, fromProf=false, editRi=null)
// editRi param is critical — allows independently editing duplicate-ID bookings
```

---

## 5. CSS Variables (key colours)
```css
--or:  #F97316  /* orange */
--gn:  #16A34A  /* green */
--gnl: #DCFCE7  /* light green */
--bl:  #1E40AF  /* blue */
--sk:  #0284C7  /* sky blue */
--rd:  #DC2626  /* red */
--gr4: #E7E5E4  /* light grey border */
--gr5: #FAFAF9  /* very light grey bg */
```

---

## 6. App Screens

| Screen ID | Tab | Description |
|-----------|-----|-------------|
| `sc-home` | Home | Dashboard / pending tasks |
| `sc-bk` | Bookings | Booking list + modal |
| `sc-dogs` | Dogs | Dog profiles |
| `sc-pl` | P&L | Revenue / cost dashboard |
| `sc-analysis` | Analysis | 11 analytical reports |
| `sc-training` | Training | Staff training log |
| `sc-activities` | Activities | Activity templates + log |
| `sc-costs` | Costs | Cost entry |
| `sc-settings` | Settings | API credentials, rates, etc. |

---

## 7. Analysis Tab — 11 Reports (current order in v49b4)

| ID | Title | Notes |
|----|-------|-------|
| `anRevBreakdown` | Revenue by Service (stacked by month) | Stacked bar SVG, grouped by `b.svc` |
| `anSvcCount` | Service Type Revenue Share (% of total revenue) | Revenue-based bars with £ + % |
| `anBkCount` | Bookings Count & AOV | Numbers shown OUTSIDE bar to the right |
| `anChannel` | Rover vs Direct | Cards with % of total revenue + diff sentence |
| `anRepeat` | Repeat vs New Bookings | Booking-level: first-ever `sd` per dog = New |
| `anBreed` | Breed Distribution (all registered dogs) | Based on `allDogs` array |
| `anAge` | Dog Age at Booking | Age buckets at time of `b.sd` |
| `anAvgStay` | Average Stay Length (Boarding only) | Boarding bookings only |
| `anOccupancy` | Occupancy Rate by Day | Boarding nights; yearly total % at bottom |
| `anOccPlaces` | Occupancy Rate by Places (max 4 dogs/day) | Boarding + Day Care; yearly total at bottom |
| `anLTV` | Customer Lifetime Value (All time · Top 10) | Includes next upcoming booking date |

---

## 8. P&L Dashboard

- **KPI cards**: Revenue Actual, Revenue Target, Cost Actual, Cost Target, Net Profit (green/red), Net Target
- `kpi_net` — text colour switches: green if `net >= 0`, red if negative
- `kpi_net_s` — sub-label shows `vs £X target (+/- £Y)`
- Chart: 6 lines — Rev Actual, Rev Target, Cost Actual, Cost Target, Net Actual, Net Target
- Monthly table: columns include Net Target column

---

## 9. Bugs Fixed in v49

### v49b2 — Duplicate Booking ID bug
**Problem:** `genId()` used last 4 digits of `Date.now()` — collisions within 10-second windows.
**Fix:**
```js
function genId(n){
  return 'TCL-' + n.substring(0,2).toUpperCase()
    + Date.now().toString(36).slice(-4).toUpperCase()
    + Math.random().toString(36).slice(2,4).toUpperCase();
}
```

### v49b2 — Delete removes both duplicate-ID bookings
**Problem:** `bookings.filter(b => b.id !== _delBkId)` removed ALL with same ID.
**Fix:** Filter by `ri` (row index) instead:
```js
bookings = _delBkRi
  ? bookings.filter(b => b.ri !== _delBkRi)
  : bookings.filter(b => b.id !== _delBkId);
```
Also: `openBkModal` now accepts `editRi` param; all call sites updated to pass `r.ri`.

### v49b3 — `wfAutoCompat` auto-ticked too early
**Problem 1:** Auto-ticked compatibility when there were NO overlapping bookings.
**Problem 2:** Ticked after logging only ONE overlap dog (used `.some()` instead of `.every()`).
**Fix:** Removed the `if(!hasOverlaps) return true` shortcut; changed to `overlapBks.every(b => trialLogs.some(...))` so ALL overlap dogs must be logged before auto-tick.

---

## 9b. Bugs Fixed in v50 (cloned from v49b4)

### v50b1 — Duplicate booking-ID lookups now `ri`-aware
**Problem:** Several functions resolved the current booking via `bookings.find(b => b.id === eid)`, which returns the *first* booking with that ID. For duplicate-ID bookings this meant workflow-checklist toggles, the "Completed" warning, and the in-memory save/persist updates could hit the wrong record — even though the modal already tracked the correct row in the hidden `bm_ridx` field.
**Fix:** Added helper `bkByRef(id, ri)` (row-index first, falls back to id). Applied in `toggleWfStep`, `setWfReviewNA`, `renderWfChecklist`, `renderOverlapCheck`, `updateStatusFlow`, `persistAutoWf`, and `saveBk` (rem/wf reads + in-memory update).

### v50b1 — `wfAutoCompat` / overlap trial-log matching hardened
**Problem:** Compatibility matched trial logs with substring checks (`m.includes(cid)`), so `TCL-CB101` could falsely match a log for `TCL-CB1017`, and a comma inside a dog name broke the `[,;]` split.
**Fix:** `mixedWith` is stored as `"CID DogName"`; matching now compares the whole CID token (`m === cid || m.startsWith(cid+' ')`), with a dog-name-boundary fallback when no CID. Applied in both `wfAutoCompat` and `renderOverlapCheck`.

### v50b1 — Repeat vs New tie-break
**Problem:** Two bookings for the same dog sharing the exact same `sd` were both classified "New".
**Fix:** The "first" booking is now chosen by (`sd`, then `ri`), so exactly one booking per dog is New.

### v50b1 — Occupancy by Places: Day Care per-day
**Problem:** Multi-day Day Care bookings counted once (bucketed by `b.ed` only).
**Fix:** Day Care now loops day-by-day, `sd`..`ed` inclusive (single-day visits unchanged).

### v55b3 — Week calendar rebuilt as a resource grid
- `_calWeekHtml` is now a CSS-grid: **4 places (rows #1-#4) × 7 days (columns)**; each boarding/dog-sit/day-care booking is a **bar spanning its nights/day**, showing dog name + period (drop-off→pick-up). Greedy lane-packing assigns each booking to the lowest free place; committed sorted before quoted so committed hold #1.. (over-capacity adds #5+ in red). Day headers show `n/4 (+Q)`. Committed = solid (blue board / orange daycare), **quoted = hatched + "(Q)"**, click a bar → dog profile. CSS `.cw-*`. Walks/drop-ins/taxi excluded (not overnight places).

### v56–v57 (current: tcl-v57b1)
- **v56 pricing fix (critical):** boarding/dog-sit night loops started at `sd+1` → off-by-one holiday split + wrong extra-hours base. Now start at `sd`. Verified 30 Jul→3 Aug = 4 holiday nights £176 + £44 extra = £220. Extra-hours now **per-dog** (each dog on their own rate). Quote branches fall back to `_orderedSel()` (live selection) instead of a "Dog" placeholder.
- **v57 HoHo/Magnus duplicate bookings (critical, data corruption):** `saveBk` did `if(eid&&ri)update; else append` → editing a booking whose row couldn't be resolved silently **appended a same-ID duplicate**. Now: editing with no resolvable `ri` throws (Sync & retry) instead of appending. Live data cleaned: removed `BK-BD-053`×2 (HoHo) + `BK-BD-059`×1 (Magnus); backups in scratchpad. See [[crm-id-scheme]].
- **v57 nav:** sub-tab "Check Dates" → "Dates"; **Holidays merged into the Rates tab** (sp-holidays block moved into `sc-rates`, `sc-holidays` screen removed, `sc-rates` shows both on entry).
- **v57 To-Do:** already grouped by dog (upcoming/past split, soonest-first). Added priority dot before each dog name: 🟠 = has an upcoming booking to-do, ⚪ = past only.
- **STILL PENDING (from the v56 batch):** calendar boarding presence should include the pick-up day (Hank shows 1 day, should show 2); `_fmtT` time-format normalisation (strip seconds, consistent `HH:MM`); calendar 3-day view; week "Overbooked" row when >4; week rows for walk/drop-in/taxi/training; to-do auto-tick compat when no overlaps or all compat filled.

### v55b2 — Template-driven quotes (key-based, with fallback)
- Templates sheet gained a **`Key` column (E)**; the 4 payment templates carry stable keys `quote`/`book`/`prepay`/`final`. `syncTplsFromSheet` reads A2:E → `t.key`; `saveTplHub` preserves + writes the key; `TABS.TPLS` header now includes `Key`.
- `genQuote` **rewired to be template-driven**: `paymentTpl(key)` finds the hub template by key (rename-proof) → falls back to `DEFAULT_PAY_TPLS` (`TP_QUOTE`/etc.) if missing/empty, so quotes never break. `fillQuoteVars` substitutes `{{ownerName}} {{dogs}} {{service}} {{rateBlock}} {{total}} {{prepayAmt}} {{finalAmt}} {{discount}} {{payRef}} {{payLink}}` and **blanks any unknown `{{...}}`**. Verified fill: all vars resolved, dashes → `-`, no leftovers.
- Templates page shows a read-only **"Payment fallback drafts"** panel (`renderPayFallbacks`, `#payFallbacks`, collapsible `sp-fallbacks`) with each default + a live status line ("uses your '<name>'" vs "uses this fallback").

### v55b1 — Nav/UX refinements (CRM App v55, from v54b1)
- **Panels extracted into standalone screens** (no more expandable/board-below): To-Do → `sc-todo` (`#pending_results`), Check Dates → `sc-checkdates` (av_* form + `initAvail()`), Service Rates → `sc-rates`, Holiday Ranges → `sc-holidays` (each `sp-bd open`). SECTIONS points sub-tabs directly at these; `openAvail`/`openPending`/`openSP` no longer used (toggles null-guarded). showScreen renders each on entry.
- **Board buttons removed** (To-Do / Check Dates). Dogs first sub-tab renamed **Profiles**.
- **To-Do items click-only** (`renderPendingPanel` wf-tasks): no checkbox — whole row opens the booking (avoids mis-ticks).
- **Calendar shows Quoted dogs** faded + "(Q)" / `nQ` marker (`quotedOn()`), separate from the committed `n/4` so you can see spare capacity to commit/chase. Day-detail has a "Quoted (not committed)" line.
- **#7 Payment category**: added `💳 Payment` (next to Meet & Greet) to the category buttons + `tpl_cat` select. The 4 quote/payment templates migrated into the Templates **sheet** under `Payment` (Get Quote, Book with Us, Prepayment Received, Final Payment). Removed the Quote/Payment editor box, keeping only pay-link/ref (the only bit `genQuote` uses; hidden `tpl_quote/book/prepay/final` textareas retained so `saveTplSettingsAndSync`/`loadQSettings` don't break). **Caveat:** `genQuote` still hard-codes the message body, so editing the Payment hub templates does NOT change generated quotes — a separate rewire would be needed to make the generator read them.

### v54b1 — #4 Quote flow rebuilt (CRM App v54, from v53b2)
- **Dog selection is now cid-based** (`_selDogs` holds CustomerIDs, not names) — fixes the same-name mix-up. `_nm(cid)` maps back to names for display. `_mainDog` retired (still declared; only dead `calcQ` references it).
- **Per-dog "additional dog rate" checkbox** replaces the single main-dog picker. `_addDogs` = cids charged the additional rate; **Primary = any selected dog not ticked** (freely toggleable). Default: first-selected = primary, 2nd+ = additional. `buildAddDogChecks`/`toggleAddDog` (old `buildMainDogBtns` kept as a shim).
- **UI reordered**: "Select dogs first" + additional-dog checkboxes now sit ABOVE "Add Service Lines" (`q_add_dog_wrap`/`q_add_dog_btns`, `.adddog-row`).
- **Pricing rewritten** (`calcMultiQ` + `_computeDogRevMap`): each primary charged full rate, each additional the add-dog rate (generalises to multiple primaries). Verified: boarding 1P+1A=£207, 2P=£228, holiday 1P+1A=£240, daycare 1P+2A=£74, prepay 50% of £75 = £38/£37.
- **Quote template**: dogs listed primary-first then additional; all em/en dashes converted to `-` in the output.
- `createBookingsFromQuote`/`markBookingsQuotedFromQuote`/`quoteFromBk` all cid-based (`customerId=cid`, `dog=_nm(cid)`).
- Note: file mixes literal-UTF8 and `\u`-escape string forms across service branches — match exact bytes when editing.

### v53b1 — #1 Nav restructure + breed-report fix (CRM App v53, from v52b2)
- Bottom-of-header section nav relabelled **Dogs / Customers / Business** (kept at top — the app is a top-nav layout; moving to a true bottom bar is a bigger layout change, deferred). New **sub-tab bar** (`#subTabs`, class `.subtab`) rendered per section by `renderSubTabs()`.
- `SECTIONS` config drives tabs: Dogs=[Dogs(sc-board), Calendar, Check Dates, Bookings, Activities]; Customers=[To-Do, Templates, Quote, Rates, Holidays]; Business=[Analysis, Costs, P&L, Training]. `switchSection`/`goSub`/`goToTab`/`_runTab`.
- Low-risk wiring: sub-tabs navigate to existing screens; **Check Dates/To-Do/Rates/Holidays auto-open their existing panels** (`openAvail`/`openPending`/`openSP`) rather than being extracted into new screens. `SECTION_ROOTS` drives back-button hiding.
- Stale `switchSection('quote')` (post-booking→quote flow) → `goToTab('customers','quote')`. Init calls `renderSubTabs()`.
- Breed Distribution report (#5) now counts **dogs with bookings in the selected year** (unique by cid from yBks), not `allDogs`.
- **v53b2:** Merged the built-in Quote/Payment template editor (`sp-templates` panel, `tpl_quote`/`tpl_book`/`tpl_prepay`/`tpl_final` etc.) out of the Quote screen INTO the Templates tab (`sc-templates`), below the message-template hub as a collapsible "Quote / Payment Templates" panel. So the Templates tab = message templates + quote templates, per user.
- **Known gaps / follow-ups:** "Daily Log for live dogs" expandable under Dogs not yet added; Rates/Holidays sub-tabs still open their panels on the Quote screen (auto-open); old `sc-business` card hub orphaned (harmless). #4 quote flow still to do.

### v52b2 — Adjustments + v53 clone
- Calendar month cells: fixed **108px** height, **no in-cell scroll** (sized for max 4 dogs), dog chips 9px.
- Favicon now uses the real **icon-192.png** (user added it to the folder).
- Removed dead `exportData()` JS (0 refs remain).
- Dog option labels now show **Name · Breed · ID** (`dogOptLabel` + quote picker `buildQDogMS`) so same-name dogs are distinguishable. NOTE: value model still name-based; the cid-as-value correctness fix lands with #4.
- **CRM App v53 cloned from v52b2** — target for #1 (nav restructure) + #4 (quote flow: select dogs first, additional-dog checkbox, cid-based selection). Not yet started.

### v52b1 — Calendar polish + small fixes (new folder CRM App v52, cloned from v51b2)
- Calendar **month**: date box tinted by occupancy (1=green,2=yellow,3=orange,4=red); fixed-height cells (flex column, names scroll); all dog names shown (no `+N`), each links to profile (`openDogByCid`); ▲/▼ arrows pinned to bottom; 🆕 badge when a first-ever (non-returning) dog arrives (`_computeNewRis`).
- Calendar **week**: rebuilt as a 06:00–21:00 time axis — each timed event (day-care bar, arrival/departure/walk marker) on its own aligned row so overlaps are visible; overnight dogs shown as a band.
- #5 Removed Data Export panel from Business hub (orphaned `exportData()` JS left in place, harmless).
- #6 PIN screen accepts physical-keyboard digits + Backspace (laptop browsers).
- #7 Self-contained SVG paw favicon (no PNG icon files exist in the folder).
- #8 audit: writes key on `CustomerID` (good). **Open risk:** UI dog pickers resolve cid via `allDogs.find(d=>d.name===…)` — duplicate dog names would pick the wrong dog. Fix = use cid as picker value (bundle with #1/#4). See [[crm-id-scheme]].
- **Still open:** #1 nav restructure (Dogs/Customers/Business + top sub-tabs), #4 quote flow (select dogs first + additional-dog checkbox), room allocation.

### v51b1 — Feature 1: Availability Calendar (new folder CRM App v51, cloned from v50b6)
- New screen `sc-calendar` (Business hub card 🗓️). `renderCalendar()` + helpers in app.js (after `drawChart`).
- **Month view**: 7-col grid (Mon-start), each day shows `n/4` places (green/orange/red), dog chips, ▲arrivals/▼departures; tap a day → detail panel (arrivals with drop-off time, departures with pick-up time, day-care visits with drop→pick, continuing stays, free places).
- **Week view**: 7 day cards, time-sorted events with HH:MM, `n/4 FULL/free`.
- Capacity `CAL_CAP=4`. `occupantsOn(date)` = boarding/dog-sit nights (sd..ed-1) + day-care on its day; `eventsOn(date)` = arrivals/departures/daycare/visits. Cancelled excluded (uses CAL_ACTIVE). Walks/drop-ins/taxi show as visits but don't count toward the 4 overnight places.
- Room allocation (original Feature 2) deferred by user.
- **v51b2:** Settings holiday-rate £ fields (`r_board_hol`, `r_board_addh`, `r_day_hol`) are now **read-only auto-displays** = `holRate(base)`; recompute on base-rate edit (`recalcHolFields()`, oninput) and store the derived value on save.

### v50b6 — Cross-year/month split for Analysis + P&L
- Helper `bkMonthFractions(b)`: splits a booking across the calendar months it spans, pro-rated by nights (multi-night boarding/dog-sit only; single-day services = one segment). DB stays one row.
- Analysis: `yBks` now includes any booking with a night in the year; revenue counted as the in-year portion via `revY(b)`. Reports 1 (rev by service/month), 2 (count/AOV — count in first in-year month, rev split), 3, 4, 7 updated. Occupancy (9,10) already day-by-day; LTV (11) is all-time; avg-stay (8) left by end-year.
- P&L: `buildPLTable`, `drawChart`, `updatePL` bucket revenue + Rover by night-fraction across months/years.

### v50b5 — Quote-engine rounding (whole-£)
- Helpers `roundGBP(n)` (Math.round half-up) and `holRate(base)=roundGBP(base×1.15)`.
- Holiday rates now **derived** from base×1.15 (not the stored `board_hol/day_hol/board_addh/day_addh`): board £44, board+dog £36, daycare **£32** (was £33), daycare+dog £26. Applied in `calcMultiQ` AND `_computeDogRevMap` (per-dog booking amounts) so quote & created bookings match.
- Daycare evening = base×1.15 (if holiday) then ×1.25, rounded. Taxi/walk/dropin holiday = round(base×1.15). Extra-hours & discount rounded; quote total whole-£ (rounded after discount).
- Prepayment = round(total×50%); outstanding = total − prepay (so they sum exactly; £75→£38/£37).
- Legacy `calcQ()` is dead code (never called) — left untouched. Rate-settings UI still shows the old holiday fields (now ignored) — **TODO:** make them derived/read-only.

### v50b4 — Analysis re-includes Prepaid; template de-dupe
- Analysis `paid` filter → `['Prepaid','Fully Paid','Credit','Completed']` (Prepaid deposits back in, per user).
- Live Templates de-dupe: removed 28 exact-duplicate rows (same name+content, resurrection-bug accumulation); 85 → 57 templates. Backed up. **Pending user decision:** whether to also delete the 19 remaining unique old "reject" templates now sitting in `Others` (they are NOT content-dupes of the categorised reject set).

### v50b3 — Template & analysis fixes
- **Template deletion resurrection (multi-device):** `delTplHub` now deletes the sheet row(s) FIRST (clears every duplicate-named row, bottom-up) and only removes locally on success; failures alert instead of being swallowed. Root cause: local-first delete + silently-swallowed sheet clear → next `syncTplsFromSheet` (full replace from sheet) pulled it back.
- **Template categories reorganised** (UI chips + editor `<select>` reordered): First Touch → Meet & Greet → Require Info → Arrival/Departure → Review → Overlapped → Reject-Below1yo → Reject-Fully Booked → Change of Mind → Others. Live-sheet data-op (backed up): merged Arrival+Departure → Arrival/Departure; `Reject - Others` → Change of Mind; 3 "Overlap booking" templates → Overlapped; 34 legacy generic `Reject` → Others (to-sort pile). `prepay-quote`/Quote Templates left untouched.
- **Analysis counts only settled orders:** `renderAnalysis` `paid` filter → `['Fully Paid','Completed']` (was `Prepaid/Fully Paid/Credit`). `actualRev` now includes `Completed` in the full-settlement branch (also fixes Completed showing £0 in P&L; no current Completed bookings so no immediate number change). Occupancy reports still use `active` (physical presence).
- **Profile alerts:** Medical / Med schedule / Allergies no longer alert when the value is empty / No / N/A / None / `-` (`skipAlert` helper; Med schedule previously had no suppression at all).

### v50b2 — Booking ID format changed to `BK-BD-YYMM-XXXX`
**Problem:** `nextBkId()` was sequential `BK-BD-###` — capped at 999 and could collide on concurrent creation (live data had `BK-BD-999` shared by two dogs).
**Fix:** `nextBkId(sd)` now returns `BK-BD-` + YY+MM (from the booking start date) + `-` + 4-char random, checked for uniqueness. Old IDs are left as-is (no cross-sheet foreign keys reference booking IDs, so mixed formats are safe). All 3 call sites pass `sd`.

### v50b2 — Message templates: `{{otherDogs}}` dog picker
**Feature 3.** Templates containing `{{otherDogs}}` (or `{{dogList}}`) render a multi-select picker of dog profiles; selected dogs are formatted as `🐾 3 y/o spayed female Schnauzer` (helpers `fmtDogDesc` / `genderPhrase` / `ageYears`). Wired into `tplFieldHtml`, `updateCopyPreview`, `filterOtherDogs`; hint added to the custom-template editor.

### v50b2 — Live-data cleanup (via service-account script, backed up first)
Removed 5 duplicate booking rows (Ralph `BK-BD-155` ×2 stale, Roxy `BK-BD-149`, Happy `BK-BD-010`, Molly `BK-BD-154`); kept the most-advanced/complete row each. Re-IDed Ralph `TCL-RAWAPLSM` → `TCL-RA7636` (Dogs + booking). Resolved the `BK-BD-999` collision by giving Lola (`BK-BD-2609-RWC0`) and Frodo (`BK-BD-2609-7IA8`) distinct new-format IDs. Bookings 148 → 143 rows; no duplicate IDs remain. Backups in scratchpad.

### v50b1 — `genId()` format now matches house convention
**Problem:** `genId()` produced messy base36 IDs (e.g. `TCL-RAWAPLSM`) that didn't match the established `TCL-XX####` convention (2 letters + 4 digits) used by 55/56 dogs.
**Fix:** `genId()` now returns `TCL-` + 2 letters from the name + a 4-digit random number, checked for uniqueness against existing dog IDs (`allDogs`). (This is the *customer/dog* ID generator — booking IDs use `nextBkId()`.)

---

## 10. Current Known Issues / Watch List

### ✅ Repeat vs New — edge case (FIXED in v50b1)
Previously two bookings sharing the exact same `sd` for the same dog were both "New". Now tie-broken by `ri` so exactly one is New.

### ✅ `wfAutoCompat` — trial log matching (FIXED in v50b1)
Matching now compares the whole CID token instead of substrings, so `TCL-CB101` no longer false-matches `TCL-CB1017`, and a comma in a dog name no longer breaks it (CID-based path ignores the name entirely).

### ⚠️ Analysis year filter
The Analysis tab filters `yBks` by `b.ed` (end date) year. Bookings that start in the selected year but end in the next year are excluded. This is intentional but can cause slight under-count for long boardings around year-end.

### ✅ Occupancy Rate by Places — Day Care counting (FIXED in v50b1)
Day Care now loops day-by-day (`sd`..`ed` inclusive), so multi-day Day Care bookings count per day. Single-day visits are unchanged.

### ✅ Booking-ID collisions (RESOLVED in v50b2)
`nextBkId()` now uses `BK-BD-YYMM-XXXX` (year-month + 4-char random, uniqueness-checked) instead of sequential `max + 1`, removing both the 999 cap and the concurrent-creation collision. Old sequential IDs remain valid alongside new ones.

---

## 11. Version History (recent)

| Version | Key changes |
|---------|-------------|
| v48b4 | P&L Net Profit KPI + chart lines + table column |
| v49b1 | Analysis tab expanded to 11 reports |
| v49b2 | Fixed duplicate booking ID; fixed delete-by-ri; fixed openBkModal editRi param |
| v49b3 | Fixed wfAutoCompat: no-overlap false, `.every()` for all dogs |
| v49b4 | Analysis improvements: revenue-based svc share, bar labels outside, channel %, repeat/new booking-level with %, occupancy yearly totals |
| v50b1 | Cloned from v49b4. Fixed: duplicate-ID lookups now `ri`-aware (`bkByRef`); hardened compat trial-log matching (whole-CID token); repeat/new tie-break by `ri`; Day Care per-day occupancy; `genId()` → `TCL-XX####` format |
| v50b2 | Booking ID → `BK-BD-YYMM-XXXX` (no 999 cap / no collisions); Feature 3: `{{otherDogs}}` template dog-picker; live-data cleanup (5 dup rows removed, Ralph re-IDed, `BK-BD-999` collision resolved). |
| v50b3 | Fixed template-delete resurrection (sheet-first delete); template category reorg (UI + live sheet data-op); Analysis counts only Fully Paid/Completed; profile alerts suppress No/N/A |
| v50b4 | Analysis re-includes Prepaid (Prepaid+Fully Paid+Credit+Completed); template exact-dedupe on live sheet (85→57) |
| v50b5 | Quote-engine whole-£ rounding: holiday rates derived (base×1.15, daycare £33→£32), evening ×1.15 then ×1.25, prepayment rounded (£75→£38/£37) |
| v50b6 | Cross-year/month revenue split for Analysis + P&L (`bkMonthFractions`, pro-rated by nights; DB stays one row) |
| **v51b1** | **Feature 1: Availability Calendar** — month + week views, 4-place capacity, drop-off/pick-up times (new folder CRM App v51). Multi-dog UX & room allocation still open. |

---

## 12. Development Rules (important for future Claude sessions)

1. **Language**: Reply in Cantonese
2. **Security**: Credentials in `localStorage` only — never in source code
3. **Column references**: Always use `mkHdr()` / `rowFromMap()` — never column position
4. **Versioning**: Always bump `sw.js` CACHE string AND `index.html` footer on every code change
5. **Clone before big changes**: Create a new version folder before major feature work
6. **`b.ri` for mutations**: Always use row index (`ri`) for update/delete operations, not just `b.id`
