# The Cuddly Lane CRM — Example Workflows (step by step)

> How Katie & Osbert should use the app, scenario by scenario, down to which buttons to tap. Written against the **to-be app** (after the backlog in `TO_CHANGE_LIST.md` is built) and aligned to the **Policy & Procedure Pack v8**. Steps that need an un-built feature are tagged with their item, e.g. `[#40]`; steps that work **today** are tagged `[now]`.
>
> **Communication channels** (the app generates the text; you paste & send):
> - **New customers:** WhatsApp / **Rover**
> - **During a booking:** WhatsApp / **Signal**
> - **Internal (staff):** the Cuddly Lane WhatsApp group (e.g. luggage photos)
>
> **Golden rule:** the **Order** is the home of a booking's whole journey. You can leave at any step and reopen the order to carry on — see Scenario 2. Licensed for **4 dogs** at a time (N/4).

---

## Scenario 1 — A new dog enquiry: check dates, check with existing owners, log who's happy, offer a discount

*Osbert gets a WhatsApp/Rover enquiry: "Can you board Pepper (Cockapoo) 1–8 Dec?"*

**A. Open the enquiry & check availability**
1. Home → tap **➕ New enquiry** `[#40/R2]` (today: Dogs → 📅 Calendar → 🔎).
2. Enter dates **1–8 Dec** and the dog. If Pepper has no profile yet, tap **Quick-add** (name · owner · gender · spay/neuter) — full profile later `[now]`.
3. Tap **Check Availability**. The month grid shows occupancy per day (max **4/4**) and which dogs overlap `[now]`.

**B. Safety & compatibility check**
4. On the same screen, read each overlapping dog's compatibility colour — 🟢 friends/good · ⚪ ignore · 🟡 not good · 🔴 fight · "not met before" `[now, improved #68/#69]`.
5. Check the **"friendly with Tong Tong"** result for Pepper (every boarding dog must get on with the resident dog) `[#70]`.
6. Watch for a **⚑ Watch-list** flag on Pepper or its owner, and ⚠️ **Intact** / **under-1-year** blocks `[#75 / #85]`. If under 1 year → not accepted (policy §11).

**C. Meet & Greet (and quote — either order)** `[#72]`
7. On the order, the two steps **🤝 Meet & greet** and **🔢 Quote** are independent, each with its own date.
   - Usual: do the Meet & Greet first (30–60 min; assess sociability with Tong Tong, new environment, handling). Tap **Meet & greet ▸ mark done** — date stamped.
   - If the customer wants a price first: do **Quote** first; Meet & Greet logged later. Neither blocks the other.
8. **Trial night?** If Pepper is a **new dog boarding > 3 nights** (1–8 Dec = 7 nights → yes), the order requires a **Trial night** — a normal, charged 1-night Boarding booking before 1 Dec `[#67, policy §1]`. Tap **Add trial night** → pick the date → it becomes its own booking with its own prepay/final.

**C2. Right after the Meet & Greet — send the packing list & request documents** `[#86]`
8b. On the order, tap **📦 Send packing list** → **Copy** → send via WhatsApp/Rover. Covers: food (bring +1–2 days extra, policy §5), bedding/blanket, bowls, medication + instructions, lead/harness, toys/enrichment, crate if used, vaccination card. Marks `WF_PackingList`.
8c. Tap **📄 Request documents** → **Copy** → send. Asks for: up-to-date vaccination card (parvo/distemper/hepatitis/lepto — no titre), insurance details, and the **signed consent form** (link). Marks `WF_DocsReq` / `WF_ConsentSent`. *(These feed step 13 below.)*

**D. Ask the overlapping owners — and log who's happy** `[#81]`
9. On the order, tap **✉️ Ask owners** — the app lists every owner whose dog overlaps 1–8 Dec, and drafts an approval message with Pepper's breed/age/gender/neuter/weight (no private info) `[now, builder]`.
10. For each owner: tap **Copy** → send via **WhatsApp** (or **Signal** if mid-stay) → when they reply, set the toggle:
    - **✅ Happy** — recorded with date.
    - **⛔ Not happy** — recorded with date **+ a required reason** (e.g. "doesn't want their dog mixing", "bad past experience", "size/breed concern"). `[#81]`
11. If an owner is **not happy**, tap **Log it** on that response → choose:
    - **Compatibility note** (Trial-Log / "Compatibility") so it colours future overlap checks `[#69]`, and/or
    - **⚑ Add to watch list** with the reason, so it's flagged next time `[#75]`.
    *You now have an auditable record of every owner's answer and why.*
12. The order shows **"approvals: 3/4 happy"** — you can see at a glance whether it's safe to confirm.

**E. Documents, consent & payment**
13. Tap **📄 Documents & consent** `[#73/#84]` — collect vaccination card (parvo/distemper/hepatitis/lepto — titre not accepted) + insurance, and capture the **consent set**: mixing · **feed-together** · off-lead · **group walk (≤6)** · crate · **photos for FB/IG/Rover**. This normally happens **before prepayment** (soft gate — warns, doesn't hard-block).
14. Tap **💳 Prepayment** → **Copy** the prepay message → send → mark received. Booking confirmed `[#40]`.
15. **Final payment** auto-shows **due = drop-off − 2 days**; it'll flag red if unpaid by then `[#74]`.

**F. Offering a discount / loyalty** `[#80]`
16. In **🔢 Quote**, returning-customer benefits apply automatically from whatever is switched on in **Settings → Rates**:
    - 🎁 **Free-night accrual** (e.g. "every 7th night free" ≈ 14%) — shows "6/6 nights → 1 free available, apply?",
    - 🔒 **Price-lock** (returning within 12 months keeps last year's rate), and/or
    - **% past-customer discount**.
17. Tap the benefit to apply it; the quote shows the adjusted total before you send it. *(All three can be on; the quote shows the combined effect so you don't over-discount.)*

---

## Scenario 2 — Katie & Osbert jumping in and out (handoffs)

*Osbert starts an enquiry at lunch, then goes to work. Katie picks it up in the evening.*

1. **Osbert** does Scenario 1 steps A–C, then stops. Nothing to "save" — the order already holds everything `[#40]`.
2. **Katie** opens **📋 Orders**, taps Pepper's order. The order shows exactly what's done and what's left: ✅ Meet & greet · ✅ Quote · ⬜ Trial night · ⬜ Ask owners (1/4) · ⬜ Docs & consent · ⬜ Prepay.
3. She taps the next open step and carries on — each step has its **Copy message** button right there, so she never hunts in Templates/Quote `[#40/R7]`.
4. Same during a stay: either person opens the order or the **Today** board; both see the same live state (it reads/writes the shared Google Sheet). Whoever is free does the next thing.

> This is the whole point of the order-as-home change: no "where did we get to?", no re-deriving state, no double-messaging — the order is the single source of truth, so you hop in and out around your work/study schedule.

---

## Scenario 3 — Several dogs on-site at once: the daily care run

*Monday: Bella (in Mon 09:00), Max (in Tue 14:00), Luna (in Mon 18:30) — different food, meds, walks, times.*

**A. See the day at a glance**
1. Open **🏠 Today**. At the top, two time-sorted strips `[#76]`:
   - **⬇️ Arrivals today:** `09:00 Bella (Katie)` · `18:30 Luna (Sam)`
   - **⬆️ Pick-ups today:** (whoever leaves today, by time)
   *This is where the staggered drop-off/pick-up times live — not buried in each card.*

**B. Feed / med / walk — logged together in one page**
2. Tap **🍽️ Care board** `[#76, evolves the Feeding board]`. One page, **a row per on-site dog, columns for each routine** — Breakfast · Med AM · AM Walk · Dinner · Med PM · PM Walk · 🚕 Outing.
3. Each row shows that dog's **diet + medication inline** (e.g. "Raw 150g×2, no chicken · 💊 ear drops PM"), so you read the requirement and tick in the same place.
4. Doing breakfast for everyone at once: tap the **Breakfast** column's **✅ mark all done** bar `[now, bulk]`.
   - ⚠️ The bulk-feed **only ticks dogs whose owner consented to feed-together**; others stay separate per policy `[#84]`. A no-med dog auto-shows **N/A** for the med columns.
5. One dog differs (Max = ear drops PM only, no dog parks): his row still shows his own values; tapping his **Med PM** cell cycles ✓ done / ✗ refused / — N/A `[now]`.
6. **Group walk / outing:** tap **🚕 Outing ▸ log for group** → select the dogs that came (max 6, group-walk-consented only) → one tap writes a Transport/Activity log for each `[#82/#84, policy §7]`.
7. Something off (Luna off her food, a scuffle): tap **＋ note / incident** on that dog's row → pick 🩺 Health or ⚠️ Incident → it writes to Health-Log / Fight-Log `[now]`. *(These are your licence records — kept 3 years.)*

**C. Photos & updates to owners**
8. Snap selfies/updates during the day. A **📷 OK to post / 🚫 no photos** badge shows on each dog from its consent `[#78/#84]`.
9. Send a quick update to an owner mid-stay via **WhatsApp / Signal** (copy from the order).

---

## Scenario 4 — After pick-up: wrap up, review, photos

1. On the order, tap **⭐ Ask for a review** → **Copy** the review message (with your review link) → send via WhatsApp/Rover → mark done `[#77]`.
2. Tap **📱 Post photos** → the app lists only the stay's **consented** dogs + the photos you took → post to FB/IG/Rover yourself (the app tracks, it doesn't auto-post) `[#78]`.
3. Finish **post-stay review**, update staff notes & database — all on the order `[#40]`.
4. **Pre-pick-up reminder** (set earlier): 1–2 days before pick-up the app had prompted **📩 Remind [owner]** (pick-up time + any balance), ideally merged with the final-payment reminder `[#79/#74]`.
5. Records (Daily/Health/Fight/Transport/Trial) remain in the sheet for **3 years** — inspection-ready `[policy]`.

---

## Quick reference — where things live (to-be)

| You want to… | Go to | Item |
|---|---|---|
| Start a new enquiry | 🏠 Today → ➕ New enquiry | #40/R2 |
| Check dates / overlaps | Check Dates (month grid) | now |
| See compatibility / Tong Tong / watch-list | Check Dates + dog profile | #68/#70/#75 |
| Record owner happy/not-happy (+reason) | the order → Ask owners | #81 |
| Add a trial night | the order → Add trial night | #67 |
| Collect docs + consent | the order → Documents & consent | #73/#84 |
| Take prepay / final payment | the order → Prepay / Final | #40/#74 |
| Daily feed/med/walk/travel | 🏠 Today → 🍽️ Care board | #76/#82 |
| See who arrives/leaves & when | 🏠 Today → arrivals/pick-ups strip | #76 |
| Log health / incident | Care board row → ＋ note | now |
| Ask for a review | the order → ⭐ Ask for a review | #77 |
| Post photos (consented only) | the order → 📱 Post photos | #78 |
| Apply loyalty / discount | 🔢 Quote (auto from Rates) | #80 |

---

*Aligned to Policy & Procedure Pack v8 (meet & greet, trial > 3 nights, feed-together consent, group walk ≤6, 3-year record retention, under-1-year not accepted). This describes the target flow; build order and open confirmations are in `TO_CHANGE_LIST.md`.*
