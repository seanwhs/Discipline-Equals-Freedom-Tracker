# Discipline = Freedom · Daily Command & Habit Tracker

A minimal, local-first **Behavioral Operating System (BOS)** companion tracker built for daily execution, tough-day floors, and fast recovery after a slip[cite: 2, 3]. Designed to protect your daily standard without turning habit tracking into a full-time project[cite: 2].

## Key Features

* **Peak vs. Minimum Viable Standard (MVS):** Every habit includes a full **Peak** target and a tough-day **Min Viable (MVS)** floor so you never hit zero[cite: 2, 3]. Switch standards per habit or toggle **Degraded Mode** to move all habits to MVS at once[cite: 2, 3].
* **Weighted Daily Execution Score:** Completed **Peak** habits contribute `1.0` weight and **MVS** habits contribute `0.75` weight toward your daily execution percentage and progress bar[cite: 3].
* **Consistency Streak & Primary Objective:** Track your unbroken streak, manually bank days with **+ Bank Day**, advance the streak on **Reset Day** when at least one habit is completed, and keep your `#1` daily objective front and center[cite: 2, 3].
* **Four Habit Pillars & Filtering:** Organize habits across **1. The Morning Anchor**, **2. The Execution Block**, **3. The Evening Shutdown**, and **4. Core Non-Negotiables**[cite: 2, 3]. Filter by *All Pillars*, *Remaining*, or *Executed*, and add, edit, or delete habits (with an **Undo** toast on delete)[cite: 2, 3].
* **60-Second Bad-Day Card (Runbook B):** Open the **Bad-Day Runbook** modal for a 4-step stabilization checklist, one-click switch to the MVS floor, and an optional friction diagnostic note[cite: 2, 3].
* **Automatic Day Rollover & JSON Backup:** Automatically clears daily completions and resets the active filter when the local calendar date (`YYYY-MM-DD`) changes without auto-banking a streak, and supports exporting/importing JSON backups[cite: 2, 3].
* **Dark / Light Theme:** Toggle between dark mode (default) and light mode, persisted locally[cite: 2, 3].

## Privacy & Data Storage

* **100% Local-First:** All tracker data is stored in your browser's `localStorage` under `discipline_freedom_tracker_v1`[cite: 2, 3]. There are no accounts, backends, or data analytics[cite: 2].
* **Third-Party Assets:** Tailwind CSS and Google Fonts (`Inter` and `JetBrains Mono`) are loaded from external CDNs[cite: 2].
* **Backups:** Because data lives in this browser only, export a JSON backup regularly (recommended monthly)[cite: 2, 3]. For an offline fallback, use *Appendix C (Daily Operating Dashboard)* in the companion book[cite: 2].

## Project Structure

* `index.html` — Page layout, modals, Tailwind configuration, and UI structure[cite: 2].
* `index.css` — Custom scrollbar styling and card transition rules[cite: 1].
* `script.js` — State management, `localStorage` persistence and sanitization, scoring, streak/day rollover, modals, and JSON export/import[cite: 3].

## Running Locally

No build step or package installation is required:

1. Clone or download the repository (`index.html`, `index.css`, and `script.js`)[cite: 1, 2, 3].
2. Open `index.html` in any modern web browser, or serve the folder with a local static server (for example, `python3 -m http.server`).
