// Builds the website: `node build.mjs`, or with --links for the clean addresses of the live site. It writes two folders:
//   dist/     the site to put online: one file for each page
//   preview/  the same site as a single page, for a private preview
import { marked } from 'marked';
import fs from 'node:fs';
import path from 'node:path';

// ---- change these when the time comes
const RELEASE = {
  extension: '',          // the version in the Marketplace, such as '1.0.0'
  cli: '3.0.0',           // codelapse-cli on npm
  date: '',               // such as 'January 5, 2027'
};
const SITE_URL = 'https://code-snapshot-docs.vercel.app'; // without a slash at the end: for the share picture and the sitemap

const DEPLOY = process.argv.includes('--deploy'), CLEAN = DEPLOY || process.argv.includes('--links');
// The page Releases shows the versions and the date once both are filled in. Until then it names neither.
const missing = Object.keys(RELEASE).filter(k => !RELEASE[k]), OUT = !missing.length;
if (missing.length === 1) { console.error(`RELEASE, at the top of build.mjs, is only half filled in: ${missing[0]} is empty. Fill in both, or neither.`); process.exit(1); }
const PLACES = [['VS Code extension', RELEASE.extension, '[Marketplace](https://marketplace.visualstudio.com/items?itemName=YukioTheSage.vscode-snapshots)'], ['Command line, `codelapse-cli`', RELEASE.cli, '[npm](https://www.npmjs.com/package/codelapse-cli)']];
const VERSIONS = (OUT ? '| | Version | Install |\n| --- | --- | --- |\n' : '| | Install |\n| --- | --- |\n') + PLACES.map(([what, version, where]) => `| ${what} |${OUT ? ` ${version} |` : ''} ${where} |`).join('\n') + (OUT ? `\n\nReleased on ${RELEASE.date}.` : '');

const here = path.dirname(new URL(import.meta.url).pathname), src = p => fs.readFileSync(path.join(here, 'src', p), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const COLORS = ['#4b93ff', '#ffc21a', '#ff62c0'];
const face = i => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="${COLORS[i]}"/><ellipse cx="33" cy="46" rx="11" ry="14" fill="#fff"/><ellipse cx="67" cy="46" rx="11" ry="14" fill="#fff"/><circle cx="35" cy="47" r="6.6" fill="#171213"/><circle cx="65" cy="47" r="6.6" fill="#171213"/></svg>`;
const copyIcon = '<svg class="cp" viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M13 4.5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h.5"/></svg><svg class="ok" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';
const cmd = c => `<div class="cmd"><code>${esc(c)}</code><button type="button" class="copy-b" data-copy="${esc(c)}" aria-label="Copy: ${esc(c)}">${copyIcon}</button><span class="tip" role="status"></span></div>`;

// ---- the docs, in the order of the menu
const GROUPS = [
  { name: 'Start', c: '#00d423', pages: [['getting-started', 'Getting started'], ['user-guide', 'In VS Code'], ['cli', 'Command line'], ['git-companion', 'Next to Git'], ['semantic-search', 'Search']] },
  { name: 'Agents', c: '#ff62c0', pages: [['ai-agents', 'Which part you need'], ['save-every-step', 'Save every step'], ['when-tests-fail', 'When tests fail'], ['why-a-line-is-there', 'Why a line is there'], ['one-folder', 'In the same folder'], ['copies', 'Copies for agents'], ['worktrees', 'Faster worktrees'], ['clean-up', 'Clean up safely'], ['linked-computers', 'Several computers']] },
  { name: 'Reference', c: '#4b93ff', pages: [['settings', 'Settings'], ['troubleshooting', 'Troubleshooting'], ['faqs', 'Questions'], ['roadmap', 'Releases'], ['developer-guide', 'Work on CodeLapse']] },
];
const PAGES = GROUPS.flatMap(gr => gr.pages.map(([slug, menu]) => {
  const raw = src(`docs/${slug}.md`), [, fm, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), get = k => JSON.parse(fm.match(new RegExp(`^${k}: (".*")$`, 'm'))[1]);
  return { slug, menu, gr, title: get('title'), description: get('description'), body: body.replace('{{versions}}', VERSIONS) };
}));
const problems = [];

function render(mode) {
  const one = mode === 'preview', out = path.join(here, one ? 'preview' : 'dist');
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'assets'), { recursive: true }); if (!one) fs.mkdirSync(path.join(out, 'docs'));
  const url = (to, from) => { const [s, a] = to.split('#'); if (!PAGES.some(p => p.slug === s)) problems.push(`no such page: ${to}`); return one ? `#docs-${s}${a ? '--' + a : ''}` : `${from === 'docs' ? '' : 'docs/'}${s}${CLEAN ? '' : '.html'}${a ? '#' + a : ''}`; };
  const fill = (t, from, more = {}) => {
    const up = from === 'docs' ? '../' : '';
    return t.replace(/\{\{(\w+)(?: ([^}]*))?\}\}/g, (all, k, v) => {
      if (k in more) return more[k];
      if (k === 'asset') return `${up}assets/${v}`; if (k === 'doc') return url(v, from); if (k === 'cmd') return cmd(v); if (k === 'face') return face(+v);
      if (k === 'home') return one ? '' : from === 'docs' ? (CLEAN ? '../' : '../index.html') : ''; if (k === 'yes') return '<i class="y"></i>Yes'; if (k === 'no') return '<i class="n"></i>No,';
      problems.push('unknown ' + all); return '';
    });
  };
  // ---- one page of the docs as HTML
  const index = [], anchors = new Set();
  const doc = p => {
    const seen = {}, id = a => one ? `docs-${p.slug}--${a}` : a; let sect = { h: '', a: '', x: '' }; const sects = [sect];
    const r = new marked.Renderer();
    r.heading = function ({ tokens, depth }) { const h = this.parser.parseInline(tokens), text = plain(h); let a = text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-'); if (a in seen) a += '-' + ++seen[a]; else seen[a] = 0; anchors.add(`${p.slug}#${a}`); sect = { h: text, a, x: '' }; sects.push(sect); return `<h${depth} id="${id(a)}">${h}<a class="anchor" href="${one ? '#' + id(a) : '#' + a}" aria-label="Link to: ${esc(text)}">#</a></h${depth}>\n`; };
    r.link = function ({ href, tokens }) { const m = href.match(/^\/docs\/([^)]+)$/); if (m) { links.push([p.slug, m[1]]); href = url(m[1], 'docs'); } else if (href.startsWith('#')) { links.push([p.slug, p.slug + href]); href = one ? '#' + id(href.slice(1)) : href; } return `<a href="${esc(href)}">${this.parser.parseInline(tokens)}</a>`; };
    r.code = ({ text, lang }) => `<div class="codeb"><pre><code>${esc(text).replace(/(^|\s)(#[^\n]*)/g, lang === 'sh' || lang === 'bash' ? '$1<span class="c">$2</span>' : '$1$2')}</code></pre><span class="copyw"><button type="button" class="copy-b" aria-label="Copy this code">${copyIcon}</button><span class="tip" role="status"></span></span></div>\n`;
    const table = r.table; r.table = function (t) { return `<div class="scroll">${table.call(this, t)}</div>`; };
    const wrap = (k) => { const f = r[k]; r[k] = function (t) { const h = f.call(this, t); sect.x += ' ' + plain(h); return h; }; }; ['paragraph', 'listitem', 'tablecell', 'code'].forEach(wrap);
    const html = marked.parse(p.body, { renderer: r });
    sects.forEach(s => (s.h || s.x) && index.push({ t: p.title, h: s.h, u: url(p.slug + (s.a ? '#' + s.a : ''), 'docs'), x: s.x.replace(/\s+/g, ' ').trim().slice(0, 3000) }));
    const i = PAGES.indexOf(p), pv = PAGES[i - 1], nx = PAGES[i + 1];
    return `<article class="doc" id="docs-${p.slug}" data-title="${esc(p.title)}"${one ? ' hidden' : ''}><h1>${esc(p.title)}</h1><p class="sub">${esc(p.description)}</p>${html}<nav class="pager" aria-label="More pages">${pv ? `<a href="${url(pv.slug, 'docs')}"><small>Before</small>${pv.menu}</a>` : ''}${nx ? `<a class="nx" href="${url(nx.slug, 'docs')}"><small>Next</small>${nx.menu}</a>` : ''}</nav></article>`;
  };
  const links = [], html = Object.fromEntries(PAGES.map(p => [p.slug, doc(p)]));
  for (const [from, to] of links) if (to.includes('#') && !anchors.has(to)) problems.push(`${from}: no such heading ${to}`);
  const menu = cur => `<nav class="docnav" aria-label="Docs"><button type="button" class="docsum" aria-expanded="false">Docs menu</button><div class="inner"><form role="search"><label for="docq">Search the docs</label><input id="docq" class="docsearch" type="search" autocomplete="off" placeholder="undo, .env, port"></form><div class="hits" hidden aria-live="polite"></div><div class="menu">${GROUPS.map(gr => `<h2 style="--c:${gr.c}">${gr.name}</h2>${gr.pages.map(([s, m]) => `<a href="${url(s, 'docs')}"${s === cur ? ' aria-current="page"' : ''}>${m}</a>`).join('')}`).join('')}</div></div></nav>`;
  const scripts = (list, from) => list.map(f => `<script src="${from === 'docs' ? '../' : ''}assets/${f}"></script>`).join('\n');
  const JS = '<script>document.documentElement.classList.add("js")</script>';
  const HOME = { title: one ? 'CodeLapse website' : 'CodeLapse: run more agents, undo what breaks', description: 'CodeLapse saves every edit your coding agents make, so you can find the one that broke your project and undo only that. For the terminal and VS Code, free and open source.' };
  const meta = (t, d, file) => SITE_URL ? `<link rel="canonical" href="${SITE_URL}/${file}">\n<meta property="og:url" content="${SITE_URL}/${file}">\n<meta property="og:image" content="${SITE_URL}/assets/share.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Three round cartoon agents around a broken project, and the words: Who broke it? Undo the one bad edit. Keep the rest.">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="CodeLapse">\n<meta name="twitter:card" content="summary_large_image">\n<link rel="apple-touch-icon" href="${SITE_URL}/assets/icon-180.png">\n<meta property="og:title" content="${esc(t)}">\n<meta property="og:description" content="${esc(d)}">` : `<meta property="og:title" content="${esc(t)}">\n<meta property="og:description" content="${esc(d)}">`;
  const page = (from, v) => fill(src('page.html'), from, v);
  if (one) {
    const main = `<div id="home-view">\n${fill(src('home.html'), '')}\n</div>\n<div id="docs-view" class="docs" hidden><div class="docs-in">${menu()}<div>${PAGES.map(p => html[p.slug]).join('\n')}</div></div></div>`;
    fs.writeFileSync(path.join(out, 'index.html'), page('', { ...HOME, bodyclass: '', head: `<meta name="claude:search" content="The website of CodeLapse, a tool that saves the edits of AI coding agents. An animated product page tells a whodunit with three round cartoon agents as you scroll, from who broke it to agents that hear each other in one folder, with a playable undo demo, a Git worktree race and what-if scenes. Then the note that tells an agent why its tests fail. The documentation is on the same page, with a menu and search. Also: landing page, product site, docs.">\n${JS}`, main, scripts: scripts(['engine.js', 'story.js', 'toys.js', 'docs-index.js', 'site.js'], '') }));
  } else {
    fs.writeFileSync(path.join(out, 'index.html'), page('', { ...HOME, bodyclass: '', head: meta(HOME.title, HOME.description, '') + '\n' + JS, main: fill(src('home.html'), ''), scripts: scripts(['engine.js', 'story.js', 'toys.js', 'site.js'], '') }));
    for (const p of PAGES) fs.writeFileSync(path.join(out, 'docs', p.slug + '.html'), page('docs', { title: `${p.title} · CodeLapse docs`, description: esc(p.description), bodyclass: 'docs-page', head: meta(p.title, p.description, `docs/${p.slug}`) + '\n' + JS, main: `<div class="docs"><div class="docs-in">${menu(p.slug)}<div>${html[p.slug]}</div></div></div>`, scripts: scripts(['engine.js', 'docs-index.js', 'site.js'], 'docs') }));
    if (CLEAN) fs.writeFileSync(path.join(out, '404.html'), page('', { title: 'Page not found · CodeLapse', description: 'This page does not exist.', bodyclass: 'docs-page', head: '<base href="/">\n<meta name="robots" content="noindex">\n' + JS, main: `<div class="docs"><div class="docs-in lost">${face(0)}<h1>Who moved it?</h1><p>This page isn’t here. The docs have a <a href="${url('getting-started', '')}">new start page</a> with a search, and the story is on the <a href="./">home page</a>.</p></div></div>`, scripts: scripts(['engine.js', 'site.js'], '') }));
    if (SITE_URL) fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...PAGES.map(p => `docs/${p.slug}`)].map(u => `<url><loc>${SITE_URL}/${u}</loc></url>`).join('')}</urlset>\n`), fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  }
  for (const f of fs.readdirSync(path.join(here, 'src/assets'))) if (!(one && ['share.png', 'icon-180.png'].includes(f))) fs.copyFileSync(path.join(here, 'src/assets', f), path.join(out, 'assets', f));
  for (const f of ['engine.js', 'story.js', 'toys.js', 'site.js']) fs.copyFileSync(path.join(here, 'src/js', f), path.join(out, 'assets', f));
  fs.copyFileSync(path.join(here, 'src/site.css'), path.join(out, 'assets/site.css'));
  fs.writeFileSync(path.join(out, 'assets/docs-index.js'), 'window.DOCS_INDEX = [\n' + index.map(x => JSON.stringify(x)).join(',\n') + '\n];\n');
  return { pages: one ? 1 : PAGES.length + 1, headings: anchors.size, links: links.length };
}
console.log('dist   ', render('dist')); console.log('preview', render('preview'));
if (!OUT) console.log('The page Releases names no versions and no date yet: RELEASE, at the top of build.mjs, is empty');
if (problems.length) { console.error('\nProblems:\n' + [...new Set(problems)].join('\n')); process.exitCode = 1; }
