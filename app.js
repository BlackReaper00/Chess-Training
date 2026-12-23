const API_URL = "https://script.google.com/macros/s/AKfycbxaWQAbh3UP-46CUjFeqa-9LkwShBx40kVvR7WL_S3Wt6ab62PSkB32ZBs_8rtLCOmG/exec";

// --- PIÈCES STAUNTON SVG ENCODÉES EN DATA-URI <img> (ANTI-EMOJI CHROMEOS) ---
function buildPieceDataUri(type, color) {
  const isWhite = color === "w";
  const fill = isWhite ? "#ffffff" : "#1f2937";
  const stroke = isWhite ? "#111827" : "#0f172a";
  const inner = isWhite ? "#111827" : "#e2e8f0";

  let shapes = "";
  if (type === "p") {
    shapes = `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (type === "r") {
    shapes = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/>
        <path d="M34 14l-3 3H14l-3-3"/>
        <path d="M31 17v12.5H14V17"/>
        <path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/>
        <path d="M11 14h23"/>
      </g>
      ${!isWhite ? `<path d="M14 17h17M14 29.5h17M12 32h21" stroke="${inner}" stroke-width="1.1" fill="none"/>` : ""}`;
  } else if (type === "n") {
    shapes = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/>
        <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>
        <circle cx="15" cy="15.5" r="1.2" fill="${inner}" stroke="none"/>
        <path d="M9.5 25.5l.6.8" stroke="${inner}" stroke-width="1.4"/>
      </g>`;
  } else if (type === "b") {
    shapes = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z"/>
        <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/>
        <circle cx="22.5" cy="8" r="2.5"/>
        <path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" stroke="${inner}" fill="none"/>
      </g>`;
  } else if (type === "q") {
    shapes = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="6" cy="12" r="2.6"/><circle cx="14" cy="9" r="2.6"/><circle cx="22.5" cy="8" r="2.6"/>
        <circle cx="31" cy="9" r="2.6"/><circle cx="39" cy="12" r="2.6"/>
        <path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/>
        <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>
        <path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" stroke="${inner}" fill="none"/>
      </g>`;
  } else if (type === "k") {
    shapes = `
      <g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22.5 11.63V6M20 8h5"/>
        <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/>
        <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/>
        <path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="${inner}" fill="none"/>
      </g>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">${shapes}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const PIECE_DATA_URIS = {};
["w", "b"].forEach(c => {
  ["p", "r", "n", "b", "q", "k"].forEach(t => {
    PIECE_DATA_URIS[c + t] = buildPieceDataUri(t, c);
  });
});

function toFrenchSan(san) {
  return String(san || "")
    .replace(/^[KQRBN]/, ch => ({ K: "R", Q: "D", R: "T", B: "F", N: "C" }[ch] || ch))
    .replace(/=([QRBN])/g, (_, p) => "=" + ({ Q: "D", R: "T", B: "F", N: "C" }[p] || p));
}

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
let currentTacticalElo = 600;
let chartMode = "elo";
let cachedSessions = [];

// --- ELO TACTIQUE DYNAMIQUE ---
function computeEloProgression(historyRows) {
  let elo = 600;
  const curve = [{ label: "Départ", elo: 600 }];

  historyRows.forEach((row, idx) => {
    const puzzleElo = Number(row.Elo_Exo) || 600;
    const note = Number(row.Note_Exo) || 0;
    const reussi = row.Reussi === "OUI";

    let score = 0;
    if (reussi) {
      if (note >= 18) score = 1.0;
      else if (note >= 14) score = 0.7;
      else score = 0.35;
    }

    const expected = 1 / (1 + Math.pow(10, (puzzleElo - elo) / 400));
    elo = Math.max(300, Math.min(2800, Math.round(elo + 36 * (score - expected))));
    curve.push({ label: `#${idx + 1}`, elo });
  });

  return { currentElo: elo, curve };
}

function updateEloUI() {
  const res = computeEloProgression(exoHistory);
  currentTacticalElo = res.currentElo;
  document.getElementById("elo-pill-header").textContent = `🏆 Elo ${currentTacticalElo}`;
  document.getElementById("stat-elo").textContent = currentTacticalElo;
}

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

// --- ÉTAT DU JEU, DRAG & DROP & FLÈCHES ---
let game = null;
let currentPuzzle = null;
let currentMoveIndex = 1;
let playerColor = "w";
let boardOrientation = "w";
let selectedSq = null;
let legalMovesForSelected = [];
let lastMove = null;
let opponentLastMove = null;
let solvedCurrent = false;
let showingSolution = false;
let solutionAnimTimeouts = [];
let isAnimatingUndo = false;
let isOpponentThinking = false;
let currentFails = 0;
let currentHintUsed = false;
let chartInstance = null;

let dragState = null;
let rightDragStart = null;
let userHighlights = new Map();
let userArrows = [];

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
let hiddenSince = null;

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

function computeExoNote(reussi, fails, hintUsed, elapsedSec, lvl) {
  if (!reussi) return 0;
  const cfg = LEVELS_CONFIG.find(c => c.lvl === lvl) || LEVELS_CONFIG[0];
  let note = 20;
  note -= fails * 4;
  if (hintUsed) note -= 6;

  if (elapsedSec > cfg.targetSec * 4) note -= 4;
  else if (elapsedSec > cfg.targetSec * 2) note -= 2;
  else if (elapsedSec <= cfg.targetSec && fails === 0 && !hintUsed) note += 1;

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
  if (timerRunning && timerLastTick) puzzleElapsedMs += Date.now() - timerLastTick;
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
  if (document.hidden) {
    hiddenSince = Date.now();
  } else if (hiddenSince) {
    const awayMs = Date.now() - hiddenSince;
    hiddenSince = null;
    if (awayMs > 10000 && timerRunning) {
      if (timerLastTick) {
        puzzleElapsedMs += Math.max(0, (Date.now() - awayMs) - timerLastTick);
      }
      timerRunning = false;
      timerLastTick = null;
      clearInterval(timerInterval);
      renderTimerDisplay();
      updateTimerButton();
    }
  }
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
            fb.innerHTML = `<strong>❌ Coup imprécis (${toFrenchSan(pendingRefutation.wrongSan)}).</strong> Échec n°${pendingRefutation.failNum} — Réfutation Stockfish : <strong>${toFrenchSan(refuteMove.san)}</strong> (${refutationScoreLabel || "perdant"}) !`;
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

// --- INITIALISATION ---
document.addEventListener("DOMContentLoaded", async () => {
  setupTabs();
  initStockfish();
  setupBoardPointerListeners();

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

  document.getElementById("theme-select").addEventListener("change", () => loadNextPuzzle());
  document.getElementById("btn-timer-toggle").addEventListener("click", toggleTimer);
  document.getElementById("btn-next").addEventListener("click", handleNextOrAbandonClick);
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-save-session").addEventListener("click", saveSessionToSheet);
  document.getElementById("btn-refresh-stats").addEventListener("click", fetchSheetData);
  document.getElementById("btn-ask-gemini").addEventListener("click", askGeminiCoach);

  document.getElementById("btn-chart-elo").addEventListener("click", () => switchChartMode("elo"));
  document.getElementById("btn-chart-notes").addEventListener("click", () => switchChartMode("notes"));

  loadLocalHistoryCache();
  updateEloUI();
  await loadPuzzlesFile();
  recomputeUnlockedLevels(false);
  selectedLevel = maxUnlockedLevel;
  populateThemesForLevel(selectedLevel);
  renderLevelPanel();
  loadNextPuzzle();
  fetchSheetData();
});

function switchChartMode(mode) {
  chartMode = mode;
  document.getElementById("btn-chart-elo").className = `btn small-btn ${mode === "elo" ? "primary" : "secondary"}`;
  document.getElementById("btn-chart-notes").className = `btn small-btn ${mode === "notes" ? "primary" : "secondary"}`;
  document.getElementById("chart-title").textContent =
    mode === "elo" ? "Courbe d'évolution (Elo Tactique)" : "Courbe par session (Note /20 & Précision %)";
  renderChart();
}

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
      if (btn.dataset.tab === "stats") renderChart();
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
  document.getElementById("level-elo-range").textContent = `(${cfg.eloRange} Elo • Cible ${cfg.targetSec}s)`;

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
        loadNextPuzzle();
      }
    });
  });

  const exosPct = Math.min(100, Math.round((st.uniqueSolved / cfg.minExos) * 100));
  document.getElementById("prog-exos-text").textContent = `${st.uniqueSolved} / ${cfg.minExos} (${totalInLvl} dispo)`;
  document.getElementById("prog-exos-bar").style.width = `${exosPct}%`;

  const notePct = st.last20Count ? Math.min(100, Math.round((st.avgNote / cfg.minAvg) * 100)) : 0;
  document.getElementById("prog-note-text").textContent = st.last20Count ? `${st.avgNote} / 20 (min ${cfg.minAvg})` : `- / 20 (min ${cfg.minAvg})`;
  document.getElementById("prog-note-bar").style.width = `${notePct}%`;

  const perfPct = st.last20Count ? Math.min(100, Math.round((st.perfectPct / cfg.minPerfectPct) * 100)) : 0;
  document.getElementById("prog-perfect-text").textContent = st.last20Count ? `${st.perfectPct}% (min ${cfg.minPerfectPct}%)` : `- (min ${cfg.minPerfectPct}%)`;
  document.getElementById("prog-perfect-bar").style.width = `${perfPct}%`;

  document.getElementById("stat-unlocked-lvl").textContent = `Niv. ${maxUnlockedLevel} / 7`;
}

function getMistakePuzzleIdsForLevel(lvl) {
  const lastResultById = {};
  exoHistory.forEach(e => {
    if (Number(e.Niveau || 1) === lvl) lastResultById[e.Id_Exo] = e;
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

// --- SÉLECTION INTELLIGENTE ---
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

// --- CHARGEMENT D'UN PUZZLE ---
function loadNextPuzzle() {
  clearSolutionAnimation();
  pendingRefutation = null;
  userHighlights.clear();
  userArrows = [];
  dragState = null;

  currentPuzzle = pickSmartPuzzle();
  game = new Chess(currentPuzzle.fen);
  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = null;
  opponentLastMove = null;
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
    opponentLastMove = { ...lastMove };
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
      ? "Tu joues les Blancs. Glisse/clique ta pièce (clic droit = flèches)."
      : "Tu joues les Noirs (échiquier retourné). Glisse/clique ta pièce (clic droit = flèches).";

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
  if (solvedCurrent || showingSolution) loadNextPuzzle();
  else triggerAbandonWithSolution();
}

function updateCurrentAttemptsBadge() {
  const badge = document.getElementById("exo-attempts-badge");
  const parts = [`${currentFails} échec${currentFails > 1 ? "s" : ""}`];
  if (currentHintUsed) parts.push("💡 Indice");
  badge.textContent = parts.join(" • ");
  badge.classList.toggle("has-fails", currentFails > 0);
}

// --- FLÈCHES SVG (CLIC DROIT) ---
function sqToSvgCenter(sq) {
  const fileIdx = "abcdefgh".indexOf(sq[0]);
  const rankNum = Number(sq[1]);
  const col = boardOrientation === "w" ? fileIdx : 7 - fileIdx;
  const row = boardOrientation === "w" ? 8 - rankNum : rankNum - 1;
  return { x: col * 100 + 50, y: row * 100 + 50 };
}

function renderArrowsOverlay() {
  const svg = document.getElementById("arrow-overlay");
  if (!svg) return;

  const defs = `
    <defs>
      <marker id="arrowhead-green" markerWidth="4" markerHeight="4" refX="2.4" refY="2" orient="auto">
        <polygon points="0 0, 4 2, 0 4" fill="rgba(16, 185, 129, 0.85)" />
      </marker>
      <marker id="arrowhead-red" markerWidth="4" markerHeight="4" refX="2.4" refY="2" orient="auto">
        <polygon points="0 0, 4 2, 0 4" fill="rgba(239, 68, 68, 0.85)" />
      </marker>
    </defs>
  `;

  const lines = userArrows.map(a => {
    const p1 = sqToSvgCenter(a.from);
    const p2 = sqToSvgCenter(a.to);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const x1 = p1.x + ux * 16;
    const y1 = p1.y + uy * 16;
    const x2 = p2.x - ux * 20;
    const y2 = p2.y - uy * 20;
    const strokeColor = a.color === "red" ? "rgba(239, 68, 68, 0.85)" : "rgba(16, 185, 129, 0.85)";
    const markerId = a.color === "red" ? "arrowhead-red" : "arrowhead-green";

    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeColor}" stroke-width="14" stroke-linecap="round" marker-end="url(#${markerId})" />`;
  }).join("");

  svg.innerHTML = defs + lines;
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
      if (userHighlights.has(sqName)) {
        sq.classList.add(userHighlights.get(sqName) === "red" ? "user-hl-red" : "user-hl-green");
      }
      if (selectedSq === sqName) sq.classList.add("selected");

      const legalMatch = legalMovesForSelected.find(m => m.to === sqName);
      if (legalMatch) {
        sq.classList.add(legalMatch.captured ? "legal-capture" : "legal-move");
      }

      const piece = game.get(sqName);
      if (piece) {
        const span = document.createElement("span");
        span.className = "piece";
        const img = document.createElement("img");
        img.className = "piece-img";
        img.draggable = false;
        img.alt = piece.color + piece.type;
        img.src = PIECE_DATA_URIS[piece.color + piece.type];
        span.appendChild(img);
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

      board.appendChild(sq);
    }
  }
  renderArrowsOverlay();
}

// --- DRAG & DROP + CLIC-CLIC + FLÈCHES ---
function getSquareAtPoint(clientX, clientY) {
  const els = document.elementsFromPoint(clientX, clientY);
  for (const el of els) {
    if (el.classList && el.classList.contains("square") && el.dataset.sq) {
      return el.dataset.sq;
    }
  }
  return null;
}

function setupBoardPointerListeners() {
  const board = document.getElementById("board");
  board.addEventListener("contextmenu", e => e.preventDefault());

  board.addEventListener("pointerdown", (e) => {
    const sqName = getSquareAtPoint(e.clientX, e.clientY);
    if (!sqName) return;

    if (e.button === 2) {
      rightDragStart = sqName;
      return;
    }
    if (e.button !== 0) return;

    if (userArrows.length || userHighlights.size) {
      userArrows = [];
      userHighlights.clear();
      renderBoard();
    }

    if (solvedCurrent || showingSolution || isAnimatingUndo || isOpponentThinking) return;
    if (game.turn() !== playerColor) return;
    if (!timerRunning) startTimer();

    const piece = game.get(sqName);
    if (piece && piece.color === playerColor) {
      dragState = {
        fromSq: sqName,
        piece,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        ghostEl: null
      };
    } else {
      dragState = {
        fromSq: null,
        clickedTargetSq: sqName,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        ghostEl: null
      };
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragState || !dragState.fromSq) return;

    if (!dragState.active && Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 6) {
      dragState.active = true;
      selectedSq = dragState.fromSq;
      legalMovesForSelected = game.moves({ square: dragState.fromSq, verbose: true });
      renderBoard();

      const originSqEl = board.querySelector(`[data-sq="${dragState.fromSq}"]`);
      const sqRect = originSqEl ? originSqEl.getBoundingClientRect() : { width: 64, height: 64 };
      const originPiece = originSqEl ? originSqEl.querySelector(".piece") : null;
      if (originPiece) originPiece.classList.add("dragging-origin");

      const ghost = document.createElement("div");
      ghost.className = "drag-ghost";
      ghost.style.width = `${Math.round(sqRect.width * 0.88)}px`;
      ghost.style.height = `${Math.round(sqRect.height * 0.88)}px`;
      const gImg = document.createElement("img");
      gImg.className = "piece-img";
      gImg.draggable = false;
      gImg.src = PIECE_DATA_URIS[dragState.piece.color + dragState.piece.type];
      ghost.appendChild(gImg);
      document.body.appendChild(ghost);
      dragState.ghostEl = ghost;
    }

    if (dragState.active && dragState.ghostEl) {
      dragState.ghostEl.style.left = `${e.clientX}px`;
      dragState.ghostEl.style.top = `${e.clientY}px`;
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (e.button === 2 && rightDragStart) {
      const endSq = getSquareAtPoint(e.clientX, e.clientY);
      const color = e.shiftKey ? "red" : "green";
      if (endSq === rightDragStart) {
        if (userHighlights.get(endSq) === color) userHighlights.delete(endSq);
        else userHighlights.set(endSq, color);
      } else if (endSq) {
        const idx = userArrows.findIndex(a => a.from === rightDragStart && a.to === endSq);
        if (idx >= 0) userArrows.splice(idx, 1);
        else userArrows.push({ from: rightDragStart, to: endSq, color });
      }
      rightDragStart = null;
      renderBoard();
      return;
    }

    if (e.button !== 0 || !dragState) return;
    const ds = dragState;
    dragState = null;

    if (ds.ghostEl) ds.ghostEl.remove();

    if (ds.active && ds.fromSq) {
      const toSq = getSquareAtPoint(e.clientX, e.clientY);
      const isLegal = toSq && legalMovesForSelected.some(m => m.to === toSq);
      if (isLegal) {
        executePlayerMove(ds.fromSq, toSq, true);
      } else {
        if (toSq !== ds.fromSq) {
          selectedSq = null;
          legalMovesForSelected = [];
        }
        renderBoard();
      }
      return;
    }

    const sqClicked = ds.fromSq || ds.clickedTargetSq;
    if (sqClicked) handleSquareClick(sqClicked);
  });
}

function handleSquareClick(sqName) {
  if (solvedCurrent || showingSolution || isAnimatingUndo || isOpponentThinking) return;
  if (game.turn() !== playerColor) return;

  const clickedPiece = game.get(sqName);

  if (selectedSq) {
    const legalMove = legalMovesForSelected.find(m => m.to === sqName);
    if (legalMove) {
      executePlayerMove(selectedSq, sqName, false);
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

function executePlayerMove(fromSq, toSq, fromDrag = false) {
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

  if (fromDrag) renderBoard();
  else renderBoard(fromSq, toSq);

  if (isCorrect) {
    pendingRefutation = null;
    analyzePosition(game.fen(), false);
    currentMoveIndex++;

    if (isCheckmate || currentMoveIndex >= currentPuzzle.moves.length) {
      finishPuzzleSuccess(move, toSq);
    } else {
      fb.className = "feedback ok";
      fb.innerHTML = `<strong>👍 Bon coup (${toFrenchSan(move.san)}) !</strong> L'adversaire répond, trouve la suite...`;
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
          opponentLastMove = { ...lastMove };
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
    fb.innerHTML = `<strong>❌ Coup imprécis (${toFrenchSan(move.san)}).</strong> Échec n°${currentFails} — calcul de la réfutation...`;

    updateCurrentAttemptsBadge();

    isAnimatingUndo = true;
    setTimeout(() => {
      game.undo();
      lastMove = opponentLastMove ? { ...opponentLastMove } : null;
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
  const eloBefore = currentTacticalElo;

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
  updateEloUI();

  const eloDelta = currentTacticalElo - eloBefore;
  const deltaStr = eloDelta >= 0 ? `+${eloDelta} Elo` : `${eloDelta} Elo`;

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
  fb.innerHTML = `<strong>✅ Bravo (${toFrenchSan(lastPlayerMove.san)}) ! Note : ${noteExo} / 20 (${deltaStr})</strong><br><em>${currentFails} échec • ${elapsed}s • Puzzle Elo ${currentPuzzle.elo}</em>`;
  document.getElementById("sf-bestmove").textContent = `Eval : ${latestEvalLabel} • Validé`;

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
  const eloBefore = currentTacticalElo;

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
  updateEloUI();

  const eloDelta = currentTacticalElo - eloBefore;
  const deltaStr = eloDelta >= 0 ? `+${eloDelta} Elo` : `${eloDelta} Elo`;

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
  fb.innerHTML = `<strong>⏭️ Abandon (0 / 20 • ${deltaStr}) — Solution :</strong> <span id="sol-san-seq">...</span>`;
  document.getElementById("sf-bestmove").textContent = `Solution en cours d'animation...`;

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
        playedSans.push(toFrenchSan(m.san));
        lastMove = { from: m.from, to: m.to };
        playSound(m.captured ? "capture" : "move");
        renderBoard(m.from, m.to, true);
        analyzePosition(game.fen(), false);
        const seqEl = document.getElementById("sol-san-seq");
        if (seqEl) seqEl.textContent = playedSans.join(" → ");
      }
      if (idx === solutionMoves.length - 1) {
        document.getElementById("sf-bestmove").textContent = `Solution : ${playedSans.join(" ")}`;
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
      <strong>Palier ${selectedLevel} • Elo ${currentTacticalElo} • Moyenne ${recapNote}/20 :</strong> ${activeStats.exosSolved}/${activeStats.exosDone} réussis (${activeStats.exosSansErreur} sans faute) •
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
        updateEloUI();
        populateThemesForLevel(selectedLevel);
        recomputeUnlockedLevels(false);
        renderLevelPanel();
      }
      cachedSessions = data.sessions || [];
      renderStats(cachedSessions);
      renderLevelBreakdown();
      renderThemeBreakdown(exoHistory);
      renderBilans(data.bilans || []);
    }
  } catch {
    pill.textContent = "Erreur connexion";
    pill.className = "status-pill err";
    updateEloUI();
    renderChart();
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
  box.innerHTML = "⏳ Gemini analyse ta séance (palier, Elo, notes, échecs, indices, temps)...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "analyze_gemini",
        stats: {
          niveau: selectedLevel,
          elo_estime: currentTacticalElo,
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
  } else {
    const avgPrec = Math.round(sessions.reduce((s, r) => s + Number(r.Precision_Pct || 0), 0) / sessions.length);
    const avgNote = (sessions.reduce((s, r) => s + Number(r.Note_20 || 0), 0) / sessions.length).toFixed(1);
    document.getElementById("stat-precision").textContent = avgPrec + " %";
    document.getElementById("stat-note").textContent = avgNote + " / 20";
  }
  renderChart();
}

function renderChart() {
  const ctx = document.getElementById("progressChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();

  if (chartMode === "elo") {
    const { curve } = computeEloProgression(exoHistory);
    const sliced = curve.slice(-60);
    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: sliced.map(p => p.label),
        datasets: [{
          label: "Elo Tactique",
          data: sliced.map(p => p.elo),
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59, 130, 246, 0.14)",
          fill: true,
          tension: 0.25
        }]
      },
      options: {
        scales: { y: { beginAtZero: false } }
      }
    });
  } else {
    const labels = cachedSessions.map((s, i) => `S${i + 1} (N${s.Niveau || 1})`);
    const notesPct = cachedSessions.map(s => Math.round((Number(s.Note_20 || 0) / 20) * 100));
    const precisions = cachedSessions.map(s => Number(s.Precision_Pct || 0));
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
          <span>${st.uniqueSolved}/${cfg.minExos} (${totalInLvl} dispo) • Moy: ${st.last20Count ? st.avgNote + "/20" : "-"} • Sans faute: ${st.last20Count ? st.perfectPct + "%" : "-"}</span>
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
      <strong>Palier ${b.Niveau || 1} — Elo ${b.Elo_Estime || 600} — Note : ${b.Note_20}/20</strong> — ${b.Defaut_Principal}<br>
      <span style="color:#94a3b8">${b.Plan_Action}</span>
    </div>
  `).join("");
}
