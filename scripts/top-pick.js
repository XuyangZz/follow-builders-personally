#!/usr/bin/env node

// ============================================================================
// Follow Builders — Top Pick helper
// ============================================================================
// Small helper for the daily top pick (see prompts/top-pick.md).
//
//   node top-pick.js get <id> <date>   Print the full item (tweet, podcast
//                                      transcript or blog article) from the
//                                      history archive. <date> is the item's
//                                      "date" field (YYYY-MM-DD).
//   node top-pick.js mark <id>         Record the item as picked so it is
//                                      never picked again.
//   node top-pick.js list              Print the picked log.
//
// Item ids: "tweet:<tweet id>", "podcast:<guid>", "blog:<article url>".
// The picked log lives at ~/.follow-builders/picked.json.
// ============================================================================

import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';
import { HISTORY_RAW_BASE, PICKED_PATH, loadPicked } from './repo.js';

const SCRIPT_DIR = decodeURIComponent(new URL('.', import.meta.url).pathname);
const LOCAL_HISTORY = join(SCRIPT_DIR, '..', 'history');

async function loadDay(date) {
  const [y, m, d] = date.split('-');
  const rel = `${y}/${m}/${d}.json`;
  // Prefer the remote copy (always current); fall back to a local checkout.
  try {
    const res = await fetch(`${HISTORY_RAW_BASE}/${rel}`);
    if (res.ok) return await res.json();
  } catch {}
  const local = join(LOCAL_HISTORY, rel);
  if (existsSync(local)) return JSON.parse(await readFile(local, 'utf-8'));
  return null;
}

function matches(id, type, item) {
  if (type === 'tweet') return id === `tweet:${item.id}`;
  if (type === 'podcast') return id === `podcast:${item.guid}`;
  if (type === 'blog') return id === `blog:${item.url}`;
  return false;
}

async function get(id, date) {
  if (!id || !/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
    throw new Error('Usage: node top-pick.js get <id> <YYYY-MM-DD>');
  }
  const day = await loadDay(date);
  if (!day) throw new Error(`No history file for ${date}`);
  const type = id.split(':')[0];
  const list = { tweet: day.tweets, podcast: day.podcasts, blog: day.blogs }[type] || [];
  const item = list.find((it) => matches(id, type, it));
  if (!item) throw new Error(`${id} not found in ${date}`);
  console.log(JSON.stringify({ status: 'ok', id, date, type, item }, null, 2));
}

async function mark(id) {
  if (!id) throw new Error('Usage: node top-pick.js mark <id>');
  const picked = await loadPicked();
  if (!picked.some((p) => p.id === id)) {
    picked.push({ id, pickedAt: new Date().toISOString() });
    await mkdir(join(homedir(), '.follow-builders'), { recursive: true });
    await writeFile(PICKED_PATH, JSON.stringify(picked, null, 2) + '\n');
  }
  console.log(JSON.stringify({ status: 'ok', id, pickedCount: picked.length }));
}

async function main() {
  const [cmd, id, date] = process.argv.slice(2);
  if (cmd === 'get') return get(id, date);
  if (cmd === 'mark') return mark(id);
  if (cmd === 'list') return console.log(JSON.stringify(await loadPicked(), null, 2));
  throw new Error('Usage: node top-pick.js get <id> <date> | mark <id> | list');
}

main().catch((err) => {
  console.error(JSON.stringify({ status: 'error', message: err.message }));
  process.exit(1);
});
