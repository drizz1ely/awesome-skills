#!/usr/bin/env node
// Apply a validated star-list plan to GitHub.
// Usage: node scripts/apply.mjs [--plan <plan.json>] [--log <apply-log.json>] [--dir <workdir>] [--dry-run] [--keep-old]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';

const HELP = `Usage: node scripts/apply.mjs [--plan <plan.json>] [--log <apply-log.json>] [--dir <workdir>] [--dry-run] [--keep-old]

Phases (never reordered):
  1. ensure lists   create lists from plan by name (idempotent: existing list with same name is reused)
  2. assign         for every repo: updateUserListsForItem(itemId, listIds=[that list])  -> exactly one list per repo
  3. verify gate    re-read every list's totalCount; must equal plan; otherwise ABORT before touching old lists
  4. delete old     delete every existing list whose name is NOT in plan (skip with --keep-old)
  5. unstar         removeStar for each repo in plan.unstar
  6. report         final JSON to stdout, full log to <log>

Options:
  --plan <file>   default: <workdir>/plan.json
  --log <file>    default: <workdir>/apply-log.json
  --dir <workdir> default: ~/.cache/gh-star-lists
  --dry-run       print the actions that would be taken; make NO changes
  --keep-old      do not delete old lists
  --help          show this help

Exit codes:
  0 ok
  1 bad arguments / missing files / invalid plan file
  2 verification gate failed (old lists untouched)
  3 auth / missing scope (run: gh auth refresh -h github.com -s user)
  4 GitHub API error
`;
const argv = process.argv;
if (argv.includes('--help') || argv.includes('-h')) { console.log(HELP); process.exit(0); }
const dry = argv.includes('--dry-run');
const keepOld = argv.includes('--keep-old');
function arg(name, def) { const i = argv.indexOf(name); return i >= 0 && argv[i + 1] ? argv[i + 1] : def; }
const dir = path.resolve(arg('--dir', path.join(os.homedir(), '.cache', 'gh-star-lists')));
const planPath = path.resolve(arg('--plan', path.join(dir, 'plan.json')));
const logPath = path.resolve(arg('--log', path.join(dir, 'apply-log.json')));
if (!fs.existsSync(planPath)) { console.error(`Error: plan file not found: ${planPath}`); process.exit(1); }
let plan;
try { plan = JSON.parse(fs.readFileSync(planPath, 'utf8')); } catch (e) { console.error(`Error: plan is not valid JSON: ${e.message}`); process.exit(1); }
if (!Array.isArray(plan.lists) || !plan.lists.length) { console.error('Error: plan.lists is empty. Run scripts/plan-check.mjs first.'); process.exit(1); }

const log = { startedAt: new Date().toISOString(), dryRun: dry, plan: planPath, steps: [] };
const save = () => { if (!dry) fs.writeFileSync(logPath, JSON.stringify(log, null, 2), 'utf8'); };
const info = (...a) => console.error(...a);
class Exit extends Error { constructor(code) { super('exit ' + code); this.code = code; } }
const fail = (code, msg) => { log.error = msg; save(); console.error('Error: ' + msg); throw new Exit(code); };

try {
let token;
try { token = execSync('gh auth token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch { fail(3, 'gh CLI not logged in. Run `gh auth login`.'); }
if (!token) fail(3, 'empty token from `gh auth token`. Run `gh auth login`.');

async function rawGql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: 'bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) {
    const msg = JSON.stringify(json.errors);
    if (msg.includes('INSUFFICIENT_SCOPES')) fail(3, msg + '\n→ Writes need the `user` scope. Ask the user to run `gh auth refresh -h github.com -s user` in their own terminal (interactive; you cannot do it for them), then rerun.');
    throw Object.assign(new Error(msg), { api: true });
  }
  return json.data;
}

// scope precheck
const me = await fetch('https://api.github.com/user', { headers: { Authorization: 'bearer ' + token, 'User-Agent': 'github-star-lists' } });
const scopes = (me.headers.get('x-oauth-scopes') || '').split(',').map((s) => s.trim()).filter(Boolean);
if (!scopes.includes('user')) fail(3, `Token scopes are [${scopes.join(', ')}]; writes need "user". Ask the user to run: gh auth refresh -h github.com -s user`);
info('scopes ok:', scopes.join(', '));

const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- phase 1: ensure lists ----------
const cur = await rawGql(`query { viewer { lists(first:50) { nodes { id name slug items { totalCount } } } } }`);
const existing = new Map(cur.viewer.lists.nodes.map((l) => [l.name, l]));
const listIds = {};
for (const m of plan.lists) {
  if (existing.has(m.name)) { listIds[m.key || m.name] = existing.get(m.name).id; info('exists list', m.name); continue; }
  if (dry) { info('would create list', m.name); listIds[m.key || m.name] = 'DRY_RUN_ID_' + (m.key || m.name); continue; }
  try {
    const d = await rawGql(`mutation($name:String!, $description:String) { createUserList(input:{name:$name, description:$description}) { list { id name slug } } }`, { name: m.name, description: m.desc || '' });
    listIds[m.key || m.name] = d.createUserList.list.id;
    info('created list', m.name);
  } catch (e) { fail(4, 'createUserList failed for "' + m.name + '": ' + e.message); }
  await sleep(200);
}
log.listIds = listIds;
save();

// ---------- phase 2: resolve repo ids + assign ----------
const all = plan.lists.flatMap((m) => m.repos.map((r) => ({ repo: r, key: m.key || m.name })));
const unstarSet = new Set(plan.unstar || []);
const clash = all.filter((p) => unstarSet.has(p.repo));
if (clash.length) fail(1, 'plan places unstarred repos in lists: ' + clash.map((c) => c.repo).join(', ') + ' (run plan-check.mjs)');
const dup = all.map((p) => p.repo).filter((r, i, a) => a.indexOf(r) !== i);
if (dup.length) fail(1, 'plan places repos in multiple lists: ' + [...new Set(dup)].join(', ') + ' (run plan-check.mjs)');

const ids = {};
for (const part of chunk(all, 20)) {
  const q = 'query { ' + part.map((p, i) => `r${i}: repository(owner:"${p.repo.split('/')[0]}", name:"${p.repo.split('/')[1]}") { id nameWithOwner }`).join(' ') + ' }';
  const d = await rawGql(q);
  for (let i = 0; i < part.length; i++) {
    if (!d[`r${i}`]) fail(4, 'repo not found on GitHub (renamed/deleted?): ' + part[i].repo);
    ids[part[i].repo] = d[`r${i}`].id;
  }
}
info('resolved repo ids:', Object.keys(ids).length);
log.resolved = Object.keys(ids).length;

if (dry) {
  const report = {
    dryRun: true,
    wouldCreate: plan.lists.filter((m) => !existing.has(m.name)).map((m) => m.name),
    wouldAssign: plan.lists.map((m) => ({ name: m.name, count: m.repos.length })),
    wouldDeleteOldLists: keepOld ? [] : cur.viewer.lists.nodes.filter((l) => !plan.lists.some((m) => m.name === l.name)).map((l) => ({ name: l.name, count: l.items.totalCount })),
    wouldUnstar: plan.unstar || [],
  };
  console.log(JSON.stringify(report, null, 2));
  throw new Exit(0);
}

let assigned = 0;
for (const part of chunk(all, 20)) {
  const q = 'mutation { ' + part.map((p, i) => `m${i}: updateUserListsForItem(input:{itemId:"${ids[p.repo]}", listIds:["${listIds[p.key]}"]}) { __typename }`).join(' ') + ' }';
  let ok = false;
  for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
    try {
      const d = await rawGql(q);
      for (let i = 0; i < part.length; i++) if (!d[`m${i}`]) throw Object.assign(new Error('alias missing for ' + part[i].repo), { api: true });
      ok = true;
      assigned += part.length;
    } catch (e) {
      info(`assign chunk failed (attempt ${attempt}/3):`, String(e.message).slice(0, 200));
      if (attempt === 3) fail(4, 'assignment failed after 3 attempts; old lists untouched. Rerun apply.mjs (idempotent, reuses created lists).');
      await sleep(1500);
    }
  }
  await sleep(300);
}
info('assigned:', assigned);
log.assigned = assigned;
save();

// ---------- phase 3: verify gate ----------
async function readLists() {
  const v = await rawGql(`query { viewer { lists(first:50) { nodes { id name items { totalCount } } } } }`);
  return v.viewer.lists.nodes;
}
const after = await readLists();
const countByName = new Map(after.map((l) => [l.name, l.items.totalCount]));
const mismatches = [];
for (const m of plan.lists) {
  const got = countByName.get(m.name);
  if (got !== m.repos.length) mismatches.push(`${m.name}: expected ${m.repos.length}, got ${got}`);
}
const newTotal = plan.lists.reduce((a, m) => a + (countByName.get(m.name) ?? 0), 0);
info('verify:', plan.lists.map((m) => `${m.name}=${countByName.get(m.name)}/${m.repos.length}`).join(' | '), '| total', newTotal, '| planned', all.length);
log.verified = { perList: plan.lists.map((m) => ({ name: m.name, expected: m.repos.length, got: countByName.get(m.name) })), total: newTotal, planned: all.length };
save();
if (mismatches.length || newTotal !== all.length) fail(2, 'VERIFY GATE FAILED, old lists left untouched: ' + mismatches.join('; '));

// ---------- phase 4: delete old lists ----------
const newNames = new Set(plan.lists.map((m) => m.name));
let deleted = 0;
if (!keepOld) {
  for (const l of cur.viewer.lists.nodes) {
    if (newNames.has(l.name)) continue;
    await rawGql(`mutation($id:ID!) { deleteUserList(input:{listId:$id}) { clientMutationId } }`, { id: l.id });
    deleted++;
    info('deleted old list', l.name, `(${l.items.totalCount})`);
    await sleep(200);
  }
}
log.deletedOldLists = deleted;
save();

// ---------- phase 5: unstar ----------
const unstarred = [];
for (const repo of plan.unstar || []) {
  const [owner, name] = repo.split('/');
  const d = await rawGql(`query($o:String!,$n:String!){ repository(owner:$o, name:$n){ id } }`, { o: owner, n: name });
  if (!d.repository) fail(4, 'unstar repo not found on GitHub: ' + repo);
  await rawGql(`mutation($id:ID!){ removeStar(input:{starrableId:$id}){ __typename } }`, { id: d.repository.id });
  unstarred.push(repo);
  info('unstarred', repo);
  await sleep(200);
}
log.unstarred = unstarred;
save();

// ---------- phase 6: final report ----------
const fin = await rawGql(`query { viewer { starredRepositories(first:1){ totalCount } lists(first:50){ nodes { name description items { totalCount } } } } }`);
const report = {
  finishedAt: new Date().toISOString(),
  starTotalCount: fin.viewer.starredRepositories.totalCount,
  lists: fin.viewer.lists.nodes.map((n) => ({ name: n.name, count: n.items.totalCount, description: n.description })),
  unstarred: unstarred.length,
  deletedOldLists: deleted,
  log: logPath,
};
log.report = report;
save();
console.log(JSON.stringify(report, null, 2));
} catch (e) {
  if (e instanceof Exit) process.exitCode = e.code;
  else { console.error(e?.stack || String(e)); process.exitCode = 1; }
}
