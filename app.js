const API_URL = "https://script.google.com/macros/s/AKfycbxaWQAbh3UP-46CUjFeqa-9LkwShBx40kVvR7WL_S3Wt6ab62PSkB32ZBs_8rtLCOmG/exec";

const PIECE_GLYPHS = { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" };

const PUZZLES = [
  {
    id: "OUV-1", theme: "Ouvertures", elo: 500, title: "Prends le centre dès le 1er coup",
    desc: "Ouvre le jeu en contrôlant le centre et en libérant ton Fou et ta Dame.",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    from: "e2", to: "e4", hint: "Avance le pion devant ton Roi de deux cases.",
    explanation: "e4 contrôle d5 et f5 et libère immédiatement le Fou f1 et la Dame."
  },
  {
    id: "OUV-2", theme: "Ouvertures", elo: 550, title: "Développe une pièce légère",
    desc: "Sors ton Cavalier vers le centre en attaquant le pion adverse e5.",
    fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
    from: "g1", to: "f3", hint: "Utilise le Cavalier côté Roi.",
    explanation: "Cf3 développe une pièce et attaque le pion e5 en gagnant un temps."
  },
  {
    id: "OUV-3", theme: "Ouvertures", elo: 600, title: "Mets ton Roi à l'abri",
    desc: "Tes pièces légères sont sorties. Effectue le petit roque.",
    fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    from: "e1", to: "g1", hint: "Déplace le Roi de deux cases vers la droite.",
    explanation: "Le petit roque sécurise le Roi et active la Tour h1."
  },
  {
    id: "FREE-1", theme: "Pièces gratuites", elo: 550, title: "Punir une Dame sortie trop tôt",
    desc: "Les Noirs ont laissé leur Dame sans protection au centre. Capture-la !",
    fen: "rnb1kbnr/pppp1ppp/8/4q3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
    from: "f3", to: "e5", hint: "Regarde ce que ton Cavalier f3 peut manger.",
    explanation: "La Dame en e5 n'était pas défendue : tu gagnes la Dame gratuitement."
  },
  {
    id: "FREE-2", theme: "Pièces gratuites", elo: 600, title: "Tour offerte en diagonale",
    desc: "Une pièce noire au coin de l'échiquier n'est plus protégée.",
    fen: "rnbqkbnr/pppppp1p/8/8/8/1P6/PBP1PPPP/RN1QKBNR w KQkq - 0 3",
    from: "b2", to: "h8", hint: "Suis la grande diagonale de ton Fou b2.",
    explanation: "Sans le pion g7, le Fou b2 traverse tout l'échiquier et prend la Tour h8."
  },
  {
    id: "FREE-3", theme: "Pièces gratuites", elo: 600, title: "Fou non défendu au centre",
    desc: "Repère la pièce noire posée gratuitement sur une case centrale.",
    fen: "rnbqk1nr/pppp1ppp/8/4p3/4b3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 4",
    from: "c3", to: "e4", hint: "Ton Cavalier c3 contrôle la case e4.",
    explanation: "Toujours vérifier ce que l'adversaire laisse en prise après son coup."
  },
  {
    id: "MAT-1", theme: "Mat en 1", elo: 600, title: "Le Mat du Couloir",
    desc: "Le Roi noir est coincé derrière ses propres pions. Termine la partie !",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    from: "d1", to: "d8", hint: "Monte ta Tour tout en haut de la colonne d.",
    explanation: "Td8# est échec et mat : le Roi ne peut pas s'échapper à cause de ses pions."
  },
  {
    id: "MAT-2", theme: "Mat en 1", elo: 650, title: "Le Baiser de la Mort",
    desc: "Ta Dame et ton Fou visent la case faible f7. Finis la partie en 1 coup.",
    fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    from: "h5", to: "f7", hint: "La Dame capture le pion f7, protégée par le Fou c4.",
    explanation: "Dxf7# : le Roi noir ne peut ni prendre la Dame ni fuir."
  },
  {
    id: "MAT-3", theme: "Mat en 1", elo: 650, title: "Mat avec Dame et Roi",
    desc: "Ton Roi coupe les cases de fuite. Donne le mat avec ta Dame.",
    fen: "6k1/8/6K1/8/8/8/8/4Q3 w - - 0 1",
    from: "e1", to: "e8", hint: "Amène la Dame sur la 8e rangée.",
    explanation: "De8# coupe toute la 8e rangée pendant que ton Roi contrôle g7 et h7."
  },
  {
    id: "FORK-1", theme: "Fourchettes", elo: 700, title: "Fourchette de Cavalier",
    desc: "Attaque en même temps le Roi et la Tour adverse avec un seul coup.",
    fen: "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1",
    from: "b5", to: "c7", hint: "Cherche la case où le Cavalier attaque e8 et a8.",
    explanation: "Cc7+ fait échec au Roi et gagne la Tour a8 au coup suivant."
  },
  {
    id: "FORK-2", theme: "Fourchettes", elo: 650, title: "Fourchette de Pion",
    desc: "Un simple pion peut attaquer deux pièces mineures en même temps.",
    fen: "4k3/8/8/2n1b3/8/3P4/8/4K3 w - - 0 1",
    from: "d3", to: "d4", hint: "Avance le pion d3 d'une case.",
    explanation: "d4 attaque simultanément le Cavalier c5 et le Fou e5."
  },
  {
    id: "FORK-3", theme: "Fourchettes", elo: 750, title: "Double attaque de Dame",
    desc: "Fais échec au Roi tout en attaquant la Tour h8 non protégée.",
    fen: "4k2r/8/8/8/8/8/4Q3/4K3 w - - 0 1",
    from: "e2", to: "e5", hint: "Monte ta Dame sur la colonne e pour aligner h8 en diagonale.",
    explanation: "De5+ fait échec sur la colonne e et menace la Tour h8 en diagonale."
  }
];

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

// --- ÉTAT DE LA SESSION & CHRONO ---
let game = null;
let currentPuzzle = null;
let selectedSq = null;
let legalMovesForSelected = [];
let lastMove = null;
let solvedCurrent = false;
let isAnimatingUndo = false;
let currentFails = 0;
let currentHintUsed = false;
let chartInstance = null;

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
    totalFailsBeforeSuccess: 0,
    totalFailsAll: 0,
    hintsUsed: 0,
    streak: 0,
    times: [],
    elos: [],
    erreurs: [],
    history: []
  };
}

let sessionStats = createEmptySessionStats();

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
  if (solvedCurrent) {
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
  if (!hasStartedSession) {
    startTimer();
  } else if (timerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function resetTimerForNewPuzzle() {
  clearInterval(timerInterval);
  puzzleElapsedMs = 0;
  timerLastTick = null;
  timerRunning = false;

  if (hasStartedSession) {
    startTimer();
  } else {
    renderTimerDisplay();
    updateTimerButton();
  }
}

// Auto-pause si l'utilisateur change d'onglet (évite les temps AFK à 198s)
document.addEventListener("visibilitychange", () => {
  if (document.hidden && timerRunning) {
    pauseTimer();
  }
});

// --- STOCKFISH ENGINE ---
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
  } catch (err) {
    sfPill.textContent = "Stockfish indispo";
    sfPill.className = "status-pill err";
  }
}

function handleStockfishMessage(line) {
  const sfPill = document.getElementById("sf-status");
  if (line === "uciok") {
    sfReady = true;
    sfPill.textContent = "Stockfish prêt ✓";
    sfPill.className = "status-pill ok";
    if (game) analyzePosition(game.fen());
  }

  if (line.startsWith("info") && line.includes("score")) {
    const mateMatch = line.match(/score mate (-?\d+)/);
    const cpMatch = line.match(/score cp (-?\d+)/);
    const turnMultiplier = game && game.turn() === "b" ? -1 : 1;

    if (mateMatch) {
      const m = parseInt(mateMatch[1], 10) * turnMultiplier;
      updateEvalBar(m > 0 ? 96 : 4, m > 0 ? `M${Math.abs(m)}` : `-M${Math.abs(m)}`);
    } else if (cpMatch) {
      const cp = (parseInt(cpMatch[1], 10) / 100) * turnMultiplier;
      const pct = Math.max(5, Math.min(95, 50 + cp * 6));
      const label = Math.abs(cp) >= 10 ? (cp > 0 ? "+" : "") + Math.round(cp) : (cp > 0 ? "+" : "") + cp.toFixed(1);
      updateEvalBar(pct, label);
    }
  }

  if (line.startsWith("bestmove")) {
    const readout = document.getElementById("sf-bestmove");
    if (!solvedCurrent) readout.textContent = "Stockfish actif (évaluation en direct)";
  }
}

function analyzePosition(fen) {
  if (!sfReady || !stockfish) return;
  stockfish.postMessage("stop");
  stockfish.postMessage(`position fen ${fen}`);
  stockfish.postMessage("go depth 12");
}

function updateEvalBar(whitePercent, label) {
  document.getElementById("eval-fill").style.height = `${whitePercent}%`;
  document.getElementById("eval-text").textContent = label;
}

// --- INITIALISATION ---
document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  initStockfish();

  document.getElementById("btn-sound").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById("btn-sound");
    btn.textContent = soundEnabled ? "🔊 Son" : "🔇 Muet";
    btn.classList.toggle("muted", !soundEnabled);
    if (soundEnabled) playSound("move");
  });

  document.getElementById("theme-select").addEventListener("change", () => loadRandomPuzzle(false));
  document.getElementById("btn-timer-toggle").addEventListener("click", toggleTimer);
  document.getElementById("btn-next").addEventListener("click", () => loadRandomPuzzle(true));
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-save-session").addEventListener("click", saveSessionToSheet);
  document.getElementById("btn-refresh-stats").addEventListener("click", fetchSheetData);
  document.getElementById("btn-ask-gemini").addEventListener("click", askGeminiCoach);

  loadRandomPuzzle(false);
  fetchSheetData();
});

function setupTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn, .tab-panel").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });
}

// --- GESTION DE L'ABANDON TOTAL ---
function recordAbandon() {
  const elapsed = getElapsedSec();
  pauseTimer();
  sessionStats.exosDone++;
  sessionStats.abandons++;
  sessionStats.streak = 0;
  sessionStats.times.push(elapsed);
  sessionStats.elos.push(currentPuzzle.elo || 600);

  sessionStats.history.push({
    id: currentPuzzle.id,
    theme: currentPuzzle.theme,
    elo: currentPuzzle.elo || 600,
    statut: "ABANDON_TOTAL",
    echecs_avant_abandon: currentFails,
    indice_utilise: currentHintUsed,
    temps_sec: elapsed
  });

  sessionStats.erreurs.push({
    id_exo: currentPuzzle.id,
    theme: currentPuzzle.theme,
    elo_exo: currentPuzzle.elo || 600,
    titre: currentPuzzle.title,
    type: "ABANDON_TOTAL",
    nb_echecs: currentFails,
    indice_utilise: currentHintUsed,
    temps_sec: elapsed,
    meilleur_coup: `${currentPuzzle.from}-${currentPuzzle.to}`
  });

  playSound("abandon");
  logExoToSheet(false, elapsed, "ABANDON");
  updateScoreUI();
}

// --- LOGIQUE ÉCHIQUIER + RÈGLES CHESS.JS ---
function loadRandomPuzzle(fromNextButton = false) {
  if (fromNextButton && currentPuzzle && !solvedCurrent) {
    recordAbandon();
  }

  const theme = document.getElementById("theme-select").value;
  const pool = theme === "Mixte" ? PUZZLES : PUZZLES.filter(p => p.theme === theme);
  let nextPuzzle = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && currentPuzzle && nextPuzzle.id === currentPuzzle.id) {
    nextPuzzle = pool[(pool.indexOf(nextPuzzle) + 1) % pool.length];
  }
  currentPuzzle = nextPuzzle;

  game = new Chess(currentPuzzle.fen);
  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = null;
  solvedCurrent = false;
  isAnimatingUndo = false;
  currentFails = 0;
  currentHintUsed = false;

  document.getElementById("exo-tag").textContent = currentPuzzle.theme;
  document.getElementById("exo-title").textContent = currentPuzzle.title;
  document.getElementById("exo-desc").textContent = currentPuzzle.desc;
  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("sf-bestmove").textContent = "Analyse Stockfish...";

  const nextBtn = document.getElementById("btn-next");
  nextBtn.textContent = "⏭️ Abandon";
  nextBtn.className = "btn warn";

  updateCurrentAttemptsBadge();
  renderBoard();
  analyzePosition(game.fen());
  resetTimerForNewPuzzle();
}

function updateCurrentAttemptsBadge() {
  const badge = document.getElementById("exo-attempts-badge");
  const parts = [`${currentFails} échec${currentFails > 1 ? "s" : ""}`];
  if (currentHintUsed) parts.push("💡 Indice");
  badge.textContent = parts.join(" • ");
  badge.classList.toggle("has-fails", currentFails > 0);
}

function renderBoard(animateFrom = null, animateTo = null) {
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

  for (let r = 8; r >= 1; r--) {
    for (let f = 0; f < 8; f++) {
      const sqName = files[f] + r;
      const sq = document.createElement("div");
      sq.className = "square " + ((r + f) % 2 === 0 ? "dark" : "light");
      sq.dataset.sq = sqName;

      if (lastMove && (sqName === lastMove.from || sqName === lastMove.to)) {
        sq.classList.add("last-move");
      }
      if (selectedSq === sqName) {
        sq.classList.add("selected");
      }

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

      if (r === 1) {
        const cf = document.createElement("span");
        cf.className = "coord-file";
        cf.textContent = files[f];
        sq.appendChild(cf);
      }
      if (f === 0) {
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
  if (solvedCurrent || isAnimatingUndo) return;

  // Démarre/reprend le chrono automatiquement dès qu'on touche l'échiquier (fini les 0 sec !)
  if (!timerRunning) {
    startTimer();
  }

  const clickedPiece = game.get(sqName);
  const turn = game.turn();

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

  if (clickedPiece && clickedPiece.color === turn) {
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
  const move = game.move({ from: fromSq, to: toSq, promotion: "q" });
  if (!move) return;

  playSound(move.captured ? "capture" : "move");

  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = { from: fromSq, to: toSq };

  const elapsed = getElapsedSec();
  const isCorrect = (fromSq === currentPuzzle.from && toSq === currentPuzzle.to);
  const fb = document.getElementById("feedback");

  renderBoard(fromSq, toSq);
  analyzePosition(game.fen());

  if (isCorrect) {
    solvedCurrent = true;
    pauseTimer();
    sessionStats.exosDone++;
    sessionStats.exosSolved++;
    sessionStats.totalFailsBeforeSuccess += currentFails;
    sessionStats.times.push(elapsed);
    sessionStats.elos.push(currentPuzzle.elo || 600);

    if (currentFails === 0 && !currentHintUsed) {
      sessionStats.exosSansErreur++;
      sessionStats.streak++;
    } else {
      sessionStats.streak = 0;
    }

    sessionStats.history.push({
      id: currentPuzzle.id,
      theme: currentPuzzle.theme,
      elo: currentPuzzle.elo || 600,
      statut: "REUSSI",
      echecs_avant_reussite: currentFails,
      indice_utilise: currentHintUsed,
      temps_sec: elapsed
    });

    setTimeout(() => playSound("success"), 110);

    const targetEl = document.querySelector(`[data-sq="${toSq}"]`);
    if (targetEl) targetEl.classList.add("correct");

    const meta = [];
    if (currentFails > 0) meta.push(`${currentFails} échec${currentFails > 1 ? "s" : ""} avant réussite`);
    if (currentHintUsed) meta.push("indice utilisé");
    const metaTxt = meta.length ? ` <em>(${meta.join(", ")})</em>` : " <em>(sans faute !)</em>";

    fb.className = "feedback ok";
    fb.innerHTML = `<strong>✅ Bien joué (${move.san}) !</strong>${metaTxt}<br>${currentPuzzle.explanation}`;
    document.getElementById("sf-bestmove").textContent = `Stockfish valide : ${move.san}`;

    const nextBtn = document.getElementById("btn-next");
    nextBtn.textContent = "Suivant ➔";
    nextBtn.className = "btn primary";

    // Envoi PROPRE vers Google Sheets (Nb_Echecs et Nb_Indices séparés)
    logExoToSheet(true, elapsed, `${fromSq}-${toSq}`);
  } else {
    currentFails++;
    sessionStats.totalFailsAll++;
    sessionStats.streak = 0;
    sessionStats.erreurs.push({
      id_exo: currentPuzzle.id,
      theme: currentPuzzle.theme,
      elo_exo: currentPuzzle.elo || 600,
      titre: currentPuzzle.title,
      type: "ECHEC_TENTATIVE",
      temps_sec: elapsed,
      coup_joue: `${fromSq}-${toSq}`,
      meilleur_coup: `${currentPuzzle.from}-${currentPuzzle.to}`,
      indice_utilise: currentHintUsed
    });

    setTimeout(() => playSound("error"), 120);
    const targetEl = document.querySelector(`[data-sq="${toSq}"]`);
    if (targetEl) targetEl.classList.add("wrong");
    fb.className = "feedback err";
    fb.innerHTML = `<strong>❌ Coup imprécis (${move.san}).</strong> Échec n°${currentFails} sur cet exercice — réessaie !`;

    updateCurrentAttemptsBadge();

    isAnimatingUndo = true;
    setTimeout(() => {
      game.undo();
      lastMove = null;
      isAnimatingUndo = false;
      renderBoard(toSq, fromSq);
      analyzePosition(game.fen());
    }, 750);
  }

  updateScoreUI();
}

function showHint() {
  if (!currentPuzzle || solvedCurrent) return;
  if (!timerRunning) startTimer();

  if (!currentHintUsed) {
    currentHintUsed = true;
    sessionStats.hintsUsed++;
    updateCurrentAttemptsBadge();
    updateScoreUI();
  }
  selectedSq = currentPuzzle.from;
  legalMovesForSelected = game.moves({ square: currentPuzzle.from, verbose: true });
  renderBoard();
  const fromEl = document.querySelector(`[data-sq="${currentPuzzle.from}"]`);
  if (fromEl) fromEl.classList.add("hint");
  const fb = document.getElementById("feedback");
  fb.className = "feedback ok";
  fb.textContent = "💡 Indice (compté dans le résumé) : " + currentPuzzle.hint;
}

function updateScoreUI() {
  document.getElementById("score-val").textContent = `${sessionStats.exosSolved} / ${sessionStats.exosDone}`;
  document.getElementById("streak-val").textContent = `${sessionStats.streak} 🔥`;
  document.getElementById("sum-fails").textContent = sessionStats.totalFailsAll;
  document.getElementById("sum-abandons").textContent = sessionStats.abandons;
  document.getElementById("sum-hints").textContent = sessionStats.hintsUsed;

  const recap = document.getElementById("coach-session-recap");
  const activeStats = sessionStats.exosDone > 0 ? sessionStats : (lastSavedSessionForCoach || sessionStats);
  if (activeStats.exosDone === 0 && activeStats.totalFailsAll === 0) {
    recap.textContent = "Aucun exercice terminé pour le moment.";
  } else {
    recap.innerHTML = `
      <strong>Bilan prêt pour analyse :</strong> ${activeStats.exosSolved}/${activeStats.exosDone} réussis (${activeStats.exosSansErreur} sans faute) •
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
      renderStats(data.sessions || []);
      renderThemeBreakdown(data.derniers_exos || []);
      renderBilans(data.bilans || []);
    }
  } catch (err) {
    pill.textContent = "Erreur connexion";
    pill.className = "status-pill err";
  }
}

function logExoToSheet(reussi, tempsSec, coupJoue) {
  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "log_exo",
      session_id: currentSessionId,
      theme: currentPuzzle.theme,
      id_exo: currentPuzzle.id,
      elo_exo: currentPuzzle.elo || 600,
      reussi: reussi,
      nb_echecs: currentFails,
      nb_indices: currentHintUsed ? 1 : 0,
      temps_sec: tempsSec,
      coup_joue: coupJoue,
      meilleur_coup: `${currentPuzzle.from}-${currentPuzzle.to}`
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

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "log_session",
        session_id: currentSessionId,
        theme: document.getElementById("theme-select").value,
        nb_exos: sessionStats.exosDone,
        reussis: sessionStats.exosSolved,
        sans_erreur: sessionStats.exosSansErreur,
        nb_echecs: sessionStats.totalFailsAll,
        abandons: sessionStats.abandons,
        nb_indices: sessionStats.hintsUsed,
        temps_moyen_sec: avgTime
      })
    });
    const data = await res.json();
    if (data.status === "ok") {
      msg.textContent = `✅ Session enregistrée ! Précision : ${data.precision_pct}% | Note : ${data.note_20}/20`;
      // Sauvegarde pour le Coach Gemini même après réinitialisation de la session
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
  box.innerHTML = "⏳ Gemini analyse ta séance (échecs, abandons, indices, temps)...";

  const avgElo = activeStats.elos.length
    ? Math.round(activeStats.elos.reduce((a, b) => a + b, 0) / activeStats.elos.length)
    : 600;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "analyze_gemini",
        stats: {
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

  const labels = sessions.map((s, i) => `S${i + 1}`);
  const values = sessions.map(s => Number(s.Precision_Pct || 0));

  const ctx = document.getElementById("progressChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Précision sans faute (%)",
        data: values,
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.15)",
        fill: true,
        tension: 0.3
      }]
    },
    options: { scales: { y: { min: 0, max: 100 } } }
  });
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
      <strong>Note : ${b.Note_20}/20</strong> — ${b.Defaut_Principal}<br>
      <span style="color:#94a3b8">${b.Plan_Action}</span>
    </div>
  `).join("");
}
