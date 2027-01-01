// The page itself: the film follows the scroll position, and everything you can press.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const NAMES = ['Blue', 'Yellow', 'Pink'];
const faceSvg = (i, sad) => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="${AG[i]}"/><ellipse cx="33" cy="46" rx="11" ry="14" fill="#fff"/><ellipse cx="67" cy="46" rx="11" ry="14" fill="#fff"/><circle cx="35" cy="${sad ? 50 : 47}" r="6.6" fill="#171213"/><circle cx="65" cy="${sad ? 50 : 47}" r="6.6" fill="#171213"/></svg>`;

// ---- motion: follows the system setting until the visitor chooses
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
const mq = matchMedia('(prefers-reduced-motion: reduce)');
function setCalm(v) { CALM = v; root.classList.toggle('calm', v); const l = $('#motion-label'); if (l) l.textContent = v ? 'Play motion' : 'Pause motion'; const b = $('#motion'); if (b) b.title = v ? 'Play motion' : 'Pause motion'; STAGES.forEach(s => { s.dirty = true; }); }
const saved = store.get('codelapse-motion'); setCalm(saved ? saved === 'off' : mq.matches);
mq.addEventListener('change', () => { if (!store.get('codelapse-motion')) setCalm(mq.matches); });
$('#motion')?.addEventListener('click', () => { setCalm(!CALM); store.set('codelapse-motion', CALM ? 'off' : 'on'); });

// ---- copy buttons
document.addEventListener('click', async e => {
  const b = e.target.closest('.copy-b'); if (!b) return;
  const tip = b.parentElement.querySelector('.tip'), text = b.dataset.copy ?? b.closest('.codeb').querySelector('code').innerText.trim();
  let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; }
  clearTimeout(b.timer); b.toggleAttribute('data-copied', ok); tip.textContent = ok ? 'Copied' : 'Copy failed';
  b.timer = setTimeout(() => { b.removeAttribute('data-copied'); tip.textContent = ''; }, 2000);
});

// ---- the story
const film = $('#film');
if (film) {
  const story = $('#story'), acts = $$('.act'), copies = acts.map(a => $('.copy', a)), red = $('#flood-red'), pink = $('#flood-pink'), why = $('#why'), narrow = matchMedia('(max-width: 899px) and (max-aspect-ratio: 5/4)');
  let guess = null;
  const place = (n, x, y) => { const [vx, vy, s] = FILM.view; n.style.setProperty('--x', vx + x * s + 'px'); n.style.setProperty('--y', vy + y * s + 'px'); };
  const flags = () => {
    const r = FILM.T >= 8, p = FILM.T >= REVEAL;
    if (red.classList.contains('on') !== r) { place(red, 0, 115); red.classList.toggle('on', r); }
    if (pink.classList.contains('on') !== p) { if (p) place(pink, 320, 3300); pink.classList.toggle('on', p); why.classList.toggle('found', p); }
  };
  stage(film, (s, dt, step) => { const m = playFilm(s, dt, step); if (step) flags(); return m; });
  const follow = () => {
    const H = innerHeight; let k = 0;
    // measure everything first and write afterwards, so the browser lays the page out once
    const at = acts.map(a => a.getBoundingClientRect()), pin = $('.pin').offsetHeight, box = narrow.matches ? copies[0].offsetTop - 62 : 0; at.forEach((r, i) => { if (r.top < H * .55) k = i; });
    if (narrow.matches) at.forEach((r, i) => copies[i].style.setProperty('--o', cl(1 + (r.bottom - H) / (H * .16))));
    FILM.goal = STOPS[k]; FILM.step = k; FILM.svh = pin; FILM.narrow = narrow.matches; FILM.box = box;
  };
  let asked = false; addEventListener('scroll', () => { if (!asked) { asked = true; requestAnimationFrame(() => { asked = false; follow(); }); } }, { passive: true }); addEventListener('resize', follow); narrow.addEventListener('change', follow); follow();
  // opened in the middle of the page: start there, not at the beginning
  if (FILM.step > 0) { FILM.T = STOPS[FILM.step - 1]; }

  const accuse = i => {
    guess = i; $$('.suspect').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
    $('#verdict').textContent = i === 2 ? 'You got it. It was pink, while tidying up.' : `You said ${NAMES[i].toLowerCase()}. It was pink, while tidying up.`;
    why.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'start' });
  };
  $$('.suspect').forEach(b => {
    const i = +b.dataset.i, on = () => { SUSPECT = i; }, off = () => { SUSPECT = guess; };
    b.addEventListener('click', () => accuse(i)); b.addEventListener('pointerenter', on); b.addEventListener('focus', on); b.addEventListener('pointerleave', off); b.addEventListener('blur', off);
  });
  // the agents in the picture can be pressed too, and they follow the mouse with their eyes
  const under = () => { if (!POINTER || FILM.T > 12.05 || FILM.T < 8.6) return -1; return [0, 1, 2].find(i => { const p = where(A[i], FILM.T); return Math.hypot(p[0] - POINTER[0], p[1] - POINTER[1]) < 95; }) ?? -1; };
  const track = e => { const [vx, vy, s] = FILM.view; POINTER = [(e.clientX - vx) / s, (e.clientY - vy - film.getBoundingClientRect().top) / s]; };
  story.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; track(e); const i = under(); story.style.cursor = i >= 0 ? 'pointer' : ''; if (!e.target.closest('.suspect')) SUSPECT = i >= 0 ? i : guess; });
  story.addEventListener('pointerleave', () => { POINTER = null; });
  story.addEventListener('click', e => { if (e.target.closest('button, a')) return; track(e); const i = under(); if (e.pointerType !== 'mouse') POINTER = null; if (i >= 0) accuse(i); });
}

// ---- your turn: a replica of one small project
const code = $('#code');
if (code) {
  const REQ = [
    { id: 'request-4706224f7540', who: 0, ask: 'Add discount codes.', edits: '2 edits', said: 'Added SAVE10 and HALF.', on: true },
    { id: 'request-7ee28af17fe9', who: 2, ask: 'Tidy up the subtotal loop.', edits: '1 edit', said: 'Shorter names in subtotal().', on: true },
    { id: 'request-3447e34ea02d', who: 1, ask: 'Add 7% sales tax.', edits: '2 edits', said: 'Added tax(), 7% of the amount.', on: true },
  ];
  const [cp, td, tx] = [0, 1, 2];
  const L = [ // [text, request that wrote it, request that must be out]
    ['const COUPONS = { SAVE10: 0.1, HALF: 0.5 };', cp], ['', cp], ['function coupon(amount, code) {', cp], ['  return Math.round(amount * (COUPONS[code] ?? 0));', cp], ['}', cp], ['', cp],
    ['function subtotal(items) {'], ['  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);', td], ['  return items.reduce((sum, item) => sum + item.price * item.qty, 0);', null, td], ['}'], [''],
    ['function tax(amount) {', tx], ['  return Math.round(amount * 0.07);', tx], ['}', tx], ['', tx],
    ['function shipping(amount) {'], ['  return amount >= 5000 ? 0 : 499;'], ['}'], [''], ['function total(items) {'], ['  const sum = subtotal(items);'], ['  return sum + shipping(sum);'], ['}'], [''],
    ['module.exports = {'], ['  coupon,', cp], ['  subtotal,'], ['  tax,', tx], ['  shipping,'], ['  total,'], ['};'],
  ].map(([text, by = null, not = null], key) => ({ key, text, by, not }));
  const TESTS = [['subtotal', () => !REQ[td].on], ['shipping', () => true], ['coupons', () => REQ[cp].on], ['tax', () => REQ[tx].on], ['total', () => !REQ[td].on]];
  const shown = () => L.filter(l => (l.by == null || REQ[l.by].on) && (l.not == null || !REQ[l.not].on));
  const cmd = $('#t-cmd'), out = $('#t-out'), reqs = $('#reqs'), tests = $('#tests'), total = $('#total');
  let picked = 7, last = -1;
  const say = (c, ...p) => { cmd.textContent = c; out.replaceChildren(...p); };
  const P = (t, c = '') => el('p', { textContent: t, className: c });
  const paint = t => { const f = el('span', { className: 'src' }); t.split(/\b(const|function|return)\b/).forEach((s, i) => f.append(i % 2 ? el('span', { className: 'kw', textContent: s }) : s)); return f; };
  function ask(key) {
    const list = shown(), n = list.findIndex(l => l.key === key), l = list[n]; if (!l) return; picked = key;
    $$('.line', code).forEach(b => { const on = +b.dataset.k === key; b.setAttribute('aria-pressed', String(on)); b.tabIndex = on ? 0 : -1; });
    const c = `codelapse why src/cart.js:${n + 1}`;
    if (l.by == null) return say(c, P('It was there before the agents started.', 'who'), P('No agent has changed this line.'));
    const r = REQ[l.by], who = el('p', { className: 'who', innerHTML: faceSvg(r.who) }); who.append(`${NAMES[r.who]} wrote it.`);
    say(c, who, P(`You asked: “${r.ask}”`), P(`It answered: “${r.said}”`));
  }
  function lines(before) {
    const list = shown(), old = new Set(before); if (!list.some(l => l.key === picked)) picked = list.find(l => l.key === 7 || l.key === 8).key;
    code.replaceChildren(...list.map((l, i) => {
      const b = el('button', { type: 'button', className: 'line' }, el('i', { textContent: i + 1 }), paint(l.text)); b.dataset.k = l.key; if (l.by != null) b.dataset.o = REQ[l.by].who;
      b.setAttribute('aria-label', `Line ${i + 1}: ${l.text || 'empty'}`); b.setAttribute('aria-pressed', String(l.key === picked)); b.tabIndex = l.key === picked ? 0 : -1;
      const li = el('li', {}, b); if (before && !old.has(l.key) && !CALM && li.animate) requestAnimationFrame(() => { li.animate([{ height: 0, opacity: 0 }, { height: li.offsetHeight + 'px', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' }); b.animate([{ backgroundColor: '#5b4d20' }, { backgroundColor: 'transparent' }], { duration: 1100 }); });
      return li;
    }));
  }
  function run() {
    const res = TESTS.map(([n, f]) => [n, f()]), bad = res.filter(r => !r[1]).length;
    tests.replaceChildren(...res.map(([n, ok], i) => { const li = el('li', { className: ok ? '' : 'bad', innerHTML: `<span class="dot"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${ok ? 'M3 8.5l3.4 3.4L13 4.6' : 'M4 4l8 8M12 4l-8 8'}"/></svg></span>` }); li.append(n, el('span', { className: 'vh', textContent: ok ? ' passed' : ' failed' })); if (!CALM && li.animate) li.firstChild.animate([{ scale: 0 }, { scale: 1.25, offset: .7 }, { scale: 1 }], { duration: 320, delay: i * 80, fill: 'backwards' }); return li; }));
    const text = bad ? `${bad} failed, ${5 - bad} passed` : '5 passed'; total.textContent = text; total.className = bad ? 'bad' : 'good';
    return bad;
  }
  function asks() {
    reqs.replaceChildren(...REQ.map((r, i) => {
      const b = el('button', { type: 'button', textContent: r.on ? 'Take back' : 'Bring back' }); b.setAttribute('aria-label', `${b.textContent}: ${r.ask}`);
      b.addEventListener('click', () => toggle(i));
      const t = el('div', {}, el('b', { textContent: r.ask }), el('span', { textContent: r.on ? `${NAMES[r.who]}, ${r.edits}` : 'Taken back' }));
      const li = el('li', { className: r.on ? '' : 'out', innerHTML: faceSvg(r.who) }); li.append(t, b); return li;
    }));
  }
  async function toggle(i) {
    const r = REQ[i], before = shown().map(l => l.key); r.on = !r.on; const now = new Set(shown().map(l => l.key));
    if (!CALM && code.animate) { const gone = $$('.line', code).filter(b => !now.has(+b.dataset.k)).map(b => b.parentElement); await Promise.all(gone.map(li => li.animate([{ height: li.offsetHeight + 'px', opacity: 1 }, { height: 0, opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished)); }
    lines(before); asks(); $$('button', reqs)[i].focus({ preventScroll: true }); const bad = run();
    const good = REQ[td].on ? 'The broken line is still there.' : REQ.every((q, k) => q.on || k === td) ? 'Only the bad edit is gone. Coupons and tax still work.' : 'That one was fine. Bring it back.';
    say(r.on ? (last === i ? 'codelapse agent undo last' : 'codelapse agent undo <id of that undo>') : `codelapse agent undo ${r.id}`, P(r.on ? 'Undid the undo.' : 'Undone in 1 file.', 'who'), P(r.on ? 'An undo is a step as well, so it can be taken back.' : bad ? good : 'Only the bad edit is gone. Coupons and tax still work.')); last = i;
  }
  code.addEventListener('click', e => { const b = e.target.closest('.line'); if (b) ask(+b.dataset.k); });
  code.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key], all = $$('.line', code), i = all.indexOf(e.target); if (!d || i < 0) return; e.preventDefault(); const n = all[Math.min(all.length - 1, Math.max(0, i + d))]; ask(+n.dataset.k); n.focus(); });
  lines(); asks(); run(); ask(7);
}

// ---- the note after failed tests: it comes line by line
const note = $('#note');
if (note) {
  $$('.term > *, .fixed', note).forEach((n, i) => n.style.setProperty('--i', i));
  const seen = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { note.classList.add('go'); seen.disconnect(); } }, { threshold: .35 }); seen.observe(note);
}

// ---- the race: each bar grows for as long as the command takes, times five
const lanes = $('#lanes');
if (lanes) {
  const all = $$('.lane', lanes); let timers = []; all.forEach(l => l.style.setProperty('--ms', l.dataset.ms));
  const race = () => {
    timers.forEach(cancelAnimationFrame); timers = []; if (CALM) return;
    all.forEach((l, i) => {
      const ms = +l.dataset.ms, D = ms * 5, b = $('b', l), t0 = performance.now(); $('i', l).animate([{ transform: 'translateX(-101%)' }, { transform: 'none' }], { duration: D, easing: 'linear', fill: 'backwards' });
      const tick = now => { const v = Math.min(ms, (now - t0) / 5); b.textContent = `${Math.max(0, Math.round(v))} ms`; if (v < ms) timers[i] = requestAnimationFrame(tick); else { b.textContent = `${ms} ms`; b.animate([{ scale: 1.3 }, { scale: 1 }], { duration: 300, easing: 'ease-out' }); } }; timers[i] = requestAnimationFrame(tick);
    });
  };
  $('#again').addEventListener('click', race);
  const seen = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { race(); seen.disconnect(); } }, { threshold: .6 }); seen.observe(lanes);
}

// ---- what if
const wi = $('#wi');
if (wi) {
  stage(wi, drawWhatif); const tabs = $$('.tabs [role=tab]');
  const choose = (t, focus) => { tabs.forEach(o => { const on = o === t; o.setAttribute('aria-selected', String(on)); o.tabIndex = on ? 0 : -1; $('#' + o.getAttribute('aria-controls')).hidden = !on; }); WI.key = t.id.slice(3); WI.t = CALM ? WHATIF[WI.key].len : 0; STAGES.forEach(s => { s.dirty = true; }); if (focus) t.focus(); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => { choose(t); if (innerWidth < 900) wi.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'center' }); }); t.addEventListener('keydown', e => { const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n == null) return; e.preventDefault(); choose(tabs[(n + tabs.length) % tabs.length], true); }); });
}
if ($('#end')) stage($('#end'), drawEnd);
if (STAGES.length) { requestAnimationFrame(loop); document.fonts?.ready.then(() => STAGES.forEach(s => { s.dirty = true; })); }

// ---- what can be scrolled sideways can be scrolled with the keyboard too
const sideways = () => $$('.scroll, .shot, .lines, .codeb pre').forEach(n => { if (n.scrollWidth > n.clientWidth + 1) n.tabIndex = 0; else n.removeAttribute('tabindex'); });
addEventListener('resize', sideways); addEventListener('load', sideways); addEventListener('hashchange', () => setTimeout(sideways));

// ---- docs: the menu on a phone, search, and pages that live in one file in the preview
$$('.docsum').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));
$$('.docsearch').forEach(q => {
  const hits = $('.hits', q.closest('.docnav')), menu = $('.menu', q.closest('.docnav'));
  q.addEventListener('input', () => {
    const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean); menu.hidden = words.length > 0; hits.hidden = !words.length; if (!words.length) return;
    const found = (window.DOCS_INDEX || []).map(d => { const h = (d.t + ' ' + d.h).toLowerCase(), x = d.x.toLowerCase(); let s = 0; for (const w of words) { if (h.includes(w)) s += 6; else if (x.includes(w)) s += 1; else return null; } return { d, s }; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 12);
    hits.replaceChildren(...(found.length ? found.map(({ d }) => { const a = el('a', { href: d.u, textContent: d.h || d.t }); a.append(el('small', { textContent: d.h ? d.t : d.x.length > 60 ? d.x.slice(0, 60).replace(/\W+\w*$/, '…') : d.x })); return a; }) : [el('p', { textContent: 'Nothing found. Try another word.' })]));
  });
  q.closest('form')?.addEventListener('submit', e => { e.preventDefault(); $('a', hits)?.click(); });
});
const one = $('#docs-view'); // only in the preview, where all pages are one file
if (one) {
  const home = $('#home-view'), pages = $$('.doc', one), base = document.title, titles = Object.fromEntries(pages.map(p => [p.id, p.dataset.title]));
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1)); if (h === 'main') return; const [page, at] = h.split('--'), doc = pages.find(p => p.id === page), wasDocs = !one.hidden;
    home.hidden = !!doc; one.hidden = !doc; document.body.classList.toggle('docs-page', !!doc); document.title = doc ? `${titles[page]} · CodeLapse docs` : base;
    if (doc) {
      pages.forEach(p => { p.hidden = p !== doc; }); $$('.docnav .menu a', one).forEach(a => a.getAttribute('href') === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); $$('.docsum', one).forEach(b => b.setAttribute('aria-expanded', 'false'));
      const t = at && document.getElementById(h); if (t) t.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
    } else if (wasDocs) { const t = h && document.getElementById(h); if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: 'instant' })); else scrollTo({ top: 0, behavior: 'instant' }); }
  };
  addEventListener('hashchange', route); route();
}
}
