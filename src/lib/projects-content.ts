import type { LandingLanguage } from "@/lib/landing-content";

interface ProjectContent {
  title: string;
  status: string;
  description: string;
  tags: string[];
  linkLabel: string;
  /** Repository the card links to. Without it, the card links to the GitHub profile. */
  repositoryUrl?: string;
}

export interface ProjectsContent {
  eyebrow: string;
  titleLead: string;
  titleHighlight: string;
  projects: ProjectContent[];
  githubAllProjects: string;
}

export const projectsContent: Record<LandingLanguage, ProjectsContent> = {
  fr: {
    eyebrow: "Portfolio",
    titleLead: "Mes",
    titleHighlight: "projets",
    projects: [
      {
        title: "Snapfolioo",
        status: "Open source",
        description:
          "Application SaaS open source pour créer et gérer des portfolios professionnels : éditeur visuel avec prévisualisation en temps réel, authentification sécurisée (e-mail et Google) et sauvegarde avec Supabase.",
        tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Playwright"],
        linkLabel: "Voir le code sur GitHub",
        repositoryUrl: "https://github.com/Zoubeir23/SnapFolioo",
      },
      {
        title: "Smart-HR",
        status: "Open source",
        description:
          "Système de gestion RH intelligent avec IA intégrée : recrutement automatisé, gestion des congés, paie et analytics avancés. Projet terminé, code ouvert sur mon GitHub.",
        tags: ["Django", "React", "TypeScript", "PostgreSQL", "Docker"],
        linkLabel: "Voir le code sur GitHub",
        repositoryUrl: "https://github.com/Zoubeir23/Smart-HR",
      },
      {
        title: "Tchokos SARL — B2B",
        status: "Terminé",
        description:
          "Plateforme e-commerce B2B sur mesure pour un grossiste mode à Douala. Catalogue centralisé, portail revendeurs, gestion des demandes d'importation et back-office admin. Projet terminé ; le code est hébergé sur le GitHub de HooYia, l'entreprise de mon stage.",
        tags: ["Django", "Python", "PostgreSQL", "TailwindCSS"],
        linkLabel: "Voir le profil",
      },
      {
        title: "Postlyne",
        status: "En cours",
        description:
          "SaaS francophone de création de contenu et de prospection assistée sur LinkedIn, piloté depuis un agent IA grâce à un serveur MCP : posts programmés, mémoire du style d'écriture, approbation obligatoire avant toute publication. Bêta fermée, en développement.",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        linkLabel: "Voir le profil",
      },
      {
        title: "DocFlowAI",
        status: "Prototype",
        description:
          "Prototype de SaaS pour cabinets médicaux et cliniques : tableau de bord des rendez-vous et des patients, agent IA conversationnel qui prend des rendez-vous par chat, constructeur de site vitrine et paiements par carte ou crypto.",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        linkLabel: "Voir le profil",
      },
    ],
    githubAllProjects: "Voir tous mes projets sur GitHub",
  },
  en: {
    eyebrow: "Portfolio",
    titleLead: "My",
    titleHighlight: "projects",
    projects: [
      {
        title: "Snapfolioo",
        status: "Open source",
        description:
          "Open source SaaS application to create and manage professional portfolios: visual editor with real-time preview, secure sign-in (email and Google) and Supabase saving.",
        tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Playwright"],
        linkLabel: "View the code on GitHub",
        repositoryUrl: "https://github.com/Zoubeir23/SnapFolioo",
      },
      {
        title: "Smart-HR",
        status: "Open source",
        description:
          "Intelligent HR management system with built-in AI: automated recruitment, leave management, payroll and advanced analytics. Finished project, code open on my GitHub.",
        tags: ["Django", "React", "TypeScript", "PostgreSQL", "Docker"],
        linkLabel: "View the code on GitHub",
        repositoryUrl: "https://github.com/Zoubeir23/Smart-HR",
      },
      {
        title: "Tchokos SARL — B2B",
        status: "Completed",
        description:
          "Custom B2B e-commerce platform for a fashion wholesaler in Douala. Central catalog, reseller portal, import request handling and admin back-office. Finished project; the code is hosted on the GitHub of HooYia, the company of my internship.",
        tags: ["Django", "Python", "PostgreSQL", "TailwindCSS"],
        linkLabel: "View profile",
      },
      {
        title: "Postlyne",
        status: "In progress",
        description:
          "French-language SaaS for content creation and assisted prospecting on LinkedIn, driven from an AI agent through an MCP server: scheduled posts, memory of your writing style, mandatory approval before anything is published. Closed beta, under development.",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        linkLabel: "View profile",
      },
      {
        title: "DocFlowAI",
        status: "Prototype",
        description:
          "SaaS prototype for medical practices and clinics: appointment and patient dashboard, a conversational AI agent that books appointments by chat, a website builder and payments by card or crypto.",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        linkLabel: "View profile",
      },
    ],
    githubAllProjects: "See all my projects on GitHub",
  },
};
