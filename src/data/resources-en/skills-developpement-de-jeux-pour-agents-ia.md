## What it is for

A skill is a small instruction file that your AI agent only reads when it needs it. awesome-gamedev-agent-skills, created by Abhishek Barali (Apache-2.0 license), gathers **79** of them to make video games, and adds a **router**: you describe what you are building, and the agent loads the two or three skills that fit before writing code.

Why it is useful: an agent that knows an engine poorly invents functions that do not exist or mixes up versions. Here, each skill is written from the official documentation of the engine and pinned to a precise version (for example Godot 4.7, Unity 6.3 LTS, Unreal 5.8, Phaser 4.2, three.js r187, checked by the author on November 11, 2026).

## What the router does

You never write the name of a skill. On each request, the router:

1. **Detects your engine** in the project files: a `project.godot` means Godot, a `.uproject` means Unreal. If it cannot guess, it asks you.
2. **Reads what you want to do**: a concept (AI, shaders, saving), a genre (platformer, roguelike) or a stage (game jam, publishing on Steam).
3. **Loads only what matches**: first the basics of the engine, then the concept, then the genre.

A few examples from the repository:

| You say | Skills loaded |
|---|---|
| "add a double jump to my Godot player" | `godot-2d-movement` and `platformer` |
| "build an inventory for my Unity RPG" | `unity-scriptableobjects`, `rpg` and `save-systems` |
| "a 2D puzzle in Go with Ebitengine" | `ebitengine-game` and `puzzle` |
| "publish my game on itch with butler" | `itch-publish` |

## What it covers

12 engines: Godot, Unity, Unreal, Ebitengine, Phaser, PixiJS, three.js, Bevy, pygame, LÖVE, Defold and Roblox. The 79 skills are split as follows:

| Category | Count | Examples |
|---|---:|---|
| Engines | 50 | Godot (16), Unity (9), Unreal (6), Roblox (8), web (6), Bevy, pygame, LÖVE, Defold |
| Disciplines | 15 | Enemy AI, procedural generation, dialogue, saves, sound, shaders, camera |
| Genres | 9 | Platformer, roguelike, RPG, card game, tower defense, puzzle |
| Workflows | 5 | Game jam, quick prototype, Steam publishing, itch.io publishing, game documentation |

There is also an art direction workflow for the game's images: it sets a visual target, builds families of consistent elements, normalizes the files and checks them in the game.

## 1. Install

You need Node.js 22.20 or later. The command detects the agent you use (Claude Code, Cursor, Codex, Gemini CLI and others) and installs the router with the 79 skills in the right place:

```bash
npx skills add gamedev-skills/awesome-gamedev-agent-skills
```

Add `--list` to preview first, `-g` to install for all your projects, or `-a claude-code` to target Claude Code.

The repository is also a plugin marketplace for Claude Code, which lets you go through its commands:

```bash
claude plugin marketplace add gamedev-skills/awesome-gamedev-agent-skills
claude plugin install gamedev@awesome-gamedev-agent-skills
```

## 2. Install only what you need

If you work in a single engine, install the router and the bundle for your engine rather than everything:

```bash
claude plugin install router@awesome-gamedev-agent-skills
claude plugin install godot@awesome-gamedev-agent-skills
```

Bundles exist for `godot`, `unity`, `unreal`, `ebitengine`, `web-engines` and `other-engines`.

The author gives a practical reason: an agent displays the description of each skill within a size limit, and beyond it some descriptions are truncated, which makes the right skill harder to choose. In Claude Code, this limit is 1% of the context window. You can raise it with the `skillListingBudgetFraction` setting (for example `0.02`) or the `SLASH_COMMAND_TOOL_CHAR_BUDGET` environment variable.

## 3. Talk to it

Once installed, describe your need normally:

```text
Add a double jump to my player. Tell me which engine and which skills you
loaded before modifying the code.
```

```text
Make me a throwaway prototype of this game to test a single question: is
the main mechanic fun? Keep everything minimal.
```

## What the author claims, and its limits

The author states that the code examples were run or compiled on the real tools of 10 of the 12 engines, and that on 366 blind test queries, the right skill loaded in 98.7% of the cases that called for one. These are his own measurements: the method and the limits are described in the `evals` folder of the repository. Test on your project before trusting it for a big job.

## Before installing

- **A skill is an instruction your agent follows.** It can include scripts that run on your machine. Have a skill reviewed before installing it, as for any outside code, with the `--list` command to see what will be added.
- **Versions move fast.** Engines release versions several times a year. Check the date of the last verification in the version support file of the repository, and tell your agent which version you use.
- **Sponsors are announced.** The repository displays sponsors, and states that they have no effect on the choice of skills by the router.

Source: [github.com/gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)
