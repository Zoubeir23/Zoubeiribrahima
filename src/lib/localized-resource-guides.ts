import { resourceGuideEnglishTexts } from "@/data/resourceGuidesEnglish";
import { resourceGuides, type ResourceGuide } from "@/data/resourceGuides";
import type { LandingLanguage } from "@/lib/landing-content";

/** One guide of the catalog in the requested language (title, summary and tool author). */
export const localizeResourceGuide = (guide: ResourceGuide, language: LandingLanguage): ResourceGuide => {
  if (language === "fr") return guide;
  const englishText = resourceGuideEnglishTexts[guide.slug];
  return englishText ? { ...guide, ...englishText } : guide;
};

export const getLocalizedResourceGuides = (language: LandingLanguage): readonly ResourceGuide[] =>
  resourceGuides.map((guide) => localizeResourceGuide(guide, language));
