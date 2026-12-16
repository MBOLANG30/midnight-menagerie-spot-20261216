// game.js — The Midnight Menagerie: four hand-painted spot-the-difference scenes.
// Click a difference in either panel; markers ring it on BOTH panels, the big
// counter always shows how many still hide. Hint, loupe, keyboard ring, timer,
// score with wrong-click penalties, stars, and a level gallery included.

import { W, H } from "./paint.js";
import { marketScene, aquariumScene } from "./scenes-market-aquarium.js";
import { kitchenScene, alpineScene } from "./scenes-kitchen-alpine.js";
import { playFind, playMiss, playHint, playClick, playWin, setMuted, isMuted } from "./audio.js";

const SCENES = [marketScene, aquariumScene, kitchenScene, alpineScene];
const $ = (id) => document.getElementById(id);
const panels = [$("panelA"), $("panelB")];
const ctxs = panels.map((c) => c.getContext("2d"));
const offscreens = [document.createElement("canvas"), document.createElement("canvas")];
offscreens.forEach((c) => { c.width = W; c.height = H; });

const state = {
  level: 0, found: new Set(), score: 0, totalScore: 0, hints: 3,
  seconds: 0, playing: false, paused: false, combo: 0,
  unlocked: 1, stars: [0, 0, 0, 0], hintAt: null, wrongAt: null,
  ring: { x: W / 2, y: H / 2, panel: 1, visible: false },
  loupe: false, mouse: null, particles: [], shake: 0,
};

function scene() { return SCENES[state.level]; }
function remaining() { return scene().diffs.length - state.found.size; }

function paintOffscreens() {
  offscreens.forEach((canvas, variant) => {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    scene().paint(ctx, variant);
  });
}

function drawMarker(ctx, d, t) {
  const pulse = 1 + Math.sin(t / 280) * 0.05;
  ctx.save();
  ctx.translate(d.x, d.y);
  ctx.scale(pulse, pulse);
  ctx.beginPath();
  ctx.arc(0, 0, d.r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(20,8,40,0.85)";
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, d.r, 0, Math.PI * 2);
  ctx.strokeStyle = "#2ee6c8";
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, d.r + 5, -0.6, 0.9);
  ctx.strokeStyle = "#ffd76a";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
}

function render(t = performance.now()) {
  panels.forEach((canvas, i) => {
    const ctx = ctxs[i];
    ctx.save();
    if (state.shake > 0) ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
    ctx.drawImage(offscreens[i], 0, 0);
    ctx.restore();
    for (const idx of state.found) drawMarker(ctx, scene().diffs[idx], t);
    if (state.hintAt && t - state.hintAt.t < 2400) {
      const d = scene().diffs[state.hintAt.idx];
      const k = ((t - state.hintAt.t) % 800) / 800;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 14 + k * 46, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,201,77,${0.95 - k * 0.7})`;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(d.x, d.y, Math.max(d.r, 24), 0, Math.PI * 2);
      ctx.strokeStyle = "#ffc94d";
      ctx.lineWidth = 4.5;
      ctx.setLineDash([10, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffe9a8";
      ctx.font = "bold 20px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("✦", d.x, d.y - Math.max(d.r, 24) - 12);
    }
    if (state.wrongAt && state.wrongAt.panel === i && t - state.wrongAt.t < 650) {
      const { x, y } = state.wrongAt, s = 13;
      ctx.strokeStyle = "#ff4040";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
      ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
      ctx.stroke();
    }
    if (state.ring.visible && state.ring.panel === i) {
      ctx.beginPath();
      ctx.arc(state.ring.x, state.ring.y, 26, 0, Math.PI * 2);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(state.ring.x, state.ring.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    }
    for (const p of state.particles) {
      if (p.panel !== i) continue;
      ctx.globalAlpha = Math.max(0, 1 - (t - p.t) / 750);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x + p.vx * (t - p.t) / 16, p.y + p.vy * (t - p.t) / 16 + (t - p.t) ** 2 / 9000, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  });
  if (state.shake > 0) state.shake = Math.max(0, state.shake - 0.7);
  state.particles = state.particles.filter((p) => t - p.t < 750);
  drawLoupe();
  requestAnimationFrame(render);
}

function drawLoupe() {
  const loupe = $("loupe");
  if (!state.loupe || !state.mouse || !state.playing) { loupe.hidden = true; return; }
  const { panel, x, y, clientX, clientY } = state.mouse;
  const stage = $("stage").getBoundingClientRect();
  loupe.hidden = false;
  loupe.style.left = `${clientX - stage.left - 95}px`;
  loupe.style.top = `${clientY - stage.top - 95}px`;
  const ctx = loupe.getContext("2d");
  const zoom = 2.1, view = 190 / zoom;
  ctx.clearRect(0, 0, 190, 190);
  ctx.drawImage(offscreens[panel], x - view / 2, y - view / 2, view, view, 0, 0, 190, 190);
  for (const idx of state.found) {
    const d = scene().diffs[idx];
    ctx.beginPath();
    ctx.arc(95 + (d.x - x) * zoom, 95 + (d.y - y) * zoom, d.r * zoom, 0, Math.PI * 2);
    ctx.strokeStyle = "#2ee6c8";
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(95, 78); ctx.lineTo(95, 112);
  ctx.moveTo(78, 95); ctx.lineTo(112, 95);
  ctx.stroke();
}

function fmt(sec) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function syncHud(pop = false) {
  $("levelName").textContent = scene().title;
  $("levelSub").textContent = scene().subtitle;
  $("counterNum").textContent = remaining();
  $("counterLabel").textContent = remaining() === 1 ? "still hiding" : "still hiding";
  $("score").textContent = state.score;
  $("timer").textContent = fmt(state.seconds);
  $("hints").textContent = state.hints;
  $("progressBar").style.width = `${(state.found.size / scene().diffs.length) * 100}%`;
  $("progressText").textContent =
    `${state.found.size} of ${scene().diffs.length} found · ${remaining()} to go`;
  $("btnHint").disabled = state.hints <= 0 || !state.playing;
  $("btnMag").classList.toggle("on", state.loupe);
  $("btnSound").textContent = isMuted() ? "♪̸" : "♪";
  if (pop) {
    const c = $("counter");
    c.classList.remove("pop");
    void c.offsetWidth;
    c.classList.add("pop");
  }
}

function setStatus(html) { $("status").innerHTML = html; }

function startLevel(level, preset = {}) {
  state.level = level;
  state.found = new Set(preset.found || []);
  state.score = preset.score || 0;
  state.hints = preset.hints ?? 3;
  state.seconds = preset.seconds || 0;
  state.combo = 0;
  state.playing = true;
  state.paused = false;
  state.hintAt = preset.hintIdx !== undefined ? { idx: preset.hintIdx, t: performance.now() } : null;
  state.wrongAt = null;
  state.ring.visible = false;
  $("overlay").hidden = true;
  paintOffscreens();
  syncHud();
  setStatus(`<b>${scene().title}</b> — find all ${scene().diffs.length} differences. ` +
    `Par time ${fmt(scene().par)}. Wrong clicks cost 25 points and 5 seconds.`);
}

function burst(panel, d) {
  const colors = ["#2ee6c8", "#ffd76a", "#ff7eb6", "#ffffff"];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    state.particles.push({
      panel, x: d.x, y: d.y, vx: Math.cos(a) * (1.4 + Math.random() * 2.2),
      vy: Math.sin(a) * (1.4 + Math.random() * 2.2) - 1,
      r: 2.4 + Math.random() * 3, color: colors[i % 4], t: performance.now(),
    });
  }
}

function guess(panel, x, y) {
  if (!state.playing || state.paused) return;
  const idx = scene().diffs.findIndex((d, i) =>
    !state.found.has(i) && Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 26));
  if (idx >= 0) {
    state.found.add(idx);
    state.combo += 1;
    const gained = 100 + Math.min(state.combo - 1, 5) * 20;
    state.score += gained;
    burst(0, scene().diffs[idx]);
    burst(1, scene().diffs[idx]);
    playFind(state.combo);
    syncHud(true);
    if (remaining() === 0) return finishLevel();
    setStatus(`Found <b>${scene().diffs[idx].name}</b>! +${gained} points. ` +
      `<b>${remaining()}</b> still hiding.`);
  } else {
    const already = scene().diffs.some((d, i) =>
      state.found.has(i) && Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 26));
    if (already) { setStatus("Already found that one — keep hunting."); return; }
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.seconds += 5;
    state.wrongAt = { panel, x, y, t: performance.now() };
    state.shake = 7;
    playMiss();
    syncHud();
    setStatus("Not a difference. <b>−25 points, +5 seconds.</b> Compare the two pictures slowly, corner by corner.");
  }
}

function finishLevel() {
  state.playing = false;
  const timeBonus = Math.max(0, scene().par - state.seconds) * 2;
  state.score += timeBonus;
  state.totalScore += state.score;
  const stars = state.seconds <= scene().par ? 3 : state.seconds <= scene().par * 1.7 ? 2 : 1;
  state.stars[state.level] = Math.max(state.stars[state.level], stars);
  state.unlocked = Math.min(SCENES.length, Math.max(state.unlocked, state.level + 2));
  playWin();
  syncHud(true);
  const last = state.level === SCENES.length - 1;
  showOverlay(`
    <div class="card">
      <h2>${last ? "🏆 Menagerie Complete!" : "Scene Complete!"}</h2>
      <div class="stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div>
      <p>Every difference in <b>${scene().title}</b> found in <b>${fmt(state.seconds)}</b>
      (par ${fmt(scene().par)}). Time bonus +${timeBonus}.</p>
      <p>Level score <b>${state.score}</b> · Total score <b>${state.totalScore}</b></p>
      <div class="row">
        ${last ? "" : `<button data-act="next">Next scene ▶</button>`}
        <button data-act="replay">Replay</button>
        <button data-act="gallery">☰ Level gallery</button>
      </div>
    </div>`);
}

function showOverlay(html) {
  const overlay = $("overlay");
  overlay.innerHTML = html;
  overlay.hidden = false;
  overlay.querySelectorAll("[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick();
      const act = btn.dataset.act;
      if (act === "next") startLevel(state.level + 1);
      else if (act === "replay") startLevel(state.level);
      else if (act === "gallery") showGallery();
      else if (act === "resume") { state.paused = false; overlay.hidden = true; }
      else if (act === "close") overlay.hidden = true;
    });
  });
}

function showGallery() {
  state.playing = false;
  showOverlay(`
    <div class="card">
      <h1>The Midnight Menagerie</h1>
      <p>Four painted scenes, each hiding ${"10–12"} differences. Pick a scene —
      markers ring every find on both pictures, and the counter never lies.</p>
      <div class="gallery">
        ${SCENES.map((s, i) => `
          <button class="levelCard ${i < state.unlocked ? "" : "locked"}" data-level="${i}">
            <canvas width="${W}" height="${H}" data-thumb="${i}"></canvas>
            <b>${i + 1}. ${s.title}</b>
            <span>${s.diffs.length} differences · par ${fmt(s.par)} ${state.stars[i] ? "· " + "★".repeat(state.stars[i]) : ""}${i < state.unlocked ? "" : " · 🔒 locked"}</span>
          </button>`).join("")}
      </div>
      <p style="margin-top:12px">Mouse / touch to mark · arrows + Enter · H hint · G loupe · P pause · M mute</p>
    </div>`);
  document.querySelectorAll("[data-thumb]").forEach((canvas) => {
    const i = Number(canvas.dataset.thumb);
    SCENES[i].paint(canvas.getContext("2d"), 0);
  });
  document.querySelectorAll("[data-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.level);
      if (i < state.unlocked) { playClick(); startLevel(i); }
    });
  });
}

function showHelp() {
  showOverlay(`
    <div class="card">
      <h2>How to play</h2>
      <p>Two near-identical paintings sit side by side. Click (or tap) every spot
      where they differ — in <b>either</b> picture. A teal-and-gold ring marks the
      find on both panels and the red counter drops.</p>
      <p>Wrong clicks cost <b>25 points and 5 seconds</b>. Chain finds for combo
      bonuses. You carry <b>3 hints</b> per scene; the <b>loupe</b> magnifies under
      your cursor. Beat par time for three stars and unlock the next scene.</p>
      <p>Keyboard: arrows move the dashed ring, <b>Enter</b> marks, <b>Tab</b> swaps
      panel, <b>H</b> hint, <b>G</b> loupe, <b>P</b> pause, <b>M</b> mute.</p>
      <div class="row"><button data-act="close">Back to the hunt</button></div>
    </div>`);
}

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const missing = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!missing.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 40);
  state.hintAt = { idx: missing[(Math.random() * missing.length) | 0], t: performance.now() };
  playHint();
  syncHud();
  setStatus("A golden ripple circles one hiding difference… (−40 points)");
}

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * W,
    y: (event.clientY - rect.top) / rect.height * H,
  };
}

panels.forEach((canvas, i) => {
  canvas.addEventListener("pointerdown", (event) => {
    const p = panelPoint(event, canvas);
    state.ring = { x: p.x, y: p.y, panel: i, visible: false };
    guess(i, p.x, p.y);
  });
  canvas.addEventListener("pointermove", (event) => {
    const p = panelPoint(event, canvas);
    state.mouse = { panel: i, x: p.x, y: p.y, clientX: event.clientX, clientY: event.clientY };
  });
  canvas.addEventListener("pointerleave", () => { state.mouse = null; });
});

$("btnHint").addEventListener("click", useHint);
$("btnMag").addEventListener("click", () => { state.loupe = !state.loupe; playClick(); syncHud(); });
$("btnSound").addEventListener("click", () => { setMuted(!isMuted()); syncHud(); });
$("btnHelp").addEventListener("click", showHelp);
$("btnMenu").addEventListener("click", showGallery);
$("btnPause").addEventListener("click", togglePause);

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  if (state.paused) {
    showOverlay(`<div class="card"><h2>Paused</h2>
      <p>The menagerie waits. ${remaining()} differences still hiding in ${scene().title}.</p>
      <div class="row"><button data-act="resume">Resume ▶</button>
      <button data-act="gallery">☰ Level gallery</button></div></div>`);
  } else $("overlay").hidden = true;
}

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "h") return useHint();
  if (key === "g") { state.loupe = !state.loupe; syncHud(); return; }
  if (key === "m") { setMuted(!isMuted()); syncHud(); return; }
  if (key === "p" || key === "escape") return togglePause();
  if (!state.playing || state.paused) return;
  const step = event.shiftKey ? 6 : 18;
  if (key.startsWith("arrow")) {
    event.preventDefault();
    state.ring.visible = true;
    if (key === "arrowleft") state.ring.x = Math.max(8, state.ring.x - step);
    if (key === "arrowright") state.ring.x = Math.min(W - 8, state.ring.x + step);
    if (key === "arrowup") state.ring.y = Math.max(8, state.ring.y - step);
    if (key === "arrowdown") state.ring.y = Math.min(H - 8, state.ring.y + step);
  } else if (key === "tab") {
    event.preventDefault();
    state.ring.visible = true;
    state.ring.panel = 1 - state.ring.panel;
  } else if (key === "enter" || key === " ") {
    event.preventDefault();
    state.ring.visible = true;
    guess(state.ring.panel, state.ring.x, state.ring.y);
  }
});

setInterval(() => {
  if (state.playing && !state.paused) {
    state.seconds += 1;
    $("timer").textContent = fmt(state.seconds);
  }
}, 1000);

// Screenshot / demo presets: ?shot=play&level=1&found=4&hint=7 — real renders of this code.
const params = new URLSearchParams(location.search);
const shotLevel = Math.min(SCENES.length - 1, Math.max(0, Number(params.get("level") || 0)));
state.unlocked = SCENES.length;
if (params.get("shot") === "gallery") {
  startLevel(0);
  showGallery();
} else if (params.has("shot")) {
  const foundCount = Number(params.get("found") || 4);
  startLevel(shotLevel, {
    found: Array.from({ length: foundCount }, (_, i) => i),
    score: foundCount * 120, seconds: 47 + foundCount * 9, hints: 2,
    hintIdx: params.has("hint") ? Number(params.get("hint")) : undefined,
  });
  if (params.get("loupe") === "1") {
    state.loupe = true;
    const d = SCENES[shotLevel].diffs[foundCount] || SCENES[shotLevel].diffs[0];
    const rect = panels[1].getBoundingClientRect();
    state.mouse = {
      panel: 1, x: d.x, y: d.y,
      clientX: rect.left + d.x / W * rect.width,
      clientY: rect.top + d.y / H * rect.height,
    };
    syncHud();
  }
} else {
  startLevel(0);
  showGallery();
}

requestAnimationFrame(render);

// Test hook: lets a headless driver click real difference coordinates.
window.__spot = {
  state, scenes: SCENES, startLevel, guess,
  diffs: () => scene().diffs.map((d) => ({ x: d.x, y: d.y, r: d.r, name: d.name })),
  remaining,
};
