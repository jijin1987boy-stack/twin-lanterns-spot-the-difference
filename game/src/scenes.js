// The four original scenes. Each painter draws one panel (580x512); the
// `alt` flag flips exactly the planted differences listed in LEVELS, so the
// left and right pictures are identical everywhere else. Difference
// coordinates below are the click targets and sit on the changed artwork.
import { rr, circle, ellipse, poly, line, grad, rng, cloud, bird, pine, lantern, glow, stars, windowGrid } from './art.js';

/* ---------------- 1. Harbor Dawn ---------------- */
function harbor(ctx, alt, t) {
  grad(ctx, 0, 0, 580, 512, [[0, '#8ec9e8'], [0.45, '#cdeaf2'], [0.62, '#ffe3b3'], [1, '#ffd9a0']]);
  // sun (difference: smaller and pink on the right)
  glow(ctx, 452, 96, 92, 'rgba(255,205,110,.55)');
  circle(ctx, 452, 96, alt ? 25 : 34, alt ? '#ff8fa3' : '#ffd166');
  circle(ctx, 452, 96, alt ? 18 : 26, alt ? '#ffb3c1' : '#ffe29a');
  cloud(ctx, 60, 66, 0.85, 'rgba(255,255,255,.92)');
  cloud(ctx, 250, 44, 0.62, 'rgba(255,255,255,.85)');
  cloud(ctx, 470, 168, 0.55, 'rgba(255,244,224,.8)');
  bird(ctx, 110, 84, 1, '#33566b'); bird(ctx, 178, 58, 0.8, '#33566b');
  if (!alt) bird(ctx, 300, 94, 1.05, '#33566b'); // difference: one gull gone
  bird(ctx, 382, 62, 0.75, '#33566b');
  // far hills and shore houses
  poly(ctx, [[0, 300], [90, 238], [190, 282], [280, 244], [380, 296], [580, 262], [580, 330], [0, 330]], '#7fae9b');
  poly(ctx, [[0, 318], [140, 272], [300, 312], [470, 280], [580, 310], [580, 344], [0, 344]], '#5d927e');
  for (const [x, y, c] of [[36, 286, '#f6e3c5'], [84, 296, '#f3c6a5'], [128, 284, '#f9efd8']]) {
    ctx.fillStyle = c; ctx.fillRect(x, y, 34, 26);
    poly(ctx, [[x - 4, y], [x + 38, y], [x + 17, y - 15]], '#b6543f');
    ctx.fillStyle = '#5b7d8c'; ctx.fillRect(x + 6, y + 8, 8, 9); ctx.fillRect(x + 20, y + 8, 8, 9);
  }
  // sea
  grad(ctx, 0, 330, 580, 110, [[0, '#4fa8c9'], [1, '#2e7fa8']]);
  const r = rng(41);
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = r() * 560 + 6, y = 340 + r() * 88, w = 12 + r() * 26;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 3, x + w, y); ctx.stroke();
  }
  ellipse(ctx, 452, 352, 46, 6, 'rgba(255,209,102,.45)');
  ellipse(ctx, 452, 376, 34, 5, 'rgba(255,209,102,.35)');
  // sailboat
  const bob = Math.sin(t * 1.4) * 2;
  line(ctx, 168, 250 + bob, 168, 372 + bob, '#6b4a2f', 5);
  poly(ctx, [[174, 258 + bob], [174, 356 + bob], [232, 356 + bob]], '#fff8ea');
  poly(ctx, [[162, 272 + bob], [162, 356 + bob], [116, 356 + bob]], '#fdeeda');
  poly(ctx, [[174, 306 + bob], [174, 330 + bob], [206, 330 + bob]], '#e4572e');
  if (!alt) poly(ctx, [[168, 244 + bob], [196, 252 + bob], [168, 262 + bob]], '#d64545'); // difference: flag
  poly(ctx, [[104, 368 + bob], [238, 368 + bob], [216, 396 + bob], [126, 396 + bob]], '#8a5a3b');
  ctx.fillStyle = '#a9714b'; ctx.fillRect(104, 364 + bob, 134, 8);
  circle(ctx, 150, 382 + bob, 6, '#f2d492'); circle(ctx, 182, 382 + bob, 6, '#f2d492');
  // small rowing boat
  poly(ctx, [[312, 398], [392, 398], [376, 418], [328, 418]], '#c96f4a');
  line(ctx, 352, 398, 330, 376, '#6b4a2f', 4); line(ctx, 352, 398, 378, 380, '#6b4a2f', 4);
  circle(ctx, 352, 386, 9, '#f2c094'); poly(ctx, [[340, 398], [364, 398], [358, 390], [346, 390]], '#3e6b8c');
  // lighthouse on its rock
  poly(ctx, [[452, 392], [560, 392], [540, 352], [472, 352]], '#6e7f8a');
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#f6f1e7' : '#d64545';
    const y = 212 + i * 36, wTop = 30 + i * 3, wBot = 33 + i * 3;
    poly(ctx, [[505 - wTop / 2, y], [505 + wTop / 2, y], [505 + wBot / 2, y + 36], [505 - wBot / 2, y + 36]], ctx.fillStyle);
  }
  ctx.fillStyle = '#33414e'; ctx.fillRect(482, 196, 46, 16);
  if (!alt) glow(ctx, 505, 182, 52, 'rgba(255,226,140,.8)'); // difference: lamp lit / dark
  ctx.fillStyle = alt ? '#5a6672' : '#ffe27a'; ctx.fillRect(490, 168, 30, 28);
  ctx.strokeStyle = '#33414e'; ctx.lineWidth = 3; ctx.strokeRect(490, 168, 30, 28);
  poly(ctx, [[484, 168], [526, 168], [505, 146]], '#33414e');
  ctx.fillStyle = '#33414e'; rr(ctx, 497, 322, 16, 30, 7); ctx.fill();
  // dock foreground
  grad(ctx, 0, 430, 580, 82, [[0, '#a9714b'], [1, '#7d5233']]);
  ctx.strokeStyle = 'rgba(90,55,30,.55)'; ctx.lineWidth = 2;
  for (let x = 0; x <= 580; x += 58) line(ctx, x, 430, x - 14, 512, 'rgba(90,55,30,.5)', 2);
  line(ctx, 0, 458, 580, 458, 'rgba(90,55,30,.45)', 2); line(ctx, 0, 486, 580, 486, 'rgba(90,55,30,.45)', 2);
  for (const x of [24, 300, 548]) { ctx.fillStyle = '#6b4a2f'; ctx.fillRect(x, 414, 12, 52); circle(ctx, x + 6, 414, 8, '#7d5a3a'); }
  // gull on a post
  ellipse(ctx, 306, 400, 15, 10, '#ffffff'); circle(ctx, 318, 392, 7, '#ffffff');
  poly(ctx, [[324, 392], [336, 395], [324, 398]], '#f2a541'); circle(ctx, 320, 391, 1.8, '#223');
  poly(ctx, [[292, 398], [278, 390], [294, 406]], '#d9e4ea');
  // crates, fish, rope
  ctx.fillStyle = '#c98d54'; ctx.fillRect(404, 446, 56, 44);
  ctx.strokeStyle = '#8a5a3b'; ctx.lineWidth = 3; ctx.strokeRect(404, 446, 56, 44);
  line(ctx, 404, 446, 460, 490, '#8a5a3b', 3); line(ctx, 460, 446, 404, 490, '#8a5a3b', 3);
  ctx.fillStyle = '#b57a45'; ctx.fillRect(420, 414, 44, 34); ctx.strokeRect(420, 414, 44, 34);
  ctx.strokeStyle = '#e8d9b0'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(520, 478, 22, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(520, 478, 13, 0, Math.PI * 2); ctx.stroke();
  // barrels (difference: a third barrel appears)
  const barrel = (x) => {
    ctx.fillStyle = '#9a6a42'; rr(ctx, x - 17, 440, 34, 52, 9); ctx.fill();
    ctx.fillStyle = '#6e7f8a'; ctx.fillRect(x - 17, 452, 34, 5); ctx.fillRect(x - 17, 474, 34, 5);
    ellipse(ctx, x, 442, 15, 5, '#c49a68');
  };
  barrel(66); barrel(108); if (alt) barrel(150);
  // bucket of fish
  poly(ctx, [[238, 462], [276, 462], [270, 494], [244, 494]], '#7d8fa3');
  poly(ctx, [[246, 462], [262, 442], [268, 462]], '#bcd6e4');
  poly(ctx, [[258, 462], [276, 446], [278, 462]], '#9fc3d8');
}

/* ---------------- 2. Night Market ---------------- */
function market(ctx, alt, t) {
  grad(ctx, 0, 0, 580, 512, [[0, '#1d2447'], [0.55, '#3a3266'], [1, '#5b3a63']]);
  stars(ctx, 7, 90, 240, 0.85);
  // moon (difference: full / crescent)
  glow(ctx, 492, 78, 66, 'rgba(255,240,200,.4)');
  circle(ctx, 492, 78, 30, '#f7ead0');
  circle(ctx, 480, 68, 6, '#e8d9b8'); circle(ctx, 502, 90, 4.5, '#e8d9b8');
  if (alt) circle(ctx, 510, 68, 26, '#2a2c55');
  // rooftops
  for (const [x, y, w, h, c] of [[0, 150, 120, 190, '#2c2a52'], [108, 118, 104, 222, '#332e5c'], [392, 132, 96, 208, '#2c2a52'], [478, 168, 102, 172, '#38315f']]) {
    ctx.fillStyle = c; ctx.fillRect(x, y, w, h);
    poly(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - 26]], '#232046');
  }
  windowGrid(ctx, 16, 176, 3, 4, 34, 38, 16, 20, 11, '#ffd98a', '#45406e');
  windowGrid(ctx, 126, 146, 3, 5, 30, 38, 15, 19, 23, '#ffca7a', '#45406e');
  windowGrid(ctx, 408, 160, 3, 4, 28, 38, 14, 18, 31, '#ffd98a', '#45406e');
  // string lanterns (difference: one lantern changes colour)
  const stringRow = (y0, sag, colors, seedFlip) => {
    ctx.strokeStyle = 'rgba(20,16,40,.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(290, y0 + sag * 2, 586, y0 - 8); ctx.stroke();
    colors.forEach((c, i) => {
      const k = (i + 0.5) / colors.length;
      const x = -6 + k * 592;
      const y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * (y0 + sag * 2) + k * k * (y0 - 8);
      glow(ctx, x, y + 22, 34, 'rgba(255,190,110,.35)');
      lantern(ctx, x, y + 22, 15, seedFlip && i === 2 ? (alt ? '#2ec4b6' : '#e4572e') : c);
    });
  };
  stringRow(96, 34, ['#e4572e', '#f2b134', '#e4572e', '#f2784b', '#f2b134', '#e4572e', '#f2784b'], true);
  stringRow(158, 26, ['#f2b134', '#e4572e', '#f2784b', '#f2b134', '#e4572e', '#f2b134'], false);
  // balloons (difference: the pink balloon is gone)
  line(ctx, 66, 268, 52, 214, 'rgba(255,255,255,.6)', 1.6);
  line(ctx, 66, 268, 84, 208, 'rgba(255,255,255,.6)', 1.6);
  ellipse(ctx, 50, 192, 17, 21, '#f2784b'); ellipse(ctx, 86, 186, 17, 21, '#2ec4b6');
  if (!alt) { line(ctx, 66, 268, 68, 196, 'rgba(255,255,255,.6)', 1.6); ellipse(ctx, 68, 174, 17, 21, '#ef6aa5'); }
  ellipse(ctx, 44, 184, 5, 8, 'rgba(255,255,255,.5)'); ellipse(ctx, 80, 178, 5, 8, 'rgba(255,255,255,.5)');
  // ground
  grad(ctx, 0, 430, 580, 82, [[0, '#4a3a5e'], [1, '#33284a']]);
  const r = rng(97); ctx.strokeStyle = 'rgba(255,220,180,.16)'; ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) { const x = r() * 560, y = 442 + r() * 60; ctx.beginPath(); ctx.ellipse(x, y, 20 + r() * 16, 6, 0, 0, Math.PI * 2); ctx.stroke(); }
  // left stall with awning (difference: stripes / solid purple)
  ctx.fillStyle = '#6e4a35'; ctx.fillRect(36, 356, 168, 84);
  ctx.fillStyle = '#8a5f43'; ctx.fillRect(36, 356, 168, 14);
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = alt ? '#7b4b94' : (i % 2 ? '#f6ead8' : '#d64545');
    poly(ctx, [[28 + i * 27, 316], [55 + i * 27, 316], [62 + i * 27, 352], [22 + i * 27, 352]], ctx.fillStyle);
  }
  line(ctx, 44, 352, 44, 440, '#54382a', 6); line(ctx, 196, 352, 196, 440, '#54382a', 6);
  // fruit piles on the stall
  for (const [cx, c] of [[72, '#f28c28'], [122, '#d64545'], [168, '#a8c256']]) {
    for (const [dx, dy] of [[-16, 0], [0, 0], [16, 0], [-8, -13], [8, -13], [0, -25]]) circle(ctx, cx + dx, 348 + dy, 10, c);
    ellipse(ctx, cx, 318, 6, 3, '#5d8a4a', -0.5);
  }
  ctx.fillStyle = '#54382a'; ctx.fillRect(52, 386, 136, 8);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = ['#f2b134', '#e4572e', '#2ec4b6', '#ef6aa5', '#a8c256'][i]; rr(ctx, 58 + i * 27, 402, 20, 26, 3); ctx.fill(); }
  // centre food cart with steamer stack (difference: top steamer missing)
  ctx.fillStyle = '#7a4a3a'; rr(ctx, 252, 384, 156, 58, 8); ctx.fill();
  circle(ctx, 282, 452, 17, '#3a2c44'); circle(ctx, 282, 452, 7, '#c9b8a3');
  circle(ctx, 380, 452, 17, '#3a2c44'); circle(ctx, 380, 452, 7, '#c9b8a3');
  ctx.fillStyle = '#f2b134'; rr(ctx, 252, 384, 156, 12, 6); ctx.fill();
  const steamer = (y) => {
    ctx.fillStyle = '#d9b380'; rr(ctx, 296, y, 68, 24, 8); ctx.fill();
    ctx.strokeStyle = '#a97e4f'; ctx.lineWidth = 2; ctx.strokeRect(296, y + 4, 68, 16);
    line(ctx, 304, y + 12, 356, y + 12, '#a97e4f', 2);
  };
  steamer(360); steamer(336); if (!alt) steamer(312);
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const steamY = alt ? 330 : 306;
  for (const dx of [-14, 4, 20]) {
    ctx.beginPath(); ctx.moveTo(330 + dx, steamY);
    ctx.quadraticCurveTo(322 + dx, steamY - 14, 332 + dx, steamY - 26); ctx.stroke();
  }
  // bowls and hanging sign on the cart
  for (const x of [268, 388]) { poly(ctx, [[x - 14, 372], [x + 14, 372], [x + 8, 386], [x - 8, 386]], '#e8f0f2'); ellipse(ctx, x, 372, 14, 4, '#f2784b'); }
  line(ctx, 262, 300, 398, 300, '#54382a', 5);
  line(ctx, 262, 300, 262, 384, '#54382a', 5); line(ctx, 398, 300, 398, 384, '#54382a', 5);
  lantern(ctx, 262, 330, 13, '#f2b134'); lantern(ctx, 398, 330, 13, '#e4572e');
  // right stall: fabrics
  ctx.fillStyle = '#5e4034'; ctx.fillRect(436, 366, 128, 74);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = ['#2ec4b6', '#ef6aa5', '#f2b134', '#7b4b94', '#e4572e'][i];
    poly(ctx, [[442 + i * 25, 322], [464 + i * 25, 322], [460 + i * 25, 392], [446 + i * 25, 392]], ctx.fillStyle);
  }
  line(ctx, 436, 320, 568, 320, '#54382a', 5);
  // cat on a crate (difference: cat gone)
  ctx.fillStyle = '#8a5f43'; ctx.fillRect(448, 442, 62, 44);
  ctx.strokeStyle = '#65452f'; ctx.lineWidth = 3; ctx.strokeRect(448, 442, 62, 44);
  line(ctx, 448, 442, 510, 486, '#65452f', 3); line(ctx, 510, 442, 448, 486, '#65452f', 3);
  if (!alt) {
    ellipse(ctx, 478, 424, 19, 16, '#e8913a');
    circle(ctx, 478, 400, 14, '#e8913a');
    poly(ctx, [[466, 392], [470, 378], [478, 390]], '#e8913a');
    poly(ctx, [[490, 392], [486, 378], [478, 390]], '#e8913a');
    circle(ctx, 473, 400, 2, '#2b2135'); circle(ctx, 483, 400, 2, '#2b2135');
    ctx.strokeStyle = '#e8913a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(494, 434); ctx.quadraticCurveTo(518, 428, 512, 402); ctx.stroke();
    ctx.strokeStyle = '#c46a24'; ctx.lineWidth = 3;
    line(ctx, 464, 420, 492, 420, '#c46a24', 3); line(ctx, 466, 432, 490, 432, '#c46a24', 3);
  }
  // strolling figures
  const person = (x, y, coat, hat) => {
    circle(ctx, x, y - 44, 10, '#f2c094');
    poly(ctx, [[x - 13, y], [x + 13, y], [x + 8, y - 34], [x - 8, y - 34]], coat);
    ellipse(ctx, x, y - 52, 14, 4, hat); ctx.fillStyle = hat; ctx.fillRect(x - 8, y - 62, 16, 11);
    line(ctx, x - 6, y, x - 8, y + 18, '#2b2135', 6); line(ctx, x + 6, y, x + 10, y + 18, '#2b2135', 6);
  };
  person(228, 452, '#2ec4b6', '#f2b134');
  person(428, 470, '#ef6aa5', '#f6ead8');
}

/* ---------------- 3. Alpine Tea House ---------------- */
function alpine(ctx, alt, t) {
  grad(ctx, 0, 0, 580, 512, [[0, '#a8d8f0'], [0.5, '#dff2f7'], [1, '#fdf3d8']]);
  glow(ctx, 70, 66, 70, 'rgba(255,230,160,.6)'); circle(ctx, 70, 66, 26, '#ffe9a8');
  cloud(ctx, 330, 52, 0.7, 'rgba(255,255,255,.9)');
  cloud(ctx, 120, 96, 0.5, 'rgba(255,255,255,.8)');
  bird(ctx, 430, 84, 0.9, '#4a6b7a'); bird(ctx, 478, 64, 0.7, '#4a6b7a');
  // mountains (difference: the left peak loses its snowcap)
  poly(ctx, [[-20, 330], [150, 108], [320, 330]], '#7d94ad');
  poly(ctx, [[150, 108], [196, 176], [168, 196], [150, 172], [128, 198], [104, 174]], alt ? '#7d94ad' : '#ffffff');
  poly(ctx, [[190, 330], [368, 138], [540, 330]], '#68829e');
  poly(ctx, [[368, 138], [406, 196], [382, 214], [366, 192], [346, 216], [330, 194]], '#ffffff');
  poly(ctx, [[380, 330], [512, 190], [610, 330]], '#7d94ad');
  poly(ctx, [[512, 190], [540, 234], [518, 248], [506, 230], [490, 250], [478, 232]], '#ffffff');
  ctx.strokeStyle = 'rgba(70,95,120,.35)'; ctx.lineWidth = 3;
  line(ctx, 150, 200, 118, 300, 'rgba(70,95,120,.3)', 3);
  line(ctx, 368, 220, 336, 316, 'rgba(70,95,120,.3)', 3);
  // cable car (difference: cabin colour)
  line(ctx, 300, 150, 560, 96, 'rgba(60,70,85,.75)', 2.5);
  line(ctx, 300, 162, 560, 108, 'rgba(60,70,85,.5)', 2);
  line(ctx, 402, 132, 402, 162, '#3c4655', 4);
  ctx.fillStyle = alt ? '#2e86ab' : '#d64545'; rr(ctx, 376, 162, 52, 42, 9); ctx.fill();
  ctx.fillStyle = '#dff2f7'; rr(ctx, 383, 170, 16, 18, 3); ctx.fill(); rr(ctx, 405, 170, 16, 18, 3); ctx.fill();
  ctx.fillStyle = '#3c4655'; ctx.fillRect(372, 156, 60, 8);
  // pine slopes
  poly(ctx, [[0, 512], [0, 330], [200, 300], [400, 336], [580, 318], [580, 512]], '#5d8a5e');
  const r = rng(53);
  for (let i = 0; i < 26; i++) {
    const x = r() * 580, y = 330 + r() * 60;
    if (x > 150 && x < 320 && y > 330) continue;
    pine(ctx, x, y + 26, 34 + r() * 30, '#5a4230', i % 2 ? '#3e6b4a' : '#4a7a54', r() > 0.6);
  }
  // lake
  grad(ctx, 300, 408, 280, 104, [[0, '#7fc4d8'], [1, '#4a96b8']]);
  ellipse(ctx, 440, 408, 150, 14, '#8fd0e2');
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2;
  const rw = rng(61);
  for (let i = 0; i < 22; i++) {
    const x = 316 + rw() * 240, y = 424 + rw() * 74, w = 14 + rw() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 3, x + w, y); ctx.stroke();
  }
  // tea house cabin (difference: round window lit / dark)
  ctx.fillStyle = '#8a5f43'; ctx.fillRect(168, 330, 140, 88);
  ctx.strokeStyle = 'rgba(90,55,30,.5)'; ctx.lineWidth = 2;
  for (let y = 346; y < 418; y += 16) line(ctx, 168, y, 308, y, 'rgba(90,55,30,.45)', 2);
  poly(ctx, [[152, 334], [324, 334], [282, 286], [194, 286]], '#6e4a35');
  poly(ctx, [[152, 334], [324, 334], [312, 322], [164, 322]], '#ffffff');
  ctx.fillStyle = '#7a7f88'; ctx.fillRect(196, 262, 20, 34);
  // chimney smoke (difference: three puffs / one)
  const puff = (x, y, rad, a) => { ctx.globalAlpha = a; circle(ctx, x, y, rad, '#ffffff'); ctx.globalAlpha = 1; };
  puff(206, 248, 10, 0.85);
  if (!alt) { puff(196, 226, 13, 0.7); puff(182, 200, 16, 0.5); }
  circle(ctx, 238, 356, 17, alt ? '#4a5a66' : '#ffd98a');
  ctx.strokeStyle = '#5a4230'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(238, 356, 17, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 221, 356, 255, 356, '#5a4230', 3); line(ctx, 238, 339, 238, 373, '#5a4230', 3);
  ctx.fillStyle = '#5a4230'; rr(ctx, 272, 360, 26, 58, 10); ctx.fill();
  circle(ctx, 292, 390, 3, '#f2b134');
  ctx.fillStyle = '#ffe9b8'; ctx.fillRect(182, 382, 30, 26);
  ctx.strokeStyle = '#5a4230'; ctx.lineWidth = 3; ctx.strokeRect(182, 382, 30, 26);
  // porch, lanterns, wood pile, path
  ctx.fillStyle = '#a9714b'; ctx.fillRect(158, 418, 164, 10);
  lantern(ctx, 176, 356, 11, '#e4572e'); lantern(ctx, 304, 356, 11, '#f2b134');
  for (let i = 0; i < 6; i++) {
    const x = 128 + (i % 3) * 17, y = 404 - Math.floor(i / 3) * 15;
    circle(ctx, x, y, 8, '#c49a68'); circle(ctx, x, y, 4, '#a97e4f');
  }
  poly(ctx, [[282, 512], [330, 512], [302, 428], [282, 428]], '#d9c9a3');
  // prominent snowy pine (difference: snow on its branches)
  pine(ctx, 78, 478, 150, '#5a4230', '#3e6b4a', !alt);
  pine(ctx, 126, 486, 104, '#5a4230', '#4a7a54', true);
  // boat on the lake (difference: plain / striped sail)
  const bob = Math.sin(t * 1.2 + 1) * 1.6;
  line(ctx, 372, 420 + bob, 372, 478 + bob, '#6b4a2f', 4);
  poly(ctx, [[378, 426 + bob], [378, 472 + bob], [414, 472 + bob]], '#fff8ea');
  if (alt) { poly(ctx, [[378, 442 + bob], [378, 456 + bob], [400, 456 + bob]], '#e4572e'); }
  poly(ctx, [[366, 434 + bob], [366, 472 + bob], [338, 472 + bob]], '#fdeeda');
  poly(ctx, [[330, 476 + bob], [422, 476 + bob], [406, 494 + bob], [346, 494 + bob]], '#8a5a3b');
  // grassy bank the deer stands on
  ellipse(ctx, 486, 492, 96, 24, '#5d8a5e');
  ellipse(ctx, 486, 486, 96, 20, '#6b9a68');
  // deer (difference: antlers)
  ellipse(ctx, 482, 448, 34, 20, '#b07a4e');
  line(ctx, 506, 438, 522, 408, '#b07a4e', 13);
  ellipse(ctx, 528, 402, 13, 9, '#b07a4e', -0.4);
  circle(ctx, 538, 406, 3.4, '#3a2a20'); circle(ctx, 526, 398, 2.4, '#2b2135');
  poly(ctx, [[516, 394], [510, 380], [522, 388]], '#b07a4e');
  if (!alt) {
    ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(520, 392); ctx.quadraticCurveTo(512, 368, 500, 360); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(514, 376); ctx.lineTo(502, 372); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(508, 366); ctx.lineTo(498, 354); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(530, 390); ctx.quadraticCurveTo(530, 366, 540, 356); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(532, 372); ctx.lineTo(544, 366); ctx.stroke();
  }
  for (const [x, y] of [[462, 486], [478, 488], [498, 488], [512, 486]]) line(ctx, x, 462, x, y, '#9a6a42', 6);
  poly(ctx, [[450, 436], [436, 424], [452, 452]], '#ffffff');
  circle(ctx, 474, 442, 4, 'rgba(255,255,255,.8)'); circle(ctx, 492, 452, 3.4, 'rgba(255,255,255,.8)');
  // foreground flowers and grass tufts
  const rf = rng(71);
  for (let i = 0; i < 40; i++) {
    const x = rf() * 330, y = 452 + rf() * 54;
    circle(ctx, x, y, 3, ['#ef6aa5', '#f2b134', '#ffffff', '#e4572e'][i % 4]);
  }
}

/* ---------------- 4. Observatory Garden ---------------- */
function observatory(ctx, alt, t) {
  grad(ctx, 0, 0, 580, 512, [[0, '#141b3d'], [0.55, '#2c2a5e'], [1, '#4a3266']]);
  stars(ctx, 19, 150, 330, 0.95);
  // constellation (difference: an extra bright star joins it)
  const cons = [[66, 120], [104, 88], [146, 104], [178, 70]];
  ctx.strokeStyle = 'rgba(190,210,255,.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); cons.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  for (const [x, y] of cons) { glow(ctx, x, y, 13, 'rgba(200,220,255,.7)'); circle(ctx, x, y, 3.2, '#ffffff'); }
  if (alt) {
    line(ctx, 146, 104, 150, 148, 'rgba(190,210,255,.55)', 1.6);
    glow(ctx, 150, 152, 17, 'rgba(255,220,160,.85)'); circle(ctx, 150, 152, 4.4, '#ffe9b8');
  }
  // ringed planet (difference: the ring)
  glow(ctx, 468, 92, 62, 'rgba(180,160,255,.4)');
  circle(ctx, 468, 92, 27, '#c9a8e8');
  ellipse(ctx, 458, 84, 12, 7, '#b28fd8', -0.4); ellipse(ctx, 480, 102, 10, 6, '#d8c2f2', -0.4);
  if (!alt) {
    ctx.strokeStyle = '#f2d492'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(468, 92, 48, 13, -0.28, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(242,212,146,.45)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(468, 92, 58, 16, -0.28, 0, Math.PI * 2); ctx.stroke();
  }
  circle(ctx, 540, 168, 9, '#e8e4d8'); circle(ctx, 536, 164, 2.4, '#c9c2ae');
  // distant hills and pines
  poly(ctx, [[0, 380], [120, 318], [260, 362], [420, 322], [580, 366], [580, 512], [0, 512]], '#26355e');
  for (const [x, y, h] of [[36, 392, 92], [78, 402, 70], [516, 396, 96], [552, 406, 72]]) pine(ctx, x, y, h, '#2c2138', '#1f3a44', false);
  // observatory building
  ctx.fillStyle = '#e8e0d0'; ctx.fillRect(196, 300, 188, 132);
  ctx.fillStyle = '#d8cbb2'; ctx.fillRect(196, 300, 188, 14);
  windowGrid(ctx, 214, 330, 2, 2, 34, 44, 18, 24, 43, '#ffd98a', '#5a6a86');
  windowGrid(ctx, 322, 330, 2, 2, 34, 44, 18, 24, 47, '#ffd98a', '#5a6a86');
  // round window (difference: lit / dark)
  circle(ctx, 290, 382, 17, alt ? '#43536e' : '#ffe2a0');
  ctx.strokeStyle = '#8a7a5e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(290, 382, 17, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 273, 382, 307, 382, '#8a7a5e', 3); line(ctx, 290, 365, 290, 399, '#8a7a5e', 3);
  ctx.fillStyle = '#5e4a6e'; rr(ctx, 272, 404, 36, 28, 12); ctx.fill();
  // dome with slit and telescope (difference: tube colour and reach)
  ctx.beginPath(); ctx.arc(290, 300, 96, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#9fb4c9'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,90,115,.5)'; ctx.lineWidth = 2;
  for (const k of [-60, -30, 0, 30, 60]) {
    ctx.beginPath(); ctx.arc(290, 300, 96, Math.PI + (k + 90) * Math.PI / 360, Math.PI + (k + 90) * Math.PI / 360); ctx.stroke();
    line(ctx, 290 + k * 0.98, 300 - Math.sqrt(96 * 96 - k * k), 290 + k * 0.98, 300, 'rgba(70,90,115,.35)', 2);
  }
  poly(ctx, [[322, 300], [356, 300], [330, 212], [306, 212]], '#2c2a5e');
  ctx.save();
  ctx.translate(322, 262); ctx.rotate(0.72);
  ctx.fillStyle = alt ? '#2e86ab' : '#c9962e';
  rr(ctx, -13, alt ? -66 : -88, 26, alt ? 78 : 100, 9); ctx.fill();
  ctx.fillStyle = alt ? '#57a8c9' : '#e8bc5e'; rr(ctx, -16, alt ? -72 : -94, 32, 14, 5); ctx.fill();
  ctx.fillStyle = '#3a3a55'; rr(ctx, -8, 10, 16, 20, 4); ctx.fill();
  ctx.restore();
  circle(ctx, 322, 272, 13, '#5e4a6e');
  // flag on the dome (difference: pennant gone)
  line(ctx, 290, 204, 290, 160, '#d8cbb2', 3.4);
  if (!alt) poly(ctx, [[290, 160], [326, 168], [290, 178]], '#8e5bb5');
  circle(ctx, 290, 158, 4, '#f2d492');
  // greenhouse (difference: flower colour inside)
  ctx.fillStyle = 'rgba(160,220,215,.28)'; rr(ctx, 44, 368, 132, 84, 8); ctx.fill();
  poly(ctx, [[38, 372], [182, 372], [150, 330], [70, 330]], 'rgba(160,220,215,.4)');
  ctx.strokeStyle = '#7fb8b0'; ctx.lineWidth = 3;
  ctx.strokeRect(44, 368, 132, 84);
  line(ctx, 110, 330, 110, 452, '#7fb8b0', 3);
  line(ctx, 70, 330, 70, 452, '#7fb8b0', 2); line(ctx, 150, 330, 150, 452, '#7fb8b0', 2);
  const flower = alt ? '#ffffff' : '#ef6aa5';
  const rf = rng(83);
  for (let i = 0; i < 16; i++) {
    const x = 56 + rf() * 108, y = 404 + rf() * 38;
    line(ctx, x, y + 10, x, y, '#3e7a54', 2.4);
    circle(ctx, x, y, 5.5, flower); circle(ctx, x, y, 2.2, '#f2b134');
  }
  ellipse(ctx, 110, 448, 58, 8, '#2e5a44');
  // owl on a branch (difference: owl gone)
  ctx.strokeStyle = '#3a2c44'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(580, 292); ctx.quadraticCurveTo(530, 272, 486, 282); ctx.stroke();
  for (const [x, y] of [[540, 268], [562, 282], [522, 258]]) ellipse(ctx, x, y, 15, 8, '#2e5a4e', 0.5);
  if (!alt) {
    ellipse(ctx, 508, 252, 17, 21, '#8a6a4e');
    ellipse(ctx, 508, 258, 11, 14, '#d9c2a3');
    circle(ctx, 501, 242, 6.4, '#ffffff'); circle(ctx, 515, 242, 6.4, '#ffffff');
    circle(ctx, 501, 242, 3, '#2b2135'); circle(ctx, 515, 242, 3, '#2b2135');
    poly(ctx, [[504, 250], [512, 250], [508, 256]], '#f2a541');
    poly(ctx, [[494, 234], [490, 222], [502, 230]], '#8a6a4e');
    poly(ctx, [[522, 234], [526, 222], [514, 230]], '#8a6a4e');
  }
  // garden ground, path, lamps
  grad(ctx, 0, 432, 580, 80, [[0, '#2e4a4e'], [1, '#1f3640']]);
  poly(ctx, [[262, 512], [322, 512], [300, 432], [282, 432]], '#8a7a68');
  for (const x of [222, 362]) {
    line(ctx, x, 452, x, 410, '#2b2135', 5);
    glow(ctx, x, 402, 30, 'rgba(255,220,150,.55)');
    lantern(ctx, x, 402, 12, '#ffd98a');
  }
  const rg = rng(89);
  for (let i = 0; i < 34; i++) {
    const x = rg() * 580, y = 452 + rg() * 52;
    if (x > 258 && x < 326) continue;
    circle(ctx, x, y, 3, ['#b28fd8', '#ef6aa5', '#f2d492', '#ffffff'][i % 4]);
  }
  // fountain (difference: the tall jet)
  ellipse(ctx, 462, 472, 56, 15, '#5e7a94');
  ellipse(ctx, 462, 466, 56, 15, '#7fc4d8');
  ctx.fillStyle = '#8aa4ba'; ctx.fillRect(452, 424, 20, 44);
  ellipse(ctx, 462, 424, 30, 9, '#a8c2d8');
  ctx.strokeStyle = 'rgba(190,230,250,.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  if (!alt) {
    for (const dx of [-34, -16, 0, 16, 34]) {
      ctx.beginPath(); ctx.moveTo(462, 418);
      ctx.quadraticCurveTo(462 + dx * 0.4, 366, 462 + dx, 462); ctx.stroke();
    }
    circle(ctx, 462, 404, 5, '#dff2fb');
  } else {
    for (const dx of [-20, 0, 20]) {
      ctx.beginPath(); ctx.moveTo(462, 418);
      ctx.quadraticCurveTo(462 + dx * 0.4, 398, 462 + dx, 460); ctx.stroke();
    }
  }
}

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor Dawn', tagline: 'Gulls, sails and a lighthouse', time: 120, radius: 44, paint: harbor,
    diffs: [
      { x: 452, y: 96, label: 'the sun shrank and blushed' },
      { x: 300, y: 94, label: 'a gull slipped away' },
      { x: 182, y: 252, label: 'the sailboat lost its flag' },
      { x: 505, y: 182, label: 'the lighthouse lamp went dark' },
      { x: 150, y: 466, label: 'a third barrel rolled in' },
    ],
  },
  {
    id: 'market', name: 'Night Market', tagline: 'Lanterns, steam and one cat', time: 110, radius: 38, paint: market,
    diffs: [
      { x: 492, y: 78, label: 'the moon turned crescent' },
      { x: 205, y: 148, label: 'a lantern changed colour' },
      { x: 68, y: 174, label: 'the pink balloon floated off' },
      { x: 120, y: 334, label: 'the awning lost its stripes' },
      { x: 330, y: 324, label: 'a steamer basket vanished' },
      { x: 478, y: 408, label: 'the cat left its crate' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Tea House', tagline: 'Snow, smoke and a shy deer', time: 100, radius: 34, paint: alpine,
    diffs: [
      { x: 150, y: 150, label: 'a peak lost its snowcap' },
      { x: 402, y: 183, label: 'the cable car changed colour' },
      { x: 190, y: 214, label: 'chimney smoke thinned out' },
      { x: 238, y: 356, label: 'the round window went dark' },
      { x: 78, y: 372, label: 'snow slid off the big pine' },
      { x: 392, y: 449, label: 'the sail gained a stripe' },
      { x: 518, y: 374, label: 'the deer shed its antlers' },
    ],
  },
  {
    id: 'observatory', name: 'Observatory Garden', tagline: 'Stars, rings and one owl', time: 90, radius: 30, paint: observatory,
    diffs: [
      { x: 150, y: 152, label: 'a new star joined the constellation' },
      { x: 468, y: 92, label: 'the planet lost its ring' },
      { x: 308, y: 169, label: 'the dome pennant is gone' },
      { x: 368, y: 206, label: 'the telescope changed' },
      { x: 508, y: 248, label: 'the owl flew off' },
      { x: 110, y: 420, label: 'greenhouse flowers turned white' },
      { x: 290, y: 382, label: 'the round window went dark' },
      { x: 462, y: 392, label: 'the fountain jet sank' },
    ],
  },
];
