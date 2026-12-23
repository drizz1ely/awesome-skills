#!/usr/bin/env node
// Validate plan.json against a backup snapshot; optionally render a grouped review table.
// Usage: node scripts/plan-check.mjs [--plan <plan.json>] [--backup <backup.json>] [--dir <workdir>] [--md]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const HELP = `Usage: node scripts/plan-check.mjs [--plan <plan.json>] [--backup <backup.json>] [--dir <workdir>] [--md]

Validate a star-list plan against the snapshot taken by snapshot.mjs, then print a JSON summary.
With --md, also print a grouped Markdown review table to stdout (for pasting into chat).

Plan schema:
{
  "lists": [ { "key": "agent", "name": "🤖 Agent & Skills", "desc": "...", "repos": ["owner/repo", ...] } ],
  "unstar": ["owner/repo", ...],      // will be unstarred (must NOT appear in any list)
  "maybe":  ["owner/repo", ...],      // optional: user decides later (may be in lists)
  "flags":  { "owner/repo": "note" }  // optional: ⚠️ notes for hunks the classifier was unsure about
}

Options:
  --plan <file>     default: <workdir>/plan.json
  --backup <file>   default: newest backup-*.json in workdir
  --dir <workdir>   default: ~/.cache/gh-star-lists
  --md              also print the grouped review table
  --help            show this help

Exit codes:
  0 valid
  1 invalid arguments or missing files
  2 validation failed (problems printed to stderr)
`;
if (process.argv.includes('--help') || process.argv.includes('-h')) { console.log(HELP); process.exit(0); }

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
const dir = path.resolve(arg('--dir', path.join(os.homedir(), '.cache', 'gh-star-lists')));
const planPath = path.resolve(arg('--plan', path.join(dir, 'plan.json')));
let backupPath = arg('--backup', null);
if (!backupPath) {
  const cands = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^backup-.*\.json$/.test(f)).sort() : [];
  if (!cands.length) { console.error(`Error: no backup-*.json in ${dir}. Run scripts/snapshot.mjs first.`); process.exit(1); }
  backupPath = path.join(dir, cands[cands.length - 1]);
}
backupPath = path.resolve(backupPath);
for (const [label, p] of [['plan', planPath], ['backup', backupPath]]) {
  if (!fs.existsSync(p)) { console.error(`Error: ${label} file not found: ${p}`); process.exit(1); }
}

let plan, backup;
try { plan = JSON.parse(fs.readFileSync(planPath, 'utf8')); } catch (e) { console.error(`Error: plan is not valid JSON: ${e.message}`); process.exit(1); }
try { backup = JSON.parse(fs.readFileSync(backupPath, 'utf8')); } catch (e) { console.error(`Error: backup is not valid JSON: ${e.message}`); process.exit(1); }

const problems = [];
const warn = [];
const starred = new Map(backup.stars.map((s) => [s.nameWithOwner, s]));
const unstar = new Set(Array.isArray(plan.unstar) ? plan.unstar : []);
const maybe = new Set(Array.isArray(plan.maybe) ? plan.maybe : []);
const flags = plan.flags && typeof plan.flags === 'object' ? plan.flags : {};

if (!Array.isArray(plan.lists) || plan.lists.length === 0) problems.push('plan.lists must be a non-empty array');

const seen = new Map();
const names = new Set();
for (const [li, l] of (plan.lists || []).entries()) {
  const where = `lists[${li}] (${l?.name ?? '?'})`;
  if (!l || typeof l.name !== 'string' || !l.name.trim()) { problems.push(`${where}: missing name`); continue; }
  if (names.has(l.name)) problems.push(`duplicate list name: ${l.name}`);
  names.add(l.name);
  if (!Array.isArray(l.repos)) { problems.push(`${where}: repos must be an array`); continue; }
  for (const r of l.repos) {
    if (typeof r !== 'string' || !r.includes('/')) { problems.push(`${where}: bad repo name ${JSON.stringify(r)}`); continue; }
    if (!starred.has(r)) problems.push(`${where}: not in stars: ${r}`);
    if (seen.has(r)) problems.push(`repo in multiple lists: ${r} (${seen.get(r)} + ${l.name})`);
    seen.set(r, l.name);
    if (unstar.has(r)) problems.push(`unstar repo must not be placed in a list: ${r} (in ${l.name})`);
  }
}
for (const r of unstar) {
  if (!starred.has(r)) problems.push(`unstar repo is not starred in backup: ${r}`);
  if (seen.has(r)) problems.push(`unstar repo appears in list ${seen.get(r)}: ${r}`);
}
for (const r of maybe) if (!starred.has(r)) problems.push(`maybe repo is not starred in backup: ${r}`);
for (const [k, v] of Object.entries(flags)) {
  if (!starred.has(k)) problems.push(`flag key is not starred in backup: ${k}`);
  if (!seen.has(k) && !unstar.has(k)) warn.push(`flag set on repo not placed in any list: ${k}`);
}

const placed = [...seen.keys()].filter((r) => !unstar.has(r)).length;
const inbox = backup.stars.filter((s) => !seen.has(s.nameWithOwner) && !unstar.has(s.nameWithOwner)).map((s) => s.nameWithOwner);
if (placed + inbox.length + unstar.size !== backup.stars.length) {
  problems.push(`accounting mismatch: placed ${placed} + inbox ${inbox.length} + unstar ${unstar.size} != stars ${backup.stars.length}`);
}
for (const [li, l] of (plan.lists || []).entries()) {
  const n = Array.isArray(l?.repos) ? l.repos.filter((r) => !unstar.has(r)).length : 0;
  if (n > 35) warn.push(`list "${l.name}" has ${n} repos; consider splitting (>35 tends to become a dumping ground)`);
}

const status = problems.length ? 'INVALID' : (warn.length ? 'VALID_WITH_WARNINGS' : 'VALID');
for (const w of warn) console.error('Warning: ' + w);
for (const p of problems) console.error('Problem: ' + p);
console.log(JSON.stringify({ status, plan: planPath, backup: backupPath, stars: backup.stars.length, lists: (plan.lists || []).map((l) => ({ name: l.name, planned: l.repos?.length ?? 0, effective: (l.repos || []).filter((r) => !unstar.has(r)).length })), placed, inbox: inbox.length, unstar: [...unstar].length, maybe: maybe.size, flags: Object.keys(flags).length, problems, warnings: warn }, null, 2));

if (process.argv.includes('--md')) {
  const md = [];
  for (const l of plan.lists || []) {
    const rows = (l.repos || []).filter((r) => !unstar.has(r));
    md.push('', `### ${l.name} — ${rows.length} 个`, '', '| 仓库 | 语言 | 标记 |', '| --- | --- | --- |');
    for (const r of rows) {
      const s = starred.get(r);
      const mark = unstar.has(r) ? '✖️ 取关' : maybe.has(r) ? '❓ 去留' : flags[r] ? '⚠️' : '';
      md.push(`| ${r} | ${s?.primaryLanguage?.name ?? '-'} | ${mark} |`);
    }
  }
  if (unstar.size) {
    md.push('', `### ✖️ 取关候选 — ${unstar.size} 个`, '');
    for (const r of unstar) md.push(`- ${r}`);
  }
  if (maybe.size) {
    md.push('', `### ❓ 存疑 — ${maybe.size} 个`, '');
    for (const r of maybe) md.push(`- ${r}`);
  }
  const flagKeys = Object.keys(flags).filter((k) => seen.has(k));
  if (flagKeys.length) {
    md.push('', `### ⚠️ 边界归属 — ${flagKeys.length} 个`, '');
    for (const k of flagKeys) md.push(`- ${k}（现归 ${seen.get(k)}）— ${flags[k]}`);
  }
  console.log('\n--- REVIEW TABLE ---');
  console.log(md.join('\n'));
}

process.exit(problems.length ? 2 : 0);
