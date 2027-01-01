// The toy box: easing, springs, the three agents, blocks, boards and the one green shape that is CodeLapse.
// Everything is drawn from a time, so any moment can be drawn on its own, forwards or backwards.
// Time is counted in beats; there are 2.07 of them in a second. The shapes come from the CodeLapse intro video.
const BPS = 2.07;
const INK = '#171213', PAPER = '#eff2ee', GREEN = '#00d423', GDARK = '#00a81c', RED = '#ff3b2f', CARD = '#0f0b0c', PAGE = '#2a2224', ROW = '#574b4e';
const AG = ['#4b93ff', '#ffc21a', '#ff62c0'], AGD = ['#2f6fd6', '#d99a00', '#d93c9b'];
const FONTS = { sans: '"Schibsted Grotesk", system-ui, sans-serif', mono: '"JetBrains Mono", ui-monospace, monospace' };
const TAU = Math.PI * 2;
let g = null;      // the context that is drawn on now
let CLOCK = 0;     // beats since the page opened: breathing, blinking and other small life
let CALM = false;  // true: no idle movement, for people who asked for less motion

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, u) => a + (b - a) * u;
const pr = (b, a, z) => cl((b - a) / (z - a));
const E = {
  io: x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
  out: x => 1 - Math.pow(1 - cl(x), 3),
  out5: x => 1 - Math.pow(1 - cl(x), 5),
  in: x => Math.pow(cl(x), 2.4),
  in3: x => Math.pow(cl(x), 3),
  back: x => { x = cl(x); return x <= 0 ? 0 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); },
  anti: x => { x = cl(x); return x * x * (2.7 * x - 1.7); },
  soft: x => { x = cl(x); return x * x * (3 - 2 * x); },
};
// a spring that starts at t=0 and settles on 1; w: speed, z: damping (below 1 it overshoots)
const spr = (t, w = 9, z = .45) => { if (t <= 0) return 0; const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t)); };
const wob = (t, w = 14, k = 5) => t <= 0 ? 0 : Math.exp(-k * t) * Math.sin(w * t); // a kick that dies away
// keyframes: [[time, value or list, ease into it], ...]
function kf(b, K) {
  if (b <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (b < K[i][0]) {
    const u = (K[i][2] || E.io)(pr(b, K[i - 1][0], K[i][0])), p = K[i - 1][1], q = K[i][1];
    return Array.isArray(p) ? p.map((v, k) => mix(v, q[k], u)) : mix(p, q, u);
  }
  return K.at(-1)[1];
}
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mixc = (a, b, u) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], cl(u))).toString(16).padStart(2, '0')).join(''); };

function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2))); }
function at(x, y, s, r, f) { g.save(); g.translate(x, y); if (r) g.rotate(r); if (Array.isArray(s)) g.scale(s[0], s[1]); else if (s !== 1) g.scale(s, s); f(); g.restore(); }
function setf(size, w, font) { g.font = `${w} ${size}px ${FONTS[font]}`; g.letterSpacing = (font === 'mono' ? -.02 : -.025) * size + 'px'; }
function txt(s, x, y, size, col, { w = 800, font = 'sans', align = 'left', a = 1 } = {}) {
  if (a <= 0) return 0;
  g.save(); g.globalAlpha *= a; setf(size, w, font); g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillStyle = col; g.fillText(s, x, y);
  const m = g.measureText(s).width; g.restore(); return m;
}
function wid(s, size, w = 800, font = 'sans') { g.save(); setf(size, w, font); const m = g.measureText(s).width; g.restore(); return m; }
function shadow(x, y, w, a = .22) { g.save(); g.globalAlpha *= a; g.fillStyle = '#000'; g.beginPath(); g.ellipse(x, y, Math.max(1, w), Math.max(1, w * .14), 0, 0, 7); g.fill(); g.restore(); }

// a block of work: flat, with a lip, so it feels like something to hold
function block(x, y, w, h, c, lab, { r = 0, sx = 1, sy = 1, a = 1, size, col, lip = 9, rad = 18, ink = INK } = {}) {
  if (w * sx < 2 || a <= 0) return;
  const f = col || AG[c], d = col ? mixc(col, '#000000', .28) : AGD[c];
  g.save(); g.globalAlpha *= a;
  at(x, y, [sx, sy], r, () => {
    rr(-w / 2, -h / 2, w, h + lip, rad); g.fillStyle = d; g.fill();
    rr(-w / 2, -h / 2, w, h, rad); g.fillStyle = f; g.fill();
    if (lab) txt(lab, 0, (size || h * .42) * .35, size || h * .42, ink, { align: 'center' });
  });
  g.restore();
}
// a board: the project, or a copy of it. rows: {c: whose, w: width 0..1, q: how far it has grown, t: a label}
function board(x, y, w, h, rows, { r = 0, sx = 1, sy = 1, line, lh = 52, gap = 14, fill = PAGE, a = 1 } = {}) {
  if (a <= 0) return;
  g.save(); g.globalAlpha *= a;
  at(x, y, [sx, sy], r, () => {
    rr(-w / 2, -h / 2, w, h + 14, 34); g.fillStyle = mixc(line || fill, '#000000', .45); g.fill();
    rr(-w / 2, -h / 2, w, h, 34); g.fillStyle = fill; g.fill();
    if (line) { g.lineWidth = 7; g.strokeStyle = line; g.stroke(); }
    g.save(); rr(-w / 2, -h / 2, w, h, 34); g.clip();
    let yy = -h / 2 + 34;
    for (const o of rows) {
      const q = o.q ?? 1; if (q <= .01) continue;
      const H = lh * q, ww = (w - 68) * (o.w ?? 1);
      rr(-w / 2 + 34, yy, ww * (o.g ?? 1), H, Math.min(16, H / 2)); g.fillStyle = o.col || (o.c == null ? ROW : AG[o.c]); g.fill();
      if (o.t && q > .6) txt(o.t, -w / 2 + 34 + ww / 2, yy + H / 2 + (o.s || 30) * .35, o.s || 30, o.c == null ? '#e9e1e2' : INK, { align: 'center', w: 760, a: pr(q, .6, 1) });
      yy += H + gap * q;
    }
    g.restore();
  });
  g.restore();
}

// ---- the agents. They move along a list of moves; squash, stretch, lean and the lag of the hands come out of the movement itself
// move: [from, to, x, y, kind, height]; kind: hop (an arc), run (quick little steps), go (plain)
function where(M, b) {
  let [x, y] = M[0];
  for (let i = 1; i < M.length; i++) {
    const [t0, t1, X, Y, k = 'hop', h = 160] = M[i]; if (b < t0) break;
    const u = pr(b, t0, t1);
    if (k === 'hop') { x = mix(x, X, mix(u, E.soft(u), .35)); y = mix(y, Y, u) - 4 * h * u * (1 - u); }
    else if (k === 'run') { const e = E.io(u), n = Math.max(1, Math.round((t1 - t0) * 2.5)); x = mix(x, X, e); y = mix(y, Y, e) - Math.abs(Math.sin(u * Math.PI * n)) * 34 * Math.sin(Math.PI * cl(u * 1.02)); }
    else { const e = E.io(u); x = mix(x, X, e); y = mix(y, Y, e); }
    if (b < t1) break; x = X; y = Y;
  }
  return [x, y];
}
function deform(M, b) {
  let s = 0;
  for (let i = 1; i < M.length; i++) {
    const [t0, t1, , , k = 'hop', h = 160] = M[i]; if (k !== 'hop') continue;
    const f = Math.min(1, h / 170);
    if (b > t0 - .3 && b < t0) s += .2 * f * Math.sin(Math.PI * pr(b, t0 - .3, t0 + .02) * .95);
    const d = b - t1; if (d >= 0 && d < 1.4) s += .3 * f * Math.exp(-d * 5.5) * Math.cos(d * 11);
  }
  return s;
}
function agent(i, M, b, o = {}) {
  const p = where(M, b), q = where(M, b - .07), lagp = where(M, b - .16), n = i * 1.7, c = CALM ? 0 : CLOCK;
  const vx = cl((p[0] - q[0]) / .07, -2600, 2600), vy = cl((p[1] - q[1]) / .07, -2600, 2600);
  const sq = deform(M, b) + .018 * Math.sin(c * Math.PI + n) + (o.sq || 0), st = cl(Math.abs(vy) / 5200, 0, .16);
  const d = o.d || 150, R = d / 2, lean = cl(vx / 3600, -.3, .3) + (o.lean || 0), sx = 1 + sq - st, sy = 1 - sq + st, x = p[0] + (o.dx || 0), y = p[1] + (o.dy || 0);
  if (o.floor != null) shadow(x, o.floor, R * .86 * cl(1 - (o.floor - y - R) / 700, .3, 1), .2 * cl(1 - (o.floor - y - R) / 520));
  const lx = cl((lagp[0] - p[0]) * .4, -R * .3, R * .3), ly = cl((lagp[1] - p[1]) * .45, -R * .55, R * .55);
  const hand = (k, s) => { const t = o[k], b0 = [s * R * 1.12 + lx, R * .3 + ly + Math.sin(c * Math.PI + n + s) * 4], pt = t ? [t[0] - x, t[1] - y] : b0, m = t ? (t[2] ?? 1) : 0; return [mix(b0[0], pt[0], m), mix(b0[1], pt[1], m)]; };
  at(x, y + R * sq * .9, [sx, sy], lean + (o.r || 0), () => { g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = AG[i]; g.fill(); face(R, c, n, o); });
  for (const [k, s] of [['hl', -1], ['hr', 1]]) {
    const [a, h] = hand(k, s), dd = Math.hypot(a, h);
    if (dd > R * 1.45) { g.strokeStyle = AGD[i]; g.lineWidth = R * .2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + a / dd * R * .9, y + h / dd * R * .9); g.lineTo(x + a, y + h); g.stroke(); }
    g.beginPath(); g.arc(x + a, y + h, R * .235, 0, 7); g.fillStyle = AGD[i]; g.fill();
  }
  return [x, y];
}
function face(R, b, n, o) {
  const k = (b + n * 2.3) % 7.3, auto = !CALM && k < .22 ? Math.sin(Math.PI * k / .22) : 0, bl = Math.max(auto, o.blink || 0), lk = o.look || [0, 0], m = o.mood || 'ok';
  for (const s of [-1, 1]) {
    const ex = s * R * .36 + lk[0] * R * .2, ey = -R * .1 + lk[1] * R * .18;
    g.strokeStyle = INK; g.lineCap = 'round';
    if (m === 'happy') { g.lineWidth = R * .13; g.beginPath(); g.arc(ex, ey + R * .1, R * .19, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (m === 'hurt') { g.lineWidth = R * .12; const q = R * .16; g.beginPath(); g.moveTo(ex - s * q, ey - q); g.lineTo(ex + s * q * .6, ey); g.lineTo(ex - s * q, ey + q); g.stroke(); }
    else {
      const big = m === 'wow' ? 1.22 : 1;
      at(ex, ey, [big, big * Math.max(.07, 1 - bl)], 0, () => {
        g.beginPath(); g.ellipse(0, 0, R * .24, R * .3, 0, 0, 7); g.fillStyle = '#fff'; g.fill();
        g.beginPath(); g.arc(lk[0] * R * .1, lk[1] * R * .13, R * (m === 'wow' ? .11 : .145), 0, 7); g.fillStyle = INK; g.fill();
      });
      if (m === 'mad' || m === 'sad') { const u = m === 'mad' ? -1 : 1; g.lineWidth = R * .11; g.beginPath(); g.moveTo(ex - s * R * .24, ey - R * (.36 + .1 * u)); g.lineTo(ex + s * R * .24, ey - R * (.36 - .1 * u) - (m === 'mad' ? R * .06 : 0)); g.stroke(); }
    }
  }
  if (m === 'wow') { g.beginPath(); g.ellipse(lk[0] * R * .2, R * .42 + lk[1] * R * .1, R * .1, R * .13, 0, 0, 7); g.fillStyle = INK; g.fill(); }
  else if (m === 'sad') { g.lineWidth = R * .1; g.strokeStyle = INK; g.beginPath(); g.arc(lk[0] * R * .2, R * .58, R * .18, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); }
}

// a round sign for the tests. ok: true or false; f flips it over
function lamp(x, y, ok, label, { s = 1, f = 1, pole = 0 } = {}) {
  if (s <= 0) return;
  g.save(); g.translate(x, y);
  if (pole) { g.strokeStyle = '#8d8586'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, pole); g.stroke(); }
  g.scale(s * Math.max(.04, Math.abs(f)), s);
  const c = ok ? GREEN : RED;
  g.beginPath(); g.arc(0, 7, 72, 0, 7); g.fillStyle = mixc(c, '#000000', .35); g.fill();
  g.beginPath(); g.arc(0, 0, 72, 0, 7); g.fillStyle = c; g.fill();
  g.lineWidth = 17; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = ok ? INK : '#fff'; g.beginPath();
  if (ok) { g.moveTo(-30, 3); g.lineTo(-8, 26); g.lineTo(32, -22); } else { g.moveTo(-25, -25); g.lineTo(25, 25); g.moveTo(25, -25); g.lineTo(-25, 25); }
  g.stroke(); g.restore();
  if (label) at(x, y + 122 * s, s, 0, () => pill(label, 0, 0, { bg: c, col: ok ? INK : '#fff', size: 40 }));
}
function pill(s, x, y, { bg = GREEN, col = INK, size = 34, font = 'sans', w = 800, sc = 1, r = 0, a = 1 } = {}) {
  if (sc <= 0 || a <= 0) return;
  g.save(); g.globalAlpha *= a;
  at(x, y, sc, r, () => { const W = wid(s, size, w, font) + size * 1.1, H = size * 1.5; rr(-W / 2, -H / 2 - 2, W, H, H / 2); g.fillStyle = bg; g.fill(); txt(s, 0, size * .32, size, col, { align: 'center', font, w }); });
  g.restore();
}
// the green shape. One thing all the way through: a ball, a wall, a sign, a clamp, a lens, a tray, and in the end the dot of the logo
function green([x, y, w, h, r, rot = 0], { lab } = {}) {
  if (w < 1 || h < 1) return;
  at(x, y, 1, rot, () => { rr(-w / 2, -h / 2 + 8, w, h, r); g.fillStyle = GDARK; g.fill(); rr(-w / 2, -h / 2, w, h, r); g.fillStyle = GREEN; g.fill(); if (lab) lab(w, h); });
}
// the green ball bounces along points: [time, x, y, height of the bounce that ends here]
function bounce(P, b, h = 120) {
  let i = 1; while (i < P.length - 1 && b >= P[i][0]) i++;
  const [t0, x0, y0] = P[i - 1], [t1, x1, y1, H = h] = P[i], u = pr(b, t0, t1);
  const s = b >= t0 && b < t1 + 2 ? .18 * Math.exp(-Math.max(0, b - t0) * 6) * Math.cos((b - t0) * 12) : 0, v = u > 0 && u < 1 && H > 30 ? Math.abs(1 - 2 * u) * .07 : 0;
  return [mix(x0, x1, u), mix(y0, y1, u) - 4 * H * u * (1 - u), 1 + s - v, 1 - s + v];
}
function gball(P, b, d, h) { const [x, y, sx, sy] = bounce(P, b, h); at(x, y + d / 2, [sx, sy], 0, () => green([0, -d / 2, d, d, d / 2])); }
function burst(x, y, t, { n = 9, r0 = 40, r1 = 170, col = '#fff', w = 11 } = {}) {
  if (t <= 0 || t >= 1 || CALM) return;
  g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = w * (1 - t);
  for (let i = 0; i < n; i++) { const a = i / n * TAU + .3, u = E.out(t), v = E.out(cl(t - .12)); g.beginPath(); g.moveTo(x + Math.cos(a) * mix(r0, r1, v), y + Math.sin(a) * mix(r0, r1, v)); g.lineTo(x + Math.cos(a) * mix(r0, r1 * 1.15, u), y + Math.sin(a) * mix(r0, r1 * 1.15, u)); g.stroke(); }
  g.restore();
}
function tick(x, y, s, col, r = 0) { at(x, y, s, r, () => { g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.beginPath(); g.moveTo(-12, 1); g.lineTo(-3, 10); g.lineTo(13, -10); g.stroke(); }); }
// the .env file as a key card
function keycard(x, y, r, s = 1) {
  at(x, y, s, r, () => {
    rr(-94, -52, 188, 114, 20); g.fillStyle = '#8f8a86'; g.fill(); rr(-94, -56, 188, 110, 20); g.fillStyle = '#fff'; g.fill();
    g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(-56, -4, 16, 0, 7); g.moveTo(-40, -4); g.lineTo(-12, -4); g.moveTo(-20, -4); g.lineTo(-20, 10); g.stroke();
    txt('.env', -2, 8, 38, INK, { w: 700, font: 'mono' }); rr(8, -76, 96, 38, 19); g.fillStyle = RED; g.fill(); txt('edited', 56, -49, 25, '#fff', { align: 'center', w: 760 });
  });
}
// the logo without its dot, drawn in a box of 1024
const LOGO = typeof Path2D === 'undefined' ? null : new Path2D('M69 549A418 418 0 0 1 542 134A258 258 0 0 0 905 495A418 418 0 0 1 908 550V670A300 300 0 0 1 608 970H169A100 100 0 0 1 69 870Z');
const LOGO_CODE = typeof Path2D === 'undefined' ? null : new Path2D('M272 721L288 749L227 784L288 819L272 847L182 796V771ZM359 709H387L345 855H316ZM432 721L522 771V796L432 847L416 819L477 784L416 749Z');

// ---- a stage: a canvas that is drawn only while it can be seen
const STAGES = [];
function stage(cv, draw) {
  const s = { cv, g: cv.getContext('2d'), draw, seen: false, w: 0, h: 0, dirty: true };
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); s.w = r.width; s.h = r.height; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); s.d = d; s.dirty = true; };
  s.ro = new ResizeObserver(size); s.ro.observe(cv); size();
  s.io = new IntersectionObserver(es => { s.seen = es.at(-1).isIntersecting; s.dirty = true; }, { rootMargin: '80px' }); s.io.observe(cv);
  STAGES.push(s); return s;
}
let lastNow = 0;
function loop(now) {
  const dt = Math.min(.05, (now - lastNow) / 1000 || 0); lastNow = now;
  if (!CALM) CLOCK += dt * BPS;
  for (const s of STAGES) if (s.seen && s.w) {
    const moved = s.draw(s, dt * BPS, true);           // move the time on; true if there is something new to see
    if (CALM && !moved && !s.dirty) continue;
    g = s.g; g.setTransform(s.d, 0, 0, s.d, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, s.w, s.h);
    s.draw(s, 0, false); s.dirty = false;
  }
  requestAnimationFrame(loop);
}
