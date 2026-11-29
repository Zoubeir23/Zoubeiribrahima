import djangoGuideMarkdown from "@/data/articles-en/apprendre-django-guide-complet.md?raw";
import dockerComposeMarkdown from "@/data/articles-en/docker-compose-orchestration-conteneurs.md?raw";
import gitGithubGuideMarkdown from "@/data/articles-en/git-github-de-zero-a-heros-guide-complet.md?raw";
import htmlCssGuideMarkdown from "@/data/articles-en/html-css-de-zero-a-heros-guide-complet.md?raw";
import pythonGuideMarkdown from "@/data/articles-en/python-de-zero-a-heros-guide-complet.md?raw";
import vibeCodingMarkdown from "@/data/articles-en/vibe-coding-et-claude-code-en-2026.md?raw";
import chooseSaasStackMarkdown from "@/data/articles-en/choisir-la-stack-technique-d-un-saas.md?raw";
import launchSaasMvpMarkdown from "@/data/articles-en/lancer-le-mvp-d-un-saas-checklist.md?raw";
import priceSaasMarkdown from "@/data/articles-en/fixer-le-prix-de-son-saas.md?raw";
import validateSaasIdeaMarkdown from "@/data/articles-en/valider-une-idee-saas-en-30-jours.md?raw";
import type { BlogPost } from "@/data/blogPosts";

// English version of every blog article. The slug, the category, the cover image and the ISO dates stay those of
// the French article (see blogPosts.ts): only the text changes. The long articles live in articles-en/<file>.md.

export type BlogPostEnglishText = Pick<
  BlogPost,
  "title" | "coverAlt" | "readingTime" | "date" | "excerpt" | "intro" | "contentMarkdown" | "sections"
>;

const englishCoverAlt = "Animated profile photo of Zoubeir";

export const blogPostEnglishTexts: Readonly<Record<string, BlogPostEnglishText>> = {
  "valider-une-idee-saas-en-30-jours": {
    title: "Validate a SaaS idea in 30 days before writing a line of code",
    coverAlt: englishCoverAlt,
    readingTime: "2 minutes",
    date: "October 2026",
    excerpt:
      "A four-week plan to test the need, the promise and the commitment of real customers before choosing a stack.",
    intro:
      "The biggest risk of a SaaS is not technical: it is building something nobody needs. Here is how to check that quickly.",
    contentMarkdown: validateSaasIdeaMarkdown,
    sections: [],
  },
  "choisir-la-stack-technique-d-un-saas": {
    title: "Choosing the tech stack of a SaaS: criteria before technologies",
    coverAlt: englishCoverAlt,
    readingTime: "2 minutes",
    date: "October 2026",
    excerpt:
      "The five criteria that really matter when choosing a stack, and a pragmatic combination of Django, React and PostgreSQL.",
    intro: "Mastery, ecosystem, maintenance, cost and security: a method to choose without following fashions.",
    contentMarkdown: chooseSaasStackMarkdown,
    sections: [],
  },
  "fixer-le-prix-de-son-saas": {
    title: "Pricing your SaaS: subscription, tiers and local markets",
    coverAlt: englishCoverAlt,
    readingTime: "2 minutes",
    date: "October 2026",
    excerpt: "Subscription, usage or license: how to choose a model, adapt payment methods and test your prices.",
    intro:
      "Price is a feature of the product. It is tested, revised, and must take into account the payment methods of the target market.",
    contentMarkdown: priceSaasMarkdown,
    sections: [],
  },
  "lancer-le-mvp-d-un-saas-checklist": {
    title: "Launching a SaaS MVP: the checklist before going live",
    coverAlt: englishCoverAlt,
    readingTime: "2 minutes",
    date: "October 2026",
    excerpt: "The minimal journey, the safety net and the legal framework to plan before launching a first SaaS.",
    intro:
      "An MVP is a complete and tiny journey. Here is what must exist on launch day, and what you postpone.",
    contentMarkdown: launchSaasMvpMarkdown,
    sections: [],
  },
  "git-github-de-zero-a-heros-guide-complet": {
    title: "Git & GitHub: the complete developer guide, from zero to hero",
    coverAlt: englishCoverAlt,
    readingTime: "10 minutes",
    date: "April 2026",
    excerpt:
      "A complete Git and GitHub course to master version control, branches, conflicts, team workflows, pull request collaboration and SSH security.",
    intro:
      "A progressive path to learn Git and GitHub from A to Z, from the first commit to modern collaborative workflows and advanced commands.",
    contentMarkdown: gitGithubGuideMarkdown,
    sections: [],
  },
  "html-css-de-zero-a-heros-guide-complet": {
    title: "HTML & CSS: the complete web developer guide, from zero to hero",
    coverAlt: englishCoverAlt,
    readingTime: "16 minutes",
    date: "April 2026",
    excerpt:
      "A complete HTML/CSS course to learn web structure, modern layout, responsive design, accessibility and front-end best practices.",
    intro:
      "A progressive, hands-on guide to become autonomous in HTML and CSS: from the basics to advanced concepts such as Flexbox, Grid, responsive design and accessibility.",
    contentMarkdown: htmlCssGuideMarkdown,
    sections: [],
  },
  "python-de-zero-a-heros-guide-complet": {
    title: "Python: the complete developer guide, from zero to hero",
    coverAlt: englishCoverAlt,
    readingTime: "13 minutes",
    date: "April 2026",
    excerpt:
      "A complete, progressive Python course, from the first script to advanced concepts: OOP, testing, APIs, concurrency, databases, packaging and best practices.",
    intro:
      "A self-paced, hands-on path to learn Python from A to Z, with technical explanations, code listings, exercises and a revision sheet.",
    contentMarkdown: pythonGuideMarkdown,
    sections: [],
  },
  "apprendre-django-guide-complet-developpeur": {
    title: "Learn Django: the complete developer guide",
    coverAlt: englishCoverAlt,
    readingTime: "28 minutes",
    date: "April 2026",
    excerpt:
      "A structured A-to-Z guide to learn Django: MTV architecture, ORM, admin, templates, forms, authentication, DRF, deployment, security and performance.",
    intro:
      "This complete Django guide follows a progressive, hands-on path: from the foundations to production, with the essential concepts, the useful commands and the professional patterns.",
    contentMarkdown: djangoGuideMarkdown,
    sections: [],
  },
  "docker-compose-orchestration-conteneurs": {
    title: "Docker Compose: architecture, concepts and orchestration",
    coverAlt: englishCoverAlt,
    readingTime: "22 minutes",
    date: "April 2026",
    excerpt:
      "A complete technical guide to Docker Compose: architecture, YAML configuration, multi-service orchestration, network and volume management, best practices and production deployment.",
    intro:
      "Docker Compose has transformed how multi-container applications are managed. This guide covers every aspect: from the basic workflow to advanced cases, security, monitoring and troubleshooting.",
    contentMarkdown: dockerComposeMarkdown,
    sections: [],
  },
  "vibe-coding-et-claude-code-en-2026": {
    title: "Vibe coding and Claude Code in 2026: what it really changes for developers",
    coverAlt: englishCoverAlt,
    readingTime: "15 minutes",
    date: "April 2026",
    excerpt:
      "Understand vibe coding without falling into its traps: what it really is, why it is dangerous when misused, and how to turn this trend into a productivity lever without losing control of your code.",
    intro:
      "In 2026, vibe coding is talked about as much as not using it. Some developers generate whole apps in a few minutes. Others end up with a 3,000-line project they no longer understand. In this guide, you will understand what really happens when you 'vibe', why it is a powerful tool in good hands, and a dangerous one in bad hands.",
    contentMarkdown: vibeCodingMarkdown,
    sections: [],
  },
  "installer-claude-code-guide-2026": {
    title: "Installing Claude Code in 2026: the complete step-by-step guide",
    coverAlt: englishCoverAlt,
    readingTime: "5 minutes",
    date: "April 2026",
    excerpt:
      "A complete guide to install Claude Code with npm, choose between a Claude.ai subscription and an API key, run your first command and fix common errors on macOS, Linux and Windows.",
    intro:
      "Claude Code installs with one npm command. But two things often get in the way: a badly configured Node.js, and the confusion between a paid API key and a Claude.ai subscription. Both options exist. Here is how to choose and get started without friction.",
    sections: [
      {
        heading: "1. What Claude Code actually is",
        paragraphs: [
          "Claude Code is an AI coding agent that runs in your terminal. It reads the project files, understands the context, proposes targeted changes, and lets you approve or refuse each action.",
          "Unlike Copilot, which completes line by line in the IDE, Claude Code works on whole tasks: refactoring, adding a feature, debugging, generating tests. You stay in control by validating every change.",
          "It needs two things: Node.js to install, and access to the Claude model (through a subscription or an API key). That second point is the one that is often badly explained.",
        ],
        codeBlocks: [
          `# A concrete example of use
cd my-project
claude "In views.py, add a paginated list view for Product"
# Claude reads the project, proposes the change, you approve`,
        ],
      },
      {
        heading: "2. Two authentication options: which one to choose?",
        paragraphs: [
          "This is the least documented point. There are two ways to use Claude Code, and you do not necessarily need a paid API key.",
          "Option 1 - Claude.ai subscription: if you already have a Claude Pro ($20/month), Max x5 ($100/month) or Max x20 ($200/month) subscription, you can use Claude Code directly, included in your plan. No pay-per-use fees.",
          "Option 2 - Anthropic API key: for developers who want programmatic access or usage-based billing (pay-per-token). You create a key on console.anthropic.com and export it in your shell. Useful for automated scripts or team projects.",
          "Summary: a Pro or Max subscription = OAuth sign-in, no API key needed. No subscription = pay-per-use API key.",
        ],
        bullets: [
          "Claude Pro ($20/month): Claude Code included, moderate usage",
          "Claude Max x5 ($100/month): 5x more usage than Pro, for regular use",
          "Claude Max x20 ($200/month): 20x more usage than Pro, for intensive use",
          "Anthropic API key: pay-per-token, no fixed monthly subscription",
        ],
      },
      {
        heading: "3. Prerequisite: Node.js",
        paragraphs: [
          "Claude Code requires Node.js 18 at minimum. Node 20 LTS is recommended. Check your version first.",
        ],
        codeBlocks: [
          `node --version   # must show v18.x.x or higher
npm --version    # must show 9.x or higher

# If Node is missing or too old:
# macOS    : brew install node
# Linux    : sudo apt install nodejs npm
# Windows  : download from nodejs.org`,
        ],
      },
      {
        heading: "4. Installing Claude Code",
        paragraphs: ["A single npm command installs Claude Code globally."],
        codeBlocks: [
          `npm install -g @anthropic/claude-code
claude --version   # checks that the installation succeeded`,
        ],
      },
      {
        heading: "5. Signing in with a Claude.ai subscription (recommended)",
        paragraphs: [
          "If you have a Claude Pro, Max x5 or Max x20 subscription, simply run claude in a project. On first launch, Claude Code offers to sign in with your Claude.ai account. A browser opens, you sign in, and that is it.",
          "No API key to create, no environment variable to configure.",
        ],
        codeBlocks: [
          `cd my-project
claude
# First launch: Claude Code offers to sign in with Claude.ai
# A browser opens -> sign in with your account
# Token saved locally, you no longer need to sign in again`,
        ],
      },
      {
        heading: "6. Signing in with an API key (alternative without a subscription)",
        paragraphs: [
          "If you have no subscription and prefer pay-per-use access, create a key on console.anthropic.com and configure it in your shell.",
          "Never paste your key directly in the code or in a versioned file.",
        ],
        codeBlocks: [
          `# In ~/.zshrc or ~/.bashrc
export ANTHROPIC_API_KEY="sk-ant-api03-..."

# Reload the shell
source ~/.zshrc

# Check that the variable is loaded
echo $ANTHROPIC_API_KEY`,
        ],
      },
      {
        heading: "7. A first complete test",
        paragraphs: [
          "Create a simple file and ask for a precise change. Always read the diff before accepting.",
        ],
        codeBlocks: [
          `mkdir test-claude && cd test-claude
echo 'def add(a, b): return a + b' > calc.py

claude "Add the multiply and divide functions, handling division by zero"

# Claude shows the proposed diff -> you approve or refuse
cat calc.py   # check the result`,
        ],
      },
      {
        heading: "8. Common errors and solutions",
        bullets: [
          "command not found: claude: the npm global folder is not in the PATH. Add $(npm prefix -g)/bin to your PATH in ~/.zshrc.",
          "401 Unauthorized: invalid API key or ANTHROPIC_API_KEY not loaded. Reload your shell with source ~/.zshrc.",
          "EACCES permission denied: npm global permissions problem. Use nvm or fix the permissions of the npm global folder.",
          "Unsupported engine: Node.js is too old. Update to Node 20 LTS.",
          "insufficient_quota: API credit used up on console.anthropic.com. Top up or switch to the subscription.",
          "Blocked OAuth sign-in: check that your subscription is active on claude.ai and that you use the right account.",
        ],
        paragraphs: [
          "If you use the subscription, the 401 and quota errors disappear. The npm PATH remains the most common bug on macOS.",
        ],
      },
      {
        heading: "9. Security",
        paragraphs: [
          "If you use an API key: never put it in the code, in a committed .env, or in a pull request.",
          "Before accepting each change proposed by Claude: read the diff, run the tests, then commit.",
        ],
        codeBlocks: [
          `# Check that the key is not in the source code
grep -r "sk-ant-" src/

# Check that .env is properly ignored
grep ".env" .gitignore

# Always read the diff before committing
git diff`,
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "If you already have Claude Pro or Max: Node.js + npm install + OAuth sign-in on first launch. That is all.",
          "If you want the pay-per-use API key: Node.js + npm install + ANTHROPIC_API_KEY in your shell.",
          "Once it is in place, the ritual is the same: a precise prompt, reading the diff, a test, a commit.",
        ],
      },
    ],
  },
};
