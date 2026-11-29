## What it is for

Claude Code runs every task on the model of your session. On Opus, finding a file, reading a log or renaming an import eats your usage limit at full price. The `limite` skill, published by Melvynx in his `shared-skills` repository, sends this easy work to Haiku, which is much cheaper, and keeps Opus for planning, debugging and changes across several files.

## 1. Install the skill

For all your projects:

```bash
npx skills add Melvynx/shared-skills --skill limite -g -a claude-code
```

## 2. Run it

```text
/limite
```

It installs two subagents on Haiku: `Explore` to search and read in the code, `chores` for mechanical changes and commands. It also adds a note to your `CLAUDE.md` that hands them the simple tasks. If an agent with the same name already exists, it shows you the difference and asks before replacing it.

To install it only in the current project:

```text
/limite --project
```

## 3. Restart Claude Code

Then open the list of agents:

```text
/agents
```

`Explore` and `chores` must show Haiku. Your session stays on your main model: only the delegated work moves to Haiku.

## Good to know

The `Melvynx/shared-skills` repository does not state a license: use the skill as offered by its author, without redistributing its content. To tune your subagents yourself, also see the resource on subagent settings.

Source: [github.com/Melvynx/shared-skills](https://github.com/Melvynx/shared-skills/tree/main/skills/limite)
