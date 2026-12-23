#!/usr/bin/env node
// Snapshot all GitHub stars + lists to a work dir (read-only).
// Usage: node scripts/snapshot.mjs [--dir <workdir>] [--help]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';

const HELP = `Usage: node scripts/snapshot.mjs [--dir <workdir>]

Read-only snapshot of the viewer's starred repos and User Lists.
Writes <workdir>/backup-<date>.json and <workdir>/inventory.tsv, then prints a JSON summary to stdout.

Options:
  --dir <workdir>   Where to write files (default: ~/.cache/gh-star-lists)
  --help            Show this help

Exit codes:
  0 ok
  1 bad arguments / missing files
  3 gh CLI not logged in (no token)
  4 GitHub API error
`;
if (process.argv.includes('--help') || process.argv.includes('-h')) { console.log(HELP); process.exit(0); }

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
const dir = path.resolve(arg('--dir', path.join(os.homedir(), '.cache', 'gh-star-lists')));
class Exit extends Error { constructor(code) { super('exit ' + code); this.code = code; } }
const die = (code, msg) => { console.error('Error: ' + msg); throw new Exit(code); };

try {
let token;
try { token = execSync('gh auth token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch {
  die(3, 'gh CLI not logged in or `gh auth token` failed. Run `gh auth login` first.');
}
if (!token) die(3, '`gh auth token` returned an empty token. Run `gh auth login`.');

async function gql(query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: 'bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) {
    const msg = JSON.stringify(json.errors);
    if (msg.includes('INSUFFICIENT_SCOPES')) die(3, msg + '\n→ Run `gh auth refresh -h github.com -s user` in your own terminal, then retry.');
    die(4, msg);
  }
  return json.data;
}

async function restGet(url) {
  const res = await fetch(url, {
    headers: { Authorization: 'bearer ' + token, 'User-Agent': 'github-star-lists', Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) {
    const body = await res.text();
    if (res.status === 401 || res.status === 403) die(3, `GitHub API ${res.status}: ${body}`);
    die(4, `GitHub API ${res.status}: ${body}`);
  }
  return res;
}

const fetchUser = async () => {
  const r = await fetch('https://api.github.com/user', { headers: { Authorization: 'bearer ' + token, 'User-Agent': 'github-star-lists' } });
  const h = r.headers.get('x-oauth-scopes') || '';
  const j = await r.json();
  return { scopes: h.split(',').map((s) => s.trim()).filter(Boolean), login: j.login };
};

async function fetchLists() {
  const listsD = await gql(`query{ viewer{ lists(first:50){ nodes{ id name slug description items(first:100){ pageInfo{hasNextPage endCursor} nodes{ ... on Repository { nameWithOwner } } } } } } }`);
  return Promise.all(listsD.viewer.lists.nodes.map(async (l) => {
    const items = l.items.nodes.map((n) => n.nameWithOwner);
    let cur = l.items.pageInfo.hasNextPage ? l.items.pageInfo.endCursor : null;
    while (cur) {
      const d = await gql(`query($id:ID!, $a:String){ node(id:$id){ ... on UserList { items(first:100, after:$a){ pageInfo{hasNextPage endCursor} nodes{ ... on Repository { nameWithOwner } } } } } }`, { id: l.id, a: cur });
      const p = d.node.items;
      items.push(...p.nodes.map((n) => n.nameWithOwner));
      cur = p.pageInfo.hasNextPage ? p.pageInfo.endCursor : null;
    }
    return { name: l.name, slug: l.slug, description: l.description, items: { totalCount: items.length, nodes: items.map((n) => ({ nameWithOwner: n })) } };
  }));
}

const [firstStarRes, user, totalD] = await Promise.all([
  restGet('https://api.github.com/user/starred?per_page=100&page=1'),
  fetchUser(),
  gql('query{ viewer{ starredRepositories{ totalCount } } }'),
]);
const firstStars = await firstStarRes.json();
const lastPage = Number((firstStarRes.headers.get('link') || '').match(/[?&]page=(\d+)>;\s*rel="last"/)?.[1] || 1);
const pageUrls = Array.from({ length: Math.max(0, lastPage - 1) }, (_, i) => `https://api.github.com/user/starred?per_page=100&page=${i + 2}`);
const [restPages, lists] = await Promise.all([
  Promise.all(pageUrls.map((u) => restGet(u).then((r) => r.json()))),
  fetchLists(),
]);
const stars = [...firstStars, ...restPages.flat()].map((r) => ({
  nameWithOwner: r.full_name,
  description: r.description ?? null,
  primaryLanguage: r.language ? { name: r.language } : null,
  stargazerCount: r.stargazers_count,
  pushedAt: r.pushed_at,
  repositoryTopics: { nodes: (r.topics || []).slice(0, 12).map((t) => ({ topic: { name: t } })) },
}));
const total = totalD.viewer.starredRepositories.totalCount;
const { scopes, login } = user;
if (stars.length !== total) die(4, `pagination mismatch: fetched ${stars.length}, totalCount ${total}`);

const starSet = new Set(stars.map((s) => s.nameWithOwner));
const inList = new Map();
for (const l of lists) for (const it of l.items.nodes) {
  if (!inList.has(it.nameWithOwner)) inList.set(it.nameWithOwner, []);
  inList.get(it.nameWithOwner).push(l.slug);
}
const stale = [];
for (const l of lists) for (const it of l.items.nodes) if (!starSet.has(it.nameWithOwner)) stale.push({ list: l.slug, repo: it.nameWithOwner });
const staleUniq = [...new Map(stale.map((s) => [s.list + '\t' + s.repo, s])).values()];

const date = new Date().toISOString().slice(0, 10);
fs.mkdirSync(dir, { recursive: true });
let backupPath = path.join(dir, `backup-${date}.json`);
if (fs.existsSync(backupPath)) backupPath = path.join(dir, `backup-${date}-${new Date().toISOString().slice(11, 19).replace(/:/g, '')}.json`);
const backup = { capturedAt: new Date().toISOString(), login, starTotalCount: total, lists, stars };
fs.writeFileSync(backupPath, JSON.stringify(backup, null, 2), 'utf8');

const tsvHeader = 'idx\tname\tlang\toldLists\tdescription';
const rows = stars.map((s, i) => [i + 1, s.nameWithOwner, s.primaryLanguage?.name ?? '-', (inList.get(s.nameWithOwner) || ['UNLISTED']).join('/'), (s.description || '').replace(/[\t\n\r]/g, ' ').slice(0, 160)].join('\t'));
const invPath = path.join(dir, 'inventory.tsv');
fs.writeFileSync(invPath, [tsvHeader, ...rows].join('\n') + '\n', 'utf8');

const summary = {
  dir,
  backup: backupPath,
  inventory: invPath,
  login: backup.login,
  stars: total,
  lists: lists.map((l) => ({ name: l.name, slug: l.slug, count: l.items.totalCount })),
  sumListItems: lists.reduce((a, l) => a + l.items.totalCount, 0),
  unlisted: stars.filter((s) => !inList.has(s.nameWithOwner)).length,
  staleListMembers: staleUniq,
  scopes,
  hasUserScope: scopes.includes('user'),
  hint: scopes.includes('user') ? undefined : 'Token lacks `user` scope; writes (createUserList/deleteUserList/updateUserListsForItem) will fail. Ask the user to run: gh auth refresh -h github.com -s user',
};
console.log(JSON.stringify(summary, null, 2));
} catch (e) {
  if (e instanceof Exit) process.exitCode = e.code;
  else { console.error(e?.stack || String(e)); process.exitCode = 1; }
}
