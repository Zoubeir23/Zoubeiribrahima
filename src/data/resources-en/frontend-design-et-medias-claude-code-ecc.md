## What it is for

On the front end, an agent quickly produces components, but it often delivers slow pages, generic layouts, and it never looks at the render. It can also help you with presentations, images and videos if you give it the right method.

The ECC project organizes these methods as skills: React and Next.js patterns, design system, visual testing in a browser, HTML presentations, media generation, video editing. This guide sorts them.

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
| `frontend-patterns` | Patterns for React and Next.js: state, performance, interface best practices. | You build or review a front end |
| `nextjs-turbopack` | Next.js 16 and later with Turbopack: incremental build, cache, development speed, when to prefer webpack. | The development server is slow |
| `nuxt4-patterns` | Nuxt 4: hydration without errors, performance, route rules, lazy loading, `useFetch` and `useAsyncData`. | A Nuxt project |
| `design-system` | Generates or audits a design system, checks visual consistency, reviews pull requests that touch styling. | An inconsistent interface |
| `browser-qa` | Automates visual testing and interaction in a browser after a deployment. | Checking the real render |
| `frontend-slides` | Creates animated HTML presentations, or converts a PowerPoint. | A presentation without PowerPoint |
| `fal-ai-media` | Generates image, video and audio through the fal.ai MCP server. | Generated visuals and sounds |
| `videodb` | Ingests videos and audio (files, addresses, streams) to analyze them and draw context from them. | Making use of an existing video |
| `video-editing` | Assisted editing workflow: cutting, structuring and enriching real footage. | Editing a video |

## 3. The prompt to paste

```text
Here is the page to improve: [address or file path].

1. Open it in a browser at three widths: 375, 768 and 1280 pixels.
   Describe what overflows, what overlaps, what is unreadable.
2. Compare the colors, spacing and text sizes with the rest of the site:
   list the consistency gaps.
3. Measure what slows down loading: images, scripts, fonts.
4. Propose the fixes in order of effect on the user.

Apply nothing before my approval, and do not change the visual direction.
```

## 4. Check before publishing

Look at the render yourself on a real phone: an automatic screenshot does not replace your eye. For generated media, check the usage rights of each service before publishing.

Source: [ECC on GitHub](https://github.com/affaan-m/ECC), MIT license.
