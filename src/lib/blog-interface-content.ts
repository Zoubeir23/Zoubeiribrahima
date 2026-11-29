import type { LandingLanguage } from "@/lib/landing-content";

export interface BlogCategoryCard {
  title: string;
  description: string;
}

export interface BlogInterfaceContent {
  heroTitle: string;
  heroTitleAccent: string;
  heroDescription: (articleCount: number) => string;
  backToPortfolio: string;
  categoryCards: readonly [BlogCategoryCard, BlogCategoryCard, BlogCategoryCard];
  statsStarterArticles: string;
  statsEditorialAxes: string;
  statsReadingPaths: string;
  searchPlaceholder: string;
  clearSearch: string;
  categoryLabels: Readonly<Record<string, string>>;
  readingPathsEyebrow: string;
  articlesHeadingLead: string;
  articlesHeadingAccent: string;
  noArticleMatches: string;
  articlesFound: (articleCount: number) => string;
  noResultsTitle: string;
  noResultsHint: string;
  resetFilters: string;
  featuredArticle: string;
  readArticle: string;
  nextEyebrow: string;
  nextHeading: string;
  nextText: string;
  articleNotFoundTitle: string;
  articleNotFoundText: string;
  backToBlog: string;
  tableOfContents: string;
  sectionCount: (sectionCount: number) => string;
  relatedArticlesLead: string;
  relatedArticlesAccent: string;
  readShort: string;
  copyCodeLabel: string;
  copyButton: string;
  copiedButton: string;
  progressStart: string;
  progressHalfway: string;
  progressAlmostThere: string;
  progressDone: string;
  backToTop: string;
  breadcrumbLabel: string;
  breadcrumbHome: string;
  breadcrumbBlog: string;
  callToActionTitleLead: string;
  callToActionTitleAccent: string;
  callToActionText: string;
  callToActionContact: string;
  serviceOfferLabels: Readonly<Record<string, string>>;
  readingPathsHeadingLead: string;
  readingPathsHeadingAccent: string;
  startReadingPath: string;
  readingPathTexts: Readonly<Record<string, { title: string; description: string }>>;
}

const pluralFrench = (count: number): string => (count > 1 ? "s" : "");

export const blogInterfaceContent: Record<LandingLanguage, BlogInterfaceContent> = {
  fr: {
    heroTitle: "Blog développement web",
    heroTitleAccent: "Django, Python, Git et IA",
    heroDescription: (articleCount) =>
      `${articleCount} articles pratiques sur Django, Python, Git, Docker, Claude Code et le lancement d'un SaaS, écrits par un développeur freelance à Dakar.`,
    backToPortfolio: "Retour au portfolio",
    categoryCards: [
      {
        title: "Python & Django",
        description: "Apprendre Python et Django pas à pas, avec les bonnes pratiques d'un code maintenable.",
      },
      {
        title: "Lancer un SaaS",
        description: "Valider une idée, choisir sa stack, fixer son prix et sortir un premier MVP.",
      },
      {
        title: "IA & agents",
        description: "Des billets sur OpenClaw, Claude Code et les nouveaux workflows qui accélèrent l'exécution.",
      },
    ],
    statsStarterArticles: "Articles de départ",
    statsEditorialAxes: "Axes éditoriaux",
    statsReadingPaths: "Parcours de lecture",
    searchPlaceholder: "Rechercher un article...",
    clearSearch: "Effacer la recherche",
    categoryLabels: {
      all: "Tous",
      saas: "SaaS",
      outils: "Outils",
      python: "Python",
      frontend: "Frontend",
      devops: "DevOps",
      ai: "IA & Agents",
    },
    readingPathsEyebrow: "— Parcours de lecture",
    articlesHeadingLead: "Les articles",
    articlesHeadingAccent: "à lire en premier",
    noArticleMatches: "Aucun article ne correspond à ta recherche.",
    articlesFound: (articleCount) =>
      `${articleCount} article${pluralFrench(articleCount)} trouvé${pluralFrench(articleCount)}.`,
    noResultsTitle: "Aucun résultat",
    noResultsHint: "Essaie un autre mot-clé ou une autre catégorie.",
    resetFilters: "Réinitialiser les filtres",
    featuredArticle: "Article vedette",
    readArticle: "Lire l'article",
    nextEyebrow: "— Et ensuite ?",
    nextHeading: "Continue le parcours.",
    nextText: "Le blog est prêt à accueillir d'autres articles au même format : clairs, utiles et structurés.",
    articleNotFoundTitle: "Article introuvable",
    articleNotFoundText: "L'article demandé n'existe pas ou a été déplacé.",
    backToBlog: "Retour au blog",
    tableOfContents: "Table des matières",
    sectionCount: (sectionCount) => `${sectionCount} sections`,
    relatedArticlesLead: "Articles",
    relatedArticlesAccent: "à lire ensuite",
    readShort: "Lire",
    copyCodeLabel: "Copier le code",
    copyButton: "Copier",
    copiedButton: "Copié !",
    progressStart: "Ça commence bien !",
    progressHalfway: "Vous êtes à mi-chemin !",
    progressAlmostThere: "Continuez, vous y êtes presque !",
    progressDone: "Fantastique, presque fini !",
    backToTop: "Retour en haut de page",
    breadcrumbLabel: "Fil d'Ariane",
    breadcrumbHome: "Accueil",
    breadcrumbBlog: "Blog",
    callToActionTitleLead: "Un projet",
    callToActionTitleAccent: "en tête ?",
    callToActionText:
      "SaaS, application web ou mobile, site portfolio : je vous aide à passer de l'idée à une première version en ligne.",
    callToActionContact: "Discuter de votre projet",
    serviceOfferLabels: {
      saas: "Découvrir mon offre de développement SaaS",
      python: "Découvrir mon offre d'applications web Django",
      devops: "Découvrir mon offre d'applications web",
      frontend: "Découvrir mon offre de sites portfolio",
    },
    readingPathsHeadingLead: "Suivez un parcours",
    readingPathsHeadingAccent: "structuré",
    startReadingPath: "Commencer le parcours",
    readingPathTexts: {
      "launch-a-saas": {
        title: "Lancer un SaaS",
        description: "De la validation de l'idée au premier lancement : les quatre étapes dans l'ordre.",
      },
      "developer-foundations": {
        title: "Bases du développeur",
        description: "Versionner, structurer une page et écrire du Python propre avant de construire un produit.",
      },
      "work-with-ai-agents": {
        title: "Travailler avec des agents IA",
        description: "Installer Claude Code, puis garder la main sur le code qu'il produit.",
      },
    },
  },
  en: {
    heroTitle: "Web development blog",
    heroTitleAccent: "Django, Python, Git and AI",
    heroDescription: (articleCount) =>
      `${articleCount} practical articles on Django, Python, Git, Docker, Claude Code and launching a SaaS, written by a freelance developer in Dakar.`,
    backToPortfolio: "Back to the portfolio",
    categoryCards: [
      {
        title: "Python & Django",
        description: "Learn Python and Django step by step, with the good practices of maintainable code.",
      },
      {
        title: "Launching a SaaS",
        description: "Validate an idea, choose a stack, set a price and ship a first MVP.",
      },
      {
        title: "AI & agents",
        description: "Posts on OpenClaw, Claude Code and the new workflows that speed up delivery.",
      },
    ],
    statsStarterArticles: "Starter articles",
    statsEditorialAxes: "Editorial topics",
    statsReadingPaths: "Reading paths",
    searchPlaceholder: "Search for an article...",
    clearSearch: "Clear the search",
    categoryLabels: {
      all: "All",
      saas: "SaaS",
      outils: "Tools",
      python: "Python",
      frontend: "Frontend",
      devops: "DevOps",
      ai: "AI & Agents",
    },
    readingPathsEyebrow: "— Reading paths",
    articlesHeadingLead: "The articles",
    articlesHeadingAccent: "to read first",
    noArticleMatches: "No article matches your search.",
    articlesFound: (articleCount) => `${articleCount} article${articleCount > 1 ? "s" : ""} found.`,
    noResultsTitle: "No results",
    noResultsHint: "Try another keyword or another category.",
    resetFilters: "Reset the filters",
    featuredArticle: "Featured article",
    readArticle: "Read the article",
    nextEyebrow: "— What's next?",
    nextHeading: "Keep going.",
    nextText: "The blog is ready for more articles in the same format: clear, useful and well structured.",
    articleNotFoundTitle: "Article not found",
    articleNotFoundText: "The article you asked for does not exist or has been moved.",
    backToBlog: "Back to the blog",
    tableOfContents: "Table of contents",
    sectionCount: (sectionCount) => `${sectionCount} sections`,
    relatedArticlesLead: "Articles",
    relatedArticlesAccent: "to read next",
    readShort: "Read",
    copyCodeLabel: "Copy the code",
    copyButton: "Copy",
    copiedButton: "Copied!",
    progressStart: "Good start!",
    progressHalfway: "You are halfway there!",
    progressAlmostThere: "Keep going, you are almost there!",
    progressDone: "Fantastic, almost done!",
    backToTop: "Back to the top of the page",
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    callToActionTitleLead: "A project",
    callToActionTitleAccent: "in mind?",
    callToActionText:
      "SaaS, web or mobile application, portfolio site: I help you go from the idea to a first version online.",
    callToActionContact: "Talk about your project",
    serviceOfferLabels: {
      saas: "Discover my SaaS development offer",
      python: "Discover my Django web application offer",
      devops: "Discover my web application offer",
      frontend: "Discover my portfolio website offer",
    },
    readingPathsHeadingLead: "Follow a",
    readingPathsHeadingAccent: "structured path",
    startReadingPath: "Start the path",
    readingPathTexts: {
      "launch-a-saas": {
        title: "Launch a SaaS",
        description: "From validating the idea to the first launch: the four steps in order.",
      },
      "developer-foundations": {
        title: "Developer foundations",
        description: "Version your code, structure a page and write clean Python before building a product.",
      },
      "work-with-ai-agents": {
        title: "Work with AI agents",
        description: "Install Claude Code, then keep control of the code it produces.",
      },
    },
  },
};
