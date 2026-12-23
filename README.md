**English** | [中文](README.zh-CN.md)

# Follow Builders, Not Influencers

An AI-powered digest that tracks the top builders in AI — researchers, founders, PMs,
and engineers who are actually building things — and delivers curated summaries of
what they're saying.

**Philosophy:** Follow people who build products and have original opinions, not
influencers who regurgitate information.

> **About this fork.** This is a personal fork of
> [zarazhangrui/follow-builders](https://github.com/zarazhangrui/follow-builders).
> It adds two things on top of the original digest:
>
> - **A full history archive.** Upstream's feeds only keep the last day or so.
>   This fork copies them every day and keeps every tweet, podcast episode and
>   blog post that ever appeared, going back to March 2026 (rebuilt from
>   upstream's git history). See [History Archive](#history-archive).
> - **A daily top pick.** On top of the regular digest, each day the agent picks
>   the single piece most worth reading across all builders, from today's
>   content and the whole archive, favouring content with lasting value over
>   news. See [Daily Top Pick](#daily-top-pick).

## What You Get

A daily or weekly digest delivered to your preferred messaging app (Telegram, Discord,
WhatsApp, etc.) with:

- Summaries of new podcast episodes from top AI podcasts
- Key posts and insights from 26 curated AI builders on X/Twitter
- Full articles from official AI company blogs (Anthropic Engineering, Claude Blog)
- Links to all original content
- Available in English, Chinese, or bilingual
- **One daily top pick** at the top: the single piece most worth your time, with
  why it's worth it and the key points

## Quick Start

1. Install the skill in your agent (OpenClaw or Claude Code)
2. Say "set up follow builders" or invoke `/follow-builders`
3. The agent walks you through setup conversationally — no config files to edit

The agent will ask you:
- How often you want your digest (daily or weekly) and what time
- What language you prefer
- How you want it delivered (Telegram, email, or in-chat)

No API keys needed — all content is fetched centrally.
Your first digest arrives immediately after setup.

## Changing Settings

Your delivery preferences are configurable through conversation. Just tell your agent:

- "Switch to weekly digests on Monday mornings"
- "Change language to Chinese"
- "Make the summaries shorter"
- "Show me my current settings"

The source list (builders and podcasts) is curated centrally and updates
automatically — you always get the latest sources without doing anything.

## Customizing the Summaries

The skill uses plain-English prompt files to control how content is summarized.
You can customize them two ways:

**Through conversation (recommended):**
Tell your agent what you want — "Make summaries more concise," "Focus on actionable
insights," "Use a more casual tone." The agent updates the prompts for you.

**Direct editing (power users):**
Edit the files in the `prompts/` folder:
- `summarize-podcast.md` — how podcast episodes are summarized
- `summarize-tweets.md` — how X/Twitter posts are summarized
- `summarize-blogs.md` — how blog posts are summarized
- `digest-intro.md` — the overall digest format and tone
- `translate.md` — how English content is translated to Chinese

These are plain English instructions, not code. Changes take effect on the next digest.

## Default Sources

### Podcasts (6)
- [Latent Space](https://www.youtube.com/@LatentSpacePod)
- [Training Data](https://www.youtube.com/playlist?list=PLOhHNjZItNnMm5tdW61JpnyxeYH5NDDx8)
- [No Priors](https://www.youtube.com/@NoPriorsPodcast)
- [Unsupervised Learning](https://www.youtube.com/@RedpointAI)
- [The MAD Podcast with Matt Turck](https://www.youtube.com/@DataDrivenNYC)
- [AI & I by Every](https://www.youtube.com/playlist?list=PLuMcoKK9mKgHtW_o9h5sGO2vXrffKHwJL)

### AI Builders on X (26)
[Andrej Karpathy](https://x.com/karpathy), [Swyx](https://x.com/swyx), [Josh Woodward](https://x.com/joshwoodward), [Boris Cherny](https://x.com/bcherny), [Thibault Sottiaux](https://x.com/thsottiaux), [Peter Yang](https://x.com/petergyang), [Nan Yu](https://x.com/thenanyu), [Madhu Guru](https://x.com/realmadhuguru), [Amanda Askell](https://x.com/AmandaAskell), [Cat Wu](https://x.com/_catwu), [Thariq](https://x.com/trq212), [Google Labs](https://x.com/GoogleLabs), [Amjad Masad](https://x.com/amasad), [Guillermo Rauch](https://x.com/rauchg), [Alex Albert](https://x.com/alexalbert__), [Aaron Levie](https://x.com/levie), [Ryo Lu](https://x.com/ryolu_), [Garry Tan](https://x.com/garrytan), [Matt Turck](https://x.com/mattturck), [Zara Zhang](https://x.com/zarazhangrui), [Nikunj Kothari](https://x.com/nikunj), [Peter Steinberger](https://x.com/steipete), [Dan Shipper](https://x.com/danshipper), [Aditya Agarwal](https://x.com/adityaag), [Sam Altman](https://x.com/sama), [Claude](https://x.com/claudeai)

### Official Blogs (2)
- [Anthropic Engineering](https://www.anthropic.com/engineering) — technical deep-dives from the Anthropic team
- [Claude Blog](https://claude.com/blog) — product announcements and updates from Claude

## Installation

### OpenClaw
```bash
# From ClawhHub (coming soon)
clawhub install follow-builders

# Or manually
git clone https://github.com/XuyangZz/follow-builders-personally.git ~/skills/follow-builders
cd ~/skills/follow-builders/scripts && npm install
```

### Claude Code
```bash
git clone https://github.com/XuyangZz/follow-builders-personally.git ~/.claude/skills/follow-builders
cd ~/.claude/skills/follow-builders/scripts && npm install
```

## Requirements

- An AI agent (OpenClaw, Claude Code, or similar)
- Internet connection (to fetch the central feed)

That's it. No API keys needed. All content (blog articles + YouTube transcripts + X/Twitter posts)
is fetched centrally and updated daily.

## How It Works

1. A central feed is updated daily with the latest content from all sources
   (blog articles via web scraping, YouTube transcripts via Supadata, X/Twitter via official API)
2. Your agent fetches the feed — one HTTP request, no API keys
3. Your agent remixes the raw content into a digestible summary using your preferences
4. The digest is delivered to your messaging app (or shown in-chat)

See [examples/sample-digest.md](examples/sample-digest.md) for what the output looks like.

## History Archive

Upstream regenerates its feeds every day with a short lookback (24 hours for
tweets, 72 hours for blogs, 14 days for podcasts), so older content drops out.
This fork keeps all of it:

- `.github/workflows/sync-upstream.yml` runs daily at 6:47am UTC, right after
  upstream's run. It copies upstream's `feed-*.json` into this repo and runs
  `scripts/archive-history.js`, which appends every new item to `history/`.
  No API keys are needed.
- `history/YYYY/MM/DD.json` holds the full content first seen that day: tweets,
  podcast transcripts and blog articles.
- `history/index.json` has one compact entry per item (no transcripts), for
  searching and looking things up.
- `history/top-pick-pool.json` is the shortlist the daily top pick chooses from:
  every podcast episode and blog post, plus the 200 most engaged substantive tweets.

The archive was backfilled from upstream's git history with
`node scripts/archive-history.js --backfill`. The original fetch workflow
(`generate-feed.yml`) is manual-only in this fork, since it needs X and pod2txt
API keys.

## Daily Top Pick

Each digest opens with one top pick: the single piece most worth reading across
all builders.

- **Where it comes from:** today's new content first. If nothing today is
  clearly strong, it comes from the history archive.
- **How it's chosen:** the agent follows [prompts/top-pick.md](prompts/top-pick.md).
  It favours lasting value (first-hand lessons, frameworks, deep explanations,
  original data) and skips launch news, benchmarks, pricing and other content
  that goes stale fast. Engagement is only a weak signal.
- **What you get:** title and author, why it's worth your time, 3 to 5 key
  points, and the link.
- **No repeats:** picks are logged in `~/.follow-builders/picked.json` and never
  chosen again. `node scripts/top-pick.js list` shows the log.
- **Quiet days:** when no builder posted anything new, you still get one pick
  from the archive.
- **Turning it off:** set `"topPick": false` in `~/.follow-builders/config.json`,
  or just tell your agent. To change how picks are chosen, copy `top-pick.md`
  into `~/.follow-builders/prompts/` and edit it.

## Privacy

- No API keys are sent anywhere — all content is fetched centrally
- If you use Telegram/email delivery, those keys are stored locally in `~/.follow-builders/.env`
- The skill only reads public content (public blog posts, public YouTube videos, public X posts)
- Your configuration, preferences, and reading history stay on your machine

## License

MIT
