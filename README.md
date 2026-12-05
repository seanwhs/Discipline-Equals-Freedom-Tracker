# Discipline-Equals-Freedom-Tracker

## Discipline = Freedom | Daily Command & Habit Tracker

A single-file, zero-dependency daily execution dashboard and habit tracker built on the core philosophy that consistency beats intensity. Designed to help you maintain self-command through structured daily pillars, tiered execution standards, and an emergency course-correction protocol.

Core Philosophy

Most habit trackers rely on an "all-or-nothing" binary system. When a busy or chaotic day disrupts your routine, a broken streak often leads to abandoning the system entirely.

This tracker solves that through two foundational mechanics:

Peak vs. Minimum Viable Standard (MVS): Every habit has a Peak Standard (optimal execution) and a Minimum Viable Standard (your tough-day floor). On difficult days, toggling a habit to Min Viable ensures you never hit zero—preserving your momentum, identity, and consistency streak.

Never Miss Twice (Off-Day Protocol): Built-in emergency recovery checklist to acknowledge slip-ups without shame, diagnose friction points, and immediately execute a 5-minute win.

Features

4-Pillar Daily Architecture:

The Morning Anchor: Zero-input routines to protect focus before external demands begin.

The Execution Block: Single-tasked deep work during peak cognitive hours.

The Evening Shutdown: Environment staging and digital sunset protocols.

Core Non-Negotiables: Foundational habits (e.g., physical training) that build long-term discipline.

Weighted Daily Discipline Score: Real-time execution progress bar distinguishing between Peak completions (100% weight) and Minimum Viable completions (75% weight).

Consistency Streak & Primary Objective: Track unbroken days and pin your #1 non-negotiable daily win at the top of your command center.

Slip-Up & Off-Day Reset Protocol: Interactive 4-step course-correction modal with a friction diagnostic log.

Full CRUD Habit Management: Add, edit, delete, and filter habits (All Pillars, Remaining, Executed) across any pillar with custom time blocks.

100% Local & Private: All state, streaks, custom habits, and theme preferences persist automatically in your browser's localStorage (discipline_freedom_tracker_v1). No accounts, servers, or tracking.

Dark & Light Mode: Sleek, high-contrast charcoal dark mode by default with an instant toggle to light mode.

Getting Started

Because the entire application is self-contained in a single HTML file (discipline_freedom_tracker.html), no build step, package manager, or server is required.

Option 1: Open Directly in Browser

Download discipline_freedom_tracker.html.

Double-click the file to open it in any modern web browser (Chrome, Firefox, Safari, Edge).

Bookmark the tab to use it as your daily start page.

Option 2: Run via Local Development Server

If you prefer serving it locally (e.g., with Python or Node):

# Using Python 3
python3 -m http.server 8080

# Then open http://localhost:8080/discipline_freedom_tracker.html


Daily Workflow

Set Your Primary Objective: Define your #1 non-negotiable target in the Primary Objective card.

Execute Your Pillars: Check off habits as you move through your Morning Anchor, Execution Block, and Evening Shutdown.

Adapt on Tough Days: If energy or time is low, switch a habit's toggle from Peak to Min Viable and complete the floor standard to protect your streak.

Course-Correct Immediately: If you fall off track, click Off-Day Protocol in the top header to run through the 4-step reset checklist.

Bank Your Day: At the start of a new day, click Reset Day. If you completed at least one standard the previous day, your streak automatically advances by +1.

Tech Stack

HTML5 (Semantic single-file architecture)

Tailwind CSS (Loaded via CDN with custom charcoal dark palette)

Vanilla JavaScript (ES6+) (State management, localStorage persistence, and dynamic DOM rendering)

Google Fonts (Inter & JetBrains Mono)

Data & Privacy

All data is stored locally on your device under the localStorage key discipline_freedom_tracker_v1. Clearing your browser's site data will reset your habits and streak back to the default starter template.
