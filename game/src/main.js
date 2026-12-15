// Twin Lanterns — game state, clock, input and the main loop.
// Scene artwork lives in scenes.js, drawing in render.js, chimes in audio.js.
import { W, H, PANEL, MISS_TIME_PENALTY, HINT_COST, FOUND_POINTS, COMBO_STEP, TIME_BONUS_PER_SECOND } from './config.js';
import { LEVELS } from './scenes.js';
import { draw, BUTTONS } from './render.js';
import { sfx } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
let scale = 1, offsetX = 0, offsetY = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  scale = Math.min(canvas.width / W, canvas.height / H);
  offsetX = (canvas.width - W * scale) / 2;
  offsetY = (canvas.height - H * scale) / 2;
}
addEventListener('resize', resize); resize();

const state = {
  levels: LEVELS, levelIndex: 0, level: LEVELS[0], mode: 'title',
  found: new Set(), foundAt: {}, timeLeft: LEVELS[0].time,
  score: 0, combo: 0, hints: 3, levelMisses: 0, levelHints: 0,
  hintIndex: null, hintUntil: 0, misses: [], particles: [],
  toast: '', toastUntil: 0, shakeUntil: 0, lastBonus: 0, lastStars: 0,
  nextName: '', frozen: false, lastTickSecond: -1,
  cursor: { x: PANEL.leftX + PANEL.w / 2, y: PANEL.y + PANEL.h / 2, show: false },
};
const now = () => performance.now() / 1000;
function announce(msg) { status.textContent = msg; }
function toast(msg, secs = 2.4) { state.toast = msg; state.toastUntil = now() + secs; }

function startLevel(index, keepScore) {
  state.levelIndex = index;
  state.level = LEVELS[index];
  state.mode = 'play';
  state.found = new Set(); state.foundAt = {};
  state.timeLeft = state.level.time;
  state.combo = 0; state.levelMisses = 0; state.levelHints = 0;
  state.hintIndex = null; state.misses = []; state.particles = [];
  if (!keepScore) { state.score = 0; state.hints = 3; }
  state.nextName = LEVELS[index + 1]?.name ?? '';
  toast(`${state.level.name} — find ${state.level.diffs.length} differences`, 2.8);
  announce(`${state.level.name}. Find ${state.level.diffs.length} differences.`);
}
function burst(panelX, d) {
  const colors = ['#3ddc97', '#ffd98a', '#ef6aa5', '#7dd3fc', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, sp = 90 + (i % 5) * 34;
    state.particles.push({
      x: panelX + d.x, y: PANEL.y + d.y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70,
      r: 2.4 + (i % 3), color: colors[i % colors.length], at: now(),
    });
  }
}
function mark(side, px, py) {
  if (state.mode !== 'play') return;
  const lv = state.level;
  let best = -1, bestDist = Infinity;
  lv.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  if (best >= 0 && bestDist <= lv.radius) {
    state.found.add(best);
    state.foundAt[best] = now();
    state.combo += 1;
    const gained = FOUND_POINTS + (state.combo - 1) * COMBO_STEP;
    state.score += gained;
    if (state.hintIndex === best) state.hintIndex = null;
    burst(PANEL.leftX, lv.diffs[best]);
    burst(PANEL.rightX, lv.diffs[best]);
    sfx.found(state.combo);
    const remain = lv.diffs.length - state.found.size;
    toast(`Found — ${lv.diffs[best].label} · +${gained}`);
    announce(`Found: ${lv.diffs[best].label}. ${remain} left.`);
    if (remain === 0) finishLevel();
  } else {
    state.combo = 0;
    state.levelMisses += 1;
    state.timeLeft = Math.max(0, state.timeLeft - MISS_TIME_PENALTY);
    state.misses.push({ side, x: px, y: py, at: now() });
    state.shakeUntil = now() + 0.32;
    sfx.miss();
    toast(`Not there — −${MISS_TIME_PENALTY} seconds`, 1.6);
    announce(`Wrong spot. Minus ${MISS_TIME_PENALTY} seconds.`);
    if (state.timeLeft <= 0) gameOver();
  }
}
function finishLevel() {
  state.lastBonus = Math.ceil(state.timeLeft) * TIME_BONUS_PER_SECOND;
  state.score += state.lastBonus;
  const frac = state.timeLeft / state.level.time;
  state.lastStars = frac > 0.42 && state.levelMisses <= 2 ? 3 : frac > 0.18 ? 2 : 1;
  state.mode = state.levelIndex === LEVELS.length - 1 ? 'win' : 'clear';
  state.nextName = LEVELS[state.levelIndex + 1]?.name ?? '';
  sfx.clear();
  announce(`${state.level.name} solved. Score ${state.score}.`);
}
function gameOver() {
  state.mode = 'over';
  sfx.over();
  announce(`Time up in ${state.level.name}.`);
}
function useHint() {
  if (state.mode !== 'play') return;
  const open = state.level.diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  if (state.hints <= 0) { toast('No hints left — trust your eyes', 1.8); sfx.miss(); return; }
  state.hints -= 1; state.levelHints += 1;
  state.score = Math.max(0, state.score - HINT_COST);
  state.hintIndex = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = now() + 3.2;
  sfx.hint();
  toast('Hint — look inside the dashed ring', 2.2);
}
function togglePause() {
  if (state.mode === 'play') state.mode = 'pause';
  else if (state.mode === 'pause') state.mode = 'play';
}
const inButton = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
function press(x, y) {
  if (state.mode === 'title') { if (inButton(BUTTONS.start, x, y)) { sfx.click(); startLevel(0, false); } return; }
  if (state.mode === 'clear') { if (inButton(BUTTONS.next, x, y)) { sfx.click(); startLevel(state.levelIndex + 1, true); } return; }
  if (state.mode === 'win') { if (inButton(BUTTONS.next, x, y)) { sfx.click(); startLevel(0, false); } return; }
  if (state.mode === 'over') { if (inButton(BUTTONS.retry, x, y)) { sfx.click(); startLevel(state.levelIndex, true); } return; }
  if (state.mode === 'pause') {
    if (inButton(BUTTONS.next, x, y) || inButton(BUTTONS.pause, x, y)) togglePause();
    return;
  }
  if (inButton(BUTTONS.hint, x, y)) { useHint(); return; }
  if (inButton(BUTTONS.pause, x, y)) { togglePause(); return; }
  for (const [side, x0] of [[0, PANEL.leftX], [1, PANEL.rightX]]) {
    if (x >= x0 && x <= x0 + PANEL.w && y >= PANEL.y && y <= PANEL.y + PANEL.h) {
      mark(side, x - x0, y - PANEL.y);
      return;
    }
  }
}
canvas.addEventListener('pointerdown', (e) => {
  const rect = canvas.getBoundingClientRect();
  const dpr = canvas.width / rect.width;
  const x = ((e.clientX - rect.left) * dpr - offsetX) / scale;
  const y = ((e.clientY - rect.top) * dpr - offsetY) / scale;
  state.cursor.show = false;
  press(x, y);
});
addEventListener('keydown', (e) => {
  const c = state.cursor, step = e.shiftKey ? 42 : 16;
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '];
  if (keys.includes(e.key)) e.preventDefault();
  if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') togglePause();
  else if (e.key === 'Enter' || e.key === ' ') {
    if (state.mode === 'title') startLevel(0, false);
    else if (state.mode === 'clear') startLevel(state.levelIndex + 1, true);
    else if (state.mode === 'win') startLevel(0, false);
    else if (state.mode === 'over') startLevel(state.levelIndex, true);
    else if (state.mode === 'pause') togglePause();
    else if (c.show) press(c.x, c.y);
  } else if (e.key.startsWith('Arrow')) {
    c.show = true;
    if (e.key === 'ArrowLeft') c.x -= step;
    if (e.key === 'ArrowRight') c.x += step;
    if (e.key === 'ArrowUp') c.y -= step;
    if (e.key === 'ArrowDown') c.y += step;
    c.x = Math.max(PANEL.leftX, Math.min(PANEL.rightX + PANEL.w, c.x));
    c.y = Math.max(PANEL.y, Math.min(PANEL.y + PANEL.h, c.y));
  }
});

const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(state, shot);

let last = now();
function frame() {
  const t = now();
  const dt = Math.min(0.05, t - last); last = t;
  if (state.mode === 'play' && !state.frozen) {
    state.timeLeft -= dt;
    const secs = Math.ceil(state.timeLeft);
    if (secs <= 10 && secs > 0 && secs !== state.lastTickSecond) { state.lastTickSecond = secs; sfx.tick(); }
    if (state.timeLeft <= 0) { state.timeLeft = 0; gameOver(); }
  }
  state.particles = state.particles.filter((p) => t - p.at < 1);
  state.misses = state.misses.filter((m) => t - m.at < 0.8);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#171226'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  draw(ctx, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
