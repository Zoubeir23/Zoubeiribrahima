## What it is for

An agent quickly generates an API, a migration or a Dockerfile. It just as quickly forgets pagination, the rollback of a migration, health checks or the deployment plan. These omissions are paid for in production.

The ECC project organizes this know-how as skills: API design, databases, containers, deployment, monitoring after going live. This guide sorts them and gives a ready-to-paste prompt.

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
| `api-design` | REST API design: resource names, status codes, pagination, filters, errors, versions, rate limiting. | You create or review an API |
| `backend-patterns` | Server architecture, database optimization, best practices for Node.js, Express and Next.js API routes. | You structure a server |
| `postgres-patterns` | PostgreSQL queries, schema, indexes and security, based on Supabase best practices. | You write SQL |
| `database-migrations` | Zero-downtime migrations with rollback, for PostgreSQL, MySQL and common ORMs. | You change a schema |
| `clickhouse-io` | Schemas, queries and data engineering for ClickHouse. | Analytics on large volumes |
| `docker-patterns` | Docker and Docker Compose: local development, container security, networking, volumes. | You containerize |
| `deployment-patterns` | CI/CD, containers, health checks, rollback, production readiness checklist. | Before going live |
| `canary-watch` | Watches a deployed address to detect regressions after a deployment or a merge. | Right after going live |
| `benchmark` | Performance baselines, regression detection before and after a pull request. | You suspect a slowdown |
| `mcp-server-patterns` | Building an MCP server with the Node and TypeScript SDK: tools, resources, Zod validation. | You create an MCP server |

## 3. The agents and commands

- **`database-reviewer`**: PostgreSQL specialist, called when writing SQL, migrations or schemas.
- **`performance-optimizer`**: spots bottlenecks, reduces bundle sizes, hunts memory leaks.
- **`doc-updater`** and the `/update-docs` and `/update-codemaps` commands: sync the documentation with scripts, schemas and routes, and generate a lightweight architecture map.
- **`refactor-cleaner`** and `/refactor-clean`: find and remove dead code, with test verification at each step.

## 4. The prompt to paste

```text
I am preparing to go live with [describe the change: API, migration, service].

Review, without changing anything:
1. The API: names, status codes, pagination, error format, rate limiting.
2. The migrations: are they reversible, without downtime, without data loss?
3. The container: non-root user, secrets outside the image, health check.
4. The deployment: steps, test after going live, rollback in under five minutes.

Give a table: point, risk, fix. End with a reasoned go or no-go.
```

## 5. Check before deploying

Run the migration on a copy of the database, never first on production. A rollback that has never been tested does not exist.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
