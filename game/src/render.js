// All on-screen drawing outside the scene paintings: header HUD, the two
// framed panels, found markers, hint rings, particles and overlay screens.
import { W, H, PANEL } from './config.js';
import { rr, circle, ellipse, lantern, glow } from './art.js';

const FONT = '"Avenir Next", "Segoe UI", system-ui, sans-serif';
export function text(ctx, str, x, y, size, color, align = 'left', weight = 700) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
function background(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241b3d'); g.addColorStop(0.6, '#1d1733'); g.addColorStop(1, '#171226');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,240,210,.5)';
  for (let i = 0; i < 60; i++) {
    const x = (i * 173) % W, y = (i * 97) % 96;
    ctx.globalAlpha = 0.14 + ((i * 37) % 10) / 28;
    ctx.beginPath(); ctx.arc(x, y, 1.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function button(ctx, b, label, sub, hot) {
  const g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
  g.addColorStop(0, hot ? '#ffb35c' : '#3a2f5c'); g.addColorStop(1, hot ? '#e4572e' : '#2c2349');
  ctx.fillStyle = g; rr(ctx, b.x, b.y, b.w, b.h, 14); ctx.fill();
  ctx.strokeStyle = hot ? 'rgba(255,220,170,.9)' : 'rgba(190,170,255,.35)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, label, b.x + b.w / 2, b.y + b.h / 2 - (sub ? 11 : 0), 21, hot ? '#fff7ea' : '#e9e2ff', 'center', 800);
  if (sub) text(ctx, sub, b.x + b.w / 2, b.y + b.h / 2 + 16, 14, hot ? 'rgba(255,240,220,.9)' : 'rgba(220,210,255,.75)', 'center', 600);
}
export const BUTTONS = {
  hint: { x: 1012, y: 22, w: 112, h: 52 },
  pause: { x: 1136, y: 22, w: 108, h: 52 },
  start: { x: 490, y: 470, w: 300, h: 66 },
  next: { x: 490, y: 478, w: 300, h: 62 },
  retry: { x: 490, y: 478, w: 300, h: 62 },
};
function header(ctx, s) {
  lantern(ctx, 44, 46, 17, '#e4572e');
  lantern(ctx, 84, 46, 17, '#2ec4b6');
  text(ctx, 'Twin Lanterns', 116, 38, 25, '#fff3da', 'left', 800);
  text(ctx, 'SPOT THE DIFFERENCE', 117, 66, 13, 'rgba(230,215,255,.72)', 'left', 700);
  const lv = s.level;
  text(ctx, `Scene ${s.levelIndex + 1} of 4 · ${lv.name}`, 512, 36, 20, '#ffffff', 'center', 800);
  // remaining counter: big number plus one dot per difference
  const remain = lv.diffs.length - s.found.size;
  text(ctx, remain === 1 ? '1 difference left' : `${remain} differences left`, 512, 68, 17, remain ? '#ffd98a' : '#8ef0c8', 'center', 800);
  const dotsW = lv.diffs.length * 22;
  lv.diffs.forEach((_, i) => {
    const x = 512 - dotsW / 2 + 11 + i * 22;
    circle(ctx, x, 88, 7, s.found.has(i) ? '#3ddc97' : 'rgba(255,255,255,.18)');
    if (s.found.has(i)) text(ctx, '✓', x, 89, 10, '#123524', 'center', 900);
    else { ctx.strokeStyle = 'rgba(255,217,138,.8)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, 88, 7, 0, Math.PI * 2); ctx.stroke(); }
  });
  // clock
  const secs = Math.max(0, Math.ceil(s.timeLeft));
  const urgent = secs <= 15 && s.mode === 'play';
  text(ctx, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 742, 40, 34, urgent ? '#ff7b72' : '#ffffff', 'center', 800);
  text(ctx, 'TIME', 742, 70, 12, 'rgba(230,215,255,.7)', 'center', 700);
  const frac = Math.max(0, s.timeLeft / lv.time);
  ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx, 672, 84, 140, 8, 4); ctx.fill();
  ctx.fillStyle = urgent ? '#ff7b72' : '#f2b134'; rr(ctx, 672, 84, 140 * frac, 8, 4); ctx.fill();
  text(ctx, String(s.score), 902, 40, 32, '#ffd98a', 'center', 800);
  text(ctx, s.combo > 1 ? `SCORE · COMBO ×${s.combo}` : 'SCORE', 902, 70, 12, 'rgba(230,215,255,.7)', 'center', 700);
  button(ctx, BUTTONS.hint, `Hint · ${s.hints}`, '−150 pts · H', false);
  button(ctx, BUTTONS.pause, s.mode === 'pause' ? 'Resume' : 'Pause', 'P', false);
}
function panel(ctx, s, side, now) {
  const x0 = side === 0 ? PANEL.leftX : PANEL.rightX;
  const shake = s.shakeUntil > now ? Math.sin(now * 90) * 4 * (s.shakeUntil - now) : 0;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#f6ead8'; rr(ctx, x0 - 8 + shake, PANEL.y - 8, PANEL.w + 16, PANEL.h + 16, 18); ctx.fill();
  ctx.restore();
  ctx.save();
  rr(ctx, x0 + shake, PANEL.y, PANEL.w, PANEL.h, 12); ctx.clip();
  ctx.translate(x0 + shake, PANEL.y);
  s.level.paint(ctx, side === 1, s.frozen ? 1.25 : now);
  // found markers on both pictures
  for (const i of s.found) {
    const d = s.level.diffs[i];
    const born = s.foundAt[i] ?? 0;
    const age = s.frozen ? 1 : Math.min(1, (now - born) * 3.2);
    const pop = 1 + (1 - age) * 0.9;
    ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(d.x, d.y, s.level.radius * 0.82 * pop, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(d.x, d.y, s.level.radius * 0.82 * pop + 4, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, d.x + s.level.radius * 0.58 * pop, d.y - s.level.radius * 0.58 * pop, 11, '#22c55e');
    text(ctx, '✓', d.x + s.level.radius * 0.58 * pop, d.y - s.level.radius * 0.58 * pop + 1, 13, '#ffffff', 'center', 900);
  }
  // hint ring pulses around one unfound difference
  if (s.hintIndex !== null && s.hintUntil > now && !s.found.has(s.hintIndex)) {
    const d = s.level.diffs[s.hintIndex];
    const pulse = 54 + Math.sin(now * 6) * 10;
    ctx.strokeStyle = 'rgba(242,177,52,.95)'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    glow(ctx, d.x, d.y, 70, 'rgba(255,205,110,.28)');
  }
  // wrong-click cross
  for (const m of s.misses) {
    if (m.side !== side || now - m.at > 0.7) continue;
    const a = 1 - (now - m.at) / 0.7;
    ctx.strokeStyle = `rgba(239,68,68,${a})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 14, m.y - 14); ctx.lineTo(m.x + 14, m.y + 14);
    ctx.moveTo(m.x + 14, m.y - 14); ctx.lineTo(m.x - 14, m.y + 14);
    ctx.stroke();
  }
  ctx.restore();
  text(ctx, side === 0 ? 'ORIGINAL' : 'TWIN', x0 + PANEL.w / 2, PANEL.y + PANEL.h + 34, 15, 'rgba(230,215,255,.75)', 'center', 800);
}
function particles(ctx, s, now) {
  for (const p of s.particles) {
    const age = now - p.at; if (age < 0 || age > 0.9) continue;
    const x = p.x + p.vx * age, y = p.y + p.vy * age + 190 * age * age;
    ctx.globalAlpha = 1 - age / 0.9;
    circle(ctx, x, y, p.r, p.color);
  }
  ctx.globalAlpha = 1;
}
function toast(ctx, s, now) {
  if (!s.toast || now > s.toastUntil) return;
  const w = Math.max(300, s.toast.length * 10.4 + 56);
  ctx.fillStyle = 'rgba(24,18,44,.92)'; rr(ctx, W / 2 - w / 2, 632, w, 46, 23); ctx.fill();
  ctx.strokeStyle = 'rgba(61,220,151,.75)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, s.toast, W / 2, 656, 19, '#eafff3', 'center', 700);
}
function crosshair(ctx, s) {
  if (!s.cursor.show || s.mode !== 'play') return;
  const { x, y } = s.cursor;
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y); ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
  ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12); ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
  ctx.stroke();
  circle(ctx, x, y, 3, '#ffd98a');
}
function overlay(ctx, s) {
  ctx.fillStyle = 'rgba(16,11,32,.68)'; ctx.fillRect(0, 0, W, H);
  const card = { x: 340, y: 96, w: 600, h: 500 };
  const g = ctx.createLinearGradient(0, card.y, 0, card.y + card.h);
  g.addColorStop(0, '#342a5c'); g.addColorStop(1, '#241b42');
  ctx.fillStyle = g; rr(ctx, card.x, card.y, card.w, card.h, 26); ctx.fill();
  ctx.strokeStyle = 'rgba(242,177,52,.65)'; ctx.lineWidth = 2.5; ctx.stroke();
  lantern(ctx, card.x + 74, card.y + 78, 24, '#e4572e');
  lantern(ctx, card.x + card.w - 74, card.y + 78, 24, '#2ec4b6');
  if (s.mode === 'title') {
    text(ctx, 'Twin Lanterns', W / 2, card.y + 76, 54, '#fff3da', 'center', 800);
    text(ctx, 'SPOT THE DIFFERENCE', W / 2, card.y + 118, 17, '#ffd98a', 'center', 800);
    text(ctx, 'Two pictures, one sneaky twin. Click every difference', W / 2, card.y + 162, 20, '#e9e2ff', 'center', 600);
    text(ctx, 'on either picture before the lantern clock runs out.', W / 2, card.y + 190, 20, '#e9e2ff', 'center', 600);
    const rows = [
      ['4 scenes', 'harbor, market, alpine, observatory'],
      ['Wrong click', '−5 seconds, combo resets'],
      ['Hint (H)', 'rings one difference, −150 points'],
      ['Keyboard', 'arrows move marker, Enter marks'],
    ];
    rows.forEach(([a, b], i) => {
      const y = card.y + 238 + i * 40;
      text(ctx, a, card.x + 96, y, 19, '#ffd98a', 'left', 800);
      text(ctx, b, card.x + 240, y, 18, '#e9e2ff', 'left', 600);
    });
    button(ctx, BUTTONS.start, 'Light the lanterns', 'scene 1 · Harbor Dawn', true);
  } else if (s.mode === 'clear' || s.mode === 'win') {
    const win = s.mode === 'win';
    text(ctx, win ? 'All four scenes solved!' : `${s.level.name} solved!`, W / 2, card.y + 84, 42, '#fff3da', 'center', 800);
    const stars = s.lastStars;
    for (let i = 0; i < 3; i++) {
      const x = W / 2 + (i - 1) * 86, y = card.y + 168;
      text(ctx, '★', x, y, 64, i < stars ? '#f2b134' : 'rgba(255,255,255,.2)', 'center', 900);
    }
    text(ctx, `Time left ${Math.ceil(s.timeLeft)}s · time bonus +${s.lastBonus}`, W / 2, card.y + 240, 21, '#e9e2ff', 'center', 700);
    text(ctx, `Wrong clicks ${s.levelMisses} · hints used ${s.levelHints}`, W / 2, card.y + 276, 21, '#e9e2ff', 'center', 700);
    text(ctx, `Score ${s.score}`, W / 2, card.y + 322, 38, '#ffd98a', 'center', 800);
    if (!win) text(ctx, `Next: ${s.nextName} — smaller differences, less time`, W / 2, card.y + 362, 19, 'rgba(233,226,255,.85)', 'center', 600);
    else text(ctx, 'Every lantern matches its twin. Beautifully spotted.', W / 2, card.y + 362, 19, 'rgba(233,226,255,.85)', 'center', 600);
    button(ctx, BUTTONS.next, win ? 'Play again' : 'Next scene', win ? 'back to Harbor Dawn' : s.nextName, true);
  } else if (s.mode === 'over') {
    text(ctx, 'The lanterns dimmed…', W / 2, card.y + 92, 44, '#fff3da', 'center', 800);
    const remain = s.level.diffs.length - s.found.size;
    text(ctx, `${remain} ${remain === 1 ? 'difference was' : 'differences were'} still hiding in ${s.level.name}.`, W / 2, card.y + 158, 21, '#e9e2ff', 'center', 600);
    text(ctx, `Score ${s.score}`, W / 2, card.y + 238, 38, '#ffd98a', 'center', 800);
    text(ctx, 'A hint costs points, but a wrong click costs time.', W / 2, card.y + 306, 19, 'rgba(233,226,255,.85)', 'center', 600);
    button(ctx, BUTTONS.retry, 'Try this scene again', s.level.name, true);
  } else if (s.mode === 'pause') {
    text(ctx, 'Paused', W / 2, card.y + 110, 48, '#fff3da', 'center', 800);
    text(ctx, 'The twins are holding still. Press P or Resume.', W / 2, card.y + 180, 20, '#e9e2ff', 'center', 600);
    button(ctx, BUTTONS.next, 'Resume', s.level.name, true);
  }
}
export function draw(ctx, s, now) {
  background(ctx);
  header(ctx, s);
  panel(ctx, s, 0, now);
  panel(ctx, s, 1, now);
  particles(ctx, s, now);
  crosshair(ctx, s);
  toast(ctx, s, now);
  if (s.mode !== 'play') overlay(ctx, s);
  if (s.mode === 'play') {
    text(ctx, 'Click a difference on either picture · wrong click −5s · H hint · P pause', W / 2, 700, 15, 'rgba(220,210,255,.62)', 'center', 600);
  }
}
