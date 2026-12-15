// Small canvas drawing primitives shared by every scene painter.
// All coordinates are in panel space: 580 x 512, origin at the panel corner.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function poly(ctx, pts, fill) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
export function grad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
// Deterministic pseudo-random stream so both panels scatter identical
// stars, windows and foliage; only the planted differences may differ.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 26], [30, -8, 32], [64, 0, 24], [32, 8, 30]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
  rr(ctx, x - 24 * s, y - 4 * s, 112 * s, 24 * s, 12 * s); ctx.fill();
}
export function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y);
  ctx.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
  ctx.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 14 * s, y);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round'; ctx.stroke();
}
export function pine(ctx, x, y, h, trunk, leaf, snow) {
  ctx.fillStyle = trunk; ctx.fillRect(x - 3, y - h * 0.16, 6, h * 0.16);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.09), top = y - h + i * h * 0.24;
    poly(ctx, [[x - w / 2, top + h * 0.34], [x + w / 2, top + h * 0.34], [x, top]], leaf);
    if (snow) poly(ctx, [[x - w * 0.2, top + h * 0.14], [x + w * 0.2, top + h * 0.14], [x, top]], 'rgba(255,255,255,.9)');
  }
}
export function lantern(ctx, x, y, r, body, cap = '#7a3b2e') {
  line(ctx, x, y - r - 14, x, y - r + 2, 'rgba(40,24,40,.75)', 2);
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(120,40,30,.35)'; ctx.lineWidth = 1.4;
  for (const k of [-0.45, 0, 0.45]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(r * 0.82 * (1 - Math.abs(k))), r, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = cap;
  ctx.fillRect(x - r * 0.42, y - r - 4, r * 0.84, 6);
  ctx.fillRect(x - r * 0.42, y + r - 2, r * 0.84, 6);
  line(ctx, x, y + r + 4, x, y + r + 16, '#e8b34b', 3);
}
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function stars(ctx, seed, count, maxY, alpha = 0.9) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = r() * 580, y = r() * maxY, s = 0.8 + r() * 1.9;
    ctx.globalAlpha = alpha * (0.35 + r() * 0.65);
    circle(ctx, x, y, s, '#fff7dd');
  }
  ctx.globalAlpha = 1;
}
export function windowGrid(ctx, x, y, cols, rows, dx, dy, w, h, seed, lit, dark) {
  const r = rng(seed);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    ctx.fillStyle = r() > 0.42 ? lit : dark;
    rr(ctx, x + i * dx, y + j * dy, w, h, 2); ctx.fill();
  }
}
