<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#0f172a" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Training Timer" />
  <title>Training Timer</title>

  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png" />
  <link rel="apple-touch-icon" sizes="192x192" href="icon-192.png" />

  <style>
    :root {
      --bg: #0f172a;
      --card: #1e293b;
      --card-light: #334155;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #22c55e;
      --accent-dark: #16a34a;
      --warn: #f59e0b;
      --danger: #ef4444;
      --spotify: #1db954;
      --blue: #3b82f6;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { background: var(--bg); color: var(--text); min-height: 100vh; padding-bottom: 84px; }

    header {
      background: rgba(15, 23, 42, 0.95);
      backdrop-filter: blur(8px);
      padding: 16px;
      border-bottom: 1px solid #1e293b;
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    header h1 { font-size: 1.15rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .badge { font-size: 0.72rem; background: #1e293b; color: var(--accent); padding: 4px 8px; border-radius: 999px; border: 1px solid rgba(34,197,94,0.3); }

    main { max-width: 640px; margin: 0 auto; padding: 16px; }

    .tab-content { display: none; }
    .tab-content.active { display: block; }

    .card {
      background: var(--card);
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 14px;
      border: 1px solid rgba(255,255,255,0.06);
    }

    .card-header-flex {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }
    .card-header-flex h2 { margin-bottom: 0; }

    h2 { font-size: 1.05rem; margin-bottom: 10px; }
    p.sub { color: var(--muted); font-size: 0.85rem; margin-bottom: 12px; line-height: 1.4; }

    button {
      border: none;
      border-radius: 12px;
      padding: 12px 16px;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.08s ease, opacity 0.15s;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    button:active { transform: scale(0.98); }
    .btn-primary { background: var(--accent); color: #052e16; width: 100%; }
    .btn-spotify { background: var(--spotify); color: #052e16; width: 100%; margin-top: 8px; }
    .btn-secondary { background: var(--card-light); color: var(--text); }
    .btn-danger { background: rgba(239, 68, 68, 0.15); color: #fca5a5; padding: 8px 12px; font-size: 0.85rem; }
    .btn-sm { padding: 7px 11px; font-size: 0.8rem; border-radius: 9px; }

    input, select, textarea {
      width: 100%;
      background: #0f172a;
      border: 1px solid #334155;
      color: var(--text);
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 0.95rem;
      margin-top: 4px;
      margin-bottom: 12px;
    }
    label { font-size: 0.82rem; color: var(--muted); font-weight: 500; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }

    .toggle-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0f172a;
      padding: 12px;
      border-radius: 12px;
      margin-bottom: 12px;
      border: 1px solid #334155;
    }
    .toggle-row input[type="checkbox"] { width: 20px; height: 20px; margin: 0; accent-color: var(--accent); }

    .workout-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      background: #0f172a;
      border-radius: 12px;
      margin-bottom: 8px;
      border: 1px solid transparent;
      cursor: pointer;
    }
    .workout-item.selected { border-color: var(--accent); background: rgba(34, 197, 94, 0.08); }
    .workout-meta { font-size: 0.8rem; color: var(--muted); margin-top: 3px; }

    .timer-box {
      text-align: center;
      padding: 20px 14px;
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.08);
      margin-bottom: 14px;
    }
    .phase-pill {
      display: inline-block;
      padding: 5px 14px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .phase-work { background: rgba(34,197,94,0.2); color: #4ade80; }
    .phase-rest { background: rgba(59,130,246,0.2); color: #60a5fa; }
    .phase-switch { background: rgba(245,158,11,0.2); color: #fbbf24; }
    .phase-prep { background: rgba(168,85,247,0.22); color: #c084fc; }

    .illustration-wrap {
      width: 110px;
      height: 110px;
      margin: 6px auto 10px;
      background: rgba(255,255,255,0.04);
      border-radius: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .illustration-wrap svg { width: 82px; height: 82px; stroke: var(--accent); fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

    .exercise-title { font-size: 1.45rem; font-weight: 800; margin-bottom: 4px; }
    .rep-badge { font-size: 1.05rem; font-weight: 700; color: var(--accent); margin-bottom: 4px; }
    .side-indicator { font-size: 0.95rem; font-weight: 700; color: var(--warn); margin-bottom: 6px; min-height: 22px; }
    .big-clock { font-size: 4.2rem; font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.05; margin: 8px 0; }
    .set-progress { color: var(--muted); font-size: 0.9rem; margin-bottom: 4px; }
    .total-clock { color: var(--muted); font-size: 0.82rem; margin-bottom: 14px; }

    .up-next {
      background: #0f172a;
      border-radius: 12px;
      padding: 12px;
      text-align: left;
      border-left: 3px solid var(--blue);
      font-size: 0.88rem;
    }
    .up-next span { color: var(--muted); display: block; font-size: 0.75rem; text-transform: uppercase; margin-bottom: 2px; }

    .step-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      background: #0f172a;
      border-radius: 10px;
      margin-bottom: 8px;
      font-size: 0.88rem;
    }
    .step-row svg { width: 32px; height: 32px; stroke: var(--accent); fill: none; stroke-width: 2; flex-shrink: 0; }

    nav {
      position: fixed;
      bottom: 0; left: 0; right: 0;
      background: #1e293b;
      border-top: 1px solid #334155;
      display: flex;
      justify-content: space-around;
      padding: 8px 0;
      z-index: 30;
    }
    nav button {
      background: transparent;
      color: var(--muted);
      flex-direction: column;
      gap: 3px;
      font-size: 0.75rem;
      padding: 6px 12px;
      border-radius: 8px;
    }
    nav button.active { color: var(--accent); }
  </style>
</head>
<body>

<header>
  <h1>⏱️ Training Timer</h1>
  <span class="badge" id="wakeBadge">Scherm: Standaard</span>
</header>

<main>
  <!-- TAB 1: WORKOUT & TIMER -->
  <section id="tab-workout" class="tab-content active">
    <div id="setupView">
      <div class="card">
        <div class="card-header-flex">
          <h2>Kies je training</h2>
          <button class="btn-secondary btn-sm" onclick="resetDefaultWorkouts()">↺ Herstel standaard</button>
        </div>
        <div id="workoutList"></div>
      </div>

      <div class="card" id="selectedWorkoutCard">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h2 id="detailTitle">-</h2>
            <p class="sub" id="detailDesc">-</p>
          </div>
          <button class="btn-danger btn-sm" onclick="deleteCurrentWorkout()">Verwijder</button>
        </div>

        <div class="toggle-row">
          <div>
            <strong>Handsfree Auto-Modus</strong>
            <div style="font-size:0.78rem; color:var(--muted);">15s start set 1 • 2s/5s wissel verrekend in rust • 3:00/ronde</div>
          </div>
          <input type="checkbox" id="handsfreeToggle" checked />
        </div>

        <label for="spotifyInput">Spotify Playlist / Track URL (optioneel)</label>
        <input type="url" id="spotifyInput" placeholder="https://open.spotify.com/playlist/..." onchange="saveSpotifyUrl()" />

        <div id="exercisePreviewList" style="margin-bottom: 14px;"></div>

        <button class="btn-primary" onclick="startWorkout(false)">▶ Start Workout</button>
        <button class="btn-spotify" onclick="startWorkout(true)">🎵 Open Spotify & Start Workout</button>
      </div>
    </div>

    <!-- ACTIEVE TIMER VIEW -->
    <div id="activeTimerView" style="display:none;">
      <div class="timer-box">
        <div id="phaseBadge" class="phase-pill phase-work">WERK</div>
        <div class="illustration-wrap" id="activeSvg"></div>
        <div class="exercise-title" id="activeName">Oefening</div>
        <div class="rep-badge" id="activeReps"></div>
        <div class="side-indicator" id="activeSide"></div>
        <div class="big-clock" id="clockDisplay">00:00</div>
        <div class="set-progress" id="progressText">Set 1 van 10</div>
        <div class="total-clock" id="totalRemainingText">Resterend totaal: 30:00</div>

        <div class="grid-2" style="margin-bottom: 12px;">
          <button class="btn-secondary" id="pauseBtn" onclick="togglePause()">⏸ Pauze</button>
          <button class="btn-primary" id="nextBtn" onclick="nextStep()">⏭ Volgende</button>
        </div>
        <div class="grid-2">
          <button class="btn-spotify" style="margin-top:0;" onclick="openActiveSpotify()">🎵 Open Playlist</button>
          <button class="btn-danger" style="width:100%;" onclick="stopWorkout()">⏹ Stop Training</button>
        </div>
      </div>

      <div class="up-next">
        <span>Straks (Up Next)</span>
        <strong id="upNextText">Einde training</strong>
      </div>
    </div>
  </section>

  <!-- TAB 2: NIEUWE TRAINING BOUWEN -->
  <section id="tab-builder" class="tab-content">
    <div class="card">
      <h2>Nieuwe training samenstellen</h2>
      <p class="sub">Zet het gewicht (bijv. 10 kg of 24 kg) in de oefeningnaam zodat de timer bij een gewichtswisseling automatisch 5 sec wisseltijd pakt (en 2 sec bij gewone oefeningen), verrekend in de rust.</p>

      <label>Naam van de training</label>
      <input type="text" id="newWorkoutName" placeholder="Bijv. Kettlebell & Core Thuis" />

      <label>Spotify Playlist link (optioneel)</label>
      <input type="url" id="newWorkoutSpotify" placeholder="https://open.spotify.com/playlist/..." />
    </div>

    <div class="card">
      <h2>Onderdeel toevoegen</h2>
      <label>Oefening naam (incl. gewicht indien van toepassing)</label>
      <input type="text" id="exName" placeholder="Bijv. Goblet Squats (24 kg)" />

      <div class="grid-2">
        <div>
          <label>Illustratie / Type</label>
          <select id="exIcon">
            <option value="kettlebell">Kettlebell / Swing</option>
            <option value="squat">Squat / Split Squat</option>
            <option value="press">Clean & Press / Bovenlichaam</option>
            <option value="pullover">Pull-over / Strekking</option>
            <option value="core">Core / Plank / Dead Bug</option>
            <option value="bike">Fietsen / Cardio</option>
            <option value="stretch">Halo / Mobiliteit / Stretch</option>
          </select>
        </div>
        <div>
          <label>Zijdigheid</label>
          <select id="exSideMode">
            <option value="bilateral">Losse stap (zoals gezet)</option>
            <option value="unilateral">2x Eenzijdig (Links → Rechts)</option>
          </select>
        </div>
      </div>

      <div class="grid-3">
        <div>
          <label>Aantal sets</label>
          <input type="number" id="exSets" value="10" min="1" max="50" />
        </div>
        <div>
          <label>Reps (0 = alleen tijd)</label>
          <input type="number" id="exReps" value="10" min="0" max="500" />
        </div>
        <div>
          <label>Duur / Richttijd (sec)</label>
          <input type="number" id="exDuration" value="15" min="1" max="3600" />
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label>Rust na set (sec)</label>
          <input type="number" id="exRest" value="0" min="0" max="600" />
        </div>
        <div>
          <label>Wisseltijd L/R (sec)</label>
          <input type="number" id="exSwitch" value="2" min="0" max="60" />
        </div>
      </div>

      <button class="btn-secondary" style="width:100%;" onclick="addBuilderBlock()">+ Voeg onderdeel toe</button>
    </div>

    <div class="card">
      <h2>Onderdelen in deze training (<span id="builderCount">0</span>)</h2>
      <div id="builderList"></div>
      <button class="btn-primary" style="margin-top:8px;" onclick="saveNewWorkout()">💾 Training Opslaan</button>
    </div>
  </section>

  <!-- TAB 3: IMPORT VANUIT WHATSAPP / FACEBOOK -->
  <section id="tab-import" class="tab-content">
    <div class="card">
      <h2>Importeer uit WhatsApp / Facebook</h2>
      <p class="sub">Plak hier de tekst of oefeningenlijst uit een WhatsApp-bericht of Facebook-post. Gewichten in kg worden automatisch herkend voor 5 sec gewichtswisseling.</p>

      <label>Naam voor deze training</label>
      <input type="text" id="importTitle" placeholder="Bijv. Kettlebell 10x 3 min" />

      <label>Geplakte tekst / omschrijving</label>
      <textarea id="importText" rows="7" placeholder="Plak hier je bericht..."></textarea>

      <button class="btn-primary" onclick="parseImportedWorkout()">✨ Zet om naar Training</button>
    </div>
  </section>
</main>

<nav>
  <button class="active" onclick="switchTab('workout', this)"><span>⏱️</span>Workout</button>
  <button onclick="switchTab('builder', this)"><span>🛠️</span>Bouwen</button>
  <button onclick="switchTab('import', this)"><span>📲</span>Import</button>
</nav>

<script>
  const DEFAULT_SPOTIFY_URL = 'https://open.spotify.com/playlist/0ObZTdaLgRYv8p8skd8VAN?si=f1a4dcf57bd54172';
  const EXERCISE_SWITCH_SEC = 2;
  const WEIGHT_SWITCH_SEC = 5;
  const FIRST_SET_PREP_SEC = 15;

  const ICONS = {
    kettlebell: `<svg viewBox="0 0 64 64"><path d="M24 22v-5a8 8 0 0 1 16 0v5"/><circle cx="32" cy="38" r="15"/><path d="M26 38h12"/></svg>`,
    squat: `<svg viewBox="0 0 64 64"><circle cx="32" cy="12" r="5"/><path d="M32 18v14l-10 10v12M32 32l10 10v12M20 24h24"/></svg>`,
    press: `<svg viewBox="0 0 64 64"><circle cx="32" cy="20" r="5"/><path d="M32 26v18M20 12v16h24V12M16 12h8M40 12h8M24 56l8-12 8 12"/></svg>`,
    pullover: `<svg viewBox="0 0 64 64"><path d="M12 42h40"/><circle cx="24" cy="36" r="4"/><path d="M28 36h14l10-14"/><circle cx="54" cy="20" r="5"/></svg>`,
    core: `<svg viewBox="0 0 64 64"><circle cx="14" cy="34" r="4"/><path d="M18 36l16-4 18 6M22 36l-4 12M44 37l4 11M10 48h44"/></svg>`,
    bike: `<svg viewBox="0 0 64 64"><circle cx="16" cy="44" r="10"/><circle cx="48" cy="44" r="10"/><path d="M16 44l12-18h12l8 18M28 26l4 18h16M24 20h8"/></svg>`,
    stretch: `<svg viewBox="0 0 64 64"><circle cx="32" cy="14" r="5"/><path d="M14 26c8-6 28-6 36 0M32 20v20M22 54l10-14 10 14"/></svg>`
  };

  const DEFAULT_WORKOUTS = [
    {
      id: 'w_10x3m_exact',
      name: 'Kettlebell Set (10x in 30 min)',
      desc: '15s voorbereiding voor set 1 • 2:00 werk + 60s rust (wisseltijd ingehouden op de rust) = 3:00/set.',
      spotify: DEFAULT_SPOTIFY_URL,
      blocks: [
        { name: 'Swings (16 kg)', icon: 'kettlebell', sideMode: 'bilateral', sets: 10, reps: 10, duration: 20, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Clean + Press Rechts (10 kg)', icon: 'press', sideMode: 'bilateral', sets: 10, reps: 5, duration: 12, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Clean + Press Links (10 kg)', icon: 'press', sideMode: 'bilateral', sets: 10, reps: 5, duration: 12, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Halo\'s (10 kg)', icon: 'stretch', sideMode: 'bilateral', sets: 10, reps: 10, duration: 20, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Squats Rechts (10 kg)', icon: 'squat', sideMode: 'bilateral', sets: 10, reps: 5, duration: 12, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Squats Links (10 kg)', icon: 'squat', sideMode: 'bilateral', sets: 10, reps: 5, duration: 12, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Pull-overs (10 kg)', icon: 'pullover', sideMode: 'bilateral', sets: 10, reps: 10, duration: 18, rest: 0, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Goblet Squats (24 kg)', icon: 'squat', sideMode: 'bilateral', sets: 10, reps: 5, duration: 14, rest: 60, switchSec: EXERCISE_SWITCH_SEC }
      ]
    },
    {
      id: 'w_interval_3m',
      name: 'Interval & Conditie (10x 3 min)',
      desc: 'Bloktraining met 10 herhalingen van 3 minuten.',
      spotify: DEFAULT_SPOTIFY_URL,
      blocks: [
        { name: 'Warming-up', icon: 'bike', sideMode: 'bilateral', sets: 1, reps: 0, duration: 300, rest: 30, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Tempoblok (3 min)', icon: 'bike', sideMode: 'bilateral', sets: 10, reps: 0, duration: 180, rest: 60, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Cooling-down', icon: 'stretch', sideMode: 'bilateral', sets: 1, reps: 0, duration: 300, rest: 0, switchSec: EXERCISE_SWITCH_SEC }
      ]
    },
    {
      id: 'w_mobility_15',
      name: 'Mobiliteit & Herstel (15 min)',
      desc: 'Rustige mobiliteit voor heupen, borstkas en wervelkolom.',
      spotify: DEFAULT_SPOTIFY_URL,
      blocks: [
        { name: 'Cat-Cow', icon: 'stretch', sideMode: 'bilateral', sets: 2, reps: 0, duration: 45, rest: 15, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'T-Spine Rotations', icon: 'stretch', sideMode: 'unilateral', sets: 2, reps: 0, duration: 40, rest: 15, switchSec: EXERCISE_SWITCH_SEC },
        { name: 'Glute Bridge Hold', icon: 'core', sideMode: 'bilateral', sets: 3, reps: 0, duration: 30, rest: 20, switchSec: EXERCISE_SWITCH_SEC }
      ]
    }
  ];

  function extractWeightKg(text) {
    if (!text) return null;
    const match = String(text).match(/(\d+(?:[.,]\d+)?)\s*kg\b/i);
    return match ? parseFloat(match[1].replace(',', '.')) : null;
  }

  function normalizeWorkouts(list) {
    return list.map(w => ({
      ...w,
      blocks: (w.blocks || []).map(b => ({
        ...b,
        reps: b.reps !== undefined ? b.reps : (b.mode === 'reps' ? b.value : 0),
        duration: b.duration !== undefined ? b.duration : (b.mode === 'time' ? b.value : Math.max(10, (b.value || 10) * 2)),
        switchSec: b.switchSec !== undefined ? b.switchSec : EXERCISE_SWITCH_SEC
      }))
    }));
  }

  let workouts = normalizeWorkouts(JSON.parse(localStorage.getItem('tt_workouts') || 'null') || DEFAULT_WORKOUTS);
  let selectedWorkoutId = workouts[0]?.id || null;
  let builderBlocks = [];

  function saveWorkouts() {
    localStorage.setItem('tt_workouts', JSON.stringify(workouts));
  }

  function resetDefaultWorkouts() {
    if (!confirm('Standaardtrainingen herstellen naar de actuele 10x 3 min setopbouw?')) return;
    workouts = JSON.parse(JSON.stringify(DEFAULT_WORKOUTS));
    selectedWorkoutId = workouts[0].id;
    saveWorkouts();
    renderWorkoutList();
  }

  function switchTab(tab, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(el => el.classList.remove('active'));
    document.getElementById('tab-' + tab).classList.add('active');
    btn.classList.add('active');
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderWorkoutList() {
    const listEl = document.getElementById('workoutList');
    listEl.innerHTML = '';
    workouts.forEach(w => {
      const div = document.createElement('div');
      div.className = 'workout-item' + (w.id === selectedWorkoutId ? ' selected' : '');
      div.onclick = () => { selectedWorkoutId = w.id; renderWorkoutList(); renderWorkoutDetail(); };
      div.innerHTML = `
        <div>
          <strong>${w.name}</strong>
          <div class="workout-meta">${w.blocks.length} onderdelen</div>
        </div>
        <span>›</span>
      `;
      listEl.appendChild(div);
    });
    renderWorkoutDetail();
  }

  function renderWorkoutDetail() {
    const w = workouts.find(item => item.id === selectedWorkoutId);
    const card = document.getElementById('selectedWorkoutCard');
    if (!w) { card.style.display = 'none'; return; }
    card.style.display = 'block';
    document.getElementById('detailTitle').textContent = w.name;
    document.getElementById('detailDesc').textContent = w.desc || 'Aangepaste training';
    document.getElementById('spotifyInput').value = w.spotify || DEFAULT_SPOTIFY_URL;

    const maxSets = Math.max(1, ...w.blocks.map(b => b.sets || 1));
    const totalRest = w.blocks.reduce((sum, b) => sum + (b.rest || 0), 0);
    const headerSummary = `
      <div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:10px 12px; margin-bottom:10px; font-size:0.85rem;">
        <strong>${maxSets} sets</strong>${totalRest > 0 ? ` • ${totalRest}s basisrust na set (wisseltijd ingehouden op rust)` : ''}
      </div>
    `;

    const preview = document.getElementById('exercisePreviewList');
    preview.innerHTML = headerSummary + w.blocks.map((b, idx) => {
      const repPart = b.reps > 0 ? `${b.reps} reps` : '';
      const timePart = `${b.duration}s`;
      const label = repPart ? `${repPart} (${timePart})` : formatTime(b.duration);
      const side = b.sideMode === 'unilateral' ? ' • L+R' : '';
      const restInfo = b.rest > 0 ? ` • ${b.rest}s rust` : '';

      const nextBlock = w.blocks[idx + 1];
      let transInfo = '';
      if (nextBlock) {
        const w1 = extractWeightKg(b.name);
        const w2 = extractWeightKg(nextBlock.name);
        if (w1 !== null && w2 !== null && w1 !== w2) {
          transInfo = ` • ${WEIGHT_SWITCH_SEC}s gewichtswissel (${w1}→${w2}kg)`;
        } else {
          transInfo = ` • ${EXERCISE_SWITCH_SEC}s wissel`;
        }
      }

      return `
        <div class="step-row">
          ${ICONS[b.icon] || ICONS.kettlebell}
          <div>
            <strong>${b.name}</strong>
            <div style="color:var(--muted); font-size:0.8rem;">${label}${side}${transInfo}${restInfo}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function saveSpotifyUrl() {
    const w = workouts.find(item => item.id === selectedWorkoutId);
    if (w) {
      w.spotify = document.getElementById('spotifyInput').value.trim();
      saveWorkouts();
    }
  }

  function openActiveSpotify() {
    const w = workouts.find(item => item.id === selectedWorkoutId);
    const url = (w && w.spotify) ? w.spotify : DEFAULT_SPOTIFY_URL;
    window.open(url, '_blank');
  }

  function deleteCurrentWorkout() {
    if (workouts.length <= 1) return alert('Je moet minimaal één training bewaren.');
    workouts = workouts.filter(w => w.id !== selectedWorkoutId);
    selectedWorkoutId = workouts[0].id;
    saveWorkouts();
    renderWorkoutList();
  }

  function addBuilderBlock() {
    const name = document.getElementById('exName').value.trim();
    if (!name) return alert('Vul een naam in voor de oefening.');
    builderBlocks.push({
      name,
      icon: document.getElementById('exIcon').value,
      sideMode: document.getElementById('exSideMode').value,
      sets: parseInt(document.getElementById('exSets').value, 10) || 1,
      reps: parseInt(document.getElementById('exReps').value, 10) || 0,
      duration: parseInt(document.getElementById('exDuration').value, 10) || 15,
      rest: parseInt(document.getElementById('exRest').value, 10) || 0,
      switchSec: parseInt(document.getElementById('exSwitch').value, 10) || EXERCISE_SWITCH_SEC
    });
    document.getElementById('exName').value = '';
    renderBuilderList();
  }

  function renderBuilderList() {
    document.getElementById('builderCount').textContent = builderBlocks.length;
    const el = document.getElementById('builderList');
    el.innerHTML = builderBlocks.map((b, idx) => `
      <div class="step-row" style="justify-content:space-between;">
        <div>
          <strong>${b.name}</strong>
          <div style="color:var(--muted); font-size:0.8rem;">${b.sets}x ${b.reps > 0 ? b.reps + ' reps • ' : ''}${b.duration}s (${b.sideMode === 'unilateral' ? 'L+R' : 'los'})</div>
        </div>
        <button class="btn-danger btn-sm" onclick="builderBlocks.splice(${idx},1); renderBuilderList();">✕</button>
      </div>
    `).join('');
  }

  function saveNewWorkout() {
    const name = document.getElementById('newWorkoutName').value.trim();
    if (!name) return alert('Geef de training een naam.');
    if (!builderBlocks.length) return alert('Voeg eerst minimaal één onderdeel toe.');
    const newW = {
      id: 'w_' + Date.now(),
      name,
      desc: 'Zelf samengestelde training',
      spotify: document.getElementById('newWorkoutSpotify').value.trim() || DEFAULT_SPOTIFY_URL,
      blocks: [...builderBlocks]
    };
    workouts.unshift(newW);
    selectedWorkoutId = newW.id;
    saveWorkouts();
    builderBlocks = [];
    document.getElementById('newWorkoutName').value = '';
    document.getElementById('newWorkoutSpotify').value = '';
    renderBuilderList();
    renderWorkoutList();
    switchTab('workout', document.querySelector('nav button'));
  }

  function parseImportedWorkout() {
    const raw = document.getElementById('importText').value.trim();
    if (!raw) return alert('Plak eerst de tekst van de training.');
    const title = document.getElementById('importTitle').value.trim() || 'Geïmporteerde Training';

    const lines = raw.split(/\n+/).map(l => l.replace(/^[\*\-\•\d\.\)]+\s*/, '').trim()).filter(Boolean);
    let globalSets = 10;
    const roundMatch = raw.match(/(\d+)\s*(?:x\b|rondes|rounds|sets)/i);
    if (roundMatch) globalSets = parseInt(roundMatch[1], 10);

    const parsedBlocks = [];
    lines.forEach(line => {
      if (/^rust\b/i.test(line) || /^\d+\s*(?:rondes|rounds|sets)\s*:?$/i.test(line)) return;

      const hasExplicitSide = /\b(rechts|links)\b/i.test(line);
      const isUni = !hasExplicitSide && /per\s*(?:been|zijde|arm|kant)|eenzijdig|links\s*en\s*rechts/i.test(line);

      let sets = globalSets;
      let reps = 10;
      let duration = 15;
      let cleanName = line;

      const timeMatch = line.match(/(\d+)\s*(min|sec|s)\b/i);
      const repMatch = line.match(/^(\d+)\s+(.+)/);
      if (timeMatch) {
        reps = 0;
        duration = parseInt(timeMatch[1], 10) * (/min/i.test(timeMatch[2]) ? 60 : 1);
        cleanName = line.replace(timeMatch[0], '').trim();
      } else if (repMatch) {
        reps = parseInt(repMatch[1], 10);
        duration = Math.max(10, Math.round(reps * 2.2));
        cleanName = repMatch[2].trim();
      }

      cleanName = cleanName.replace(/per\s*(?:been|zijde|arm|kant)/gi, '').trim() || 'Oefening';

      let icon = 'kettlebell';
      if (/pull[\s-]?over/i.test(cleanName)) icon = 'pullover';
      else if (/squat|lunge|step/i.test(cleanName)) icon = 'squat';
      else if (/press|clean|row|push|pull/i.test(cleanName)) icon = 'press';
      else if (/plank|bug|core|bridge|bird/i.test(cleanName)) icon = 'core';
      else if (/bike|fiets|roei|run/i.test(cleanName)) icon = 'bike';
      else if (/stretch|pose|book|cat|halo/i.test(cleanName)) icon = 'stretch';

      parsedBlocks.push({
        name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
        icon,
        sideMode: isUni ? 'unilateral' : 'bilateral',
        sets,
        reps,
        duration,
        rest: 0,
        switchSec: EXERCISE_SWITCH_SEC
      });
    });

    if (!parsedBlocks.length) return alert('Kon geen oefeningen herkennen in deze tekst.');
    parsedBlocks[parsedBlocks.length - 1].rest = 60;

    const imported = {
      id: 'imp_' + Date.now(),
      name: title,
      desc: 'Geïmporteerd vanuit tekstbericht',
      spotify: DEFAULT_SPOTIFY_URL,
      blocks: parsedBlocks
    };
    workouts.unshift(imported);
    selectedWorkoutId = imported.id;
    saveWorkouts();
    document.getElementById('importText').value = '';
    document.getElementById('importTitle').value = '';
    renderWorkoutList();
    switchTab('workout', document.querySelector('nav button'));
  }

  let wakeLock = null;
  let timeline = [];
  let stepIndex = 0;
  let remainingSec = 0;
  let timerInterval = null;
  let isPaused = false;
  let audioCtx = null;

  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        wakeLock = await navigator.wakeLock.request('screen');
        document.getElementById('wakeBadge').textContent = 'Scherm: Blijft AAN';
        wakeLock.addEventListener('release', () => {
          document.getElementById('wakeBadge').textContent = 'Scherm: Standaard';
        });
      }
    } catch (e) {
      console.warn('Wake Lock niet beschikbaar:', e);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && timerInterval && !isPaused) {
      requestWakeLock();
    }
  });

  function beep(freq = 880, duration = 0.14) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function getTransitionStep(currentStep, nextStep, fallbackSwitchSec) {
    if (!currentStep || !nextStep || nextStep.phase === 'rest') return null;

    const w1 = currentStep.weightKg;
    const w2 = nextStep.weightKg;
    const isWeightChange = (w1 !== null && w2 !== null && w1 !== w2);

    if (isWeightChange) {
      return {
        phase: 'switch',
        name: `Gewicht wisselen (${w1} → ${w2} kg)`,
        icon: nextStep.icon,
        side: `Straks: ${nextStep.name}`,
        reps: 0,
        duration: WEIGHT_SWITCH_SEC,
        weightKg: w2,
        progress: currentStep.progress
      };
    }

    const dur = (fallbackSwitchSec !== undefined && fallbackSwitchSec !== null) ? fallbackSwitchSec : EXERCISE_SWITCH_SEC;
    if (dur > 0) {
      return {
        phase: 'switch',
        name: 'Wissel',
        icon: nextStep.icon,
        side: nextStep.side ? `${nextStep.name} (${nextStep.side})` : nextStep.name,
        reps: 0,
        duration: dur,
        weightKg: w2,
        progress: currentStep.progress
      };
    }
    return null;
  }

  function buildTimeline(workout) {
    const finalSteps = [];
    const maxSets = Math.max(1, ...workout.blocks.map(b => b.sets || 1));
    const firstBlock = workout.blocks[0];

    // Alleen vóór set 1: 15 seconden om klaar te staan en het gewicht te pakken
    finalSteps.push({
      phase: 'prep',
      name: 'Klaarzetten & gewicht pakken',
      icon: firstBlock?.icon || 'kettlebell',
      side: firstBlock ? `Start met: ${firstBlock.name}` : '',
      reps: 0,
      duration: FIRST_SET_PREP_SEC,
      weightKg: firstBlock ? extractWeightKg(firstBlock.name) : null,
      progress: `Voorbereiding • Set 1/${maxSets}`
    });

    for (let s = 1; s <= maxSets; s++) {
      // Verzamel stappen van deze set en hou bij hoeveel wisseltijd er binnen deze set zit
      const roundWorkSteps = [];
      let roundSwitchSec = 0;

      workout.blocks.forEach((b) => {
        if (s > (b.sets || 1)) return;
        const dur = b.duration || 15;
        const reps = b.reps || 0;
        const wKg = extractWeightKg(b.name);

        if (b.sideMode === 'unilateral') {
          roundWorkSteps.push({ phase: 'work', name: b.name, icon: b.icon, side: 'LINKS', reps, duration: dur, weightKg: wKg, progress: `Set ${s}/${maxSets}` });
          const lrSwitch = (b.switchSec !== undefined && b.switchSec !== null) ? b.switchSec : EXERCISE_SWITCH_SEC;
          if (lrSwitch > 0) {
            roundSwitchSec += lrSwitch;
            roundWorkSteps.push({ phase: 'switch', name: 'Wissel van kant', icon: b.icon, side: 'Naar RECHTS', reps: 0, duration: lrSwitch, weightKg: wKg, progress: `Set ${s}/${maxSets}` });
          }
          roundWorkSteps.push({ phase: 'work', name: b.name, icon: b.icon, side: 'RECHTS', reps, duration: dur, weightKg: wKg, progress: `Set ${s}/${maxSets}` });
        } else {
          roundWorkSteps.push({ phase: 'work', name: b.name, icon: b.icon, side: '', reps, duration: dur, weightKg: wKg, progress: `Set ${s}/${maxSets}` });
        }
      });

      // Voeg wisselstappen toe tussen opeenvolgende werkstappen binnen de ronde
      const expandedRoundSteps = [];
      for (let i = 0; i < roundWorkSteps.length; i++) {
        const curr = roundWorkSteps[i];
        const next = roundWorkSteps[i + 1];
        expandedRoundSteps.push(curr);

        if (curr.phase === 'work' && next && next.phase === 'work') {
          const trans = getTransitionStep(curr, next, EXERCISE_SWITCH_SEC);
          if (trans) {
            roundSwitchSec += trans.duration;
            expandedRoundSteps.push(trans);
          }
        }
      }

      finalSteps.push(...expandedRoundSteps);

      // Rust na de set: houd de verbruikte wisseltijd in zodat de 3:00-ronde niet uitloopt
      const blockWithRest = workout.blocks.find(b => (b.rest || 0) > 0 && s <= (b.sets || 1));
      if (blockWithRest && s < maxSets) {
        const adjustedRest = Math.max(0, blockWithRest.rest - roundSwitchSec);
        if (adjustedRest > 0) {
          finalSteps.push({
            phase: 'rest',
            name: 'Rust',
            icon: 'stretch',
            side: '',
            reps: 0,
            duration: adjustedRest,
            weightKg: null,
            progress: `Rust na set ${s}/${maxSets}`
          });
        }
      }
    }

    return finalSteps;
  }

  function getRemainingTotalSec(currentIdx, currentRem) {
    let total = currentRem;
    for (let i = currentIdx + 1; i < timeline.length; i++) {
      total += timeline[i].duration || 0;
    }
    return total;
  }

  function startWorkout(openSpotify) {
    const w = workouts.find(item => item.id === selectedWorkoutId);
    if (!w) return;

    if (openSpotify) {
      const url = w.spotify || DEFAULT_SPOTIFY_URL;
      window.open(url, '_blank');
    }

    timeline = buildTimeline(w);
    stepIndex = 0;
    isPaused = false;
    document.getElementById('setupView').style.display = 'none';
    document.getElementById('activeTimerView').style.display = 'block';
    requestWakeLock();
    loadStep(0);
  }

  function loadStep(idx) {
    clearInterval(timerInterval);
    if (idx >= timeline.length) {
      beep(1046, 0.4);
      alert('🎉 Training voltooid!');
      stopWorkout();
      return;
    }

    stepIndex = idx;
    const step = timeline[idx];
    const next = timeline[idx + 1];
    const isHandsfree = document.getElementById('handsfreeToggle').checked;

    const badge = document.getElementById('phaseBadge');
    if (step.phase === 'prep') {
      badge.className = 'phase-pill phase-prep';
      badge.textContent = 'KLAARZETTEN';
    } else if (step.phase === 'rest') {
      badge.className = 'phase-pill phase-rest';
      badge.textContent = 'RUST';
    } else if (step.phase === 'switch') {
      badge.className = 'phase-pill phase-switch';
      badge.textContent = 'WISSEL';
    } else {
      badge.className = 'phase-pill phase-work';
      badge.textContent = 'WERK';
    }

    document.getElementById('activeSvg').innerHTML = ICONS[step.icon] || ICONS.kettlebell;
    document.getElementById('activeName').textContent = step.name;
    document.getElementById('activeReps').textContent = step.reps > 0 ? `${step.reps} herhalingen` : '';
    document.getElementById('activeSide').textContent = step.side;
    document.getElementById('progressText').textContent = step.progress;

    const nextReps = next && next.reps > 0 ? `${next.reps}x ` : '';
    document.getElementById('upNextText').textContent = next ? `${nextReps}${next.name}${next.side ? ' (' + next.side + ')' : ''}` : 'Einde training';

    beep(step.phase === 'work' ? 880 : step.phase === 'prep' ? 700 : step.phase === 'switch' ? 740 : 520, step.phase === 'switch' ? 0.08 : 0.14);

    if (isHandsfree || step.reps === 0) {
      remainingSec = step.duration;
      document.getElementById('clockDisplay').textContent = formatTime(remainingSec);
      document.getElementById('totalRemainingText').textContent = `Resterend totaal: ${formatTime(getRemainingTotalSec(idx, remainingSec))}`;

      timerInterval = setInterval(() => {
        if (isPaused) return;
        remainingSec--;
        document.getElementById('clockDisplay').textContent = formatTime(Math.max(0, remainingSec));
        document.getElementById('totalRemainingText').textContent = `Resterend totaal: ${formatTime(getRemainingTotalSec(idx, Math.max(0, remainingSec)))}`;
        if (remainingSec <= 3 && remainingSec > 0 && step.phase !== 'work') beep(660, 0.09);
        if (remainingSec <= 0) {
          loadStep(stepIndex + 1);
        }
      }, 1000);
    } else {
      document.getElementById('clockDisplay').textContent = `${step.reps}x`;
      document.getElementById('totalRemainingText').textContent = 'Handmatige modus actief';
    }
  }

  function togglePause() {
    isPaused = !isPaused;
    document.getElementById('pauseBtn').textContent = isPaused ? '▶ Hervat' : '⏸ Pauze';
  }

  function nextStep() {
    loadStep(stepIndex + 1);
  }

  function stopWorkout() {
    clearInterval(timerInterval);
    timerInterval = null;
    if (wakeLock) { wakeLock.release(); wakeLock = null; }
    document.getElementById('activeTimerView').style.display = 'none';
    document.getElementById('setupView').style.display = 'block';
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(err => console.warn('SW fout:', err));
    });
  }

  renderWorkoutList();
</script>
</body>
</html>
