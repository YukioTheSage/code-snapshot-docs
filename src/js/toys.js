// Three smaller pictures: the "What if" stage, and the end of the page. Same shapes, same agents.
const row = (c, w = .7, q = 1) => ({ c, w, q });
const PLAIN = [{ w: .8 }, { w: .55 }, { w: .9 }, { w: .5 }];
// a list of moves for an agent that comes in at t and stays
const comes = (x, y, t = 0, from = [x, y - 700]) => [from, [t, t + .9, x, y, 'hop', 60]];
function tag(s, x, y, o = {}) { pill(s, x, y, { bg: CARD, col: '#fff', font: 'mono', size: 30, w: 700, ...o }); }

const WHATIF = {
  // one side renames the file, the other one edits it
  rename: { len: 11, draw(b) {
    const m = E.io(pr(b, 5.4, 6.6)), hit = wob(b - 6.6, 15, 6), flip = Math.cos(Math.PI * pr(b, 1.8, 2.3)), done = b > 6.6;
    const lx = mix(-190, 0, m), rx = mix(190, 0, m);
    if (!done) {
      board(rx, 30, 290, 330, [{ w: .8 }, { w: .55 }, { c: 2, w: .85, q: spr(b - 3.6, 11, .5) }, { w: .9 }, { w: .5 }], { lh: 34, gap: 12, line: AG[2] });
      board(lx, 30, 290, 330, PLAIN, { lh: 34, gap: 12, line: AG[0] });
      at(lx, -185, [Math.max(.05, Math.abs(flip)), 1], 0, () => tag(flip > 0 ? 'cart.js' : 'basket.js', 0, 0, flip > 0 ? {} : { bg: AG[0], col: INK })); tag('cart.js', rx, -185);
    } else {
      board(0, 30, 320, 350, [{ w: .8 }, { w: .55 }, { c: 2, w: .85 }, { w: .9 }, { w: .5 }], { lh: 36, gap: 13, sx: 1 + .1 * hit, sy: 1 - .12 * hit }); tag('basket.js', 0, -195, { bg: AG[0], col: INK, size: 34 });
    }
    burst(0, 30, pr(b, 6.6, 7.4), { n: 11, r0: 180, r1: 320, col: GDARK, w: 13 });
    const h = b > 7 ? 'happy' : 'ok', j = b > 7 && !CALM ? 1 : 0;
    agent(0, [[-390, -600], [0, .9, -390, 150, 'hop', 60], [1.4, 1.9, -300, 40, 'hop', 60], [2.3, 2.8, -390, 150, 'hop', 40], [7, 7.6, -390, 150, 'hop', 90 * j]], b, { floor: 226, d: 130, mood: h, look: [.9, -.2] });
    agent(2, [[390, -600], [.2, 1.1, 390, 150, 'hop', 60], [3.1, 3.6, 300, 40, 'hop', 60], [3.9, 4.4, 390, 150, 'hop', 40], [7.2, 7.8, 390, 150, 'hop', 90 * j]], b, { floor: 226, d: 130, mood: h, look: [-.9, -.2] });
    gball([[5, 0, -700], [6.6, 0, -240, 0], [7.4, 0, -240, 90], [8, 0, -240, 30]], b, 70);
  } },
  // a command that would throw away what another agent has not committed
  reset: { len: 11, draw(b) {
    const push = E.in3(pr(b, 2.9, 3.6)), hit = b > 3.6, kick = 30 * wob(b - 3.6, 15, 5), F = 226, n = Math.floor(pr(b, 1, 2.2) * 16 + .01);
    board(-110, 50, 300, 330, [{ w: .8 }, { c: 0, w: .6 }, { c: 0, w: .8 }, { w: .9 }, { c: 2, w: .55 }], { lh: 34, gap: 12, line: AG[0] });
    const px = mix(350, 222, push) + (hit ? 90 * E.out(pr(b, 3.6, 4.2)) : 0), sad = pr(b, 4.4, 5);
    const z = E.back(pr(b, .8, 1.2)) * (1 - sad); if (z > 0) at(px - 20, 52 - 90 * Math.max(0, wob(b - 3.6, 9, 4)), z, hit ? .5 * wob(b - 3.6, 9, 3) : -.1 * push, () => { rr(-200, -34, 400, 72, 20); g.fillStyle = CARD; g.fill(); txt('git reset --hard'.slice(0, n), -176, 14, 37, hit ? '#ff8a80' : '#fff', { w: 700, font: 'mono' }); });
    agent(0, [[-350, -600], [0, .9, -350, 160, 'hop', 60], [6.4, 7, -350, 160, 'hop', CALM ? 0 : 80]], b, { floor: F, d: 130, mood: b > 2.9 && b < 5.4 ? 'wow' : b > 6.2 ? 'happy' : 'ok', look: [.9, -.2] });
    agent(2, [[350, -600], [.1, 1, 350, 160, 'hop', 60]], b, { dx: b > 1 ? px - 350 : 0, floor: F, d: 130, mood: hit && b < 4.8 ? 'hurt' : hit ? 'wow' : b > 2.7 ? 'mad' : 'ok', look: b > 5 ? [-.6, -.9] : [-1, -.2], hl: b > 1.2 && b < 4.4 ? [px - 82, 92] : null, hr: b > 1.2 && b < 4.4 ? [px + 82, 92] : null });
    if (b < 3.5) gball([[1.9, 90, -700], [3.5, 90, 190, 0]], b, 90);
    else { const s = kf(b, [[3.5, [90, 190, 90, 90, 45, 0]], [3.64, [90, 40, 40, 370, 20, 0], E.out], [5, [90, 40, 40, 370, 20, 0]], [5.6, [110, -190, 520, 150, 34, -.03], E.back], [18, [110, -190, 520, 150, 34, -.03]]]); s[0] -= b < 5 ? kick : 0; const a = pr(b, 5.4, 5.7); green(s, { lab: () => { txt('Blue hasn’t', 0, -8, 46, INK, { align: 'center', a }); txt('committed this yet.', 0, 44, 46, INK, { align: 'center', a }); } }); }
    burst(110, 130, pr(b, 3.6, 4.5), { n: 10, r0: 50, r1: 200, col: INK, w: 12 });
  } },
  // a copy goes, the edited .env in it is caught, and both come back
  env: { len: 11, draw(t0) {
    g.save(); g.translate(0, -112); g.scale(.8, .8);
    const b = t0 + 108.9, F = 250, door = spr(b - 110.95, 9, .6) * (1 - E.io(pr(b, 116.55, 117.1))), t = b - 111.1, back = b >= 115.55, up = spr(b - 115.6, 6.5, .5), fall = t <= 0 ? 0 : 30 * t + 520 * t * t;
    g.save(); g.beginPath(); g.rect(-215, F + 8, 430, 4000); g.clip(); g.globalAlpha = cl(door); g.fillStyle = '#c3cbc2'; g.fillRect(-215, F + 8, 430, 4000); g.restore();
    const drop = 1 - spr(t0 - .2, 8, .6), py = back ? mix(900, F - 160, up) : F - 160 + fall - 700 * drop;
    board(0, py, 340, 300, [{ w: .8 }, { c: 2, w: .62 }, { w: .5 }, { w: .9 }, { w: .42 }], { line: AG[2], r: back ? .06 * wob(b - 115.8, 8, 3) : -.2 * Math.max(0, t), lh: 34, gap: 12 });
    const ty = kf(b, [[111, 330], [112, 330], [112.15, 352, E.out], [112.5, 326], [112.8, 330], [114.8, 330], [115.3, 362], [115.6, 205, E.out], [116.4, 205]]);
    const tray = kf(b, [[110.9, [560, 60, 96, 96, 48, 0]], [111.6, [0, ty, 300, 46, 23, 0], E.out], [112.6, [0, ty, 300, 46, 23, 0]], [112.95, [0, ty + 18, 430, 86, 43, 0], E.back], [115.1, [0, ty + 18, 430, 86, 43, 0]], [115.3, [0, ty, 300, 46, 23, 0]], [115.7, [0, ty, 300, 46, 23, 0]], [116.1, [210, 60, 96, 96, 48, 0]]]);
    let kx = 64, ky = F - 210 - 700 * drop, kr = -.07;
    if (b >= 111.2 && b < 112) { const q = (b - 111.2) / .8; kx = mix(64, 0, q); ky = mix(F - 210, 253, q * q); kr = -.07 + .5 * Math.sin(q * Math.PI); }
    else if (b >= 112 && b < 115.55) { const e = b - 112; kx = 0; ky = ty - 77 - Math.abs(Math.sin(e * 4.2)) * 70 * Math.exp(-e * 2.6); kr = .12 * wob(e, 8, 3); }
    else if (b >= 115.55) { const q = pr(b, 115.55, 116.5); kx = mix(0, 64, q); ky = q < 1 ? mix(ty - 77, F - 210, q) - 680 * q * (1 - q) : py - 50; kr = q < 1 ? -.07 + TAU * E.io(q) : -.07; }
    keycard(kx, ky, kr, 1 + .1 * wob(b - 116.5, 14, 5));
    if (b < 110.9) gball([[109, 560, -700], [110.2, 560, 60, 0], [110.9, 560, 60, 20]], b, 96);
    else if (b < 116.1) { const ta = pr(b, 112.8, 113) * (1 - pr(b, 115, 115.15)); green(tray, { lab: () => txt('kept for 30 days', 0, 15, 46, INK, { align: 'center', a: ta }) }); }
    else gball([[116.1, 210, 60], [116.7, 128, F - 356, 50], [117.4, 128, F - 356, 50], [118.6, 128, F - 356, 0]], b, 92);
    burst(0, 300, pr(b, 112, 112.8), { n: 9, r0: 90, r1: 210, col: INK, w: 10 }); burst(64, F - 210, pr(b, 116.5, 117.4), { n: 12, r0: 110, r1: 250, col: GDARK, w: 13 });
    for (const s of [-1, 1]) { g.fillStyle = INK; rr(s < 0 ? -560 : 215, F, 345, 22, 11); g.fill(); at(s * 215, F + 11, 1, s * -1.62 * door, () => { rr(s < 0 ? 0 : -215, -11, 215, 22, 11); g.fillStyle = '#4a3f42'; g.fill(); }); }
    const wow = b >= 111.05 && b < 112.6, glad = b >= 116.3, hop = CALM ? 0 : 150;
    agent(2, [[-380, -700], [109, 109.9, -380, 175, 'hop', 60], [110.6, 111.1, -400, 175, 'hop', 50], [116.4, 117, -400, 175, 'hop', hop]], b, { floor: F, mood: wow ? 'wow' : glad ? 'happy' : 'ok', look: b < 111 ? [.9, -.2] : b < 115.5 ? [1, .8] : [1, -.4] });
    g.restore();
  } },
  // the program is stopped halfway
  stopped: { len: 12, draw(b) {
    const T0 = [1.2, 1.9, 2.6, 6.6, 7.1], off = b > 3.2 && b < 5.6, F = 170;
    g.fillStyle = INK; rr(-430, F + 32, 860, 14, 7); g.fill();
    board(-230, 40, 260, 270, [], { line: '#8d8586' }); board(230, 40, 260, 270, [], { line: AG[1] });
    for (let i = 0; i < 5; i++) { let u = pr(b, T0[i], T0[i] + .7); if (i === 3) u = b < 6 ? .5 * pr(b, 2.9, 3.2) : mix(.5, 1, pr(b, 6.1, 6.7)); const y0 = -42 + i * 42, x = mix(-230, 230, E.io(u)), y = y0 - 260 * u * (1 - u) + (i === 3 && off ? 300 * E.in(pr(b, 3.2, 3.8)) * 0 : 0); block(x, y, 180, 30, 1, '', { rad: 12, lip: 6, col: off ? '#a08a4a' : undefined, r: u > 0 && u < 1 ? .2 * Math.sin(u * 6) : 0 }); }
    const s = spr(b - 3.2, 11, .45) * (1 - pr(b, 5.4, 5.7)); if (s > 0) pill('stopped', 0, -190, { bg: RED, col: '#fff', size: 46, sc: s });
    const e = spr(b - 8.1, 10, .5); if (e > 0) { pill('complete', 230, -150, { size: 38, sc: e }); burst(230, 40, pr(b, 8.1, 9), { n: 11, r0: 170, r1: 290, col: GDARK, w: 12 }); }
    gball([[4.6, -480, -400], [5.6, 0, -95, 60], [6.4, 0, -95, 60], [7, 0, -95, 60], [7.6, 0, -95, 60], [8.4, 0, -95, 0]], b, 80);
    agent(1, comes(0, 135, 0), b, { floor: F + 34, d: 130, mood: off ? 'wow' : b > 8.1 ? 'happy' : 'ok', look: off ? [0, -1] : b > 5.6 ? [.8, -.4] : [-.8, -.3] });
  } },
  // code that was deleted long ago
  deleted: { len: 11, draw(b) {
    const f = E.out(pr(b, .2, 1.4)), look = kf(b, [[2.2, 4], [2.9, 4], [3.3, 3], [3.8, 3], [4.2, 2], [4.7, 2], [5.1, 1]]), got = b > 5.6, up = E.back(pr(b, 5.6, 6.3));
    for (const i of [0, 2, 3, 4, 1]) { const x = mix(0, -300 + 150 * i, f), y = 40 + (i === 1 ? -36 * up : 0); board(x, y, 210, 270, i <= 1 ? [{ w: .8 }, { c: 1, w: .9 }, { c: 1, w: .7 }, { w: .6 }] : [{ w: .8 }, { w: .6 }, { w: .75 }], { lh: 30, gap: 12, line: i === 1 && got ? GREEN : got ? mixc('#4a3f42', '#b9b3b1', pr(b, 5.6, 6.2)) : '#4a3f42', fill: got && i !== 1 ? mixc(PAGE, '#a49d9b', pr(b, 5.6, 6.2)) : PAGE }); }
    if (f > .9) { txt('older', -300, 232, 32, '#5c5254', { align: 'center' }); txt('now', 300, 232, 32, '#5c5254', { align: 'center' }); }
    const lx = -300 + 150 * look, r = 86 * E.back(pr(b, 1.7, 2.2)); if (r > 0) { g.lineWidth = 20; g.strokeStyle = GDARK; g.beginPath(); g.arc(lx, 26 - 36 * up, r, 0, 7); g.stroke(); g.strokeStyle = GREEN; g.beginPath(); g.arc(lx, 20 - 36 * up, r, 0, 7); g.stroke(); }
    if (got) { pill('deleted since, still found', 0, -210, { size: 38, sc: spr(b - 5.9, 10, .5) }); burst(-150, 0, pr(b, 5.6, 6.5), { n: 12, r0: 150, r1: 280, col: GDARK, w: 12 }); }
  } },
  // a command changes files, not an edit
  command: { len: 11, draw(b) {
    const X = i => -270 + 180 * i; g.fillStyle = '#b9b3b1'; rr(-420, 148, 840, 18, 9); g.fill();
    for (let i = 0; i < 4; i++) { const t = [0, .3, 3.4, 5.6][i], s = i < 2 ? 1 : spr(b - t, 9, .5); if (s <= 0) continue; if (i) link(X(i - 1) + 66, X(i) - 66, 70, 70); block(X(i), 70 - (1 - Math.min(1, s)) * 300, 144, 144, i === 2 ? null : 0, i === 2 ? '' : 'edit', { col: i === 2 ? CARD : undefined, size: 40, rad: 26, sy: .8 + .2 * s, sx: 1.2 - .2 * s }); if (i === 2) { txt('$', X(2) - 52, 84, 52, GREEN, { w: 700, font: 'mono' }); txt('run', X(2) - 16, 84, 38, '#fff', { w: 700, font: 'mono' }); } if (b > t + .6) tick(X(i) + 48, 22, spr(b - t - .6, 12, .5), i === 2 ? GREEN : INK); }
    const n = Math.floor(pr(b, 1.4, 3) * 14 + .01); if (b > 1.1) { const s = E.back(pr(b, 1.1, 1.5)); at(0, -160, s, 0, () => { rr(-250, -46, 500, 92, 26); g.fillStyle = CARD; g.fill(); let x = -210; x += txt('$ ', x, 13, 40, GREEN, { w: 700, font: 'mono' }); txt('npm run format'.slice(0, n), x, 13, 40, '#fff', { w: 700, font: 'mono' }); }); }
    gball([[3.2, 90, -600], [4, 90, -40, 0], [4.8, 90, -40, 60], [6.2, 270, -40, 110], [7, 270, -40, 50]], b, 72); burst(90, 120, pr(b, 4, 4.7), { n: 8, r0: 80, r1: 170, col: '#5c5254', w: 9 });
    agent(0, comes(-380, -90, .2), b, { d: 120, mood: b > 6.2 ? 'happy' : 'ok', look: b < 3.4 ? [1, -.4] : [1, .6], floor: null });
  } },
};
const WI = { key: 'reset', t: 0 };
function drawWhatif(s, dt, step) {
  const v = WHATIF[WI.key], was = WI.t;
  if (step) { WI.t = CALM ? v.len : WI.t + dt; if (WI.t > v.len + 5 && !CALM) WI.t = 0; return WI.t !== was; }
  const k = Math.min(s.w / 1000, s.h / 620); g.save(); g.translate(s.w / 2, s.h / 2); g.scale(k, k); v.draw(Math.min(WI.t, v.len + 5)); g.restore();
}

// ---- the end: the ball becomes the dot of the logo, and the agents cheer
const END = { t: 0 };
function drawEnd(s, dt, step) {
  const was = END.t; if (step) { END.t = CALM ? 12 : Math.min(12, END.t + dt); return END.t !== was; }
  const b = END.t, k = Math.min(s.w / 1000, s.h / 560), F = 230; g.save(); g.translate(s.w / 2, s.h / 2); g.scale(k, k);
  shadow(-250, F + 8, 170, .16);
  const S = 400, bs = spr(b - .3, 8, .5), dx = -450 + S * .7344, dy = F - S * .965 + S * .2803;
  if (bs > 0) at(-250, F, [bs, bs], -.1 * wob(b - .5, 8, 3), () => { g.save(); g.translate(-S / 2, -S * .965); g.scale(S / 1024, S / 1024); g.fillStyle = INK; g.fill(LOGO); g.fillStyle = '#fff'; g.fill(LOGO_CODE); g.restore(); });
  const hit = b > 2.2, r = S * .2139 * (1 + .14 * wob(b - 2.2, 12, 4)), y = hit ? dy : mix(-900, dy, E.in(pr(b, 1.2, 2.2))); g.fillStyle = GREEN; g.beginPath(); g.arc(dx, y, r, 0, 7); g.fill();
  burst(dx, dy, pr(b, 2.2, 3.2), { n: 12, r0: 110, r1: 230, col: GREEN, w: 14 });
  const P = [60, 225, 390], c = CALM ? 0 : CLOCK % 8;
  for (const i of [0, 1, 2]) {
    const t = 1 + i * .3, M = [[P[i], -800], [t, t + 1, P[i], F - 80, 'hop', 40]]; if (b > 4) { const z = b - c; for (const o of [z, z + 8]) M.push([o + 3 + i * .22, o + 3.7 + i * .22, P[i], F - 80, 'hop', 130]); }
    agent(i, M, b, { d: 156, floor: F, mood: b > 2.4 ? 'happy' : 'ok', look: [-.8, -.6] });
  }
  g.restore();
}
