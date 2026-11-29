## What it is for

Claude Code is not only for coding. With the right skills, it writes an article in your voice, turns an idea into posts adapted to each network, runs sourced research or prepares investor materials.

The ECC project organizes these uses as skills. This guide sorts them and gives a ready-to-paste prompt to turn an idea into content for several platforms.

## Where each piece comes from

Everything comes from ECC, the project of Affaan Mustafa under the MIT license: [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC). Descriptions rephrased from the repository, reviewed on November 29, 2026. The names cited exist in the repository at that date.

## 1. Install ECC only once

You need Node.js 18 or later, Git and Claude Code 2.1 or later.

```bash
npx ecc-universal@2.2.3 setup
```

Or, from Claude Code:

```text
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

One path only, never both. Installed as a plugin, ECC prefixes its items (`/ecc:...`).

## 2. The skills

| Skill | What it does | When to call it |
| --- | --- | --- |
| `article-writing` | Writes articles, guides, tutorials and newsletters in a voice drawn from your examples. | Long text, consistent voice |
| `content-engine` | Creates native content for X, LinkedIn, TikTok, YouTube and newsletters, from a single source. | One topic, several formats |
| `crosspost` | Publishes on X, LinkedIn, Threads and Bluesky, adapting the text to each platform and never posting the same text everywhere. | Publishing on several networks |
| `x-api` | Post, read threads and search on X through the API: OAuth authentication, rate limits. | Automating X |
| `deep-research` | Multi-source research with Firecrawl and Exa, a report cited with its sources. | A question that needs depth |
| `exa-search` | Neural search through Exa: web, code, companies, people. | Targeted monitoring |
| `market-research` | Market study, competitive analysis, industry monitoring, with sources. | A business decision |
| `investor-materials` | Presentations, one-pagers, memos, accelerator applications. | Fundraising |
| `investor-outreach` | Cold emails, introductions through a third party, follow-ups for investors. | Contacting investors |

## 3. The agents

- **`chief-of-staff`**: sorts emails, Slack, LINE and Messenger into four tiers (skip, information, meeting, action required) and prepares the replies.

## 4. The prompt to paste

```text
Here is my idea: [one sentence].

1. Find three reliable sources that confirm or contradict it, with the links.
2. Write a version for LinkedIn (hook, three points, closing question)
   and a version for X (a thread of five messages), in the voice of these examples: [paste two of your texts].
3. The two texts must not look alike: change the hook and the order.
4. List every figure cited with its source.

Publish nothing. Give me the texts to review.
```

## 5. Check before publishing

Check every figure and every quote against its source, and read the text out loud: if it does not sound like you, remove what rings false. Also respect each platform's rules on automation.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
