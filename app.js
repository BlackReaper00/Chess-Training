const API_URL = "https://script.google.com/macros/s/AKfycbxaWQAbh3UP-46CUjFeqa-9LkwShBx40kVvR7WL_S3Wt6ab62PSkB32ZBs_8rtLCOmG/exec";

const PIECES = {
  P: "♙", R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔",
  p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚"
};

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

let currentPuzzle = null;
let selectedSq = null;
let solvedCurrent = false;
let startTime = Date.now();
let timerInterval = null;
let sessionStats = { total: 0, correct: 0, streak: 0, times: [], erreurs: [] };
let chartInstance = null;

// --- STOCKFISH ENGINE ---
let stockfish = null;
let sfReady = false;
let lastBestMove = "";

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
    if (currentPuzzle) analyzePosition(currentPuzzle.fen);
  }

  // Lecture du score (cp = centipions, mate = mat en X)
  if (line.startsWith("info") && line.includes("score")) {
    const mateMatch = line.match(/score mate (-?\d+)/);
    const cpMatch = line.match(/score cp (-?\d+)/);
    if (mateMatch) {
      const m = parseInt(mateMatch[1], 10);
      updateEvalBar(m > 0 ? 95 : 5, m > 0 ? `M${m}` : `-M${Math.abs(m)}`);
    } else if (cpMatch) {
      const cp = parseInt(cpMatch[1], 10) / 100;
      const pct = Math.max(5, Math.min(95, 50 + cp * 6));
      updateEvalBar(pct, (cp > 0 ? "+" : "") + cp.toFixed(1));
    }
  }

  if (line.startsWith("bestmove")) {
    const parts = line.split(" ");
    lastBestMove = parts[1] || "";
    const readout = document.getElementById("sf-bestmove");
    if (solvedCurrent) {
      readout.textContent = `Stockfish : meilleur coup ${lastBestMove}`;
    } else {
      readout.textContent = "Stockfish actif (évaluation en direct)";
    }
  }
}

function analyzePosition(fen, playedMoveUci = null) {
  if (!sfReady || !stockfish) return;
  stockfish.postMessage("stop");
  if (playedMoveUci) {
    stockfish.postMessage(`position fen ${fen} moves ${playedMoveUci}`);
  } else {
    stockfish.postMessage(`position fen ${fen}`);
  }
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

// --- LOGIQUE ÉCHIQUIER ---
function fenToMap(fen) {
  const map = {};
  const boardPart = fen.split(" ")[0];
  const rows = boardPart.split("/");
  const files = "abcdefgh";
  rows.forEach((row, rIdx) => {
    let fIdx = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) fIdx += parseInt(ch, 10);
      else {
        map[files[fIdx] + (8 - rIdx)] = ch;
        fIdx++;
      }
    }
  });
  return map;
}

function loadRandomPuzzle() {
  const theme = document.getElementById("theme-select").value;
  const pool = theme === "Mixte" ? PUZZLES : PUZZLES.filter(p => p.theme === theme);
  currentPuzzle = pool[Math.floor(Math.random() * pool.length)];
  selectedSq = null;
  solvedCurrent = false;

  document.getElementById("exo-tag").textContent = currentPuzzle.theme;
  document.getElementById("exo-title").textContent = currentPuzzle.title;
  document.getElementById("exo-desc").textContent = currentPuzzle.desc;
  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("sf-bestmove").textContent = "Analyse Stockfish...";

  renderBoard(fenToMap(currentPuzzle.fen));
  analyzePosition(currentPuzzle.fen);
  startTimer();
}

function renderBoard(pieceMap) {
  const board = document.getElementById("board");
  board.innerHTML = "";
  const files = "abcdefgh";

  for (let r = 8; r >= 1; r--) {
    for (let f = 0; f < 8; f++) {
      const sqName = files[f] + r;
      const sq = document.createElement("div");
      sq.className = "square " + ((r + f) % 2 === 0 ? "dark" : "light");
      sq.dataset.sq = sqName;

      if (pieceMap[sqName]) sq.textContent = PIECES[pieceMap[sqName]];
      if (r === 1) sq.innerHTML += `<span class="coord-file">${files[f]}</span>`;
      if (f === 0) sq.innerHTML += `<span class="coord-rank">${r}</span>`;

      sq.addEventListener("click", () => handleSquareClick(sqName));
      board.appendChild(sq);
    }
  }
}

function handleSquareClick(sqName) {
  if (solvedCurrent) return;
  clearHighlights();

  if (!selectedSq) {
    selectedSq = sqName;
    document.querySelector(`[data-sq="${sqName}"]`).classList.add("selected");
    return;
  }

  if (selectedSq === sqName) {
    selectedSq = null;
    return;
  }

  const elapsed = Math.round((Date.now() - startTime) / 1000);
  const moveUci = `${selectedSq}${sqName}`;
  const isCorrect = (selectedSq === currentPuzzle.from && sqName === currentPuzzle.to);
  const fb = document.getElementById("feedback");

  sessionStats.total++;
  sessionStats.times.push(elapsed);

  if (isCorrect) {
    solvedCurrent = true;
    sessionStats.correct++;
    sessionStats.streak++;
    clearInterval(timerInterval);
    document.querySelector(`[data-sq="${sqName}"]`).classList.add("correct");
    fb.className = "feedback ok";
    fb.innerHTML = `<strong>✅ Bien joué !</strong> ${currentPuzzle.explanation}`;
    document.getElementById("sf-bestmove").textContent = `Stockfish valide : ${currentPuzzle.from}➔${currentPuzzle.to}`;
    logExoToSheet(true, elapsed, `${selectedSq}-${sqName}`);
  } else {
    sessionStats.streak = 0;
    sessionStats.erreurs.push({
      theme: currentPuzzle.theme,
      titre: currentPuzzle.title,
      coup_joue: `${selectedSq}-${sqName}`,
      meilleur_coup: `${currentPuzzle.from}-${currentPuzzle.to}`
    });
    document.querySelector(`[data-sq="${sqName}"]`).classList.add("wrong");
    fb.className = "feedback err";
    fb.innerHTML = `<strong>❌ Gaffe ou coup imprécis (${selectedSq} ➔ ${sqName}).</strong> Regarde la barre d'évaluation Stockfish à gauche et réessaie.`;
    analyzePosition(currentPuzzle.fen, moveUci);
    logExoToSheet(false, elapsed, `${selectedSq}-${sqName}`);
  }

  selectedSq = null;
  updateScoreUI();
}

function showHint() {
  if (!currentPuzzle) return;
  clearHighlights();
  document.querySelector(`[data-sq="${currentPuzzle.from}"]`).classList.add("hint");
  const fb = document.getElementById("feedback");
  fb.className = "feedback ok";
  fb.textContent = "💡 Indice : " + currentPuzzle.hint;
}

function clearHighlights() {
  document.querySelectorAll(".square").forEach(s => s.classList.remove("selected", "hint", "correct", "wrong"));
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
