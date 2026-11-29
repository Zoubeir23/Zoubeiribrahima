## What it is for

Letting an agent run alone for hours is tempting and risky: without a stop rule, without quality control, it can loop on the same error or pile up wrong code. Making several agents work in parallel also requires isolating them from each other.

The ECC project organizes proven patterns for these two cases: autonomous loops with guardrails, and orchestration of several agents. This guide sorts them, says what is ready to use and what requires an external tool.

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
| `autonomous-loops` | Autonomous loop patterns, from simple chaining to agent graphs driven by a specification. | You want to let Claude move forward alone |
| `continuous-agent-loop` | Continuous loops with quality checks, evaluations and recovery after errors. | A loop has to last without drifting |
| `ralphinho-rfc-pipeline` | RFC-driven multi-agent execution: work units, checks, a merge queue. | A big job split into pieces |
| `dmux-workflows` | Orchestration of several agent sessions in parallel with dmux, a tmux pane manager. | Several agents, a single screen |
| `agentic-engineering` | Agent engineer method: evaluate first, decompose, choose the model according to cost. | Planning work entrusted to agents |
| `agent-harness-construction` | Designs the tools and the feedback of an agent so that it succeeds more often. | You define or revise its tools |
| `agent-eval` | Compares coding agents on your tasks: success, cost, duration, consistency. | Choosing between two agents |
| `enterprise-agent-ops` | Operating long-running agents: observability, security boundaries, life cycle. | Agents that run continuously |

## 3. The commands

| Command | What it does |
| --- | --- |
| `/loop-start` | Prepares a loop with guardrails and explicit stop conditions, then displays the commands to launch and follow it. Patterns: `sequential`, `continuous-pr`, `rfc-dag`, `infinite`. `safe` mode (default) or `fast`. |
| `/loop-status` | Inspects the active loop: progress, signs of failure, recommended intervention. |
| `/model-route` | Recommends the model tier according to complexity, risk and budget. |
| `/santa-loop` | Two independent reviewers must both approve the code before delivery. |
| `/pm2` | Detects the project's services and generates the PM2 commands. |
| `/harness-audit` | A scored dashboard of how ready your repository is for agents. |

The `/multi-plan`, `/multi-execute`, `/multi-workflow`, `/multi-backend` and `/multi-frontend` commands make several models collaborate. The repository states that `/multi-plan` requires an external environment (ccg-workflow) that is not part of the base installation: do not expect them to work without it.

## 4. The agent

**`loop-operator`**: runs the autonomous loops, tracks progress and steps in when they stall.

## 5. The prompt to paste

```text
Prepare an autonomous loop for the following task: [describe it].

Before launching anything, give me:
1. the recommended loop pattern and why;
2. the stop conditions: maximum number of turns, repeated failure, budget;
3. the checks at each turn: tests, lint, review;
4. what the agent is not allowed to do alone (push to main, delete, deploy);
5. how I follow progress and how I stop everything.

Safe mode only. Launch nothing before my approval.
```

## 6. Check before launching

A loop with no turn limit or budget is not ready. Launch first on a throwaway branch, watch the first three turns, and only then let it run.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
