## What it is for

Claude Code has a usage limit. When it gets close, or when you want a second opinion from another model, you can delegate part of the work to Antigravity CLI (`agy`), which uses a Gemini model with its own quota. Claude Code stays the conductor: it writes and designs, `agy` reviews, executes or works in parallel.

I built this system for my own use and I publish it in the public kit, under the MIT license. It is made of three pieces:

- an `orchestrator` **skill**, which tells Claude Code when and how to delegate;
- a **runner** (`antigravity-runner`), which launches `agy` and returns a clean JSON result;
- a **synchronization**, which copies your Claude Code configuration (rules, agents, skills, MCP servers) to Antigravity.

## What you need first

- Claude Code, with a `~/.claude/CLAUDE.md` file (the synchronization reads it).
- [Bun](https://bun.sh), to run the scripts.
- Antigravity CLI installed and signed in. Check that this command answers:

```bash
agy --version
```

I use it with Bun 1.4.3 and `agy` 1.5.2, on macOS. I also replayed the installation steps of this guide in a blank personal folder, without a real call to `agy`. The command validation hook and the end sound are options: they are only installed if their files exist.

## 1. Get the kit

```bash
git clone https://github.com/Zoubeir23/claude-code-kit.git
cd claude-code-kit/orchestrator
```

## 2. Install

```bash
mkdir -p ~/.claude/bin ~/.claude/scripts ~/.claude/skills
cp bin/antigravity-runner ~/.claude/bin/ && chmod +x ~/.claude/bin/antigravity-runner
cp -R scripts/mesh scripts/antigravity-sync ~/.claude/scripts/
cp -R skills/orchestrator ~/.claude/skills/
```

Check that the runner answers:

```bash
~/.claude/bin/antigravity-runner
```

It must display a JSON with `"status": "invalid_arguments"` and the usage instructions. It is normal: you asked it nothing.

## 3. Synchronize your configuration to Antigravity

```bash
bun ~/.claude/scripts/antigravity-sync/src/cli.ts
```

Then restart `agy`. Before running the command, know what it writes:

| Source in `~/.claude` | Destination in `~/.gemini` |
|---|---|
| `CLAUDE.md` and `rules/common/` | `GEMINI.md` |
| `agents/` | `config/agents/` |
| `skills/` and `commands/` | `config/skills/` |
| MCP servers of `~/.claude.json` | `config/mcp_config.json` |
| Claude Code permissions | `antigravity-cli/settings.json` |

**A point of vigilance.** The MCP servers are copied with their environment variables, and therefore with the API keys they contain. The file is created in mode 600. Never version it, and never share the `~/.gemini` folder.

Another limit: Antigravity drops skills when the total size of their descriptions exceeds its budget. The synchronization shortens descriptions to 100 characters to keep as many as possible.

## 4. The three modes

`agy` does not see your conversation. Each call must therefore be self-sufficient: goal, files concerned, success criteria, verification commands.

| Mode | Reads the folder | Writes in the folder | When |
|---|---|---|---|
| `review` | yes | **no** | Another model reviews code that Claude has just written |
| `execute` | yes | yes, in the current folder only | A build, a migration or a long pipeline frees your context |
| `worker` | yes | yes, in the current folder only | Up to 6 independent subtasks launched in parallel |

Examples of calls:

```bash
~/.claude/bin/antigravity-runner --mode review --prompt "Review the diff of src/auth and look for security flaws"
```

```bash
~/.claude/bin/antigravity-runner --mode execute --prompt-file plan.md --timeout 900
```

```bash
~/.claude/bin/antigravity-runner --mode worker --tasks-file tasks.json
```

The `tasks.json` file is a list of texts, one per subtask:

```json
["Write the tests of function A", "Update the API documentation"]
```

Each call costs about 30,000 input tokens on the `agy` side. Group rather than multiplying calls.

## 5. Read the result

The runner writes a JSON on the standard output. The `status` field takes one of these values:

| `status` | Meaning |
|---|---|
| `success` | Read `response`, then have it validated |
| `error` | Read `errorMessage` and `deniedActions` |
| `timeout` | Split the task and relaunch in `worker` |
| `recursion_blocked` | You are already inside an orchestrated call: stop |
| `not_found` | `agy` is not installed |
| `invalid_arguments` | Wrong arguments |

The runner fixes a flaw of `agy`: in non-interactive mode, `agy` announces a success even when a permission was refused. The runner then turns the result into `error`.

Each call is logged in `~/.claude/mesh/logs/` (last 200 calls, secrets masked, permissions 600).

## 6. The relay protocol

When you ask for orchestration, Claude follows four steps:

1. **Frame.** It restates the goal in one sentence with 2 to 5 verifiable success criteria.
2. **Design and write.** A producer subagent (planner, tdd-guide, a language agent) writes the code and lists the modified files.
3. **Execute.** Claude writes a self-contained prompt and entrusts it to `agy` in `execute` or `worker` mode.
4. **Validate.** A reviewer subagent checks the real `git diff`, not just what `agy` reports. Verdict: APPROVE, WARNING or BLOCK. On a critical or important block, Claude fixes and relaunches, at most twice.

For a second opinion from another model, the `review` mode is added to the Claude reviewer. If the two verdicts diverge, Claude presents both to you without deciding in your place.

## 7. Trigger the orchestration

The skill never activates on its own. Ask for it explicitly:

```text
Orchestrate this task: implement the API pagination, have agy run the tests, then review the result.
```

```text
Have agy review the code you just wrote.
```

```text
My Claude quota is almost used up: delegate the migration to agy.
```

## 8. Guardrails

- **No recursion.** A call inside a call is refused (`recursion_blocked`), and the skill is never copied to `agy`.
- **No commit or push.** The Git rules of your `CLAUDE.md` remain a priority.
- **No secret in a prompt.** The logs are masked, but the prompt goes to the model provider.
- **Permissions.** `agy` only runs the commands of an allowed list, defined in `antigravity-sync/src/lib/sync_permissions.ts`. Never use `--dangerously-skip-permissions`.
- **A refused command.** If a call fails with "headless mode cannot prompt", the command is not in the list. Add it yourself after reviewing it.

Source: [github.com/Zoubeir23/claude-code-kit](https://github.com/Zoubeir23/claude-code-kit), `orchestrator` folder.
