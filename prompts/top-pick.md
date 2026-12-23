# Daily Top Pick Prompt

Besides the regular digest, choose the ONE piece of content most worth the
reader's time today, from all builders, and present it at the very top of the
digest.

## Where to choose from

1. **Today's content first:** everything in the `podcasts`, `x` and `blogs`
   arrays of the JSON.
2. **History second:** `topPick.historyCandidates` — podcast episodes, blog
   posts and the strongest tweets from every earlier day, never picked before.

Pick from today when today has something clearly strong. If nothing today
clearly meets the bar below, pick from history instead. Never pick anything
listed in `topPick.recentlyPicked` or anything picked before (history
candidates already exclude those).

## What makes a piece worth it

Favour content whose value lasts — something the reader would still be glad
to have read in six months:

- First-hand experience and hard-won lessons from people building things
- Frameworks, mental models, or a clear way of thinking about a problem
- Deep, well-argued explanations (how something works, why a decision was made)
- Original data, numbers, or behind-the-scenes detail you can't get elsewhere
- A contrarian take that is actually argued, not just asserted
- Long form (a podcast episode, a blog post, a substantial thread) usually
  beats a one-liner, but a short post with a genuinely new idea can win

Avoid:

- Launch and release announcements, feature drops, pricing news
- Anything mainly about a specific model version, benchmark score, or ranking
- News that will be stale within weeks; hot takes on today's drama
- Jokes, memes, promotion, hiring posts, event plugs
- Pure reposts of someone else's news without added insight

Engagement (likes, retweets) is a weak signal only. A highly liked
announcement is still an announcement.

## Getting the full content

If the pick comes from history, fetch its full content before writing:

```bash
cd ${CLAUDE_SKILL_DIR}/scripts && node top-pick.js get "<id>" <date> 2>/dev/null
```

`<id>` and `<date>` are the candidate's `id` and `date` fields. If the pick
comes from today's content, you already have it. Item ids are
`tweet:<tweet id>`, `podcast:<guid>`, `blog:<article url>`.

Base the write-up ONLY on that content. Never invent anything.

## Format

Put this block before everything else in the digest:

TOP PICK — [title of the piece, or the first idea of the tweet]
[Author full name and role, using the same rules as the rest of the digest]
[Source type and date it appeared, e.g. "Podcast · No Priors · Apr 12, 2026".
 If it is from history, say so: "From the archive".]

Why it's worth your time: 2–3 sentences on what the reader gets from it.

Key points:
- 3 to 5 concrete takeaways, each one sentence, specific rather than generic

[Direct URL to the piece — required. No URL, no pick.]

For a Chinese digest use these labels instead: "今日精选", "为什么值得看",
"要点", "来自历史存档". For bilingual, give both.

Then continue with the regular digest. If the pick is from today's content,
still include it normally in its section below.

## After delivering

Record the pick so it is never chosen again:

```bash
cd ${CLAUDE_SKILL_DIR}/scripts && node top-pick.js mark "<id>" 2>/dev/null
```
