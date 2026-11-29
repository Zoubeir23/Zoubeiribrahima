## What it is for

Some tasks can only be done in a desktop application: software with no API, a menu to click, a form to fill in a window. agent-desktop, published by Vercel Labs (Apache-2.0 license), gives your AI agent the ability to see and manipulate these applications on Mac, Windows and Linux.

Its particularity: it uses neither screenshots nor pixel recognition. It reads the **accessibility tree** of the application, that is, the structured description the system gives to screen readers, and returns it as JSON. Each element the agent can act on receives a reference. The agent clicks or types on a reference, rereads the interface to check the result, and starts again. The loop lives in your agent: agent-desktop has no AI model inside. It is used on the command line or as a C library.

## 1. Install

```bash
npm install -g agent-desktop
agent-desktop status
agent-desktop permissions --guide
```

`status` shows your platform, the permissions and what is supported. On Mac, `permissions --guide` guides you to grant the **Accessibility** permission to the tool: without it, it cannot read anything. Homebrew also works on Mac and Linux (`brew install agent-desktop`).

The supported systems:

| System | Minimum version | API used |
|---|---|---|
| macOS | 13, Intel or Apple Silicon | AX API |
| Windows | 10 (1809), x64 or ARM64 | UI Automation |
| Linux | Ubuntu 24.04, X11 or Wayland | AT-SPI |

## 2. First try

Observe the Finder, act on an element, then observe again to check:

```bash
agent-desktop snapshot --app Finder -i
agent-desktop click @s8f3k2p9:e8
agent-desktop snapshot --app Finder -i
```

The reference `@s8f3k2p9:e8` comes from the first observation: replace it with one of those your command displays. Each command returns a JSON envelope. Three rules to remember:

- **A reference belongs to its observation.** A bare reference like `@e8` is refused. If the interface has changed, the action returns `STALE_REF` or `AMBIGUOUS_TARGET`: make a new observation and use its references.
- **Several open windows** give `AMBIGUOUS_TARGET`. The answer lists the candidate windows, and you choose one with `--window-id`.
- **No screen to move.** By default, actions go through the accessibility API without moving the pointer or taking focus. The `--headed` option allows physical input.

In PowerShell, put each reference in single quotes, because `@` has another meaning there.

## 3. Connect your agent

**With the skill.** The tool embeds guides that match its version, and a skill for your agent:

```bash
agent-desktop skills get desktop
agent-desktop skills get platform
npx skills add https://github.com/vercel-labs/agent-desktop --skill agent-desktop
```

The first explains the loop, the references, the verification and the retry rules. The second describes what changes depending on your system. You can also add this to your `AGENTS.md` file:

```markdown
Use `agent-desktop` to see and manipulate desktop applications. Before the
first use, run `agent-desktop skills get desktop` and
`agent-desktop skills get platform`, and follow them.
```

**With MCP.** The `agent-desktop mcp` command exposes each command as an MCP tool, for example `desktop_snapshot` or `desktop_click`. For Claude Code:

```bash
claude mcp add --scope user agent-desktop -- agent-desktop mcp
```

Or, in an MCP configuration file:

```json
{ "mcpServers": { "agent-desktop": { "command": "agent-desktop", "args": ["mcp"] } } }
```

The tool has 61 command names, of which 57 are operational. They are arranged in groups: observe (`snapshot`, `find`, `screenshot`), act on a reference (`click`, `type`, `select`, `scroll`), keyboard and mouse, applications and windows, notifications, clipboard, waiting, sessions and sandboxes. The complete list is in the documentation.

## 4. Give the agent its instructions

An agent that controls your desktop can do many things, including things that cannot be undone. Tell it from the start what it is allowed to do:

```text
Use agent-desktop to tidy my Downloads folder in the Finder.
Before each action that deletes, moves or sends something, describe it and
wait for my confirmation. Do not touch any other application.
```

```text
Read the screen of the "Notes" application with agent-desktop and summarize its content.
Do not modify anything.
```

## Precautions

- **Private data goes through the tool.** The observations, the clipboard, the screenshots, the command output and the debugging files can contain private content from your desktop. Do not put them in public logs or public uploads.
- **Secrets.** The `type`, `set-value` and `clipboard-set` commands accept `--stdin` to receive a text through a pipe, which keeps it out of the process arguments. Run the steps that contain a secret in separate commands, because the text of a JSON batch appears in the arguments.
- **Start small.** My advice, not the repository's: first try on a test account or a virtual machine, with a harmless application, before letting it have your real desktop. A `sandbox` command exists: read its documentation.
- **Replay only what is safe.** Rerun a failed command only if `error.disposition.retry` is `safe`.
- **The tool moves fast.** The latest version, 1.3.0, dates from November 12, 2026. Check `agent-desktop --help` and the documentation before relying on a detail of this guide.

Source: [github.com/vercel-labs/agent-desktop](https://github.com/vercel-labs/agent-desktop)
