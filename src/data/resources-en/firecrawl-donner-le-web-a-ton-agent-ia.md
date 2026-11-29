## What it is for

An AI agent that has to look up information online quickly hits walls: JavaScript pages, ads, protections, results that are too long. Firecrawl presents itself as "the context API for AI agents": it searches the web, turns a page into clean text (Markdown, structured JSON, screenshots) and can even interact with a page. The project is free software (AGPL-3.0 license) and also exists as a hosted service at firecrawl.dev.

The three basic functions:

| Function | What it does |
|---|---|
| **Search** | Searches the web and returns the full content of the results |
| **Scrape** | Converts an address into Markdown, HTML, screenshot or structured JSON |
| **Interact** | Reads a page, then acts on it with an instruction in plain language or code |

And others, to go further:

| Function | What it does |
|---|---|
| **Crawl** | Reads all the pages of a site in a single request |
| **Map** | Instantly lists all the addresses of a site |
| **Batch Scrape** | Reads thousands of addresses asynchronously |
| **Parse** | Turns PDFs, Word files and other documents into Markdown or JSON |
| **Agent** | You describe what you are looking for, the agent finds the pages and retrieves the data, without you giving addresses |
| **Monitor** | Tells you when the content of a site changes |

The project boasts 96% coverage of the web and a delay of 3.4 seconds for 95% of pages: these are its own figures, to be taken as such.

## 1. Get a key

Create an account on firecrawl.dev to get an API key (it starts with `fc-`). An online playground lets you test without writing code. Keep your key in an environment variable and never paste it in a file of the code repository.

## 2. First tries

**With curl**, read a page:

```bash
curl -X POST 'https://api.firecrawl.dev/v2/scrape' \
  -H "Authorization: Bearer $FIRECRAWL_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url": "firecrawl.dev"}'
```

**With Python.** Install the SDK, then read a page, search, or crawl a site while limiting the number of pages:

```bash
pip install firecrawl
```

```python
from firecrawl import Firecrawl

app = Firecrawl(api_key="fc-YOUR_KEY")

doc = app.scrape("https://firecrawl.dev", formats=["markdown"])
print(doc.markdown)

results = app.search("data tools for AI", limit=10)

docs = app.crawl("https://docs.firecrawl.dev", limit=50)
```

The Node.js SDK is installed with `npm install firecrawl`, and the project also provides SDKs for Go, Java, Elixir, Rust, Ruby, .NET and PHP. The SDKs themselves wait for long operations to finish.

**On the command line:**

```bash
firecrawl scrape https://firecrawl.dev
firecrawl search "firecrawl" --limit 5
```

To know the pages of a site before reading them, the Map function returns the list of addresses, and it can sort them by relevance with a keyword (for example `pricing`).

## 3. Connect Firecrawl to your agent

**With the skill.** One command installs the command line and the skill for your agent. Then restart the agent. This works with Claude Code, Antigravity, OpenCode and others:

```bash
npx -y firecrawl-cli@latest init --all --browser
```

This command downloads and runs a program on your machine: it installs what is requested by the `--all` option. Read the documentation of the command line before running it, as for any tool that modifies your configuration.

**With MCP.** For an MCP-compatible client, add this block to its configuration, with your key:

```json
{
  "mcpServers": {
    "firecrawl-mcp": {
      "command": "npx",
      "args": ["-y", "firecrawl-mcp"],
      "env": {
        "FIRECRAWL_API_KEY": "fc-YOUR_KEY"
      }
    }
  }
}
```

The repository also keeps a skills catalog, installed with `npx skills add firecrawl/skills`. Once connected, talk to your agent normally:

```text
Search the web for the three most recent articles on topic X, read them
in full with Firecrawl and give me a summary with the links of the sources.
```

```text
List the pages of the site example.com with Firecrawl, keep those that talk
about pricing and compare their offers in a table.
```

## 4. Host it at home

You can run Firecrawl yourself with Docker Compose. Get the code:

```bash
git clone https://github.com/firecrawl/firecrawl.git
```

Then follow the official self-hosting guide, which goes up to the first successful test. A few points to know before starting:

- **Take a precise version**, not the main branch: the images can change independently. Reread the Compose file of the chosen version.
- **The API has no authentication by default.** Do not open it to the Internet without setting up complete authentication, TLS and network rules.
- **Nothing is kept by default.** The Compose file defines no persistent volumes for the job queues: plan for backup and recovery if you want to keep the data.
- **The functions that use AI require a model provider**: OpenAI, an OpenAI-compatible API, or Ollama.
- **Alexandria is not included.** This service of more than 400 data sources works with the hosted version.
- **You carry the responsibility** for security, availability, updates and data retention.

## Precautions

- **Respect the sites you read.** The project writes it clearly: it is the sole responsibility of users to respect the policies of sites. By default, Firecrawl respects the robots.txt file. Read the terms of use, and do not extract personal data without a legal basis.
- **Always set a limit** (`limit`) when you crawl a site: each page read consumes credits on the hosted service, and an unlimited crawl can cost a lot and overload the targeted site.
- **Interact and Agent act in your place.** On a merchant site or a signed-in account, do not let the agent confirm a purchase or send a message without your confirmation. That is my advice, not the repository's.
- **Prices change.** Check the pricing page on firecrawl.dev before committing.
- **License.** Most of the project is under AGPL-3.0: you can host and modify it, but if you offer a modified version as an online service, you must publish its code. The SDKs and some interface elements are under the MIT license.

Source: [github.com/firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)
