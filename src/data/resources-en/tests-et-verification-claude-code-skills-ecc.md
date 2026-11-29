## What it is for

An agent that writes code and then reviews its own code keeps the same blind spots in both steps. It writes a fix, reviews it, says "it's fine", and the bug is still there.

The ECC project puts the remedy in skills, commands and agents: write the tests before the code, run a verification loop before every pull request, measure the reliability of the agent instead of taking its word for it. This guide tells you what to install, what to ask, and gives a ready-to-paste prompt.

## Where each piece comes from

Everything comes from ECC, the project of Affaan Mustafa under the MIT license: [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC). Descriptions rephrased from the repository, reviewed on November 29, 2026. The names cited exist in the repository at that date.

## 1. Install ECC only once

You need Node.js 18 or later, Git and Claude Code 2.1 or later. The guided setup assistant of the README:

```bash
npx ecc-universal@2.2.3 setup
```

For personal use, choose "Global user" and the "Standard" hooks. Another path, without leaving Claude Code:

```text
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

Choose only one of the two paths: stacking them duplicates skills, commands and hooks. Then check that `ecc@ecc` is active:

```text
/plugin list
```

Installed as a plugin, ECC prefixes its items: the README cites for example `/ecc:configure-ecc`. If a command of this guide does not answer, try with the `ecc:` prefix.

## 2. The testing and verification skills

| Skill | What it does | When to call it |
| --- | --- | --- |
| `tdd-workflow` | Imposes writing the tests before the code, with 80% coverage minimum (unit, integration, E2E). | A new feature, a bug fix, a refactoring |
| `verification-loop` | Runs six checks in order: build, types, lint, tests, security scan, diff review. | After a big change, before a pull request |
| `e2e-testing` | Playwright testing patterns: Page Object Model, configuration, CI integration, keeping screenshots, flaky tests. | Testing a complete user journey |
| `ai-regression-testing` | Testing strategies for code written by an AI: APIs tested without a database, automatic check after a fixed bug. | When the agent modified routes or server logic |
| `eval-harness` | Evaluation framework for your sessions: success criteria defined before the work, reliability measured with pass@k metrics. | Measuring whether the agent really succeeds at a task |

The `ai-regression-testing` skill starts from a precise observation: when the same AI writes and reviews, it reproduces its assumptions. It therefore proposes tests that do not depend on its judgment.

## 3. The commands

| Command | What it does |
| --- | --- |
| `/test-coverage` | Detects your testing tool, reads the coverage report, spots the gaps and generates the missing tests to aim for 80%. |
| `/checkpoint` | Creates, verifies or lists checkpoints: `/checkpoint create name`, `/checkpoint verify name`, `/checkpoint list`. |
| `/quality-gate` | Runs the format check on a file. Set through environment variables: `ECC_QUALITY_GATE_FIX=true` applies the fixes, `ECC_QUALITY_GATE_STRICT=true` counts failures. |
| `/code-review` | Reviews your local changes, or a pull request if you give its number. |
| `/react-test`, `/go-test`, `/rust-test`, `/kotlin-test`, `/cpp-test`, `/flutter-test` | The test first, for the language or framework indicated. |

`/quality-gate` takes no path as an argument: it works on the file that the hook passes to it. Do not pass it a command-line option.

## 4. The agents

- **`tdd-guide`**: test-first specialist. Claude calls it on its own when you write a feature, fix a bug or refactor.
- **`e2e-runner`**: generates, maintains and runs the end-to-end tests, with screenshots, videos and traces included.
- **`code-reviewer`**: reviews the code right after it is written.

## 5. The prompt to paste

```text
Add the following feature: [describe it in one sentence].

Mandatory method:
1. First write the failing tests, without touching the production code.
2. Show me that they fail, then write the minimum code to make them pass.
3. Run the verification loop: build, types, lint, tests, security, diff review.
4. If a test passes without you having written code, say so and explain why.
5. Summarize what is covered and what is not.

Do not mark anything as finished until the six checks are green.
```

## 6. Check before trusting

Read the list of tests written before reading the code: if a test checks what the code does rather than what it should do, it protects nothing. Run the test suite yourself once, before merging.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
