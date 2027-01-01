// The story: a crash, the clue, who did it, the fix, and two ways that it doesn't happen again.
// The world is one tall strip: every scene is 1500 further down, and the camera sinks through it as you scroll.
// Scrolling only says how far the film may play. It then plays at its own pace, and backwards when you scroll up.
// Every command, result and request in it comes from one recorded run of the real program.
const YS = [0, 1500, 3000, 4500, 6000, 7500];
const STOPS = [12, 20, 36, 46.5, 60, 73];  // the film stops here, one stop for each section of the page
const START = 2.3;                                       // the agents are already at work when the page opens
const YP = 325, FL = 400;

// ---- the camera: [time, x, y, zoom]
const CAM = [[0, 0, 45, 1], [12.2, 0, 45, 1], [14, 0, 1500 + 95, 1], [20.1, 0, 1595, 1], [21.9, 0, 3000 + 60, 1], [36.1, 0, 3060, 1], [37.9, 0, 4500 + 95, 1], [46.6, 0, 4595, 1], [48.4, 0, 6000 + 75, .97], [60.1, 0, 6075, .97], [61.9, 0, 7500 + 110, 1], [120, 0, 7610, 1]];
const KICKS = [[8, 26], [31.1, 22], [41.5, 14], [53.1, 20], [69.1, 9], [70, 12]];
function camera(T) {
  const v = kf(T, CAM.map(([t, ...c]) => [t, c])); let sh = 0;
  if (!CALM) for (const [t, p] of KICKS) if (T > t) sh += p * Math.exp(-(T - t) * 4.5);
  return [v[0] + Math.sin(T * 47) * sh, v[1] + Math.cos(T * 39) * sh, v[2]];
}

// ---- 1: the crash. Three agents, one folder, five edits. The green one already sits there and marks each edit
const T1 = [3, 3.8, 4.6, 5.4, 6.2], WHO = [0, 0, 2, 1, 1], RI = [1, 5, 2, 3, 6], WD = [.8, .62, .74, .7, .9, .5, .58, .45], rowY = k => -114 + 56 * k;
function crash(b) {
  const shake = b >= 8 && !CALM ? 14 * Math.exp(-(b - 8) * 1.6) * Math.sin(b * 40) : 0, red = pr(b, 8, 8.3);
  shadow(0, FL + 14, 330, .18);
  const hit = T1.reduce((s, t) => s + .07 * wob(b - t, 16, 7), 0);
  const rows = WD.map((w, k) => {
    const e = RI.indexOf(k), q = e < 0 || e === 2 ? 1 : Math.max(0, spr(b - T1[e], 11, .5));
    const gone = e >= 0 ? 1 - pr(b, 12.2 + .3 * e, 12.5 + .3 * e) : 1;               // the edits leave the board for the next scene
    const own = e >= 0 && b >= T1[e] ? AG[WHO[e]] : ROW;
    return { w: w * gone, q, col: mixc(own, '#7a2a28', red * (1 - pr(b, 12, 12.4))) };
  });
  board(shake, 110, 440, 560, rows, { lh: 44, gap: 12, line: b >= 8 ? RED : null, sy: 1 - hit, sx: 1 + hit * .7 });
  if (b >= 7.9) { const o = spr(b - 8, 11, .42); lamp(shake, 115, false, '2 failed', { s: 1.45 * o }); burst(0, 115, pr(b, 8, 9), { n: 12, r0: 120, r1: 330, col: '#ffb3ad', w: 14 }); }
  T1.forEach((t, i) => burst([-190, -190, 0, 190, 190][i], [-58, 110, -170, 50, 165][i], pr(b, t, t + .6), { n: 7, r0: 26, r1: 95, col: '#fff', w: 8 }));
  // a small ring goes out for every edit it saves
  T1.forEach(t => { const u = pr(b, t + .12, t + .95); if (u > 0 && u < 1) { g.save(); g.globalAlpha *= 1 - u; g.lineWidth = 8; g.strokeStyle = GREEN; g.beginPath(); g.arc(-168, -204, 34 + 60 * E.out(u), 0, 7); g.stroke(); g.restore(); } });
  gball([[0, -168, -1100], [.75, -168, -204, 0], ...T1.map(t => [t + .5, -168, -204, 26]), [8, -168, -204, 0], [8.6, -168, -204, 90], [12.2, -168, -204, 0], [14.2, -480, 1500 - 60, 200], [15, -380, 1500 - 24, 90]], b, mix(68, 84, pr(b, 12.2, 13)));
}

// ---- 2 and 4: the table with the saved edits. First five riddles, later solved, and the bad one is pulled out
const LB = ['coupons', 'coupons', 'tidy', 'tax', 'tax'], BS = 160, RY = 98, TL = [0, 1, 2, 3, 4].map(i => 14 + .42 * i), tabX = i => -380 + 190 * i;
function desk() { g.fillStyle = '#b9b3b1'; rr(-570, 184, 1140, 20, 10); g.fill(); g.fillStyle = '#a49d9b'; for (const x of [-500, 500]) { rr(x - 9, 200, 18, 246, 9); g.fill(); } }
const link = (x0, x1, y0 = RY, y1 = RY) => { g.strokeStyle = '#5c5254'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
const frame = (x, y, a = 1) => { g.save(); g.globalAlpha *= a; g.lineWidth = 11; g.strokeStyle = RED; rr(x - BS / 2 - 13, y - BS / 2 - 13, BS + 26, BS + 34, 38); g.stroke(); g.restore(); };
function riddle(T) {
  desk(); const X = tabX;
  for (let i = 0; i < 4; i++) if (T > TL[i + 1] + .05) link(X(i) + 70, X(i + 1) - 70);
  if (T > 17) { lamp(X(4), -140, false, '2 failed', { s: .86 * spr(T - 17, 9, .5), pole: 180 }); burst(X(4), -140, pr(T, 17, 17.9), { n: 11, r0: 90, r1: 180, col: RED, w: 12 }); }
  for (let i = 0; i < 5; i++) {
    const t = TL[i], u = pr(T, t - 1.5, t); if (u <= 0) continue;
    const e = E.soft(u), x = mix(-150 + WD[RI[i]] * 100, X(i), e), y = mix(rowY(RI[i]) - 1500, RY, u) - 4 * 60 * u * (1 - u) - (T > 17 ? 14 * Math.max(0, wob(T - 17 - .05 * i, 14, 5)) : 0);
    const m = E.out(cl(u * 1.6)), d = wob(T - t, 15, 6) * .2, s = wob(T - t - .42, 17, 7) * .13;
    block(x, y, mix(230, BS, m), mix(44, BS, m), WHO[i], u > .35 ? String(i + 1) : '', { r: (1 - u) * (i % 2 ? -5 : 5) * Math.min(1, u * 3), sx: 1 + d + s, sy: 1 - d - s, size: 84, col: '#4a3f42', ink: '#fff', rad: mix(16, 28, m) });
    if (T > t + .42) tick(x + 53, y - 53, spr(T - t - .42, 12, .5), GREEN);
    burst(X(i), RY + 60, pr(T, t, t + .55), { n: 6, r0: 70, r1: 140, col: '#5c5254', w: 8 });
  }
  // which one? the red frame jumps from edit to edit until you go on
  if (T > 18.2 && T < 20.6) { const k = CALM ? 2 : [1, 3, 0, 4, 2][Math.floor(CLOCK / .9) % 5]; frame(X(k), RY); }
  const top = RY - BS / 2 - 42;
  if (T >= 15 && T < 20.2) gball([[15, -380, -24], ...TL.map((t, i) => [Math.max(15.05 + i * .01, t + .42), X(i), top, i ? 70 : 90]), [16.7, X(3), top, 60], [20.2, X(3), top, 0]], T, 84);
}
function solved(T) {
  const b = T + 8.5, X = tabX; desk();
  const shift = i => i <= 2 ? 0 : -190 * spr(b - 51.1 - .14 * (i - 3), 9, .5);
  const tug = kf(b, [[47.95, 0], [48.3, 9], [48.65, -20, E.out], [48.95, 0], [49.25, 12], [49.6, -38, E.out], [49.85, -14], [50, -14], [50.55, -165, E.out]]);
  for (let i = 0; i < 4; i++) { let y0 = RY, y1 = RY; if (i === 1 || i === 2) { if (b > 49.97) continue; if (i === 1) y1 += tug; else y0 += tug; } link(X(i) + shift(i) + 70, X(i + 1) + shift(i + 1) - 70, y0, y1); }
  if (b > 51.3) link(X(1) + 70, X(3) + shift(3) - 70);
  const ok = b > 53, f = Math.cos(Math.PI * E.io(pr(b, 52.85, 53.15)));
  lamp(X(4) + shift(4), -140, ok, ok ? '5 passed' : '2 failed', { s: .86, f, pole: 180 });
  for (let i = 0; i < 5; i++) {
    if (i === 2 && b >= 50.55) continue;
    let x = X(i) + shift(i), y = RY, r = 0;
    if (i === 2) { y += tug; if (b > 47.9 && !CALM) x += 3 * Math.sin(b * 60); }
    if ((i === 1 || i === 3) && b > 47.95 && b < 50.2) y += tug * .22;
    if (i >= 3 && b > 51.1) r = .05 * wob(b - 51.1 - .14 * (i - 3), 10, 4);
    if (b > 50 && (i === 1 || i === 3)) x += (i === 1 ? -1 : 1) * 7 * wob(b - 50, 16, 5);
    block(x, y, BS, BS, WHO[i], LB[i], { r, size: LB[i].length > 5 ? 34 : 44, rad: 28 });
    if (i !== 2) tick(x + 53, y - 53, 1, INK, r);
    if (i === 2 && b < 50) frame(x, y);
  }
  const top = RY - BS / 2 - 42;
  if (b < 47.2) gball([[44.6, -40, -900], [46.3, X(2), top - 6, 0], [47.2, X(2), top - 6, 40]], b, 84);
  else if (b < 51.55) { // the clamp
    const y = RY - 81 + tug, op = kf(b, [[47.2, 0], [47.6, 1.25, E.out], [47.85, 1], [50.65, 1], [50.95, 1.5, E.out], [51.25, 0]]), yy = b > 50.55 ? mix(RY - 246, -120, pr(b, 50.55, 51.25)) : y;
    const w = mix(84, 218, cl(op)), h = mix(84, 56, cl(op)), leg = 158 * cl(op), off = 88 + (op > 1 ? 26 * (op - 1) : 0);
    for (const [c, o] of [[GDARK, -10], [GREEN, -14]]) { g.fillStyle = c; for (const s of [-1, 1]) { rr(s * off - 13, yy + o, 26, leg + (o === -10 ? 8 : 0), 13); g.fill(); } }
    green([0, yy - 14, w, h, 28]);
  } else if (b < 55) gball([[51.55, 0, -120], [52.2, X(2), top, 30], [52.95, X(3) - 190, top, 120], [53.8, X(2), top, 90], [55.1, X(2), top, 0]], b, 84);
  if (b >= 50.55 && b < 52.8) { const u = pr(b, 50.55, 52.6); block(mix(0, 900, u), RY - 165 + mix(0, -520, u) - 720 * u * (1 - u), BS, BS, 2, 'tidy', { size: 44, r: u * 6, rad: 28 }); }
  burst(0, RY - 40, pr(b, 50, 50.9), { n: 12, r0: 95, r1: 270, col: RED, w: 14 });
  burst(X(4) - 190, -140, pr(b, 53, 53.95), { n: 11, r0: 100, r1: 200, col: GDARK, w: 12 });
}

// ---- 3: who wrote the broken line? A line-up, a lamp, and an answer
const LX = [-320, 0, 320], REVEAL = 31.1;
const lampX = b => kf(b, [[30.6, -320], [31.6, -320], [32.1, 0], [33, 0], [33.5, 320], [34.1, 320], [34.5, 0], [34.75, -320], [35, -320], [35.3, 0], [35.5, 0], [36, 320, E.in]]);
const lampOn = b => pr(b, 30.4, 30.7);
const litAt = (b, i) => b >= 36 ? 1 : mix(1, mix(.22, 1, cl(1.35 - Math.abs(lampX(b) - LX[i]) / 150)), lampOn(b));
function reveal(T) {
  const b = T + 4.9, by = -150, out = b >= 36, yy = by - (1 - spr(b - 25.9, 7, .45)) * 800, sw = .05 * wob(b - 26.5, 7, 2);
  const cx = -430 + wid('sum + i.price * ', 54, 700, 'mono'), cw = wid('i.quantity', 54, 700, 'mono');
  const code = () => {
    rr(-470, -112, 940, 236, 38); g.fillStyle = '#000'; g.fill(); rr(-470, -112, 940, 222, 38); g.fillStyle = CARD; g.fill(); g.lineWidth = 5; g.strokeStyle = '#4a3f42'; g.stroke();
    txt('src/cart.js:8', -430, -48, 38, '#a79fa0', { w: 500, font: 'mono' }); pill('subtotal failed', 285, -58, { bg: RED, col: '#fff', size: 34 });
    txt('sum + i.price * ', -430, 50, 54, '#efe8e8', { w: 700, font: 'mono' });
    if (out) { rr(cx - 10, 0, cw + 16, 72, 14); g.fillStyle = AG[2]; g.fill(); }
    txt('i.quantity', cx, 50, 54, out ? INK : '#ff8a80', { w: 700, font: 'mono' });
    if (!out) { g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); for (let k = 0; k <= 40; k++) g.lineTo(cx + cw * k / 40, 74 + 5 * Math.sin(k * 1.25)); g.stroke(); }
  };
  const tx = lampX(b), lx = mix(tx * .45, 320, out ? E.out(pr(b, 36, 36.4)) : 0), on = lampOn(b);
  if (on > 0 && !out) {
    g.save(); g.globalAlpha = .2 * on; g.fillStyle = '#fff3b8'; g.beginPath(); g.moveTo(lx - 30, 20); g.lineTo(lx + 30, 20); g.lineTo(tx + 150, 392); g.lineTo(tx - 150, 392); g.closePath(); g.fill();
    g.globalAlpha = .34 * on; g.beginPath(); g.ellipse(tx, 394, 152, 26, 0, 0, 7); g.fill(); g.restore();
  }
  if (b > 25) at(0, yy, 1, sw, code);
  if (b < 27.3) gball([[25.1, 190, -1500 + RY - 122], [26.7, 250, -330, 40], [27.3, cx + cw / 2, -1000, 0]], b, 84);
  else if (b < 30.5) { // a lens on the line
    const [x, y, r] = kf(b, [[27.3, [cx + cw / 2, by - 900, 46]], [27.95, [cx + cw / 2, by + 38, 46], E.in], [28.3, [cx + cw / 2, by + 38, 138], E.back], [29.9, [cx + cw / 2 - 40, by + 38, 138]], [30.5, [-144, 24, 42]]]);
    if (r > 60) {
      g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = CARD; g.fillRect(x - r, y - r, 2 * r, 2 * r); at(x, y, 1.45, 0, () => { g.translate(-x, -y); at(0, yy, 1, sw, code); }); g.restore();
      g.lineWidth = 26; g.strokeStyle = GDARK; g.beginPath(); g.arc(x, y + 7, r, 0, 7); g.stroke(); g.strokeStyle = GREEN; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
    } else green([x, y, 2 * r, 2 * r, r]);
  } else { green([lx, 24 + (out ? -14 * Math.abs(wob(b - 36, 12, 4)) : 0) - 900 * E.in(pr(b, 41.1, 42.6)), 84, 84, 42]); if (!out) { g.fillStyle = '#fff3b8'; g.beginPath(); g.arc(lx, 34, 20, 0, 7); g.fill(); } }
}
function verdict(T) { // in front of the agents: the drop of sweat and what pink was asked for
  const b = T + 4.9;
  burst(320, 290, pr(b, 36, 37.1), { n: 14, r0: 130, r1: 340, col: '#d93c9b', w: 18 });
  if (b > 37.8 && !CALM) for (const k of [0, 1]) { const u = (CLOCK * .55 + k * .5) % 1; g.save(); g.globalAlpha = Math.min(1, 3 * (1 - u)); g.fillStyle = '#4b93ff'; const x = 410 + 26 * u, y = 225 + 90 * u * u; g.beginPath(); g.arc(x, y, 11, 0, 7); g.moveTo(x - 10, y - 4); g.lineTo(x - 2, y - 24); g.lineTo(x + 10, y - 4); g.fill(); g.restore(); }
  const q = E.back(pr(b, 38, 38.6));
  if (q > 0) at(150, 170, q, .03 * wob(b - 38.3, 10, 4), () => { g.translate(-150, -170); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(120, 60); g.lineTo(212, 214); g.lineTo(60, 150); g.closePath(); g.fill(); rr(-486, -18, 632, 212, 36); g.fill(); txt('You asked pink:', -450, 38, 38, '#5c5254', { w: 680 }); txt('“Tidy up the', -452, 102, 64, INK); txt('subtotal loop.”', -430, 168, 64, INK); });
}

// ---- 5: one folder again. Blue and yellow just work; pink wants the line that blue has just changed
const Y4 = YS[4], Y5 = YS[5], G4 = T => T - 46.5, G5 = T => T - 3;  // the clock of each scene
const CORNER = [168, -172];
function hear(T) {
  const b = G4(T), q0 = spr(b - 3.5, 11, .5), q1 = spr(b - 4.6, 11, .5), q2 = Math.max(0, spr(b - 11.8, 10, .5)), hit = [3.5, 4.6, 11.8].reduce((s, t) => s + .08 * wob(b - t, 16, 7), 0);
  const slot = (on, q, c, t, was) => on ? { c, w: 1, t, s: 34, g: mix(.4, 1, cl(q)) } : was;
  shadow(0, FL + 14, 330, .3);
  board(0, 130, 440, 520, [{ w: .8 }, slot(b >= 4.6, q1, 1, 'gift wrap', { w: .6 }), slot(b >= 3.5, q0, 0, 'free over $75', { w: 1, t: 'shipping()', s: 33 }), { c: 2, w: 1, t: 'Alaska: $9.99', s: 34, q: q2 }, { w: .9 }, { w: .5 }, { w: .7, q: 1 - cl(q2) }], { lh: 50, gap: 13, sx: 1 + hit * .7, sy: 1 - hit });
  // the line that two of them want
  const lk = pr(b, 8.5, 8.9) * (1 - pr(b, 11.1, 11.5));
  if (lk > 0) { g.save(); g.globalAlpha = lk; g.lineWidth = 9; g.strokeStyle = '#fff'; const z = CALM ? 4 : 4 + 5 * Math.sin(CLOCK * TAU / 2) ** 2; rr(-186 - z, 30 - z, 372 + 2 * z, 50 + 2 * z, 18 + z); g.stroke(); g.restore(); }
  if (b > 2.3 && b < 3.5) { const [x, y] = where(A[0], T); block(x, y - Y4 - 118, 250, 56, 0, 'free over $75', { size: 31, r: .05 * Math.sin(b * 8), sx: E.back(pr(b, 2.3, 2.7)), sy: E.back(pr(b, 2.3, 2.7)) }); }
  burst(0, 55, pr(b, 3.5, 4.3), { n: 10, r0: 190, r1: 330, col: AG[0], w: 12 }); burst(0, -8, pr(b, 4.6, 5.4), { n: 10, r0: 190, r1: 330, col: AG[1], w: 12 });
  // the pink edit: carried, knocked up into the air, caught, and made on top of blue's in the end
  if (b > 2.9 && b < 11.8) {
    const p = where(A[2], T), u = pr(b, 6.6, 8.1), fly = b >= 6.6 && b < 8.1, z = E.back(pr(b, 2.9, 3.3));
    block(p[0] + (fly ? 50 * Math.sin(Math.PI * u) : 0), p[1] - Y4 - 118 - 1500 * u * (1 - u), 250, 56, 2, 'Alaska: $9.99', { size: 31, r: fly ? TAU * E.soft(u) : .05 * Math.sin(b * 8) - .16 * pr(b, 5.9, 6.5) * (b < 6.6 ? 1 : 0), sx: z, sy: z });
  }
}
function hearFront(T) {
  const b = G4(T), [cx, cy] = CORNER;
  // the green one sits on the corner, jumps down, becomes a wall, becomes a sign, and goes back to its place
  if (b < 6.45) gball([[0, 0, RY - 122 - 1500], [1.7, cx, cy, 60], [3.5, cx, cy, 0], [4, cx, cy, 30], [4.6, cx, cy, 0], [5.1, cx, cy, 30], [5.75, cx, cy, 0], [6.45, 300, 250, 150]], b, 84);
  else if (b < 11.6) {
    const s = kf(b, [[6.45, [300, 250, 84, 84, 42, 0]], [6.6, [300, 195, 46, 410, 22, 0], E.out], [7.9, [300, 195, 46, 410, 22, 0]], [8.15, [300, 215, 54, 360, 24, 0]], [8.75, [285, -290, 470, 176, 36, -.03], E.back], [11, [285, -290, 470, 176, 36, -.03]], [11.6, [cx, cy, 84, 84, 42, 0], E.in]]);
    if (b >= 6.6 && b < 7.9) s[0] -= 30 * wob(b - 6.6, 15, 4.5); const ta = pr(b, 8.5, 8.8) * (1 - pr(b, 11, 11.15));
    green(s, { lab: () => { if (ta > 0) { txt('Blue has just', 0, -14, 54, INK, { align: 'center', a: ta }); txt('changed this line.', 0, 44, 46, INK, { align: 'center', a: ta }); } } });
  } else if (T <= 60) gball([[11.6, cx, cy], [12.3, cx, cy, 50], [13, cx, cy, 30], [13.5, cx, cy, 0]], b, 84);
  burst(330, 260, pr(b, 6.6, 7.6), { n: 11, r0: 60, r1: 250, col: '#fff', w: 16 });
  burst(0, 118, pr(b, 11.8, 12.8), { n: 12, r0: 190, r1: 360, col: AG[2], w: 14 });
}

// ---- 6: for a bigger job, a copy for each. Then all of it goes back into one project
function copies(T) {
  const b = G5(T), u = E.io(pr(b, 58.9, 59.7)), m0 = 66.1, m2 = 67, big = E.back(pr(b, m2, m2 + .7));
  const fly = (x, t) => b < t - .75 ? x : mix(x, 0, E.anti(pr(b, t - .75, t))), mid = (k, t) => b > t ? Math.max(0, spr(b - t, 11, .5)) : k;
  shadow(0, FL + 14, mix(330 * (1 - u * .3), 330, big), .25);
  const side = (k, t0) => k * 345 * spr(b - t0, 8, .55);
  for (const [k, t0, t1] of [[-1, 59.4, m0], [1, 60, m2]]) if (b > t0 && b < t1) shadow(fly(side(k, t0), t1), FL + 14, 200, .22 * pr(b, t0, t0 + .6));
  const small = (x, c, t, st) => board(x, 205, 290, 370, [{ w: .8 }, { w: .5 }, { c, w: .75, q: b > t ? spr(b - t, 11, .5) : 0 }, { w: .9 }, { w: .6 }, { w: .45 }], { lh: 34, gap: 11, line: b > st ? AG[c] : null, sy: 1 - .12 * wob(b - t, 16, 6) - .1 * wob(b - st, 16, 6), sx: 1 + .07 * wob(b - t, 16, 6) });
  if (b >= 59.3 && b < m0) small(fly(side(-1, 59.4), m0), 0, 63, 60.9); if (b >= 59.9 && b < m2) small(fly(side(1, 60), m2), 2, 64.4, 61.9);
  const rows = u < 1 ? [.8, .5, .74, .7, .9, .6, .45].map((w, k) => ({ w, q: k === 2 || k > 5 ? 1 - u : 1 })) : [{ w: .8 }, { w: .5 }, { c: 0, w: .75, q: mid(0, m0) }, { c: 1, w: .7, q: mid(0, 63.7) }, { c: 2, w: .75, q: mid(0, m2) }, { w: .9 }, { w: .6 }, { w: .45 }];
  board(0, mix(mix(110, 205, u), 110, big), mix(mix(440, 290, u), 440, big), mix(mix(560, 370, u), 560, big), rows, { lh: mix(mix(44, 34, u), 46, big), gap: mix(12, 11, u), line: b > 61.6 && b < m2 ? AG[1] : null, sx: 1 + .1 * wob(b - m0, 16, 6) + .1 * wob(b - m2, 16, 6), sy: 1 - .12 * wob(b - 63.7, 16, 6) - .1 * wob(b - 61.6, 16, 6) - .08 * wob(b - 59.4, 16, 6) - .12 * wob(b - m0, 16, 6) - .12 * wob(b - m2, 16, 6) });
  for (const [t, x, c] of [[63, -345, 0], [63.7, 0, 1], [64.4, 345, 2]]) burst(x, 20, pr(b, t, t + .6), { n: 7, r0: 26, r1: 95, col: AGD[c], w: 8 });
  for (const [t, c, r] of [[m0, 0, 200], [m2, 2, 290]]) burst(0, 160, pr(b, t, t + .8), { n: 12, r0: r, r1: r + 170, col: AGD[c], w: 14 });
  gball([[57, CORNER[0], CORNER[1] - 1500], [58.6, 0, -225, 60], [59.4, 0, -225, 130], [59.95, -345, -35, 120], [60.5, 0, -35, 150], [61.1, 345, -35, 150], [62.2, 170, -330, 60], [65, 170, -330, 0], [66.1, 170, -330, 30], [67, 170, -330, 30], [68, 168, 290, 120]], b, b > 67.95 ? 1 : 84);
}
function copiesFront(T) { const b = G5(T); if (b >= 67.95) { lamp(168, 290, true, '8 passed', { s: .95 * spr(b - 67.95, 11, .42) }); burst(168, 290, pr(b, 68, 69), { n: 12, r0: 110, r1: 300, col: GDARK, w: 14 }); } }

// ---- where the agents are, all through the film. Each list goes through the world from top to bottom
const w = (y, dt, L) => L.map(([a, z, x, Y, ...r]) => [a + dt, z + dt, x, Y + y, ...r]);
const A = [
  [[-820, YP], ...w(0, 0, [[.1, .8, -520, YP, 'hop', 170], [.95, 1.4, -345, YP, 'hop', 90], [2.55, 3, -262, -40, 'hop', 70], [3, 3.35, -335, 120, 'hop', 30], [3.4, 3.8, -262, 110, 'hop', 60], [3.8, 4.4, -345, YP, 'hop', 60], [8, 8.6, -430, YP, 'hop', 150]]),
    ...w(YS[1], 0, [[12.5, 14.4, -400, 355, 'hop', 130]]), ...w(YS[2], 0, [[20.3, 22.1, -320, 300, 'hop', 130], [31.25, 31.95, -415, 300, 'hop', 120]]),
    ...w(YS[3], 0, [[36.4, 38.2, -400, 355, 'hop', 130], [44.5, 45.1, -400, 355, 'hop', 150], [45.8, 46.4, -400, 355, 'hop', 110]]),
    ...w(Y4, 46.5, [[.3, 2.1, -430, YP, 'hop', 130], [2.9, 3.5, -262, 40, 'hop', 90], [3.5, 4, -430, YP, 'hop', 40], [12.3, 13, -430, YP, 'hop', 130]]),
    ...w(Y5, 3, [[57.3, 59.1, -430, YP, 'hop', 130], [60.1, 60.9, -345, -55, 'hop', 170], [62.4, 63, -345, -55, 'hop', 130], [65.3, 66, -430, YP, 'hop', 130], [68.1, 68.8, -430, YP, 'hop', 150]])],
  [[820, YP], ...w(0, 0, [[.6, 1.3, 510, YP, 'hop', 170], [1.45, 1.9, 345, YP, 'hop', 90], [4.95, 5.4, 262, 20, 'hop', 70], [5.4, 5.75, 335, 170, 'hop', 30], [5.8, 6.2, 262, 150, 'hop', 60], [6.2, 6.8, 345, YP, 'hop', 60], [8, 8.6, 430, YP, 'hop', 150]]),
    ...w(YS[1], 0, [[12.8, 14.7, 0, 355, 'hop', 130]]), ...w(YS[2], 0, [[20.6, 22.4, 0, 300, 'hop', 130], [31.3, 32, -215, 300, 'hop', 120]]),
    ...w(YS[3], 0, [[36.6, 38.4, 0, 355, 'hop', 130], [44.65, 45.25, 0, 355, 'hop', 150], [46, 46.6, 0, 355, 'hop', 110]]),
    ...w(Y4, 46.5, [[.6, 2.4, -95, -205, 'hop', 130], [4, 4.6, -95, -205, 'hop', 80], [12.5, 13.1, -95, -205, 'hop', 90]]),
    ...w(Y5, 3, [[57.5, 59.3, 330, YP, 'hop', 130], [60.7, 61.6, 0, -55, 'hop', 250], [63.1, 63.7, 0, -55, 'hop', 130], [66.9, 67.6, -60, -245, 'hop', 70], [68.3, 68.9, -60, -245, 'hop', 90]])],
  [[40, -1000], ...w(0, 0, [[1.3, 2.1, 0, -245, 'hop', 40], [4.05, 4.6, 0, -245, 'hop', 62], [8, 8.7, 0, -245, 'hop', 80]]),
    ...w(YS[1], 0, [[13, 14.9, 400, 355, 'hop', 130]]), ...w(YS[2], 0, [[20.9, 22.7, 320, 300, 'hop', 130], [31.1, 31.85, 320, 300, 'hop', 150]]),
    ...w(YS[3], 0, [[36.8, 38.6, 400, 355, 'hop', 130], [44.9, 45.5, 400, 355, 'hop', 160], [46.2, 46.8, 400, 355, 'hop', 120]]),
    ...w(Y4, 46.5, [[.9, 2.7, 430, YP, 'hop', 130], [4.3, 5.4, 480, YP, 'run'], [5.95, 6.6, 398, YP, 'go'], [6.6, 7.3, 440, YP, 'hop', 110], [11.2, 11.8, 262, 90, 'hop', 110], [11.8, 12.3, 430, YP, 'hop', 40], [12.7, 13.4, 430, YP, 'hop', 140]]),
    ...w(Y5, 3, [[57.7, 59.5, 470, YP, 'hop', 130], [61.2, 61.9, 345, -55, 'hop', 170], [63.8, 64.4, 345, -55, 'hop', 130], [66.2, 66.9, 430, YP, 'hop', 130], [68.5, 69.2, 430, YP, 'hop', 150]])],
];
let POINTER = null;                               // where the mouse is, in the world, or null
function actors(T) {
  const n = T < 12.3 ? 0 : T < 20.3 ? 1 : T < 36.4 ? 2 : T < 46.8 ? 3 : T < 60.2 ? 4 : 5;
  const y0 = YS[n], o = [{}, {}, {}], look = (i, a) => { o[i].look = a; }, mood = (i, m) => { o[i].mood = m; };
  const at0 = i => where(A[i], T), sees = (i, x, y) => { const p = at0(i), dx = x - p[0], dy = y - p[1], d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160); return [dx / d * k, dy / d * k]; };
  if (n === 0) {
    const hold = (i, t0, t1, c) => { if (T > t0 && T < t1) { const [x, y] = at0(i); block(x, y - 104, 170, 44, c, '', { r: .03 * Math.sin(T * 9) }); o[i].hl = [x - 62, y - 88]; o[i].hr = [x + 62, y - 88]; } };
    hold(0, 1.2, 3, 0); hold(0, 3.4, 3.8, 0); hold(1, 1.8, 5.4, 1); hold(1, 5.75, 6.2, 1);
    for (const i of [0, 1, 2]) { mood(i, T < 7.95 ? 'ok' : T < 9 ? 'wow' : 'mad'); look(i, T < 7.9 ? [[.8, -.2], [-.8, -.2], [0, .9]][i] : [[.9, -.1], [-.9, -.1], [0, 1]][i]); }
    if (T > 9) { // everyone points at somebody else, and changes their mind
      const c = CALM ? 0 : CLOCK % 9, sw = c < 4.5 ? 0 : 1, pt = CALM ? 1 : E.back(pr(c, sw * 4.5, sw * 4.5 + .4)) * pr(T, 9, 9.4), jab = CALM ? 0 : 6 * Math.max(0, Math.sin(CLOCK * TAU));
      look(0, sw ? [.9, -.8] : [1, 0]); look(1, sw ? [-1, 0] : [-.8, -.9]); look(2, sw ? [.9, .8] : [-.9, .8]);
      o[0].hr = sw ? [-285 + jab, 200 - jab, pt] : [-262 + jab, 290, pt]; o[1].hl = sw ? [272 - jab, 290, pt] : [300 - jab, 200 - jab, pt];
      if (sw) o[2].hr = [140 + jab, -160, pt]; else o[2].hl = [-130 + jab, -150, pt];
    }
    if (SUSPECT != null && T > 8.6) { mood(SUSPECT, 'wow'); look(SUSPECT, [0, -.2]); o[SUSPECT].hl = o[SUSPECT].hr = null; o[SUSPECT].sq = CALM ? 0 : .02 * Math.sin(CLOCK * 24); }
    o[0].floor = o[1].floor = FL + 12;
  } else if (n === 1) {
    for (const i of [0, 1, 2]) { o[i].floor = y0 + 436; const s = CALM ? 0 : Math.sin(CLOCK * 1.6 + i); look(i, T < 14.5 ? [0, 1] : T < 18 ? [.4 - .3 * i, -.9] : [[s > 0 ? 1 : .3, -.1], [s > 0 ? 1 : -1, 0], [-.9, -.9]][i]); if (i === 2 && T > 18) o[i].sq = CALM ? 0 : .015 * Math.sin(CLOCK * 20); }
  } else if (n === 2) {
    const b = T + 4.9, out = b >= 36, on = lampOn(b), jab = CALM ? 0 : 8 * Math.max(0, Math.sin(CLOCK * TAU)), pt = E.back(pr(b, 37, 37.4)), nerv = on && !out && !CALM ? .02 * Math.sin(b * 22) : 0, lit = i => litAt(b, i);
    for (const i of [0, 1, 2]) { o[i].d = 180; o[i].floor = out ? y0 + 394 : null; o[i].alpha = lit(i); o[i].sq = lit(i) > .8 ? nerv * (i === 2 ? 1.6 : 1) : 0; }
    look(0, out ? [1, -.1] : lit(0) > .7 && on ? [.2, -1] : [.6, -.3]); look(1, out ? [1, -.1] : lit(1) > .7 && on ? [0, -1] : [-.4, -.3]); look(2, out ? (b < 37.4 ? [0, -1] : [-1, -.35]) : on ? (lit(2) > .7 ? [.1, -1] : [-.6, -.4]) : [.5, -.4]);
    for (const i of [0, 1]) mood(i, out ? (b < 37 ? 'wow' : 'mad') : on && lit(i) > .8 ? 'wow' : 'ok'); mood(2, out ? (b < 37.6 ? 'wow' : 'sad') : on && lit(2) > .8 ? 'wow' : 'ok');
    if (out) { o[2].d = mix(180, 200, E.back(pr(b, 36.1, 36.7))); if (b > 37.6) o[2].sq = .07 + (CALM ? 0 : .012 * Math.sin(CLOCK * 16)); if (pt > 0) o[1].hr = [25 + jab, y0 + 285, pt]; }
  } else if (n === 3) {
    const b = T + 8.5; for (const i of [0, 1, 2]) { o[i].floor = y0 + 436; const x = at0(i)[0]; look(i, b < 50.3 ? [cl(-x / 300, -1, 1), -.9] : b < 52.9 ? [cl((100 - x) / 300, -1, 1), -1] : [.4, -.8]); mood(i, b > 52.9 ? 'happy' : b >= 50 && b < 51.2 ? 'wow' : i === 2 ? 'sad' : 'ok'); }
    o[2].dy = [48.65, 49.6, 50].reduce((s, t) => s + (b > t - .25 ? -46 * Math.sin(Math.PI * pr(b, t - .25, t + .3)) : 0), 0);
  } else if (n === 4) {
    const b = G4(T), f = y0 + FL + 12, hand = i => { const p = at0(i); o[i].hl = [p[0] - 88, p[1] - 88]; o[i].hr = [p[0] + 88, p[1] - 88]; };
    Object.assign(o[0], { floor: f, look: b < 6 ? [.9, -.3] : b < 11 ? [1, -.3] : [.9, -.2], mood: b > 11.9 ? 'happy' : b >= 6.6 && b < 8 ? 'wow' : b > 3.7 && b < 6 ? 'happy' : 'ok' }); if (b > 2.4 && b < 3.5) hand(0);
    Object.assign(o[1], { look: b < 6.2 ? [.1, .9] : b < 11.8 ? [.9, .5] : [0, .9], mood: b > 11.9 ? 'happy' : b >= 6.6 && b < 8 ? 'wow' : 'ok' });
    const im = b >= 6.6 ? .42 * Math.exp(-(b - 6.6) * 5) * Math.cos((b - 6.6) * 9) : b > 5.2 && b < 5.95 ? .16 * Math.sin(Math.PI * pr(b, 5.2, 5.95)) : 0;
    Object.assign(o[2], { floor: f, sq: b >= 6.6 ? -im : im, lean: b > 5.2 && b < 5.95 ? .2 * pr(b, 5.2, 5.8) : 0, look: b < 6.6 ? [-1, -.2] : b < 8.1 ? [0, -1] : b < 11 ? [-.5, -1] : [-.9, -.1], mood: b > 5.9 && b < 6.6 ? 'mad' : b >= 6.6 && b < 7.6 ? 'hurt' : b >= 7.6 && b < 10 ? 'wow' : b > 11.8 ? 'happy' : 'ok' }); if (b > 3 && b < 11.8 && !(b > 6.6 && b < 7.9)) hand(2);
  } else {
    const b = G5(T); [60.1, 60.8, 61.2].forEach((t, i) => { if (b < t || (i !== 1 && b > 66 + .9 * (i / 2))) o[i].floor = y0 + FL + 12; });
    for (const i of [0, 1, 2]) { look(i, b < 59.6 ? [i === 0 ? 1 : -1, -.1] : b < 65 ? [0, .9] : [[1, -.2], [0, 1], [-1, -.2]][i]); mood(i, b >= 62 && b < 65 ? 'happy' : b > 68 ? 'happy' : 'ok'); }
  }
  // when nothing else goes on, they look at the mouse
  if (POINTER && FILM.idle && n !== 2) for (const i of [0, 1, 2]) if ((n !== 0 || SUSPECT === i) && !(n === 0 && T < 9)) look(i, sees(i, ...POINTER));
  for (const i of [2, 1, 0]) { g.save(); g.globalAlpha *= o[i].alpha ?? 1; agent(i, A[i], T, o[i]); g.restore(); }
}

// ---- the film itself
let SUSPECT = null;                                // whom the visitor points at right now
const FILM = { T: START, goal: STOPS[0], idle: false, step: 0, narrow: false, box: 0, view: [0, 0, 1] };
function fit(W, H) { // where the picture goes: to the right of the words, or above them on a narrow screen
  if (!FILM.narrow) { const box = Math.min(H * .94, W * .6); return [W * .69, H * .53, box / 1080]; }
  const box = FILM.box || Math.min(W * 1.02, H * .47); return [W / 2, 56 + box / 2, box / 1080];
}
function drawWorld(T, W, H, svh = H) {
  const [cx, cy, z0] = fit(W, svh), [x, y, z] = camera(T), s = z0 * z; FILM.view = [cx - x * s, cy - y * s, s];
  g.save(); g.translate(cx, cy); g.scale(s, s); g.translate(-x, -y);
  const top = y - cy / s, bot = y + (H - cy) / s, on = (i, f, a = 700, z = 760) => { if (YS[i] + z > top - 400 && YS[i] - a < bot + 400) { g.save(); g.translate(0, YS[i]); f(T); g.restore(); } };
  if (T < 15.5) on(0, crash); if (T > 12 && T < 22.5) on(1, riddle, 1700); if (T > 20 && T < 38.6) on(2, reveal, 1500); if (T > 35.9 && T < 48.6) on(3, solved, 1200); if (T > 46.4 && T < 62) on(4, hear, 1700); if (T > 59.9) on(5, copies, 1700);
  actors(T);
  if (T > REVEAL && T < 38.6) on(2, verdict); if (T > 46.4 && T < 62) on(4, hearFront, 1700); if (T > 69) on(5, copiesFront);
  g.restore();
}
function playFilm(s, dt, step) {
  if (!step) return drawWorld(FILM.T, s.w, s.h, FILM.svh || s.h);
  const d = FILM.goal - FILM.T; FILM.idle = Math.abs(d) < .001;
  if (FILM.idle) return false;
  if (CALM) { FILM.T = FILM.goal; return true; }
  // normal speed inside one step; faster when the reader is steps ahead; quickly backwards when they scroll up
  const from = STOPS.findLast(t => t <= FILM.T + .001) ?? START, next = STOPS.find(t => t > FILM.T + .001) ?? FILM.goal;
  const ahead = Math.max(0, FILM.goal - next), v = d > 0 ? (FILM.T > 21 && FILM.T < REVEAL ? 1.25 : 1) + ahead * .45 : -(5 + Math.max(0, -d - 12) * .8);
  FILM.T = d > 0 ? Math.min(FILM.goal, FILM.T + dt * v) : Math.max(FILM.goal, FILM.T + dt * v);
  return true;
}
