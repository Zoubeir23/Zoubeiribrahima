import type { LandingLanguage } from "@/lib/landing-content";

// Loads the text of a resource guide on demand, in its own chunk, once the visitor has unlocked the library.
// French texts live in resources/<slug>.md, English texts in resources-en/<slug>.md.
const frenchTextLoaders = import.meta.glob<string>("./resources/*.md", { query: "?raw", import: "default" });
const englishTextLoaders = import.meta.glob<string>("./resources-en/*.md", { query: "?raw", import: "default" });

export async function loadResourceGuideText(slug: string, language: LandingLanguage = "fr"): Promise<string> {
  const loadText =
    language === "en"
      ? englishTextLoaders[`./resources-en/${slug}.md`]
      : frenchTextLoaders[`./resources/${slug}.md`];
  if (!loadText) {
    throw new Error(`No ${language} text file for the resource guide "${slug}"`);
  }
  return loadText();
}
