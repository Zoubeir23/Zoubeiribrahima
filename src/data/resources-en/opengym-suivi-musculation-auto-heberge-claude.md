## What it is for

Most workout apps keep your data on their servers, push a subscription or disappear with the company. openGym, created by Duarte Santos (AGPL-3.0 license), does the opposite: you host it yourself, your data stays in a folder you control, and there is no subscription, no advertising and no tracking.

What it does:

- Plan your sessions from a library of more than 5,600 exercises with animated demos, and track your progress (loads, records, estimated 1RM).
- See on a silhouette which muscles you worked and which you neglected.
- Import your history from Strong, Hevy or FitNotes.
- Run on iPhone and iPad (with an Apple Watch app), on Android (APK file) and in the browser, in 20 languages.

Why it has its place here: it offers an MCP server, which lets Claude answer questions about your training and log a session you describe to it. And its author says clearly that he develops it with Claude Code, with a `CLAUDE.md` file in the repository.

## 1. Try it without installing anything

A browser demo, with fake data, is available at opengym.ch/demo. It is the real application. You can also install the application on your phone: it works alone, with no server or account.

## 2. Host it at home

You need Docker with Compose. In your terminal:

```bash
git clone https://github.com/DuarteSantos8/openGym
cd openGym
cp .env.example .env
docker compose pull
docker compose up -d
```

Open `http://localhost:8080`, tap **Create profile**, and it is ready. The exercise animations are already in the image, nothing else to download.

To use it from your phone with passkeys (Face ID, fingerprint), you need HTTPS on a domain name. In the `.env` file, two variables need adapting: `RP_ID` (the domain name) and `ORIGIN` (the full address). The self-hosting guide of the repository explains Cloudflare Tunnel, Caddy, Traefik and nginx. Backing up the `./data` folder is enough to back up everything.

## 3. Connect Claude to your data

The MCP server runs locally, launched by your client (Claude Desktop, Cursor and others). It reads the `./data` folder of your server directly and adds no container. It sees neither your passkeys nor your session secrets.

Install it:

```bash
cd mcp
npm install
```

Then declare it in the Claude Desktop configuration file (on Mac: `~/Library/Application Support/Claude/claude_desktop_config.json`). Replace the paths with yours:

```json
{
  "mcpServers": {
    "opengym": {
      "command": "node",
      "args": ["/absolute/path/to/openGym/mcp/src/index.js"],
      "env": {
        "OPENGYM_DATA": "/absolute/path/to/openGym/data"
      }
    }
  }
}
```

If your server has several profiles, also add `OPENGYM_UID` with the profile identifier, which you find in `./data/db.json`. With a single profile, it is detected on its own. Restart the client: the openGym tools appear.

Ten tools read your data: routines, weekly plan, sessions, weight, estimated 1RM, muscle balance, programs. Then ask your questions normally:

```text
What is my estimated bench press 1RM, and how is it evolving?
```

```text
Which muscles did I neglect this month?
```

```text
What am I really going to do at my next Push session? Use
preview_session rather than only reading the routine.
```

The difference matters: the routine contains what is planned, `preview_session` shows what the application will really display after its progression rule and your history.

## 4. Dictate a session to it

An eleventh tool, `log_workout`, writes to your history. It is disabled until you have paired it with your server. In the application: **Settings, Account, Pair the mobile app** gives a single-use code valid for five minutes. Turn it into a token:

```bash
node mcp/scripts/pair.mjs https://gym.example.com ABCD-1234
```

Then add `OPENGYM_URL` and `OPENGYM_TOKEN` in the `env` block of the configuration above. You can then say:

```text
Log my session of the day: dumbbell curl 12 kg, three sets of 12 except the last
at 10, then plank 3 times 60 seconds.
```

The tool matches the exercise names to the library, shows you what it kept, and does not choose between two close exercises: it asks you the question.

Two precautions:

- The token is a complete connection to your profile, not a key reserved for sessions. It is written in plain text in the configuration file: treat it like a password. To revoke it, use "Sign out everywhere" in the settings.
- `OPENGYM_URL` must be `https://` (`http://` is only accepted toward `localhost`).

## 5. Draw inspiration for your own projects

The repository shows a way of working with Claude Code: a `CLAUDE.md` that gives the context, training logic written as pure functions with tests next to it, and tests run on each proposed change. You can ask Claude to summarize it for you:

```text
Read the CLAUDE.md and the test folder of the openGym repository. Summarize how the
project organizes the context given to Claude Code and how the tests protect the
logic. Tell me what I can take over for my own project.
```

## To know before using it

- **AGPL-3.0 license.** You can host it, use it, modify it and share it. If you run a modified version as a service accessible over the network, you must publish its code under the same license.
- **The exercise images are not under this license.** The photos and animations belong to Aliaksandr Makatserchyk (Gym visual) and are only authorized in openGym. A non-commercial fork can keep them unmodified and with the credit. For any other use, you need your own license from gymvisual.com.
- **The MCP server is optional and local.** It is not part of the Docker image.
- **The project moves fast.** A version is released about every one to two weeks: read the self-hosting guide of the repository before updating.

Source: [github.com/DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)
