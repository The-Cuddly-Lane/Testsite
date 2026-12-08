# Feature checklist: v85 → new look (option A)

The new look **re-skins** v85; it does not rebuild it. `app.js` is unchanged, so every save, sync and calculation works exactly as before. Two files are added (`theme.css`, `nav.js`), and `index.html` and `sw.js` only gain the lines that load them.

## Where everything is now

| v85 | New look: phone | New look: desktop (≥ 900px wide) |
|---|---|---|
| Dogs → Profiles (Today's board, search, all dogs, register) | **Today** tab | Sidebar → Dogs → Today & dogs |
| Dogs → Calendar (month / week / hour, check dates) | **Calendar** tab | Sidebar → Calendar |
| Dogs → Bookings | **Bookings** tab | Sidebar → Bookings |
| Dogs → Activities | More → Activities | Sidebar → Activities |
| Feeding board (button on Today's board) | Still on the board, plus **+** → Feeding board, and More → Feeding board | Sidebar → Feeding board |
| Check dates (🔎 on Calendar) | Still on Calendar, plus **+** → Check dates, and More → Check dates | Sidebar → Check dates |
| Customers → To-Do | **To-do** tab, with the count badge | Sidebar → To-do, with the count badge |
| Customers → Templates / Quote / Rates | More → … | Sidebar → Customers → … |
| Business → Analysis / Costs / P&L / Training | More → … | Sidebar → Business → … |
| Settings (text size, Google Sheets, PIN, create sheet structure) | Settings button (top right), or More → Settings | Same |
| Sync | Sync button (top right), or More → Sync | Same |
| Section sub-tabs (Profiles / Calendar / Bookings / Activities …) | Still shown as a chip row under the header | Same |
| Dog profile, register / edit, all modals and pop-ups | Unchanged; reached the same way | Unchanged |
| Register new dog, new booking | Same buttons as before, plus **+** → Register a new dog / New booking | Same |

New in this version: a bottom tab bar (phone) and sidebar (desktop), a **+** button, **Appearance** (Light / Dark / Auto) and **I am** (Katie / Osbert) in Settings. "I am" is only remembered on the device for now; logs do not record it yet, because that needs a new `By` column in the sheet.

## How it was checked

Automated run in headless Chrome at 390px (phone) and 1280px (desktop), against a fake Google Sheet so no real data was touched:

- All 110 functions that buttons call (`onclick="…"`) still exist.
- Every destination in the tab bar, More sheet and sidebar opens the right v85 screen: board, calendar, bookings, activities, check dates, to-do, templates, quote, rates, analysis, costs, P&L, training.
- The **+** → New booking action opens the v85 booking form.
- Light and dark mode switch, and the setting is remembered.
- No JavaScript errors, no alerts, no sideways scrolling.

Not checked: saving to a real Google Sheet (unchanged code), real phones, and every pop-up in dark mode. Some old inline colours may still look off in dark mode; report any you see.

## Sync and Google's read limit (sync-fast.js)

- Google allows about 60 read requests per minute per user. v85 started the Sync **twice** on every page load and read each tab separately (about 28 requests per load), so a few reloads in a minute showed "Quota exceeded".
- Now the first Sync starts once, after all scripts load. Tapping Sync while one is running joins the running one. All tabs are read in one `batchGet` request after one small request for the tab list. A page load sends about 4 requests.
- Tabs that don't exist yet, or a failed prefetch, fall back to the old one-request-per-tab reads. The re-read before a write (safe-write.js) always goes to the sheet, never the Sync cache.
- A quota error now reads: "Google is limiting how often the app can read the sheet. Wait a minute, then tap Sync."

## Feeding board and Settings are pages (Nov 2026)

- **Feeding board** is now a page under Dogs, named "🍽️ Feeding" and placed next to Profiles, Calendar, Bookings and Activities. It used to be a full-screen overlay. You can open it from the chip, the sidebar or More, the "+" sheet, or the Feeding board button on Today. "+Log" opens a dog's feeding view on the same page. Back returns to the board, or to the page you came from when the view was opened from a dog card or profile. Tile taps, Mark all done, edits and the add-log buttons are unchanged. `#feedingOverlay` stays in the HTML, unused.
- **Settings** is its own page rather than a panel over the top of the current page. The original `#setupBar` is moved into it unchanged.

## Motion (motion.js + polish.css)

Movement taken from the component wall; none of it changes data or what a button does.
- Sliding indicators: section chips, Settings (Appearance, I am), profile tabs, booking tabs, calendar view.
- Pop: the chip, feeding tile, To-do tick, stat tile or PIN key you tap springs. It still pops when the list re-renders.
- Save buttons: a spinner while saving, then ✓ (green) when done. A shake (red) appears if it failed, including when the save ends with an error message such as "Nothing was saved".
- Copy buttons flip to "✓ Copied".
- The Today numbers count to their new value, and the To-do badge bumps when it changes.
- Pages fade in, modals and the + sheet slide up with a spring, Today cards come in one after another, and progress bars fill. Toasts are white cards with a time bar. The + turns into × while its sheet is open.
- If the device has "reduce motion" turned on, all of this is off.

## Bookings in Google Calendar (gcal-bookings.js)

- Bookings use the same calendar as meet & greets (Settings → Google Calendar), with different content. A booking event is titled like "🌙 Rex · Boarding (Sam)" and coloured by service. Its description holds the dates, owner, phone, drop-off and pick-up places, status and booking ID. A meet & greet event stays "🤝 Meet & Greet — …".
- Saving a booking adds or updates its event. Quoted and Cancelled bookings have no event, and one is removed if it existed. Deleting a booking removes its event. A booking with times becomes a timed event; a booking without times becomes an all-day event that runs through its end date.
- Settings → **Add all upcoming bookings** fills the calendar once. It is safe to run again, because it updates events rather than duplicating them.
- Each event ID is stored in a new Bookings column, `GCal_EventID`, which is added automatically. The booking form never writes that column. Each event also carries its booking ID privately, so if the ID is lost the existing event is found and updated rather than duplicated.
- Sync is one way only. Changes made in Google Calendar are not copied back into the app yet.

## Auto-sync (autosync.js)

- While the app is on screen it syncs every 60 seconds. It also syncs straight away when you come back to it after 30 seconds or more away. It pauses when hidden or offline.
- It skips a minute when someone is busy: a form or sheet is open, the cursor is in a box, the PIN screen is up, or the page may hold unsaved work (Profile, Quote, Rates, Costs, Templates, Training, Register, Settings, a dog's feeding edit).
- It redraws quietly: Today is not blanked to "Loading…" and cards don't replay their entrance. The Sync button still works the same.
- Each sync is about 3 read requests, so two phones use about 6 of Google's roughly 60 per minute.

## Other calendars (gcal-view.js)

- Settings → Google Calendar → **Other calendars to show** → **＋ Add calendar** (name + Calendar ID). You can add as many as you like and remove one with ×. The calendar is checked before it is added. The list is shared by every device through Rates (`tcl_viewcals`).
- Each calendar must be shared with the service account; "See all event details" is enough.
- Events show as coloured lines in the Month view, with up to 3 per day and "+n more" beyond that. The Hour (day) view lists them as well. Tapping one opens its details and a link to Google Calendar. All of this is view only.
- Events the app itself put in Google Calendar (bookings, meet & greets) are left out, so nothing shows twice.
- Each calendar costs one read request per month shown, refreshed every minute with auto-sync.

## v86 merged into Testsite (Nov 2026)

Every change in the v86 reference build (`v86/`, written up in `docs/`) is now part of the test site, merged into the Testsite code. All earlier Testsite work is kept: safe writes, navigation, the option A look, meet & greets, Google Calendar, auto-sync and motion.

- **#40 order hub:** the booking Checklist holds the whole journey. It shows a ▶ Next cue, ✉️ Copy buttons that fill each message from the booking, and steps that tick themselves (prepay, meet & greet, quote).
- **#66:** owner email plus emergency contact address and email, with a To-Do when any of them are missing.
- **#67:** a new dog staying 3+ nights needs a trial night first, with a 🌙 Create button for the 1-night booking.
- **#68 / #69 / #70:** a Compatibility card on the profile, with Tong Tong at the top. "Trial" is now called "Compatibility".
- **#71:** the Good / Suitable column fix.
- **#72 / #73 / #86:** meet & greet and quote can happen in either order; documents and consent are steps; packing list.
- **#74:** final payment is due 2 days before drop-off and shows red when overdue.
- **#75:** ⚑ watch list.
- **#76:** ⬇️ Arrivals / ⬆️ Pick-ups today strip.
- **#77 / #79:** review and pick-up reminders.
- **#78:** 📷 / 🚫 photo consent.
- **#81:** a reason is asked for when logging Not good / Fight.
- **#82:** Feeding board "Log for all" (group outing or activity).
- **#84:** bulk feeding only covers dogs whose owners agreed to feed together.
- **#80:** loyalty settings and the profile progress line. As in v86, nothing is taken off the quote automatically yet.

Testsite additions on top:
- **Missing v86 columns are added:** after each Sync, any v86 column the sheet lacks is appended at the right. On Dogs these are `Email`, `EmergencyAddress`, `EmergencyEmail`, `WatchList` and `WatchNote`. On Bookings they are the six new `WF_*` columns and `WF_Selfie`. Without them, those values would be dropped.
- **Consent in the Sync batch:** Consent is now read in the same single batch request as the other tabs.
- **Separate saved settings:** `storage-ns.js` keeps the test site's saved settings apart from the live app's. All three apps live on `the-cuddly-lane.github.io`, so before this they shared one browser storage: choosing the test sheet in Testsite also switched the live app on that phone. Testsite now uses `tst:` keys and `v86/` uses `v86:` keys. Existing values are copied once, so nothing needs typing again. The live app keeps its own keys and is not touched.

## Customer requests, 29 Nov 2026

- **Collected before 12:00 → no PM care.** When a dog's booking ends today with a pick-up time before noon, PM Walk, Dinner and Med PM default to "—" (N/A, grey). This applies on the Feeding board, in the dog's feeding view, on the Today card chips and in the daily log form. "Mark all done" also gives that dog N/A for those items. Tapping a chip can still change it.
- **Failed trial is flagged on a new request** (`failed-trial.js`). A dog counts as having failed a trial when any Compatibility record involving it is Fight, Not suitable or Not good. A red warning names the result, the other dog, the date and the reason (Observations). It appears:
  - in the booking form when that dog is picked;
  - in Check dates when the dog is picked or the dates are checked;
  - at the top of the dog's profile.
  The Bookings list and the Today cards also show a "⛔ Failed trial" tag. If no reason was logged, the warning says so.

## Brand colours with a glass finish (tcl-v111t1)
- New `brand-glass.css`, loaded after `polish.css`: colours taken from the logo (orange `#FF751F`, cream `#FEF9E2`), warm glow behind the page, dark-brown text.
- Frosted glass on the header, section chips, bottom tabs and pop-up sheets. Cards are only slightly see-through so tick buttons and warnings stay readable outdoors.
- Small text and links use a darker orange (`#C24E08`) because the logo orange is too light for small text on white.
- Logo shown in the header and on the PIN screen. Dark mode uses a warm brown instead of black.

## Cleaner, easier layout (tcl-v112t1)
- Desktop: the sidebar is the only navigation (section chips hidden), logo in the sidebar, "+ New" button in the header replaces the floating +, duplicate Feeding board button hidden.
- Section chips and page titles without emoji, to match the line icons.
- Bookings: dates read "Mon 7 Dec → Fri 11 Dec · 4 nights"; balance reads "£190.00 due", "£20.00 credit" or "Settled" instead of a minus sign.
- Bookings on phones: search and status stay visible; service and date filters sit behind "More filters", which shows how many are on.

## Less wasted space, to-do by urgency, quick notes (tcl-v113t1)
- Text size "Normal" is now 1 on every device (laptops used to start at 1.25). Saved choices are moved once to the new scale. Cards, stats, headings and buttons are tighter; touch targets stay at least 32–36px.
- To-do list is split into "Here now", "Coming up" and "Finished — still to tidy up", with a dog count each.
- Quick note (＋ menu, or "＋ Add note" on a dog's profile): pick a dog (on-site dogs first, or search by dog/owner/ID), pick a type (Behaviour, Health, Owner said, Incident, Other), write, save. Saved to a new "Notes" tab (Date, Time, CustomerID, DogName, Type, Note, By), created on first save. The latest 5 notes show on the profile.

## Compact pass 2 and quieter scrollbars (tcl-v114t1)
- Smaller headings, stats, dog cards, header and sidebar (216px). Phone touch targets stay at least 32px.
- Thin warm scrollbars everywhere; the sidebar's scrollbar is hidden until you hover it.
- Inputs get a visible edge, so the number boxes in Settings (loyalty) no longer disappear into the card.

## Text size fills the screen (tcl-v115t1)
- Small no longer leaves a grey strip at the bottom; Large/XL no longer cut off the bottom of the page. The page height is divided by the text-size zoom.

## P&L dashboard redesign (tcl-v116t1)
- New `pl-dash.js`: hero card (net profit, margin, change vs the same period last year), cash in / costs with target progress, average profit per month.
- Smooth cash-in vs costs chart with hover (crosshair and tooltip with cash in, costs, profit), dashed cash-in target line when targets are set. Chart sizes itself to the screen, so it no longer becomes huge on a wide monitor (page max 1180px).
- Profit by month bars (green above zero, red below) with best and lowest month; cash in by service.
- The targets table stays below so Save Targets works as before.
- Bug fix: costs and September bookings were left out of September. Chrome writes the short month as "Sept", which did not match "Sep". Month keys now come from the month number.

## Multi-dog quotes, loyalty in the quote, clearer price (tcl-v117t1)
- #87: "Same owner — add their other dog" bar on Quote (matched by phone number or owner name); "Dogs on this line" chips to take a dog off one line for different dates; price card grouped per dog with subtotals; "Per dog:" block in the message.
- #80: "Loyalty this year" box offers each dog's earned free night / free day care day and past-customer %, ticked by default, applied to the total, prepayment and message; the free night/day is written to the new booking's DiscountNotes so it is counted as used. Free nights and free days are now counted separately. Price-lock shows a reminder only (old rates aren't stored).
- Price: light card with total, prepayment and balance at the top, then per-dog lines and savings; copy buttons tidied (one main button).
- Boarding / dog-sit pick-up time now defaults to the drop-off time, with a note when a later pick-up adds the extra-hours charge (previously the 18:00 default added a full extra night to every boarding quote).
- New doc: `docs/ACCEPTANCE_CHECKLIST.md`.
