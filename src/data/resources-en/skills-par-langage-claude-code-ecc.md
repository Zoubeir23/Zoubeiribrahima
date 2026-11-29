## What it is for

An agent writes correct Python but not necessarily idiomatic Python, Go that compiles but ignores the habits of the community, Kotlin that forgets coroutine safety. For each language or framework, the ECC project provides a best-practices skill, a testing skill, and often a review command and an agent that fixes compilation errors.

This guide is the map: what to call depending on your language, with a ready-to-paste prompt. The 18 review agents in general are already described in the guide "The Claude Code foundation".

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

## 2. The map by language

| Language or framework | Skills | Commands | Agents |
| --- | --- | --- | --- |
| Python | `python-patterns`, `python-testing` | `/python-review` | `python-reviewer` |
| Go | `golang-patterns`, `golang-testing` | `/go-review`, `/go-test`, `/go-build` | `go-reviewer`, `go-build-resolver` |
| Rust | `rust-patterns`, `rust-testing` | `/rust-review`, `/rust-test`, `/rust-build` | `rust-reviewer`, `rust-build-resolver` |
| Kotlin and Android | `kotlin-patterns`, `kotlin-testing`, `kotlin-coroutines-flows`, `kotlin-exposed-patterns`, `kotlin-ktor-patterns`, `android-clean-architecture`, `compose-multiplatform-patterns` | `/kotlin-review`, `/kotlin-test`, `/kotlin-build`, `/gradle-build` | `kotlin-reviewer`, `kotlin-build-resolver` |
| Java and Spring Boot | `java-coding-standards`, `jpa-patterns`, `springboot-patterns`, `springboot-tdd`, `springboot-verification`, `springboot-security` | none dedicated | `java-reviewer`, `java-build-resolver` |
| C++ | `cpp-coding-standards`, `cpp-testing` | `/cpp-review`, `/cpp-test`, `/cpp-build` | `cpp-reviewer`, `cpp-build-resolver` |
| Flutter and Dart | `flutter-dart-code-review` | `/flutter-review`, `/flutter-test`, `/flutter-build` | `flutter-reviewer` |
| TypeScript and React | `coding-standards`, `frontend-patterns`, `bun-runtime` | `/react-review`, `/react-test`, `/react-build` | `typescript-reviewer`, `build-error-resolver` |
| Django | `django-patterns`, `django-tdd`, `django-verification`, `django-security` | none dedicated | none dedicated |
| Laravel | `laravel-patterns`, `laravel-tdd`, `laravel-verification`, `laravel-security`, `laravel-plugin-discovery` | none dedicated | none dedicated |
| Swift | `swift-actor-persistence`, `swift-protocol-di-testing` | none dedicated | none dedicated |
| Perl | `perl-patterns`, `perl-testing`, `perl-security` | none dedicated | none dedicated |
| PyTorch | `pytorch-patterns` | none dedicated | `pytorch-build-resolver` |

Other commands exist for other frameworks: `/vue-review` for Vue.js and `/fastapi-review` for FastAPI.

## 3. How to chain them

The scheme proposed by the repository is always the same, whatever the language:

1. the best-practices skill guides the writing;
2. the `-test` command imposes the test first;
3. the `-build` command fixes compilation through small corrections;
4. the `-review` command reviews at the end, calling the agent of the language.

The `*-build-resolver` agents aim for minimal fixes: they fix the error without redoing the architecture.

## 4. The prompt to paste

```text
My project is in [language / framework]. Review what I changed since main.

1. Apply the best practices specific to this language and flag what is not idiomatic.
2. Check error handling, concurrency and input safety.
3. Run the build and the tests; if something breaks, fix it with the smallest possible change.
4. Give a table: file, problem, severity, fix.

Do not change the structure of the project. Fix nothing before I approve the table.
```

## 5. Check before approving

Language skills are general recommendations: if your project already follows a different convention, consistency with your existing code comes before the skill. Tell Claude so in the prompt.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
