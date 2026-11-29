## What it is for

Academic Research Skills, created by Cheng-I Wu, is a set of skills for Claude Code that covers the whole chain of scientific work: research, writing, peer review, revision and finalization. Its principle is written in black and white: **the AI is your copilot, not the pilot.** It can write text, even a whole paper, but the decisions remain yours, and the process stops at each step so that you confirm. You remain the author, and you answer for every claim you submit.

The author also states what the tool is not: it is not meant to hide that an AI was used. It helps you write better, and it even contains a mode that generates the AI usage statement required by some journals.

## The five skills

| Skill | What it does |
|---|---|
| Deep Research | A team of 13 agents: complete research, literature review, PRISMA systematic review, fact checking, a Socratic questioning mode to clarify your research question |
| Academic Paper | 12 agents to write: outline, writing, abstract, revision, citation conversion, LaTeX, AI usage statement |
| Academic Paper Reviewer | 7 agents that simulate a peer review, with a "devil's advocate" |
| Academic Pipeline | A 10-step conductor with checkpoints and integrity checks |
| SR-Screener | Study screening for systematic reviews: two independent AI reviewers and a third that settles |

The citation formats handled: APA 7.0 (default), Chicago, MLA, IEEE and Vancouver. The paper structures: IMRaD, literature review, theoretical analysis, case study, policy brief and conference paper.

## 1. Install

You need a recent version of Claude Code and an Anthropic API key, exported in the `ANTHROPIC_API_KEY` variable or entered at the first launch of `claude`. Pandoc (for Word format) and tectonic (for APA 7.0 PDF) are optional: without them, Markdown output works. In Claude Code:

```text
/plugin marketplace add Imbad0202/academic-research-skills
/plugin install academic-research-skills
```

On claude.ai or Claude Desktop (paid plans), add the same repository in **Customize, Plugins, Add, Add marketplace, Add from a repository**, then install `academic-research-skills`. Warning: in a simple conversation of these applications, the plugin's hooks and agents do not run. The installation guide of the repository details the differences depending on the channel.

To check that everything works, run `/ars-plan` and describe a paper you are working on: the tool starts a Socratic dialogue to build the structure of the chapters. For a one-shot try, type `/ars-lit-review` followed by your topic in quotes.

## 2. Talk to it

You do not need command names: describe what you want.

```text
I want to write a research paper on the impact of AI on quality
assurance in higher education.
```

```text
Guide my research on AI in the assessment of learning. Ask me
questions before proposing anything.
```

```text
I have a draft and here are the reviewers' comments. Turn them into a
revision roadmap.
```

```text
Review this paper as a reading committee would and tell me where it is
weak.
```

The Socratic mode and the planning mode detect the intent of your request rather than precise words: they work in languages other than English. The general activation of the skills, however, relies on keywords in English and traditional Chinese. If a skill does not trigger well in your language, the author advises adding your keywords to the corresponding section of each `SKILL.md` file.

## 3. The integrity checks, and their limits

The pipeline imposes two integrity checks (before the review and before the finalization). They verify that the citations exist, that a claim matches its source, the announced methodology, the fidelity of figures and tables. An option checks, source by source, that the claim is really supported.

The author is frank about what these checks do not prove. They verify the text and the declared process. They do not establish that the procedures were really done, that the data are authentic, or that the results reproduce: a fabrication described consistently can pass. Some checks are sampled or entrusted to a model. In an example published by the repository (a run from March 2026 with an earlier version, so not the current performance), 21 of the 68 final references still had a problem after three rounds of verification.

Practical conclusion: **check every reference and every figure yourself before submitting.** Models invent citations, and a tool that checks them does not replace your review.

## 4. Cost and privacy

- **Cost.** The repository estimates a complete pipeline for a 15,000-word paper at about 3 to 7 US dollars, at September 2026 prices, before cache discounts. Each mode has its own token budget.
- **What leaves your computer.** The repository has a page dedicated to data flows: bibliographic resolvers (to verify references), calls to a second model if you enable it and accept it, a plugin update check. Read it before using it with an unpublished or sensitive text.

## License: non-commercial use

The project is under the CC BY-NC 4.0 license: you can copy it and adapt it, with attribution, but **not for commercial use**. If you want to use it as part of a paid service, a billed engagement or a product, this license does not allow it: contact the author. When you reuse it, the requested attribution is:

```text
Based on Academic Research Skills by Cheng-I Wu
https://github.com/Imbad0202/academic-research-skills
```

## Before using it

- **Respect the rules of your journal or your university** on the use of AI, and declare it as they ask.
- **The simulated reviews are not calibrated.** The live reviews carry the `NOT_CALIBRATED` status in the documentation: they give an opinion, not a reliable measure.
- **The project moves very fast.** Version 3.24.3 dates from November 14, 2026. Read the installation page before updating.

Source: [github.com/Imbad0202/academic-research-skills](https://github.com/Imbad0202/academic-research-skills)
