## What it is for

Two distinct risks when coding with an agent. The first: the code it writes can contain flaws (plaintext secrets, injections, unchecked inputs). The second: its own configuration can be an open door (permissions that are too broad, a dubious MCP server, a hook that runs anything).

The ECC project covers both with skills, a reviewer agent and a configuration scanner, AgentShield. This guide says what each piece does, and above all what it does not do.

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
| `security-review` | Checklist and safe code patterns: secrets, authentication, user input, APIs, payment. | You add a login, an endpoint, a payment |
| `security-scan` | Audits your `.claude/` folder with AgentShield: `CLAUDE.md`, `settings.json`, MCP servers, hooks, agents. | A new project, or after a configuration change |
| `safety-guard` | Three modes: careful (confirmation before `rm -rf`, `git push --force`, `DROP TABLE`...), write freeze on a folder, or both. | Production, migration, agent in autonomous mode |
| `django-security`, `laravel-security`, `springboot-security`, `perl-security` | Security best practices specific to each framework. | You review code of that framework |

A limit to know: `safety-guard` is advisory. The repository states that there is neither a command nor a hook to enforce it, so nothing blocks a tool call that breaks the rule. It is an instruction the agent follows, not a lock. For real blocking, use Claude Code permissions.

## 3. The configuration scanner

AgentShield runs with npx, with no installation:

```bash
npx ecc-agentshield scan
```

To target a precise folder, or keep only the medium and more severe alerts:

```bash
npx ecc-agentshield scan --path /path/to/.claude
npx ecc-agentshield scan --min-severity medium
```

It looks at five places: `CLAUDE.md` (secrets, automatic execution instructions, injections), `settings.json` (permissions that are too broad), the MCP configuration, the hooks and the agent files. The `/security-scan` command runs the same audit from Claude Code.

## 4. The agent

**`security-reviewer`**: detects and fixes vulnerabilities after writing code that touches user input, authentication, APIs or sensitive data. It flags secrets, SSRF, injections, weak cryptography and the flaws of the OWASP top 10.

## 5. The prompt to paste

```text
Run a two-step security audit, without changing anything.

1. Configuration: run an AgentShield scan on .claude/ and summarize the alerts
   by severity, with the file concerned.
2. Code: review the files I changed since the main branch.
   Look for plaintext secrets, injections, unvalidated inputs, routes without
   access control, error messages that say too much.

For each problem: file and line, concrete risk in one sentence, proposed fix.
Rank everything as critical, important or minor. Wait for my approval before fixing.
```

## 6. Check before fixing

A scanner is wrong in both directions. Review each critical alert before applying a fix, and do not treat an empty report as proof of security: it is a filter, not a complete audit.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
