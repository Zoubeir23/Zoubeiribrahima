## What it is for

A Claude Code session has two weaknesses: the context window fills up, and everything that was learned disappears when it closes. The result: compactions at the wrong moment, explanations to repeat, and the same mistakes from one session to the next.

The ECC project offers skills and commands to save context, back up a session, resume where you stopped, and make Claude remember what worked. This guide sorts them and gives a ready-to-paste prompt.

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
| `context-budget` | Points to the context meter of Claude Code, and audits the components (agents, skills, MCP servers, rules) only if you ask. | A heavy session, too many tools |
| `strategic-compact` | Suggests compacting by hand between two work phases rather than at random. | The limit is near and a task has just finished |
| `continuous-learning-v2` | Observes your sessions, draws small habits from them with a confidence score, then evolves them into skills, commands or agents. | You want Claude to remember your practices |
| `iterative-retrieval` | Refines context retrieval over several passes when a subagent lacks information. | A subagent answers off the mark |
| `skill-stocktake` | Audits the quality of your skills and commands, quick (changed only) or full. | Your skills are piling up |
| `rules-distill` | Extracts the principles that recur across several skills and files them in your rules. | The same instruction repeats everywhere |
| `skill-comply` | Measures whether skills, rules and agents are really followed, at three instruction levels. | You suspect Claude ignores a rule |

The `continuous-learning` skill (without "v2") is marked obsolete in the repository: install only version 2.

## 3. The commands

| Command | What it does |
| --- | --- |
| `/save-session` | Saves the state of the session in a dated file, in `~/.claude/session-data/`. |
| `/resume-session` | Reloads the most recent file and resumes with the whole context. |
| `/sessions` | Manages the history, aliases and session metadata. |
| `/aside` | Answers a quick question without losing the thread of the current task. |
| `/learn` and `/learn-eval` | Draw reusable patterns from the session; `/learn-eval` evaluates them before filing them globally or per project. |
| `/instinct-status` | Lists the learned habits, with their confidence. |
| `/instinct-export` and `/instinct-import` | Export or import habits to a file or an address. |
| `/promote` and `/prune` | Promote a project habit to global, or delete those pending for more than 30 days. |
| `/evolve` | Suggests more evolved structures from the habits. |
| `/skill-health` | A scored dashboard of the usage and success rate of your skills. |
| `/cost-report` | Local summary of tracked spending, in the terminal or as CSV. |

## 4. The agent

**`harness-optimizer`**: improves the reliability and cost of your agent configuration, with pass@k-type measures.

## 5. The prompt to paste

```text
Do the end-of-session review, without deleting anything.

1. Summarize in ten lines: what is finished, what remains, the decisions made and why,
   the traps encountered.
2. Save this summary with /save-session.
3. List what I had to repeat to you more than once in this session: these are
   candidates for my CLAUDE.md or for a rule.
4. For each candidate, say whether it is specific to this project or valid everywhere.

Change no configuration file before my approval.
```

## 6. Check before trusting

Open the saved session file and read it: a summary that forgets a decision will cost you more than thirty seconds of review. And never let a learned habit go global without having read it.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
