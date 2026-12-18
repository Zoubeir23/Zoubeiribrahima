import type { LandingLanguage } from "@/lib/landing-content";

// The CV the site offers for download, one file per language. The French file keeps the historical /CV.pdf address
// so existing links still work. Files live in public/, with a reference copy in docs/cv (see docs/cv/README.md).

export interface CvFile {
  href: string;
  downloadName: string;
}

const CV_FILES: Readonly<Record<LandingLanguage, CvFile>> = {
  fr: { href: "/CV.pdf", downloadName: "Zoubeir-Ibrahima-Amed-CV.pdf" },
  en: { href: "/CV-en.pdf", downloadName: "Zoubeir-Ibrahima-Amed-CV-EN.pdf" },
};

export const getCvFile = (language: LandingLanguage): CvFile => CV_FILES[language];
