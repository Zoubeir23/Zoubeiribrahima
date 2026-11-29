## What it is for

PentAGI, published by VXControl (MIT license), is a free platform, to host at home, to run penetration tests with AI agents. You describe a target and a goal in plain language. A team of specialized agents plans the work, runs more than 20 professional tools (nmap, Metasploit, sqlmap and others) in an isolated Docker sandbox, keeps in memory what it has learned, and hands you a report.

What sets it apart: you choose the AI model. It works with more than ten providers (OpenAI, Anthropic, Gemini, AWS Bedrock, DeepSeek, Mistral, xAI and others), with any OpenAI-compatible gateway, or with local models (Ollama, vLLM). The commands and results are kept in a PostgreSQL database, and REST and GraphQL APIs exist to automate it.

## The rule first: only what belongs to you

PentAGI is made for **authorized** security tests. Test only systems that belong to you, or for which you have explicit authorization, preferably written, with a precise scope. The project repeats this in its terms of use. A scan or an attack on a system that is not yours is illegal almost everywhere, even "just to see".

For a freelancer, the right use cases are for example: testing the application you just developed, on a test environment, before going to production, or auditing a client's site that authorizes you in writing.

## What you need

- Docker and Docker Compose (Podman also works).
- At minimum 2 vCPUs, 4 GB of memory and 20 GB of disk space.
- A key from at least one model provider (OpenAI, Anthropic, Gemini, AWS Bedrock), or Ollama for a local model with no call cost.
- Search engine keys (Tavily, Perplexity, DuckDuckGo, SearXNG and others) are optional but recommended for better results.

## 1. Install

The recommended path is the interactive installer, available for Linux, macOS and Windows. It checks the system, creates the `.env` file, configures the providers and generates secure credentials. Example on 64-bit Linux:

```bash
mkdir -p pentagi && cd pentagi
wget -O installer.zip https://pentagi.com/downloads/linux/amd64/installer-latest.zip
unzip installer.zip
sudo ./installer
```

Download the installer only from the official links of the repository, and choose the archive that matches your processor. On Mac, the system may flag the file: the project explains to continue only after checking the source. Running a downloaded program with `sudo` is an act of trust: read the repository documentation first.

The installer needs access to the Docker API. The project recommends running it as root for production. Adding your user to the `docker` group amounts to giving it rights equivalent to root: to be reserved for controlled development environments.

**Manual installation.** Get the example configuration file and the Compose file:

```bash
curl -o .env https://raw.githubusercontent.com/vxcontrol/pentagi/master/.env.example
curl -O https://raw.githubusercontent.com/vxcontrol/pentagi/master/docker-compose.yml
```

Then put at least one model provider key in `.env`. **This is not enough alone.** PentAGI also uses *embeddings* (numerical representations of text) for its memory and its search, and they are set separately. The default provider is OpenAI: if you do not use OpenAI, also add `EMBEDDING_PROVIDER` (your choice of: `openai`, `ollama`, `mistral`, `jina`, `huggingface`, `googleai` or `voyageai`), `EMBEDDING_MODEL`, and if needed `EMBEDDING_URL` and `EMBEDDING_KEY`. Then launch the stack:

```bash
docker compose up -d
```

The repository documentation details other files to prepare before this launch: follow its installation guide for a complete setup.

## 2. First start: change the password

The interface is at `https://localhost:8443`. A fresh installation creates a default administrator account: `admin@pentagi.com` with the password `admin`. **Change this password at the first sign-in**, and never expose the application to the Internet before. Also replace `COOKIE_SIGNING_SALT` with a random value, and set `PUBLIC_URL` if you reach it through a public address.

## 3. Run a first test

1. Open **Flows**, then **New Flow**.
2. Choose the mode: **Automation** (the agent runs the test end to end) or **Assistant** (you guide step by step).
3. Choose the model provider.
4. Describe the target and the goal.

A good first prompt gives the target, the type of assessment, the scope not to exceed and the expected result:

```text
Assess https://staging.example.com, my test environment, for common web
vulnerabilities. Focus on authentication, file handling
and injections. Stay strictly on this target and summarize
only the confirmed flaws, with the steps to reproduce them.
```

During execution, you follow the messages, the tasks and the terminal output. The **Report** menu lets you open the report in the interface, copy it, or download it as Markdown or PDF. The **Assistant** view is used to redirect a running test: check the state, stop the task, add an instruction.

## 4. Secure the installation

- **Isolate the executions.** For production, the project recommends a two-machine architecture: the work containers run on a separate server, so that untrusted code does not run on your main machine.
- **Do not give the agent your machine's Docker socket.** The project advises against it: the agent could launch a privileged container, mount the machine's disk and compromise it, PentAGI included. It proposes instead a hardened Docker daemon, reached over TLS.
- **Protect the API tokens.** Never put them in the code repository, renew them and revoke those you no longer use.

## Limits and precautions

- **An autonomous agent makes mistakes.** It can miss a flaw, report one that does not exist, or chain useless actions. Check each flaw by hand before writing it in a report.
- **Do not run it on production without warning.** Scans and exploitation attempts can slow down or break a service. Prefer a test environment identical to production.
- **Your data can leave your machine.** With an online model, what the agent reads and produces is processed by the provider. Choosing a local model (Ollama, vLLM) for the conversation is not enough to keep everything at home: the embeddings use OpenAI by default, and the search engines you enable receive queries from the Internet. For a sensitive target, also configure local embeddings (for example with Ollama), enable only the search engines you need, and restrict the network egress of the containers, as the project recommends.
- **It is not a scripted attack simulator.** The project itself states that PentAGI is not an adversary simulation platform with predefined campaigns.
- **A paid offer exists.** PentAGI Enterprise adds agent profiles, plugins, reports for clients and an attack chain view. The free version described here remains free.

Source: [github.com/vxcontrol/pentagi](https://github.com/vxcontrol/pentagi)
