## What it is for

A complete SEO audit is dozens of different tasks: checking indexing, finding queries, writing a page, placing internal links, measuring. Rather than asking everything in a single conversation, I split the work into 32 specialized agents, each with a mission, its data sources and its guardrails. A director picks the next action and hands it to the right agent.

The agents are simple Markdown files in `~/.claude/agents/`. You can read them all, modify them and adapt them to your trade. They are published under the MIT license in the public kit. The agent names (`seo-directeur`, `seo-brief`...) are the real file names, in French: keep them as they are.

## How they work

- **The figures come from Search Console, not from the model's memory.** The audit and reporting agents read your data through the MCP server of the previous guide. No figure without a source.
- **They publish, delete and send nothing without your approval.** It is a guardrail written in every agent.
- **They leave files.** The director writes a backlog and a 90-day plan in a `seo/` folder of your project, which you review and correct.

An honest limit: there is no paid tool behind it. For competition and keywords, the agents rely on your real Search Console queries and on reading web pages. They have no monthly search volumes.

## The 8 teams

Each team has 4 agents.

| Team | Agents |
|---|---|
| Strategy and audit | `seo-directeur`, `seo-audit-global`, `seo-concurrents`, `seo-priorisation` |
| Keyword research | `seo-clusters`, `seo-intention`, `seo-longue-traine`, `seo-mots-cles-business` |
| Article writing | `seo-brief`, `seo-redacteur`, `seo-relecteur-eeat`, `seo-mise-a-jour` |
| On-page optimization | `seo-structure-hn`, `seo-title-meta`, `seo-donnees-structurees`, `seo-images-ux` |
| Internal linking | `seo-cartographe`, `seo-silos`, `seo-ancres`, `seo-cannibalisation` |
| Technical and indexing | `seo-crawl`, `seo-indexation`, `seo-performance`, `seo-crawlers-ia` |
| Link building | `seo-profil-liens`, `seo-opportunites-liens`, `seo-outreach`, `seo-relations-presse` |
| Analysis and growth | `seo-reporting`, `seo-quick-wins`, `seo-chute-trafic`, `seo-geo-visibilite` |

## 1. Install

You first need the Search Console MCP server of the previous guide. Then copy the agents:

```bash
git clone https://github.com/Zoubeir23/claude-code-kit.git
mkdir -p ~/.claude/agents
cp claude-code-kit/seo/agents/seo-*.md ~/.claude/agents/
ls ~/.claude/agents/seo-*.md | wc -l
```

The last command must show 32. To reserve the agents for a single project, copy them instead into the `.claude/agents/` folder at the root of that project.

Restart Claude Code so that it loads them.

## 2. Run the director

Go to the root of your site and run:

```text
Use seo-directeur to review my site and propose the 3 actions of the week.
```

On the first run, it looks for a `seo/CONTEXTE.md` file (your site, your offer, your target, your area). If it does not exist, it asks you 4 questions and creates it. All the agents then reread it: the more precise it is, the better the results.

The director then reads `seo/backlog.md` and `seo/plan-90-jours.md`. If they are missing, it first runs `seo-audit-global` then `seo-priorisation` to produce them. It chooses at most 3 actions per week, ranked by impact then by effort, and delegates them.

## 3. The rhythm I follow

According to the description of each agent:

| When | Agents |
|---|---|
| Every Monday | `seo-reporting`, `seo-priorisation` |
| Every week | `seo-indexation`, `seo-quick-wins` |
| Every month | `seo-audit-global`, `seo-crawl`, `seo-performance`, `seo-cannibalisation`, `seo-mise-a-jour`, `seo-title-meta`, `seo-opportunites-liens`, `seo-geo-visibilite` |
| Every quarter | `seo-cartographe`, `seo-profil-liens`, `seo-relations-presse` |
| Before each article | `seo-brief`, then `seo-redacteur`, then `seo-relecteur-eeat` |
| After a drop of more than 15% | `seo-chute-trafic` |

## 4. Requests ready to copy

```text
Use seo-indexation to check which pages of my sitemap are indexed, and give the fix for each one that is not.
```

```text
Use seo-quick-wins to find the queries in position 4 to 15 with impressions, and rank them by possible gain.
```

```text
Use seo-brief to prepare the brief of an article on [your topic]: outline, angle, questions to cover, internal links to place.
```

```text
Use seo-cannibalisation to detect pages that fight over the same query, and tell me whether I should merge, redirect or differentiate.
```

```text
Use seo-crawlers-ia to check that the robots of ChatGPT, Claude, Perplexity and Gemini can read my site without JavaScript.
```

## 5. The style file

The `seo-redacteur` agent writes in the tone defined by `seo/STYLE.md`. If it does not exist, it asks you for 3 reference texts and creates it. Give it texts that you wrote yourself: that is what avoids the generic tone of AI-produced text.

## 6. Stay in control

The agents propose, you approve. Review every brief, every title rewrite and every list of links before touching your site. An agent can be wrong about the context of your trade, especially if `seo/CONTEXTE.md` is vague.

Source: [github.com/Zoubeir23/claude-code-kit](https://github.com/Zoubeir23/claude-code-kit), `seo/agents` folder.
