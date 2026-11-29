## What it is for

The classic flaw of a coding agent: it writes right away. It reinvents a library that exists, guesses an API from memory, or launches into a feature nobody needed.

The ECC project puts guardrails before the first line: look for what exists, validate the idea, read up-to-date documentation, plan, and wait for your green light. This guide lists these pieces and gives a ready-to-paste prompt.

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
| `search-first` | Searches npm, PyPI, MCP servers, skills and GitHub before writing code, then makes you choose: adopt, extend or build. | Before adding a feature or a dependency |
| `product-lens` | Tests the why before building: a product diagnostic that produces a `PRODUCT-BRIEF.md` with a go or no-go recommendation. | A vague idea, a choice between two features |
| `documentation-lookup` | Reads up-to-date documentation through Context7 instead of relying on the model's memory. | An installation, API or configuration question |
| `codebase-onboarding` | Analyzes an unfamiliar project: architecture map, entry points, conventions, and a starter `CLAUDE.md`. | Opening a repository for the first time |
| `architecture-decision-records` | Files each architecture decision in `docs/adr/`: context, alternatives, consequences. | You say "note this decision" or you choose a database or framework |

## 3. The commands

| Command | What it does |
| --- | --- |
| `/plan` | Restates the request, assesses the risks, writes a step-by-step plan, then waits for your confirmation before touching the code. |
| `/plan-prd` | Writes a short specification centered on the problem, then hands over to `/plan`. |
| `/plan-canvas` | Opens the plan in the browser so you can annotate and approve it. |
| `/feature-dev` | Guided development: understanding the existing code, then architecture. |
| `/prp-plan` | Detailed implementation plan, with analysis of the code and the patterns already in place. |

## 4. The agents

- **`planner`**: planning of complex features and refactorings, called on its own.
- **`architect`**: system design, extensibility, technical decisions.
- **`docs-lookup`**: answers questions about a library with examples drawn from the current documentation.

## 5. The prompt to paste

```text
I want to add: [describe the feature in one sentence].

Before writing code:
1. Check whether a library, a skill or an MCP server already does the job.
   Give me three options: adopt, extend or build, with the cost of each.
2. Read the up-to-date documentation of each library kept, without trusting your memory.
3. Write a plan in steps: files touched, risks, possible rollback.
4. If I choose a structuring option, note the decision in docs/adr/.

Change no file before I answer "ok".
```

## 6. Check before answering "ok"

Count the files touched by the plan: if it announces many for a small request, that is the signal to reduce it. Also check that it plans a rollback.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
