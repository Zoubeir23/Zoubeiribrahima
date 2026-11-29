## What it is for

Claude Code becomes truly useful when you give it a framework: working rules, specialized reviewers, commands, skills. Building this framework takes weeks of trial and error.

A copy of my `~/.claude` folder is published on GitHub, in the `claude-config` repository. My full version, with my memory and my notes, stays in a private repository. This guide explains how to get the public copy: on a new machine, or by picking only what interests you if you already have your own configuration.

## Two repositories, two uses

| Repository | What it is | When to take it |
| --- | --- | --- |
| [claude-config](https://github.com/Zoubeir23/claude-config) | The public copy of my `~/.claude`: 217 skills, 69 agents, 60 commands, the rules of 12 folders (common and 11 languages), the hook scripts and a settings template. | You want all my configuration, or you want to choose from it. |
| [claude-code-kit](https://github.com/Zoubeir23/claude-code-kit) | A ready-to-copy selection: rules, 18 review agents, SEO team, orchestrator. MIT license. | You want the minimum, well organized, with guides for each part. |

This guide follows `claude-config`. The kit remains the right choice to start small: see [The Claude Code foundation](https://zoubeir.me/ressources/socle-claude-code-claude-md-regles-agents-de-revue).

## What claude-config contains, and what it does not

In: the rules, the agents, the commands, the skills, the contexts, the hook and validator scripts, a template settings file (`settings.example.json`) and the `CLAUDE.md`.

Out, deliberately: my credentials (`~/.claude.json`, `.credentials.json`), the real `settings.json`, my memory and my personal notes, the plugin paths specific to my machine, the history, the sessions and the transcripts, the caches. The `.gitignore` works as an allowlist: a new file is ignored until it is allowed.

## Where each piece comes from

- My working rules, my SEO agents, the orchestrator and my scripts are mine.
- A large part of the skills, review agents, commands and coding rules is adapted from the ECC project by Affaan Mustafa (MIT license, [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC)). Other skills come from other authors.
- The repository does not declare a global license. For your own configuration, use it freely. If you want to republish a skill, first read the license of its author.

## 1. Simple case: a machine with no configuration

If your `~/.claude` folder does not exist yet, or if you want to start from zero, clone the repository directly in its place:

```bash
git clone https://github.com/Zoubeir23/claude-config.git ~/.claude
cd ~/.claude/scripts && bun install
cp ~/.claude/settings.example.json ~/.claude/settings.json
```

The second command installs the dependencies of the hook scripts (you need Bun). The third creates your settings from the example: review them and adapt them to your project. Then reconnect your MCP servers and your plugins, because access credentials are never published. In Claude Code:

```text
/mcp
/plugin
```

## 2. Common case: you already have a ~/.claude

Overwrite nothing. Clone the repository in another folder, then pick:

```bash
git clone https://github.com/Zoubeir23/claude-config.git ~/claude-config-source
mkdir -p ~/backup-claude
cp -R ~/.claude/agents ~/.claude/rules ~/.claude/commands ~/.claude/skills ~/backup-claude/ 2>/dev/null
```

The backup protects what you already have. Then copy only the pieces you want. For example the rules and the agents:

```bash
mkdir -p ~/.claude/rules ~/.claude/agents
cp -R ~/claude-config-source/rules/* ~/.claude/rules/
cp ~/claude-config-source/agents/*.md ~/.claude/agents/
```

For a specific skill, copy its folder:

```bash
cp -R ~/claude-config-source/skills/SKILL-NAME ~/.claude/skills/
```

## 3. What you must not copy as is

- **`CLAUDE.md`**: it is mine, with my personal preferences (language, tone, way of working). Copy it under another name, for example `CLAUDE.modele.md`, and take what suits you.
- **`settings.example.json`**: an example, not a setting to keep. Review the permissions before enabling it.

## 4. Orchestration with Antigravity (optional)

The repository contains a synchronization toward Antigravity CLI. It copies rules, skills, agents and hooks to `agy`:

```bash
cd ~/.claude/scripts && bun run antigravity-sync
```

Do not touch it if you do not use Antigravity. The guide [Orchestrating Claude Code and Antigravity](https://zoubeir.me/ressources/orchestrer-claude-code-et-antigravity) details this part.

## 5. Check that everything is in place

Restart Claude Code, then open the list of agents:

```text
/agents
```

Also check the copied files:

```bash
ls ~/.claude/agents | wc -l
ls ~/.claude/rules
```

## 6. The prompt that sorts for you

Paste this in Claude Code after cloning the repository into `~/claude-config-source`:

```text
Compare my ~/.claude configuration with ~/claude-config-source, without changing anything.

1. List the agents, rules, commands and skills of the repository that I do not have.
2. List those that have the same name as one of mine but a different content.
3. Rank the novelties by interest for my work: [describe your trade and your languages].
4. Propose a copy plan: what you would copy, what you would leave, why.
5. Plan a backup in ~/backup-claude before any copy.

Copy neither CLAUDE.md nor settings. Wait for my approval before writing anything.
```

## 7. Check before trusting

Read each agent, each rule and each hook script before enabling it: they run on your machine. A rule that does not suit you will waste time for Claude as well as for you. A short `CLAUDE.md` is respected more than a long one: remove what you do not use.

Source: [claude-config on GitHub](https://github.com/Zoubeir23/claude-config).
