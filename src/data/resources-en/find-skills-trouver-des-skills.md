## What it is for

There are hundreds of skills for Claude Code, and nobody knows them all. `find-skills`, published by Vercel Labs (MIT license), searches the public skills for you, suggests the ones that best fit what you do, and installs them if you accept.

## 1. Install the skill

In your terminal:

```bash
npx skills add vercel-labs/skills --skill find-skills -g -a claude-code
```

## 2. Simply describe your need

No special command: talk to Claude normally.

```text
I edit videos every day. Find me a skill that helps me.
```

```text
I write my emails by hand. Is there a skill for that?
```

## 3. Check a skill before installing it

A skill can run commands on your computer. Before accepting a suggestion, have it reviewed:

```text
Read this SKILL.md and all the scripts in its folder. Tell me whether it sends
data outside, reads files outside the project, runs network commands
or touches my access keys, and quote every line that looks suspicious to you.
```

Source: [github.com/vercel-labs/skills](https://github.com/vercel-labs/skills)
