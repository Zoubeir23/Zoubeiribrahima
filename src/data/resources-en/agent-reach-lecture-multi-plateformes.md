## What it is for

Agent Reach, published by Panniantong under the MIT license, gives your agent (Claude Code, Codex) a single command to search and read content on 14 platforms: GitHub, the web, YouTube, Reddit, X, LinkedIn, Instagram, Facebook, as well as several Chinese platforms. The listed functions are searches and reads.

## 1. What your agent can do

- **GitHub**: search repositories, read a README, read an issue or a pull request with its comments. No sign-in.
- **The web**: search and read a page as clean text. No sign-in.
- **YouTube**: information, search, subtitles.
- **Reddit**: search threads, read a post and its comments. Sign-in required.
- **X**: search posts, read a thread. Sign-in required, experimental channel.
- **LinkedIn**: search and read job offers. Public offers can be read without signing in.
- **Instagram and Facebook**: profiles and posts. Sign-in required, experimental channels that may stop working.

## 2. Install it

Paste this sentence in Claude Code or Codex:

```text
Install Agent Reach by following https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md
```

The agent installs the necessary tools and shows you what already works. If it says it cannot run commands, allow command execution in its settings, then ask again.

**Warning**: the PyPI package named `agent-reach` is not this project. Only install from the GitHub link above.

## 3. Add a platform

GitHub and the web work right away. For the rest, simply ask:

```text
Add Reddit to Agent Reach.
```

## 4. The platforms that require a sign-in

For these platforms, Agent Reach uses its own browser. The first time, it picks up your Chrome session for that site only; your browser stays as it is and it does not read your passwords.

Use a secondary account. A platform may restrict an account used by an agent, and the terms of use of several of them forbid automated reading. It is up to you to check those of the platforms you enable.

## 5. Use it day to day

```text
Read the issue https://github.com/... in full and summarize the proposed solutions.
```

```text
Search Reddit for what developers think of Claude Code and summarize the ten most useful threads.
```

For maintenance, one sentence is enough: "Show the state of Agent Reach", "Update Agent Reach", "Remove Instagram from Agent Reach".

Source: [github.com/Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)
