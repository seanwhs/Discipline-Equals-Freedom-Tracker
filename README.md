# Discipline = Freedom · Daily Command & Habit Tracker

Companion tool for a **Behavioral Operating System (BOS)** — from the book
*Stop Motivating Your Brain, Architect a Behavioral OS* (chapter:
**Operating the Daily Command Tracker**).

Live: https://seanwhs.github.io/Discipline-Equals-Freedom-Tracker/

> **Purpose, intentionally narrow:** execute your daily non-negotiables,
> hold a realistic tough-day floor so you **never hit zero**, and recover
> quickly when a day slips off course.

Most habit trackers fail because they demand too much maintenance when you
are busy, or they treat every day as an all-or-nothing pass/fail exam.
This one does neither. A hard day is not a failed day — it is a
**Minimum Viable Standard (MVS)** day.

If you are offline or away from your screen, fall back to
**Appendix C (Daily Operating Dashboard)** in the book. The book works
without this tracker. The tracker just makes the book easier to run.

---

## Files — deploy all four together

| File | What it is |
|---|---|
| `index.html` | Markup + modals. Loads `index.css` and `script.js`. |
| `index.css` | Scrollbars / card transitions only. |
| `script.js` | All logic: state, rendering, history, backup, degraded mode. |
| `README.md` | This file. |

**Do not deploy `index.html` alone.** It contains no inline logic — without
`script.js` the buttons do nothing, and without `index.css` the cards lose
their transitions. Push all files in the same commit, then hard-refresh and
confirm `script.js` returns 200 (DevTools → Network), not 404.

Local preview: open `index.html` in a browser, or serve the folder
(`python3 -m http.server`) and open `http://localhost:8000`.

---

## What this app is — and is not

- **No accounts. No logins. No cloud database. No hidden telemetry.**
- All habit data lives in your current browser's `localStorage` under the
  key `discipline_freedom_tracker_v1`.
- Habit data never leaves your browser. There is no backend and no analytics
  on your data.
- One honest caveat: the page loads Tailwind via CDN and fonts from
  Google Fonts, so those third parties see a page-load request (as with
  any site using a CDN). They do not receive your habit data.
- Data lives in **this browser only**. Clear the cache, switch browser or
  device, and your streak goes with the old browser — unless you exported
  a backup (see below).

---

## Core mechanics at a glance

### The four habit pillars — in this order

Habits are organised so the day has a clear rhythm, wake-up to lights-out:

| # | Pillar | Job |
|---|---|---|
| 1 | **The Morning Anchor** | Zero input before output. Protect focus before the world makes demands. |
| 2 | **The Execution Block** | Single-tasked deep work during peak cognitive hours. |
| 3 | **The Evening Shutdown** | Review, stage tomorrow's environment, disconnect cleanly. |
| 4 | **Core Non-Negotiables** | Daily standards that forge long-term self-command. |

> The chapter draft at one point lists the pillars out of order
> (“3. 4. Core Non-Negotiables”). The order above is the one the app
> actually uses, and the one to quote.

### Peak vs. Minimum Viable Standard (MVS)

Every habit defines **both**:

- **Peak** — the full target.
- **MVS floor** — the low-friction version you can do on your worst day.

Holding the MVS floor on a hard day preserves identity and momentum
instead of letting a tough schedule force a zero-day.

### Weighted Daily Execution Score

- A habit checked off in **Peak** mode contributes **1.0** weight.
- A habit checked off in **MVS** mode contributes **0.75** weight.
- The progress bar splits green (**Peak**) and amber (**Min Viable**), so
  you see both *how much* you executed and *how* you executed it.
- 4/4 on MVS = 75%, not 100%. Floor preserves identity; Peak builds
  momentum.

### Consistency Streak & History Log

- Your streak tracks unbroken days.
- Completing at least one habit before resetting a day lets your streak
  advance by **+1** on **Reset Day**.
- **+ Bank Day** (and the small **+ / −** next to the streak) lets you
  manually adjust the streak — e.g. you forgot to tap Reset Day yesterday.
  This is a correction tool, not a leaderboard. Use it honestly.
- **Reset Day** and new-calendar-day rollovers both log a daily snapshot
  into **History & Review**. Rollover does **not** auto-bank a streak.

---

## How to use it: step-by-step

### 1. Start the day with one clear target

Type your #1 non-negotiable outcome into **Primary Objective
(TOP 1 PRIORITY)**. Keep it specific enough that at the end of the day
you know whether it happened.

### 2. Execute across your pillars — and scale down when needed

Click the checkbox next to each completed standard. If a block feels out
of reach — or your whole day is compressed — switch that habit's toggle
from **Peak** to **Min Viable**, or click **Degraded Mode** in the top
bar to shift *every* habit to its MVS floor at once.

### 3. Customise your habits to fit real life

The app ships with these starter habits (edit or replace any of them):

| Pillar | Time | Habit | Peak | MVS |
|---|---|---|---|---|
| 1. Morning Anchor | 06:30 – 07:15 | Zero-Input Morning Activation | Wake on first alarm, 500 ml water, 15-min sunlight walk / mobility — zero phone | No snooze, 1 glass of water, 2 mins stretching before touching phone |
| 2. Execution Block | 07:30 – 09:00 | Deep Work & Build Block | 90 mins uninterrupted single-tasking on #1 priority (phone in other room) | 20-min timer on #1 priority, notifications silenced |
| 4. Core Non-Negotiables | 17:00 – 18:00 | Training & Physical Reset | 45–60 min strength training or Zone 2 run | 10-min brisk walk or 25 pushups + squats (never hit zero) |
| 3. Evening Shutdown | 21:30 – 22:00 | Shutdown & Next-Day Prep | Write tomorrow's Top 3, stage clothes / workspace, phone docked outside bedroom | Write #1 priority for tomorrow on a sticky note & put phone on airplane mode |

> Names above are the exact names in `script.js` (`DEFAULT_HABITS`).
> Earlier drafts used longer names (“90-Minute Deep Work Block”,
> “Physical Training & Stress Reset”, “Environment Stage & Digital
> Sunset”). Use the names in this table when quoting the app.

- Click **Add Habit / Time Block** (or **+ Add to Pillar**) to create a new
  standard with a time window, a Peak Standard, and an MVS.
- Click the pencil icon on any habit to adjust its wording or time block.
- Click the trash icon to remove an item. A toast appears with
  **Undo** — click it within 5 seconds to restore the habit. The
  **Undo Delete** button in the header restores the last deleted habit
  too.

### 4. Run the 60-Second Bad-Day Card when things slip

Click **Bad-Day Runbook** when a morning starts late, a meeting runs
over, or fatigue hits early. Work through the four stabilisation steps:

1. **Acknowledge Without Shame** — guilt wastes energy; treat the slip as data.
2. **Identify the Friction Point** — pinpoint the exact trigger / environment flaw.
3. **Execute Next 5-Minute Win** — pick any remaining habit, switch it to MVS, do it for 5 minutes right now.
4. **Stage Tonight's Shutdown** — lay out tomorrow morning's gear / water now so tomorrow starts on rails.

Optionally record what caused the friction in **Friction Diagnostic**.
Click **Switch All to MVS Floor** inside the card to lower the bar for
the rest of the day. Click **Back on Track** to close.

### 5. Close the day, review trends, back up your data

- **End-of-day rollover — Reset Day:** click **Reset Day** to log
  today's snapshot and start a fresh slate. If you completed at least
  one habit, streak **+1**.
- **New-calendar-day rollover:** opening the app on a new calendar date
  (`YYYY-MM-DD`) logs the previous day's snapshot exactly as it stood
  and clears completed checkboxes automatically — **without**
  auto-banking a streak. Banking only happens when *you* tap
  **Reset Day** (or **+ Bank Day**).
- **7-Day Review — History & Review:** click **History & Review** to
  inspect 7-Day Avg Score, Active Floor Days, Peak vs. MVS completion
  split, and recent daily logs (including saved Top 1 objectives and
  friction notes). History keeps one snapshot per day, capped at 90 days.
  **Clear History Log** wipes the log only — habits, streak, and Top 1
  are untouched.
- **Monthly backups — Export / Import Backup:** click **Export Backup**
  to download a `.json` file; **Import Backup** restores it. Imports are
  sanitised: bad pillars fall back to Core Non-Negotiables, bad streaks
  clamp to ≥ 0, and a corrupt file is rejected with a toast instead of
  bricking the app.

---

## Practical scenarios

### Scenario A: The compressed, high-pressure workday

> **Situation:** You wake up 35 minutes behind schedule; back-to-back
> calls start at 8:30 AM. Your full deep-work block and workout will not
> fit cleanly.
>
> 1. Set **Primary Objective** to a tight, realistic win — e.g. *“Ship
>    the revised client proposal before 4 PM.”*
> 2. Click **Degraded Mode** so habits show their **MVS Floor**.
> 3. Run a **20-minute focused sprint** for *Deep Work & Build Block*
>    and a **10-minute brisk walk** for *Training & Physical Reset*;
>    check both off.
> 4. **Result:** you do not hit zero. The bar shows amber Min Viable
>    execution, the score reflects honest partial credit, and the
>    streak stays intact.

### Scenario B: Recovering from a derailment mid-day

> **Situation:** You stayed up too late scrolling, checked messages first
> thing, and lost the morning anchor. Frustration tempts you to write
> off the day and restart next Monday.
>
> 1. Click **Bad-Day Runbook**.
> 2. Check *1. Acknowledge Without Shame* and *2. Identify the Friction
>    Point*, typing *“Phone left next to bed; checked notifications
>    before getting up”* into **Friction Diagnostic**.
> 3. Click **Switch All to MVS Floor**, then complete *3. Execute Next
>    5-Minute Win* by doing a single small habit right now.
> 4. Later, run *4. Stage Tonight's Shutdown* by setting out tomorrow's
>    water and workspace.
> 5. **Result:** a bad morning does not become a wasted 24 hours or a
>    second missed day.

### Scenario C: Weekly pattern check before planning next week

> **Situation:** Sunday evening. You want to see whether your habits are
> realistic or whether one part of the routine keeps getting skipped.
>
> 1. Open **History & Review**.
> 2. Look at **7-Day Avg Score**, **Active Floor Days**, and
>    **7-Day Wins Split** (Peak vs. MVS).
> 3. Scan recent entries for repeated **Friction** notes or low-score
>    days. If *Training & Physical Reset* (17:00 – 18:00) keeps colliding
>    with late work, edit that habit's time block or tighten its MVS
>    floor so the system matches reality rather than willpower.

---

## Quick reference

- **URL:** https://seanwhs.github.io/Discipline-Equals-Freedom-Tracker/
- **Golden rule:** never let a hard day become a zero day — switch to
  **Min Viable (MVS)** and keep moving.
- **Where data lives:** in your current browser's `localStorage`
  (`discipline_freedom_tracker_v1`). Export a JSON backup monthly, or
  use **Appendix C** in the book when offline.
- **Keyboard / modal:** `Esc` closes any open modal; clicking the
  backdrop closes it too.
- **If saving fails** (quota full / storage blocked) the app tells you
  with a toast — export a backup immediately.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Buttons do nothing | `script.js` did not load — deploy all files together, hard-refresh, check Network → `script.js` = 200. |
| Old version still showing | Hard-refresh / clear cache; confirm the deployed commit contains the new `index.html`. |
| Streak looks wrong | Use **+ / −** by the streak, or **+ Bank Day**, to correct it. |
| Lost data after switching browser | Expected — data is per-browser. Restore via **Import Backup**. |
| Import rejected | File must be a JSON backup exported from this app; hand-edited files are sanitised or rejected. |
