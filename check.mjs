// Compares the site with the program: node check.mjs ../code-snapshots
// Every command, option, setting and VS Code command that the site names has to exist there.
import fs from 'node:fs';
import path from 'node:path';

const repo = process.argv[2], here = path.dirname(new URL(import.meta.url).pathname);
if (!repo) { console.error('Say where the code-snapshots repository is: node check.mjs ../code-snapshots'); process.exit(2); }
const help = fs.readFileSync(path.join(repo, 'cli/HELP.md'), 'utf8'), { contributes } = JSON.parse(fs.readFileSync(path.join(repo, 'package.json'), 'utf8'));
const EVERY = ['--json', '--silent', '--verbose', '--timeout', '--help', '--version', '-h', '-V'], known = new Map(), wrong = [];
for (const [, text] of help.matchAll(/```text\n(Usage: codelapse [\s\S]*?)```/g)) {
  const [first, ...rest] = text.split('\n'), options = rest.filter(l => /^\s+-/.test(l)).flatMap(l => l.trim().split(/\s{2,}/)[0].match(/(?<![\w-])--?[a-zA-Z][\w-]*/g) ?? []);
  known.set(first.slice(17).split(/ [<[]/)[0].trim(), new Set([...options, ...EVERY]));
}
const files = [...fs.readdirSync(path.join(here, 'src/docs')).map(f => `src/docs/${f}`), 'src/home.html', 'src/js/site.js'], titles = new Set(contributes.commands.map(c => c.title.replace(/\.+$/, '')));
let count = 0;
for (const file of files) {
  const text = fs.readFileSync(path.join(here, file), 'utf8').replace(/<\/?code>/g, '`');
  for (const [all, one, more] of text.matchAll(/codelapse ([a-z][a-z-]*)((?: [^\n`}|#]*)?)/g)) {
    if (all.startsWith('codelapse in a terminal')) continue;
    const two = `${one} ${more.trim().split(/\s+/)[0]}`, name = known.has(two) ? two : one, isGroup = [...known.keys()].some(k => k.startsWith(`${one} `));
    count++;
    if (!known.has(name) || (name === one && isGroup && more.trim())) { wrong.push(`${file}: no such command: ${all.trim()}`); continue; }
    if (name === 'check') continue; // what follows belongs to the tests
    for (const [, option] of more.split('&&')[0].matchAll(/(?<=\s)(--?[a-zA-Z][\w-]*)/g)) if (!known.get(name).has(option)) wrong.push(`${file}: ${name} has no ${option}`);
  }
  for (const [, title] of text.matchAll(/\*\*CodeLapse: ([^*]+)\*\*/g)) if (!titles.has(title.replace(/\.+$/, ''))) wrong.push(`${file}: no such command in VS Code: ${title}`);
}
const table = fs.readFileSync(path.join(here, 'src/docs/settings.md'), 'utf8').split('## Settings for the command line')[0], rows = new Map([...table.matchAll(/^\| `([\w.]+)` \| `(.+?)` \|/gm)].map(m => [m[1], m[2]]));
for (const group of [contributes.configuration].flat()) for (const [key, { default: value }] of Object.entries(group.properties)) {
  const name = key.replace('vscode-snapshots.', ''), is = typeof value === 'string' ? value : JSON.stringify(value);
  if (rows.get(name) !== is) wrong.push(`src/docs/settings.md: ${name} is ${is}, the page says ${rows.get(name) ?? 'nothing'}`); rows.delete(name);
}
for (const name of rows.keys()) wrong.push(`src/docs/settings.md: no such setting: ${name}`);
console.log(`${count} commands looked up, ${wrong.length} wrong`); if (wrong.length) { console.error(wrong.join('\n')); process.exitCode = 1; }
