import type { ResourceGuidePreview } from "@/lib/resource-guide-preview/split-resource-guide-preview";
import type { LandingLanguage } from "@/lib/landing-content";

// Public preview of each resource guide, built at compile time by the Vite plugin resource-guide-preview. Loaded
// eagerly so the prerendered HTML contains it: search engines can read and index the beginning of every guide.
// French guides live in resources/, English guides in resources-en/.

export type PublicResourceGuidePreview = Pick<ResourceGuidePreview, "previewMarkdown" | "lockedSectionTitles">;

const frenchResourceGuidePreviews = import.meta.glob<PublicResourceGuidePreview>("./resources/*.md", {
  query: "?resource-guide-preview",
  import: "default",
  eager: true,
});

const englishResourceGuidePreviews = import.meta.glob<PublicResourceGuidePreview>("./resources-en/*.md", {
  query: "?resource-guide-preview",
  import: "default",
  eager: true,
});

export function findResourceGuidePreview(
  slug: string,
  language: LandingLanguage = "fr",
): PublicResourceGuidePreview | undefined {
  return language === "en"
    ? englishResourceGuidePreviews[`./resources-en/${slug}.md`]
    : frenchResourceGuidePreviews[`./resources/${slug}.md`];
}
