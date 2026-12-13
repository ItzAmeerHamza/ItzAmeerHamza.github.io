// A tiny pixel-art engine: draws the workstation scene at 200×120, then
// post-processes it into the graphics style of each era (1-bit phosphor,
// VGA dithering, neural, latent). Level changes run a "diffusion" denoise.

export const W = 200;
export const H = 120;

export const ERAS = {
  1: { key: 'phosphor', year: '1984', name: '1-BIT PHOSPHOR', ink: '#7dff9a' },
  2: { key: 'vga', year: '1992', name: 'VGA 16-COLOR', ink: '#ffff55' },
  3: { key: 'neural', year: '2023', name: 'NEURAL RENDER', ink: '#c4b5fd' },
  4: { key: 'latent', year: 'NOW', name: 'LATENT SPACE', ink: '#67e8f9' },
};

/* ───────────── 3×5 pixel font ───────────── */
const FONT = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110',
  E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101',
  I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111',
  M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100',
  Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101',
  Y: '101101010010010', Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110',
  4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010',
  8: '111101111101111', 9: '111101111001110',
  ' ': '000000000000000', '/': '001001010100100', _: '000000000000111', '>': '100010001010100',
  '.': '000000000000010', ':': '000010000010000', '?': '110001010000010', '-': '000000111000000',
  '!': '010010010000010',
};

/* ───────────── colour + primitives ───────────── */
const rgb = (c, a) => (a == null ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a})`);
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
const lerp2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function R(g, x, y, w, h, c) {
  g.fillStyle = typeof c === 'string' ? c : rgb(c);
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
const P = (g, x, y, c) => R(g, x, y, 1, 1, c);

function line(g, x0, y0, x1, y1, c, th = 1) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  g.fillStyle = rgb(c);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  const o = th >> 1;
  for (;;) {
    g.fillRect(x0 - o, y0 - o, th, th);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

function disc(g, cx, cy, r, c, clip) {
  for (let y = -r; y <= r; y++) {
    const w = Math.round(Math.sqrt(r * r - y * y));
    let x0 = cx - w, x1 = cx + w;
    const yy = cy + y;
    if (clip) {
      if (yy < clip.y || yy >= clip.y + clip.h) continue;
      x0 = Math.max(x0, clip.x); x1 = Math.min(x1, clip.x + clip.w - 1);
      if (x1 < x0) continue;
    }
    R(g, x0, yy, x1 - x0 + 1, 1, c);
  }
}

export function text(g, str, x, y, c) {
  g.fillStyle = typeof c === 'string' ? c : rgb(c);
  let cx = x;
  for (const ch of String(str).toUpperCase()) {
    const glyph = FONT[ch] || FONT[' '];
    for (let i = 0; i < 15; i++) if (glyph[i] === '1') g.fillRect(cx + (i % 3), y + ((i / 3) | 0), 1, 1);
    cx += 4;
  }
  return cx - x;
}

// Two-bone IK: returns the elbow position (bending downwards).
function elbow(s, t, a, b) {
  const dx = t[0] - s[0], dy = t[1] - s[1];
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(a - b) + 0.01), a + b - 0.01);
  const base = Math.atan2(dy, dx);
  const ang = Math.acos((a * a + d * d - b * b) / (2 * a * d));
  const e1 = [s[0] + a * Math.cos(base + ang), s[1] + a * Math.sin(base + ang)];
  const e2 = [s[0] + a * Math.cos(base - ang), s[1] + a * Math.sin(base - ang)];
  return e1[1] > e2[1] ? e1 : e2;
}

/* ───────────── time of day per level ───────────── */
const TOD = {
  1: { top: [127, 184, 255], bot: [255, 207, 158], sun: [255, 224, 138], sunAt: [16, 42], city: [70, 84, 120], wall: [44, 50, 74], beam: 0.1 },
  2: { top: [61, 139, 253], bot: [169, 219, 255], sun: [255, 246, 200], sunAt: [36, 18], city: [64, 80, 112], wall: [48, 54, 78], beam: 0.12 },
  3: { top: [75, 47, 127], bot: [255, 143, 94], sun: [255, 122, 69], sunAt: [42, 44], city: [28, 26, 48], wall: [36, 34, 60], beam: 0.06 },
  4: { top: [7, 11, 29], bot: [35, 38, 92], sun: [238, 240, 255], sunAt: [40, 19], city: [16, 18, 36], wall: [22, 24, 42], beam: 0 },
};
const HOODIE = { 1: [120, 165, 230], 2: [215, 140, 70], 3: [88, 70, 150], 4: [88, 70, 150] };
const SKIN = [201, 142, 102];
const SKIN_D = [170, 112, 80];
const HAIR = [34, 28, 30];

/* ───────────── the monitor contents ───────────── */
function screen(g, s, L, t) {
  const { x, y, w, h } = s;
  if (L === 1 && t % 12 >= 6) {
    // 2021: no AI pair-programmer, so half the day is spent in Q&A threads.
    R(g, x, y, w, h, [235, 235, 228]);
    R(g, x, y, w, 2, [244, 128, 36]);
    const thread = Math.floor(t / 12);
    for (let a = 0; a < 2; a++) {
      const ay = y + 4 + a * 7;
      P(g, x + 2, ay, [120, 120, 120]); R(g, x + 1, ay + 1, 3, 1, [120, 120, 120]);
      if (a === 1) { P(g, x + 2, ay + 3, [40, 160, 70]); P(g, x + 3, ay + 4, [40, 160, 70]); P(g, x + 4, ay + 3, [40, 160, 70]); P(g, x + 5, ay + 2, [40, 160, 70]); }
      for (let k = 0; k < 3; k++) {
        R(g, x + 7, ay + k * 2, Math.min(w - 9, 6 + Math.floor(hash(thread * 9 + a * 3 + k) * 14)), 1, a === 0 && k === 0 ? [30, 80, 160] : [90, 90, 90]);
      }
    }
    const sy = y + h - 3;
    R(g, x + 1, sy, w - 2, 2, [210, 210, 205]);
    if ((t * 2) % 2 < 1) R(g, x + 2, sy, 1, 2, [30, 30, 30]);
  } else if (L === 1) {
    R(g, x, y, w, h, [6, 18, 10]);
    const scroll = Math.floor(t * 2.2);
    const rows = Math.floor((h - 3) / 3);
    for (let i = 0; i < rows; i++) {
      const j = i + scroll;
      const indent = Math.floor(hash(j * 7) * 3) * 2;
      const len = Math.min(4 + Math.floor(hash(j) * 16), w - 4 - indent);
      R(g, x + 2 + indent, y + 2 + i * 3, len, 1, hash(j * 3) > 0.7 ? [180, 255, 190] : [70, 200, 100]);
    }
    if ((t * 2) % 2 < 1) R(g, x + 2, y + 2 + rows * 3 - 1, 2, 2, [180, 255, 190]);
  } else if (L === 2) {
    R(g, x, y, w, h, [0, 0, 120]);
    R(g, x, y, w, 4, [170, 170, 170]);
    R(g, x + 1, y + 1, 10, 2, [0, 0, 170]);
    R(g, x + w - 4, y + 1, 3, 2, [255, 255, 255]);
    const n = 7;
    for (let i = 0; i < n; i++) {
      const bh = Math.round((0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i * 0.8))) * (h - 10));
      R(g, x + 3 + i * Math.floor((w - 6) / n), y + h - 2 - bh, 3, bh, i % 2 ? [85, 255, 255] : [255, 255, 85]);
    }
    R(g, x + 2, y + h - 2, w - 4, 1, [170, 170, 170]);
  } else if (L === 3) {
    R(g, x, y, w, h, [12, 8, 28]);
    const layers = [3, 4, 4, 2];
    const pts = layers.map((n, li) =>
      Array.from({ length: n }, (_, k) => [
        x + 5 + Math.round((li * (w - 10)) / (layers.length - 1)),
        y + Math.round(((k + 1) * h) / (n + 1)),
      ])
    );
    let e = 0;
    for (let li = 0; li < pts.length - 1; li++) {
      for (const a of pts[li]) {
        for (const b of pts[li + 1]) {
          line(g, a[0], a[1], b[0], b[1], [52, 40, 96]);
          const k = (t * 0.6 + hash(e++)) % 1;
          P(g, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, [220, 190, 255]);
        }
      }
    }
    const cols = [[52, 211, 153], [56, 189, 248], [167, 139, 250], [245, 165, 36]];
    pts.forEach((layer, li) => layer.forEach(([px, py]) => R(g, px - 1, py - 1, 3, 3, cols[li])));
  } else {
    R(g, x, y, w, h, [10, 8, 24]);
    const msg = '> NEXT LEVEL';
    const shown = Math.min(msg.length, Math.floor((t % 7) * 4));
    text(g, msg.slice(0, shown), x + 3, y + 4, [103, 232, 249]);
    if ((t * 2) % 2 < 1) R(g, x + 3 + shown * 4, y + 4, 3, 5, [103, 232, 249]);
    // tokens streaming
    for (let i = 0; i < 4; i++) {
      for (let k = 0; k < 9; k++) {
        const v = hash(i * 31 + k + Math.floor(t * 3));
        if (v > 0.35) R(g, x + 3 + k * 6, y + 14 + i * 4, 2 + Math.floor(v * 3), 2, v > 0.85 ? [196, 181, 253] : [70, 60, 120]);
      }
    }
    const p = (t % 5) / 5;
    R(g, x + 3, y + h - 5, w - 6, 2, [40, 36, 70]);
    R(g, x + 3, y + h - 5, Math.round((w - 6) * p), 2, [103, 232, 249]);
  }
}

/* ───────────── the scene ───────────── */
function drawScene(g, t, L) {
  const tod = TOD[L];

  // wall + floor
  R(g, 0, 0, W, 96, tod.wall);
  for (let x = 0; x < W; x += 8) R(g, x, 0, 1, 94, mix(tod.wall, [0, 0, 0], 0.12));
  R(g, 0, 93, W, 3, mix(tod.wall, [0, 0, 0], 0.35));
  R(g, 0, 96, W, 24, [24, 26, 38]);
  for (let i = 0; i < 6; i++) R(g, ((i * 37) % W), 100 + (i % 3) * 6, 30, 1, [32, 35, 50]);

  // window: sky, sun/moon, stars, skyline
  const win = { x: 8, y: 10, w: 42, h: 40 };
  for (let r = 0; r < win.h; r++) R(g, win.x, win.y + r, win.w, 1, mix(tod.top, tod.bot, r / (win.h - 1)));
  if (L >= 3) {
    for (let i = 0; i < 12; i++) {
      const sx = win.x + 2 + Math.floor(hash(i) * (win.w - 4));
      const sy = win.y + 2 + Math.floor(hash(i + 50) * 20);
      if (L === 4 ? hash(i + Math.floor(t * 1.5)) > 0.2 : i % 3 === 0) P(g, sx, sy, [255, 255, 255]);
    }
  }
  disc(g, win.x + tod.sunAt[0], win.y + tod.sunAt[1], L === 4 ? 4 : 5, tod.sun, win);
  if (L === 4) disc(g, win.x + tod.sunAt[0] + 2, win.y + tod.sunAt[1] - 1, 3, tod.top, win);
  const bld = [[0, 12], [5, 18], [9, 10], [14, 23], [19, 15], [24, 27], [30, 12], [34, 19], [38, 9]];
  bld.forEach(([ox, bh], i) => {
    const bw = (i + 1 < bld.length ? bld[i + 1][0] : win.w) - ox;
    R(g, win.x + ox, win.y + win.h - bh, bw, bh, tod.city);
    if (L >= 3) {
      for (let k = 0; k < 4; k++) {
        if (hash(i * 9 + k) > 0.45) {
          P(g, win.x + ox + 1 + Math.floor(hash(i + k * 3) * (bw - 2)), win.y + win.h - bh + 2 + k * 3, [255, 212, 121]);
        }
      }
    }
  });
  const frame = [92, 100, 128];
  R(g, win.x - 2, win.y - 2, win.w + 4, 2, frame);
  R(g, win.x - 2, win.y + win.h, win.w + 4, 3, frame);
  R(g, win.x - 2, win.y, 2, win.h, frame);
  R(g, win.x + win.w, win.y, 2, win.h, frame);
  R(g, win.x + 20, win.y, 1, win.h, frame);
  R(g, win.x, win.y + 19, win.w, 1, frame);

  // sunbeam across the room
  if (tod.beam) {
    g.fillStyle = rgb(tod.sun, tod.beam);
    g.beginPath();
    g.moveTo(win.x, win.y + win.h); g.lineTo(win.x + win.w, win.y + win.h);
    g.lineTo(win.x + win.w + 60, 120); g.lineTo(win.x + 30, 120);
    g.fill();
  }

  // level plaque with an XP bar
  R(g, 56, 12, 22, 16, [24, 28, 42]);
  R(g, 56, 12, 22, 1, [92, 100, 128]);
  text(g, `LV${L}`, 59, 15, [120, 255, 150]);
  R(g, 59, 23, 16, 2, [40, 46, 64]);
  R(g, 59, 23, 4 * L, 2, [120, 255, 150]);

  // shelf: books, trophy, plant
  R(g, 104, 24, 50, 2, [107, 79, 58]);
  R(g, 106, 26, 1, 3, [80, 58, 42]); R(g, 150, 26, 1, 3, [80, 58, 42]);
  [[106, 3, 10, [200, 70, 70]], [109, 2, 12, [70, 120, 200]], [111, 3, 9, [230, 190, 80]], [114, 2, 11, [90, 170, 110]], [117, 3, 10, [160, 100, 190]]]
    .forEach(([bx, bw, bh, c]) => R(g, bx, 24 - bh, bw, bh, c));
  R(g, 121, 21, 8, 3, [210, 200, 170]); // lying book
  if (L >= 2) { disc(g, 134, 19, 3, [80, 150, 220]); R(g, 133, 22, 3, 2, [120, 100, 80]); }
  if (L >= 3) { R(g, 141, 17, 5, 3, [250, 204, 21]); R(g, 142, 20, 3, 2, [250, 204, 21]); R(g, 141, 22, 5, 2, [180, 140, 20]); }
  if (L >= 4) {
    R(g, 148, 20, 4, 4, [194, 112, 61]);
    const sway = Math.round(Math.sin(t * 1.3));
    P(g, 149 + sway, 17, [74, 222, 128]); P(g, 150, 18, [74, 222, 128]); P(g, 148, 18, [74, 222, 128]);
    P(g, 151 + sway, 16, [74, 222, 128]); P(g, 147, 17, [74, 222, 128]); P(g, 150, 19, [74, 222, 128]);
  }

  // monitor glow (neural eras)
  if (L >= 3) {
    const gr = g.createRadialGradient(146, 44, 2, 146, 44, 70);
    gr.addColorStop(0, rgb(L === 4 ? [103, 232, 249] : [167, 139, 250], 0.22));
    gr.addColorStop(1, rgb([0, 0, 0], 0));
    g.fillStyle = gr;
    g.fillRect(70, 0, 130, 100);
  }

  // chair (behind the person)
  const chair = [43, 50, 67];
  R(g, 48, 44, 5, 32, chair);
  R(g, 49, 43, 3, 1, chair);
  R(g, 50, 74, 30, 3, chair);
  R(g, 63, 77, 3, 13, [30, 34, 46]);
  R(g, 52, 90, 26, 2, [30, 34, 46]);
  P(g, 52, 92, [60, 66, 84]); P(g, 64, 92, [60, 66, 84]); P(g, 77, 92, [60, 66, 84]);

  // desk
  R(g, 88, 70, 112, 3, [120, 88, 62]);
  R(g, 88, 73, 112, 1, [80, 58, 42]);
  R(g, 90, 74, 3, 22, [96, 70, 50]);
  R(g, 194, 74, 3, 22, [96, 70, 50]);
  R(g, 158, 74, 34, 12, [104, 76, 54]);
  R(g, 170, 79, 10, 1, [70, 50, 36]);

  // cat asleep under the desk
  const cat = [230, 140, 60];
  R(g, 118, 91, 12, 5, cat);
  R(g, 127, 88, 6, 5, cat);
  P(g, 127, 87, cat); P(g, (t % 5) < 0.2 ? 131 : 132, 87, cat);
  R(g, 129, 90, 2, 1, [60, 30, 10]);
  R(g, 120, 92, 3, 1, [200, 110, 40]); R(g, 124, 93, 3, 1, [200, 110, 40]);
  const sw = Math.sin(t * 2.2);
  P(g, 117, 94, cat); P(g, 116, 93 + Math.round(sw * 0.5), cat); P(g, 115, 92 + Math.round(sw), cat); P(g, 114, 91 + Math.round(sw * 1.5), cat);
  const zp = (t % 3) / 3;
  if (L >= 2) text(g, 'Z', 134 + Math.round(zp * 3), 86 - Math.round(zp * 8), mix([255, 255, 255], [24, 26, 38], zp));

  // hardware: the setup upgrades every level
  let scr;
  if (L === 1) {
    const beige = [214, 204, 176], shade = [176, 166, 140];
    R(g, 124, 38, 34, 28, beige); R(g, 156, 38, 2, 28, shade);
    R(g, 132, 66, 18, 4, shade);
    scr = { x: 128, y: 42, w: 25, h: 18 };
    R(g, 127, 41, 27, 20, [60, 58, 50]);
    R(g, 136, 62, 10, 1, [90, 86, 72]);
    P(g, 152, 63, (t % 1.5) < 1 ? [80, 255, 120] : [30, 90, 40]);
  } else if (L === 2) {
    const beige = [214, 204, 176], shade = [176, 166, 140];
    R(g, 120, 33, 40, 33, beige); R(g, 158, 33, 2, 33, shade);
    R(g, 130, 66, 20, 4, shade);
    scr = { x: 124, y: 37, w: 32, h: 24 };
    R(g, 123, 36, 34, 26, [60, 58, 50]);
    R(g, 166, 38, 16, 32, beige); R(g, 180, 38, 2, 32, shade);
    R(g, 168, 42, 11, 3, shade); R(g, 168, 47, 11, 3, shade); R(g, 170, 54, 7, 1, [60, 58, 50]);
    P(g, 169, 66, (t % 0.6) < 0.3 ? [255, 60, 60] : [120, 30, 30]);
    R(g, 122, 68, 3, 2, [190, 186, 170]);
  } else {
    R(g, 118, 28, 60, 32, [34, 41, 58]);
    scr = { x: 120, y: 30, w: 56, h: 28 };
    R(g, 146, 60, 4, 8, [44, 50, 66]); R(g, 140, 68, 16, 2, [44, 50, 66]);
    R(g, 182, 32, 15, 30, [34, 41, 58]);
    R(g, 184, 34, 11, 26, [12, 10, 26]);
    for (let i = 0; i < 6; i++) R(g, 185, 36 + i * 4, 3 + Math.floor(hash(i + Math.floor(t)) * 7), 1, L === 4 ? [103, 232, 249] : [167, 139, 250]);
    R(g, 188, 62, 3, 8, [44, 50, 66]);
  }
  screen(g, scr, L, t);

  // keyboard
  if (L <= 2) {
    R(g, 94, 67, 24, 3, [200, 190, 160]);
    for (let k = 0; k < 11; k++) P(g, 95 + k * 2, 68, [160, 150, 125]);
  } else {
    R(g, 94, 68, 24, 2, [44, 50, 66]);
    for (let k = 0; k < 12; k++) {
      const hue = L === 4 ? mix([103, 232, 249], [232, 121, 249], (Math.sin(t * 3 + k * 0.6) + 1) / 2) : [120, 110, 190];
      P(g, 95 + k * 2, 68, hue);
    }
  }

  // AI drone (level 3+)
  if (L >= 3) {
    const dx = 100 + Math.sin(t * 0.9) * 3, dy = 30 + Math.sin(t * 2.1) * 1.5;
    R(g, dx, dy, 7, 4, [60, 66, 92]);
    P(g, dx + 5, dy + 1, (Math.sin(t * 4) > -0.6) ? [196, 181, 253] : [60, 66, 92]);
    const pw = (Math.floor(t * 20) % 2) ? 4 : 2;
    R(g, dx - 2, dy - 1, pw, 1, [160, 170, 190]);
    R(g, dx + 6, dy - 1, pw, 1, [160, 170, 190]);
  }
  // holographic orb (level 4)
  if (L >= 4) {
    const ox = 170, oy = 12;
    disc(g, ox, oy, 2, [196, 181, 253]);
    for (let i = 0; i < 10; i++) {
      const a = t * 1.6 + i * 0.63;
      P(g, ox + Math.cos(a) * 7, oy + Math.sin(a) * 2, Math.sin(a) > 0 ? [103, 232, 249] : [80, 70, 150]);
    }
  }

  /* ── the person ── */
  const c = t % 14;
  const breathe = Math.sin(t * 1.6) > 0.3 ? 1 : 0;
  const tap = Math.floor(t * 8) % 2;
  const KEY_F = [99, 66 + tap], KEY_B = [107, 67 - tap];
  const GRAB = [88, 67], SIP = [79, 48];
  const UP_F = [76, 27], UP_B = [70, 28];
  let hf = KEY_F, hb = KEY_B, held = false, tilt = 0, yawn = false;
  const seg = (a, b) => ease(Math.min(1, Math.max(0, (c - a) / (b - a))));
  if (c >= 5 && c < 5.8) hf = lerp2(KEY_F, GRAB, seg(5, 5.8));
  else if (c >= 5.8 && c < 6.6) { hf = lerp2(GRAB, SIP, seg(5.8, 6.6)); held = true; }
  else if (c >= 6.6 && c < 8.4) { hf = SIP; held = true; tilt = 1; }
  else if (c >= 8.4 && c < 9.2) { hf = lerp2(SIP, GRAB, seg(8.4, 9.2)); held = true; }
  else if (c >= 9.2 && c < 9.8) hf = lerp2(GRAB, KEY_F, seg(9.2, 9.8));
  else if (c >= 12 && c < 12.6) { const k = seg(12, 12.6); hf = lerp2(KEY_F, UP_F, k); hb = lerp2(KEY_B, UP_B, k); }
  else if (c >= 12.6 && c < 13.4) { hf = UP_F; hb = UP_B; yawn = true; }
  else if (c >= 13.4) { const k = seg(13.4, 14); hf = lerp2(UP_F, KEY_F, k); hb = lerp2(UP_B, KEY_B, k); }

  const hood = HOODIE[L];
  const hoodD = mix(hood, [0, 0, 0], 0.3);
  const hoodL = mix(hood, [255, 255, 255], 0.12);

  // back arm (typing)
  const sB = [70, 55 + breathe];
  const eB = elbow(sB, hb, 14, 15);
  line(g, sB[0], sB[1], eB[0], eB[1], hoodD, 3);
  line(g, eB[0], eB[1], hb[0], hb[1], hoodD, 3);
  R(g, hb[0] - 1, hb[1] - 1, 2, 2, SKIN_D);

  // legs
  const jeans = [38, 44, 64];
  line(g, 66, 73, 91, 74, jeans, 6);
  line(g, 91, 74, 93, 91, jeans, 5);
  R(g, 90, 92, 9, 3, [232, 234, 242]); R(g, 90, 94, 9, 1, [150, 150, 160]);

  // torso
  const ty = breathe;
  R(g, 64, 50 + ty, 10, 1, hood);
  R(g, 62, 51 + ty, 14, 1, hood);
  R(g, 60, 52 + ty, 17, 22 - ty, hood);
  R(g, 60, 52 + ty, 2, 22 - ty, hoodD);
  R(g, 62, 47 + ty, 6, 5, hoodD); // hood
  P(g, 74, 53 + ty, [220, 224, 235]); P(g, 74, 55 + ty, [220, 224, 235]);

  // head
  const hx = -tilt, hy = -tilt + breathe;
  const HX = (v) => v + hx, HY = (v) => v + hy;
  R(g, HX(70), HY(46), 4, 5, SKIN_D);
  [[37, 70, 8], [38, 69, 10]].forEach(([yy, xx, ww]) => R(g, HX(xx), HY(yy), ww, 1, SKIN));
  R(g, HX(68), HY(39), 12, 7, SKIN);
  R(g, HX(69), HY(46), 10, 1, SKIN);
  R(g, HX(70), HY(47), 7, 1, SKIN);
  P(g, HX(80), HY(42), SKIN); // nose
  R(g, HX(70), HY(34), 8, 1, HAIR);
  R(g, HX(68), HY(35), 12, 2, HAIR);
  R(g, HX(67), HY(37), 13, 2, HAIR);
  R(g, HX(67), HY(39), 4, 6, HAIR);
  P(g, HX(79), HY(39), HAIR);
  R(g, HX(71), HY(41), 1, 2, SKIN_D); // ear
  // glasses
  const gl = [20, 20, 26];
  R(g, HX(75), HY(40), 4, 1, gl); R(g, HX(75), HY(42), 4, 1, gl);
  P(g, HX(75), HY(41), gl); P(g, HX(78), HY(41), gl);
  R(g, HX(72), HY(41), 3, 1, gl);
  const blink = (t % 4.3) < 0.12;
  P(g, HX(77), HY(41), blink ? SKIN : [20, 20, 26]);
  if (yawn) R(g, HX(77), HY(45), 2, 2, [90, 40, 30]);
  else P(g, HX(78), HY(45), [120, 60, 45]);
  // headphones in the AI era
  if (L >= 3) {
    R(g, HX(69), HY(33), 9, 1, [60, 60, 70]);
    R(g, HX(69), HY(39), 3, 4, L === 4 ? [103, 232, 249] : [167, 139, 250]);
  }

  // front arm (types, sips, stretches)
  const sF = [72, 54 + breathe];
  const eF = elbow(sF, hf, 14, 15);
  line(g, sF[0], sF[1], eF[0], eF[1], hoodL, 3);
  line(g, eF[0], eF[1], hf[0], hf[1], hoodL, 3);

  // mug + steam
  const mug = held ? [hf[0] + 1, hf[1] - 2] : [89, 65];
  const mugC = L === 1 ? [240, 240, 240] : L === 2 ? [255, 85, 85] : [240, 240, 248];
  R(g, mug[0], mug[1], 4, 5, mugC);
  R(g, mug[0], mug[1] + 1, 4, 1, L >= 3 ? [167, 139, 250] : [56, 189, 248]);
  P(g, mug[0] + 4, mug[1] + 2, mugC);
  for (let k = 0; k < 3; k++) {
    const ph = (t * 0.7 + k / 3) % 1;
    g.globalAlpha = (1 - ph) * 0.75;
    P(g, mug[0] + 1 + k + Math.round(Math.sin(ph * 6 + k)), mug[1] - 1 - ph * 8, [225, 228, 238]);
    g.globalAlpha = 1;
  }
  R(g, hf[0] - 1, hf[1] - 1, 2, 2, SKIN);
}

/* ───────────── post-processing: one style per era ───────────── */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const PHOSPHOR = [[4, 16, 8], [18, 74, 36], [56, 190, 88], [180, 255, 190]];
const EGA = [
  [0, 0, 0], [0, 0, 170], [0, 170, 0], [0, 170, 170], [170, 0, 0], [170, 0, 170], [170, 85, 0], [170, 170, 170],
  [85, 85, 85], [85, 85, 255], [85, 255, 85], [85, 255, 255], [255, 85, 85], [255, 85, 255], [255, 255, 85], [255, 255, 255],
];

function stylise(d, key) {
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const b = BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.47;
      if (key === 'phosphor') {
        const lum = Math.min(1, Math.max(0, ((0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255 - 0.08) * 1.7));
        const v = Math.max(0, Math.min(3, Math.round(lum * 3 + b)));
        const c = PHOSPHOR[v];
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2];
      } else if (key === 'vga') {
        const r = d[i] * 1.25 + b * 64, g = d[i + 1] * 1.25 + b * 64, bl = d[i + 2] * 1.25 + b * 64;
        let best = 0, bd = Infinity;
        for (let k = 0; k < 16; k++) {
          const e = EGA[k];
          const dd = (r - e[0]) ** 2 + (g - e[1]) ** 2 + (bl - e[2]) ** 2;
          if (dd < bd) { bd = dd; best = k; }
        }
        const c = EGA[best];
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2];
      } else if (key === 'latent') {
        const n = (Math.random() - 0.5) * 16;
        d[i] += n; d[i + 1] += n; d[i + 2] += n * 1.4;
      }
    }
  }
}

// Diffusion-style reverse process: coarse noisy blocks resolve to the image.
function denoise(d, p) {
  const src = new Uint8ClampedArray(d);
  const block = p < 0.3 ? 8 : p < 0.55 ? 4 : p < 0.8 ? 2 : 1;
  const amp = Math.pow(1 - p, 1.3) * 255;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const j = ((y - (y % block)) * W + (x - (x % block))) * 4;
      d[i] = src[j] + (Math.random() - 0.5) * amp * 2;
      d[i + 1] = src[j + 1] + (Math.random() - 0.5) * amp * 2;
      d[i + 2] = src[j + 2] + (Math.random() - 0.5) * amp * 2;
    }
  }
}

/* ───────────── the runtime ───────────── */
export function createScene(canvas, { level = 1, still = false, label = true } = {}) {
  const out = canvas.getContext && canvas.getContext('2d');
  if (!out) return { setLevel() {}, destroy() {} };
  canvas.width = W;
  canvas.height = H;
  const buf = document.createElement('canvas');
  buf.width = W;
  buf.height = H;
  const g = buf.getContext('2d', { willReadFrequently: true });

  let L = level;
  let trans = -1;
  let raf = 0;
  let last = 0;
  let onScreen = true;
  const t0 = performance.now() - 2000;

  function frame(now) {
    const t = still ? 2 : (now - t0) / 1000;
    drawScene(g, t, L);
    const img = g.getImageData(0, 0, W, H);
    let p = 1;
    if (trans >= 0) {
      p = Math.min(1, (now - trans) / 1300);
      if (p >= 1) trans = -1;
      else denoise(img.data, p);
    }
    stylise(img.data, ERAS[L].key);
    out.putImageData(img, 0, 0);

    if (label) {
      const era = ERAS[L];
      const tag = p < 1 ? `DENOISE ${String(Math.round(p * 50)).padStart(2, '0')}/50` : `${era.year} ${era.name}`;
      const w = tag.length * 4 + 3;
      out.fillStyle = 'rgba(0,0,0,0.75)';
      out.fillRect(2, H - 10, w, 8);
      text(out, tag, 4, H - 8, p < 1 ? '#ffffff' : era.ink);
    }
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!onScreen || document.hidden) return;
    if (trans < 0 && now - last < 1000 / 20) return;
    last = now;
    frame(now);
  }

  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; });
  io.observe(canvas);

  if (still) frame(performance.now());
  else raf = requestAnimationFrame(loop);

  return {
    setLevel(l) {
      if (l === L || !ERAS[l]) return;
      L = l;
      if (still) frame(performance.now());
      else trans = performance.now();
    },
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
    },
  };
}
