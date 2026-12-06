// Storage Keys
const STORAGE_KEY = 'discipline_freedom_tracker_v1';

// Pillar Definitions
const PILLARS = [
  {
    id: 'morning',
    title: '1. The Morning Anchor',
    subtitle: 'Zero input before output. Protect your focus before the world makes demands.',
    badgeColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  {
    id: 'execution',
    title: '2. The Execution Block',
    subtitle: 'Single-tasked deep work during peak cognitive hours.',
    badgeColor: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20'
  },
  {
    id: 'custom',
    title: '3. 4. Core Non-Negotiables',
    subtitle: 'Daily standards that forge long-term self-command.',
    badgeColor: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20'
  },
  {
    id: 'shutdown',
    title: '4. The Evening Shutdown',
    subtitle: 'Review, stage tomorrow’s environment, and disconnect cleanly.',
    badgeColor: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20'
  }
];

const VALID_PILLAR_IDS = new Set(PILLARS.map(p => p.id));
const VALID_FILTERS = new Set(['all', 'pending', 'completed']);

// Tailored Default Starter Habits
const DEFAULT_HABITS = [
  {
    id: 'h-1',
    pillar: 'morning',
    time: '06:30 – 07:00',
    title: 'Zero-Input Morning Activation',
    peak: 'Wake on first alarm, hydrate, 15m sunlight or mobility, zero phone/feeds until completed',
    mvs: 'No snooze, drink a glass of water, 2m stretch before checking phone',
    mode: 'peak', // 'peak' or 'mvs'
    completed: false
  },
  {
    id: 'h-2',
    pillar: 'execution',
    time: '08:00 – 09:30',
    title: 'Deep Work & Build Block',
    peak: '90m uninterrupted work on Top 1 Objective; phone out of reach',
    mvs: '20m focused sprint on Top 1 Objective with notifications silenced',
    mode: 'peak',
    completed: false
  },
  {
    id: 'h-3',
    pillar: 'custom',
    time: '17:30 – 18:15',
    title: 'Training & Physical Reset',
    peak: '45m strength session or Zone 2 conditioning',
    mvs: '10m brisk walk or 2 sets of pushups/squats (never hit zero)',
    mode: 'peak',
    completed: false
  },
  {
    id: 'h-4',
    pillar: 'shutdown',
    time: '21:30 – 22:00',
    title: 'Shutdown & Next-Day Prep',
    peak: 'Review day, write tomorrow’s Top 1 Objective, stage workspace/gear, dock phone outside bedroom',
    mvs: 'Write tomorrow’s Top 1 Objective and set phone to Do Not Disturb / airplane mode',
    mode: 'peak',
    completed: false
  }
];

// Default Slip-Up Reset Protocol Checklist
const DEFAULT_PROTOCOL_STEPS = [
  {
    id: 'p-1',
    title: '1. Acknowledge Without Shame',
    desc: 'Separate emotion from execution. Guilt wastes energy; treat the slip strictly as objective data.',
    checked: false
  },
  {
    id: 'p-2',
    title: '2. Identify the Friction Point',
    desc: 'Pinpoint the exact trigger or environment flaw that broke your cadence.',
    checked: false
  },
  {
    id: 'p-3',
    title: '3. Execute Next 5-Minute Win',
    desc: 'Pick any remaining habit, switch it to Minimum Viable Standard, and execute for 5 minutes right now.',
    checked: false
  },
  {
    id: 'p-4',
    title: '4. Stage Tonight’s Shutdown',
    desc: 'Lay out tomorrow morning’s gear/water now so tomorrow starts on rails.',
    checked: false
  }
];

// Application State
let state = {
  theme: 'dark',
  streak: 1,
  dailyMission: '',
  filter: 'all',
  habits: [],
  protocolSteps: [],
  protocolNote: '',
  history: [],
  lastDay: ''
};

// Undo buffer for habit deletion
let lastDeletedHabit = null;

// Sanitize & normalize raw state objects (used by both localStorage load and JSON import)
function sanitizeState(raw, fallbackState = null) {
  const base = fallbackState || {
    theme: 'dark',
    streak: 1,
    dailyMission: '',
    filter: 'all',
    habits: JSON.parse(JSON.stringify(DEFAULT_HABITS)),
    protocolSteps: JSON.parse(JSON.stringify(DEFAULT_PROTOCOL_STEPS)),
    protocolNote: '',
    history: [],
    lastDay: ''
  };

  if (!raw || typeof raw !== 'object') {
    return JSON.parse(JSON.stringify(base));
  }

  const theme = raw.theme === 'light' || raw.theme === 'dark' ? raw.theme : base.theme;

  const parsedStreak = Number(raw.streak);
  const streak = Number.isFinite(parsedStreak) ? Math.max(0, Math.floor(parsedStreak)) : base.streak;

  const dailyMission = typeof raw.dailyMission === 'string' ? raw.dailyMission : base.dailyMission;
  const filter = VALID_FILTERS.has(raw.filter) ? raw.filter : base.filter;
  const protocolNote = typeof raw.protocolNote === 'string' ? raw.protocolNote : base.protocolNote;
  const lastDay = typeof raw.lastDay === 'string' ? raw.lastDay : base.lastDay;

  let habits;
  if (Array.isArray(raw.habits)) {
    habits = raw.habits
      .filter(h => h && typeof h === 'object')
      .map((h, idx) => ({
        id: typeof h.id === 'string' && h.id.trim() ? h.id.trim() : `h-imported-${idx}-${Date.now()}`,
        pillar: VALID_PILLAR_IDS.has(h.pillar) ? h.pillar : 'custom',
        time: typeof h.time === 'string' && h.time.trim() ? h.time.trim() : '09:00 – 09:30',
        title: typeof h.title === 'string' && h.title.trim() ? h.title.trim() : 'Untitled Standard',
        peak: typeof h.peak === 'string' ? h.peak : '',
        mvs: typeof h.mvs === 'string' ? h.mvs : '',
        mode: h.mode === 'mvs' ? 'mvs' : 'peak',
        completed: Boolean(h.completed)
      }));
  } else {
    habits = JSON.parse(JSON.stringify(base.habits));
  }

  let protocolSteps;
  if (Array.isArray(raw.protocolSteps) && raw.protocolSteps.length > 0) {
    protocolSteps = raw.protocolSteps
      .filter(s => s && typeof s === 'object')
      .map((s, idx) => ({
        id: typeof s.id === 'string' && s.id.trim() ? s.id.trim() : `p-${idx + 1}`,
        title: typeof s.title === 'string' && s.title.trim() ? s.title.trim() : `Step ${idx + 1}`,
        desc: typeof s.desc === 'string' ? s.desc : '',
        checked: Boolean(s.checked)
      }));
    if (protocolSteps.length === 0) {
      protocolSteps = JSON.parse(JSON.stringify(DEFAULT_PROTOCOL_STEPS));
    }
  } else {
    protocolSteps = JSON.parse(JSON.stringify(base.protocolSteps));
  }

  let history = [];
  if (Array.isArray(raw.history)) {
    history = raw.history
      .filter(entry => entry && typeof entry === 'object')
      .map((entry, idx) => ({
        id: typeof entry.id === 'string' && entry.id.trim() ? entry.id.trim() : `log-${idx}-${Date.now()}`,
        date: typeof entry.date === 'string' && entry.date.trim() ? entry.date.trim() : todayKey(),
        scorePct: Number.isFinite(Number(entry.scorePct)) ? Math.max(0, Math.min(100, Math.round(Number(entry.scorePct)))) : 0,
        completedCount: Number.isFinite(Number(entry.completedCount)) ? Math.max(0, Math.floor(Number(entry.completedCount))) : 0,
        totalCount: Number.isFinite(Number(entry.totalCount)) ? Math.max(0, Math.floor(Number(entry.totalCount))) : 0,
        peakCount: Number.isFinite(Number(entry.peakCount)) ? Math.max(0, Math.floor(Number(entry.peakCount))) : 0,
        mvsCount: Number.isFinite(Number(entry.mvsCount)) ? Math.max(0, Math.floor(Number(entry.mvsCount))) : 0,
        dailyMission: typeof entry.dailyMission === 'string' ? entry.dailyMission : '',
        streakAfter: Number.isFinite(Number(entry.streakAfter)) ? Math.max(0, Math.floor(Number(entry.streakAfter))) : 0,
        frictionNote: typeof entry.frictionNote === 'string' ? entry.frictionNote : ''
      }))
      .slice(0, 90);
  }

  return {
    theme,
    streak,
    dailyMission,
    filter,
    habits,
    protocolSteps,
    protocolNote,
    history,
    lastDay
  };
}

// Initialize App on Load (checkNewDay before renderAll so new-day state is applied cleanly first)
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyTheme();
  renderDate();
  checkNewDay({ silentRender: true });
  renderAll();
  bindModalBackdropAndEscape();
});

// Load from LocalStorage safely
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = sanitizeState(parsed);
    } else {
      state = sanitizeState(null);
    }
  } catch (err) {
    console.error('Error loading saved state:', err);
    state = sanitizeState(null);
  }
}

// Save to LocalStorage with explicit failure feedback
function saveState() {
  if (!state.lastDay) state.lastDay = todayKey();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.error('Error saving state to localStorage:', err);
    showToast('Could not save to browser storage (quota full or blocked). Export a backup!', 'amber');
    return false;
  }
}

// Render Current Date
function renderDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
  document.getElementById('current-date-display').textContent = now.toLocaleDateString(undefined, options).toUpperCase();
}

// Theme Management
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
}

function applyTheme() {
  const htmlEl = document.documentElement;
  if (state.theme === 'dark') {
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
}

// Master Render Function
function renderAll() {
  document.getElementById('daily-mission-input').value = state.dailyMission || '';
  document.getElementById('streak-count').textContent = state.streak;
  document.getElementById('protocol-friction-note').value = state.protocolNote || '';

  const historyBadge = document.getElementById('history-count-badge');
  if (historyBadge) {
    historyBadge.textContent = `${state.history.length}d`;
  }

  updateDegradedModeButton();
  updateFilterButtons();
  renderMetrics();
  renderPillars();
  renderProtocolSteps();
  renderHistoryModal();
}

// Compute Daily Execution Stats
function getExecutionStats(habits = state.habits) {
  const total = habits.length;
  const completedHabits = habits.filter(h => h.completed);
  const peakCompleted = completedHabits.filter(h => h.mode === 'peak').length;
  const mvsCompleted = completedHabits.filter(h => h.mode === 'mvs').length;
  const completedCount = completedHabits.length;

  let rawPoints = 0;
  habits.forEach(h => {
    if (h.completed) {
      rawPoints += (h.mode === 'peak' ? 1 : 0.75);
    }
  });

  const percentage = total === 0 ? 0 : Math.round((rawPoints / total) * 100);
  const peakWidth = total === 0 ? 0 : (peakCompleted / total) * 100;
  const mvsWidth = total === 0 ? 0 : (mvsCompleted / total) * 100;

  return {
    total,
    completedCount,
    peakCompleted,
    mvsCompleted,
    percentage,
    peakWidth,
    mvsWidth
  };
}

// Record a History Snapshot for the Day Being Closed
function recordHistorySnapshot(dateStr, streakAfter) {
  const stats = getExecutionStats();
  const entryDate = dateStr || todayKey();

  const snapshot = {
    id: `log-${entryDate}-${Date.now()}`,
    date: entryDate,
    scorePct: stats.percentage,
    completedCount: stats.completedCount,
    totalCount: stats.total,
    peakCount: stats.peakCompleted,
    mvsCount: stats.mvsCompleted,
    dailyMission: state.dailyMission || '',
    streakAfter: Math.max(0, Math.floor(streakAfter)),
    frictionNote: (state.protocolNote || '').trim()
  };

  // Replace any prior entry for the same date so a single day stays cleanly represented
  state.history = [
    snapshot,
    ...state.history.filter(item => item.date !== entryDate)
  ].slice(0, 90);
}

// Degraded Mode (All Habits -> MVS Floor) Controls
function isDegradedModeActive() {
  return state.habits.length > 0 && state.habits.every(h => h.mode === 'mvs');
}

function updateDegradedModeButton() {
  const btn = document.getElementById('degraded-mode-btn');
  const dot = document.getElementById('degraded-dot');
  const label = document.getElementById('degraded-label');
  if (!btn) return;

  const active = isDegradedModeActive();
  if (active) {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 transition active:scale-95';
    dot.className = 'w-2 h-2 rounded-full bg-amber-500 animate-pulse';
    label.textContent = 'Degraded Mode: ON (MVS)';
  } else {
    btn.className = 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-charcoal-850 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-charcoal-700 hover:border-amber-500/50 transition active:scale-95';
    dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
    label.textContent = 'Degraded Mode: Off';
  }
}

function toggleDegradedMode() {
  const targetMode = isDegradedModeActive() ? 'peak' : 'mvs';
  state.habits.forEach(h => {
    h.mode = targetMode;
  });
  saveState();
  renderAll();
  showToast(
    targetMode === 'mvs'
      ? 'Degraded Mode ON: All standards scaled to Minimum Viable floor.'
      : 'Peak Mode restored: All standards set to full execution.',
    targetMode === 'mvs' ? 'amber' : 'emerald'
  );
}

function activateDegradedFromModal() {
  state.habits.forEach(h => {
    h.mode = 'mvs';
  });
  saveState();
  renderAll();
  showToast('All habits switched to Minimum Viable Standard (MVS).', 'amber');
}

// Render Score, Progress Bars, and Execution Counts
function renderMetrics() {
  const {
    total,
    completedCount,
    peakCompleted,
    mvsCompleted,
    percentage,
    peakWidth,
    mvsWidth
  } = getExecutionStats();

  document.getElementById('score-percentage').textContent = `${percentage}%`;
  document.getElementById('execution-badge').textContent = `${completedCount} / ${total} Done`;
  document.getElementById('progress-bar-peak').style.width = `${peakWidth}%`;
  document.getElementById('progress-bar-mvs').style.width = `${mvsWidth}%`;

  const subtextEl = document.getElementById('score-subtext');
  if (total === 0) {
    subtextEl.textContent = 'Add a habit to begin';
  } else if (completedCount === total && peakCompleted === total) {
    subtextEl.textContent = '100% Peak Command Achieved';
  } else if (completedCount === total) {
    subtextEl.textContent = 'All standards held — streak protected';
  } else if (completedCount > 0) {
    subtextEl.textContent = `${peakCompleted} Peak · ${mvsCompleted} Min Viable`;
  } else {
    subtextEl.textContent = 'Win the next decision';
  }
}

// Render Pillars & Habits
function renderPillars() {
  const container = document.getElementById('pillars-container');
  container.innerHTML = '';

  PILLARS.forEach(pillar => {
    let pillarHabits = state.habits.filter(h => h.pillar === pillar.id);

    if (state.filter === 'pending') {
      pillarHabits = pillarHabits.filter(h => !h.completed);
    } else if (state.filter === 'completed') {
      pillarHabits = pillarHabits.filter(h => h.completed);
    }

    const section = document.createElement('section');
    section.className = 'bg-white dark:bg-charcoal-900 border border-slate-200 dark:border-charcoal-800 rounded-2xl p-5 sm:p-6 shadow-sm';

    const headerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-charcoal-800">
        <div>
          <div class="flex items-center gap-2.5">
            <h2 class="text-base sm:text-lg font-bold tracking-tight">${escapeHTML(pillar.title)}</h2>
            <span class="text-[11px] font-mono px-2 py-0.5 rounded-md border ${pillar.badgeColor}">
              ${pillarHabits.length} ${pillarHabits.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHTML(pillar.subtitle)}</p>
        </div>
        <button onclick="openHabitModal(null, '${escapeAttr(pillar.id)}')" class="self-start sm:self-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-emerald-500/10 transition">
          <span>+ Add to Pillar</span>
        </button>
      </div>
    `;

    let habitsHTML = '';
    if (pillarHabits.length === 0) {
      habitsHTML = `
        <div class="py-6 text-center text-xs text-slate-400 dark:text-slate-500">
          No habits in this view. Click "+ Add to Pillar" to define a standard.
        </div>
      `;
    } else {
      habitsHTML = `<div class="divide-y divide-slate-100 dark:divide-charcoal-800 mt-2">`;
      pillarHabits.forEach(habit => {
        const isPeak = habit.mode === 'peak';
        const activeDescription = isPeak ? habit.peak : habit.mvs;
        const checkBg = habit.completed
          ? (isPeak ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-amber-500 border-amber-500 text-charcoal-950')
          : 'border-slate-300 dark:border-charcoal-600 hover:border-emerald-500';

        habitsHTML += `
          <div class="py-4 first:pt-2 last:pb-1 flex flex-col md:flex-row md:items-center justify-between gap-4 habit-card-transition ${habit.completed ? 'opacity-80' : ''}">
            <!-- Left: Checkbox + Info -->
            <div class="flex items-start gap-3.5 flex-1">
              <button 
                onclick="toggleHabitComplete('${escapeAttr(habit.id)}')" 
                class="mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition active:scale-90 ${checkBg}"
                aria-label="Mark habit complete"
              >
                ${habit.completed ? `
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ` : ''}
              </button>

              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-charcoal-800 text-slate-600 dark:text-slate-300">
                    ${escapeHTML(habit.time)}
                  </span>
                  <h3 class="text-sm sm:text-base font-bold ${habit.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}">
                    ${escapeHTML(habit.title)}
                  </h3>
                </div>
                <p class="text-xs sm:text-sm mt-1.5 ${isPeak ? 'text-slate-600 dark:text-slate-300' : 'text-amber-700 dark:text-amber-300 font-medium'}">
                  <span class="font-semibold uppercase text-[10px] tracking-wider mr-1 ${isPeak ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}">
                    [${isPeak ? 'Peak' : 'MVS Floor'}]
                  </span>
                  ${escapeHTML(activeDescription)}
                </p>
              </div>
            </div>

            <!-- Right: Peak vs MVS Toggle + Edit/Delete -->
            <div class="flex items-center justify-between md:justify-end gap-2 pl-9 md:pl-0">
              <!-- Standard Toggle Pill -->
              <div class="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-charcoal-850 border border-slate-200 dark:border-charcoal-700">
                <button 
                  onclick="setHabitMode('${escapeAttr(habit.id)}', 'peak')" 
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${isPeak ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}"
                  title="Full Peak Standard"
                >
                  Peak
                </button>
                <button 
                  onclick="setHabitMode('${escapeAttr(habit.id)}', 'mvs')" 
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${!isPeak ? 'bg-amber-500 text-charcoal-950 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}"
                  title="Minimum Viable Standard (For tough days)"
                >
                  Min Viable
                </button>
              </div>

              <!-- Edit & Delete Buttons -->
              <div class="flex items-center gap-1">
                <button onclick="openHabitModal('${escapeAttr(habit.id)}')" class="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-charcoal-800 transition" title="Edit Habit">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                </button>
                <button onclick="deleteHabit('${escapeAttr(habit.id)}')" class="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition" title="Delete Habit">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        `;
      });
      habitsHTML += `</div>`;
    }

    section.innerHTML = headerHTML + habitsHTML;
    container.appendChild(section);
  });
}

// Toggle Habit Completion
function toggleHabitComplete(id) {
  const habit = state.habits.find(h => h.id === id);
  if (!habit) return;
  habit.completed = !habit.completed;
  saveState();
  renderMetrics();
  renderPillars();

  if (habit.completed) {
    const msg = habit.mode === 'peak'
      ? `Peak standard executed: "${habit.title}"`
      : `Minimum Viable Standard held: "${habit.title}" — Never zero!`;
    showToast(msg, habit.mode === 'peak' ? 'emerald' : 'amber');
  }
}

// Switch between 'peak' and 'mvs'
function setHabitMode(id, mode) {
  const habit = state.habits.find(h => h.id === id);
  if (!habit || habit.mode === mode) return;
  habit.mode = mode;
  saveState();
  updateDegradedModeButton();
  renderMetrics();
  renderPillars();
}

// Filter Controls
function setFilter(filter) {
  state.filter = filter;
  saveState();
  updateFilterButtons();
  renderPillars();
}

function updateFilterButtons() {
  ['all', 'pending', 'completed'].forEach(f => {
    const btn = document.getElementById(`filter-${f}`);
    if (state.filter === f) {
      btn.className = 'filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-slate-100 dark:text-charcoal-950 transition';
    } else {
      btn.className = 'filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-charcoal-850 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-charcoal-700 hover:bg-slate-100 dark:hover:bg-charcoal-800 transition';
    }
  });
}

// Save Daily Primary Objective
function saveDailyMission(val) {
  state.dailyMission = val.trim();
  saveState();
  showToast('Primary daily objective updated', 'emerald');
}

// Adjust Streak
function adjustStreak(delta) {
  state.streak = Math.max(0, state.streak + delta);
  saveState();
  document.getElementById('streak-count').textContent = state.streak;
  showToast(`Streak updated: ${state.streak} days unbroken`, 'amber');
}

// =====================================================================
// ADD / EDIT HABIT MODAL LOGIC
// =====================================================================
function openHabitModal(habitId = null, defaultPillar = 'morning') {
  const modal = document.getElementById('habit-modal');
  const form = document.getElementById('habit-form');
  form.reset();

  if (habitId) {
    const habit = state.habits.find(h => h.id === habitId);
    if (!habit) return;
    document.getElementById('habit-modal-title').textContent = 'Edit Standard & Time Block';
    document.getElementById('habit-id').value = habit.id;
    document.getElementById('habit-pillar').value = habit.pillar;
    document.getElementById('habit-time').value = habit.time;
    document.getElementById('habit-title').value = habit.title;
    document.getElementById('habit-peak').value = habit.peak;
    document.getElementById('habit-mvs').value = habit.mvs;
  } else {
    document.getElementById('habit-modal-title').textContent = 'Add Custom Standard';
    document.getElementById('habit-id').value = '';
    document.getElementById('habit-pillar').value = defaultPillar;
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeHabitModal() {
  const modal = document.getElementById('habit-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function handleHabitSubmit(e) {
  e.preventDefault();
  const id = document.getElementById('habit-id').value;
  const pillar = document.getElementById('habit-pillar').value;
  const time = document.getElementById('habit-time').value.trim();
  const title = document.getElementById('habit-title').value.trim();
  const peak = document.getElementById('habit-peak').value.trim();
  const mvs = document.getElementById('habit-mvs').value.trim();

  if (id) {
    const idx = state.habits.findIndex(h => h.id === id);
    if (idx !== -1) {
      state.habits[idx] = { ...state.habits[idx], pillar, time, title, peak, mvs };
      showToast('Standard updated', 'emerald');
    }
  } else {
    const newHabit = {
      id: 'h-' + Date.now(),
      pillar,
      time,
      title,
      peak,
      mvs,
      mode: 'peak',
      completed: false
    };
    state.habits.push(newHabit);
    showToast('New non-negotiable added', 'emerald');
  }

  saveState();
  renderAll();
  closeHabitModal();
}

function deleteHabit(id) {
  const idx = state.habits.findIndex(h => h.id === id);
  if (idx === -1) return;

  const [removed] = state.habits.splice(idx, 1);
  lastDeletedHabit = { habit: removed, index: idx };

  saveState();
  renderAll();
  showToast(`Removed "${removed.title}"`, 'slate', {
    actionLabel: 'Undo',
    onAction: undoDeleteHabit
  });
}

function undoDeleteHabit() {
  if (!lastDeletedHabit) return;
  const { habit, index } = lastDeletedHabit;
  lastDeletedHabit = null;

  const insertIdx = Math.min(Math.max(0, index), state.habits.length);
  state.habits.splice(insertIdx, 0, habit);
  saveState();
  renderAll();
  showToast(`Restored "${habit.title}"`, 'emerald');
}

// =====================================================================
// SLIP-UP / OFF-DAY RESET PROTOCOL MODAL LOGIC
// =====================================================================
function openResetProtocolModal() {
  renderProtocolSteps();
  const modal = document.getElementById('protocol-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeResetProtocolModal() {
  const modal = document.getElementById('protocol-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderProtocolSteps() {
  const container = document.getElementById('protocol-steps-container');
  container.innerHTML = state.protocolSteps.map(step => `
    <div 
      onclick="toggleProtocolStep('${escapeAttr(step.id)}')" 
      class="p-3.5 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
        step.checked 
          ? 'bg-amber-500/10 border-amber-500/40' 
          : 'bg-slate-50 dark:bg-charcoal-850 border-slate-200 dark:border-charcoal-700 hover:border-amber-500/50'
      }"
    >
      <div class="mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition ${
        step.checked 
          ? 'bg-amber-500 border-amber-500 text-charcoal-950' 
          : 'border-slate-300 dark:border-charcoal-600'
      }">
        ${step.checked ? `
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        ` : ''}
      </div>
      <div>
        <h4 class="text-sm font-bold ${step.checked ? 'line-through text-slate-400' : ''}">${escapeHTML(step.title)}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHTML(step.desc)}</p>
      </div>
    </div>
  `).join('');
}

function toggleProtocolStep(id) {
  const step = state.protocolSteps.find(s => s.id === id);
  if (step) {
    step.checked = !step.checked;
    saveState();
    renderProtocolSteps();
  }
}

function saveProtocolNote(val) {
  state.protocolNote = val;
  saveState();
}

function resetProtocolSteps() {
  state.protocolSteps.forEach(s => s.checked = false);
  state.protocolNote = '';
  document.getElementById('protocol-friction-note').value = '';
  saveState();
  renderProtocolSteps();
}

function completeProtocolAndClose() {
  closeResetProtocolModal();
  showToast('Course corrected. Execute your next Minimum Viable win.', 'amber');
}

// =====================================================================
// HISTORY & 7-DAY REVIEW MODAL LOGIC
// =====================================================================
function openHistoryModal() {
  renderHistoryModal();
  const modal = document.getElementById('history-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeHistoryModal() {
  const modal = document.getElementById('history-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderHistoryModal() {
  const summaryEl = document.getElementById('weekly-review-summary');
  const logEl = document.getElementById('history-log-container');
  if (!summaryEl || !logEl) return;

  const recentSeven = state.history.slice(0, 7);
  const avgScore = recentSeven.length === 0
    ? 0
    : Math.round(recentSeven.reduce((acc, item) => acc + item.scorePct, 0) / recentSeven.length);
  const activeDays = recentSeven.filter(item => item.completedCount > 0).length;
  const totalPeak = recentSeven.reduce((acc, item) => acc + item.peakCount, 0);
  const totalMvs = recentSeven.reduce((acc, item) => acc + item.mvsCount, 0);

  summaryEl.innerHTML = `
    <div class="bg-slate-50 dark:bg-charcoal-850 border border-slate-200 dark:border-charcoal-700 rounded-xl p-3.5">
      <div class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">7-Day Avg Score</div>
      <div class="text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 mt-1">${avgScore}%</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Across ${recentSeven.length} logged ${recentSeven.length === 1 ? 'day' : 'days'}</div>
    </div>
    <div class="bg-slate-50 dark:bg-charcoal-850 border border-slate-200 dark:border-charcoal-700 rounded-xl p-3.5">
      <div class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Active Floor Days</div>
      <div class="text-2xl font-extrabold font-mono text-amber-500 mt-1">${activeDays} / ${recentSeven.length || 7}</div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Days with ≥1 habit done</div>
    </div>
    <div class="bg-slate-50 dark:bg-charcoal-850 border border-slate-200 dark:border-charcoal-700 rounded-xl p-3.5">
      <div class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">7-Day Wins Split</div>
      <div class="text-lg font-extrabold font-mono mt-1.5">
        <span class="text-emerald-600 dark:text-emerald-400">${totalPeak}P</span>
        <span class="text-slate-400 mx-1">/</span>
        <span class="text-amber-500">${totalMvs} MVS</span>
      </div>
      <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Peak vs. floor completions</div>
    </div>
  `;

  if (state.history.length === 0) {
    logEl.innerHTML = `
      <div class="py-10 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-charcoal-850/60 rounded-xl border border-dashed border-slate-200 dark:border-charcoal-700">
        No daily snapshots logged yet. Complete today's standards and click <strong>Reset Day</strong> (or roll over to a new calendar date) to record your first entry.
      </div>
    `;
    return;
  }

  logEl.innerHTML = state.history.slice(0, 14).map(entry => `
    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-charcoal-850 border border-slate-200 dark:border-charcoal-700">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold font-mono">${escapeHTML(entry.date)}</span>
          <span class="text-[11px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold">
            ${entry.scorePct}% Score
          </span>
          <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            ${entry.completedCount}/${entry.totalCount} (${entry.peakCount} Peak · ${entry.mvsCount} MVS)
          </span>
        </div>
        <span class="text-[11px] font-mono text-amber-500 font-semibold">
          Streak: ${entry.streakAfter}d
        </span>
      </div>
      ${entry.dailyMission ? `
        <p class="text-xs text-slate-600 dark:text-slate-300 mt-1.5">
          <span class="font-semibold text-slate-500 dark:text-slate-400">Top 1:</span> ${escapeHTML(entry.dailyMission)}
        </p>
      ` : ''}
      ${entry.frictionNote ? `
        <p class="text-xs text-amber-700 dark:text-amber-300 mt-1">
          <span class="font-semibold">Friction:</span> ${escapeHTML(entry.frictionNote)}
        </p>
      ` : ''}
    </div>
  `).join('');
}

function clearHistoryLog() {
  if (state.history.length === 0) return;
  state.history = [];
  saveState();
  renderAll();
  showToast('History log cleared.', 'slate');
}

// =====================================================================
// NEW DAY RESET MODAL LOGIC
// =====================================================================
function openConfirmResetModal() {
  const modal = document.getElementById('confirm-reset-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeConfirmResetModal() {
  const modal = document.getElementById('confirm-reset-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function executeNewDayReset() {
  const hadAnyCompleted = state.habits.some(h => h.completed);
  const nextStreak = hadAnyCompleted ? state.streak + 1 : state.streak;

  recordHistorySnapshot(state.lastDay || todayKey(), nextStreak);

  state.streak = nextStreak;
  state.habits.forEach(h => {
    h.completed = false;
  });
  state.filter = 'all';
  state.lastDay = todayKey();
  saveState();
  renderAll();
  closeConfirmResetModal();
  showToast(
    hadAnyCompleted 
      ? `Day banked & logged! Streak is now ${state.streak} days. Fresh slate ready.` 
      : 'Day logged & reset. Fresh slate ready — win the morning anchor.',
    'emerald'
  );
}

// =====================================================================
// MODAL ACCESSIBILITY: ESCAPE KEY & BACKDROP CLICK TO CLOSE
// =====================================================================
function bindModalBackdropAndEscape() {
  const modalClosers = [
    { id: 'habit-modal', close: closeHabitModal },
    { id: 'protocol-modal', close: closeResetProtocolModal },
    { id: 'confirm-reset-modal', close: closeConfirmResetModal },
    { id: 'history-modal', close: closeHistoryModal }
  ];

  modalClosers.forEach(({ id, close }) => {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        close();
