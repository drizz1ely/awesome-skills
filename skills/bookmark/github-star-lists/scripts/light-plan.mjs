#!/usr/bin/env node
// Build a full plan.json for LIGHT mode from a backup snapshot + moves.json.
// Light mode keeps every existing list (same names / descriptions / membership),
// and only moves already-listed starred repos to another EXISTING list.
// Usage: node scripts/light-plan.mjs [--dir <workdir>] [--backup <backup.json>] [--moves <moves.json>] [--out <plan.json>] [--md]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const HELP = `Usage: node scripts/light-plan.mjs [--dir <workdir>] [--backup <backup.json>] [--moves <moves.json>] [--out <plan.json>] [--md]

Reads a backup snapshot (from snapshot.mjs) and a moves.json file:
{
  "moves": [
    { "repo": "owner/repo", "to": "EXACT existing list name", "reason": "why", "from": "optional expected list" }
  ]
}
Builds the full plan.json (same schema as deep mode, only changed memberships differ) and
validates every move:
  - repo is starred in the backup and currently in at least one existing list
    (unlisted stars are left untouched in light mode)
  - target list already exists (exact name match, emoji included)
  - not already in the only target list; no repo moved twice
  - a repo currently in MULTIPLE lists is accepted as a move: it is removed from all
    current lists and placed in the single target list (strict-one-list normalization);
    any multi-list repo WITHOUT a move entry is a problem (pick one target via moves.json)
  - backup has no stale (non-starred) list members (cleanup needs deep mode)

Options:
  --dir <workdir>      default: ~/.cache/gh-star-lists
  --backup <file>      default: newest backup-*.json in workdir (by mtime)
  --moves <file>       default: <workdir>/moves.json
  --out <file>         default: <workdir>/plan.json
  --md                 also print the Markdown move review table to stdout
  --help               show this help

Exit codes:
  0 valid, plan.json written
  1 bad arguments / missing or unreadable file
  2 validation failed (plan.json NOT written; see problems)
`;

const argv = process.argv;
if (argv.includes('--help') || argv.includes('-h')) { console.log(HELP); process.exit(0); }
function arg(name, def) { const i = argv.indexOf(name); return i >= 0 && argv[i + 1] ? argv[i + 1] : def; }
const dir = path.resolve(arg('--dir', path.join(os.homedir(), '.cache', 'gh-star-lists')));
const movesPath = path.resolve(arg('--moves', path.join(dir, 'moves.json')));
const outPath = path.resolve(arg('--out', path.join(dir, 'plan.json')));
let backupPath = arg('--backup', null);
if (!backupPath) {
  if (!fs.existsSync(dir)) { console.error(`Error: workdir not found: ${dir}. Run scripts/snapshot.mjs first.`); process.exit(1); }
  const cands = fs.readdirSync(dir)
    .filter((f) => /^backup-.*\.json$/.test(f))
    .map((f) => ({ p: path.join(dir, f), m: fs.statSync(path.join(dir, f)).mtimeMs }))
    .sort((a, b) => a.m - b.m);
  if (!cands.length) { console.error(`Error: no backup-*.json in ${dir}. Run scripts/snapshot.mjs first.`); process.exit(1); }
  backupPath = cands[cands.length - 1].p;
}
backupPath = path.resolve(backupPath);
for (const [label, p] of [['backup', backupPath], ['moves', movesPath]]) {
  if (!fs.existsSync(p)) { console.error(`Error: ${label} file not found: ${p}`); process.exit(1); }
}

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
let backup, movesDoc;
try { backup = readJson(backupPath); } catch (e) { console.error(`Error: backup is not valid JSON: ${e.message}`); process.exit(1); }
try { movesDoc = readJson(movesPath); } catch (e) { console.error(`Error: moves is not valid JSON: ${e.message}`); process.exit(1); }

const problems = [];
if (!Array.isArray(backup.lists) || !Array.isArray(backup.stars)) { console.error('Error: backup.json missing lists/stars arrays'); process.exit(1); }
if (!Array.isArray(movesDoc.moves)) { console.error('Error: moves.json must be { "moves": [ ... ] }'); process.exit(1); }

const starred = new Map(backup.stars.map((s) => [s.nameWithOwner, s]));
const listDefs = [];
const listByName = new Map();
const usedKeys = new Set();
for (const [i, l] of backup.lists.entries()) {
  if (typeof l?.name !== 'string' || !l.name) { problems.push(`backup lists[${i}]: missing name`); continue; }
  if (listByName.has(l.name)) { problems.push(`backup has duplicate list name: ${l.name}`); continue; }
  let key = l.slug || `list${i + 1}`;
  while (usedKeys.has(key)) key = `${key}-${i + 1}`;
  usedKeys.add(key);
  const def = { key, name: l.name, desc: l.description || '', repos: [] };
  listDefs.push(def);
  listByName.set(def.name, def);
}
if (!listDefs.length) problems.push('backup has no existing lists; light mode needs existing lists (use deep mode)');

const membership = new Map();
const stale = [];
for (const l of backup.lists) {
  const def = listByName.get(l.name);
  if (!def) continue;
  const seenInList = new Set();
  for (const n of l.items?.nodes || []) {
    const repo = n?.nameWithOwner;
    if (!repo) continue;
    if (!starred.has(repo)) { stale.push({ list: l.name, repo }); continue; }
    if (seenInList.has(repo)) continue;
    seenInList.add(repo);
    def.repos.push(repo);
    if (!membership.has(repo)) membership.set(repo, []);
    membership.get(repo).push(l.name);
  }
}
for (const s of stale) problems.push(`stale list member (not starred): ${s.repo} in "${s.list}" — light mode cannot clean it; use deep mode`);

const before = new Map(listDefs.map((l) => [l.name, l.repos.length]));
const changes = [];
const seenMoves = new Set();
for (const [i, mv] of movesDoc.moves.entries()) {
  const where = `moves[${i}]`;
  if (!mv || typeof mv.repo !== 'string' || !mv.repo.includes('/')) { problems.push(`${where}: bad repo ${JSON.stringify(mv?.repo)}`); continue; }
  const repo = mv.repo;
  if (!starred.has(repo)) { problems.push(`${where} ${repo}: not starred in backup`); continue; }
  if (seenMoves.has(repo)) { problems.push(`${where} ${repo}: moved more than once`); continue; }
  seenMoves.add(repo);
  if (typeof mv.to !== 'string' || !listByName.has(mv.to)) {
    problems.push(`${where} ${repo}: target list not found: ${JSON.stringify(mv.to)} — must be an existing list name exactly; existing: ${JSON.stringify(listDefs.map((l) => l.name))}`);
    continue;
  }
  const cur = membership.get(repo) || [];
  if (cur.length === 0) { problems.push(`${where} ${repo}: not in any existing list (unlisted stars are left untouched in light mode)`); continue; }
  const fromLabel = cur.join(' + ');
  if (mv.from && mv.from !== cur[0] && mv.from !== fromLabel) { problems.push(`${where} ${repo}: from mismatch — expected "${fromLabel}", got "${mv.from}"`); continue; }
  if (cur.length === 1 && mv.to === cur[0]) { problems.push(`${where} ${repo}: already in target list "${mv.to}"`); continue; }

  const dst = listByName.get(mv.to);
  for (const srcName of cur) {
    const src = listByName.get(srcName);
    const idx = src.repos.indexOf(repo);
    if (idx >= 0) src.repos.splice(idx, 1);
  }
  dst.repos.push(repo);
  membership.set(repo, [dst.name]);
  changes.push({ repo, from: fromLabel, to: dst.name, reason: typeof mv.reason === 'string' ? mv.reason : '', lang: starred.get(repo)?.primaryLanguage?.name ?? '-' });
}
for (const [repo, ls] of membership) {
  if (ls.length > 1) problems.push(`${repo} is in multiple lists (${ls.join(' + ')}); add a move entry {"repo":"${repo}","to":"<one existing list>"} to normalize it to a single list`);
}

const unlisted = [...starred.keys()].filter((r) => !membership.has(r));
const summary = {
  status: problems.length ? 'INVALID' : 'VALID',
  mode: 'light',
  plan: outPath,
  backup: backupPath,
  movesFile: movesPath,
  changes: changes.length,
  moves: changes,
  lists: listDefs.map((l) => ({ name: l.name, before: before.get(l.name), after: l.repos.length, delta: l.repos.length - before.get(l.name) })),
  unlisted: unlisted.length,
  unlistedRepos: unlisted,
  problems,
};

for (const p of problems) console.error('Problem: ' + p);

if (!problems.length) {
  const plan = {
    generatedAt: new Date().toISOString(),
    source: 'light',
    backup: backupPath,
    lists: listDefs.map((l) => ({ key: l.key, name: l.name, desc: l.desc, repos: l.repos })),
    unstar: [],
    maybe: [],
    flags: {},
    moves: changes.map(({ repo, from, to, reason }) => ({ repo, from, to, reason })),
  };
  fs.writeFileSync(outPath, JSON.stringify(plan, null, 2), 'utf8');
  console.log(JSON.stringify(summary, null, 2));

  if (argv.includes('--md')) {
    const md = [];
    if (changes.length) {
      md.push('', `### ✖️ 拟调整 — ${changes.length} 项`, '', '| 仓库 | 语言 | 原清单 → 新清单 | 理由 |', '| --- | --- | --- | --- |');
      for (const c of changes) md.push(`| ${c.repo} | ${c.lang} | ${c.from} → ${c.to} | ${(c.reason || '').replace(/\|/g, '\\|')} |`);
    } else {
      md.push('', '### 拟调整 — 0 项（当前没有需要调整的归类）');
    }
    if (unlisted.length) {
      md.push('', `### 未归类（保持不动）— ${unlisted.length} 个`, '');
      for (const r of unlisted) md.push(`- ${r}`);
    }
    console.log('\n--- LIGHT REVIEW ---');
    console.log(md.join('\n'));
  }
} else {
  console.log(JSON.stringify(summary, null, 2));
}
process.exitCode = problems.length ? 2 : 0;
