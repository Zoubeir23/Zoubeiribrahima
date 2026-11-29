// English version of the catalog texts of the resource library: the title, the summary and, when it contains
// French words, the tool author. The slug, category, license, source and brands stay those of resourceGuides.ts.
// The guide text itself lives in src/data/resources-en/<slug>.md.

export interface ResourceGuideEnglishText {
  title: string;
  summary: string;
  toolAuthor?: string;
}

export const resourceGuideEnglishTexts: Readonly<Record<string, ResourceGuideEnglishText>> = {
  "claude-seo-audit-de-site": {
    title: "Claude SEO: audit your site's search ranking",
    summary: "A free plugin that combs through your site and hands you a list of SEO actions ranked by priority.",
  },
  "audit-de-securite-cloudflare": {
    title: "Security audit: Cloudflare's skill",
    summary: "Have agents that double-check each other hunt for flaws in your application, with a clear report.",
  },
  "prompt-performance-application-web": {
    title: "The prompt that speeds up an application built with AI",
    summary: "A 30-point checklist that Claude Code runs on your project before fixing what you approve.",
  },
  "sous-agents-claude-code-economiser-sa-limite": {
    title: "Claude Code subagents: three settings to save your usage limit",
    summary: "The settings from the official documentation, and a prompt that applies them to your subagents once you approve.",
    toolAuthor: "Anthropic (documentation)",
  },
  "limite-skill-haiku": {
    title: "Limite: hand the easy work to Haiku",
    summary: "A skill that installs two lightweight subagents and keeps your main model for what matters.",
  },
  "find-skills-trouver-des-skills": {
    title: "Find Skills: let Claude find the right skills",
    summary: "Describe your need, Claude searches the public skills and helps you check them before installing.",
  },
  "anti-vibecode-signes-d-un-site-genere": {
    title: "Anti-vibecode: the signs of an AI-made site",
    summary: "A skill that spots the visual habits of generated sites and helps you replace them with real choices.",
  },
  "cloner-un-site-avec-claude-code": {
    title: "Rebuild a site in Next.js with Claude Code",
    summary: "A template that recreates a site as editable components, to migrate yours or understand a layout.",
  },
  "agent-reach-lecture-multi-plateformes": {
    title: "Agent Reach: your agent reads 14 platforms",
    summary: "One command so your agent can search and read GitHub, the web, Reddit, YouTube and more.",
  },
  "rea-retro-ingenierie": {
    title: "REA: understand how an application is built",
    summary: "A reverse-engineering MCP server that brings the evidence so you can code your own version.",
  },
  "brancher-google-search-console-a-claude-code": {
    title: "Connect Google Search Console to Claude Code",
    summary:
      "A free MCP server to query your clicks, queries and page indexing in plain language, and a skill that installs it for you.",
    toolAuthor: "Amin Foroutan (server) and Zoubeir Ibrahima (guide and skill)",
  },
  "equipe-seo-32-agents-claude-code": {
    title: "A team of 32 SEO agents for Claude Code",
    summary:
      "A director and seven teams of agents that audit, write, link your pages and measure, based on your real Search Console data.",
  },
  "orchestrer-claude-code-et-antigravity": {
    title: "Orchestrating Claude Code and Antigravity",
    summary:
      "Delegate review, execution and parallel work to Antigravity CLI when your quota runs low, with a validation protocol.",
  },
  "socle-claude-code-claude-md-regles-agents-de-revue": {
    title: "The Claude Code foundation: CLAUDE.md, rules and review agents",
    summary: "A CLAUDE.md template, rules for 11 languages and 18 agents that review your code, adapted from the ECC project.",
    toolAuthor: "Zoubeir Ibrahima (adapted from ECC, Affaan Mustafa)",
  },
  "crawl4ai-lire-le-web-pour-ton-agent": {
    title: "Crawl4AI: turn any web page into clean text for your AI",
    summary:
      "A free library that reads websites, even JavaScript ones, and returns clean Markdown or structured data. To plug into Claude Code.",
  },
  "react-bits-composants-animes-react": {
    title: "React Bits: over 215 animated components ready to copy",
    summary:
      "A free library of text effects, animated backgrounds and cards for React, installed with one command or requested from Claude Code.",
  },
  "opengym-suivi-musculation-auto-heberge-claude": {
    title: "openGym: your own workout tracker that Claude can query",
    summary:
      "A free application with no subscription, hosted by you, with an MCP server to ask Claude about your sessions and dictate them to it.",
  },
  "moneyprinterturbo-generer-des-videos-courtes-ia": {
    title: "MoneyPrinterTurbo: generate a short video from a topic",
    summary:
      "Give a topic, the tool writes the script, picks the images, adds voice, subtitles and music, then exports the video. Free and open source to install.",
  },
  "openmontage-studio-de-production-video-agentique": {
    title: "OpenMontage: turn your AI assistant into a video production studio",
    summary:
      "Describe the video you want: your agent does the research, script, images, voice, editing and rendering, with your approval at each creative step.",
  },
  "voicestudio-cloner-doubler-des-voix-en-local": {
    title: "VoiceStudio: clone, create and dub voices on your computer",
    summary:
      "A free voice studio that runs at home: voice cloning, video dubbing, dictation and transcription in 646 languages, with an MCP server for Claude.",
  },
  "skills-developpement-de-jeux-pour-agents-ia": {
    title: "79 skills to make video games with your AI agent",
    summary:
      "A router and 79 skills for Godot, Unity, Unreal, Roblox, three.js and 7 other engines: you describe your game, the agent loads the right ones before coding.",
  },
  "agent-desktop-piloter-les-applications-du-bureau": {
    title: "agent-desktop: let your AI agent use the applications on your computer",
    summary:
      "A Vercel Labs tool that reads the accessibility tree of applications, without screenshots, so your agent clicks and types on Mac, Windows and Linux.",
  },
  "pentagi-tests-de-securite-autonomes-avec-agents-ia": {
    title: "PentAGI: AI agents that test the security of your applications",
    summary:
      "A free platform you host yourself: agents run nmap, sqlmap and other tools in a Docker sandbox, then write a report. For authorized tests only.",
  },
  "logo-design-skill-concevoir-un-logo-avec-ton-agent-ia": {
    title: "Logo Design Skill: have your AI agent design a logo, from brief to SVG",
    summary:
      "A skill that follows a designer's workflow: brief, concepts, legibility tests, then SVG files, favicon and brand guide, with a library of 1,400 logos for inspiration.",
  },
  "academic-research-skills-ecrire-un-article-scientifique-avec-claude-code": {
    title: "Academic Research Skills: from research to paper, with you in charge",
    summary:
      "Five Claude Code skills that support research, writing, peer review and citation checking, stopping at each step for your approval.",
  },
  "cap-enregistrer-son-ecran-alternative-libre-a-loom": {
    title: "Cap: record your screen and share a link, the free alternative to Loom",
    summary:
      "A free screen-recording application for Mac, Windows and Linux: instant share link, editing, comments, transcripts, and the option to host everything yourself.",
  },
  "firecrawl-donner-le-web-a-ton-agent-ia": {
    title: "Firecrawl: give the web to your AI agent, to search, read and interact",
    summary:
      "A free API (and a hosted service) that searches the web, turns any page into clean text and can even click inside a page. With a skill and an MCP server.",
  },
  "tests-et-verification-claude-code-skills-ecc": {
    title: "Testing and verification: the ECC skills that prevent broken code",
    summary:
      "Five skills, commands and two agents from the ECC project to write tests first and verify Claude's work before merging.",
  },
  "planifier-et-explorer-avant-de-coder-claude-code-ecc": {
    title: "Plan before you code: the ECC skills that stop you reinventing the wheel",
    summary:
      "Look for what already exists, validate the idea, read up-to-date docs and get a plan you approve before the first line of code.",
  },
  "securite-claude-code-skills-agentshield-ecc": {
    title: "Securing Claude Code: skills, a reviewer agent and the AgentShield scanner",
    summary: "Three security skills, a reviewer agent and a scanner that audits your configuration, with their real limits.",
  },
  "memoire-et-contexte-claude-code-skills-ecc": {
    title: "Memory and context: save, resume and make Claude Code learn",
    summary: "Seven ECC skills and eleven commands to save context, back up a session and remember what works.",
  },
  "boucles-et-agents-paralleles-claude-code-ecc": {
    title: "Autonomous loops and parallel agents: the ECC patterns with guardrails",
    summary: "Let Claude work alone or in a team, with stop conditions, quality checks and clear limits.",
  },
  "skills-par-langage-claude-code-ecc": {
    title: "Skills, commands and agents by language: the ECC map for Claude Code",
    summary: "Python, Go, Rust, Kotlin, Java, C++, Flutter, TypeScript, Django, Laravel: what to call for your language, with a ready-to-paste prompt.",
  },
  "backend-base-de-donnees-et-deploiement-claude-code-ecc": {
    title: "Backend, database and deployment: the ECC skills to ship without breakage",
    summary: "APIs, migrations, containers, going live and monitoring: ten skills and three agents so you forget nothing before production.",
  },
  "frontend-design-et-medias-claude-code-ecc": {
    title: "Frontend, design and media: the ECC skills for polished interfaces",
    summary: "React and Next.js patterns, design system, visual testing, HTML presentations and image and video generation.",
  },
  "contenu-recherche-et-reseaux-sociaux-claude-code-ecc": {
    title: "Content, research and social media: the ECC skills to write and publish",
    summary: "Articles in your voice, posts adapted to each network, sourced research and investor materials with Claude Code.",
  },
  "skills-metiers-logistique-industrie-claude-code-ecc": {
    title: "Industry skills: logistics, customs, energy and quality with Claude Code",
    summary: "Eight ECC skills that encode the expertise of transport, customs, inventory, production and quality.",
  },
  "motion-design-studio-de-video-avec-claude-code-hyperframes": {
    title: "Motion design: turn Claude Code into a video studio with Hyperframes",
    summary:
      "Install Hyperframes and FFmpeg, prepare your references and brand guide, then paste prompts for launch videos, reels and sound design.",
    toolAuthor: "HeyGen (Hyperframes) and Open Design, prompts by Zoubeir Ibrahima",
  },
  "ma-config-claude-code-complete-le-kit-pret-a-copier": {
    title: "My complete Claude Code setup: clone my ~/.claude folder",
    summary:
      "A copy of my ~/.claude folder is on GitHub: skills, agents, commands, rules and hooks. Clone it on a new machine or pick from it without overwriting anything.",
    toolAuthor: "Zoubeir Ibrahima (partly adapted from ECC, Affaan Mustafa)",
  },
};
