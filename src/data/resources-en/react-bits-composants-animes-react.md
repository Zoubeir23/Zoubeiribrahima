## What it is for

A good site is often recognized by small animated details: a title that appears letter by letter, a background that moves gently, a card that reacts on hover. React Bits, created by David Haz, gathers more than 215 free components of this kind for React. Each one has a live demo with settings, and you copy the code into your project: it belongs to you, you modify it as you like.

| Category | Count | What you find there |
|---|---:|---|
| Text Animations | 33 | Split text, typewriter, rotating words, scroll reveals |
| Animations | 38 | Cursor effects, hovers, borders, image effects |
| Components | 48 | Cards, navigation, carousels, galleries |
| Micro | 34 | Buttons, switches, indicators |
| Backgrounds | 63 | Gradients, particles, grids and shader effects for whole sections |

Each component exists in four versions: JavaScript or TypeScript, with CSS or Tailwind.

## 1. Install a component

A component name ends with the version you want: `JS` or `TS`, then `CSS` or `TW` (Tailwind). With the shadcn command, for example the SplitText component in TypeScript and Tailwind:

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

Or with jsrepo:

```bash
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW
```

You can also copy everything by hand: open the Code tab of a component on reactbits.dev, choose your version and paste the files into your project.

## 2. Let Claude Code install it

React Bits works with the shadcn MCP server. Claude Code can then search and add components for you. First declare the React Bits registry in the `components.json` file of your project:

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Then connect Claude Code:

```bash
npx shadcn@latest mcp init --client claude
```

Then describe your need normally:

```text
Add the React Bits SplitText component (TypeScript and Tailwind version) to the
main title of my home page. Show me the files created before
modifying the page.
```

```text
Suggest three animated React Bits backgrounds for the hero section of my
site, subtle and on a dark background. Do not install them before I choose.
```

## 3. Choose few effects

Each animation costs speed and can hinder reading. A few reflexes:

- Keep a single strong effect per screen. An animated background plus an animated title plus a custom cursor give a busy page, and a slow one on a phone.
- Check the speed of your page after each addition.
- Think of the people who ask for less motion in their system: the animation must be able to be turned off.

You can ask Claude to check all that:

```text
Read the React Bits component I just added. Tell me whether it runs
continuously even off screen, whether it respects the system "reduce motion"
setting, and what it adds to the weight of the page. Suggest fixes without
applying them before my approval.
```

## 4. The free creative tools

React Bits also offers five tools in the browser: Background Studio (tune an animated background and export it as code, image or video), Center Stage (turn a screenshot into a product visual on a phone or a computer), Shape Magic (create a 3D logo), Texture Lab (apply effects to photos and videos) and Sound Lab (choose interface sounds). They are at reactbits.dev/tools.

## About the license

The license is MIT with an additional clause, the Commons Clause. You can use the components in a site, an application or a product, including a paid one. You cannot resell or redistribute the components themselves, alone, as a pack or ported to another technology. The same goes for the images, videos and sounds exported from the tools: they are yours in your project, but you cannot sell them as a pack.

There is also a paid offer, React Bits Pro, with complete pages, templates and interface blocks. The 215 components this guide talks about remain free.

Source: [github.com/DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)
