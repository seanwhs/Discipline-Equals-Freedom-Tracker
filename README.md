# Discipline = Freedom · Daily Command & Habit Tracker

A minimal, local-first **Behavioral Operating System (BOS)** companion tracker built for daily execution, tough-day floors, and fast recovery after a slip. Designed to protect your daily standard without turning habit tracking into a full-time project—so you **never hit zero**, even when life gets noisy.

---

## Table of Contents

- [Philosophy & Behavioral Operating System (BOS)](#philosophy--behavioral-operating-system-bos)
- [Key Features](#key-features)
- [Default Habits & Pillar Architecture](#default-habits--pillar-architecture)
- [How to Use the Tracker](#how-to-use-the-tracker)
  - [1. Set Your Primary Objective & Active Standards](#1-set-your-primary-objective--active-standards)
  - [2. Execute Habits & Read Your Daily Score](#2-execute-habits--read-your-daily-score)
  - [3. Filter, Add, Edit, or Remove Standards](#3-filter-add-edit-or-remove-standards)
  - [4. Run the 60-Second Bad-Day Card (Runbook B)](#4-run-the-60-second-bad-day-card-runbook-b)
  - [5. Roll Over Days & Manage Your Streak](#5-roll-over-days--manage-your-streak)
  - [6. Review History & 7-Day Performance](#6-review-history--7-day-performance)
  - [7. Back Up, Restore & Customize Appearance](#7-back-up-restore--customize-appearance)
- [Scoring & Streak Mechanics](#scoring--streak-mechanics)
- [Privacy, Local Storage & Offline Fallback](#privacy-local-storage--offline-fallback)
- [Project Structure & Data Schema](#project-structure--data-schema)
- [Running Locally & Deployment](#running-locally--deployment)
- [Troubleshooting & Customization Tips](#troubleshooting--customization-tips)

---

## Philosophy & Behavioral Operating System (BOS)

Most habit trackers fail for one of two reasons: they demand endless maintenance, or they treat an imperfect day as a total reset. **Discipline = Freedom** treats daily execution like a resilient operating system:

1. **Protect the Floor ("Never Hit Zero"):** Every habit pairs an ambitious **Peak** target with a realistic **Minimum Viable Standard (MVS)** for low-energy, travel, or high-stress days. Holding the floor preserves identity and momentum.
2. **Separate Friction From Identity:** A slip is data, not a verdict. When a day derails, the **Bad-Day Runbook** helps you drop shame, spot the trigger, take a 5-minute win, and stage tomorrow before sleep.
3. **Keep the Interface Calm & Focused:** The main command view centers on your `#1` daily objective, weighted execution progress, and four structured habit pillars—keeping longer-term history tucked cleanly inside the **History & Review** modal until you want to inspect trends.

---

## Key Features

- **Peak vs. Minimum Viable Standard (MVS):** Every habit includes a full **Peak** description and a tough-day **MVS Floor** description. Toggle any habit individually or flip the entire list with **Degraded Mode**.
- **Weighted Daily Execution Score:** Completed **Peak** habits carry `1.0` weight and completed **MVS** habits carry `0.75` weight toward your daily execution percentage and dual-tone progress bar.
- **Consistency Streak & Primary Objective:** Track your unbroken streak, manually bank a day with **+ Bank Day**, advance the streak on **Reset Day** when at least one habit is completed, and anchor your day with a **Top 1 Priority** objective.
- **Four Structured Pillars & Quick Filtering:** Habits are organized across **1. The Morning Anchor**, **2. The Execution Block**, **3. 4. Core Non-Negotiables**, and **4. The Evening Shutdown**, with view filters for *All Pillars*, *Remaining*, and *Executed*.
- **Full CRUD + Undo on Delete:** Add custom habits or time blocks to any pillar, edit existing standards inline, or delete items with a 5-second **Undo** toast action.
- **60-Second Bad-Day Card (Runbook B · SEV-1 Floor Recovery):** A 4-step stabilization checklist, one-click **Switch All to MVS Floor** button, and an optional friction diagnostic note.
- **History & 7-Day Review Modal:** Automatically snapshots daily execution metrics on **Reset Day** and calendar-day rollover, displaying a 7-day average score, active floor days, Peak vs. MVS win split, and recent daily logs.
- **Automatic Calendar Rollover & JSON Backup/Restore:** Detects changes in local calendar date (`YYYY-MM-DD`) to clear completions and reset filters without auto-banking a streak, while supporting full `.json` backup export and import.
- **Dark & Light Mode:** Switch smoothly between dark mode (default) and light mode, saved automatically in your browser.

---

## Default Habits & Pillar Architecture

The tracker ships with four tailored starter habits spanning its pillars:

| Pillar | Default Time Block | Habit Title | Peak Standard | Minimum Viable Standard (MVS) |
| :--- | :--- | :--- | :--- | :--- |
| **1. The Morning Anchor** | `06:30 – 07:00` | **Zero-Input Morning Activation** | Wake on first alarm, hydrate, 15m sunlight or mobility, zero phone/feeds until completed | No snooze, drink a glass of water, 2m stretch before checking phone |
| **2. The Execution Block** | `08:00 – 09:30` | **Deep Work & Build Block** | 90m uninterrupted work on Top 1 Objective; phone out of reach | 20m focused sprint on Top 1 Objective with notifications silenced |
| **3. 4. Core Non-Negotiables** | `17:30 – 18:15` | **Training & Physical Reset** | 45m strength session or Zone 2 conditioning | 10m brisk walk or 2 sets of pushups/squats (never hit zero) |
| **4. The Evening Shutdown** | `21:30 – 22:00` | **Shutdown & Next-Day Prep** | Review day, write tomorrow’s Top 1 Objective, stage workspace/gear, dock phone outside bedroom | Write tomorrow’s Top 1 Objective and set phone to Do Not Disturb / airplane mode |

---

## How to Use the Tracker

### 1. Set Your Primary Objective & Active Standards
- In the **Primary Objective** card (`TOP 1 PRIORITY`), enter the single most important outcome you want to accomplish today. Your entry saves automatically when you blur/submit the field (`onchange`).
- Check each habit's active mode: **Peak** is selected by default for full execution. If you know today will be tight or low-energy, click **Min Viable** on individual cards or click **Degraded Mode** in the header to switch all habits to their MVS floor at once.

### 2. Execute Habits & Read Your Daily Score
- Click the checkbox on the left of any habit card when you complete it.
- Watch the **Daily Execution** card update in real time:
  - The percentage and `X / Y Done` badge reflect weighted completion.
  - The progress bar splits visually into **emerald** (Peak completions) and **amber** (MVS completions).

### 3. Filter, Add, Edit, or Remove Standards
- **Filter Views:** Click **All Pillars**, **Remaining**, or **Executed** above the pillars to narrow down what you are viewing.
- **Add a Habit:** Click **Add Habit / Time Block** in the toolbar or **+ Add to Pillar** on a specific pillar header. Choose the pillar, enter a time block (e.g., `13:00 – 13:45`), give it a clear title, and define both its **Peak Standard** and **Minimum Viable Standard**.
- **Edit or Delete:** Use the pencil icon on a habit to update its text, pillar, or time block, or the trash icon to remove it. Deleted items can be restored immediately via the **Undo** button on the toast notification.

### 4. Run the 60-Second Bad-Day Card (Runbook B)
When your schedule breaks down or you feel tempted to abandon the day:
1. Click **Bad-Day Runbook** in the top header.
2. Optionally click **Switch All to MVS Floor** to lower every habit's bar immediately.
3. Check off the four stabilization steps (*1. Acknowledge Without Shame*, *2. Identify the Friction Point*, *3. Execute Next 5-Minute Win*, *4. Stage Tonight’s Shutdown*).
4. Type a short **Friction Diagnostic** note (for example, *"Late night screen time led to a sluggish start"*) so the cause is captured before your next day reset.
5. Click **Back on Track** (or press `Escape` / click outside the modal) to close.

### 5. Roll Over Days & Manage Your Streak
- **Manual Day Reset (`Reset Day`):** When wrapping up a day, click **Reset Day** and confirm. The app saves a daily snapshot to your History Log, increments your streak by `+1` if at least one habit was completed, unchecks all habits, and resets the filter to **All Pillars**.
- **Automatic Date Rollover:** If you open or return to the app on a new local calendar date (`YYYY-MM-DD`), the tracker records a snapshot for the previous date without auto-banking a streak, clears habit checkmarks, and resets the filter to **All Pillars**.
- **Manual Streak Adjustment:** Use **+ Bank Day** on the **Consistency Streak** card if you want to manually increment your unbroken day count.

### 6. Review History & 7-Day Performance
- Click **History & Review** (which shows a `Nd` badge for logged days) to open the **History & 7-Day Review** modal.
- At the top, review your **7-Day Avg Score**, **Active Floor Days** (`≥1` habit completed), and **7-Day Wins Split** (`Peak` vs. `MVS` counts).
- Below, scan up to 14 recent daily log entries—including date, score percentage, completion ratio, resulting streak, Top 1 Objective, and any recorded friction note. Use **Clear History Log** at the bottom left if you ever want to wipe past snapshots.

### 7. Back Up, Restore & Customize Appearance
- **Theme Toggle:** Click the sun/moon icon in the header to toggle between dark and light mode.
- **Export Backup:** Click **Export Backup** to download a timestamped `.json` file (`discipline-equals-freedom-backup-YYYY-MM-DD.json`) containing your habits, streak, mission, runbook state, history log, and preferences.
- **Import Backup:** Click **Import Backup** and select a previously exported `.json` file to restore or migrate your state.

---

## Scoring & Streak Mechanics

- **Weighted Score Formula:** Each habit in `state.habits` has a maximum weight of `1.0`. When marked `completed`:
  - `mode === 'peak'` adds `1.0` point.
  - `mode === 'mvs'` adds `0.75` points.
  - Daily score is `Math.round((totalCompletedPoints / totalHabits) * 100)` (or `0%` when there are no habits).
- **Streak Rules:**
  - Clicking **Confirm & Reset Day** adds `+1` to `state.streak` only if `state.habits.some(h => h.completed)` is true.
  - Automatic calendar rollover on a new day resets completions and logs history without automatically incrementing `state.streak`, letting you decide whether to manually bank with **+ Bank Day**.

---

## Privacy, Local Storage & Offline Fallback

- **100% Local-First:** All your habits, scores, streak count, primary objective, friction notes, and history snapshots are stored locally in your browser via `localStorage` under the key `discipline_freedom_tracker_v1`. There is no backend server, user account system, or behavioral telemetry sent from your data.
- **External Assets:** `index.html` loads Tailwind CSS from `cdn.tailwindcss.com` and `Inter` / `JetBrains Mono` fonts from Google Fonts.
- **Browser Storage Caveat:** Because data resides in this browser profile only, clearing site data, using private/incognito windows, or switching browsers/devices will not carry over changes automatically. **Export a JSON backup monthly** (or before major browser cleanup).
- **Offline Fallback:** If you are completely offline or prefer paper/book tracking, use **Appendix C (Daily Operating Dashboard)** in the companion book.

---

## Project Structure & Data Schema

### Files
- `index.html` — Application layout, Tailwind theme configuration, header controls, metrics dashboard, pillar container, and four modals (`habit-modal`, `protocol-modal`, `confirm-reset-modal`, `history-modal`).
- `index.css` — Custom subtle scrollbars and smooth card transition styling.
- `script.js` — State initialization, `sanitizeState` validation/migration, `localStorage` persistence, weighted scoring, habit CRUD + undo, Bad-Day Runbook logic, history snapshot & 7-day summary calculations, day rollover, and JSON export/import.

### Stored State Shape (`discipline_freedom_tracker_v1`)
```json
{
  "theme": "dark",
  "streak": 1,
  "dailyMission": "",
  "filter": "all",
  "habits": [
    {
      "id": "h-1",
      "pillar": "morning",
      "time": "06:30 – 07:00",
      "title": "Zero-Input Morning Activation",
      "peak": "Wake on first alarm, hydrate, 15m sunlight or mobility, zero phone/feeds until completed",
      "mvs": "No snooze, drink a glass of water, 2m stretch before checking phone",
      "mode": "peak",
      "completed": false
    }
  ],
  "protocolSteps": [
    {
      "id": "p-1",
      "title": "1. Acknowledge Without Shame",
      "desc": "Separate emotion from execution. Guilt wastes energy; treat the slip strictly as objective data.",
      "checked": false
    }
  ],
  "protocolNote": "",
  "history": [
    {
      "id": "log-2026-12-05-1733350000000",
      "date": "2026-12-05",
      "scorePct": 88,
      "completedCount": 4,
      "totalCount": 4,
      "peakCount": 2,
      "mvsCount": 2,
      "dailyMission": "Ship v1 release notes",
      "streakAfter": 2,
      "frictionNote": ""
    }
  ],
  "lastDay": "2026-12-06"
}
```

---

## Running Locally & Deployment

No build step, bundler, or package manager is required:

1. Download or clone the repository containing `index.html`, `index.css`, and `script.js`.
2. Serve the directory over HTTP (recommended for consistent `localStorage` and file handling):
   ```bash
   python3 -m http.server 8080
   ```
   Then open `http://localhost:8080` in your browser.
3. **GitHub Pages:** Because the project consists of static HTML, CSS, and vanilla JavaScript, you can host it directly from a branch or `/docs` folder on GitHub Pages.

---

## Troubleshooting & Customization Tips

- **Backup Import Fails:** Ensure you are selecting a valid `.json` export file generated by the tracker containing a top-level `habits` array. Malformed JSON or non-object files are rejected safely with a toast notification.
- **Storage Quota / Blocked Storage:** If your browser blocks `localStorage` or hits storage limits, a warning toast will prompt you to export a backup.
- **Tailoring to Shift Work or Different Hours:** You do not need to edit code to customize your routine—use **Edit** on any default habit to change its time block, title, or Peak/MVS descriptions, or delete defaults you do not use and add your own.