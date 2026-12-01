// Project root e chalan:  node check-imports.mjs
// Kaj: src/ er shob relative import thik ache kina (case shoho) ar 'credentials' er kichu baki ache kina dekhe.
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'src';
const CANDIDATES = ['', '.js', '.jsx', '.css', '/index.js', '/index.jsx'];
const IMPORT_RE = /(?:from\s+|import\s*\(?\s*)['"](\.[^'"]+)['"]/g;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]
  );

// Linux (Vercel) er moto case-sensitive check
function existsExact(p) {
  const parts = path.relative(process.cwd(), p).split(path.sep);
  let cur = '.';
  for (const part of parts) {
    if (part === '..') { cur = path.join(cur, '..'); continue; }
    if (!fs.existsSync(cur) || !fs.readdirSync(cur).includes(part)) return false;
    cur = path.join(cur, part);
  }
  return true;
}

const files = walk(SRC).filter((f) => /\.(jsx?|css)$/.test(f));
const problems = [];
const leftovers = [];

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');

  for (const m of text.matchAll(IMPORT_RE)) {
    const base = path.resolve(path.dirname(file), m[1]);
    const paths = CANDIDATES.map((c) => base + c);
    if (paths.some(existsExact)) continue;
    const caseIssue = paths.some((p) => fs.existsSync(p) && fs.statSync(p).isFile());
    problems.push(
      `${file}\n   import '${m[1]}'  →  ${caseIssue ? 'file ache kintu nam er upper/lowercase mile na' : 'file paoa jai ni'}`
    );
  }

  text.split('\n').forEach((line, i) => {
    if (/credential|skillNodes/i.test(line)) leftovers.push(`${file}:${i + 1}  ${line.trim()}`);
  });
}

console.log('\n=== Import check ===');
console.log(problems.length ? problems.join('\n\n') : 'Shob import thik ache ✓');

console.log('\n=== "credentials" er baki reference ===');
console.log(leftovers.length ? leftovers.join('\n') : 'Kono reference nei ✓');

process.exit(problems.length ? 1 : 0);
