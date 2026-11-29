## What it is for

This Next.js template, published by JCodesMore under the MIT license, adds to your agent a command that rebuilds an existing site as editable components. Useful to migrate your own site (WordPress, Webflow, Squarespace) to code you own, to recover a site whose sources you lost, or to understand how a page is put together.

## 1. Prepare the project

Paste this prompt in Claude Code. The agent takes care of the installation:

```text
Install https://github.com/JCodesMore/ai-website-cloner-template as a standalone
project, in a new folder. Ask me first where to put it.
Clone the repository, remove the origin remote, install the dependencies,
then run npm run check. Leave the project ready to clone a site.
```

## 2. Rebuild a site

Open Claude Code in this new folder, with browser access enabled, then:

```text
/clone-website https://example.com
```

The agent finds the pages of the site, observes it on desktop and mobile, rebuilds each section as components, then compares its version with the original and fixes the differences.

## 3. Adapt it to your brand

Once the rebuild is finished, ask for the customization:

```text
Adapt the whole site to my brand: my colors, my logo and the texts of my
product. Here is my information: ...
```

## The rule to follow

Rebuild your own site or study a layout, nothing more. The texts, images, logo and brand of a site belong to its owner: reusing them to pass yourself off as them, or publishing a copy, exposes you to legal action.

Source: [github.com/JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)
