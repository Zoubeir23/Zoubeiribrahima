import type { ResourceGuideCategory } from "@/data/resourceGuides";
import type { LandingLanguage } from "@/lib/landing-content";

export interface ResourcesInterfaceContent {
  metaTitle: string;
  metaDescription: string;
  heading: string;
  introduction: string;
  categoryLabels: Readonly<Record<ResourceGuideCategory, string>>;
  readGuide: string;
  logosNote: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  noResourceMatches: string;
  resourceCount: (matchingCount: number, totalCount: number) => string;
  allResources: string;
  guideNotFoundTitle: string;
  guideNotFoundText: string;
  guideLoading: string;
  guideLoadFailed: string;
  outlineTitle: string;
  describeTool: (author: string, license: string | null) => string;
  source: string;
  newTab: string;
  guideRegionLabel: string;
  unlockRegionLabel: string;
  unlockTitle: string;
  unlockText: string;
  firstNameLabel: string;
  emailLabel: string;
  submitting: string;
  unlockButton: string;
  accessNoticeBeforeLink: string;
  privacyPolicy: string;
  copyButton: string;
  copiedButton: string;
  leadMagnetBackHome: string;
  leadMagnetFiles: string;
  leadMagnetLinks: string;
  leadMagnetLinksLabel: string;
  leadMagnetNewTab: string;
  leadMagnetFileKinds: Readonly<Record<string, string>>;
  leadMagnetLinkKinds: Readonly<Record<string, string>>;
}

export const resourcesInterfaceContent: Record<LandingLanguage, ResourcesInterfaceContent> = {
  fr: {
    metaTitle: "Ressources gratuites pour Claude Code | Zoubeir Ibrahima",
    metaDescription:
      "Guides pas à pas pour Claude Code : audit SEO et sécurité, performance, sous-agents, skills utiles. Commandes et prompts prêts à copier.",
    heading: "Ressources",
    introduction:
      "Des guides courts pour tirer plus de Claude Code : les outils que j'utilise, vérifiés à leur source, avec les commandes et les prompts prêts à copier. Chaque guide se débloque séparément : laisse ton prénom et ton e-mail, le formulaire est redemandé à chaque visite.",
    categoryLabels: { audit: "Audit", productivity: "Productivité", design: "Design", research: "Recherche" },
    readGuide: "Lire le guide",
    logosNote:
      "Les logos appartiennent à leurs propriétaires respectifs. Ils servent seulement à indiquer l'outil dont parle chaque guide.",
    searchLabel: "Rechercher une ressource",
    searchPlaceholder: "Un mot-clé : responsive, SEO, sécurité, vidéo…",
    clearSearch: "Effacer la recherche",
    noResourceMatches: "Aucune ressource ne correspond à ta recherche. Essaie un autre mot : SEO, sécurité, design, vidéo.",
    resourceCount: (matchingCount, totalCount) =>
      `${matchingCount} ressource${matchingCount > 1 ? "s" : ""} sur ${totalCount}`,
    allResources: "Toutes les ressources",
    guideNotFoundTitle: "Ressource introuvable",
    guideNotFoundText: "Cette ressource n'existe pas ou n'est plus disponible.",
    guideLoading: "Chargement du guide...",
    guideLoadFailed: "Le guide n'a pas pu se charger. Recharge la page pour réessayer.",
    outlineTitle: "Dans la suite du guide",
    describeTool: (author, license) => (license ? `Par ${author}, licence ${license}` : `Par ${author}`),
    source: "Source",
    newTab: "(nouvel onglet)",
    guideRegionLabel: "Guide",
    unlockRegionLabel: "Débloquer la suite du guide",
    unlockTitle: "Débloque la suite du guide",
    unlockText:
      "Ton prénom et ton e-mail, et tu lis la suite de ce guide. Les autres guides, et celui-ci à ta prochaine visite, demandent de nouveau le formulaire.",
    firstNameLabel: "Prénom",
    emailLabel: "E-mail",
    submitting: "Vérification...",
    unlockButton: "Débloquer ce guide",
    accessNoticeBeforeLink:
      "Chaque guide se débloque séparément : celui-ci n'ouvre pas les autres. Ton accès dure le temps de ta visite sur la page : si tu la quittes puis reviens, le formulaire te sera redemandé. Ton e-mail n'est enregistré qu'une seule fois. Ton prénom et ton e-mail servent à te tenir au courant des nouvelles ressources ; tu peux demander leur suppression à tout moment. Détails dans la",
    privacyPolicy: "politique de confidentialité",
    copyButton: "Copier",
    copiedButton: "Copié",
    leadMagnetBackHome: "Retour à l'accueil",
    leadMagnetFiles: "Fichiers",
    leadMagnetLinks: "Liens",
    leadMagnetLinksLabel: "Liens de la ressource",
    leadMagnetNewTab: "nouvel onglet",
    leadMagnetFileKinds: { pdf: "PDF", zip: "Zip", other: "Fichier" },
    leadMagnetLinkKinds: { agent: "Agent IA", skill: "Skill", mcp: "Serveur MCP", repository: "Dépôt", other: "Lien" },
  },
  en: {
    metaTitle: "Free resources for Claude Code | Zoubeir Ibrahima",
    metaDescription:
      "Step-by-step guides for Claude Code: SEO and security audits, performance, subagents, useful skills. Commands and prompts ready to copy.",
    heading: "Resources",
    introduction:
      "Short guides to get more out of Claude Code: the tools I use, checked at their source, with commands and prompts ready to copy. Each guide unlocks separately: leave your first name and email, the form is asked again on every visit.",
    categoryLabels: { audit: "Audit", productivity: "Productivity", design: "Design", research: "Research" },
    readGuide: "Read the guide",
    logosNote:
      "Logos belong to their respective owners. They only show which tool each guide is about.",
    searchLabel: "Search for a resource",
    searchPlaceholder: "A keyword: responsive, SEO, security, video…",
    clearSearch: "Clear the search",
    noResourceMatches: "No resource matches your search. Try another word: SEO, security, design, video.",
    resourceCount: (matchingCount, totalCount) =>
      `${matchingCount} resource${matchingCount > 1 ? "s" : ""} out of ${totalCount}`,
    allResources: "All resources",
    guideNotFoundTitle: "Resource not found",
    guideNotFoundText: "This resource does not exist or is no longer available.",
    guideLoading: "Loading the guide...",
    guideLoadFailed: "The guide could not be loaded. Reload the page to try again.",
    outlineTitle: "In the rest of the guide",
    describeTool: (author, license) => (license ? `By ${author}, ${license} license` : `By ${author}`),
    source: "Source",
    newTab: "(new tab)",
    guideRegionLabel: "Guide",
    unlockRegionLabel: "Unlock the rest of the guide",
    unlockTitle: "Unlock the rest of the guide",
    unlockText:
      "Your first name and email, and you read the rest of this guide. The other guides, and this one on your next visit, ask for the form again.",
    firstNameLabel: "First name",
    emailLabel: "Email",
    submitting: "Checking...",
    unlockButton: "Unlock this guide",
    accessNoticeBeforeLink:
      "Each guide unlocks separately: this one does not open the others. Your access lasts for the time you stay on the page: if you leave and come back, the form will be asked again. Your email is saved only once. Your first name and email are used to keep you informed about new resources; you can ask for their deletion at any time. Details in the",
    privacyPolicy: "privacy policy",
    copyButton: "Copy",
    copiedButton: "Copied",
    leadMagnetBackHome: "Back to the home page",
    leadMagnetFiles: "Files",
    leadMagnetLinks: "Links",
    leadMagnetLinksLabel: "Links of the resource",
    leadMagnetNewTab: "new tab",
    leadMagnetFileKinds: { pdf: "PDF", zip: "Zip", other: "File" },
    leadMagnetLinkKinds: { agent: "AI agent", skill: "Skill", mcp: "MCP server", repository: "Repository", other: "Link" },
  },
};
