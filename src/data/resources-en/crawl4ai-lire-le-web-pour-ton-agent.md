## What it is for

When you ask an AI to read a web page, it often receives a pile of HTML, menus and ads. Crawl4AI, published by UncleCode (Apache-2.0 license), opens the page in a real browser, removes what is useless and gives you a clean Markdown text, ready to send to Claude. It can also extract structured data (a list of prices, titles, articles) as JSON.

What you can do with it:

- Read sites that render in JavaScript, which simple tools do not see.
- Crawl a whole site by following its links, with a number of pages that you limit.
- Analyze competitors' pages (titles, structure, keywords) before writing yours.
- Build a document base from official documentation.

## Choose how to use it

| | Cloud | Library | Your own server |
|---|---|---|---|
| Who runs the browser | Crawl4AI | Your computer, in Python | You, in Docker |
| Price | 1,000 free credits per month, no card, then paid | Free | Free, but you pay for hosting |
| Pages protected against robots | Handled for you | Up to you to configure | Up to you to configure |

The simplest way to start: the library, on your computer.

## 1. Install the library

You need Python. In your terminal:

```bash
pip install -U crawl4ai
crawl4ai-setup
crawl4ai-doctor
```

`crawl4ai-setup` installs the browser, only once. `crawl4ai-doctor` checks that everything works. If the browser installation fails, run it by hand:

```bash
python -m playwright install --with-deps chromium
```

## 2. Read your first page

On the command line, a page as Markdown:

```bash
crwl https://news.ycombinator.com -o markdown
```

Or in a Python script:

```python
import asyncio
from crawl4ai import AsyncWebCrawler

async def main():
    async with AsyncWebCrawler() as crawler:
        result = await crawler.arun(url="https://news.ycombinator.com")
        print(result.markdown)

asyncio.run(main())
```

## 3. Crawl a site, with a limit

This command follows links breadth-first and aims for 10 pages. The counter only goes up for pages read successfully: if a page fails, Crawl4AI may request others, so 10 is a target, not a strict ceiling:

```bash
crwl https://docs.crawl4ai.com --deep-crawl bfs --max-pages 10
```

Always set a maximum. Without a limit, you can download thousands of pages and overload the targeted site.

## 4. Connect Crawl4AI to Claude Code

With the cloud MCP server, Claude Code reads the web itself, without you launching anything. Create a free key on the Crawl4AI site, keep it in the `CRAWL4AI_KEY` environment variable, then run the command below. The `--scope user` option makes the server available in all your projects: without it, it would only be in the folder where you run it.

```bash
claude mcp add --scope user --transport http crawl4ai https://api.crawl4ai.com/mcp \
  --header "Authorization: Bearer $CRAWL4AI_KEY"
```

Then talk to Claude normally:

```text
Read the page https://example.com/blog with Crawl4AI and summarize its main ideas.
```

```text
Read the three pages of my competitors below with Crawl4AI. Compare their
H1 and H2 titles and tell me which topics I do not cover yet.
```

## 5. Run your own server (optional)

If you want to keep the data at home, run the Docker server. It requires a token: without it, it only answers from inside its container. The `127.0.0.1:` prefix in front of the port keeps the server reachable from your machine only, not from the rest of your network.

```bash
export CRAWL4AI_API_TOKEN="$(openssl rand -hex 32)"
docker run -d -p 127.0.0.1:11235:11235 --name crawl4ai --shm-size=1g \
  -e CRAWL4AI_API_TOKEN="$CRAWL4AI_API_TOKEN" \
  unclecode/crawl4ai:latest
```

Allow about 10 seconds to start, then test:

```bash
curl -s http://localhost:11235/md \
  -H "Authorization: Bearer $CRAWL4AI_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://news.ycombinator.com"}' | jq -r .markdown
```

## The limits to know

- **Respect the rules of sites.** Read their robots.txt file and their terms of use. Many platforms, LinkedIn first among them, forbid automated extraction. Use Crawl4AI on public content and without abusing the pace.
- **Protected pages need tuning.** Crawl4AI offers a stealth mode and proxies, but no tool gets through everywhere.
- **LLM extraction costs money.** CSS or XPath selectors are free and fast. Keep model-based extraction for pages whose structure changes all the time.
- **A Python library.** In a Next.js project, call it through the cloud API or your Docker server rather than building it into the site.

Source: [github.com/unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)
