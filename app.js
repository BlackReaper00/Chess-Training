const API_URL = "https://script.google.com/macros/s/AKfycbxaWQAbh3UP-46CUjFeqa-9LkwShBx40kVvR7WL_S3Wt6ab62PSkB32ZBs_8rtLCOmG/exec";

// Glyphes pleins pour un contraste net (blancs et noirs stylés via CSS)
const PIECE_GLYPHS = { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" };

const PUZZLES = [
  {
    id: "OUV-1", theme: "Ouvertures", title: "Prends le centre dès le 1er coup",
    desc: "Ouvre le jeu en contrôlant le centre et en libérant ton Fou et ta Dame.",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    from: "e2", to: "e4", hint: "Avance le pion devant ton Roi de deux cases.",
    explanation: "e4 contrôle d5 et f5 et libère immédiatement le Fou f1 et la Dame."
  },
  {
    id: "OUV-2", theme: "Ouvertures", title: "Développe une pièce légère",
    desc: "Sors ton Cavalier vers le centre en attaquant le pion adverse e5.",
    fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
    from: "g1", to: "f3", hint: "Utilise le Cavalier côté Roi.",
    explanation: "Cf3 développe une pièce et attaque le pion e5 en gagnant un temps."
  },
  {
    id: "OUV-3", theme: "Ouvertures", title: "Mets ton Roi à l'abri",
    desc: "Tes pièces légères sont sorties. Effectue le petit roque.",
    fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    from: "e1", to: "g1", hint: "Déplace le Roi de deux cases vers la droite.",
    explanation: "Le petit roque sécurise le Roi et active la Tour h1."
  },
  {
    id: "FREE-1", theme: "Pièces gratuites", title: "Punir une Dame sortie trop tôt",
    desc: "Les Noirs ont laissé leur Dame sans protection au centre. Capture-la !",
    fen: "rnb1kbnr/pppp1ppp/8/4q3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
    from: "f3", to: "e5", hint: "Regarde ce que ton Cavalier f3 peut manger.",
    explanation: "La Dame en e5 n'était pas défendue : tu gagnes la Dame gratuitement."
  },
  {
    id: "FREE-2", theme: "Pièces gratuites", title: "Tour offerte en diagonale",
    desc: "Une pièce noire au coin de l'échiquier n'est plus protégée.",
    fen: "rnbqkbnr/pppppp1p/8/8/8/1P6/PBP1PPPP/RN1QKBNR w KQkq - 0 3",
    from: "b2", to: "h8", hint: "Suis la grande diagonale de ton Fou b2.",
    explanation: "Sans le pion g7, le Fou b2 traverse tout l'échiquier et prend la Tour h8."
  },
  {
    id: "FREE-3", theme: "Pièces gratuites", title: "Fou non défendu au centre",
    desc: "Repère la pièce noire posée gratuitement sur une case centrale.",
    fen: "rnbqk1nr/pppp1ppp/8/4p3/4b3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 4",
    from: "c3", to: "e4", hint: "Ton Cavalier c3 contrôle la case e4.",
    explanation: "Toujours vérifier ce que l'adversaire laisse en prise après son coup."
  },
  {
    id: "MAT-1", theme: "Mat en 1", title: "Le Mat du Couloir",
    desc: "Le Roi noir est coincé derrière ses propres pions. Termine la partie !",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    from: "d1", to: "d8", hint: "Monte ta Tour tout en haut de la colonne d.",
    explanation: "Td8# est échec et mat : le Roi ne peut pas s'échapper à cause de ses pions."
  },
  {
    id: "MAT-2", theme: "Mat en 1", title: "Le Baiser de la Mort",
    desc: "Ta Dame et ton Fou visent la case faible f7. Finis la partie en 1 coup.",
    fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    from: "h5", to: "f7", hint: "La Dame capture le pion f7, protégée par le Fou c4.",
    explanation: "Dxf7# : le Roi noir ne peut ni prendre la Dame ni fuir."
  },
  {
    id: "MAT-3", theme: "Mat en 1", title: "Mat avec Dame et Roi",
    desc: "Ton Roi coupe les cases de fuite. Donne le mat avec ta Dame.",
    fen: "6k1/8/6K1/8/8/8/8/4Q3 w - - 0 1",
    from: "e1", to: "e8", hint: "Amène la Dame sur la 8e rangée.",
    explanation: "De8# coupe toute la 8e rangée pendant que ton Roi contrôle g7 et h7."
  },
  {
    id: "FORK-1", theme: "Fourchettes", title: "Fourchette de Cavalier",
    desc: "Attaque en même temps le Roi et la Tour adverse avec un seul coup.",
    fen: "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1",
    from: "b5", to: "c7", hint: "Cherche la case où le Cavalier attaque e8 et a8.",
    explanation: "Cc7+ fait échec au Roi et gagne la Tour a8 au coup suivant."
  },
  {
    id: "FORK-2", theme: "Fourchettes", title: "Fourchette de Pion",
    desc: "Un simple pion peut attaquer deux pièces mineures en même temps.",
    fen: "4k3/8/8/2n1b3/8/3P4/8/4K3 w - - 0 1",
    from: "d3", to: "d4", hint: "Avance le pion d3 d'une case.",
    explanation: "d4 attaque simultanément le Cavalier c5 et le Fou e5."
  },
  {
    id: "FORK-3", theme: "Fourchettes", title: "Double attaque de Dame",
    desc: "Fais échec au Roi tout en attaquant la Tour h8 non protégée.",
    fen: "4k2r/8/8/8/8/8/4Q3/4K3 w - - 0 1",
    from: "e2", to: "e5", hint: "Monte ta Dame sur la colonne e pour aligner h8 en diagonale.",
    explanation: "De5+ fait échec sur la colonne e et menace la Tour h8 en diagonale."
  }
];

let game = null;
let currentPuzzle = null;
let selectedSq = null;
let legalMovesForSelected = [];
let lastMove = null;
let solvedCurrent = false;
let isAnimatingUndo = false;
let startTime = Date.now();
let timerInterval = null;
let sessionStats = { total: 0, correct: 0, streak: 0, times: [], erreurs: [] };
let chartInstance = null;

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
  document.getElementById("theme-select").addEventListener("change", loadRandomPuzzle);
  document.getElementById("btn-next").addEventListener("click", loadRandomPuzzle);
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-save-session").addEventListener("click", saveSessionToSheet);
  document.getElementById("btn-refresh-stats").addEventListener("click", fetchSheetData);
  document.getElementById("btn-ask-gemini").addEventListener("click", askGeminiCoach);

  loadRandomPuzzle();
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

// --- LOGIQUE ÉCHIQUIER + RÈGLES CHESS.JS ---
function loadRandomPuzzle() {
  const theme = document.getElementById("theme-select").value;
  const pool = theme === "Mixte" ? PUZZLES : PUZZLES.filter(p => p.theme === theme);
  currentPuzzle = pool[Math.floor(Math.random() * pool.length)];

  game = new Chess(currentPuzzle.fen);
  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = null;
  solvedCurrent = false;
  isAnimatingUndo = false;

  document.getElementById("exo-tag").textContent = currentPuzzle.theme;
  document.getElementById("exo-title").textContent = currentPuzzle.title;
  document.getElementById("exo-desc").textContent = currentPuzzle.desc;
  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("sf-bestmove").textContent = "Analyse Stockfish...";

  renderBoard();
  analyzePosition(game.fen());
  startTimer();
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

  const clickedPiece = game.get(sqName);
  const turn = game.turn();

  // 1. Si une pièce est déjà sélectionnée et qu'on clique sur une case légale -> on joue le coup
  if (selectedSq) {
    const legalMove = legalMovesForSelected.find(m => m.to === sqName);
    if (legalMove) {
      executePlayerMove(selectedSq, sqName);
      return;
    }
  }

  // 2. Si on clique sur la même pièce -> on désélectionne
  if (selectedSq === sqName) {
    selectedSq = null;
    legalMovesForSelected = [];
    renderBoard();
    return;
  }

  // 3. Si on clique sur une de nos pièces -> on la sélectionne et on montre ses coups légaux
  if (clickedPiece && clickedPiece.color === turn) {
    selectedSq = sqName;
    legalMovesForSelected = game.moves({ square: sqName, verbose: true });
    renderBoard();
    return;
  }

  // 4. Sinon (case vide ou pièce adverse non capturable) -> on annule simplement la sélection, SANS compter d'erreur
  if (selectedSq) {
    selectedSq = null;
    legalMovesForSelected = [];
    renderBoard();
  }
}

function executePlayerMove(fromSq, toSq) {
  const move = game.move({ from: fromSq, to: toSq, promotion: "q" });
  if (!move) return;

  selectedSq = null;
  legalMovesForSelected = [];
  lastMove = { from: fromSq, to: toSq };

  const elapsed = Math.round((Date.now() - startTime) / 1000);
  const isCorrect = (fromSq === currentPuzzle.from && toSq === currentPuzzle.to);
  const fb = document.getElementById("feedback");

  sessionStats.total++;
  sessionStats.times.push(elapsed);

  renderBoard(fromSq, toSq);
  analyzePosition(game.fen());

  if (isCorrect) {
    solvedCurrent = true;
    sessionStats.correct++;
    sessionStats.streak++;
    clearInterval(timerInterval);
    const targetEl = document.querySelector(`[data-sq="${toSq}"]`);
    if (targetEl) targetEl.classList.add("correct");
    fb.className = "feedback ok";
    fb.innerHTML = `<strong>✅ Bien joué (${move.san}) !</strong> ${currentPuzzle.explanation}`;
    document.getElementById("sf-bestmove").textContent = `Stockfish valide : ${move.san}`;
    logExoToSheet(true, elapsed, `${fromSq}-${toSq}`);
  } else {
    sessionStats.streak = 0;
    sessionStats.erreurs.push({
      theme: currentPuzzle.theme,
      titre: currentPuzzle.title,
      coup_joue: `${fromSq}-${toSq}`,
      meilleur_coup: `${currentPuzzle.from}-${currentPuzzle.to}`
    });
    const targetEl = document.querySelector(`[data-sq="${toSq}"]`);
    if (targetEl) targetEl.classList.add("wrong");
    fb.className = "feedback err";
    fb.innerHTML = `<strong>❌ Coup imprécis (${move.san}).</strong> Ce n'est pas le meilleur coup ici. Réessaie !`;
    logExoToSheet(false, elapsed, `${fromSq}-${toSq}`);

    // Remet la pièce à sa place après une courte pause pour permettre de réessayer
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
  selectedSq = currentPuzzle.from;
  legalMovesForSelected = game.moves({ square: currentPuzzle.from, verbose: true });
  renderBoard();
  const fromEl = document.querySelector(`[data-sq="${currentPuzzle.from}"]`);
  if (fromEl) fromEl.classList.add("hint");
  const fb = document.getElementById("feedback");
  fb.className = "feedback ok";
  fb.textContent = "💡 Indice : " + currentPuzzle.hint;
}

function updateScoreUI() {
  document.getElementById("score-val").textContent = `${sessionStats.correct} / ${sessionStats.total}`;
  document.getElementById("streak-val").textContent = `${sessionStats.streak} 🔥`;
}

function startTimer() {
  clearInterval(timerInterval);
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const sec = Math.floor((Date.now() - startTime) / 1000);
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    document.getElementById("timer").textContent = `${m}:${s}`;
  }, 1000);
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
      theme: currentPuzzle.theme,
      id_exo: currentPuzzle.id,
      reussi: reussi,
      temps_sec: tempsSec,
      coup_joue: coupJoue,
      meilleur_coup: `${currentPuzzle.from}-${currentPuzzle.to}`
    })
  }).catch(() => {});
}

async function saveSessionToSheet() {
  const msg = document.getElementById("save-msg");
  if (sessionStats.total === 0) {
    msg.textContent = "Fais au moins 1 exercice avant d'enregistrer.";
    return;
  }
  msg.textContent = "Enregistrement en cours...";
  const avgTime = Math.round(sessionStats.times.reduce((a, b) => a + b, 0) / sessionStats.times.length);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "log_session",
        theme: document.getElementById("theme-select").value,
        nb_exos: sessionStats.total,
        reussis: sessionStats.correct,
        temps_moyen_sec: avgTime
      })
    });
    const data = await res.json();
    msg.textContent = `✅ Session enregistrée ! Note : ${data.note_20}/20`;
    fetchSheetData();
  } catch {
    msg.textContent = "❌ Erreur lors de l'enregistrement.";
  }
}

async function askGeminiCoach() {
  const box = document.getElementById("gemini-result");
  box.classList.remove("hidden");
  box.innerHTML = "⏳ Gemini analyse ta séance...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "analyze_gemini",
        stats: { total: sessionStats.total, reussis: sessionStats.correct },
        erreurs: sessionStats.erreurs.slice(-10)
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
  if (!sessions.length) return;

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
        label: "Précision (%)",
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
  if (!exos.length) return;
  const map = {};
  exos.forEach(e => {
    const t = e.Theme || "Autre";
    if (!map[t]) map[t] = { ok: 0, total: 0 };
    map[t].total++;
    if (e.Reussi === "OUI") map[t].ok++;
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
  if (!bilans.length) return;
  list.innerHTML = bilans.reverse().map(b => `
    <div class="bilan-item">
      <strong>Note : ${b.Note_20}/20</strong> — ${b.Defaut_Principal}<br>
      <span style="color:#94a3b8">${b.Plan_Action}</span>
    </div>
  `).join("");
}
