## What it is for

Google Search Console knows everything about your site: the queries that bring you visitors, the indexed pages, those that are not and why. But its screens are slow to browse. With an MCP server, Claude Code reads this data directly and answers in plain language: "which pages are not indexed?", "which queries are losing clicks?".

The server used here is called `mcp-search-console`. It is published by Amin Foroutan under the MIT license and works with a Google key that you keep on your machine. This guide tells the installation as I did it for my own site, with the traps I met.

## What you need first

- A site already added in Google Search Console, which you own.
- Claude Code installed.
- A terminal. Python does not have to be installed by hand: `uv` takes care of it.

## 1. Install uv

`uv` provides the `uvx` command, which downloads and runs the server without configuring anything else. In your terminal:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

```bash
source $HOME/.local/bin/env
```

```bash
echo 'source $HOME/.local/bin/env' >> ~/.zshrc
```

Check that it answers:

```bash
uv --version
```

Also note the full path of `uvx`, it can be useful in case of an error below:

```bash
which uvx
```

## 2. Choose how to connect to Google

The server accepts two methods. Both go through a Google Cloud project.

**OAuth, with your own Google account.** This is the method the author recommends. On first use, a browser window opens so that you sign in, then the token is saved.

**Service account, for automation.** It is the one I use: no browser window, so nothing to redo when a session expires. The rest of the guide follows this path.

### Create the service account key

1. Open the [Google Cloud console](https://console.cloud.google.com/), create a project or choose one.
2. Enable the [Search Console API](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com).
3. In [Credentials](https://console.cloud.google.com/apis/credentials), click Create credentials, then Service account.
4. Open the account created, Keys tab, Add key, Create new key, JSON. A file is downloaded.

### Give access to your site

The service account has an address of the type `name@project.iam.gserviceaccount.com`. In Google Search Console, go to Settings, Users and permissions, Add user, paste this address. The server's README asks for **Full** access. My installation uses the Owner role and also works.

After adding, wait a few minutes: it is not taken into account immediately.

## 3. Put the key in the right place

This key gives access to your Search Console data. Keep it out of your projects, with restricted permissions:

```bash
mkdir -p ~/.claude/mcp-gsc
mv ~/Downloads/your-key-file.json ~/.claude/mcp-gsc/service_account.json
chmod 600 ~/.claude/mcp-gsc/service_account.json
```

If your `~/.claude` folder is a Git repository, check that the key is ignored before committing anything:

```bash
git -C ~/.claude check-ignore -q mcp-gsc/service_account.json && echo "ignored" || echo "WARNING: not ignored"
```

If you read "WARNING", add `mcp-gsc/` to `~/.claude/.gitignore` right away.

## 4. Connect the server in Claude Code

```bash
claude mcp add gsc -s user \
  -e GSC_CREDENTIALS_PATH="$HOME/.claude/mcp-gsc/service_account.json" \
  -e GSC_SKIP_OAUTH=true \
  -- uvx mcp-search-console
```

The `-s user` option is important: without it, the server only exists in the folder where you typed the command. For OAuth, replace the two variables with `GSC_OAUTH_CLIENT_SECRETS_FILE` followed by the path of your client secrets file.

Check the connection:

```bash
claude mcp list
```

The `gsc` line must appear as connected. Otherwise, restart Claude Code and try again.

## 5. Test

In Claude Code, ask:

```text
Use the gsc server to list my Search Console properties.
```

Your site must appear. If the list is empty, the service account address has not yet been added in Search Console, or the update is not finished.

## 6. What you can ask it

On my installation (version 0.4.2), the server exposes 21 tools. The most useful:

| Tool | What it does |
|---|---|
| `list_properties` | Lists your sites |
| `get_performance_overview` | Summary of clicks, impressions, CTR and position |
| `get_search_analytics` | Top queries and pages |
| `get_search_by_page_query` | Queries that bring traffic to a page |
| `compare_search_periods` | Compares two periods |
| `get_advanced_search_analytics` | Filters by country, device, query, page |
| `inspect_url_enhanced` | Detailed indexing state of a URL |
| `batch_url_inspection` | Inspects up to 10 URLs at once |
| `check_indexing_issues` | Looks for indexing problems on a list of URLs |
| `list_sitemaps_enhanced` | Sitemaps, errors and warnings |

Examples of requests:

```text
How many pages of my site are indexed, and how many are not? For each non-indexed page, give the reason and the fix.
```

```text
Compare my last 28 days to the previous 28 days. Which queries lost the most clicks?
```

```text
Find the queries in position 11 to 20 with many impressions and few clicks. These are my quick wins.
```

## 7. The limits I met

- **Inspections are limited to 10 URLs per batch.** For a site of 30 pages, Claude runs three batches.
- **The server cannot request the indexing of a page.** It reads the indexing state, but the "Request indexing" button stays in the Search Console interface.
- **Adding and deleting a site or a sitemap are blocked by default.** It is intentional. If you want to enable them, add `GSC_ALLOW_DESTRUCTIVE=true` to the server variables, knowing that Claude will then be able to delete a sitemap.
- **Recent data is provisional.** By default, the server returns the same figures as the dashboard. The `GSC_DATA_STATE` variable set to `final` keeps only confirmed data, with a delay of 2 to 3 days.

## 8. Troubleshooting

**`spawn uvx ENOENT` or `command not found: uvx`.** Claude Code does not find `uvx`. Replace `uvx` with its full path, the one `which uvx` gave you, in the `claude mcp add` command.

**`credentials file not found`.** The path of `GSC_CREDENTIALS_PATH` must be absolute and the file must exist. Test with `ls -l ~/.claude/mcp-gsc/service_account.json`.

**No property.** Check that the service account address is indeed in Search Console. To reread it without displaying the key:

```bash
jq -r .client_email ~/.claude/mcp-gsc/service_account.json
```

## 9. Security

The key is the equivalent of a password for your Search Console data. Never paste it in a conversation, never commit it. If it has leaked, delete it in the Google Cloud console (Keys tab of the service account) and create a new one.

## 10. Have Claude do it

I wrote a skill, `setup-seo-team`, that runs these steps for you: prerequisites, putting the key away, connecting the server and testing. It never reads the content of your key. It is in the public kit:

```bash
git clone https://github.com/Zoubeir23/claude-code-kit.git
mkdir -p ~/.claude/skills
cp -R claude-code-kit/seo/skills/setup-seo-team ~/.claude/skills/
```

Then, in Claude Code:

```text
Use the setup-seo-team skill to connect Google Search Console.
```

The same skill also installs the team of 32 SEO agents described in the next guide.

Server source: [github.com/AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc)
