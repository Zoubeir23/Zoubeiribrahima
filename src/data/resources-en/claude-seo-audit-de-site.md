## What it is for

Claude SEO turns Claude Code into an SEO auditor. You give it the address of your site, it reviews the technical side, the content, the sitemap, the visibility in AI search engines, and hands you a list of actions sorted by priority.

It is a free plugin (MIT license) created by Agrici Daniel, published on GitHub as `AgriciDaniel/claude-seo`. It costs nothing: you only need Claude Code.

## 1. Install the plugin

Open Claude Code, then add the plugin's marketplace and install it:

```text
/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@agricidaniel-claude-seo
```

Then prepare its working environment:

```text
/seo setup
```

## 2. Run a first audit

Replace the address with the one of your site:

```text
/seo audit https://your-site.com
```

The audit takes several minutes. The result is a ranked list of actions: handle the ones at the top first, they are the most profitable.

## 3. The commands to know

Once you have read the audit, zoom in on a precise topic:

```text
/seo technical https://your-site.com
/seo content https://your-site.com
/seo sitemap generate
/seo local https://your-site.com
/seo backlinks https://your-site.com
/seo geo https://your-site.com
/seo content-brief "your article topic"
/seo competitor-pages https://your-site.com
```

- `technical`: crawling, indexing, speed.
- `content`: quality and depth of the texts.
- `sitemap generate`: produces a clean sitemap.
- `local`: local SEO (business listing, consistency of contact details).
- `backlinks`: the links pointing to your site.
- `geo`: your presence in the answers of AI engines.
- `content-brief`: an article outline with its keywords.
- `competitor-pages`: comparison pages against your competitors.

## Good to know

Some extensions that read live data (keyword tools, Search Console) require their own access keys. The basic audit works without them.

Source: [github.com/AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)
