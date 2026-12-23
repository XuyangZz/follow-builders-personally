[English](README.md) | **中文**

# 追踪建造者，而非网红

一个 AI 驱动的信息聚合工具，追踪 AI 领域最顶尖的建造者——研究员、创始人、产品经理和工程师——并将他们的最新动态整理成易于消化的摘要推送给你。

**理念：** 追踪那些真正在做产品、有独立见解的人，而非只会搬运信息的网红。

> **关于这个 fork。** 这是 [zarazhangrui/follow-builders](https://github.com/zarazhangrui/follow-builders) 的个人 fork，在原有每日摘要之上增加了两项功能：
>
> - **完整的历史存档。** 上游的 feed 只保留最近一天左右的内容。这个 fork 每天把它们复制下来，保留每一条出现过的推文、播客和博客，最早到 2026 年 3 月（从上游的 git 记录中补回）。详见 [历史存档](#历史存档)。
> - **每日精选。** 在常规摘要之外，每天从所有建造者的内容里（当天的新内容和全部历史）挑出最值得看的一篇，更看重有长期价值的内容，而不是新闻。详见 [每日精选](#每日精选)。

## 你会得到什么

每日或每周推送到你常用的通讯工具（Telegram、Discord、WhatsApp 等），包含：

- 顶级 AI 播客新节目的精华摘要
- 26 位精选 AI 建造者在 X/Twitter 上的关键观点和洞察
- AI 公司官方博客的完整文章（Anthropic Engineering、Claude Blog）
- 所有原始内容的链接
- 支持英文、中文或双语版本
- 置顶的**每日精选**：当天最值得花时间看的一篇，附上为什么值得看和要点

## 快速开始

1. 在你的 AI agent 中安装此 skill（OpenClaw 或 Claude Code）
2. 输入 "set up follow builders" 或执行 `/follow-builders`
3. Agent 会以对话方式引导你完成设置——不需要手动编辑任何配置文件

Agent 会询问你：
- 推送频率（每日或每周）和时间
- 语言偏好
- 推送方式（Telegram、邮件或直接在聊天中显示）

不需要任何 API key——所有内容由中心化服务统一抓取。
设置完成后，你的第一期摘要会立即推送。

## 修改设置

通过对话即可修改推送偏好。直接告诉你的 agent：

- "改成每周一早上推送"
- "语言换成中文"
- "把摘要写得更简短一些"
- "显示我当前的设置"

信息源列表（建造者和播客）由中心化统一管理和更新——你无需做任何操作即可获得最新的信息源。

## 自定义摘要风格

Skill 使用纯文本 prompt 文件来控制内容的摘要方式。你可以通过两种方式自定义：

**通过对话（推荐）：**
直接告诉你的 agent——"摘要写得更简练一些"、"多关注可操作的洞察"、"用更轻松的语气"。Agent 会自动帮你更新 prompt。

**直接编辑（高级用户）：**
编辑 `prompts/` 文件夹中的文件：
- `summarize-podcast.md` — 播客节目的摘要方式
- `summarize-tweets.md` — X/Twitter 帖子的摘要方式
- `summarize-blogs.md` — 博客文章的摘要方式
- `digest-intro.md` — 整体摘要的格式和语气
- `translate.md` — 英文内容翻译为中文的方式

这些都是纯文本指令，不是代码。修改后下次推送即生效。

## 默认信息源

### 播客（6个）
- [Latent Space](https://www.youtube.com/@LatentSpacePod)
- [Training Data](https://www.youtube.com/playlist?list=PLOhHNjZItNnMm5tdW61JpnyxeYH5NDDx8)
- [No Priors](https://www.youtube.com/@NoPriorsPodcast)
- [Unsupervised Learning](https://www.youtube.com/@RedpointAI)
- [The MAD Podcast with Matt Turck](https://www.youtube.com/@DataDrivenNYC)
- [AI & I by Every](https://www.youtube.com/playlist?list=PLuMcoKK9mKgHtW_o9h5sGO2vXrffKHwJL)

### X 上的 AI 建造者（26位）
[Andrej Karpathy](https://x.com/karpathy), [Swyx](https://x.com/swyx), [Josh Woodward](https://x.com/joshwoodward), [Boris Cherny](https://x.com/bcherny), [Thibault Sottiaux](https://x.com/thsottiaux), [Peter Yang](https://x.com/petergyang), [Nan Yu](https://x.com/thenanyu), [Madhu Guru](https://x.com/realmadhuguru), [Amanda Askell](https://x.com/AmandaAskell), [Cat Wu](https://x.com/_catwu), [Thariq](https://x.com/trq212), [Google Labs](https://x.com/GoogleLabs), [Amjad Masad](https://x.com/amasad), [Guillermo Rauch](https://x.com/rauchg), [Alex Albert](https://x.com/alexalbert__), [Aaron Levie](https://x.com/levie), [Ryo Lu](https://x.com/ryolu_), [Garry Tan](https://x.com/garrytan), [Matt Turck](https://x.com/mattturck), [Zara Zhang](https://x.com/zarazhangrui), [Nikunj Kothari](https://x.com/nikunj), [Peter Steinberger](https://x.com/steipete), [Dan Shipper](https://x.com/danshipper), [Aditya Agarwal](https://x.com/adityaag), [Sam Altman](https://x.com/sama), [Claude](https://x.com/claudeai)

### 官方博客（2个）
- [Anthropic Engineering](https://www.anthropic.com/engineering) — Anthropic 团队的技术深度文章
- [Claude Blog](https://claude.com/blog) — Claude 的产品公告与更新

## 安装

### OpenClaw
```bash
# 从 ClawhHub 安装（即将上线）
clawhub install follow-builders

# 或手动安装
git clone https://github.com/XuyangZz/follow-builders-personally.git ~/skills/follow-builders
cd ~/skills/follow-builders/scripts && npm install
```

### Claude Code
```bash
git clone https://github.com/XuyangZz/follow-builders-personally.git ~/.claude/skills/follow-builders
cd ~/.claude/skills/follow-builders/scripts && npm install
```

## 系统要求

- 一个 AI agent（OpenClaw、Claude Code 或类似工具）
- 网络连接（用于获取中心化 feed）

仅此而已。不需要任何 API key。所有内容（博客文章 + YouTube 字幕 + X/Twitter 帖子）由中心化服务每日抓取更新。

## 工作原理

1. 中心化 feed 每日更新，抓取所有信息源的最新内容（博客文章通过网页抓取，YouTube 字幕通过 Supadata，X/Twitter 通过官方 API）
2. 你的 agent 获取 feed——一次 HTTP 请求，不需要 API key
3. 你的 agent 根据你的偏好将原始内容重新混编为易消化的摘要
4. 摘要推送到你的通讯工具（或直接在聊天中显示）

查看 [examples/sample-digest.md](examples/sample-digest.md) 了解输出示例。

## 历史存档

上游每天重新生成 feed，回看窗口很短（推文 24 小时，博客 72 小时，播客 14 天），更早的内容就丢了。这个 fork 把它们都留了下来：

- `.github/workflows/sync-upstream.yml` 每天 UTC 6:47 运行，紧跟在上游之后。它把上游的 `feed-*.json` 复制到本仓库，再运行 `scripts/archive-history.js`，把所有新内容追加到 `history/`。不需要任何 API key。
- `history/YYYY/MM/DD.json`：当天首次出现的完整内容，包括推文、播客文字稿和博客全文。
- `history/index.json`：每条内容一个简要条目（不含文字稿），用于搜索和查找。
- `history/top-pick-pool.json`：每日精选的候选清单，包括全部播客和博客，以及互动最高的 200 条有实质内容的推文。

存档是用 `node scripts/archive-history.js --backfill` 从上游 git 记录补回的。原来的抓取任务（`generate-feed.yml`）在这个 fork 里只能手动运行，因为它需要 X 和 pod2txt 的 API key。

## 每日精选

每份摘要的开头都有一篇精选：所有建造者的内容里最值得看的一篇。

- **从哪里挑：** 优先挑当天的新内容。当天没有特别好的，就从历史存档里挑。
- **怎么挑：** agent 按照 [prompts/top-pick.md](prompts/top-pick.md) 来选。更看重长期价值（一手经验、思考框架、深入讲解、独家数据），跳过发布新闻、跑分、价格等很快过时的内容。点赞数只作参考。
- **你会看到：** 标题和作者、为什么值得看、3 到 5 个要点，以及原文链接。
- **不会重复：** 选过的内容记在 `~/.follow-builders/picked.json`，不会再选。用 `node scripts/top-pick.js list` 查看记录。
- **没有新内容的日子：** 即使当天没有任何建造者更新，也会从存档里推一篇。
- **关闭：** 在 `~/.follow-builders/config.json` 里设置 `"topPick": false`，或者直接告诉你的 agent。想改挑选标准，把 `top-pick.md` 复制到 `~/.follow-builders/prompts/` 再修改。

## 隐私

- 不发送任何 API key——所有内容由中心化服务获取
- 如果你使用 Telegram/邮件推送，相关 key 仅存储在本地 `~/.follow-builders/.env`
- Skill 只读取公开内容（公开的博客文章、YouTube 视频和 X 帖子）
- 你的配置、偏好和阅读记录都保留在你自己的设备上

## 许可证

MIT
