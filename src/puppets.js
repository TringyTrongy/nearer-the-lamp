/** Three jointed puppets, painted as what the leather lets through: white is a hole, black is thick hide. */
const TAU = Math.PI * 2, INK = '#120604', DYE = { hide: '#d98a35', red: '#c41f14', green: '#1f7a3c', gold: '#f0a81e', skin: '#e0a050', blue: '#1c5a78', dark: '#4a1a0c' };
export const NAMES = ['deer', 'peacock', 'dancer'];
/** Size in metres of the square each one is painted in. */
export const SIZE = { deer: 0.62, peacock: 0.72, dancer: 0.66 };
function curve(pts, n = 10) { const out = [], L = pts.length; for (let i = 0; i < L; i++) { const [a, b, c, d] = [pts[(i + L - 1) % L], pts[i], pts[(i + 1) % L], pts[(i + 2) % L]]; for (let k = 0; k < n; k++) { const t = k / n, q = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); out.push([q(0), q(1)]); } } return out; }
const hole = (g, x, y, r) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
/** One piece of leather: dyed, edged in black, with a row of punched holes just inside the edge. */
function piece(g, pts, dye, { edge = 0.014, row = 0.034, step = 0.036, r = 0.0062, holes = true } = {}) {
  const key = `${pts}|${row}|${step}|${holes}`; let cut = cuts.get(key); if (!cut) cuts.set(key, cut = shape(pts, row, step, holes));
  g.fillStyle = DYE[dye] ?? dye; g.fill(cut.line); g.lineWidth = edge * 1.25; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(cut.line); if (!cut.at.length) return; g.fillStyle = '#fff'; g.beginPath(); for (const [x, y] of cut.at) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.fill();
}
const cuts = new Map();
/** The outline and the places of the holes, worked out once for each piece. */
function shape(pts, row, step, holes) {
  const p = curve(pts), line = new Path2D(), at = []; p.forEach(([x, y], i) => (i ? line.lineTo(x, y) : line.moveTo(x, y))); line.closePath(); if (!holes) return { line, at }; let area = 0, run = 0; p.forEach(([x, y], i) => { const [u, v] = p[(i + 1) % p.length]; area += x * v - u * y; }); const s = Math.sign(area);
  for (let i = 0; i < p.length; i++) { const [x, y] = p[i], [u, v] = p[(i + 1) % p.length], d = Math.hypot(u - x, v - y); if (!d) continue; run += d; if (run < step) continue; run = 0; const hx = x - (v - y) / d * row * s, hy = y + (u - x) / d * row * s; if (inside(p, hx, hy, row * 0.8)) at.push([hx, hy]); } return { line, at };
}
function inside(p, x, y, clear) { let yes = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if ((a - x) ** 2 + (b - y) ** 2 < clear * clear) return false; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) yes = !yes; } return yes; }
const joint = (g, x, y, a, draw) => { g.save(); g.translate(x, y); g.rotate(a); draw(); g.restore(); }, pin = (g) => { g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 0.02, 0, TAU); g.fill(); hole(g, 0, 0, 0.007); };
const rosette = (g, x, y, r, n = 8) => { hole(g, x, y, r * 0.26); for (let i = 0; i < n; i++) hole(g, x + Math.cos(i / n * TAU) * r * 0.72, y + Math.sin(i / n * TAU) * r * 0.72, r * 0.17); };

function leg(g, x, y, hip, knee, dye, back) { joint(g, x, y, hip, () => { joint(g, 0.0, 0.27, knee, () => { piece(g, [[-0.03, -0.03], [0.032, -0.03], [0.022, 0.16], [0.024, 0.29], [0.05, 0.34], [-0.03, 0.34], [-0.018, 0.28], [-0.02, 0.14]], dye, { row: 0.026, step: 0.05, r: 0.005 }); g.fillStyle = INK; g.fillRect(-0.03, 0.305, 0.08, 0.036); }); piece(g, [[-0.085, -0.06], [0.08, -0.06], [0.06, 0.12], [0.034, 0.29], [-0.036, 0.29], [-0.05, 0.12]], dye); if (!back) pin(g); }); }
function deer(g, s) {
  const w = s.walk, a = s.step, L = (p) => [a * 0.52 * Math.sin(w + p), a * 0.75 * Math.max(0, Math.cos(w + p)) + s.swing * 0.5];
  const [h1, k1] = L(0), [h2, k2] = L(Math.PI), [h3, k3] = L(Math.PI * 1.5), [h4, k4] = L(Math.PI * 0.5), bob = 0.012 * a * Math.sin(w * 2);
  g.translate(-0.06, bob + 0.12); leg(g, 0.27, 0.23, -h2, -k2 * 0.7, 'dark', true); leg(g, -0.4, 0.2, -h4, k4, 'dark', true);
  piece(g, [[-0.5, -0.03], [-0.62, 0.02], [-0.66, 0.12], [-0.57, 0.1], [-0.5, 0.07]], 'hide', { holes: false });
  piece(g, [[-0.52, -0.02], [-0.4, -0.11], [-0.1, -0.08], [0.16, -0.12], [0.36, -0.08], [0.41, 0.08], [0.32, 0.24], [0.05, 0.25], [-0.2, 0.22], [-0.42, 0.29], [-0.54, 0.16]], 'hide');
  for (const [x, y, r] of [[-0.36, 0.05, .05], [-0.22, 0.04, .042], [0.2, 0.04, .042], [0.3, 0.09, .04], [-0.28, 0.14, .034]]) rosette(g, x, y, r, 6);
  piece(g, [[-0.16, -0.085], [0.12, -0.1], [0.13, 0.21], [-0.02, 0.24], [-0.16, 0.2]], 'red'); for (const y of [0.0, 0.08, 0.16]) rosette(g, -0.015, y - 0.01, 0.04);
  leg(g, 0.3, 0.2, -h1, -k1 * 0.7, 'hide'); leg(g, -0.43, 0.17, -h3, k3, 'hide');
  joint(g, 0.33, -0.02, s.nod + 0.05 * a * Math.sin(w * 2 + 1), () => {
    const horn = (q) => { g.strokeStyle = INK; g.lineCap = 'round'; for (const [W, pts] of [[0.036, [[0.2, -0.47], [0.1 + q, -0.62], [0.13 + q, -0.8], [0.03 + q, -0.94]]], [0.026, [[0.12 + q, -0.66], [0.24 + q, -0.76], [0.27 + q, -0.87]]], [0.024, [[0.11 + q, -0.78], [-0.01 + q, -0.8], [-0.07 + q, -0.88]]]]) { g.lineWidth = W; g.beginPath(); g.moveTo(...pts[0]); if (pts[3]) g.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); else g.quadraticCurveTo(...pts[1], ...pts[2]); g.stroke(); } }; horn(0.1);
    piece(g, [[-0.09, -0.03], [0.02, -0.24], [0.12, -0.46], [0.24, -0.42], [0.2, -0.22], [0.1, 0.12], [-0.02, 0.14]], 'hide'); piece(g, [[0.04, -0.2], [0.18, -0.16], [0.15, -0.07], [0.0, -0.11]], 'gold', { row: 0.03, step: 0.03 });
    piece(g, [[0.12, -0.44], [0.04, -0.52], [-0.05, -0.53], [0.03, -0.43], [0.13, -0.39]], 'red', { holes: false }); piece(g, [[0.1, -0.44], [0.2, -0.51], [0.32, -0.45], [0.45, -0.36], [0.46, -0.3], [0.36, -0.29], [0.22, -0.31], [0.12, -0.35]], 'hide', { row: 0.026 }); g.fillStyle = INK; g.beginPath(); g.arc(0.445, -0.335, 0.026, 0, TAU); g.fill(); piece(g, [[0.19, -0.415], [0.24, -0.45], [0.3, -0.41], [0.24, -0.38]], '#fff', { edge: 0.007, holes: false }); g.fillStyle = INK; g.beginPath(); g.arc(0.245, -0.415, 0.02, 0, TAU); g.fill(); horn(0); });
}
function peacock(g, s) {
  g.translate(0, 0.12); const open = s.open, n = 15;
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < n - ring; i++) { const k = (i + ring * 0.5) / (n - 1) * 2 - 1, a = -1.75 * (1 - open) + k * (0.1 + 1.32 * open) + s.swing * (0.35 + 0.2 * k), len = (ring ? 0.62 : 0.86) * (1 - 0.1 * k * k); joint(g, -0.06, 0.16, a, () => { piece(g, [[-0.014, 0], [0.014, 0], [0.036, -len * 0.62], [0.088, -len * 0.84], [0.0, -len], [-0.088, -len * 0.84], [-0.036, -len * 0.62]], (i + ring) % 2 ? 'green' : 'blue', { edge: 0.008, row: 0.02, step: 0.045, r: 0.0045 }); const y = -len * 0.84; for (const [r, c] of [[0.056, DYE.gold], [0.038, DYE.red], [0.02, INK]]) { g.fillStyle = c; g.beginPath(); g.ellipse(0, y, r * 0.9, r * 1.1, 0, 0, TAU); g.fill(); } hole(g, 0, y - 0.004, 0.0085); }); }
  for (const [x, p] of [[-0.02, 0], [0.09, Math.PI]]) joint(g, x, 0.36, -0.35 * s.step * Math.sin(s.walk + p), () => { g.strokeStyle = INK; g.lineWidth = 0.022; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 0.28); g.lineTo(0.08, 0.3); g.moveTo(0, 0.28); g.lineTo(-0.05, 0.3); g.stroke(); });
  piece(g, [[-0.28, 0.1], [-0.12, 0.02], [0.08, 0.02], [0.24, 0.1], [0.24, 0.26], [0.1, 0.38], [-0.1, 0.36], [-0.26, 0.24]], 'blue'); piece(g, [[-0.2, 0.13], [-0.04, 0.09], [0.1, 0.16], [0.04, 0.28], [-0.12, 0.28]], 'gold'); rosette(g, -0.04, 0.19, 0.055);
  joint(g, 0.16, 0.16, s.nod * 0.8 + 0.09 * s.step * Math.sin(s.walk * 2), () => { for (const k of [-1, 0, 1]) { g.strokeStyle = INK; g.lineWidth = 0.01; g.beginPath(); g.moveTo(0.12, -0.44); g.lineTo(0.1 + k * 0.05, -0.56); g.stroke(); g.fillStyle = DYE.gold; g.beginPath(); g.arc(0.1 + k * 0.05, -0.57, 0.02, 0, TAU); g.fill(); g.lineWidth = 0.007; g.stroke(); } piece(g, [[-0.08, 0.08], [-0.02, -0.12], [0.05, -0.28], [0.05, -0.42], [0.13, -0.47], [0.2, -0.41], [0.17, -0.28], [0.16, -0.1], [0.11, 0.12]], 'blue'); piece(g, [[0.17, -0.44], [0.32, -0.38], [0.18, -0.36]], 'gold', { holes: false, edge: 0.009 }); hole(g, 0.13, -0.41, 0.024); g.fillStyle = INK; g.beginPath(); g.arc(0.135, -0.41, 0.013, 0, TAU); g.fill(); });
}
function dancer(g, s) {
  const arm = (x, y, a, b, dye) => joint(g, x, y, a, () => { joint(g, 0, 0.23, b, () => { piece(g, [[-0.032, -0.03], [0.034, -0.03], [0.028, 0.14], [0.03, 0.2], [0.06, 0.27], [0.0, 0.32], [-0.04, 0.26], [-0.024, 0.18]], 'skin', { row: 0.026, step: 0.05, r: 0.005 }); g.fillStyle = DYE.red; g.fillRect(-0.034, 0.14, 0.066, 0.03); g.fillStyle = INK; g.fillRect(-0.034, 0.17, 0.066, 0.012); }); piece(g, [[-0.045, -0.045], [0.045, -0.045], [0.042, 0.1], [0.034, 0.25], [-0.034, 0.25], [-0.042, 0.1]], dye); pin(g); });
  const w = s.walk, a = s.step, sw = s.swing;
  arm(0.13, -0.26, -0.9 - sw * 1.6 - 0.5 * a * Math.sin(w), -1.5 - sw * 1.2 + 0.3 * Math.sin(s.time * 1.3), 'green');
  for (const [x, p] of [[0.07, 0], [-0.07, Math.PI]]) joint(g, x, 0.46, -sw * 1.2 - 0.5 * a * Math.sin(w + p), () => { piece(g, [[-0.045, -0.04], [0.045, -0.04], [0.03, 0.2], [0.05, 0.28], [0.11, 0.33], [-0.035, 0.34], [-0.03, 0.2]], 'skin'); g.fillStyle = INK; g.fillRect(-0.034, 0.235, 0.075, 0.016); });
  joint(g, 0, 0.0, -sw * 0.35, () => { piece(g, [[-0.12, -0.03], [0.12, -0.03], [0.24, 0.24], [0.34, 0.5], [0.12, 0.55], [-0.12, 0.55], [-0.34, 0.5], [-0.24, 0.24]], 'red'); for (let i = -3; i <= 3; i++) { g.strokeStyle = INK; g.lineWidth = 0.009; g.beginPath(); g.moveTo(i * 0.03, 0.02); g.quadraticCurveTo(i * 0.055, 0.25, i * 0.09, 0.46); g.stroke(); } g.save(); g.lineWidth = 0.065; g.strokeStyle = DYE.gold; g.beginPath(); g.moveTo(-0.3, 0.44); g.quadraticCurveTo(0, 0.55, 0.3, 0.44); g.stroke(); g.restore(); for (let i = -5; i <= 5; i++) rosette(g, i * 0.054, 0.492 - (i / 5.6) ** 2 * 0.05, 0.022, 5); });
  piece(g, [[-0.13, -0.29], [0.13, -0.29], [0.15, -0.14], [0.1, 0.04], [-0.1, 0.04], [-0.15, -0.14]], 'green'); piece(g, [[-0.12, -0.01], [0.12, -0.01], [0.13, 0.055], [-0.13, 0.055]], 'gold', { row: 0.03, step: 0.03 }); for (const r of [0.1, 0.15]) for (let i = 0; i <= 8; i++) { const q = Math.PI * (0.12 + 0.76 * i / 8); hole(g, Math.cos(q) * r, -0.28 + Math.sin(q) * r, 0.008); }
  joint(g, 0, -0.3, s.nod * 0.7 + sw * 0.25, () => { piece(g, [[-0.045, 0.04], [0.045, 0.04], [0.045, -0.08], [-0.045, -0.08]], 'skin', { holes: false }); g.fillStyle = INK; g.beginPath(); g.arc(-0.1, -0.2, 0.09, 0, TAU); g.fill(); rosette(g, -0.105, -0.2, 0.07); piece(g, [[-0.08, -0.29], [0.04, -0.33], [0.11, -0.25], [0.115, -0.2], [0.155, -0.165], [0.115, -0.15], [0.11, -0.09], [0.03, -0.05], [-0.07, -0.1], [-0.1, -0.2]], 'skin', { holes: false }); g.fillStyle = INK; g.beginPath(); g.moveTo(0.1, -0.27); g.quadraticCurveTo(0.02, -0.38, -0.1, -0.29); g.quadraticCurveTo(-0.1, -0.2, -0.04, -0.15); g.quadraticCurveTo(-0.03, -0.24, 0.1, -0.27); g.fill(); for (let i = 0; i < 6; i++) hole(g, 0.07 - i * 0.03, -0.295 - Math.sin(i / 5 * 3.1) * 0.018, 0.0065); piece(g, [[0.03, -0.2], [0.07, -0.222], [0.1, -0.2], [0.065, -0.185]], '#fff', { edge: 0.005, holes: false }); g.fillStyle = INK; g.beginPath(); g.arc(0.073, -0.203, 0.011, 0, TAU); g.fill(); hole(g, -0.035, -0.125, 0.017); g.fillStyle = DYE.red; g.fillRect(0.085, -0.125, 0.03, 0.014); });
  arm(-0.13, -0.26, 0.55 + sw * 1.8 + 0.5 * a * Math.sin(w), 1.05 + sw * 1.2 - 0.3 * Math.sin(s.time * 1.3 + 1), 'green');
}
const PAINT = { deer, peacock, dancer };
/** Paints a puppet into a square canvas. White lets everything through. */
export function paint(g, size, name, s) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); g.translate(size / 2, size / 2); g.scale(size / 2, size / 2); PAINT[name](g, s); }

/** How a puppet hangs and walks. x and y are in metres on its own plane. */
export class Puppet {
  constructor(name, x, y, t) { Object.assign(this, { name, x, y, t, tx: x, ty: y, tt: t, face: 1, turn: 1, walk: 0, step: 0, swing: 0, vs: 0, nod: 0, vn: 0, open: 0, vx: 0, vy: 0, time: 0 }); }
  update(dt) {
    this.time += dt; const k = 1 - Math.exp(-dt * 11), px = this.x, py = this.y, pv = this.vx; this.x += (this.tx - this.x) * k; this.y += (this.ty - this.y) * k; this.t += (this.tt - this.t) * (1 - Math.exp(-dt * 7)); this.vx = (this.x - px) / dt; this.vy = (this.y - py) / dt;
    const go = Math.min(1, Math.abs(this.vx) / 0.16); this.step += (go - this.step) * (1 - Math.exp(-dt * 6)); this.walk += Math.abs(this.x - px) * 21; if (Math.abs(this.vx) > 0.05) this.face = Math.sign(this.vx); this.turn += Math.max(-dt * 6, Math.min(dt * 6, this.face - this.turn));
    // loose parts lag behind the hand, then settle
    const push = Math.max(-9, Math.min(9, (this.vx - pv) / dt)) * this.face; this.vs += (-70 * this.swing - 5.5 * this.vs - push * 1.6) * dt; this.swing = Math.max(-0.7, Math.min(0.7, this.swing + this.vs * dt)); this.vn += (-55 * this.nod - 6 * this.vn + push * 0.7 + this.vy * 2) * dt; this.nod = Math.max(-0.4, Math.min(0.4, this.nod + this.vn * dt)); this.open += ((this.step < 0.12 ? 1 : 0.12) - this.open) * (1 - Math.exp(-dt * 1.7));
  }
}
