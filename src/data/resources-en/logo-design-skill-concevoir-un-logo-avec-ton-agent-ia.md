## What it is for

Asking an AI "make me a logo" often gives a generic result. Logo Design Skill (published by kaankiziltug, MIT license) teaches it to work like an identity designer: it asks the right questions, looks up the conventions of the sector, proposes several directions, tests each one, then delivers ready-to-use files. It works with Claude, and also with Gemini CLI, Codex CLI, Cursor, GitHub Copilot and the other agents that accept skills.

It contains three sets:

- **Principles and a process**: brief, choice of brand type, geometric construction, optical corrections, color, typography, tests, presentation and delivery.
- **A library of about 1,400 real logos in SVG format**, sorted by type, technique, sector and style. It is used to study how logos are built and to avoid resemblances, never to copy.
- **Python tools with no dependency**: an SVG file audit, concept and test boards, presentations with mockups, export of PNGs, favicon and app icons.

## The flow

1. **The brief.** The skill asks you questions, or states its assumptions if you prefer to go fast.
2. **The research.** It looks at the conventions of your sector in the library.
3. **The concepts.** It writes 8 to 12 one-line ideas, then builds 3 of them in SVG.
4. **Tests and touch-ups.** File audit, test at 16 pixels, one-color version, inverted version, squint test, mirror effect, in-context mockup, comparison with competitors' logos.
5. **The stopping point.** The skill stops. It shows you the concepts on a single image with a recommendation, and proposes the complete kit. Nothing else is produced until you have chosen a direction.
6. **The kit.** On your request: colors, variants, presentation, icons, brand guide.

This stopping point is deliberate: the kit represents most of the work and only makes sense for an idea you have approved.

## 1. Install

**Claude Code, with the plugin (recommended):**

```text
/plugin marketplace add kaankiziltug/logo-design-skill
/plugin install logo-design@logo-design-skill
```

**Claude Code, by hand**, for all your projects:

```bash
git clone https://github.com/kaankiziltug/logo-design-skill.git
mkdir -p ~/.claude/skills
cp -r logo-design-skill/skills/logo-design ~/.claude/skills/logo-design
```

For a single project, copy the same folder into `.claude/skills/logo-design` at the root of the project.

**Claude.ai and Claude Desktop:** download `logo-design.zip` from the Releases page of the repository, then add it in **Settings, Capabilities, Skills**. If your upload has a size limit, use `logo-design-lite.zip`, which contains everything except the SVG files of the library.

**Gemini CLI, Codex CLI and others:** the skill is a simple folder with a `SKILL.md` file. Copy it into your agent's skills folder, for example `~/.gemini/skills/logo-design` or `~/.codex/skills/logo-design`.

One detail: the skill works better with a model that can look at images, because it generates its drafts as PNGs and checks them before showing them to you.

## 2. Ask for a logo

It triggers on its own when you talk about a logo, a wordmark, a monogram, an app icon, a favicon or a redesign. A few typical requests:

```text
Design a logo for Harbor, a savings app for people who are saving
for the first time. It should inspire calm and security.
```

```text
Here is our current logo (logo.svg). Critique it and propose a refreshed
version.
```

```text
Give me three wordmark directions for a coffee roaster called Kiln.
```

```text
Turn this symbol into a favicon, an app icon and one-color versions,
with a one-page usage guide.
```

## 3. Use the tools directly

The scripts are run by hand from the skill's folder. You need Python 3.8 or later (standard library only):

```bash
cd skills/logo-design
python3 scripts/svg_audit.py my-logo.svg
python3 scripts/render_png.py my-logo.svg --size 512 -o my-logo.png
python3 scripts/export_variants.py my-logo.svg --mono "#0F7C80" --icon-bg "#0F7C80" --web-icons
```

- `svg_audit.py` checks the file (number of points, colors, almost-right angles, details that are too small, centering) and gives a score from 0 to 100.
- `render_png.py` exports SVG to transparent PNG, at the exact size wanted.
- `export_variants.py` produces the black, white, one-color and square versions, as well as the favicon, the app icon and the set of web icons.

PNG export uses the rendering engine available on your machine: `cairosvg`, `rsvg-convert`, Inkscape, a Chromium-based browser (Chrome, Edge, Brave) or, on Mac, Quick Look.

## What it does not do, and my advice

- **It does not guarantee originality.** The skill compares with its library and tries to avoid resemblances, but this library does not contain every brand in the world. Before adopting a logo for a company, check that it is not already protected in the trademark registers of your country and your markets. That is my advice, not a promise of the repository.
- **The logos in the library do not belong to you.** They are the trademarks of their owners, included for reference and study only, and are not covered by the MIT license. The text, scripts, templates and classification data are.
- **The 28 examples are fictional.** They are invented brands to show the skill.
- **Have the result reviewed.** A logo is judged in context: on your site, your business card, a small icon. Test it at these sizes before committing.

Source: [github.com/kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill)
