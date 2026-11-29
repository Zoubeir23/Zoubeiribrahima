## What it is for

Claude Code is an excellent executor, but it starts from zero at each session. Three elements give it memory and rigor:

- a **`CLAUDE.md`** file that it rereads at the start of each session: your working rules;
- **rules** split by topic and by language, loaded at the right moment;
- **review agents**, specialized reviewers it calls after writing code.

It is the foundation of my own configuration, published in the kit under the MIT license. You can take it as is or use it as a starting point.

## Where each piece comes from

- The `CLAUDE.md` template is mine.
- The 18 agents and the coding rules are adapted from the ECC project by Affaan Mustafa (MIT license, [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC)). I modified them for my use, and the kit's `NOTICE.md` file keeps the attribution.

## 1. Get the kit

```bash
git clone https://github.com/Zoubeir23/claude-code-kit.git
cd claude-code-kit
```

## 2. Install the CLAUDE.md

If you do not yet have a `~/.claude/CLAUDE.md`, copy the template:

```bash
mkdir -p ~/.claude
cp config/CLAUDE.md ~/.claude/CLAUDE.md
```

If you already have one, do not overwrite it: copy the template under another name, then take what interests you.

```bash
cp config/CLAUDE.md ~/.claude/CLAUDE.modele.md
```

The template contains six blocks:

1. **Git workflow.** Always go back to `main`, fetch the latest commits, then create a branch per task. Never code directly on an existing branch.
2. **Commits.** One logical change per commit, made along the way and not in a block at the end.
3. **Before coding.** Read the existing code, spot the conventions, plan any task of three steps or more.
4. **Verification before finishing.** The code runs, the logs are clean, edge cases are handled.
5. **Bug fixing.** Reproduce, read the logs, find the root cause, fix at the source.
6. **Pointer to the detailed rules.**

A short `CLAUDE.md` is respected more than a long one. Add a rule only when Claude has made the mistake that this rule avoids.

## 3. Install the rules

```bash
mkdir -p ~/.claude/rules
cp -R config/rules/* ~/.claude/rules/
```

The folder contains `common/` (10 files) and one folder per language: `cpp`, `csharp`, `golang`, `java`, `kotlin`, `perl`, `php`, `python`, `rust`, `swift`, `typescript`.

The common rules:

| File | What it imposes |
|---|---|
| `coding-style.md` | Do not modify objects in place, small files, errors handled explicitly, inputs validated, full names without abbreviation |
| `testing.md` | 80% coverage minimum, unit, integration and E2E tests, test written before the code |
| `security.md` | Checklist before each commit: no secret in the code, inputs validated, parameterized queries |
| `code-review.md` | When to review, checklist, severity levels |
| `git-workflow.md` | Commit message format, how a pull request unfolds |
| `development-workflow.md` | Research, plan, tests, review, commit: the order of the work |
| `agents.md` | Which agent to call in which case, and run in parallel what is independent |
| `performance.md`, `patterns.md`, `hooks.md` | Model choice, context management, common design patterns |

Each language rule starts with a `paths` header (for example `**/*.py` for Python). It is therefore loaded only when Claude works on a file of that type, which avoids cluttering its context.

### The rules that are my preferences

Some rules reflect my choices, not universal truths. Review them before keeping them:

- **Names without abbreviation**, in `coding-style.md` and in each language rule.
- **Up to 30 atomic commits per task** when its size allows, in `git-workflow.md`. It is a choice of working method, to remove if you do not share it.
- **Commit message**: `rules/common/git-workflow.md` uses `<type>: <description>`. The `CLAUDE.md` template mentions my personal format `<code>-short-title`. Choose one and delete the other.

## 4. Install the review agents

```bash
mkdir -p ~/.claude/agents
cp review/agents/*.md ~/.claude/agents/
```

The 18 agents:

| Role | Agents |
|---|---|
| Prepare | `planner` (plan of a complex feature), `architect` (architecture decision) |
| Write with tests | `tdd-guide` |
| Review | `code-reviewer`, `security-reviewer`, `database-reviewer` |
| Review by language | `typescript-reviewer`, `python-reviewer`, `go-reviewer`, `rust-reviewer`, `java-reviewer`, `kotlin-reviewer`, `cpp-reviewer`, `flutter-reviewer` |
| Fix and clean up | `build-error-resolver`, `refactor-cleaner` |
| Test and document | `e2e-runner`, `doc-updater` |

Restart Claude Code so that it loads them.

## 5. How they chain

The `agents.md`, `code-review.md` and `performance.md` rules set the flow:

1. A complex feature: `planner` first.
2. A feature or a fix: `tdd-guide`, with the test before the code.
3. The code has just been written: `code-reviewer`, then the reviewer of the language.
4. The code touches authentication, user input, payments or SQL queries: `security-reviewer`, before the commit.
5. The build breaks: `build-error-resolver`.

A reviewer sorts its findings into four levels, and the rule says what to do with each:

| Level | Meaning | Action |
|---|---|---|
| CRITICAL | Security flaw or risk of data loss | Block, fix before merging |
| HIGH | Important bug or quality problem | Warn, preferably fix |
| MEDIUM | Maintainability problem | Information |
| LOW | Style or suggestion | Optional |

## 6. Try it

In a project, after a change:

```text
Use code-reviewer on my changes, then the reviewer of the project's language. Summarize the findings by severity.
```

```text
Use security-reviewer on what I changed in the authentication.
```

```text
Use planner to split this feature into steps, with the risks, before I write code.
```

## 7. Adapt without breaking everything

- **Remove what you do not use.** If you only program in TypeScript and Python, delete the other language folders from `~/.claude/rules/`.
- **An agent is a Markdown file.** Open it, read its header (name, description, allowed tools) and modify it. Its description tells Claude when to call it.
- **Test after each change.** Make a small change in a throwaway project, ask for a review, and check that the agent answers as expected before relying on it.

Source: [github.com/Zoubeir23/claude-code-kit](https://github.com/Zoubeir23/claude-code-kit), `config` and `review` folders.
