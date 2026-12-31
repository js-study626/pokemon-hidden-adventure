/* ============================================================================
   포켓몬 숨은그림찾기 대모험 — 10단계 게임 엔진
   ============================================================================ */

const STORAGE_KEY = "pokemon_hidden_adventure_v1";

/* ---------- Web Audio Cute Anime SFX ---------- */
const SFX = {
  ctx: null,
  on: true,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  },
  tone(f, d, type = "triangle", vol = 0.14, delay = 0) {
    if (!this.on) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + d);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + d + 0.02);
  },
  click() { this.tone(620, 0.06, "triangle", 0.08); },
  find(combo = 1) {
    const base = 523.25 * Math.pow(1.06, Math.min(combo - 1, 7));
    this.tone(base, 0.13, "triangle", 0.16, 0);
    this.tone(base * 1.25, 0.14, "triangle", 0.16, 0.07);
    this.tone(base * 1.5, 0.28, "sine", 0.18, 0.14);
  },
  miss() {
    this.tone(220, 0.1, "sine", 0.09, 0);
    this.tone(170, 0.14, "sine", 0.08, 0.07);
  },
  radar() {
    this.tone(880, 0.14, "sine", 0.11, 0);
    this.tone(1174, 0.18, "sine", 0.11, 0.09);
    this.tone(1396, 0.26, "triangle", 0.12, 0.18);
  },
  tick() { this.tone(760, 0.04, "sine", 0.04); },
  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.49, 0.61];
    const durs  = [0.12, 0.12, 0.12, 0.19, 0.12, 0.50];
    notes.forEach((f, i) => this.tone(f, durs[i], "triangle", 0.17, times[i]));
  },
  timeUp() {
    this.tone(392, 0.18, "sawtooth", 0.07, 0);
    this.tone(349, 0.18, "sawtooth", 0.07, 0.18);
    this.tone(293, 0.36, "sawtooth", 0.07, 0.36);
  }
};

/* ---------- Persistent Progress ---------- */
function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { badges: {}, stars: {}, bestScore: {}, pokedex: {}, totalFound: 0 };
}

let saveData = loadSave();
function persistSave() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData)); } catch (e) {}
}

function resetAllProgress() {
  if (!confirm("획득한 30개 배지와 포켓몬 도감·가방 기록을 초기화할까요?")) return;
  saveData = { badges: {}, stars: {}, bestScore: {}, pokedex: {}, totalFound: 0 };
  persistSave();
  renderHome();
}

/* ---------- Game State ---------- */
let playMode = "rookie"; // "rookie" | "challenge"
let activeChapter = 1;   // 1, 2, 3, or 0 (all 30)
let currentIdx = 0;
let foundIds = new Set();
let hintsLeft = Infinity;
let hintsUsed = 0;
let score = 0;
let combo = 0;
let maxCombo = 0;
let lastFindAt = 0;
let elapsedSec = 0;
let timeLeft = 0;
let timerId = null;
let playing = false;
let activeRadar = null;
let radarTimeout = null;
let toastTimer = null;

// Zoom & Pan
let zoom = 1, panX = 0, panY = 0;
let dragging = false, moved = false, sx = 0, sy = 0, px0 = 0, py0 = 0;

/* ---------- Helpers ---------- */
function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function getRank(badgeCount) {
  let rank = TRAINER_RANKS[0];
  for (const r of TRAINER_RANKS) {
    if (badgeCount >= r.min) rank = r;
  }
  return rank;
}

/* ---------- Home Screen ---------- */
function setMode(mode) {
  SFX.click();
  playMode = mode;
  document.querySelectorAll(".mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });
  renderHome();
}

function selectChapter(ch) {
  SFX.click();
  activeChapter = ch;
  renderHome();
}

function renderHome() {
  const badgeCount = Object.keys(saveData.badges).length;
  const totalStages = STAGES.length;
  const allEntries = { ...POKEDEX, ...ITEMDEX };
  const dexCount = Object.keys(saveData.pokedex).filter((k) => allEntries[k]).length;
  const totalDex = Object.keys(allEntries).length;
  const rank = getRank(badgeCount);

  document.getElementById("rankOrb").textContent = rank.title.split(" ")[0];
  document.getElementById("rankTitle").textContent = rank.title;
  document.getElementById("rankMeta").textContent =
    `${rank.desc} · 배지 ${badgeCount}/${totalStages} · 도감·가방 ${dexCount}/${totalDex}`;
  document.getElementById("dexBtnCount").textContent = `${dexCount}/${totalDex}`;
  const bLbl = document.getElementById("badgeCountLabel");
  if (bLbl) bLbl.textContent = `${badgeCount} / ${totalStages}`;
  document.getElementById("footerStats").textContent =
    `총 발견: ${saveData.totalFound || 0}개 · 획득 배지: ${badgeCount} / ${totalStages}`;

  // Sync active chapter tab
  document.querySelectorAll(".ch-tab").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.ch) === activeChapter);
  });

  // 30 Gym Badge Case
  const badgeRow = document.getElementById("badgeRow");
  badgeRow.innerHTML = STAGES.map((st, idx) => {
    const earned = !!saveData.badges[st.id];
    return `
      <button class="badge-slot ${earned ? "earned" : ""}" style="--badge-col:${st.badgeColor}"
        title="STAGE ${st.num} (${st.title}): ${st.badgeName} ${earned ? "✓ 획득!" : "(미획득)"}"
        onclick="startStage(${idx})">${st.badgeEmoji}</button>`;
  }).join("");

  // Find first uncleared stage for "NEXT" highlight
  const nextUnclearIdx = STAGES.findIndex((st) => !saveData.badges[st.id]);

  // Filter stages by activeChapter
  const visibleStages = STAGES
    .map((st, idx) => ({ st, idx }))
    .filter(({ st }) => activeChapter === 0 || st.chapter === activeChapter);

  const grid = document.getElementById("stageGrid");
  grid.innerHTML = visibleStages.map(({ st, idx }) => {
    const cleared = !!saveData.badges[st.id];
    const stars = saveData.stars[st.id] || 0;
    const starStr = stars > 0 ? "⭐".repeat(stars) + "☆".repeat(3 - stars) : "☆☆☆";
    const isNext = idx === nextUnclearIdx;
    const timeLabel = playMode === "challenge" ? `⏳ ${fmtTime(st.challengeTime)}` : "⏱️ 시간무제한";
    const previewTargets = st.targets.slice(0, 7);
    const extraCnt = Math.max(0, st.targets.length - previewTargets.length);

    return `
      <button class="stage-card ${cleared ? "cleared" : ""} ${isNext ? "next-up" : ""}" onclick="startStage(${idx})">
        <div class="stage-thumb-box">
          <img class="stage-thumb" src="${st.image}" alt="${st.title}" loading="lazy" />
          <span class="stage-num">STAGE ${st.num} · ${st.badgeEmoji}</span>
          <span class="stage-ribbon">✓ ${st.badgeName}</span>
        </div>
        <div class="stage-info">
          <div class="stage-head">
            <h3 class="stage-title font-display">${st.title}</h3>
            <span class="stage-stars">${starStr}</span>
          </div>
          <span class="stage-diff ${st.difficulty >= 4 ? "hard" : ""}">${st.diffLabel}</span>
          <p class="stage-sub">${st.subtitle}</p>
          <div class="stage-mini-icons">
            ${previewTargets.map((t) => {
              const e = getEntry(t.id);
              return `<img class="mini-ico" src="${e.icon}" alt="${e.name}" title="${e.name}" />`;
            }).join("")}
            ${extraCnt > 0 ? `<span style="font-size:11px;font-weight:800;color:#94a3b8;">+${extraCnt}</span>` : ""}
          </div>
          <div class="stage-foot">
            <span>🎯 ${st.targets.length}개 · ${timeLabel}</span>
            <span>${isNext ? "도전하기 ➔" : "플레이 ➔"}</span>
          </div>
        </div>
      </button>`;
  }).join("");
}

/* ---------- Start Stage ---------- */
const stageFrame = document.getElementById("stageFrame");
const worldEl = document.getElementById("world");
const hitLayer = document.getElementById("hitLayer");
const fxLayer = document.getElementById("fxLayer");

function startStage(idx) {
  SFX.click();
  currentIdx = idx;
  const st = STAGES[idx];

  foundIds = new Set();
  hintsLeft = playMode === "rookie" ? Infinity : 3;
  hintsUsed = 0;
  score = 0;
  combo = 0;
  maxCombo = 0;
  lastFindAt = 0;
  elapsedSec = 0;
  timeLeft = st.challengeTime;
  playing = true;

  clearRadar();
  stopConfetti();
  closeResultModal();

  // HUD
  document.getElementById("hudBadge").textContent = st.badgeEmoji;
  document.getElementById("hudStageName").textContent = `STAGE ${st.num} · ${st.title}`;
  document.getElementById("stageBg").src = st.image;
  updateHud();

  // Build invisible exact hitboxes over drawn Pokemon & Anime Items in scene
  hitLayer.innerHTML = "";
  st.targets.forEach((t) => {
    const entry = getEntry(t.id);
    const btn = document.createElement("button");
    btn.className = "hit-zone";
    btn.dataset.pid = t.id;
    btn.style.left = t.x + "%";
    btn.style.top = t.y + "%";
    btn.style.width = t.w + "%";
    btn.style.height = t.h + "%";
    btn.innerHTML = `<div class="found-circle"></div><div class="found-label">✓ ${entry.name}</div>`;
    btn.addEventListener("pointerup", (e) => {
      const wasDrag = moved;
      dragging = false;
      moved = false;
      if (wasDrag || !playing || foundIds.has(t.id)) return;
      e.stopPropagation();
      onFindPokemon(t, btn);
    });
    hitLayer.appendChild(btn);
  });

  // Build bottom Pokemon + Item checklist
  const tray = document.getElementById("trayInner");
  tray.innerHTML = "";
  st.targets.forEach((t) => {
    const entry = getEntry(t.id);
    const isItem = entry.kind === "item";
    const card = document.createElement("button");
    card.className = "poke-card";
    card.id = "card_" + t.id;
    card.innerHTML = `
      <img src="${entry.icon}" alt="${entry.name}" />
      <div class="pmeta">
        <span class="pname">${entry.name}</span>
        <span class="pkind ${isItem ? "is-item" : ""}">${isItem ? "🎒 아이템" : "🐾 포켓몬"}</span>
      </div>
      <div class="stamp">✓</div>`;
    card.onclick = () => {
      if (foundIds.has(t.id)) return;
      SFX.click();
      showToast(`💡 ${entry.name}: ${t.clue}`);
    };
    tray.appendChild(card);
  });

  // Show gameplay screen
  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");

  requestAnimationFrame(() => {
    fitStageFrame();
    resetView(false);
    AmbientFX.start(st.ambient);
  });

  startTimer();
  const zoomTip = st.difficulty >= 4 ? " (🔍 돋보기로 확대해서 찾아보세요!)" : "";
  showToast(`🎯 ${st.title} [${st.diffLabel}]! 숨은 포켓몬과 아이템 ${st.targets.length}개를 모두 찾아요!${zoomTip}`);
}

function updateHud() {
  const st = STAGES[currentIdx];
  document.getElementById("hudProgress").textContent = `${foundIds.size} / ${st.targets.length}`;
  document.getElementById("hudScore").textContent = `⭐ ${score.toLocaleString()}점`;

  const hintBtn = document.getElementById("radarBtn");
  const hintLbl = document.getElementById("radarCount");
  hintLbl.textContent = hintsLeft === Infinity ? "(∞)" : `(${hintsLeft})`;
  hintBtn.disabled = hintsLeft <= 0;

  const comboEl = document.getElementById("hudCombo");
  comboEl.textContent = `🔥 ${combo} COMBO!`;
  comboEl.classList.toggle("show", combo >= 2);
}

function startTimer() {
  stopTimer();
  const timerEl = document.getElementById("hudTimer");
  timerEl.classList.remove("danger");

  const renderTick = () => {
    if (playMode === "challenge") {
      timerEl.textContent = `⏳ ${fmtTime(timeLeft)}`;
      timerEl.classList.toggle("danger", timeLeft <= 20);
      if (timeLeft <= 10 && timeLeft > 0) SFX.tick();
      if (timeLeft <= 0) {
        playing = false;
        stopTimer();
        showTimeUpModal();
      }
    } else {
      timerEl.textContent = `⏱️ ${fmtTime(elapsedSec)}`;
    }
  };

  renderTick();
  timerId = setInterval(() => {
    if (!playing) return;
    elapsedSec++;
    if (playMode === "challenge") timeLeft = Math.max(0, timeLeft - 1);
    renderTick();
  }, 1000);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

/* ---------- Core Find / Miss / Wide Twinkling Radar ---------- */
function onFindPokemon(target, btnEl) {
  foundIds.add(target.id);
  btnEl.classList.add("found");

  const card = document.getElementById("card_" + target.id);
  if (card) card.classList.add("found");

  if (activeRadar && activeRadar.dataset.pid === target.id) clearRadar();

  // Combo & Score calculation
  const now = Date.now();
  combo = (lastFindAt && now - lastFindAt <= 10000) ? combo + 1 : 1;
  lastFindAt = now;
  if (combo > maxCombo) maxCombo = combo;

  const earnedPts = 100 + (combo - 1) * 50;
  score += earnedPts;

  // Register discovery in Pokédex!
  saveData.pokedex[target.id] = (saveData.pokedex[target.id] || 0) + 1;
  saveData.totalFound = (saveData.totalFound || 0) + 1;
  persistSave();

  SFX.find(combo);
  const entry = getEntry(target.id);
  spawnBurst(target.x, target.y, entry.name, earnedPts, combo);
  updateHud();

  const st = STAGES[currentIdx];
  if (foundIds.size === st.targets.length) {
    playing = false;
    stopTimer();
    if (playMode === "challenge") score += timeLeft * 10;
    setTimeout(() => showVictoryModal(), 620);
  }
}

function onMissTap(clientX, clientY) {
  if (!playing) return;
  SFX.miss();
  combo = 0;

  const r = worldEl.getBoundingClientRect();
  const xPct = ((clientX - r.left) / r.width) * 100;
  const yPct = ((clientY - r.top) / r.height) * 100;

  const ring = document.createElement("div");
  ring.className = "miss-ring";
  ring.style.left = xPct + "%";
  ring.style.top = yPct + "%";
  fxLayer.appendChild(ring);
  setTimeout(() => ring.remove(), 520);

  if (playMode === "challenge") {
    stageFrame.classList.remove("shake");
    void stageFrame.offsetWidth;
    stageFrame.classList.add("shake");
    timeLeft = Math.max(0, timeLeft - 5);
    const pen = document.createElement("div");
    pen.className = "penalty-float";
    pen.style.left = xPct + "%";
    pen.style.top = yPct + "%";
    pen.textContent = "-5초!";
    fxLayer.appendChild(pen);
    setTimeout(() => pen.remove(), 900);
    document.getElementById("hudTimer").textContent = `⏳ ${fmtTime(timeLeft)}`;
    if (timeLeft <= 0) {
      playing = false;
      stopTimer();
      showTimeUpModal();
    }
  }
  updateHud();
}

function spawnBurst(xPct, yPct, name, pts, c) {
  const ring = document.createElement("div");
  ring.className = "burst-ring";
  ring.style.left = xPct + "%";
  ring.style.top = yPct + "%";
  fxLayer.appendChild(ring);
  setTimeout(() => ring.remove(), 680);

  const colors = ["#fde047", "#22c55e", "#38bdf8", "#fb7185", "#c084fc", "#ffffff"];
  for (let i = 0; i < 12; i++) {
    const sp = document.createElement("div");
    sp.className = "spark";
    const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.2;
    const d = 40 + Math.random() * 38;
    sp.style.left = xPct + "%";
    sp.style.top = yPct + "%";
    sp.style.background = colors[i % colors.length];
    sp.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
    sp.style.setProperty("--dx", Math.cos(a) * d + "px");
    sp.style.setProperty("--dy", Math.sin(a) * d + "px");
    fxLayer.appendChild(sp);
    setTimeout(() => sp.remove(), 740);
  }

  const msg = document.createElement("div");
  msg.className = "float-msg";
  msg.style.left = Math.max(14, Math.min(86, xPct)) + "%";
  msg.style.top = Math.max(16, yPct) + "%";
  msg.textContent = c >= 2 ? `✨ ${name} +${pts} (${c}콤보!)` : `✨ ${name} 찾았다! +${pts}`;
  fxLayer.appendChild(msg);
  setTimeout(() => msg.remove(), 1080);
}

/* Wide-Area Twinkling Hint Radar (soft offset aura + twinkling stars!) */
function useHintRadar() {
  if (!playing) return;
  if (hintsLeft <= 0) {
    showToast("이번 판의 힌트 레이더를 모두 썼어요! 아래 카드를 누르면 글 힌트는 볼 수 있어요.");
    return;
  }

  const st = STAGES[currentIdx];
  const rem = st.targets.filter((t) => !foundIds.has(t.id));
  if (!rem.length) return;

  const target = rem[0];
  if (hintsLeft !== Infinity) hintsLeft--;
  hintsUsed++;
  clearRadar();
  SFX.radar();
  updateHud();

  // Gentle random offset scales wider on higher difficulty stages!
  const angle = Math.random() * Math.PI * 2;
  const dist = (3.5 + st.difficulty * 0.5) + Math.random() * 3.5;
  const rx = Math.max(12, Math.min(88, target.x + Math.cos(angle) * dist));
  const ry = Math.max(14, Math.min(86, target.y + Math.sin(angle) * dist * 1.4));

  const radar = document.createElement("div");
  radar.className = "hint-radar";
  radar.dataset.pid = target.id;
  radar.style.width = (st.radarSize || 26) + "%";
  radar.style.left = rx + "%";
  radar.style.top = ry + "%";

  const starLayout = [
    [26, 26, 0.0, 15], [72, 22, 0.25, 13], [50, 48, 0.45, 18],
    [20, 58, 0.15, 14], [80, 56, 0.6, 16], [35, 78, 0.35, 13],
    [68, 76, 0.75, 15], [48, 18, 0.5, 12], [52, 84, 0.2, 14]
  ];
  starLayout.forEach(([sx, sy, delay, sz]) => {
    const sp = document.createElement("span");
    sp.className = "hint-star";
    sp.textContent = "✦";
    sp.style.left = sx + "%";
    sp.style.top = sy + "%";
    sp.style.fontSize = sz + "px";
    sp.style.animationDelay = delay + "s";
    radar.appendChild(sp);
  });

  fxLayer.appendChild(radar);
  activeRadar = radar;
  radarTimeout = setTimeout(() => clearRadar(), 6000);

  if (zoom > 1.05) {
    const fw = stageFrame.clientWidth, fh = stageFrame.clientHeight;
    panX = fw / 2 - (fw * rx / 100) * zoom;
    panY = fh / 2 - (fh * ry / 100) * zoom;
    applyTransform(true);
  }
  showToast(`✨ 저기 반짝거리는 근방에 '${getEntry(target.id).name}'이(가) 숨어 있어요!`);
}

function clearRadar() {
  if (radarTimeout) { clearTimeout(radarTimeout); radarTimeout = null; }
  if (activeRadar) { activeRadar.remove(); activeRadar = null; }
}

function showToast(msg) {
  const el = document.getElementById("clueToast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

function toggleSound() {
  SFX.on = !SFX.on;
  document.getElementById("soundBtn").textContent = SFX.on ? "🔊" : "🔇";
  if (SFX.on) SFX.click();
}

/* ---------- Result Modals & Pokédex ---------- */
function showVictoryModal() {
  const st = STAGES[currentIdx];
  SFX.win();
  startConfetti();

  let stars = 3;
  if (hintsUsed >= 2 || elapsedSec > 85) stars = 2;
  if (hintsUsed >= 4 || elapsedSec > 130) stars = 1;

  saveData.badges[st.id] = true;
  saveData.stars[st.id] = Math.max(saveData.stars[st.id] || 0, stars);
  saveData.bestScore[st.id] = Math.max(saveData.bestScore[st.id] || 0, score);
  persistSave();

  const totalBadges = Object.keys(saveData.badges).length;
  const allCleared = totalBadges === STAGES.length;

  document.getElementById("modalOrb").textContent = allCleared && st.num === STAGES.length ? "👑" : st.badgeEmoji;
  document.getElementById("modalTitle").textContent =
    allCleared && st.num === STAGES.length ? "축하해요! 그랜드 마스터 등극!" : `${st.badgeName} 획득!`;
  document.getElementById("modalStars").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
  document.getElementById("modalSub").textContent =
    `"${st.title}"의 포켓몬·아이템 ${st.targets.length}개를 모두 찾았어요! (현재 배지 ${totalBadges}/${STAGES.length})`;

  document.getElementById("statTime").textContent = fmtTime(elapsedSec);
  document.getElementById("statScore").textContent = `${score.toLocaleString()}점`;
  document.getElementById("statCombo").textContent = `${maxCombo} COMBO`;

  const nextBtn = document.getElementById("nextStageBtn");
  nextBtn.style.display = "block";
  if (currentIdx < STAGES.length - 1) {
    nextBtn.textContent = `다음 스테이지: STAGE ${STAGES[currentIdx + 1].num} ${STAGES[currentIdx + 1].title} ➔`;
  } else {
    nextBtn.textContent = "🗺️ 30개 배지 도감 확인하러 가기!";
  }

  document.getElementById("resultModal").classList.add("open");
}

function showTimeUpModal() {
  const st = STAGES[currentIdx];
  SFX.timeUp();

  document.getElementById("modalOrb").textContent = "⏰";
  document.getElementById("modalTitle").textContent = "아쉬워요! 시간 종료!";
  document.getElementById("modalStars").textContent = "💪 화이팅!";
  document.getElementById("modalSub").textContent =
    `${st.targets.length}마리 중 ${foundIds.size}마리를 찾았어요! 한 번 더 도전해 볼까요?`;

  document.getElementById("statTime").textContent = fmtTime(elapsedSec);
  document.getElementById("statScore").textContent = `${score.toLocaleString()}점`;
  document.getElementById("statCombo").textContent = `${maxCombo} COMBO`;
  document.getElementById("nextStageBtn").style.display = "none";

  document.getElementById("resultModal").classList.add("open");
}

function closeResultModal() { document.getElementById("resultModal").classList.remove("open"); }
function nextStageAction() {
  if (currentIdx < STAGES.length - 1) startStage(currentIdx + 1);
  else goHome();
}
function replayStage() { startStage(currentIdx); }

function goHome() {
  SFX.click();
  playing = false;
  stopTimer();
  stopConfetti();
  AmbientFX.stop();
  closeResultModal();
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("homeScreen").classList.remove("hidden");
  renderHome();
}

let currentDexTab = "poke";
function openPokedex(tab = "poke") {
  SFX.click();
  currentDexTab = tab;
  renderDexGrid();
  document.getElementById("dexModal").classList.add("open");
}

function switchDexTab(tab) {
  SFX.click();
  currentDexTab = tab;
  renderDexGrid();
}

function renderDexGrid() {
  document.getElementById("tabPoke").classList.toggle("active", currentDexTab === "poke");
  document.getElementById("tabItem").classList.toggle("active", currentDexTab === "item");

  const grid = document.getElementById("dexGrid");
  const source = currentDexTab === "poke" ? POKEDEX : ITEMDEX;
  const entries = Object.entries(source);
  const allEntries = { ...POKEDEX, ...ITEMDEX };
  const totalCaught = Object.keys(allEntries).filter((id) => saveData.pokedex[id]).length;
  const tabCaught = entries.filter(([id]) => saveData.pokedex[id]).length;

  document.getElementById("dexProgress").textContent =
    `전체 ${totalCaught} / ${Object.keys(allEntries).length} 발견 · 현재 탭 ${tabCaught} / ${entries.length}`;

  grid.innerHTML = entries.map(([id, p]) => {
    const count = saveData.pokedex[id] || 0;
    const caught = count > 0;
    return `
      <div class="dex-item ${caught ? "caught" : ""}">
        <img src="${p.icon}" alt="${caught ? p.name : "???"}" />
        <div class="dex-no">${p.no}</div>
        <div class="dex-name">${caught ? p.name : "???"}</div>
        <div class="dex-type">${caught ? `${p.type} · ${count}회 발견` : "미발견"}</div>
      </div>`;
  }).join("");
}

function closePokedex() {
  SFX.click();
  document.getElementById("dexModal").classList.remove("open");
}

/* ---------- Exact 16:9 Fit, Zoom & Drag-to-Pan ---------- */
function fitStageFrame() {
  const vp = document.querySelector(".viewport");
  if (!vp) return;
  const aw = vp.clientWidth - 20;
  const ah = vp.clientHeight - 16;
  if (aw <= 0 || ah <= 0) return;
  let w = aw, h = w * 9 / 16;
  if (h > ah) { h = ah; w = h * 16 / 9; }
  stageFrame.style.width = Math.floor(w) + "px";
  stageFrame.style.height = Math.floor(h) + "px";
  AmbientFX.resize();
  applyTransform(false);
}

function applyTransform(smooth = false) {
  const fw = stageFrame.clientWidth, fh = stageFrame.clientHeight;
  panX = Math.min(0, Math.max(fw - fw * zoom, panX));
  panY = Math.min(0, Math.max(fh - fh * zoom, panY));
  worldEl.classList.toggle("smooth", smooth);
  worldEl.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
  document.getElementById("zoomLabel").textContent = `${Math.round(zoom * 100)}%`;
}

function adjustZoom(delta, fxC = null, fyC = null) {
  const oldZ = zoom;
  const newZ = Math.max(1, Math.min(3.2, +(zoom + delta).toFixed(2)));
  if (newZ === oldZ) return;
  const r = stageFrame.getBoundingClientRect();
  const fx = fxC !== null ? fxC - r.left : r.width / 2;
  const fy = fyC !== null ? fyC - r.top : r.height / 2;
  const wx = (fx - panX) / oldZ;
  const wy = (fy - panY) / oldZ;
  zoom = newZ;
  panX = fx - wx * zoom;
  panY = fy - wy * zoom;
  applyTransform(true);
}

function resetView(smooth = true) { zoom = 1; panX = 0; panY = 0; applyTransform(smooth); }

stageFrame.addEventListener("wheel", (e) => {
  e.preventDefault();
  adjustZoom(e.deltaY < 0 ? 0.35 : -0.35, e.clientX, e.clientY);
}, { passive: false });

stageFrame.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 && e.pointerType === "mouse") return;
  dragging = true; moved = false;
  sx = e.clientX; sy = e.clientY; px0 = panX; py0 = panY;
  worldEl.classList.remove("smooth");
});

window.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - sx, dy = e.clientY - sy;
  if (Math.hypot(dx, dy) > 6) moved = true;
  if (zoom > 1.01) { panX = px0 + dx; panY = py0 + dy; applyTransform(false); }
});

window.addEventListener("pointerup", (e) => {
  if (!dragging) return;
  const wasDrag = moved; dragging = false;
  if (!wasDrag && playing) {
    const r = stageFrame.getBoundingClientRect();
    if (
      e.clientX >= r.left && e.clientX <= r.right &&
      e.clientY >= r.top && e.clientY <= r.bottom &&
      !e.target.closest(".hit-zone") && !e.target.closest(".zoom-dock")
    ) {
      onMissTap(e.clientX, e.clientY);
    }
  }
  setTimeout(() => { moved = false; }, 10);
});

window.addEventListener("resize", fitStageFrame);
window.addEventListener("keydown", (e) => {
  if (!playing) return;
  if (e.key === "h" || e.key === "H") useHintRadar();
  if (e.key === "+" || e.key === "=") adjustZoom(0.45);
  if (e.key === "-" || e.key === "_") adjustZoom(-0.45);
  if (e.key === "0" || e.key === "Escape") resetView(true);
});

/* ---------- Stage-Themed Living Anime Ambient Particles ---------- */
const AmbientFX = {
  canvas: document.getElementById("ambientCanvas"),
  ctx: null,
  mode: "forest",
  pts: [],
  raf: null,
  start(mode) {
    this.stop();
    this.mode = mode;
    this.ctx = this.canvas.getContext("2d");
    this.resize();
    this.pts = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.00022, vy: (Math.random() - 0.5) * 0.00022,
      phase: Math.random() * 6.28, kind: i % 4 === 0 ? "special" : "mote"
    }));
    const loop = (t) => { this.draw(t); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  },
  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = null; },
  resize() {
    const r = stageFrame.getBoundingClientRect();
    if (!r.width) return;
    this.canvas.width = Math.round(r.width);
    this.canvas.height = Math.round(r.height);
  },
  draw(t) {
    const ctx = this.ctx, w = this.canvas.width, h = this.canvas.height;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);

    this.pts.forEach((p, idx) => {
      if (this.mode === "forest" || this.mode === "warm") {
        p.x += p.vx + 0.00012; p.y += p.kind === "special" ? 0.0003 : p.vy;
        if (p.x > 1.05) p.x = -0.05; if (p.y > 1.05) p.y = -0.05; if (p.y < -0.05) p.y = 1.05;
        const a = 0.25 + Math.sin(t * 0.0028 + p.phase) * 0.22;
        ctx.fillStyle = p.kind === "special" && this.mode === "forest"
          ? `rgba(134, 239, 172, ${a})` : `rgba(254, 240, 138, ${a})`;
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (this.mode === "autumn" || this.mode === "sunset") {
        p.x += 0.00022; p.y += 0.00032;
        if (p.x > 1.05) p.x = -0.05; if (p.y > 1.05) p.y = -0.05;
        const a = 0.35 + Math.sin(t * 0.003 + p.phase) * 0.25;
        ctx.save(); ctx.translate(p.x * w, p.y * h); ctx.rotate(Math.sin(t * 0.002 + p.phase));
        ctx.fillStyle = idx % 2 === 0 ? `rgba(251, 146, 60, ${a})` : `rgba(253, 224, 71, ${a})`;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.8, p.r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (this.mode === "water") {
        if (idx % 2 === 0) {
          const tw = Math.max(0, Math.sin(t * 0.004 + p.phase));
          if (tw > 0.35) {
            const gx = (0.1 + p.x * 0.8) * w, gy = (0.48 + p.y * 0.48) * h, s = (tw - 0.35) * 9;
            ctx.strokeStyle = `rgba(255, 255, 255, ${tw * 0.7})`; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(gx - s, gy); ctx.lineTo(gx + s, gy); ctx.moveTo(gx, gy - s); ctx.lineTo(gx, gy + s); ctx.stroke();
          }
        } else {
          p.y -= 0.00028; if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
          ctx.strokeStyle = "rgba(224, 242, 254, 0.38)"; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r * 1.1, 0, Math.PI * 2); ctx.stroke();
        }
      } else {
        // Night fireflies & twinkling stars
        p.x += Math.sin(t * 0.0014 + p.phase) * 0.0002;
        p.y += Math.cos(t * 0.0011 + p.phase) * 0.00018 - 0.00006;
        if (p.y < 0.05) p.y = 0.96; if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
        const gl = 0.3 + Math.abs(Math.sin(t * 0.0032 + p.phase)) * 0.6;
        const fx = p.x * w, fy = p.y * h;
        const rad = ctx.createRadialGradient(fx, fy, 0, fx, fy, p.r * 3.2);
        rad.addColorStop(0, `rgba(254, 240, 138, ${gl})`);
        rad.addColorStop(1, "rgba(254, 240, 138, 0)");
        ctx.fillStyle = rad; ctx.beginPath(); ctx.arc(fx, fy, p.r * 3.2, 0, Math.PI * 2); ctx.fill();
      }
    });
  }
};

/* ---------- Victory Confetti ---------- */
let confRaf = null, confPts = [];
function startConfetti() {
  const c = document.getElementById("confettiCanvas");
  c.width = window.innerWidth; c.height = window.innerHeight;
  const ctx = c.getContext("2d");
  const cols = ["#fde047", "#38bdf8", "#fb7185", "#22c55e", "#c084fc", "#fb923c"];
  confPts = Array.from({ length: 110 }, () => ({
    x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5,
    w: 7 + Math.random() * 6, h: 10 + Math.random() * 7,
    col: cols[Math.floor(Math.random() * cols.length)],
    vy: 2.3 + Math.random() * 3.3, vx: (Math.random() - 0.5) * 2.1,
    rot: Math.random() * 6.28, vrot: (Math.random() - 0.5) * 0.16
  }));
  const tick = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    confPts.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vrot;
      if (p.y > c.height + 20) { p.y = -20; p.x = Math.random() * c.width; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    confRaf = requestAnimationFrame(tick);
  };
  confRaf = requestAnimationFrame(tick);
}

function stopConfetti() {
  if (confRaf) cancelAnimationFrame(confRaf);
  confRaf = null;
  const c = document.getElementById("confettiCanvas");
  if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height);
}

// Wire ?hub= return link from Ian's Game Center
(function initHubLinks() {
  const params = new URLSearchParams(window.location.search);
  const hubUrl = params.get("hub") || "https://ian-game-center.vercel.app";
  const homeLink = document.getElementById("hubReturnLink");
  const hudLink = document.getElementById("hudHubLink");
  if (homeLink) homeLink.href = hubUrl;
  if (hudLink) hudLink.href = hubUrl;
})();

// Boot
renderHome();
