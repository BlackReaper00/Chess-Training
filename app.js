const API_URL = "https://script.google.com/macros/s/AKfycbxaWQAbh3UP-46CUjFeqa-9LkwShBx40kVvR7WL_S3Wt6ab62PSkB32ZBs_8rtLCOmG/exec";

const PIECE_GLYPHS = { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" };

const LEVELS_CONFIG = [
  { lvl: 1, name: "Très Facile",    eloRange: "400–749",   targetSec: 15, minExos: 30, minAvg: 15.0, minPerfectPct: 70, allowHint: true },
  { lvl: 2, name: "Débutant",       eloRange: "750–999",   targetSec: 20, minExos: 30, minAvg: 15.0, minPerfectPct: 70, allowHint: true },
  { lvl: 3, name: "Facile",         eloRange: "1000–1249", targetSec: 25, minExos: 30, minAvg: 15.0, minPerfectPct: 70, allowHint: true },
  { lvl: 4, name: "Intermédiaire",  eloRange: "1250–1549", targetSec: 35, minExos: 30, minAvg: 16.0, minPerfectPct: 70, allowHint: true },
  { lvl: 5, name: "Avancé",         eloRange: "1550–1849", targetSec: 45, minExos: 30, minAvg: 16.0, minPerfectPct: 70, allowHint: true },
  { lvl: 6, name: "Expert",         eloRange: "1850–2149", targetSec: 60, minExos: 30, minAvg: 16.0, minPerfectPct: 75, allowHint: true },
  { lvl: 7, name: "Maître",         eloRange: "2150+",     targetSec: 75, minExos: 30, minAvg: 16.5, minPerfectPct: 75, allowHint: false }
];

const FALLBACK_PUZZLES = [
  {
    id: "FALLBACK-1", lvl: 1, elo: 550, theme: "Pièce gratuite",
    fen: "rnb1kbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 3",
    moves: ["d8e7", "f3e5"]
  },
  {
    id: "FALLBACK-2", lvl: 1, elo: 600, theme: "Mat en 1",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    moves: ["a1a1", "d1d8"]
  }
];

let PUZZLES = [];
let exoHistory = [];
let selectedLevel = 1;
let maxUnlockedLevel = 1;

// --- BRUITAGES WEB AUDIO ---
let soundEnabled = true;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playSound(type) {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === "move" || type === "capture") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type === "capture" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(type === "capture" ? 210 : 155, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + (type === "capture" ? 0.085 : 0.06));
    gain.gain.setValueAtTime(type === "capture" ? 0.38 : 0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (type === "capture" ? 0.09 : 0.065));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } else if (type === "success") {
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.18, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.24);
    });
  } else if (type === "error") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.18);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  } else if (type === "abandon") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.2);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);
  }
}

// --- ÉTAT DU JEU & SESSION ---
let game = null;
let currentPuzzle = null;
let currentMoveIndex = 1;
let playerColor = "w";
let boardOrientation = "w";
let selectedSq = null;
let legalMovesForSelected = [];
let lastMove = null;
let solvedCurrent = false;
let showingSolution = false;
let solutionAnimTimeouts = [];
let isAnimatingUndo = false;
let isOpponentThinking = false;
let currentFails = 0;
let currentHintUsed = false;
let chartInstance = null;

// Stockfish anti-spoiler & réfutation
let forceShowEval = false;
let latestEvalPct = 50;
let latestEvalLabel = "0.0";
let currentAnalysisFen = "";
let isRefutationAnalysis = false;
let refutationScoreLabel = "";
let pendingRefutation = null;

let currentSessionId = "SES-" + Date.now();
let lastSavedSessionForCoach = null;

let hasStartedSession = false;
let timerRunning = false;
let puzzleElapsedMs = 0;
let timerLastTick = null;
let timerInterval = null;

function createEmptySessionStats() {
  return {
    exosDone: 0,
    exosSolved: 0,
    exosSansErreur: 0,
    abandons: 0,
    totalFailsAll: 0,
    hintsUsed: 0,
    streak: 0,
    notes: [],
    times: [],
    elos: [],
    erreurs: [],
    history: []
  };
}

let sessionStats = createEmptySessionStats();

// --- NOTE COMPOSITE MULTI-CRITÈRES (/20) ---
function computeExoNote(reussi, fails, hintUsed, elapsedSec, lvl) {
  if (!reussi) return 0;
  const cfg = LEVELS_CONFIG.find(c => c.lvl === lvl) || LEVELS_CONFIG[0];
  let note = 20;
  note -= fails * 4;
  if (hintUsed) note -= 6;

  if (elapsedSec > cfg.targetSec * 4) {
    note -= 4;
  } else if (elapsedSec > cfg.targetSec * 2) {
    note -= 2;
  } else if (elapsedSec <= cfg.targetSec && fails === 0 && !hintUsed) {
    note += 1;
  }

  return Math.max(0, Math.min(20, Math.round(note * 10) / 10));
}

// --- CHRONOMÈTRE ---
function getElapsedSec() {
  const runningMs = timerRunning && timerLastTick ? Date.now() - timerLastTick : 0;
  return Math.floor((puzzleElapsedMs + runningMs) / 1000);
}

function renderTimerDisplay() {
  const sec = getElapsedSec();
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  document.getElementById("timer").textContent = `${m}:${s}`;
}

function updateTimerButton() {
  const btn = document.getElementById("btn-timer-toggle");
  btn.classList.remove("running", "paused");
  if (!hasStartedSession) {
    btn.textContent = "▶️ Commencer";
  } else if (timerRunning) {
    btn.textContent = "⏸️ Pause";
    btn.classList.add("running");
  } else {
    btn.textContent = "▶️ Continuer";
    btn.classList.add("paused");
  }
}

function startTimer() {
  if (solvedCurrent || showingSolution) {
    updateTimerButton();
    return;
  }
  hasStartedSession = true;
  if (!timerRunning) {
    timerRunning = true;
    timerLastTick = Date.now();
    clearInterval(timerInterval);
    timerInterval = setInterval(renderTimerDisplay, 250);
  }
  renderTimerDisplay();
  updateTimerButton();
}

function pauseTimer() {
  if (timerRunning && timerLastTick) {
    puzzleElapsedMs += Date.now() - timerLastTick;
  }
  timerRunning = false;
  timerLastTick = null;
  clearInterval(timerInterval);
  renderTimerDisplay();
  updateTimerButton();
}

function toggleTimer() {
  if (!hasStartedSession || !timerRunning) startTimer();
  else pauseTimer();
}

function resetTimerForNewPuzzle() {
  clearInterval(timerInterval);
  puzzleElapsedMs = 0;
  timerLastTick = null;
  timerRunning = false;
  if (hasStartedSession) startTimer();
  else {
    renderTimerDisplay();
    updateTimerButton();
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden && timerRunning) pauseTimer();
});

// --- STOCKFISH + ANTI-SPOILER + RÉFUTATION ---
let stockfish = null;
let sfReady = false;

function initStockfish() {
  const sfPill = document.getElementById("sf-status");
  try {
    const blob = new Blob(
      [`importScripts('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');`],
      { type: "application/javascript" }
    );
    stockfish = new Worker(URL.createObjectURL(blob));
    stockfish.onmessage = (e) => handleStockfishMessage(e.data);
    stockfish.postMessage("uci");
  } catch {
    sfPill.textContent = "Stockfish indispo";
    sfPill.className = "status-pill err";
  }
}

function isEvalVisibleNow() {
  return forceShowEval || solvedCurrent || showingSolution;
}

function syncEvalBarVisibility() {
  const bar = document.getElementById("eval-bar");
  const toggleBtn = document.getElementById("btn-eval-toggle");
  const visible = isEvalVisibleNow();

  bar.classList.toggle("masked", !visible);
  if (visible) {
    document.getElementById("eval-fill").style.height = `${latestEvalPct}%`;
    document.getElementById("eval-text").textContent = latestEvalLabel;
  } else {
    document.getElementById("eval-text").textContent = "?";
  }

  toggleBtn.textContent = forceShowEval ? "👁️ Eval visible" : "👁️ Eval masquée";
  toggleBtn.classList.toggle("active", forceShowEval);

  const readout = document.getElementById("sf-bestmove");
  if (!solvedCurrent && !showingSolution) {
    readout.textContent = visible ? `Stockfish : ${latestEvalLabel}` : "Stockfish en veille (anti-spoiler)";
  }
}

function handleStockfishMessage(line) {
  const sfPill = document.getElementById("sf-status");
  if (line === "uciok") {
    sfReady = true;
    sfPill.textContent = "Stockfish prêt ✓";
    sfPill.className = "status-pill ok";
    if (game) analyzePosition(game.fen(), false);
    return;
  }

  if (line.startsWith("info") && line.includes("score")) {
    const mateMatch = line.match(/score mate (-?\d+)/);
    const cpMatch = line.match(/score cp (-?\d+)/);
    const fenTurn = currentAnalysisFen.split(" ")[1] === "b" ? -1 : 1;

    let pct = 50;
    let label = "0.0";
    if (mateMatch) {
      const m = parseInt(mateMatch[1], 10) * fenTurn;
      pct = m > 0 ? 96 : 4;
      label = m > 0 ? `M${Math.abs(m)}` : `-M${Math.abs(m)}`;
    } else if (cpMatch) {
      const cp = (parseInt(cpMatch[1], 10) / 100) * fenTurn;
      pct = Math.max(5, Math.min(95, 50 + cp * 6));
      label = Math.abs(cp) >= 10 ? (cp > 0 ? "+" : "") + Math.round(cp) : (cp > 0 ? "+" : "") + cp.toFixed(1);
    }

    if (isRefutationAnalysis) {
      refutationScoreLabel = label;
    } else {
      latestEvalPct = pct;
      latestEvalLabel = label;
      syncEvalBarVisibility();
    }
  }

  if (line.startsWith("bestmove")) {
    const uci = line.split(" ")[1];
    if (isRefutationAnalysis && pendingRefutation && pendingRefutation.fen === currentAnalysisFen) {
      if (uci && uci !== "(none)" && !solvedCurrent && !showingSolution) {
        try {
          const tmp = new Chess(currentAnalysisFen);
          const refuteMove = tmp.move({
            from: uci.slice(0, 2),
            to: uci.slice(2, 4),
            promotion: uci[4] || "q"
          });
          if (refuteMove) {
            const fb = document.getElementById("feedback");
            fb.className = "feedback err";
            fb.innerHTML = `<strong>❌ Coup imprécis (${pendingRefutation.wrongSan}).</strong> Échec n°${pendingRefutation.failNum} — Réfutation Stockfish : <strong>${refuteMove.san}</strong> (${refutationScoreLabel || "perdant"}) !`;
          }
        } catch {}
      }
      pendingRefutation = null;
      isRefutationAnalysis = false;
    }
  }
}

function analyzePosition(fen, forRefutation = false) {
  if (!sfReady || !stockfish) return;
  currentAnalysisFen = fen;
  isRefutationAnalysis = forRefutation;
  if (forRefutation) refutationScoreLabel = "";
  stockfish.postMessage("stop");
  stockfish.postMessage(`position fen ${fen}`);
  stockfish.postMessage(forRefutation ? "go depth 8" : "go depth 12");
}

// --- CHARGEMENT PUZZLES & INITIALISATION ---
document.addEventListener("DOMContentLoaded", async () => {
  setupTabs();
  initStockfish();

  document.getElementById("btn-sound").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById("btn-sound");
    btn.textContent = soundEnabled ? "🔊 Son" : "🔇 Muet";
    btn.classList.toggle("muted", !soundEnabled);
    if (soundEnabled) playSound("move");
  });

  document.getElementById("btn-eval-toggle").addEventListener("click", () => {
    forceShowEval = !forceShowEval;
    syncEvalBarVisibility();
  });

  document.getElementById("theme-select").addEventListener("change", () => loadNextPuzzle(false));
  document.getElementById("btn-timer-toggle").addEventListener("click", toggleTimer);
  document.getElementById("btn-next").addEventListener("click", handleNextOrAbandonClick);
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-save-session").addEventListener("click", saveSessionToSheet);
  document.getElementById("btn-refresh-stats").addEventListener("click", fetchSheetData);
  document.getElementById("btn-ask-gemini").addEventListener("click", askGeminiCoach);

  loadLocalHistoryCache();
  await loadPuzzlesFile();
  recomputeUnlockedLevels(false);
  selectedLevel = maxUnlockedLevel;
  populateThemesForLevel(selectedLevel);
  renderLevelPanel();
  loadNextPuzzle(false);
  fetchSheetData();
});

async function loadPuzzlesFile() {
  const pill = document.getElementById("puzzles-status");
  try {
    let res = await fetch("Puzzles.json?v=1");
    if (!res.ok) res = await fetch("puzzles.json?v=1");
    if (!res.ok) throw new Error("Fichier Puzzles.json introuvable");
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Liste vide");
    PUZZLES = data;
    pill.textContent = `${PUZZLES.length} puzzles ✓`;
    pill.className = "status-pill ok";
  } catch {
    PUZZLES = FALLBACK_PUZZLES;
    pill.textContent = "Puzzles secours";
    pill.className = "status-pill err";
  }
}

function setupTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn, .tab-panel").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });
}

// --- GESTION DES 7 PALIERS & VERROUILLAGE ---
function loadLocalHistoryCache() {
  try {
    const raw = localStorage.getItem("chess_v3_exo_history");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) exoHistory = parsed;
    }
  } catch {}
}

function saveLocalHistoryCache() {
  try {
    localStorage.setItem("chess_v3_exo_history", JSON.stringify(exoHistory.slice(-1000)));
  } catch {}
}

function getLevelStats(lvl) {
  const cfg = LEVELS_CONFIG.find(c => c.lvl === lvl) || LEVELS_CONFIG[0];
  const rows = exoHistory.filter(e => Number(e.Niveau || 1) === lvl);
  const solvedIds = new Set(rows.filter(e => e.Reussi === "OUI").map(e => e.Id_Exo));
  const uniqueSolved = solvedIds.size;

  const last20 = rows.slice(-20);
  const avgNote = last20.length
    ? Math.round((last20.reduce((s, r) => s + Number(r.Note_Exo || 0), 0) / last20.length) * 10) / 10
    : 0;
  const perfectCount = last20.filter(
    r => r.Reussi === "OUI" && Number(r.Nb_Echecs || 0) === 0 && Number(r.Nb_Indices || 0) === 0
  ).length;
  const perfectPct = last20.length ? Math.round((perfectCount / last20.length) * 100) : 0;

  const completed =
    uniqueSolved >= cfg.minExos &&
    last20.length >= Math.min(20, cfg.minExos) &&
    avgNote >= cfg.minAvg &&
    perfectPct >= cfg.minPerfectPct;

  return { cfg, totalAttempts: rows.length, uniqueSolved, last20Count: last20.length, avgNote, perfectPct, completed };
}

function recomputeUnlockedLevels(announce = true) {
  const prevMax = maxUnlockedLevel;
  let unlocked = 1;
  for (let l = 1; l < LEVELS_CONFIG.length; l++) {
    const st = getLevelStats(l);
    if (st.completed) unlocked = l + 1;
    else break;
  }
  maxUnlockedLevel = unlocked;

  if (announce && maxUnlockedLevel > prevMax) {
    const newCfg = LEVELS_CONFIG.find(c => c.lvl === maxUnlockedLevel);
    const alertBox = document.getElementById("level-unlock-msg");
    alertBox.textContent = `🎉 FÉLICITATIONS ! Tu viens de débloquer le Palier ${newCfg.lvl} — ${newCfg.name} (${newCfg.eloRange} Elo) !`;
    alertBox.classList.remove("hidden");
    playSound("success");
  }
}

function renderLevelPanel() {
  const st = getLevelStats(selectedLevel);
  const cfg = st.cfg;
  const totalInLvl = PUZZLES.filter(p => p.lvl === cfg.lvl).length;

  document.getElementById("level-badge-title").textContent = `Palier ${cfg.lvl} — ${cfg.name}`;
  document.getElementById("level-elo-range").textContent = `(${cfg.eloRange} Elo • Temps cible ${cfg.targetSec}s)`;

  const pillsWrap = document.getElementById("level-pills");
  pillsWrap.innerHTML = LEVELS_CONFIG.map(c => {
    const lvlSt = getLevelStats(c.lvl);
    const isLocked = c.lvl > maxUnlockedLevel;
    const isActive = c.lvl === selectedLevel;
    const cls = ["lvl-pill"];
    if (isActive) cls.push("active");
    if (isLocked) cls.push("locked");
    else if (lvlSt.completed) cls.push("completed");

    const icon = isLocked ? "🔒" : (lvlSt.completed ? "✓" : "");
    return `<button class="${cls.join(" ")}" data-lvl="${c.lvl}" ${isLocked ? "disabled title='Valide le palier précédent pour débloquer'" : ""}>${icon} Niv.${c.lvl}</button>`;
  }).join("");

  pillsWrap.querySelectorAll(".lvl-pill:not(.locked)").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetLvl = Number(btn.dataset.lvl);
      if (targetLvl !== selectedLevel) {
        selectedLevel = targetLvl;
        document.getElementById("level-unlock-msg").classList.add("hidden");
        populateThemesForLevel(selectedLevel);
        renderLevelPanel();
        loadNextPuzzle(false);
      }
    });
  });

  const exosPct = Math.min(100, Math.round((st.uniqueSolved / cfg.minExos) * 100));
  document.getElementById("prog-exos-text").textContent = `${st.uniqueSolved} / ${cfg.minExos} requis (${totalInLvl} dispo)`;
  document.getElementById("prog-exos-bar").style.width = `${exosPct}%`;

  const notePct = st.last20Count ? Math.min(100, Math.round((st.avgNote / cfg.minAvg) * 100)) : 0;
  document.getElementById("prog-note-text").textContent = st.last20Count ? `${st.avgNote} / ${cfg.minAvg}` : `- / ${cfg.minAvg}`;
  document.getElementById("prog-note-bar").style.width = `${notePct}%`;

  const perfPct = st.last20Count ? Math.min(100, Math.round((st.perfectPct / cfg.minPerfectPct) * 100)) : 0;
  document.getElementById("prog-perfect-text").textContent = st.last20Count ? `${st.perfectPct}% / ${cfg.minPerfectPct}%` : `- / ${cfg.minPerfectPct}%`;
  document.getElementById("prog-perfect-bar").style.width = `${perfPct}%`;

  document.getElementById("stat-unlocked-lvl").textContent = `Niv. ${maxUnlockedLevel} / 7`;
}

function getMistakePuzzleIdsForLevel(lvl) {
  const lastResultById = {};
  exoHistory.forEach(e => {
    if (Number(e.Niveau || 1) === lvl) {
      lastResultById[e.Id_Exo] = e;
    }
  });
  return new Set(
    Object.values(lastResultById)
      .filter(rec => rec.Reussi !== "OUI" || Number(rec.Note_Exo || 0) < 15)
      .map(rec => rec.Id_Exo)
  );
}

function populateThemesForLevel(lvl) {
  const select = document.getElementById("theme-select");
  const currentVal = select.value;
  const themes = [...new Set(PUZZLES.filter(p => p.lvl === lvl).map(p => p.theme))].sort();
  const mistakeIds = getMistakePuzzleIdsForLevel(lvl);

  select.innerHTML =
    `<option value="Mixte">Mixte (Tous les thèmes)</option>` +
    `<option value="__ERRORS__">🔁 Mes erreurs à réviser (${mistakeIds.size})</option>` +
    themes.map(t => `<option value="${t}">${t}</option>`).join("");

  if (currentVal === "__ERRORS__" || themes.includes(currentVal)) {
    select.value = currentVal;
  } else {
    select.value = "Mixte";
  }
}

// --- SÉLECTION INTELLIGENTE (RÉPÉTITION ESPACÉE + MODE ERREURS) ---
function pickSmartPuzzle() {
  const select = document.getElementById("theme-select");
  const theme = select.value;
  const levelPool = PUZZLES.filter(p => p.lvl === selectedLevel);

  if (theme === "__ERRORS__") {
    const mistakeIds = getMistakePuzzleIdsForLevel(selectedLevel);
    const errPool = levelPool.filter(p => mistakeIds.has(p.id));
    if (errPool.length > 0) {
      const cands = errPool.length > 1 && currentPuzzle ? errPool.filter(p => p.id !== currentPuzzle.id) : errPool;
      return cands[Math.floor(Math.random() * cands.length)];
    }
    // Plus aucune erreur sur ce palier : retour propre à Mixte
    select.value = "Mixte";
  }

  let pool = theme === "Mixte" || theme === "__ERRORS__"
    ? levelPool
    : levelPool.filter(p => p.theme === theme);
  if (!pool.length) pool = levelPool;
  if (!pool.length) pool = PUZZLES;

  const candidates = pool.length > 1 && currentPuzzle ? pool.filter(p => p.id !== currentPuzzle.id) : pool;

  const lastResultById = {};
  exoHistory.forEach(e => { lastResultById[e.Id_Exo] = e; });

  const weakList = candidates.filter(p => {
    const rec = lastResultById[p.id];
    return rec && (rec.Reussi !== "OUI" || Number(rec.Note_Exo || 0) < 15);
  });
  if (weakList.length && Math.random() < 0.4) {
    return weakList[Math.floor(Math.random() * weakList.length)];
  }

  const unseenList = candidates.filter(p => !lastResultById[p.id]);
  if (unseenList.length) {
    return unseenList[Math.floor(Math.random() * unseenList.length)];
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function clearSolutionAnimation() {
  solutionAnimTimeouts.forEach(id => clearTimeout(id));
  solutionAnimTimeouts = [];
}

// --- CHARGEMENT D'UN PUZZLE MULTI-COUPS ---
function loadNextPuzzle() {
  clearSolutionAnimation();
  pendingRefutation = null;
  currentPuzzle = pickSmartPuzzle();
  game = new Chess(currentPuzzle.fen);
  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = null;
  solvedCurrent = false;
  showingSolution = false;
  isAnimatingUndo = false;
  isOpponentThinking = false;
  currentFails = 0;
  currentHintUsed = false;

  const setupUci = currentPuzzle.moves[0];
  const setupMove = game.move({
    from: setupUci.slice(0, 2),
    to: setupUci.slice(2, 4),
    promotion: setupUci[4] || undefined
  });
  if (setupMove) {
    lastMove = { from: setupMove.from, to: setupMove.to };
  }

  currentMoveIndex = 1;
  playerColor = game.turn();
  boardOrientation = playerColor;

  const totalPlayerMoves = Math.ceil((currentPuzzle.moves.length - 1) / 2);
  const lvlCfg = LEVELS_CONFIG.find(c => c.lvl === selectedLevel) || LEVELS_CONFIG[0];

  const turnEl = document.getElementById("turn-indicator");
  turnEl.textContent = playerColor === "w" ? "⚪ Trait aux Blancs" : "⚫ Trait aux Noirs";
  turnEl.className = playerColor === "w" ? "turn-white" : "turn-black";

  document.getElementById("exo-tag").textContent = currentPuzzle.theme;
  document.getElementById("exo-elo-badge").textContent = `Elo ${currentPuzzle.elo}`;
  document.getElementById("exo-title").textContent =
    totalPlayerMoves > 1
      ? `Trouve la combinaison (${totalPlayerMoves} coups)`
      : `Trouve le meilleur coup`;
  document.getElementById("exo-desc").textContent =
    playerColor === "w"
      ? "Tu joues les Blancs. Calcule bien avant de cliquer !"
      : "Tu joues les Noirs (échiquier retourné). Calcule bien avant de cliquer !";

  const hintBtn = document.getElementById("btn-hint");
  if (!lvlCfg.allowHint) {
    hintBtn.disabled = true;
    hintBtn.textContent = "🔒 Sans indice";
  } else {
    hintBtn.disabled = false;
    hintBtn.textContent = "💡 Indice";
  }

  document.getElementById("feedback").className = "feedback hidden";

  const nextBtn = document.getElementById("btn-next");
  nextBtn.textContent = "⏭️ Abandon";
  nextBtn.className = "btn warn";

  updateCurrentAttemptsBadge();
  renderBoard();
  syncEvalBarVisibility();
  analyzePosition(game.fen(), false);
  resetTimerForNewPuzzle();
}

function handleNextOrAbandonClick() {
  if (!currentPuzzle) return;
  if (solvedCurrent || showingSolution) {
    loadNextPuzzle();
  } else {
    triggerAbandonWithSolution();
  }
}

function updateCurrentAttemptsBadge() {
  const badge = document.getElementById("exo-attempts-badge");
  const parts = [`${currentFails} échec${currentFails > 1 ? "s" : ""}`];
  if (currentHintUsed) parts.push("💡 Indice");
  badge.textContent = parts.join(" • ");
  badge.classList.toggle("has-fails", currentFails > 0);
}

// --- AFFICHAGE DE L'ÉCHIQUIER ---
function renderBoard(animateFrom = null, animateTo = null, highlightStep = false) {
  const board = document.getElementById("board");
  let dx = 0, dy = 0;

  if (animateFrom && animateTo) {
    const fromEl = board.querySelector(`[data-sq="${animateFrom}"]`);
    const toEl = board.querySelector(`[data-sq="${animateTo}"]`);
    if (fromEl && toEl) {
      const r1 = fromEl.getBoundingClientRect();
      const r2 = toEl.getBoundingClientRect();
      dx = r1.left - r2.left;
      dy = r1.top - r2.top;
    }
  }

  board.innerHTML = "";
  const files = "abcdefgh";
  const ranks = boardOrientation === "w" ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const fileCols = boardOrientation === "w" ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
  const bottomRank = boardOrientation === "w" ? 1 : 8;
  const leftFile = boardOrientation === "w" ? 0 : 7;

  for (const r of ranks) {
    for (const f of fileCols) {
      const sqName = files[f] + r;
      const sq = document.createElement("div");
      sq.className = "square " + ((r + f) % 2 !== 0 ? "dark" : "light");
      sq.dataset.sq = sqName;

      if (lastMove && (sqName === lastMove.from || sqName === lastMove.to)) {
        sq.classList.add(highlightStep ? "solution-step" : "last-move");
      }
      if (selectedSq === sqName) sq.classList.add("selected");

      const legalMatch = legalMovesForSelected.find(m => m.to === sqName);
      if (legalMatch) {
        sq.classList.add(legalMatch.captured ? "legal-capture" : "legal-move");
      }

      const piece = game.get(sqName);
      if (piece) {
        const span = document.createElement("span");
        span.className = `piece ${piece.color === "w" ? "white" : "black"}`;
        span.textContent = PIECE_GLYPHS[piece.type];
        sq.appendChild(span);

        if (animateTo === sqName && (dx !== 0 || dy !== 0)) {
          span.style.transition = "none";
          span.style.transform = `translate(${dx}px, ${dy}px)`;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              span.style.transition = "transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1)";
              span.style.transform = "translate(0, 0)";
            });
          });
        }
      }

      if (r === bottomRank) {
        const cf = document.createElement("span");
        cf.className = "coord-file";
        cf.textContent = files[f];
        sq.appendChild(cf);
      }
      if (f === leftFile) {
        const cr = document.createElement("span");
        cr.className = "coord-rank";
        cr.textContent = r;
        sq.appendChild(cr);
      }

      sq.addEventListener("click", () => handleSquareClick(sqName));
      board.appendChild(sq);
    }
  }
}

function handleSquareClick(sqName) {
  if (solvedCurrent || showingSolution || isAnimatingUndo || isOpponentThinking) return;
  if (game.turn() !== playerColor) return;

  if (!timerRunning) startTimer();

  const clickedPiece = game.get(sqName);

  if (selectedSq) {
    const legalMove = legalMovesForSelected.find(m => m.to === sqName);
    if (legalMove) {
      executePlayerMove(selectedSq, sqName);
      return;
    }
  }

  if (selectedSq === sqName) {
    selectedSq = null;
    legalMovesForSelected = [];
    renderBoard();
    return;
  }

  if (clickedPiece && clickedPiece.color === playerColor) {
    selectedSq = sqName;
    legalMovesForSelected = game.moves({ square: sqName, verbose: true });
    renderBoard();
    return;
  }

  if (selectedSq) {
    selectedSq = null;
    legalMovesForSelected = [];
    renderBoard();
  }
}

function executePlayerMove(fromSq, toSq) {
  const expectedUci = currentPuzzle.moves[currentMoveIndex];
  const expectedPromo = expectedUci && expectedUci.length === 5 ? expectedUci[4] : "q";
  const move = game.move({ from: fromSq, to: toSq, promotion: expectedPromo });
  if (!move) return;

  playSound(move.captured ? "capture" : "move");
  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = { from: fromSq, to: toSq };

  const playedUci = fromSq + toSq + (move.promotion || "");
  const isCheckmate = game.in_checkmate();
  const isCorrect = isCheckmate || playedUci === expectedUci;
  const fb = document.getElementById("feedback");

  renderBoard(fromSq, toSq);

  if (isCorrect) {
    pendingRefutation = null;
    analyzePosition(game.fen(), false);
    currentMoveIndex++;

    if (isCheckmate || currentMoveIndex >= currentPuzzle.moves.length) {
      finishPuzzleSuccess(move, toSq);
    } else {
      fb.className = "feedback ok";
      fb.innerHTML = `<strong>👍 Bon coup (${move.san}) !</strong> L'adversaire répond, trouve la suite...`;
      isOpponentThinking = true;

      setTimeout(() => {
        const oppUci = currentPuzzle.moves[currentMoveIndex];
        const oppMove = game.move({
          from: oppUci.slice(0, 2),
          to: oppUci.slice(2, 4),
          promotion: oppUci[4] || undefined
        });
        currentMoveIndex++;
        if (oppMove) {
          lastMove = { from: oppMove.from, to: oppMove.to };
          playSound(oppMove.captured ? "capture" : "move");
          renderBoard(oppMove.from, oppMove.to);
          analyzePosition(game.fen(), false);
        }
        isOpponentThinking = false;
      }, 460);
    }
  } else {
    currentFails++;
    sessionStats.totalFailsAll++;
    sessionStats.streak = 0;

    const blunderFen = game.fen();
    pendingRefutation = { fen: blunderFen, wrongSan: move.san, failNum: currentFails };
    analyzePosition(blunderFen, true);

    const elapsed = getElapsedSec();
    sessionStats.erreurs.push({
      id_exo: currentPuzzle.id,
      niveau: currentPuzzle.lvl,
      theme: currentPuzzle.theme,
      elo_exo: currentPuzzle.elo,
      type: "ECHEC_TENTATIVE",
      temps_sec: elapsed,
      coup_joue: `${fromSq}-${toSq}`,
      meilleur_coup: `${expectedUci.slice(0, 2)}-${expectedUci.slice(2, 4)}`,
      indice_utilise: currentHintUsed
    });

    setTimeout(() => playSound("error"), 120);
    const targetEl = document.querySelector(`[data-sq="${toSq}"]`);
    if (targetEl) targetEl.classList.add("wrong");
    fb.className = "feedback err";
    fb.innerHTML = `<strong>❌ Coup imprécis (${move.san}).</strong> Échec n°${currentFails} — calcul de la réfutation...`;

    updateCurrentAttemptsBadge();

    isAnimatingUndo = true;
    setTimeout(() => {
      game.undo();
      lastMove = null;
      isAnimatingUndo = false;
      renderBoard(toSq, fromSq);
      analyzePosition(game.fen(), false);
    }, 800);
  }

  updateScoreUI();
}

function finishPuzzleSuccess(lastPlayerMove, toSq) {
  solvedCurrent = true;
  pauseTimer();
  syncEvalBarVisibility();

  const elapsed = getElapsedSec();
  const noteExo = computeExoNote(true, currentFails, currentHintUsed, elapsed, currentPuzzle.lvl);

  sessionStats.exosDone++;
  sessionStats.exosSolved++;
  sessionStats.notes.push(noteExo);
  sessionStats.times.push(elapsed);
  sessionStats.elos.push(currentPuzzle.elo);

  if (currentFails === 0 && !currentHintUsed) {
    sessionStats.exosSansErreur++;
    sessionStats.streak++;
  } else {
    sessionStats.streak = 0;
  }

  const solutionStr = currentPuzzle.moves.slice(1).join(" ");
  const playedStr = `${lastPlayerMove.from}-${lastPlayerMove.to}`;

  exoHistory.push({
    Date: new Date().toISOString(),
    Niveau: currentPuzzle.lvl,
    Theme: currentPuzzle.theme,
    Id_Exo: currentPuzzle.id,
    Elo_Exo: currentPuzzle.elo,
    Reussi: "OUI",
    Nb_Echecs: currentFails,
    Nb_Indices: currentHintUsed ? 1 : 0,
    Temps_Sec: elapsed,
    Note_Exo: noteExo,
    Coup_Joue: playedStr,
    Meilleur_Coup: solutionStr
  });
  saveLocalHistoryCache();

  sessionStats.history.push({
    id: currentPuzzle.id,
    theme: currentPuzzle.theme,
    elo: currentPuzzle.elo,
    note_20: noteExo,
    echecs: currentFails,
    indice: currentHintUsed,
    temps_sec: elapsed
  });

  setTimeout(() => playSound("success"), 110);
  const targetEl = document.querySelector(`[data-sq="${toSq}"]`);
  if (targetEl) targetEl.classList.add("correct");

  const fb = document.getElementById("feedback");
  fb.className = "feedback ok";
  fb.innerHTML = `<strong>✅ Bravo (${lastPlayerMove.san}) ! Note de l'exo : ${noteExo} / 20</strong><br><em>${currentFails} échec • ${elapsed}s • Elo ${currentPuzzle.elo}</em>`;
  document.getElementById("sf-bestmove").textContent = `Eval finale : ${latestEvalLabel} • Validé (${solutionStr})`;

  const nextBtn = document.getElementById("btn-next");
  nextBtn.textContent = "Suivant ➔";
  nextBtn.className = "btn primary";

  logExoToSheet(true, elapsed, playedStr, noteExo, solutionStr);
  populateThemesForLevel(selectedLevel);
  recomputeUnlockedLevels(true);
  renderLevelPanel();
  updateScoreUI();
}

function triggerAbandonWithSolution() {
  showingSolution = true;
  pendingRefutation = null;
  selectedSq = null;
  legalMovesForSelected = [];

  const elapsed = getElapsedSec();
  pauseTimer();
  syncEvalBarVisibility();

  sessionStats.exosDone++;
  sessionStats.abandons++;
  sessionStats.streak = 0;
  sessionStats.notes.push(0);
  sessionStats.times.push(elapsed);
  sessionStats.elos.push(currentPuzzle.elo);

  const solutionMoves = currentPuzzle.moves.slice(currentMoveIndex);
  const fullSolutionStr = currentPuzzle.moves.slice(1).join(" ");

  exoHistory.push({
    Date: new Date().toISOString(),
    Niveau: currentPuzzle.lvl,
    Theme: currentPuzzle.theme,
    Id_Exo: currentPuzzle.id,
    Elo_Exo: currentPuzzle.elo,
    Reussi: "NON",
    Nb_Echecs: currentFails,
    Nb_Indices: currentHintUsed ? 1 : 0,
    Temps_Sec: elapsed,
    Note_Exo: 0,
    Coup_Joue: "ABANDON",
    Meilleur_Coup: fullSolutionStr
  });
  saveLocalHistoryCache();

  sessionStats.erreurs.push({
    id_exo: currentPuzzle.id,
    niveau: currentPuzzle.lvl,
    theme: currentPuzzle.theme,
    elo_exo: currentPuzzle.elo,
    type: "ABANDON_TOTAL",
    nb_echecs: currentFails,
    indice_utilise: currentHintUsed,
    temps_sec: elapsed,
    meilleur_coup: fullSolutionStr
  });

  playSound("abandon");
  logExoToSheet(false, elapsed, "ABANDON", 0, fullSolutionStr);
  populateThemesForLevel(selectedLevel);
  renderLevelPanel();
  updateScoreUI();

  document.getElementById("btn-hint").disabled = true;
  const nextBtn = document.getElementById("btn-next");
  nextBtn.textContent = "Suivant ➔";
  nextBtn.className = "btn primary";

  const fb = document.getElementById("feedback");
  fb.className = "feedback err";
  fb.innerHTML = `<strong>⏭️ Abandon (0 / 20) — Solution animée :</strong> <span id="sol-san-seq">...</span>`;
  document.getElementById("sf-bestmove").textContent = `Solution en cours d'animation...`;

  // Jouer visuellement la combinaison étape par étape
  const playedSans = [];
  solutionMoves.forEach((uci, idx) => {
    const tid = setTimeout(() => {
      if (!showingSolution) return;
      const m = game.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci[4] || "q"
      });
      if (m) {
        playedSans.push(m.san);
        lastMove = { from: m.from, to: m.to };
        playSound(m.captured ? "capture" : "move");
        renderBoard(m.from, m.to, true);
        analyzePosition(game.fen(), false);
        const seqEl = document.getElementById("sol-san-seq");
        if (seqEl) seqEl.textContent = playedSans.join(" → ");
      }
      if (idx === solutionMoves.length - 1) {
        document.getElementById("sf-bestmove").textContent = `Solution complète : ${playedSans.join(" ")}`;
      }
    }, 550 * (idx + 1));
    solutionAnimTimeouts.push(tid);
  });
}

function showHint() {
  const lvlCfg = LEVELS_CONFIG.find(c => c.lvl === selectedLevel) || LEVELS_CONFIG[0];
  if (!currentPuzzle || solvedCurrent || showingSolution || !lvlCfg.allowHint) return;
  if (!timerRunning) startTimer();

  if (!currentHintUsed) {
    currentHintUsed = true;
    sessionStats.hintsUsed++;
    updateCurrentAttemptsBadge();
    updateScoreUI();
  }

  const expectedUci = currentPuzzle.moves[currentMoveIndex];
  const fromSq = expectedUci.slice(0, 2);
  selectedSq = fromSq;
  legalMovesForSelected = game.moves({ square: fromSq, verbose: true });
  renderBoard();

  const fromEl = document.querySelector(`[data-sq="${fromSq}"]`);
  if (fromEl) fromEl.classList.add("hint");

  const fb = document.getElementById("feedback");
  fb.className = "feedback ok";
  fb.textContent = `💡 Indice (-6 pts sur la note) : regarde les coups de la pièce en ${fromSq}.`;
}

function updateScoreUI() {
  document.getElementById("score-val").textContent = `${sessionStats.exosSolved} / ${sessionStats.exosDone}`;
  const avgNote = sessionStats.notes.length
    ? (sessionStats.notes.reduce((a, b) => a + b, 0) / sessionStats.notes.length).toFixed(1)
    : "-";
  document.getElementById("session-note-val").textContent = `${avgNote} / 20`;
  document.getElementById("streak-val").textContent = `${sessionStats.streak} 🔥`;
  document.getElementById("sum-fails").textContent = sessionStats.totalFailsAll;
  document.getElementById("sum-abandons").textContent = sessionStats.abandons;
  document.getElementById("sum-hints").textContent = sessionStats.hintsUsed;

  const recap = document.getElementById("coach-session-recap");
  const activeStats = sessionStats.exosDone > 0 ? sessionStats : (lastSavedSessionForCoach || sessionStats);
  if (activeStats.exosDone === 0 && activeStats.totalFailsAll === 0) {
    recap.textContent = "Aucun exercice terminé pour le moment.";
  } else {
    const recapNote = activeStats.notes.length
      ? (activeStats.notes.reduce((a, b) => a + b, 0) / activeStats.notes.length).toFixed(1)
      : "-";
    recap.innerHTML = `
      <strong>Palier ${selectedLevel} • Moyenne ${recapNote}/20 :</strong> ${activeStats.exosSolved}/${activeStats.exosDone} réussis (${activeStats.exosSansErreur} sans faute) •
      <strong>${activeStats.totalFailsAll}</strong> échec(s) •
      <strong>${activeStats.abandons}</strong> abandon(s) •
      <strong>${activeStats.hintsUsed}</strong> indice(s).
    `;
  }
}

// --- CONNEXION GOOGLE SHEETS & GEMINI ---
async function fetchSheetData() {
  const pill = document.getElementById("api-status");
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    if (data.status === "ok") {
      pill.textContent = "Sheet connecté ✓";
      pill.className = "status-pill ok";

      if (Array.isArray(data.derniers_exos) && (data.derniers_exos.length > 0 || sessionStats.exosDone === 0)) {
        exoHistory = data.derniers_exos;
        saveLocalHistoryCache();
        populateThemesForLevel(selectedLevel);
        recomputeUnlockedLevels(false);
        renderLevelPanel();
      }
      renderStats(data.sessions || []);
      renderLevelBreakdown();
      renderThemeBreakdown(exoHistory);
      renderBilans(data.bilans || []);
    }
  } catch {
    pill.textContent = "Erreur connexion";
    pill.className = "status-pill err";
    renderLevelBreakdown();
    renderThemeBreakdown(exoHistory);
  }
}

function logExoToSheet(reussi, tempsSec, coupJoue, noteExo, solutionStr) {
  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "log_exo",
      session_id: currentSessionId,
      niveau: currentPuzzle.lvl,
      theme: currentPuzzle.theme,
      id_exo: currentPuzzle.id,
      elo_exo: currentPuzzle.elo,
      reussi: reussi,
      nb_echecs: currentFails,
      nb_indices: currentHintUsed ? 1 : 0,
      temps_sec: tempsSec,
      note_exo: noteExo,
      coup_joue: coupJoue,
      meilleur_coup: solutionStr
    })
  }).catch(() => {});
}

async function saveSessionToSheet() {
  const msg = document.getElementById("save-msg");
  if (sessionStats.exosDone === 0) {
    msg.textContent = "Termine ou passe au moins 1 exercice avant d'enregistrer.";
    return;
  }
  msg.textContent = "Enregistrement en cours...";
  const avgTime = sessionStats.times.length
    ? Math.round(sessionStats.times.reduce((a, b) => a + b, 0) / sessionStats.times.length)
    : 0;
  const avgNote = sessionStats.notes.length
    ? Math.round((sessionStats.notes.reduce((a, b) => a + b, 0) / sessionStats.notes.length) * 10) / 10
    : 0;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "log_session",
        session_id: currentSessionId,
        niveau: selectedLevel,
        theme: document.getElementById("theme-select").value,
        nb_exos: sessionStats.exosDone,
        reussis: sessionStats.exosSolved,
        sans_erreur: sessionStats.exosSansErreur,
        nb_echecs: sessionStats.totalFailsAll,
        abandons: sessionStats.abandons,
        nb_indices: sessionStats.hintsUsed,
        temps_moyen_sec: avgTime,
        note_moyenne: avgNote
      })
    });
    const data = await res.json();
    if (data.status === "ok") {
      msg.textContent = `✅ Session enregistrée ! Précision : ${data.precision_pct}% | Note : ${data.note_20}/20`;
      lastSavedSessionForCoach = JSON.parse(JSON.stringify(sessionStats));
      currentSessionId = "SES-" + Date.now();
      sessionStats = createEmptySessionStats();
      updateScoreUI();
      fetchSheetData();
    } else {
      msg.textContent = "❌ Erreur : " + (data.message || "Échec sauvegarde");
    }
  } catch {
    msg.textContent = "❌ Erreur lors de l'enregistrement.";
  }
}

async function askGeminiCoach() {
  const box = document.getElementById("gemini-result");
  const activeStats = sessionStats.exosDone > 0 ? sessionStats : lastSavedSessionForCoach;

  if (!activeStats || activeStats.exosDone === 0) {
    box.classList.remove("hidden");
    box.textContent = "Termine au moins 1 exercice avant de demander une analyse au Coach Gemini.";
    return;
  }

  box.classList.remove("hidden");
  box.innerHTML = "⏳ Gemini analyse ta séance (palier, notes, échecs, indices, temps)...";

  const avgElo = activeStats.elos.length
    ? Math.round(activeStats.elos.reduce((a, b) => a + b, 0) / activeStats.elos.length)
    : 600;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "analyze_gemini",
        stats: {
          niveau: selectedLevel,
          elo_estime: avgElo,
          exercices_termines: activeStats.exosDone,
          reussis: activeStats.exosSolved,
          sans_faute: activeStats.exosSansErreur,
          abandons_totaux: activeStats.abandons,
          echecs_total: activeStats.totalFailsAll,
          indices_utilises: activeStats.hintsUsed,
          detail_par_exo: activeStats.history.slice(-15)
        },
        erreurs: activeStats.erreurs.slice(-15)
      })
    });
    const json = await res.json();
    if (json.status === "ok" && json.data) {
      const d = json.data;
      box.innerHTML = `
        <strong>Note de la séance : ${d.note_20} / 20</strong><br><br>
        <strong>🎯 Défaut principal :</strong> ${d.defaut_principal}<br>
        <strong>📋 Plan d'action :</strong> ${d.plan_action}<br><br>
        <em>${d.resume}</em>
      `;
      fetchSheetData();
    } else {
      box.textContent = "Erreur Gemini : " + (json.message || "Réponse invalide");
    }
  } catch {
    box.textContent = "❌ Impossible de joindre le Coach Gemini.";
  }
}

function renderStats(sessions) {
  document.getElementById("stat-sessions").textContent = sessions.length;
  if (!sessions.length) {
    document.getElementById("stat-precision").textContent = "-";
    document.getElementById("stat-note").textContent = "-";
    return;
  }

  const avgPrec = Math.round(sessions.reduce((s, r) => s + Number(r.Precision_Pct || 0), 0) / sessions.length);
  const avgNote = (sessions.reduce((s, r) => s + Number(r.Note_20 || 0), 0) / sessions.length).toFixed(1);
  document.getElementById("stat-precision").textContent = avgPrec + " %";
  document.getElementById("stat-note").textContent = avgNote + " / 20";

  const labels = sessions.map((s, i) => `S${i + 1} (N${s.Niveau || 1})`);
  const notesPct = sessions.map(s => Math.round((Number(s.Note_20 || 0) / 20) * 100));
  const precisions = sessions.map(s => Number(s.Precision_Pct || 0));

  const ctx = document.getElementById("progressChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Note (/20 en %)",
          data: notesPct,
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59, 130, 246, 0.12)",
          fill: true,
          tension: 0.3
        },
        {
          label: "Précision sans faute (%)",
          data: precisions,
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.10)",
          fill: false,
          tension: 0.3
        }
      ]
    },
    options: { scales: { y: { min: 0, max: 100 } } }
  });
}

function renderLevelBreakdown() {
  const container = document.getElementById("level-breakdown");
  container.innerHTML = LEVELS_CONFIG.map(cfg => {
    const st = getLevelStats(cfg.lvl);
    const totalInLvl = PUZZLES.filter(p => p.lvl === cfg.lvl).length;
    const pct = Math.min(100, Math.round((st.uniqueSolved / cfg.minExos) * 100));
    const badge = cfg.lvl > maxUnlockedLevel ? "🔒 Verrouillé" : (st.completed ? "✅ Validé" : "🔓 En cours");
    return `
      <div class="theme-stat-row">
        <div class="theme-stat-top">
          <span><strong>Niv.${cfg.lvl} — ${cfg.name}</strong> (${cfg.eloRange}) • ${badge}</span>
          <span>${st.uniqueSolved}/${cfg.minExos} requis (${totalInLvl} dispo) • Moy: ${st.last20Count ? st.avgNote + "/20" : "-"} • Sans faute: ${st.last20Count ? st.perfectPct + "%" : "-"}</span>
        </div>
        <div class="progress-track"><div class="progress-fill blue" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");
}

function renderThemeBreakdown(exos) {
  const container = document.getElementById("theme-breakdown");
  if (!exos.length) {
    container.textContent = "Aucune donnée pour le moment.";
    return;
  }
  const map = {};
  exos.forEach(e => {
    const t = e.Theme || "Autre";
    if (!map[t]) map[t] = { ok: 0, total: 0 };
    map[t].total++;
    const isPerfect =
      e.Reussi === "OUI" &&
      Number(e.Nb_Echecs || 0) === 0 &&
      Number(e.Nb_Indices || 0) === 0;
    if (isPerfect) map[t].ok++;
  });

  container.innerHTML = Object.entries(map).map(([theme, s]) => {
    const pct = Math.round((s.ok / s.total) * 100);
    return `
      <div class="theme-stat-row">
        <div class="theme-stat-top"><span>${theme}</span><span>${pct}% (${s.ok}/${s.total})</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");
}

function renderBilans(bilans) {
  const list = document.getElementById("bilans-list");
  if (!bilans.length) {
    list.textContent = "Aucun bilan pour le moment.";
    return;
  }
  list.innerHTML = [...bilans].reverse().map(b => `
    <div class="bilan-item">
      <strong>Palier ${b.Niveau || 1} — Note : ${b.Note_20}/20</strong> — ${b.Defaut_Principal}<br>
      <span style="color:#94a3b8">${b.Plan_Action}</span>
    </div>
  `).join("");
}
