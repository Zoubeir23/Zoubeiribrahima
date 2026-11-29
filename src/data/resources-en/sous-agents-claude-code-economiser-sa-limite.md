## The problem

When Claude Code delegates a task to a subagent (finding a file, reading a log, running tests), that subagent uses your usage limit like everything else. By default, three settings make it more expensive than necessary. The official documentation explains how to adjust them.

## 1. Measure your starting point

Before changing anything, type this command in Claude Code and note what it shows about your consumption:

```text
/usage
```

You will compare in a few days.

## 2. The three settings that matter

### An Explore agent on a lightweight model

The built-in Explore agent, the one that digs through your code, runs on the model of your conversation. If you create an agent named `Explore` yourself in `~/.claude/agents`, it replaces the original one and keeps its own model. Put it on Haiku:

```yaml
model: haiku
```

### Do not reload all your CLAUDE.md files

At startup, a subagent loads your `CLAUDE.md` files. For an agent that finds everything it needs in the instruction it is given, add this field in its header:

```yaml
omitClaudeMd: true
```

This field requires Claude Code v2.1.271 or a more recent version.

### A suitable effort level

Without a setting, a subagent that uses the same model as your conversation takes over your effort level (`/effort`). If you work at high effort, it reads a simple log at high effort. For small tasks:

```yaml
effort: low
```

## 3. The prompt that does the work for you

Open Claude Code in your project and paste this prompt. It proposes a plan before changing a single file.

```text
Rely on the official documentation of Claude Code subagents
(https://code.claude.com/docs/en/sub-agents) to reduce what my subagents
use of my limit. Do not change anything before I approve your plan.

1. Prepare an Explore agent in ~/.claude/agents that replaces the original one:
   model: haiku, effort: low, omitClaudeMd: true, tools limited to Read, Grep and Glob.
   Its role: read-only, find files, search in the code, and give me back only its
   conclusions.
2. Review my subagents, in ~/.claude/agents and in .claude/agents of
   this project (skip this step if there are none). For each one:
   - if it can work with the instruction it receives alone, add omitClaudeMd: true;
   - if it does simple tasks (searching, reading logs, running tests),
     suggest effort: low and model: haiku when Haiku is enough.
3. Present the plan in a table: agent name, current settings,
   proposed changes, reason.
4. Remind me to note the result of /usage before applying, then to run it
   again in two days to compare.
```

## 4. Read the table before saying yes

Keep your main model for the agents that write code or make decisions. Switch to Haiku, with low effort, the ones that search, read or run commands. Answer "ok" when the table suits you.

## 5. Compare

Two days later, run `/usage` again and compare with the starting figure.

Source: [official subagents documentation](https://code.claude.com/docs/en/sub-agents)
