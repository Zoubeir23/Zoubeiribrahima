## What it is for

`security-audit` is a skill published by Cloudflare (MIT license) that turns your agent into a security auditor. It does not just list suspicions: every flaw found is reviewed by a separate agent in charge of confirming or dismissing it.

## 1. Install the skill

For all your projects:

```bash
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit --global
```

## 2. Run a full audit

Open Claude Code at the root of the project to audit and ask:

```text
Run a complete security audit of this project.
```

The skill chains several phases:

- **Scouting**: it maps the application, its entry points and its sensitive areas.
- **Search**: separate agents examine each area (authentication, database, API, prompt injection...).
- **Validation**: every lead goes through an independent check.
- **Report**: a `REPORT.md` that separates confirmed flaws, those to verify and those dismissed.

Unless told otherwise, the reports are written in `~/security-audit-skill/<project-name>/`, outside your code.

## 3. Target part of the code

```text
Look for security flaws in ./src/api.
```

## Run it again

According to Cloudflare, in their tests a single pass found about half of the flaws discovered in total across several passes. Each new pass covers what the previous one left behind.

Without an isolated sandbox, the skill does not run your project's code: a flaw it cannot demonstrate stays in the "to verify" category.

Source: [github.com/cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)
