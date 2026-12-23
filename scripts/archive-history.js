#!/usr/bin/env node

// ============================================================================
// Follow Builders — History Archive
// ============================================================================
// The central feeds only keep the last ~24h (tweets) / 72h (blogs) / 14 days
// (podcasts). This script keeps everything that ever appeared in them, so the
// daily top pick can choose from the full history, not just today.
//
// Layout (all in the repo, committed by GitHub Actions):
//   history/YYYY/MM/DD.json  — every item first seen that day, full content
//                             (tweets, podcast transcripts, blog articles)
//   history/index.json       — one compact entry per item (no transcripts),
//                             used to find candidates and look items up
//
// Usage:
//   node archive-history.js            Merge the feed files in the repo root
//   node archive-history.js --backfill Rebuild from every past commit of the
//                                      feed files (needs full git history)
//
// No dependencies, no API keys.
// ============================================================================

import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { execFileSync } from 'child_process';

const SCRIPT_DIR = decodeURIComponent(new URL('.', import.meta.url).pathname);
const ROOT = join(SCRIPT_DIR, '..');
const HISTORY_DIR = join(ROOT, 'history');
const INDEX_PATH = join(HISTORY_DIR, 'index.json');
const FEED_FILES = ['feed-x.json', 'feed-podcasts.json', 'feed-blogs.json'];
const POOL_PATH = join(HISTORY_DIR, 'top-pick-pool.json');
const TWEET_TEXT_IN_INDEX = 400; // characters kept in the index per tweet
// Top-pick pool: every podcast episode and blog post, plus the strongest
// substantive tweets. Kept small so the digest run can read it in one go.
const POOL_TWEETS = 200;
const POOL_TWEET_MIN_LENGTH = 200;

// -- Index -------------------------------------------------------------------

async function loadIndex() {
  if (!existsSync(INDEX_PATH)) return { updatedAt: null, items: [] };
  return JSON.parse(await readFile(INDEX_PATH, 'utf-8'));
}

function dayPath(date) {
  const [y, m, d] = date.split('-');
  return join(HISTORY_DIR, y, m, `${d}.json`);
}

async function loadDay(date) {
  const p = dayPath(date);
  if (!existsSync(p)) return { date, tweets: [], podcasts: [], blogs: [] };
  return JSON.parse(await readFile(p, 'utf-8'));
}

// -- Turning one set of feeds into new items ---------------------------------

// The day an item is filed under is the UTC date the feed was generated,
// i.e. the day it first showed up in the digest.
function feedDate(feeds) {
  const ts = feeds.map((f) => f?.generatedAt).filter(Boolean).sort()[0];
  return ts ? ts.slice(0, 10) : new Date().toISOString().slice(0, 10);
}

function extractItems(feedX, feedPodcasts, feedBlogs) {
  const items = [];
  for (const builder of feedX?.x || []) {
    for (const t of builder.tweets || []) {
      if (!t?.id) continue;
      items.push({
        type: 'tweet',
        id: `tweet:${t.id}`,
        full: { ...t, name: builder.name, handle: builder.handle, bio: builder.bio },
        entry: {
          name: builder.name,
          handle: builder.handle,
          text: (t.text || '').slice(0, TWEET_TEXT_IN_INDEX),
          textLength: (t.text || '').length,
          url: t.url,
          createdAt: t.createdAt,
          likes: t.likes ?? null,
          retweets: t.retweets ?? null,
          replies: t.replies ?? null,
        },
      });
    }
  }
  for (const p of feedPodcasts?.podcasts || []) {
    if (!p?.guid) continue;
    items.push({
      type: 'podcast',
      id: `podcast:${p.guid}`,
      full: p,
      entry: {
        name: p.name,
        title: p.title,
        url: p.url,
        publishedAt: p.publishedAt,
        transcriptLength: (p.transcript || '').length,
      },
    });
  }
  for (const b of feedBlogs?.blogs || []) {
    if (!b?.url) continue;
    items.push({
      type: 'blog',
      id: `blog:${b.url}`,
      full: b,
      entry: {
        name: b.name,
        title: b.title,
        url: b.url,
        author: b.author || '',
        publishedAt: b.publishedAt,
        description: (b.description || '').slice(0, 400),
        contentLength: (b.content || '').length,
      },
    });
  }
  return items;
}

// Adds unseen items to the index and to their day file (both mutated / cached).
async function merge(index, seen, dayCache, feeds) {
  const date = feedDate(feeds);
  const fresh = extractItems(...feeds).filter((it) => !seen.has(it.id));
  if (fresh.length === 0) return 0;

  if (!dayCache.has(date)) dayCache.set(date, await loadDay(date));
  const day = dayCache.get(date);
  const listFor = { tweet: day.tweets, podcast: day.podcasts, blog: day.blogs };

  for (const it of fresh) {
    seen.add(it.id);
    listFor[it.type].push(it.full);
    index.items.push({ id: it.id, type: it.type, date, ...it.entry });
  }
  return fresh.length;
}

async function save(index, dayCache) {
  for (const [date, day] of dayCache) {
    const p = dayPath(date);
    await mkdir(dirname(p), { recursive: true });
    await writeFile(p, JSON.stringify(day, null, 2) + '\n');
  }
  index.items.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  index.updatedAt = new Date().toISOString();
  index.count = {
    tweets: index.items.filter((i) => i.type === 'tweet').length,
    podcasts: index.items.filter((i) => i.type === 'podcast').length,
    blogs: index.items.filter((i) => i.type === 'blog').length,
  };
  await mkdir(HISTORY_DIR, { recursive: true });
  await writeFile(INDEX_PATH, JSON.stringify(index, null, 1) + '\n');
  await writeFile(POOL_PATH, JSON.stringify(buildPool(index), null, 1) + '\n');
}

// Engagement is only a rough first filter for tweets; the final choice is
// made by the LLM following prompts/top-pick.md.
function buildPool(index) {
  const longForm = index.items.filter((i) => i.type !== 'tweet');
  const tweets = index.items
    .filter((i) => i.type === 'tweet' && i.textLength >= POOL_TWEET_MIN_LENGTH)
    .map((i) => ({ ...i, score: (i.likes || 0) + 2 * (i.retweets || 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, POOL_TWEETS);
  return {
    updatedAt: index.updatedAt,
    note: 'Candidates for the daily top pick. Full content: history/YYYY/MM/DD.json (field "date").',
    items: [...longForm, ...tweets],
  };
}

// -- Sources of feeds --------------------------------------------------------

async function readJSON(path) {
  try {
    return JSON.parse(await readFile(path, 'utf-8'));
  } catch {
    return null;
  }
}

function git(...args) {
  return execFileSync('git', ['-C', ROOT, ...args], {
    encoding: 'utf-8',
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'], // a file missing at a commit is normal
  });
}

function gitJSON(commit, file) {
  try {
    return JSON.parse(git('show', `${commit}:${file}`));
  } catch {
    return null;
  }
}

// Every commit that touched a feed file, oldest first. For each one we read
// all three feed files as they were at that commit.
function feedCommits() {
  return git('log', '--reverse', '--format=%H', '--', ...FEED_FILES)
    .split('\n')
    .filter(Boolean);
}

// -- Main --------------------------------------------------------------------

async function main() {
  const backfill = process.argv.includes('--backfill');
  const index = await loadIndex();
  const seen = new Set(index.items.map((i) => i.id));
  const dayCache = new Map();
  let added = 0;

  if (backfill) {
    const commits = feedCommits();
    for (const c of commits) {
      const feeds = FEED_FILES.map((f) => gitJSON(c, f));
      added += await merge(index, seen, dayCache, feeds);
    }
    console.error(`Backfill: scanned ${commits.length} commits`);
  } else {
    const feeds = await Promise.all(FEED_FILES.map((f) => readJSON(join(ROOT, f))));
    added += await merge(index, seen, dayCache, feeds);
  }

  if (added > 0) await save(index, dayCache);
  console.error(`Added ${added} new items (index now has ${index.items.length})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
