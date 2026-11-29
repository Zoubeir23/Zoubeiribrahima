## What it is for

REA (Reverse Engineer Anything), published by morluto under the MIT license, is a reverse-engineering MCP server. You see a feature you like in an application: you ask your agent how it is built, and REA looks for the evidence in the application itself (binaries, JavaScript code, runtime behavior) so that you can write your own version.

## 1. Install REA

With Node.js and npm installed:

```bash
npx rea-agents setup
```

Choose Claude Code in the list, then restart Claude Code.

## 2. Analyze an application

Give your agent the application to study and the feature you are interested in:

```text
With REA, explain how this application builds its instant search
feature, with evidence, so that I can code my own version.
```

Static analysis of a JavaScript application needs no extra tool. Analysis of native binaries can rely on a tool you already have installed (Hopper, Ghidra, IDA).

## Within the rules

Study an application to understand and get inspired, then write your own code. The terms of use of some software forbid reverse engineering, and other people's code remains protected: check before analyzing a commercial product.

Source: [github.com/morluto/rea](https://github.com/morluto/rea)
