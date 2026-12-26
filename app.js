const API_URL = "https://script.google.com/macros/s/AKfycbxaWQAbh3UP-46CUjFeqa-9LkwShBx40kVvR7WL_S3Wt6ab62PSkB32ZBs_8rtLCOmG/exec";

function buildPieceDataUri(type, color) {
  const isWhite = color === "w";
  const fill = isWhite ? "#ffffff" : "#1f2937";
  const stroke = isWhite ? "#111827" : "#0f172a";
  const inner = isWhite ? "#111827" : "#e2e8f0";
  let shapes = "";
  if (type === "p") {
    shapes = `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (type === "r") {
    shapes = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23"/></g>${!isWhite ? `<path d="M14 17h17M14 29.5h17M12 32h21" stroke="${inner}" stroke-width="1.1" fill="none"/>` : ""}`;
  } else if (type === "n") {
    shapes = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" fill="${inner}" stroke="none"/><path d="M9.5 25.5l.6.8" stroke="${inner}" stroke-width="1.4"/></g>`;
  } else if (type === "b") {
    shapes = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" stroke="${inner}" fill="none"/></g>`;
  } else if (type === "q") {
    shapes = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.6"/><circle cx="14" cy="9" r="2.6"/><circle cx="22.5" cy="8" r="2.6"/><circle cx="31" cy="9" r="2.6"/><circle cx="39" cy="12" r="2.6"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" stroke="${inner}" fill="none"/></g>`;
  } else if (type === "k") {
    shapes = `<g fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="${inner}" fill="none"/></g>`;
  }
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">${shapes}</svg>`);
}

const PIECE_DATA_URIS = {};
["w", "b"].forEach(c => ["p", "r", "n", "b", "q", "k"].forEach(t => { PIECE_DATA_URIS[c + t] = buildPieceDataUri(t, c); }));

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

const OPENING_LINES = [
  { id: "OUV-W1", name: "Partie Italienne", color: "w", desc: "Contrôle le centre, développe vite et vise la case faible f7.", moves: ["e2e4","e7e5","g1f3","b8c6","f1c4","f8c5","c2c3","g8f6","d2d3","d7d6","e1g1"] },
  { id: "OUV-W2", name: "Système de Londres", color: "w", desc: "Pyramide ultra solide utilisable contre presque tout.", moves: ["d2d4","d7d5","c1f4","g8f6","e2e3","e7e6","g1f3","c7c5","c2c3","b8c6","f1d3"] },
  { id: "OUV-W3", name: "Partie Espagnole", color: "w", desc: "Pression durable sur le Cavalier c6 et roque rapide.", moves: ["e2e4","e7e5","g1f3","b8c6","f1b5","a7a6","b5a4","g8f6","e1g1","f8e7","f1e1"] },
  { id: "OUV-W4", name: "Gambit Dame", color: "w", desc: "Attaque le centre noir d5 avec c4 pour gagner de l'espace.", moves: ["d2d4","d7d5","c2c4","e7e6","b1c3","g8f6","c1g5","f8e7","e2e3","e8g8","g1f3"] },
  { id: "OUV-B1", name: "Classique (vs 1.e4)", color: "b", desc: "Réponse saine au centre, développement naturel et roque rapide.", moves: ["e2e4","e7e5","g1f3","b8c6","f1c4","f8c5","b1c3","g8f6","d2d3","d7d6","e1g1","e8g8"] },
  { id: "OUV-B2", name: "Contrer Mat du Berger", color: "b", desc: "Protège e5 d'abord avec Cc6, puis chasse la Dame avec g6 !", moves: ["e2e4","e7e5","d1h5","b8c6","f1c4","g7g6","h5f3","g8f6","d2d3","c6d4"] },
  { id: "OUV-B3", name: "Défense Sicilienne", color: "b", desc: "Combat asymétrique pour d4 et contre-jeu à l'aile Dame.", moves: ["e2e4","c7c5","g1f3","d7d6","d2d4","c5d4","f3d4","g8f6","b1c3","a7a6"] },
  { id: "OUV-B4", name: "Gambit Dame Refusé", color: "b", desc: "Tiens solidement d5 avec e6, développe et mets ton Roi à l'abri.", moves: ["d2d4","d7d5","c2c4","e7e6","b1c3","g8f6","c1f4","f8e7","e2e3","e8g8"] }
];

const MATCH_STARTS = {
  standard: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  endgame_kp: "8/5ppp/4k3/8/8/4K3/5PPP/8 w - - 0 1",
  endgame_rp: "3r4/5ppp/4k3/8/8/4K3/5PPP/3R4 w - - 0 1",
  tactical_mid: "r1bq1rk1/pp2bppp/2n1pn2/2pp4/2PP4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 8"
};

const MATCH_AI_CONFIG = {
  1: { label: "Niv.1 (~600 Elo)",      skill: 0,  depth: 2,    blunderRate: 0.35 },
  2: { label: "Niv.2 (~900 Elo)",      skill: 2,  depth: 3,    blunderRate: 0.15 },
  3: { label: "Niv.3 (~1150 Elo)",     skill: 4,  depth: 4,    blunderRate: 0.05 },
  4: { label: "Niv.4 (~1450 Elo)",     skill: 7,  depth: 6,    blunderRate: 0 },
  5: { label: "Niv.5 (~1750 Elo)",     skill: 11, depth: 8,    blunderRate: 0 },
  6: { label: "Niv.6 (~2050 Elo)",     skill: 15, depth: 10,   blunderRate: 0 },
  7: { label: "Niv.7 (Maître 2600+)",  skill: 20, movetime: 1200, blunderRate: 0 }
};

const FALLBACK_PUZZLES = [
  { id: "FALLBACK-1", lvl: 1, elo: 550, theme: "Pièce gratuite", fen: "rnb1kbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 3", moves: ["d8e7", "f3e5"] },
  { id: "FALLBACK-2", lvl: 1, elo: 600, theme: "Mat en 1", fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1", moves: ["a1a1", "d1d8"] }
];

let PUZZLES = [], exoHistory = [], selectedLevel = 1, maxUnlockedLevel = 1, currentTacticalElo = 600, chartMode = "elo", cachedSessions = [];
let trainMode = "classic", survivalLives = 3, survivalScore = 0, survivalBest = 0, survivalUsedIds = new Set();
let examResults = [], examPassedLevels = {}, openingMastery = {}, matchStats = { w: 0, d: 0, l: 0 };
let showTrainLegalMoves = false, hintRevealsMoves = false, showMatchLegalMoves = true;

const sysHealth = { puzzles: "loading", sf: "loading", sheet: "loading", puzzlesCount: 0 };
function updateSysStatusDot() {
  const dot = document.getElementById("sys-status-dot");
  if (!dot) return;
  const hasErr = sysHealth.puzzles === "err" || sysHealth.sf === "err" || sysHealth.sheet === "err";
  const allOk = sysHealth.puzzles === "ok" && sysHealth.sf === "ok" && sysHealth.sheet === "ok";
  dot.className = "sys-dot " + (hasErr ? "err" : (allOk ? "ok" : "loading"));
  dot.title = `${sysHealth.puzzlesCount} puzzles (${sysHealth.puzzles}) • Stockfish (${sysHealth.sf}) • Google Sheet (${sysHealth.sheet})`;
}

function computeEloProgression(historyRows) {
  let elo = 600;
  const curve = [{ label: "Départ", elo: 600 }];
  historyRows.forEach((row, idx) => {
    const puzzleElo = Number(row.Elo_Exo) || 600, note = Number(row.Note_Exo) || 0;
    const score = row.Reussi === "OUI" ? (note >= 18 ? 1.0 : note >= 14 ? 0.7 : 0.35) : 0;
    const expected = 1 / (1 + Math.pow(10, (puzzleElo - elo) / 400));
    elo = Math.max(300, Math.min(2800, Math.round(elo + 36 * (score - expected))));
    curve.push({ label: `#${idx + 1}`, elo });
  });
  return { currentElo: elo, curve };
}

function updateEloUI() {
  currentTacticalElo = computeEloProgression(exoHistory).currentElo;
  document.getElementById("elo-pill-header").textContent = `🏆 ${currentTacticalElo}`;
  document.getElementById("stat-elo").textContent = currentTacticalElo;
}

let soundEnabled = true, audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) audioCtx = new Ctx(); }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function playSound(type) {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  if (type === "move" || type === "capture") {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type === "capture" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(type === "capture" ? 210 : 155, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + (type === "capture" ? 0.085 : 0.06));
    gain.gain.setValueAtTime(type === "capture" ? 0.38 : 0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (type === "capture" ? 0.09 : 0.065));
    osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + 0.1);
  } else if (type === "success") {
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.18, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.22);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(now + idx * 0.09); osc.stop(now + idx * 0.09 + 0.24);
    });
  } else if (type === "error" || type === "abandon") {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type === "error" ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(type === "error" ? 160 : 260, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.18);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now + 0.22);
  }
}

function getSquareAtPoint(clientX, clientY, boardEl) {
  const els = document.elementsFromPoint(clientX, clientY);
  for (const el of els) {
    if (el.classList && el.classList.contains("square") && el.parentElement === boardEl && el.dataset.sq) return el.dataset.sq;
  }
  return null;
}

function renderArrowsSvg(svgEl, orientation, arrows) {
  if (!svgEl) return;
  const toCenter = (sq) => {
    const f = "abcdefgh".indexOf(sq[0]), r = Number(sq[1]);
    return { x: (orientation === "w" ? f : 7 - f) * 100 + 50, y: (orientation === "w" ? 8 - r : r - 1) * 100 + 50 };
  };
  const defs = `<defs><marker id="ah-g-${svgEl.id}" markerWidth="4" markerHeight="4" refX="2.4" refY="2" orient="auto"><polygon points="0 0, 4 2, 0 4" fill="rgba(16,185,129,0.85)"/></marker><marker id="ah-r-${svgEl.id}" markerWidth="4" markerHeight="4" refX="2.4" refY="2" orient="auto"><polygon points="0 0, 4 2, 0 4" fill="rgba(239,68,68,0.85)"/></marker></defs>`;
  const lines = arrows.map(a => {
    const p1 = toCenter(a.from), p2 = toCenter(a.to);
    const dx = p2.x - p1.x, dy = p2.y - p1.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist;
    const color = a.color === "red" ? "rgba(239,68,68,0.85)" : "rgba(16,185,129,0.85)";
    const mk = a.color === "red" ? `ah-r-${svgEl.id}` : `ah-g-${svgEl.id}`;
    return `<line x1="${p1.x + ux * 16}" y1="${p1.y + uy * 16}" x2="${p2.x - ux * 20}" y2="${p2.y - uy * 20}" stroke="${color}" stroke-width="14" stroke-linecap="round" marker-end="url(#${mk})"/>`;
  }).join("");
  svgEl.innerHTML = defs + lines;
}

function createInteractiveBoard(boardId, arrowId, hooks) {
  const board = document.getElementById(boardId), arrowSvg = document.getElementById(arrowId);
  const state = { selectedSq: null, legalMoves: [], lastMove: null, orientation: "w", highlights: new Map(), arrows: [], drag: null, rightStart: null, rightHover: null, rightColor: "green" };

  function clearRightPreview() {
    board.querySelectorAll("[data-rp]").forEach(el => {
      el.classList.remove(el.dataset.rp);
      delete el.dataset.rp;
    });
  }

  function applyRightPreview(sqName, color) {
    clearRightPreview();
    if (!sqName) return;
    const cls = color === "red" ? "target-sq-red" : "target-sq-green";
    const el = board.querySelector(`[data-sq="${sqName}"]`);
    if (el && !el.classList.contains(cls)) {
      el.classList.add(cls);
      el.dataset.rp = cls;
    }
  }

  function render(animateFrom = null, animateTo = null, highlightStep = false) {
    const chess = hooks.getGame();
    if (!chess) return;
    const showDots = hooks.showLegalMoves ? hooks.showLegalMoves() : true;
    let dx = 0, dy = 0;
    if (animateFrom && animateTo) {
      const fEl = board.querySelector(`[data-sq="${animateFrom}"]`), tEl = board.querySelector(`[data-sq="${animateTo}"]`);
      if (fEl && tEl) { const r1 = fEl.getBoundingClientRect(), r2 = tEl.getBoundingClientRect(); dx = r1.left - r2.left; dy = r1.top - r2.top; }
    }
    board.innerHTML = "";
    const files = "abcdefgh", ranks = state.orientation === "w" ? [8,7,6,5,4,3,2,1] : [1,2,3,4,5,6,7,8], fileCols = state.orientation === "w" ? [0,1,2,3,4,5,6,7] : [7,6,5,4,3,2,1,0];
    const bottomRank = state.orientation === "w" ? 1 : 8, leftFile = state.orientation === "w" ? 0 : 7;

    for (const r of ranks) {
      for (const f of fileCols) {
        const sqName = files[f] + r, sq = document.createElement("div");
        sq.className = "square " + ((r + f) % 2 !== 0 ? "dark" : "light");
        sq.dataset.sq = sqName;
        if (state.lastMove && (sqName === state.lastMove.from || sqName === state.lastMove.to)) sq.classList.add(highlightStep ? "solution-step" : "last-move");
        if (state.highlights.has(sqName)) sq.classList.add(state.highlights.get(sqName) === "red" ? "user-hl-red" : "user-hl-green");
        const arrowTarget = state.arrows.find(a => a.to === sqName);
        if (arrowTarget) sq.classList.add(arrowTarget.color === "red" ? "target-sq-red" : "target-sq-green");
        if (state.selectedSq === sqName) sq.classList.add("selected");
        if (showDots) {
          const legalMatch = state.legalMoves.find(m => m.to === sqName);
          if (legalMatch) sq.classList.add(legalMatch.captured ? "legal-capture" : "legal-move");
        }

        const piece = chess.get(sqName);
        if (piece) {
          const span = document.createElement("span"); span.className = "piece";
          const img = document.createElement("img"); img.className = "piece-img"; img.draggable = false;
          img.src = PIECE_DATA_URIS[piece.color + piece.type];
          span.appendChild(img); sq.appendChild(span);
          if (animateTo === sqName && (dx !== 0 || dy !== 0)) {
            span.style.transition = "none"; span.style.transform = `translate(${dx}px, ${dy}px)`;
            requestAnimationFrame(() => requestAnimationFrame(() => { span.style.transition = "transform 0.22s cubic-bezier(0.2,0.8,0.2,1)"; span.style.transform = "translate(0,0)"; }));
          }
        }
        if (r === bottomRank) { const cf = document.createElement("span"); cf.className = "coord-file"; cf.textContent = files[f]; sq.appendChild(cf); }
        if (f === leftFile) { const cr = document.createElement("span"); cr.className = "coord-rank"; cr.textContent = r; sq.appendChild(cr); }
        board.appendChild(sq);
      }
    }
    renderArrowsSvg(arrowSvg, state.orientation, state.arrows);
  }

  board.addEventListener("contextmenu", e => e.preventDefault());
  board.addEventListener("pointerdown", (e) => {
    const sqName = getSquareAtPoint(e.clientX, e.clientY, board);
    if (!sqName) return;
    if (e.button === 2) {
      state.rightStart = sqName;
      state.rightHover = sqName;
      state.rightColor = e.shiftKey ? "red" : "green";
      applyRightPreview(sqName, state.rightColor);
      return;
    }
    if (e.button !== 0) return;
    if (state.arrows.length || state.highlights.size) { state.arrows = []; state.highlights.clear(); render(); }
    if (!hooks.canInteract()) return;
    if (hooks.onInteractStart) hooks.onInteractStart();
    const chess = hooks.getGame(), playerCol = hooks.getPlayerColor(), piece = chess.get(sqName);
    if (piece && piece.color === playerCol && chess.turn() === playerCol) {
      state.drag = { fromSq: sqName, piece, startX: e.clientX, startY: e.clientY, active: false, ghostEl: null, hoverSq: null };
    } else {
      state.drag = { fromSq: null, targetSq: sqName, startX: e.clientX, startY: e.clientY, active: false, ghostEl: null, hoverSq: null };
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (state.rightStart) {
      const hoverSq = getSquareAtPoint(e.clientX, e.clientY, board);
      if (hoverSq !== state.rightHover) {
        state.rightHover = hoverSq;
        applyRightPreview(hoverSq, state.rightColor);
        const preview = (hoverSq && hoverSq !== state.rightStart)
          ? [...state.arrows, { from: state.rightStart, to: hoverSq, color: state.rightColor }]
          : state.arrows;
        renderArrowsSvg(arrowSvg, state.orientation, preview);
      }
      return;
    }

    if (!state.drag || !state.drag.fromSq) return;
    const ds = state.drag, chess = hooks.getGame();
    if (!ds.active && Math.hypot(e.clientX - ds.startX, e.clientY - ds.startY) > 6) {
      ds.active = true; state.selectedSq = ds.fromSq;
      state.legalMoves = chess.moves({ square: ds.fromSq, verbose: true });
      render();
      const originSqEl = board.querySelector(`[data-sq="${ds.fromSq}"]`);
      const sqRect = originSqEl ? originSqEl.getBoundingClientRect() : { width: 64, height: 64 };
      const originPiece = originSqEl ? originSqEl.querySelector(".piece") : null;
      if (originPiece) originPiece.classList.add("dragging-origin");
      const ghost = document.createElement("div"); ghost.className = "drag-ghost";
      ghost.style.width = `${Math.round(sqRect.width * 0.88)}px`; ghost.style.height = `${Math.round(sqRect.height * 0.88)}px`;
      const gImg = document.createElement("img"); gImg.className = "piece-img"; gImg.draggable = false;
      gImg.src = PIECE_DATA_URIS[ds.piece.color + ds.piece.type];
      ghost.appendChild(gImg); document.body.appendChild(ghost); ds.ghostEl = ghost;
    }
    if (ds.active && ds.ghostEl) {
      ds.ghostEl.style.left = `${e.clientX}px`; ds.ghostEl.style.top = `${e.clientY}px`;
      const hoverSq = getSquareAtPoint(e.clientX, e.clientY, board);
      if (hoverSq !== ds.hoverSq) {
        board.querySelectorAll(".square.drag-over").forEach(el => el.classList.remove("drag-over"));
        if (hoverSq) {
          const hEl = board.querySelector(`[data-sq="${hoverSq}"]`);
          if (hEl) hEl.classList.add("drag-over");
        }
        ds.hoverSq = hoverSq;
      }
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (e.button === 2 && state.rightStart) {
      clearRightPreview();
      const endSq = getSquareAtPoint(e.clientX, e.clientY, board), color = state.rightColor || (e.shiftKey ? "red" : "green");
      if (endSq === state.rightStart) {
        if (state.highlights.get(endSq) === color) state.highlights.delete(endSq);
        else state.highlights.set(endSq, color);
      } else if (endSq) {
        const idx = state.arrows.findIndex(a => a.from === state.rightStart && a.to === endSq);
        if (idx >= 0) state.arrows.splice(idx, 1);
        else state.arrows.push({ from: state.rightStart, to: endSq, color });
      }
      state.rightStart = null; state.rightHover = null; render(); return;
    }
    if (e.button !== 0 || !state.drag) return;
    const ds = state.drag; state.drag = null;
    board.querySelectorAll(".square.drag-over").forEach(el => el.classList.remove("drag-over"));
    if (ds.ghostEl) ds.ghostEl.remove();
    if (ds.active && ds.fromSq) {
      const toSq = getSquareAtPoint(e.clientX, e.clientY, board);
      if (toSq && state.legalMoves.some(m => m.to === toSq)) {
        state.selectedSq = null; state.legalMoves = []; hooks.onMove(ds.fromSq, toSq, true);
      } else {
        if (toSq !== ds.fromSq) { state.selectedSq = null; state.legalMoves = []; }
        render();
      }
      return;
    }
    const sqClicked = ds.fromSq || ds.targetSq;
    if (!sqClicked || !hooks.canInteract()) return;
    const chess = hooks.getGame(), playerCol = hooks.getPlayerColor();
    if (state.selectedSq) {
      const match = state.legalMoves.find(m => m.to === sqClicked);
      if (match) { const f = state.selectedSq; state.selectedSq = null; state.legalMoves = []; hooks.onMove(f, sqClicked, false); return; }
    }
    if (state.selectedSq === sqClicked) { state.selectedSq = null; state.legalMoves = []; render(); return; }
    const piece = chess.get(sqClicked);
    if (piece && piece.color === playerCol && chess.turn() === playerCol) {
      state.selectedSq = sqClicked; state.legalMoves = chess.moves({ square: sqClicked, verbose: true }); render();
    } else if (state.selectedSq) { state.selectedSq = null; state.legalMoves = []; render(); }
  });

  return { state, render, board };
}

// === MODULE 1 : ENTRAÎNEMENT ===
let game = null, currentPuzzle = null, currentMoveIndex = 1, playerColor = "w", opponentLastMove = null;
let solvedCurrent = false, showingSolution = false, solutionAnimTimeouts = [], isAnimatingUndo = false, isOpponentThinking = false;
let currentFails = 0, currentHintUsed = false, chartInstance = null;
let forceShowEval = false, latestEvalPct = 50, latestEvalLabel = "0.0", currentAnalysisFen = "", isRefutationAnalysis = false, refutationScoreLabel = "", pendingRefutation = null;
let currentSessionId = "SES-" + Date.now(), lastSavedSessionForCoach = null;
let hasStartedSession = false, timerRunning = false, puzzleElapsedMs = 0, timerLastTick = null, timerInterval = null, hiddenSince = null;

function createEmptySessionStats() {
  return { exosDone: 0, exosSolved: 0, exosSansErreur: 0, abandons: 0, totalFailsAll: 0, hintsUsed: 0, streak: 0, notes: [], times: [], elos: [], erreurs: [], history: [] };
}
let sessionStats = createEmptySessionStats();

const trainBoardCtrl = createInteractiveBoard("board", "arrow-overlay", {
  getGame: () => game, getPlayerColor: () => playerColor,
  showLegalMoves: () => (trainMode === "classic" && showTrainLegalMoves) || hintRevealsMoves,
  canInteract: () => !solvedCurrent && !showingSolution && !isAnimatingUndo && !isOpponentThinking && !(trainMode === "survival" && survivalLives <= 0),
  onInteractStart: () => { if (!timerRunning) startTimer(); },
  onMove: (f, t, d) => executePlayerMove(f, t, d)
});

function syncMovesToggleUI() {
  const trainBtn = document.getElementById("btn-train-moves-toggle");
  if (trainBtn) {
    if (trainMode !== "classic") {
      trainBtn.disabled = true; trainBtn.textContent = "🔒 Masqués"; trainBtn.classList.remove("active");
    } else {
      trainBtn.disabled = false; trainBtn.textContent = showTrainLegalMoves ? "🎯 Coups" : "🎯 Masqués"; trainBtn.classList.toggle("active", showTrainLegalMoves);
    }
  }
  const matchBtn = document.getElementById("btn-match-moves-toggle");
  if (matchBtn) {
    matchBtn.textContent = showMatchLegalMoves ? "🎯 Coups" : "🎯 Masqués";
    matchBtn.classList.toggle("active", showMatchLegalMoves);
  }
}

function computeExoNote(reussi, fails, hintUsed, elapsedSec, lvl) {
  if (!reussi) return 0;
  const cfg = LEVELS_CONFIG.find(c => c.lvl === lvl) || LEVELS_CONFIG[0];
  let note = 20 - fails * 4 - (hintUsed ? 6 : 0);
  if (elapsedSec > cfg.targetSec * 4) note -= 4;
  else if (elapsedSec > cfg.targetSec * 2) note -= 2;
  else if (elapsedSec <= cfg.targetSec && fails === 0 && !hintUsed) note += 1;
  return Math.max(0, Math.min(20, Math.round(note * 10) / 10));
}

function getElapsedSec() { return Math.floor((puzzleElapsedMs + (timerRunning && timerLastTick ? Date.now() - timerLastTick : 0)) / 1000); }
function renderTimerDisplay() { const sec = getElapsedSec(); document.getElementById("timer").textContent = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; }
function updateTimerButton() {
  const btn = document.getElementById("btn-timer-toggle"); btn.classList.remove("running", "paused");
  if (!hasStartedSession) btn.textContent = "▶️ Commencer";
  else if (timerRunning) { btn.textContent = "⏸️ Pause"; btn.classList.add("running"); }
  else { btn.textContent = "▶️ Continuer"; btn.classList.add("paused"); }
}
function startTimer() {
  if (solvedCurrent || showingSolution) { updateTimerButton(); return; }
  hasStartedSession = true;
  if (!timerRunning) { timerRunning = true; timerLastTick = Date.now(); clearInterval(timerInterval); timerInterval = setInterval(renderTimerDisplay, 250); }
  renderTimerDisplay(); updateTimerButton();
}
function pauseTimer() {
  if (timerRunning && timerLastTick) puzzleElapsedMs += Date.now() - timerLastTick;
  timerRunning = false; timerLastTick = null; clearInterval(timerInterval); renderTimerDisplay(); updateTimerButton();
}
function toggleTimer() { if (!hasStartedSession || !timerRunning) startTimer(); else pauseTimer(); }
function resetTimerForNewPuzzle() {
  clearInterval(timerInterval); puzzleElapsedMs = 0; timerLastTick = null; timerRunning = false;
  if (hasStartedSession) startTimer(); else { renderTimerDisplay(); updateTimerButton(); }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) hiddenSince = Date.now();
  else if (hiddenSince) {
    const awayMs = Date.now() - hiddenSince; hiddenSince = null;
    if (awayMs > 10000 && timerRunning) {
      if (timerLastTick) puzzleElapsedMs += Math.max(0, (Date.now() - awayMs) - timerLastTick);
      timerRunning = false; timerLastTick = null; clearInterval(timerInterval); renderTimerDisplay(); updateTimerButton();
    }
  }
});

let stockfish = null, sfReady = false;
function initStockfish() {
  try {
    const blob = new Blob([`importScripts('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');`], { type: "application/javascript" });
    stockfish = new Worker(URL.createObjectURL(blob));
    stockfish.onmessage = (e) => handleStockfishMessage(e.data);
    stockfish.postMessage("uci");
  } catch { sysHealth.sf = "err"; updateSysStatusDot(); }
}
function isEvalVisibleNow() { return forceShowEval || solvedCurrent || showingSolution; }
function syncEvalBarVisibility() {
  const bar = document.getElementById("eval-bar"), toggleBtn = document.getElementById("btn-eval-toggle"), visible = isEvalVisibleNow();
  bar.classList.toggle("masked", !visible);
  if (visible) { document.getElementById("eval-fill").style.height = `${latestEvalPct}%`; document.getElementById("eval-text").textContent = latestEvalLabel; }
  else document.getElementById("eval-text").textContent = "?";
  toggleBtn.textContent = forceShowEval ? "👁️ Visible" : "👁️ Eval";
  toggleBtn.classList.toggle("active", forceShowEval);
  const readout = document.getElementById("sf-bestmove");
  if (!solvedCurrent && !showingSolution) readout.textContent = visible ? `Stockfish : ${latestEvalLabel}` : "Stockfish prêt";
}
function handleStockfishMessage(line) {
  if (line === "uciok") { sfReady = true; sysHealth.sf = "ok"; updateSysStatusDot(); if (game) analyzePosition(game.fen(), false); return; }
  if (line.startsWith("info") && line.includes("score")) {
    const mateMatch = line.match(/score mate (-?\d+)/), cpMatch = line.match(/score cp (-?\d+)/), fenTurn = currentAnalysisFen.split(" ")[1] === "b" ? -1 : 1;
    let pct = 50, label = "0.0";
    if (mateMatch) { const m = parseInt(mateMatch[1], 10) * fenTurn; pct = m > 0 ? 96 : 4; label = m > 0 ? `M${Math.abs(m)}` : `-M${Math.abs(m)}`; }
    else if (cpMatch) { const cp = (parseInt(cpMatch[1], 10) / 100) * fenTurn; pct = Math.max(5, Math.min(95, 50 + cp * 6)); label = Math.abs(cp) >= 10 ? (cp > 0 ? "+" : "") + Math.round(cp) : (cp > 0 ? "+" : "") + cp.toFixed(1); }
    if (isRefutationAnalysis) refutationScoreLabel = label; else { latestEvalPct = pct; latestEvalLabel = label; syncEvalBarVisibility(); }
  }
  if (line.startsWith("bestmove")) {
    const uci = line.split(" ")[1];
    if (isRefutationAnalysis && pendingRefutation && pendingRefutation.fen === currentAnalysisFen) {
      if (uci && uci !== "(none)" && !solvedCurrent && !showingSolution) {
        try {
          const tmp = new Chess(currentAnalysisFen), rm = tmp.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || "q" });
          if (rm) {
            const fb = document.getElementById("feedback"); fb.className = "feedback err";
            fb.innerHTML = `<strong>❌ Coup imprécis (${toFrenchSan(pendingRefutation.wrongSan)}).</strong> Échec n°${pendingRefutation.failNum} — Réfutation : <strong>${toFrenchSan(rm.san)}</strong> (${refutationScoreLabel || "perdant"})`;
          }
        } catch {}
      }
      pendingRefutation = null; isRefutationAnalysis = false;
    }
  }
}
function analyzePosition(fen, forRefutation = false) {
  if (!sfReady || !stockfish) return;
  currentAnalysisFen = fen; isRefutationAnalysis = forRefutation; if (forRefutation) refutationScoreLabel = "";
  stockfish.postMessage("stop"); stockfish.postMessage(`position fen ${fen}`); stockfish.postMessage(forRefutation ? "go depth 8" : "go depth 12");
}

function setTrainMode(mode) {
  trainMode = mode;
  document.getElementById("mode-classic").classList.toggle("active", mode === "classic");
  document.getElementById("mode-survival").classList.toggle("active", mode === "survival");
  document.getElementById("mode-exam").classList.toggle("active", mode === "exam");
  const themeWrap = document.getElementById("theme-row-wrap"), survBanner = document.getElementById("survival-banner");
  if (mode === "survival") {
    themeWrap.classList.add("hidden"); survBanner.classList.remove("hidden");
    survivalLives = 3; survivalScore = 0; survivalUsedIds.clear(); updateSurvivalBanner();
  } else if (mode === "exam") {
    themeWrap.classList.add("hidden"); survBanner.classList.remove("hidden");
    examResults = []; updateExamBanner();
  } else { themeWrap.classList.remove("hidden"); survBanner.classList.add("hidden"); }
  syncMovesToggleUI(); loadNextPuzzle();
}
function updateSurvivalBanner() {
  document.getElementById("survival-lives").textContent = "❤️".repeat(Math.max(0, survivalLives)) + "🖤".repeat(Math.max(0, 3 - survivalLives));
  document.getElementById("survival-score").textContent = `Score : ${survivalScore}`;
  document.getElementById("survival-best").textContent = `Record : ${survivalBest}`;
}
function updateExamBanner() {
  const avg = examResults.length ? (examResults.reduce((a, b) => a + b, 0) / examResults.length).toFixed(1) : "-";
  document.getElementById("survival-lives").textContent = `🎓 Examen Palier ${selectedLevel}`;
  document.getElementById("survival-score").textContent = `Exo : ${Math.min(10, examResults.length + 1)} / 10`;
  document.getElementById("survival-best").textContent = `Moy : ${avg} / 20`;
}

function loadLocalV4Storage() {
  try {
    const rawH = localStorage.getItem("chess_v3_exo_history"); if (rawH) { const p = JSON.parse(rawH); if (Array.isArray(p)) exoHistory = p; }
    survivalBest = Number(localStorage.getItem("chess_v4_survival_best") || 0);
    examPassedLevels = JSON.parse(localStorage.getItem("chess_v4_exams") || "{}");
    openingMastery = JSON.parse(localStorage.getItem("chess_v4_openings") || "{}");
    matchStats = JSON.parse(localStorage.getItem("chess_v4_match_stats") || '{"w":0,"d":0,"l":0}');
  } catch {}
}
function saveLocalHistoryCache() { try { localStorage.setItem("chess_v3_exo_history", JSON.stringify(exoHistory.slice(-1000))); } catch {} }
function updateV4StatsUI() {
  document.getElementById("stat-survival-best").textContent = survivalBest;
  document.getElementById("stat-match-record").textContent = `${matchStats.w} / ${matchStats.d} / ${matchStats.l}`;
}

function getLevelStats(lvl) {
  const cfg = LEVELS_CONFIG.find(c => c.lvl === lvl) || LEVELS_CONFIG[0];
  const rows = exoHistory.filter(e => Number(e.Niveau || 1) === lvl);
  const uniqueSolved = new Set(rows.filter(e => e.Reussi === "OUI").map(e => e.Id_Exo)).size;
  const last20 = rows.slice(-20);
  const avgNote = last20.length ? Math.round((last20.reduce((s, r) => s + Number(r.Note_Exo || 0), 0) / last20.length) * 10) / 10 : 0;
  const perfectPct = last20.length ? Math.round((last20.filter(r => r.Reussi === "OUI" && Number(r.Nb_Echecs || 0) === 0 && Number(r.Nb_Indices || 0) === 0).length / last20.length) * 100) : 0;
  const completed = uniqueSolved >= cfg.minExos && last20.length >= Math.min(20, cfg.minExos) && avgNote >= cfg.minAvg && perfectPct >= cfg.minPerfectPct;
  return { cfg, totalAttempts: rows.length, uniqueSolved, last20Count: last20.length, avgNote, perfectPct, completed };
}
function recomputeUnlockedLevels(announce = true) {
  const prevMax = maxUnlockedLevel; let unlocked = 1;
  for (let l = 1; l < LEVELS_CONFIG.length; l++) { if (getLevelStats(l).completed) unlocked = l + 1; else break; }
  maxUnlockedLevel = unlocked;
  syncMatchLevelLocking();
  if (announce && maxUnlockedLevel > prevMax) {
    const newCfg = LEVELS_CONFIG.find(c => c.lvl === maxUnlockedLevel), alertBox = document.getElementById("level-unlock-msg");
    alertBox.textContent = `🎉 FÉLICITATIONS ! Palier ${newCfg.lvl} — ${newCfg.name} (${newCfg.eloRange} Elo) débloqué (Match IA Niv.${newCfg.lvl} déverrouillé) !`;
    alertBox.classList.remove("hidden"); playSound("success");
  }
}

function syncMatchLevelLocking() {
  const sel = document.getElementById("match-lvl-select");
  if (!sel) return;
  Array.from(sel.options).forEach(opt => {
    const lvl = Number(opt.value), cfg = MATCH_AI_CONFIG[lvl], baseLabel = cfg ? cfg.label : `Niv.${lvl}`;
    if (lvl > maxUnlockedLevel) { opt.disabled = true; opt.textContent = `🔒 ${baseLabel} (Palier ${lvl} requis)`; }
    else { opt.disabled = false; opt.textContent = baseLabel; }
  });
  if (Number(sel.value) > maxUnlockedLevel) sel.value = String(maxUnlockedLevel);
}

function renderLevelPanel() {
  const st = getLevelStats(selectedLevel), cfg = st.cfg, totalInLvl = PUZZLES.filter(p => p.lvl === cfg.lvl).length;
  document.getElementById("level-badge-title").textContent = `Palier ${cfg.lvl} — ${cfg.name}${examPassedLevels[cfg.lvl] ? " • 🎓" : ""}`;
  document.getElementById("level-elo-range").textContent = `(${cfg.eloRange} Elo)`;
  const moyTxt = st.last20Count ? `${st.avgNote}/20` : `-/20`, perfTxt = st.last20Count ? `${st.perfectPct}%` : `-`;
  document.getElementById("prog-summary-text").textContent =
    `• ${st.uniqueSolved}/${cfg.minExos} exos (${totalInLvl} dispo) • Moy : ${moyTxt} (min ${cfg.minAvg}) • Sans faute : ${perfTxt} (min ${cfg.minPerfectPct}%)`;
  document.getElementById("prog-exos-bar").style.width = `${Math.min(100, Math.round((st.uniqueSolved / cfg.minExos) * 100))}%`;

  const pillsWrap = document.getElementById("level-pills");
  pillsWrap.innerHTML = LEVELS_CONFIG.map(c => {
    const lvlSt = getLevelStats(c.lvl), isLocked = c.lvl > maxUnlockedLevel, isActive = c.lvl === selectedLevel;
    const cls = ["lvl-pill"]; if (isActive) cls.push("active"); if (isLocked) cls.push("locked"); else if (lvlSt.completed) cls.push("completed");
    const icon = isLocked ? "🔒" : (examPassedLevels[c.lvl] ? "🎓" : (lvlSt.completed ? "✓" : ""));
    return `<button class="${cls.join(" ")}" data-lvl="${c.lvl}" ${isLocked ? "disabled" : ""}>${icon} Niv.${c.lvl}</button>`;
  }).join("");
  pillsWrap.querySelectorAll(".lvl-pill:not(.locked)").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetLvl = Number(btn.dataset.lvl);
      if (targetLvl !== selectedLevel) {
        selectedLevel = targetLvl; document.getElementById("level-unlock-msg").classList.add("hidden");
        populateThemesForLevel(selectedLevel); renderLevelPanel();
        if (trainMode === "exam") { examResults = []; updateExamBanner(); }
        loadNextPuzzle();
      }
    });
  });
  document.getElementById("stat-unlocked-lvl").textContent = `Niv. ${maxUnlockedLevel} / 7`;
}

function getMistakePuzzleIdsForLevel(lvl) {
  const lastResultById = {};
  exoHistory.forEach(e => { if (Number(e.Niveau || 1) === lvl) lastResultById[e.Id_Exo] = e; });
  return new Set(Object.values(lastResultById).filter(r => r.Reussi !== "OUI" || Number(r.Note_Exo || 0) < 15).map(r => r.Id_Exo));
}
function populateThemesForLevel(lvl) {
  const select = document.getElementById("theme-select"), currentVal = select.value;
  const themes = [...new Set(PUZZLES.filter(p => p.lvl === lvl).map(p => p.theme))].sort(), mistakeIds = getMistakePuzzleIdsForLevel(lvl);
  select.innerHTML =
    `<option value="Mixte">Thème : Mixte (Tous)</option>` +
    `<option value="__ERRORS__">Thème : 🔁 Erreurs à réviser (${mistakeIds.size})</option>` +
    themes.map(t => `<option value="${t}">Thème : ${t}</option>`).join("");
  select.value = (currentVal === "__ERRORS__" || themes.includes(currentVal)) ? currentVal : "Mixte";
}

function pickSmartPuzzle() {
  if (trainMode === "survival") {
    const targetLvl = Math.min(7, 1 + Math.floor(survivalScore / 3));
    let pool = PUZZLES.filter(p => p.lvl === targetLvl && !survivalUsedIds.has(p.id));
    if (!pool.length) pool = PUZZLES.filter(p => !survivalUsedIds.has(p.id));
    if (!pool.length) { survivalUsedIds.clear(); pool = PUZZLES; }
    const picked = pool[Math.floor(Math.random() * pool.length)]; survivalUsedIds.add(picked.id); return picked;
  }
  if (trainMode === "exam") {
    const levelPool = PUZZLES.filter(p => p.lvl === selectedLevel), cands = levelPool.length > 1 && currentPuzzle ? levelPool.filter(p => p.id !== currentPuzzle.id) : levelPool;
    return cands[Math.floor(Math.random() * cands.length)] || PUZZLES[0];
  }
  const select = document.getElementById("theme-select"), theme = select.value, levelPool = PUZZLES.filter(p => p.lvl === selectedLevel);
  if (theme === "__ERRORS__") {
    const mIds = getMistakePuzzleIdsForLevel(selectedLevel), errPool = levelPool.filter(p => mIds.has(p.id));
    if (errPool.length > 0) { const c = errPool.length > 1 && currentPuzzle ? errPool.filter(p => p.id !== currentPuzzle.id) : errPool; return c[Math.floor(Math.random() * c.length)]; }
    select.value = "Mixte";
  }
  let pool = (theme === "Mixte" || theme === "__ERRORS__") ? levelPool : levelPool.filter(p => p.theme === theme);
  if (!pool.length) pool = levelPool; if (!pool.length) pool = PUZZLES;
  const cands = pool.length > 1 && currentPuzzle ? pool.filter(p => p.id !== currentPuzzle.id) : pool;
  const lastById = {}; exoHistory.forEach(e => { lastById[e.Id_Exo] = e; });
  const weak = cands.filter(p => { const r = lastById[p.id]; return r && (r.Reussi !== "OUI" || Number(r.Note_Exo || 0) < 15); });
  if (weak.length && Math.random() < 0.4) return weak[Math.floor(Math.random() * weak.length)];
  const unseen = cands.filter(p => !lastById[p.id]);
  if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)];
  return cands[Math.floor(Math.random() * cands.length)];
}

function clearSolutionAnimation() { solutionAnimTimeouts.forEach(id => clearTimeout(id)); solutionAnimTimeouts = []; }

function loadNextPuzzle() {
  clearSolutionAnimation(); pendingRefutation = null; hintRevealsMoves = false;
  trainBoardCtrl.state.highlights.clear(); trainBoardCtrl.state.arrows = [];
  trainBoardCtrl.state.selectedSq = null; trainBoardCtrl.state.legalMoves = [];
  if (trainMode === "survival" && survivalLives <= 0) { survivalLives = 3; survivalScore = 0; survivalUsedIds.clear(); updateSurvivalBanner(); }
  if (trainMode === "exam" && examResults.length >= 10) { examResults = []; updateExamBanner(); }

  currentPuzzle = pickSmartPuzzle(); game = new Chess(currentPuzzle.fen);
  opponentLastMove = null; solvedCurrent = false; showingSolution = false; isAnimatingUndo = false; isOpponentThinking = false; currentFails = 0; currentHintUsed = false;

  const setupUci = currentPuzzle.moves[0], setupMove = game.move({ from: setupUci.slice(0, 2), to: setupUci.slice(2, 4), promotion: setupUci[4] || undefined });
  if (setupMove) { trainBoardCtrl.state.lastMove = { from: setupMove.from, to: setupMove.to }; opponentLastMove = { ...trainBoardCtrl.state.lastMove }; }
  else trainBoardCtrl.state.lastMove = null;

  currentMoveIndex = 1; playerColor = game.turn(); trainBoardCtrl.state.orientation = playerColor;
  const totalPlayerMoves = Math.ceil((currentPuzzle.moves.length - 1) / 2), lvlCfg = LEVELS_CONFIG.find(c => c.lvl === selectedLevel) || LEVELS_CONFIG[0], allowHintNow = trainMode === "classic" && lvlCfg.allowHint;
  const turnEl = document.getElementById("turn-indicator");
  turnEl.textContent = playerColor === "w" ? "⚪ Trait aux Blancs" : "⚫ Trait aux Noirs"; turnEl.className = playerColor === "w" ? "turn-white" : "turn-black";
  document.getElementById("exo-tag").textContent = currentPuzzle.theme;
  document.getElementById("exo-elo-badge").textContent = `Elo ${currentPuzzle.elo}`;
  document.getElementById("exo-title").textContent = totalPlayerMoves > 1 ? `Combinaison en ${totalPlayerMoves} coups` : "Trouve le meilleur coup";
  document.getElementById("exo-desc").textContent = playerColor === "w" ? "Blancs à jouer" : "Noirs à jouer (échiquier retourné)";

  const hintBtn = document.getElementById("btn-hint"); hintBtn.disabled = !allowHintNow; hintBtn.textContent = allowHintNow ? "💡 Indice" : "🔒 Sans indice";
  document.getElementById("feedback").className = "feedback hidden";
  const nextBtn = document.getElementById("btn-next"); nextBtn.textContent = "⏭️ Abandon"; nextBtn.className = "btn warn";

  updateCurrentAttemptsBadge(); trainBoardCtrl.render(); syncEvalBarVisibility(); analyzePosition(game.fen(), false); resetTimerForNewPuzzle();
}

function handleNextOrAbandonClick() { if (!currentPuzzle) return; if (solvedCurrent || showingSolution) loadNextPuzzle(); else triggerAbandonWithSolution(); }
function updateCurrentAttemptsBadge() {
  const badge = document.getElementById("exo-attempts-badge"), parts = [`${currentFails} échec${currentFails > 1 ? "s" : ""}`];
  if (currentHintUsed) parts.push("💡 Indice");
  badge.textContent = parts.join(" • "); badge.classList.toggle("has-fails", currentFails > 0);
}

function executePlayerMove(fromSq, toSq, fromDrag = false) {
  const expectedUci = currentPuzzle.moves[currentMoveIndex], expectedPromo = expectedUci && expectedUci.length === 5 ? expectedUci[4] : "q";
  const move = game.move({ from: fromSq, to: toSq, promotion: expectedPromo });
  if (!move) return;
  hintRevealsMoves = false;
  playSound(move.captured ? "capture" : "move");
  trainBoardCtrl.state.lastMove = { from: fromSq, to: toSq };
  const playedUci = fromSq + toSq + (move.promotion || ""), isCheckmate = game.in_checkmate(), isCorrect = isCheckmate || playedUci === expectedUci, fb = document.getElementById("feedback");
  if (fromDrag) trainBoardCtrl.render(); else trainBoardCtrl.render(fromSq, toSq);

  if (isCorrect) {
    pendingRefutation = null; analyzePosition(game.fen(), false); currentMoveIndex++;
    if (isCheckmate || currentMoveIndex >= currentPuzzle.moves.length) finishPuzzleSuccess(move, toSq);
    else {
      fb.className = "feedback ok"; fb.innerHTML = `<strong>👍 Bon coup (${toFrenchSan(move.san)}) !</strong> L'adversaire répond...`;
      isOpponentThinking = true;
      setTimeout(() => {
        const oppUci = currentPuzzle.moves[currentMoveIndex], oppMove = game.move({ from: oppUci.slice(0, 2), to: oppUci.slice(2, 4), promotion: oppUci[4] || undefined });
        currentMoveIndex++;
        if (oppMove) {
          trainBoardCtrl.state.lastMove = { from: oppMove.from, to: oppMove.to }; opponentLastMove = { ...trainBoardCtrl.state.lastMove };
          playSound(oppMove.captured ? "capture" : "move"); trainBoardCtrl.render(oppMove.from, oppMove.to); analyzePosition(game.fen(), false);
        }
        isOpponentThinking = false;
      }, 450);
    }
  } else {
    currentFails++; sessionStats.totalFailsAll++; sessionStats.streak = 0;
    if (trainMode === "survival") {
      game.undo(); trainBoardCtrl.state.lastMove = opponentLastMove ? { ...opponentLastMove } : null; trainBoardCtrl.render();
      handleSurvivalMistake(toFrenchSan(move.san)); return;
    }
    const blunderFen = game.fen(); pendingRefutation = { fen: blunderFen, wrongSan: move.san, failNum: currentFails }; analyzePosition(blunderFen, true);
    sessionStats.erreurs.push({ id_exo: currentPuzzle.id, niveau: currentPuzzle.lvl, theme: currentPuzzle.theme, elo_exo: currentPuzzle.elo, type: "ECHEC_TENTATIVE", temps_sec: getElapsedSec(), coup_joue: `${fromSq}-${toSq}`, meilleur_coup: `${expectedUci.slice(0, 2)}-${expectedUci.slice(2, 4)}`, indice_utilise: currentHintUsed });
    setTimeout(() => playSound("error"), 120);
    const targetEl = trainBoardCtrl.board.querySelector(`[data-sq="${toSq}"]`); if (targetEl) targetEl.classList.add("wrong");
    fb.className = "feedback err"; fb.innerHTML = `<strong>❌ Coup imprécis (${toFrenchSan(move.san)}).</strong> Échec n°${currentFails} — calcul...`;
    updateCurrentAttemptsBadge();
    isAnimatingUndo = true;
    setTimeout(() => { game.undo(); trainBoardCtrl.state.lastMove = opponentLastMove ? { ...opponentLastMove } : null; isAnimatingUndo = false; trainBoardCtrl.render(toSq, fromSq); analyzePosition(game.fen(), false); }, 800);
  }
  updateScoreUI();
}

function handleSurvivalMistake(wrongSan) {
  survivalLives = Math.max(0, survivalLives - 1); updateSurvivalBanner(); showingSolution = true; pauseTimer(); syncEvalBarVisibility(); playSound("error");
  const fb = document.getElementById("feedback");
  if (survivalLives <= 0) {
    fb.className = "feedback err"; fb.innerHTML = `<strong>💀 Fin de Survie (${wrongSan}) !</strong> Score : <strong>${survivalScore}</strong> (Record : ${survivalBest}).`;
    document.getElementById("btn-next").textContent = "🔄 Rejouer Survie";
  } else {
    fb.className = "feedback err"; fb.innerHTML = `<strong>❌ Raté (${wrongSan}) ! -1 ❤️</strong> — Solution : <span id="sol-san-seq">...</span>`;
    document.getElementById("btn-next").textContent = "Suivant ➔";
  }
  document.getElementById("btn-next").className = "btn primary"; animateSolutionRemaining();
}

function finishPuzzleSuccess(lastPlayerMove, toSq) {
  solvedCurrent = true; pauseTimer(); syncEvalBarVisibility();
  const elapsed = getElapsedSec(), noteExo = computeExoNote(true, currentFails, currentHintUsed, elapsed, currentPuzzle.lvl);
  setTimeout(() => playSound("success"), 110);
  const targetEl = trainBoardCtrl.board.querySelector(`[data-sq="${toSq}"]`); if (targetEl) targetEl.classList.add("correct");
  const fb = document.getElementById("feedback"), nextBtn = document.getElementById("btn-next");
  nextBtn.textContent = "Suivant ➔"; nextBtn.className = "btn primary";

  if (trainMode === "survival") {
    survivalScore++; if (survivalScore > survivalBest) { survivalBest = survivalScore; localStorage.setItem("chess_v4_survival_best", String(survivalBest)); updateV4StatsUI(); }
    updateSurvivalBanner(); fb.className = "feedback ok"; fb.innerHTML = `<strong>🔥 Bien joué (${toFrenchSan(lastPlayerMove.san)}) !</strong> Série : <strong>${survivalScore}</strong> (Elo ${currentPuzzle.elo})`;
    document.getElementById("sf-bestmove").textContent = `Eval : ${latestEvalLabel}`; return;
  }

  const eloBefore = currentTacticalElo;
  sessionStats.exosDone++; sessionStats.exosSolved++; sessionStats.notes.push(noteExo); sessionStats.times.push(elapsed); sessionStats.elos.push(currentPuzzle.elo);
  if (currentFails === 0 && !currentHintUsed) { sessionStats.exosSansErreur++; sessionStats.streak++; } else sessionStats.streak = 0;

  const solutionStr = currentPuzzle.moves.slice(1).join(" "), playedStr = `${lastPlayerMove.from}-${lastPlayerMove.to}`;
  exoHistory.push({ Date: new Date().toISOString(), Niveau: currentPuzzle.lvl, Theme: currentPuzzle.theme, Id_Exo: currentPuzzle.id, Elo_Exo: currentPuzzle.elo, Reussi: "OUI", Nb_Echecs: currentFails, Nb_Indices: currentHintUsed ? 1 : 0, Temps_Sec: elapsed, Note_Exo: noteExo, Coup_Joue: playedStr, Meilleur_Coup: solutionStr });
  saveLocalHistoryCache(); updateEloUI();
  const eloDelta = currentTacticalElo - eloBefore, deltaStr = eloDelta >= 0 ? `+${eloDelta} Elo` : `${eloDelta} Elo`;
  sessionStats.history.push({ id: currentPuzzle.id, theme: currentPuzzle.theme, elo: currentPuzzle.elo, note_20: noteExo, echecs: currentFails, indice: currentHintUsed, temps_sec: elapsed });

  if (trainMode === "exam") {
    examResults.push(noteExo); updateExamBanner();
    if (examResults.length >= 10) {
      const finalAvg = Math.round((examResults.reduce((a, b) => a + b, 0) / 10) * 10) / 10, passed = finalAvg >= 16;
      if (passed) { examPassedLevels[selectedLevel] = finalAvg; localStorage.setItem("chess_v4_exams", JSON.stringify(examPassedLevels)); }
      fb.className = `feedback ${passed ? "ok" : "err"}`;
      fb.innerHTML = passed ? `<strong>🎓 EXAMEN RÉUSSI (${finalAvg} / 20) !</strong> Palier ${selectedLevel} validé !` : `<strong>🎓 Examen terminé : ${finalAvg} / 20</strong> (min 16/20 — réessaie !)`;
      nextBtn.textContent = "🔄 Nouvel Examen";
    } else { fb.className = "feedback ok"; fb.innerHTML = `<strong>✅ Examen ${examResults.length}/10 : ${noteExo} / 20 (${deltaStr})</strong>`; }
  } else {
    fb.className = "feedback ok"; fb.innerHTML = `<strong>✅ Bravo (${toFrenchSan(lastPlayerMove.san)}) ! ${noteExo} / 20 (${deltaStr})</strong><br><em>${currentFails} échec • ${elapsed}s • Elo ${currentPuzzle.elo}</em>`;
  }

  document.getElementById("sf-bestmove").textContent = `Eval : ${latestEvalLabel}`;
  logExoToSheet(true, elapsed, playedStr, noteExo, solutionStr);
  populateThemesForLevel(selectedLevel); recomputeUnlockedLevels(true); renderLevelPanel(); updateScoreUI();
}

function animateSolutionRemaining() {
  const solutionMoves = currentPuzzle.moves.slice(currentMoveIndex), playedSans = [];
  solutionMoves.forEach((uci, idx) => {
    const tid = setTimeout(() => {
      if (!showingSolution) return;
      const m = game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || "q" });
      if (m) {
        playedSans.push(toFrenchSan(m.san)); trainBoardCtrl.state.lastMove = { from: m.from, to: m.to };
        playSound(m.captured ? "capture" : "move"); trainBoardCtrl.render(m.from, m.to, true); analyzePosition(game.fen(), false);
        const seqEl = document.getElementById("sol-san-seq"); if (seqEl) seqEl.textContent = playedSans.join(" → ");
      }
      if (idx === solutionMoves.length - 1) document.getElementById("sf-bestmove").textContent = `Solution : ${playedSans.join(" ")}`;
    }, 550 * (idx + 1));
    solutionAnimTimeouts.push(tid);
  });
}

function triggerAbandonWithSolution() {
  if (trainMode === "survival") { handleSurvivalMistake("Abandon"); return; }
  showingSolution = true; pendingRefutation = null; trainBoardCtrl.state.selectedSq = null; trainBoardCtrl.state.legalMoves = [];
  const elapsed = getElapsedSec(); pauseTimer(); syncEvalBarVisibility(); const eloBefore = currentTacticalElo;
  sessionStats.exosDone++; sessionStats.abandons++; sessionStats.streak = 0; sessionStats.notes.push(0); sessionStats.times.push(elapsed); sessionStats.elos.push(currentPuzzle.elo);
  const fullSolutionStr = currentPuzzle.moves.slice(1).join(" ");
  exoHistory.push({ Date: new Date().toISOString(), Niveau: currentPuzzle.lvl, Theme: currentPuzzle.theme, Id_Exo: currentPuzzle.id, Elo_Exo: currentPuzzle.elo, Reussi: "NON", Nb_Echecs: currentFails, Nb_Indices: currentHintUsed ? 1 : 0, Temps_Sec: elapsed, Note_Exo: 0, Coup_Joue: "ABANDON", Meilleur_Coup: fullSolutionStr });
  saveLocalHistoryCache(); updateEloUI();
  if (trainMode === "exam") { examResults.push(0); updateExamBanner(); }
  const eloDelta = currentTacticalElo - eloBefore, deltaStr = eloDelta >= 0 ? `+${eloDelta} Elo` : `${eloDelta} Elo`;
  sessionStats.erreurs.push({ id_exo: currentPuzzle.id, niveau: currentPuzzle.lvl, theme: currentPuzzle.theme, elo_exo: currentPuzzle.elo, type: "ABANDON_TOTAL", nb_echecs: currentFails, indice_utilise: currentHintUsed, temps_sec: elapsed, meilleur_coup: fullSolutionStr });
  playSound("abandon"); logExoToSheet(false, elapsed, "ABANDON", 0, fullSolutionStr); populateThemesForLevel(selectedLevel); renderLevelPanel(); updateScoreUI();
  document.getElementById("btn-hint").disabled = true;
  const nextBtn = document.getElementById("btn-next"); nextBtn.textContent = "Suivant ➔"; nextBtn.className = "btn primary";
  const fb = document.getElementById("feedback"); fb.className = "feedback err"; fb.innerHTML = `<strong>⏭️ Abandon (0 / 20 • ${deltaStr}) — Solution :</strong> <span id="sol-san-seq">...</span>`;
  document.getElementById("sf-bestmove").textContent = "Solution...";
  animateSolutionRemaining();
}

function showHint() {
  const lvlCfg = LEVELS_CONFIG.find(c => c.lvl === selectedLevel) || LEVELS_CONFIG[0];
  if (!currentPuzzle || solvedCurrent || showingSolution || trainMode !== "classic" || !lvlCfg.allowHint) return;
  if (!timerRunning) startTimer();
  if (!currentHintUsed) { currentHintUsed = true; sessionStats.hintsUsed++; updateCurrentAttemptsBadge(); updateScoreUI(); }
  hintRevealsMoves = true;
  const expectedUci = currentPuzzle.moves[currentMoveIndex], fromSq = expectedUci.slice(0, 2);
  trainBoardCtrl.state.selectedSq = fromSq; trainBoardCtrl.state.legalMoves = game.moves({ square: fromSq, verbose: true }); trainBoardCtrl.render();
  const fromEl = trainBoardCtrl.board.querySelector(`[data-sq="${fromSq}"]`); if (fromEl) fromEl.classList.add("hint");
  const fb = document.getElementById("feedback"); fb.className = "feedback ok"; fb.textContent = `💡 Indice (-6 pts) : regarde la pièce en ${fromSq}.`;
}

function updateScoreUI() {
  document.getElementById("score-val").textContent = `${sessionStats.exosSolved} / ${sessionStats.exosDone}`;
  const avgNote = sessionStats.notes.length ? (sessionStats.notes.reduce((a, b) => a + b, 0) / sessionStats.notes.length).toFixed(1) : "-";
  document.getElementById("session-note-val").textContent = `${avgNote} / 20`;
  document.getElementById("streak-val").textContent = `${sessionStats.streak} 🔥`;

  const f = sessionStats.totalFailsAll, a = sessionStats.abandons, h = sessionStats.hintsUsed;
  document.getElementById("session-mini-line").textContent =
    `Session : ${f} échec${f > 1 ? "s" : ""} • ${a} abandon${a > 1 ? "s" : ""} • ${h} indice${h > 1 ? "s" : ""}`;

  const saveBtn = document.getElementById("btn-save-session");
  saveBtn.className = `btn ${sessionStats.exosDone > 0 ? "success" : "save-idle"} full`;

  const recap = document.getElementById("coach-session-recap"), activeStats = sessionStats.exosDone > 0 ? sessionStats : (lastSavedSessionForCoach || sessionStats);
  if (activeStats.exosDone === 0 && activeStats.totalFailsAll === 0) recap.textContent = "Aucun exercice terminé pour le moment.";
  else {
    const rNote = activeStats.notes.length ? (activeStats.notes.reduce((a, b) => a + b, 0) / activeStats.notes.length).toFixed(1) : "-";
    recap.innerHTML = `<strong>Palier ${selectedLevel} • Elo ${currentTacticalElo} • Moyenne ${rNote}/20 :</strong> ${activeStats.exosSolved}/${activeStats.exosDone} réussis (${activeStats.exosSansErreur} sans faute) • <strong>${activeStats.totalFailsAll}</strong> échec(s) • <strong>${activeStats.abandons}</strong> abandon(s) • <strong>${activeStats.hintsUsed}</strong> indice(s).`;
  }
}

// === MODULE 2 : OUVERTURES ===
let opGame = null, currentOpening = OPENING_LINES[0], opStepIdx = 0, opFails = 0, opThinking = false;
const opBoardCtrl = createInteractiveBoard("op-board", "op-arrow-overlay", {
  getGame: () => opGame, getPlayerColor: () => currentOpening.color,
  showLegalMoves: () => true,
  canInteract: () => !opThinking && opStepIdx < currentOpening.moves.length,
  onMove: (f, t, d) => handleOpeningPlayerMove(f, t, d)
});
function renderOpeningsList() {
  const wrap = document.getElementById("openings-list");
  wrap.innerHTML = OPENING_LINES.map(op => {
    const count = Number(openingMastery[op.id] || 0), mastered = count >= 3;
    return `<button class="op-pill ${op.id === currentOpening.id ? "active" : ""} ${mastered ? "mastered" : ""}" data-op="${op.id}"><span>${op.color === "w" ? "⚪" : "⚫"} ${op.name}</span><span>${mastered ? "✅" : `${count}/3`}</span></button>`;
  }).join("");
  wrap.querySelectorAll(".op-pill").forEach(btn => btn.addEventListener("click", () => {
    const found = OPENING_LINES.find(o => o.id === btn.dataset.op); if (found) startOpeningLine(found);
  }));
}
function startOpeningLine(op) {
  currentOpening = op; opGame = new Chess(); opStepIdx = 0; opFails = 0; opThinking = false;
  opBoardCtrl.state.orientation = op.color; opBoardCtrl.state.lastMove = null; opBoardCtrl.state.selectedSq = null; opBoardCtrl.state.legalMoves = [];
  document.getElementById("op-title").textContent = op.name; document.getElementById("op-desc").textContent = op.desc;
  document.getElementById("op-color-badge").textContent = op.color === "w" ? "Avec les Blancs" : "Avec les Noirs";
  document.getElementById("op-mastery-badge").textContent = `${Number(openingMastery[op.id] || 0)} / 3`;
  document.getElementById("op-feedback").className = "feedback hidden";
  renderOpeningsList(); updateOpeningProgressUI(); opBoardCtrl.render();
  if (op.color === "b") { opThinking = true; setTimeout(playOpeningOpponentMove, 350); }
}
function playOpeningOpponentMove() {
  if (opStepIdx >= currentOpening.moves.length) { opThinking = false; return; }
  const uci = currentOpening.moves[opStepIdx], m = opGame.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || "q" });
  opStepIdx++;
  if (m) { opBoardCtrl.state.lastMove = { from: m.from, to: m.to }; playSound(m.captured ? "capture" : "move"); opBoardCtrl.render(m.from, m.to); }
  opThinking = false; updateOpeningProgressUI();
}
function handleOpeningPlayerMove(fromSq, toSq, fromDrag) {
  const expectedUci = currentOpening.moves[opStepIdx], move = opGame.move({ from: fromSq, to: toSq, promotion: "q" });
  if (!move) return;
  playSound(move.captured ? "capture" : "move"); opBoardCtrl.state.lastMove = { from: fromSq, to: toSq };
  if (fromDrag) opBoardCtrl.render(); else opBoardCtrl.render(fromSq, toSq);
  const fb = document.getElementById("op-feedback");
  if (fromSq + toSq === expectedUci.slice(0, 4)) {
    opStepIdx++; updateOpeningProgressUI();
    if (opStepIdx >= currentOpening.moves.length) {
      playSound("success");
      if (opFails === 0) {
        openingMastery[currentOpening.id] = Number(openingMastery[currentOpening.id] || 0) + 1;
        localStorage.setItem("chess_v4_openings", JSON.stringify(openingMastery));
        renderOpeningsList(); document.getElementById("op-mastery-badge").textContent = `${openingMastery[currentOpening.id]} / 3`;
      }
      fb.className = "feedback ok"; fb.innerHTML = opFails === 0 ? "<strong>✅ Ligne maîtrisée sans faute !</strong>" : `<strong>✅ Ligne terminée (${opFails} erreur(s)).</strong> Refais-la sans faute !`;
    } else { fb.className = "feedback ok"; fb.textContent = `👍 Exact (${toFrenchSan(move.san)}) !`; opThinking = true; setTimeout(playOpeningOpponentMove, 380); }
  } else {
    opFails++; setTimeout(() => playSound("error"), 110); fb.className = "feedback err"; fb.textContent = `❌ Pas le coup de la ligne (${toFrenchSan(move.san)}). Réessaie !`;
    opThinking = true; setTimeout(() => { opGame.undo(); opBoardCtrl.state.lastMove = null; opThinking = false; opBoardCtrl.render(toSq, fromSq); }, 650);
  }
}
function updateOpeningProgressUI() {
  const total = currentOpening.moves.length;
  document.getElementById("op-progress-text").textContent = `Coup ${opStepIdx} / ${total}`;
  document.getElementById("op-step-readout").textContent = `Progression : ${opStepIdx} / ${total}`;
  const turn = opGame.turn(), el = document.getElementById("op-turn-indicator");
  el.textContent = turn === "w" ? "⚪ Trait aux Blancs" : "⚫ Trait aux Noirs"; el.className = turn === "w" ? "turn-white" : "turn-black";
}
function showOpeningHint() {
  if (opStepIdx >= currentOpening.moves.length || opThinking) return;
  const uci = currentOpening.moves[opStepIdx], fromSq = uci.slice(0, 2);
  opBoardCtrl.state.selectedSq = fromSq; opBoardCtrl.state.legalMoves = opGame.moves({ square: fromSq, verbose: true }); opBoardCtrl.render();
  const sqEl = opBoardCtrl.board.querySelector(`[data-sq="${fromSq}"]`); if (sqEl) sqEl.classList.add("hint");
  const fb = document.getElementById("op-feedback"); fb.className = "feedback ok"; fb.textContent = `💡 Joue la pièce en ${fromSq} vers ${uci.slice(2, 4)}.`;
}

// === MODULE 3 : MATCH IA ===
let matchGame = null, matchPlayerColor = "w", matchAiLevel = 1, matchAiThinking = false, matchEnded = false, matchSf = null, matchSfReady = false, matchHistorySans = [];
const matchBoardCtrl = createInteractiveBoard("match-board", "match-arrow-overlay", {
  getGame: () => matchGame, getPlayerColor: () => matchPlayerColor,
  showLegalMoves: () => showMatchLegalMoves,
  canInteract: () => !matchEnded && !matchAiThinking && matchGame && matchGame.turn() === matchPlayerColor,
  onMove: (f, t, d) => handleMatchPlayerMove(f, t, d)
});
function initMatchStockfish() {
  if (matchSf) return;
  try {
    const blob = new Blob([`importScripts('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');`], { type: "application/javascript" });
    matchSf = new Worker(URL.createObjectURL(blob));
    matchSf.onmessage = (e) => {
      if (e.data === "uciok") { matchSfReady = true; if (matchGame && !matchEnded && matchGame.turn() !== matchPlayerColor && matchAiThinking) triggerMatchAiSearch(); }
      else if (e.data.startsWith("bestmove") && matchAiThinking && !matchEnded) applyMatchAiMove(e.data.split(" ")[1]);
    };
    matchSf.postMessage("uci");
  } catch { document.getElementById("match-status-readout").textContent = "Stockfish Match indispo"; }
}
function startNewMatch() {
  initMatchStockfish();
  syncMatchLevelLocking();
  const requestedLvl = Number(document.getElementById("match-lvl-select").value) || 1;
  matchAiLevel = Math.min(requestedLvl, maxUnlockedLevel);
  document.getElementById("match-lvl-select").value = String(matchAiLevel);

  const cc = document.getElementById("match-color-select").value;
  matchPlayerColor = cc === "rand" ? (Math.random() < 0.5 ? "w" : "b") : cc;
  const fen = MATCH_STARTS[document.getElementById("match-start-select").value] || MATCH_STARTS.standard;
  matchGame = new Chess(fen); matchEnded = false; matchAiThinking = false; matchHistorySans = [];
  matchBoardCtrl.state.orientation = matchPlayerColor; matchBoardCtrl.state.lastMove = null; matchBoardCtrl.state.selectedSq = null; matchBoardCtrl.state.legalMoves = [];
  document.getElementById("match-feedback").className = "feedback hidden"; document.getElementById("match-gemini-box").classList.add("hidden");
  document.getElementById("btn-match-resign").disabled = false; document.getElementById("btn-match-undo").disabled = false;
  updateMatchUI(); matchBoardCtrl.render();
  if (matchGame.turn() !== matchPlayerColor) { matchAiThinking = true; updateMatchUI(); if (matchSfReady) setTimeout(triggerMatchAiSearch, 350); }
}
function askPromotionChoice(color) {
  return new Promise((resolve) => {
    const modal = document.getElementById("promo-modal");
    const grid = document.getElementById("promo-grid");
    const opts = [
      { type: "q", label: "Dame" },
      { type: "r", label: "Tour" },
      { type: "b", label: "Fou" },
      { type: "n", label: "Cavalier" }
    ];
    grid.innerHTML = opts.map(o =>
      `<button class="promo-choice" data-p="${o.type}"><img src="${PIECE_DATA_URIS[color + o.type]}" alt="${o.label}" /><span>${o.label}</span></button>`
    ).join("");
    modal.classList.remove("hidden");
    grid.querySelectorAll(".promo-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        modal.classList.add("hidden");
        resolve(btn.dataset.p);
      }, { once: true });
    });
  });
}

async function handleMatchPlayerMove(fromSq, toSq, fromDrag) {
  const piece = matchGame.get(fromSq);
  const isPromo = piece && piece.type === "p" && ((piece.color === "w" && toSq[1] === "8") || (piece.color === "b" && toSq[1] === "1"));
  let promo = "q";
  if (isPromo) {
    const legalPromo = matchGame.moves({ square: fromSq, verbose: true }).some(mv => mv.to === toSq && mv.promotion);
    if (legalPromo) promo = await askPromotionChoice(piece.color);
  }
  const m = matchGame.move({ from: fromSq, to: toSq, promotion: promo }); if (!m) return;
  matchHistorySans.push(toFrenchSan(m.san)); playSound(m.captured ? "capture" : "move"); matchBoardCtrl.state.lastMove = { from: fromSq, to: toSq };
  if (fromDrag) matchBoardCtrl.render(); else matchBoardCtrl.render(fromSq, toSq);
  if (checkMatchGameOver()) return;
  matchAiThinking = true; updateMatchUI(); if (matchSfReady) setTimeout(triggerMatchAiSearch, 280);
}
function triggerMatchAiSearch() {
  if (!matchSfReady || !matchSf || matchEnded) return;
  const cfg = MATCH_AI_CONFIG[matchAiLevel] || MATCH_AI_CONFIG[1];
  if (cfg.blunderRate > 0 && !matchGame.in_check() && Math.random() < cfg.blunderRate) {
    const legal = matchGame.moves({ verbose: true });
    if (legal.length > 0) { const r = legal[Math.floor(Math.random() * legal.length)]; applyMatchAiMove(r.from + r.to + (r.promotion || "")); return; }
  }
  matchSf.postMessage("stop"); matchSf.postMessage(`setoption name Skill Level value ${cfg.skill}`);
  matchSf.postMessage(`position fen ${matchGame.fen()}`);
  matchSf.postMessage(cfg.movetime ? `go movetime ${cfg.movetime}` : `go depth ${cfg.depth}`);
}
function applyMatchAiMove(uci) {
  if (!uci || uci === "(none)" || matchEnded) { matchAiThinking = false; return; }
  const m = matchGame.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || "q" }); matchAiThinking = false;
  if (m) { matchHistorySans.push(toFrenchSan(m.san)); playSound(m.captured ? "capture" : "move"); matchBoardCtrl.state.lastMove = { from: m.from, to: m.to }; matchBoardCtrl.render(m.from, m.to); }
  checkMatchGameOver(); updateMatchUI();
}
function checkMatchGameOver() {
  if (!matchGame.game_over()) { updateMatchUI(); return false; }
  matchEnded = true; matchAiThinking = false; const fb = document.getElementById("match-feedback");
  if (matchGame.in_checkmate()) {
    const won = matchGame.turn() !== matchPlayerColor;
    if (won) { matchStats.w++; playSound("success"); fb.className = "feedback ok"; fb.innerHTML = `<strong>🏆 Échec et mat ! Victoire contre l'IA Niv.${matchAiLevel} !</strong>`; }
    else { matchStats.l++; playSound("abandon"); fb.className = "feedback err"; fb.innerHTML = `<strong>💀 Échec et mat — Défaite contre l'IA Niv.${matchAiLevel}.</strong>`; }
  } else { matchStats.d++; fb.className = "feedback ok"; fb.innerHTML = `<strong>🤝 Partie nulle (${matchGame.in_stalemate() ? "Pat" : "Égalité"}).</strong>`; }
  localStorage.setItem("chess_v4_match_stats", JSON.stringify(matchStats)); updateV4StatsUI();
  document.getElementById("btn-match-resign").disabled = true; updateMatchUI(); return true;
}
function undoMatchMove() {
  if (!matchGame || matchAiThinking || matchEnded || matchHistorySans.length < 2) return;
  matchGame.undo(); matchGame.undo(); matchHistorySans.pop(); matchHistorySans.pop();
  matchBoardCtrl.state.lastMove = null; matchBoardCtrl.render(); updateMatchUI();
}
function resignMatch() {
  if (!matchGame || matchEnded) return;
  matchEnded = true; matchAiThinking = false; matchStats.l++; localStorage.setItem("chess_v4_match_stats", JSON.stringify(matchStats)); updateV4StatsUI(); playSound("abandon");
  const fb = document.getElementById("match-feedback"); fb.className = "feedback err"; fb.innerHTML = "<strong>🏳️ Tu as abandonné.</strong>";
  document.getElementById("btn-match-resign").disabled = true; updateMatchUI();
}
function updateMatchUI() {
  const turn = matchGame ? matchGame.turn() : "w", tEl = document.getElementById("match-turn-indicator");
  tEl.textContent = turn === "w" ? "⚪ Trait aux Blancs" : "⚫ Trait aux Noirs"; tEl.className = turn === "w" ? "turn-white" : "turn-black";
  const stEl = document.getElementById("match-status-readout");
  if (matchEnded) stEl.textContent = "Partie terminée"; else if (matchAiThinking) stEl.textContent = `IA Niv.${matchAiLevel} réfléchit...`; else stEl.textContent = `À toi de jouer (${matchPlayerColor === "w" ? "Blancs" : "Noirs"})`;
  const movesEl = document.getElementById("match-moves-list");
  if (!matchHistorySans.length) movesEl.textContent = "Aucun coup joué.";
  else {
    const lines = []; for (let i = 0; i < matchHistorySans.length; i += 2) lines.push(`${Math.floor(i / 2) + 1}. ${matchHistorySans[i]} ${matchHistorySans[i + 1] || ""}`);
    movesEl.textContent = lines.join("   "); movesEl.scrollTop = movesEl.scrollHeight;
  }
}
async function analyzeMatchWithGemini() {
  const box = document.getElementById("match-gemini-box");
  if (!matchHistorySans.length) { box.classList.remove("hidden"); box.textContent = "Joue quelques coups avant l'analyse."; return; }
  box.classList.remove("hidden"); box.innerHTML = "⏳ Coach Gemini analyse ton match...";
  try {
    const res = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "analyze_gemini", stats: { niveau: matchAiLevel, elo_estime: currentTacticalElo, mode: "Match contre Stockfish", camp_joueur: matchPlayerColor === "w" ? "Blancs" : "Noirs", nb_coups: matchHistorySans.length, position_finale_fen: matchGame.fen() }, erreurs: [{ suite_coups: matchHistorySans.join(" ") }] }) });
    const json = await res.json();
    if (json.status === "ok" && json.data) { const d = json.data; box.innerHTML = `<strong>Note du match : ${d.note_20} / 20</strong><br><br><strong>🎯 Point clé :</strong> ${d.defaut_principal}<br><strong>📋 Conseil :</strong> ${d.plan_action}<br><br><em>${d.resume}</em>`; }
    else box.textContent = "Erreur Gemini : " + (json.message || "Réponse invalide");
  } catch { box.textContent = "❌ Impossible de joindre Coach Gemini."; }
}

// === INIT GLOBALE, SHEETS & STATS ===
document.addEventListener("DOMContentLoaded", async () => {
  setupTabs(); initStockfish();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});

  const BOARD_THEMES = ["", "theme-slate", "theme-walnut"];
  let boardThemeIdx = Math.max(0, BOARD_THEMES.indexOf(localStorage.getItem("chess_board_theme") || ""));
  if (BOARD_THEMES[boardThemeIdx]) document.body.classList.add(BOARD_THEMES[boardThemeIdx]);
  const themeBtn = document.getElementById("btn-board-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      if (BOARD_THEMES[boardThemeIdx]) document.body.classList.remove(BOARD_THEMES[boardThemeIdx]);
      boardThemeIdx = (boardThemeIdx + 1) % BOARD_THEMES.length;
      if (BOARD_THEMES[boardThemeIdx]) document.body.classList.add(BOARD_THEMES[boardThemeIdx]);
      localStorage.setItem("chess_board_theme", BOARD_THEMES[boardThemeIdx]);
    });
  }

  document.getElementById("btn-sound").addEventListener("click", () => {
    soundEnabled = !soundEnabled; const btn = document.getElementById("btn-sound");
    btn.textContent = soundEnabled ? "🔊" : "🔇"; btn.classList.toggle("muted", !soundEnabled); if (soundEnabled) playSound("move");
  });
  document.getElementById("btn-eval-toggle").addEventListener("click", () => { forceShowEval = !forceShowEval; syncEvalBarVisibility(); });
  document.getElementById("btn-train-moves-toggle").addEventListener("click", () => {
    if (trainMode !== "classic") return;
    showTrainLegalMoves = !showTrainLegalMoves;
    syncMovesToggleUI(); trainBoardCtrl.render();
  });
  document.getElementById("btn-match-moves-toggle").addEventListener("click", () => {
    showMatchLegalMoves = !showMatchLegalMoves;
    syncMovesToggleUI(); matchBoardCtrl.render();
  });

  document.getElementById("mode-classic").addEventListener("click", () => setTrainMode("classic"));
  document.getElementById("mode-survival").addEventListener("click", () => setTrainMode("survival"));
  document.getElementById("mode-exam").addEventListener("click", () => setTrainMode("exam"));
  document.getElementById("theme-select").addEventListener("change", () => loadNextPuzzle());
  document.getElementById("btn-timer-toggle").addEventListener("click", toggleTimer);
  document.getElementById("btn-next").addEventListener("click", handleNextOrAbandonClick);
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-save-session").addEventListener("click", saveSessionToSheet);
  document.getElementById("btn-op-hint").addEventListener("click", showOpeningHint);
  document.getElementById("btn-op-restart").addEventListener("click", () => startOpeningLine(currentOpening));
  document.getElementById("btn-match-new").addEventListener("click", startNewMatch);
  document.getElementById("btn-match-undo").addEventListener("click", undoMatchMove);
  document.getElementById("btn-match-resign").addEventListener("click", resignMatch);
  document.getElementById("btn-match-analyze").addEventListener("click", analyzeMatchWithGemini);
  document.getElementById("btn-refresh-stats").addEventListener("click", fetchSheetData);
  document.getElementById("btn-ask-gemini").addEventListener("click", askGeminiCoach);
  document.getElementById("btn-chart-elo").addEventListener("click", () => switchChartMode("elo"));
  document.getElementById("btn-chart-notes").addEventListener("click", () => switchChartMode("notes"));

  loadLocalV4Storage(); updateEloUI(); updateV4StatsUI(); updateScoreUI(); syncMovesToggleUI();
  await loadPuzzlesFile();
  recomputeUnlockedLevels(false); selectedLevel = maxUnlockedLevel;
  populateThemesForLevel(selectedLevel); renderLevelPanel(); loadNextPuzzle();
  startOpeningLine(OPENING_LINES[0]); fetchSheetData();
});

function setupTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn, .tab-panel").forEach(el => el.classList.remove("active"));
      btn.classList.add("active"); document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      if (btn.dataset.tab === "stats") renderChart();
      if (btn.dataset.tab === "match") { syncMatchLevelLocking(); if (!matchGame) startNewMatch(); }
      if (btn.dataset.tab === "openings") opBoardCtrl.render();
    });
  });
}

function switchChartMode(mode) {
  chartMode = mode;
  document.getElementById("btn-chart-elo").className = `btn small-btn ${mode === "elo" ? "primary" : "secondary"}`;
  document.getElementById("btn-chart-notes").className = `btn small-btn ${mode === "notes" ? "primary" : "secondary"}`;
  document.getElementById("chart-title").textContent = mode === "elo" ? "Courbe d'évolution (Elo Tactique)" : "Courbe par session (Note /20 & Précision %)";
  renderChart();
}

async function loadPuzzlesFile() {
  try {
    let res = await fetch("Puzzles.json?v=1"); if (!res.ok) res = await fetch("puzzles.json?v=1");
    if (!res.ok) throw new Error();
    const data = await res.json(); if (!Array.isArray(data) || !data.length) throw new Error();
    PUZZLES = data; sysHealth.puzzles = "ok"; sysHealth.puzzlesCount = PUZZLES.length; updateSysStatusDot();
  } catch { PUZZLES = FALLBACK_PUZZLES; sysHealth.puzzles = "err"; sysHealth.puzzlesCount = PUZZLES.length; updateSysStatusDot(); }
}

async function fetchSheetData() {
  try {
    const res = await fetch(API_URL), data = await res.json();
    if (data.status === "ok") {
      sysHealth.sheet = "ok"; updateSysStatusDot();
      if (Array.isArray(data.derniers_exos) && (data.derniers_exos.length > 0 || sessionStats.exosDone === 0)) {
        exoHistory = data.derniers_exos; saveLocalHistoryCache(); updateEloUI();
        populateThemesForLevel(selectedLevel); recomputeUnlockedLevels(false); renderLevelPanel();
      }
      cachedSessions = data.sessions || [];
      renderStats(cachedSessions); renderLevelBreakdown(); renderThemeBreakdown(exoHistory); renderBilans(data.bilans || []);
    }
  } catch {
    sysHealth.sheet = "err"; updateSysStatusDot();
    updateEloUI(); renderChart(); renderLevelBreakdown(); renderThemeBreakdown(exoHistory);
  }
}

function logExoToSheet(reussi, tempsSec, coupJoue, noteExo, solutionStr) {
  fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "log_exo", session_id: currentSessionId, niveau: currentPuzzle.lvl, theme: currentPuzzle.theme, id_exo: currentPuzzle.id, elo_exo: currentPuzzle.elo, reussi, nb_echecs: currentFails, nb_indices: currentHintUsed ? 1 : 0, temps_sec: tempsSec, note_exo: noteExo, coup_joue: coupJoue, meilleur_coup: solutionStr }) }).catch(() => {});
}

async function saveSessionToSheet() {
  const msg = document.getElementById("save-msg");
  if (sessionStats.exosDone === 0) { msg.textContent = "Termine ou passe au moins 1 exercice avant d'enregistrer."; return; }
  msg.textContent = "Enregistrement en cours...";
  const avgTime = sessionStats.times.length ? Math.round(sessionStats.times.reduce((a, b) => a + b, 0) / sessionStats.times.length) : 0;
  const avgNote = sessionStats.notes.length ? Math.round((sessionStats.notes.reduce((a, b) => a + b, 0) / sessionStats.notes.length) * 10) / 10 : 0;
  try {
    const res = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "log_session", session_id: currentSessionId, niveau: selectedLevel, theme: document.getElementById("theme-select").value, nb_exos: sessionStats.exosDone, reussis: sessionStats.exosSolved, sans_erreur: sessionStats.exosSansErreur, nb_echecs: sessionStats.totalFailsAll, abandons: sessionStats.abandons, nb_indices: sessionStats.hintsUsed, temps_moyen_sec: avgTime, note_moyenne: avgNote }) });
    const data = await res.json();
    if (data.status === "ok") {
      msg.textContent = `✅ Session enregistrée ! Précision : ${data.precision_pct}% | Note : ${data.note_20}/20`;
      lastSavedSessionForCoach = JSON.parse(JSON.stringify(sessionStats)); currentSessionId = "SES-" + Date.now();
      sessionStats = createEmptySessionStats(); updateScoreUI(); fetchSheetData();
    } else msg.textContent = "❌ Erreur : " + (data.message || "Échec sauvegarde");
  } catch { msg.textContent = "❌ Erreur lors de l'enregistrement."; }
}

async function askGeminiCoach() {
  const box = document.getElementById("gemini-result"), activeStats = sessionStats.exosDone > 0 ? sessionStats : lastSavedSessionForCoach;
  if (!activeStats || activeStats.exosDone === 0) { box.classList.remove("hidden"); box.textContent = "Termine au moins 1 exercice avant de demander une analyse au Coach Gemini."; return; }
  box.classList.remove("hidden"); box.innerHTML = "⏳ Gemini analyse ta séance...";
  try {
    const res = await fetch(API_URL, { method: "POST", body: JSON.stringify({ action: "analyze_gemini", stats: { niveau: selectedLevel, elo_estime: currentTacticalElo, exercices_termines: activeStats.exosDone, reussis: activeStats.exosSolved, sans_faute: activeStats.exosSansErreur, abandons_totaux: activeStats.abandons, echecs_total: activeStats.totalFailsAll, indices_utilises: activeStats.hintsUsed, detail_par_exo: activeStats.history.slice(-15) }, erreurs: activeStats.erreurs.slice(-15) }) });
    const json = await res.json();
    if (json.status === "ok" && json.data) { const d = json.data; box.innerHTML = `<strong>Note : ${d.note_20} / 20</strong><br><br><strong>🎯 Défaut principal :</strong> ${d.defaut_principal}<br><strong>📋 Plan d'action :</strong> ${d.plan_action}<br><br><em>${d.resume}</em>`; fetchSheetData(); }
    else box.textContent = "Erreur Gemini : " + (json.message || "Réponse invalide");
  } catch { box.textContent = "❌ Impossible de joindre le Coach Gemini."; }
}

function renderStats(sessions) {
  document.getElementById("stat-sessions").textContent = sessions.length;
  if (!sessions.length) { document.getElementById("stat-precision").textContent = "-"; document.getElementById("stat-note").textContent = "-"; }
  else {
    document.getElementById("stat-precision").textContent = Math.round(sessions.reduce((s, r) => s + Number(r.Precision_Pct || 0), 0) / sessions.length) + " %";
    document.getElementById("stat-note").textContent = (sessions.reduce((s, r) => s + Number(r.Note_20 || 0), 0) / sessions.length).toFixed(1) + " / 20";
  }
  renderChart();
}

function renderChart() {
  const ctx = document.getElementById("progressChart").getContext("2d");
  if (chartInstance) chartInstance.destroy();
  const gridColor = "rgba(148, 163, 184, 0.08)";
  if (chartMode === "elo") {
    const sliced = computeEloProgression(exoHistory).curve.slice(-60);
    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: sliced.map(p => p.label),
        datasets: [{
          label: "Elo Tactique", data: sliced.map(p => p.elo),
          borderColor: "#3b82f6", backgroundColor: "rgba(59,130,246,0.14)",
          fill: true, tension: 0.25, pointRadius: 3
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: "#94a3b8" }, grid: { color: gridColor } },
          y: { beginAtZero: false, ticks: { color: "#94a3b8" }, grid: { color: gridColor } }
        }
      }
    });
  } else {
    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: cachedSessions.map((s, i) => `S${i + 1} (N${s.Niveau || 1})`),
        datasets: [
          { label: "Note (/20 en %)", data: cachedSessions.map(s => Math.round((Number(s.Note_20 || 0) / 20) * 100)), borderColor: "#3b82f6", backgroundColor: "rgba(59,130,246,0.12)", fill: true, tension: 0.3 },
          { label: "Précision sans faute (%)", data: cachedSessions.map(s => Number(s.Precision_Pct || 0)), borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.10)", fill: false, tension: 0.3 }
        ]
      },
      options: {
        plugins: { legend: { labels: { color: "#cbd5e1", usePointStyle: true, boxWidth: 8, boxHeight: 8 } } },
        scales: {
          x: { ticks: { color: "#94a3b8" }, grid: { color: gridColor } },
          y: { min: 0, max: 100, ticks: { color: "#94a3b8" }, grid: { color: gridColor } }
        }
      }
    });
  }
}

function renderLevelBreakdown() {
  document.getElementById("level-breakdown").innerHTML = LEVELS_CONFIG.map(cfg => {
    const st = getLevelStats(cfg.lvl), totalInLvl = PUZZLES.filter(p => p.lvl === cfg.lvl).length, pct = Math.min(100, Math.round((st.uniqueSolved / cfg.minExos) * 100));
    const badge = cfg.lvl > maxUnlockedLevel ? "🔒 Verrouillé" : (st.completed ? "✅ Validé" : "🔓 En cours");
    return `<div class="theme-stat-row"><div class="theme-stat-top"><span><strong>Niv.${cfg.lvl} — ${cfg.name}</strong> (${cfg.eloRange}) • ${badge}</span><span>${st.uniqueSolved}/${cfg.minExos} (${totalInLvl} dispo) • Moy: ${st.last20Count ? st.avgNote + "/20" : "-"} • Sans faute: ${st.last20Count ? st.perfectPct + "%" : "-"}</span></div><div class="progress-track"><div class="progress-fill blue" style="width:${pct}%"></div></div></div>`;
  }).join("");
}

function renderThemeBreakdown(exos) {
  const container = document.getElementById("theme-breakdown");
  if (!exos.length) { container.textContent = "Aucune donnée pour le moment."; return; }
  const map = {};
  exos.forEach(e => {
    const t = e.Theme || "Autre"; if (!map[t]) map[t] = { ok: 0, total: 0 }; map[t].total++;
    if (e.Reussi === "OUI" && Number(e.Nb_Echecs || 0) === 0 && Number(e.Nb_Indices || 0) === 0) map[t].ok++;
  });
  container.innerHTML = Object.entries(map).map(([theme, s]) => {
    const pct = Math.round((s.ok / s.total) * 100);
    return `<div class="theme-stat-row"><div class="theme-stat-top"><span>${theme}</span><span>${pct}% (${s.ok}/${s.total})</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
  }).join("");
}

function renderBilans(bilans) {
  const list = document.getElementById("bilans-list");
  if (!bilans.length) { list.textContent = "Aucun bilan pour le moment."; return; }
  list.innerHTML = [...bilans].reverse().map(b => `<div class="bilan-item"><strong>Palier ${b.Niveau || 1} — Elo ${b.Elo_Estime || 600} — Note : ${b.Note_20}/20</strong> — ${b.Defaut_Principal}<br><span style="color:#94a3b8">${b.Plan_Action}</span></div>`).join("");
}
