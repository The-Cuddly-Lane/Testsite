# The Cuddly Lane CRM — App Overview

> Portable reference describing **what this app is**. Written for an AI assistant (or a new developer) picking the project up cold. Current line: **v85 deployed (2026-09-13), v86 is the working folder** (`tcl-v86b1`).

---

## 1. What it is

A single-user / small-team **CRM and operations app for a home-based dog boarding & daycare business** ("The Cuddly Lane", run by Katie & Osbert in the UK). It manages the full customer journey — enquiry → availability/overlap check → meet & greet → quote → booking → daily care logging → payment → post-stay review — plus the business admin around it (rates, costs, P&L, analysis, staff CPD training records).

It is a **mobile-first Progressive Web App (PWA)**: one HTML page + one JS bundle, installable to a phone home screen, works offline for the shell, and reads/writes all its data live from a **Google Sheet** backend.

**Primary device:** phone (iPhone, ~375px). Also used on laptop (desktop gets a 1.25× default zoom). Almost every layout is tuned to avoid horizontal scroll at 375px.

## 2. Who uses it

- **Katie & Osbert** — owners/operators. They do bookings, daily feeding/medication/walks, messaging customers, quoting, and the books.
- Not multi-tenant, no login/roles inside the app — access is controlled by who holds the Google credentials.

## 3. Tech stack & architecture

| Layer | What |
|---|---|
| Frontend | Plain **HTML + vanilla JavaScript** (no framework). `index.html` (markup + CSS) + `app.js` (~370KB, all logic). |
| App shell | PWA: `manifest.json` + `sw.js` (service worker) + `icon-192.png`. |
| Backend / DB | A **Google Sheet** (one spreadsheet, many tabs). The app is the only UI; the sheet is the database. |
| Data access | Google Sheets API (read/write by **header name**, not column letter) over OAuth, plus a service-account key for some paths. |
| Hosting | Static files served from a folder (deployed as a PWA). No server-side code of our own. |

**Service worker rule (critical, fixed in v82):** `sw.js` caches **only the same-origin app shell** (html/js/css/icons) and goes **network-only for all cross-origin requests** (the Google Sheets & OAuth APIs). Never cache API reads — doing so caused saved edits to appear to "revert" on re-entry. The `CACHE` constant (`tcl-vNNb1`) is bumped every version so old caches purge on deploy.

**Live backend identifiers** (see `CRM_APP_CONTEXT.md` for the authoritative, up-to-date copy):
- Live Google Sheet ID: `[live sheet ID: ask Katie]`
- Service-account key file: `[service-account key file: held by Katie, never commit]` (edit access; **no Drive quota → cannot `files.copy`**, so sheet backups are done by local values-dump into `_sheet_backups/`).

## 4. Data model (Google Sheet tabs)

Defined in `app.js` as `TABS`. The app reads each tab into memory and maps rows **by header name** — so new columns are always **appended to the RIGHT**, never reordered.

| Tab | Holds |
|---|---|
| `Dogs` | The dog + owner profile (one row per dog). `CustomerID` (CID) is the primary key. |
| `Bookings` | One row per booking/stay. Has the workflow checklist flags (`WF_*` columns). |
| `Daily-Log` | Per-dog per-day care record (feeding, meds, walks, hygiene, activity). |
| `Health-Log` | Health incidents / notes. |
| `Fight-Log` | Dog fight / incident records (injuries etc.). |
| `Transport-Log` | Pet-taxi / transport records. |
| `Trial-Log` | **Compatibility records** — which dogs met, and the result (drives the whole compatibility engine). |
| `Costs` | Business expenses & marketing spend. |
| `Targets` | Revenue targets (for P&L). |
| `Staff-Training` | CPD / staff training records (+ repeat-reminder columns). |
| `Consent` | T&C consent records (version + signed date). |
| `Templates` | Shared message-template library (categories incl. "Overlapped"). |
| `Activities` + `Activity-Log` | Enrichment-activity library + logged activities per dog. |
| `Rates` | Pricing + app settings (e.g. `tcl_tc_version`, zoom default). |

### Key fields / schema notes
- **Dog ID (CID)** = `CustomerID`. `genId()` produces the house format `TCL-XX####` (e.g. `TCL-CB1017`), uniqueness-checked. Two legacy non-standard CIDs are kept as-is; all **new** ones follow the house format.
- **Booking ID** = `nextBkId(sd)` → `BK-BD-YYMM-XXXX`. Old sequential `BK-BD-###` IDs remain valid. Edit/delete/persist paths resolve bookings by **row index (`b.ri`)**, not by booking ID. Cross-sheet logs key on **CustomerID + DogName + Date**, not on booking ID.
- **Profile sections** (`_PROF_SECTIONS`, per-section inline editing): Basic Info · Food & Health · Behaviour & Routine · Staff Remarks · Owners & Contacts.
- **Safe-write pattern** (important): write paths re-resolve the target row by **CID** from a **fresh read** before `updateRow` (prevents writing to a stale row / status-revert bugs). See `saveDogRow`, `saveBk`, `savePhotoToSheet`.

## 5. Services offered (with their emoji)

`svcIcon` / `svcDisplay` render a consistent emoji in front of every service name:

💤 Boarding · ☀️ Day Care · 🏅 Training · 🐕 Dog Walk · 🔑 Drop-in · 🪑 Dog Sit · 🚕 Pet Taxi

## 6. Navigation map

Three top-level sections (the `snav` bar), each with sub-tabs (`SECTIONS` in `app.js`):

- **Dogs** → 🐾 Profiles (*Today's Board*, the home screen) · 📅 Calendar · 📋 Bookings · 🎯 Activities
- **Customers** → ✅ To-Do · ✉️ Templates · 🔢 Quote · 💷 Rates
- **Business** → 🔍 Analysis · 💸 Costs · 📈 P&L · 📚 Training

Plus screens reached contextually: **Settings** (header button — connect Google, zoom, T&C version), **Check Dates** (availability + compatibility overlap search), **dog Profile**, **Register** (new dog), and the full-screen **Feeding board / per-dog feeding view**.

(For a screen-by-screen walkthrough see `USER_GUIDE.md`.)

## 7. Signature features

- **Today's Board** — on-site & upcoming dogs as cards; each card shows service emoji, a red outstanding-task bubble, and a LIVE badge; "All other dogs" collapsed by default for performance.
- **Feeding board** — one page of every on-site dog's food + medication + today's routine, with bulk "Mark all done" bars (AM Walk / Breakfast / Med AM / PM Walk / Dinner / Med PM) because dogs are fed & walked together; per-dog status chips are tappable.
- **To-Do** — auto-computed pending actions per booking (missing daily logs, workflow checklist steps, high-priority vaccination-expired / emergency-contact-missing reminders, staff-training repeats, "take a selfie" for boarders). Live > New > Completed ordering, clickable filter pills.
- **Check Dates (overlap engine)** — month-grid of who's on-site, data-driven **compatibility risk** from Trial-Log (Met-before: Friends/Good 🟢 · Ignore ⚪ · Not Good 🟡 · Fight 🔴; else "not met before"), intact-dog ⚠️ alerts, and a **message builder** that fills the user's own templates with each dog's breed/age/gender/neuter/weight/photo link for new- and existing-customer approval messages.
- **Quote** — multi-service quote calc. Boarding nights use ONE shared `stayNightsHrs()` (nights = calendar-date difference; extra hours only when pick-up time-of-day > drop-off time-of-day) — fixes a recurring off-by-one night bug.
- **Booking modal** — 3 tabs: Details · Checklist (phased workflow, completed steps hidden by default) · Logs (all daily/health/fight/transport/trial log history for that dog within the booking dates, + compatibility reminder).
- **Analysis / P&L / Costs** — revenue, average stay, occupancy, Customer LTV, with a sticky year filter + "All Time".
- **Staff Training** — CPD records with repeat reminders, Bristol-export support.

## 8. Version & deploy model (how releases work)

- Each change batch lives in its **own folder** `CRM App vNN`, with the version string `tcl-vNNb1` in **both** `sw.js` (`CACHE`) and `index.html` (`#verFooter`).
- **Rule: never edit a deployed version in place.** Once a version is deployed, the next change starts with a fresh clone + version bump (the clone routine). Deploy the frozen folder; edit the new clone; never touch the live one.
- The **authoritative project log is `CRM_APP_CONTEXT.md`** (header = current deployed/working state + clone routine; body = per-version changelog). The running change requests live in `TO_CHANGE_LIST.md`.
- Every change is verified in a **fake-data preview** before being confirmed (mock-data harness); `__preview*` scratch files must be deleted from a folder before deploy.

## 9. Related files in this folder

- `CRM_APP_CONTEXT.md` — authoritative, living project state + full changelog + clone routine.
- `TO_CHANGE_LIST.md` — **the combined to-do / to-change list**: a short status summary (open items, deferred, required sheet changes) at the top, then the full detailed running log of every change request (built before implementing, verified after). *(The former separate `TODO_LIST.md` was merged into this file on 2026-10-07.)*
- `The Cuddly Lane CRM — User Guide.docx` — end-user how-to (Word).
- `TEST — The Cuddly Lane (sample data).html` — standalone sample/test build.
- `_sheet_backups/` — JSON value-dumps of the live sheet. `_preview_harness/` — fake-data preview tooling.
