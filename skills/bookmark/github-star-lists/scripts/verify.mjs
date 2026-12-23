#!/usr/bin/env node
// Independent full-read verification of the star lists against plan.json (read-only).
// Usage: node scripts/verify.mjs [--plan <plan.json>] [--dir <workdir>]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';

const HELP = `Usage: node scripts/verify.mjs [--plan <plan.json>] [--dir <workdir>]

Re-reads ALL stars and ALL lists from GitHub (does not trust apply's own numbers) and checks:
  1. number of lists == number of lists in plan
  2. sum of list item counts == number of stars (strict-one-list + full coverage bijection)
  3. no list contains a repo that is not starred (stale memberships)
  4. no repo is in more than one list
  5. every star is in a list (unless the plan allows inbox — pass --allow-inbox)
  6. each list's items equal plan exactly (no missing, no extra)
  7. every repo in plan.unstar is really unstarred

Options:
  --plan <file>   default: <workdir>/plan.json
  --dir <workdir> default: ~/.cache/gh-star-lists
  --allow-inbox   tolerate starred repos not in any list (skip check 2 and 5)
  --help          show this help

Exit codes:
  0 ALL CHECKS PASSED
  2 checks failed (details in stdout JSON "problems")
  1 bad arguments / missing file
  3 auth failure
  4 GitHub API error
`;
const argv = process.argv;
if (argv.includes('--help') || argv.includes('-h')) { console.log(HELP); process.exit(0); }
const allowInbox = argv.includes('--allow-inbox');
function arg(name, def) { const i = argv.indexOf(name); return i >= 0 && argv[i + 1] ? argv[i + 1] : def; }
const dir = path.resolve(arg('--dir', path.join(os.homedir(), '.cache', 'gh-star-lists')));
const planPath = path.resolve(arg('--plan', path.join(dir, 'plan.json')));
if (!fs.existsSync(planPath)) { console.error(`Error: plan file not found: ${planPath}`); process.exit(1); }
const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));

class Exit extends Error { constructor(code) { super('exit ' + code); this.code = code; } }
const fail = (code, msg) => { console.error('Error: ' + msg); throw new Exit(code); };

try {
let token;
try { token = execSync('gh auth token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch { fail(3, 'gh CLI not logged in. Run `gh auth login`.'); }

async function gql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: 'bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const j = await res.json();
  if (j.errors) fail(j.errors.some((e) => e.type === 'INSUFFICIENT_SCOPES') ? 3 : 4, JSON.stringify(j.errors));
  return j.data;
}

const stars = [];
let after = null;
for (;;) {
  const d = await gql(`query($a:String){ viewer { starredRepositories(first:100, after:$a) { totalCount pageInfo{hasNextPage endCursor} nodes{ nameWithOwner } } } }`, { a: after });
  const p = d.viewer.starredRepositories;
  stars.push(...p.nodes.map((n) => n.nameWithOwner));
  if (!p.pageInfo.hasNextPage) break;
  after = p.pageInfo.endCursor;
}

const listsD = await gql(`query { viewer { lists(first:50) { nodes { id name items(first:1){ totalCount } } } } }`);
const lists = listsD.viewer.lists.nodes;
const perList = new Map();
const member = new Map();
for (const l of lists) {
  const items = [];
  let cur = null;
  for (;;) {
    const d = await gql(`query($id:ID!, $a:String){ node(id:$id){ ... on UserList { items(first:100, after:$a){ pageInfo{hasNextPage endCursor} nodes{ ... on Repository { nameWithOwner } } } } } }`, { id: l.id, a: cur });
    const p = d.node.items;
    items.push(...p.nodes.map((n) => n.nameWithOwner));
    if (!p.pageInfo.hasNextPage) break;
    cur = p.pageInfo.endCursor;
  }
  perList.set(l.name, items);
  for (const r of items) { if (!member.has(r)) member.set(r, []); member.get(r).push(l.name); }
}

const starSet = new Set(stars);
const problems = [];
if (lists.length !== plan.lists.length) problems.push(`list count ${lists.length} != planned ${plan.lists.length}`);
const totalMembers = [...member.values()].reduce((a, v) => a + v.length, 0);
if (!allowInbox && totalMembers !== stars.length) problems.push(`sum of list items ${totalMembers} != stars ${stars.length}`);
for (const m of plan.lists) {
  const got = perList.get(m.name) ?? [];
  const want = new Set(m.repos);
  const actual = new Set(got);
  if (got.length !== m.repos.length) problems.push(`${m.name}: ${got.length} != ${m.repos.length}`);
  for (const r of want) if (!actual.has(r)) problems.push(`${m.name} missing ${r}`);
  for (const r of actual) if (!want.has(r)) problems.push(`${m.name} has unexpected ${r}`);
}
for (const [r, ls] of member) {
  if (!starSet.has(r)) problems.push(`stale member (not starred): ${r} in ${ls.join(' + ')}`);
  if (ls.length > 1) problems.push(`in multiple lists: ${r} -> ${ls.join(' + ')}`);
}
if (!allowInbox) for (const r of stars) if (!member.has(r)) problems.push(`star not in any list: ${r}`);
for (const r of plan.unstar || []) if (starSet.has(r)) problems.push(`should be unstarred but still starred: ${r}`);

const out = { ok: problems.length === 0, stars: stars.length, lists: lists.length, members: totalMembers, perList: Object.fromEntries(perList), problems };
console.log(JSON.stringify(out, null, 2));
process.exitCode = problems.length ? 2 : 0;
} catch (e) {
  if (e instanceof Exit) process.exitCode = e.code;
  else { console.error(e?.stack || String(e)); process.exitCode = 1; }
}
