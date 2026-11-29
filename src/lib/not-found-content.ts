import type { LandingLanguage } from "@/lib/landing-content";

export interface NotFoundContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  message: string;
  backToHome: string;
  switchLanguage: string;
}

export const notFoundContent: Record<LandingLanguage, NotFoundContent> = {
  fr: {
    metaTitle: "Page introuvable | Zoubeir Ibrahima",
    metaDescription: "La page demandée est introuvable ou a été déplacée.",
    eyebrow: "Erreur de navigation",
    message: "La page demandée est introuvable ou a été déplacée.",
    backToHome: "Retour à l'accueil",
    switchLanguage: "Passer en anglais",
  },
  en: {
    metaTitle: "Page not found | Zoubeir Ibrahima",
    metaDescription: "The page you asked for could not be found or has been moved.",
    eyebrow: "Navigation error",
    message: "The page you asked for could not be found or has been moved.",
    backToHome: "Back to the home page",
    switchLanguage: "Switch to French",
  },
};
