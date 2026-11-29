import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { findResourceGuidePreview } from "@/data/resourceGuidePreview";
import { loadResourceGuideText } from "@/data/resourceGuideText";
import { resourceGuides } from "@/data/resourceGuides";
import { resourceGuideEnglishTexts } from "@/data/resourceGuidesEnglish";
import { getLocalizedResourceGuides, localizeResourceGuide } from "@/lib/localized-resource-guides";

const dataDirectory = path.join(process.cwd(), "src", "data");
const frenchDirectory = path.join(dataDirectory, "resources");
const englishDirectory = path.join(dataDirectory, "resources-en");
const slugs = resourceGuides.map((guide) => guide.slug);

const countSections = (markdown: string): number => markdown.split("\n").filter((line) => line.startsWith("## ")).length;
const stripCodeBlocks = (markdown: string): string => markdown.replace(/```[\s\S]*?```/g, "");

describe("bibliothèque de ressources en anglais", () => {
  it("traduit le catalogue de chaque ressource, sans en oublier ni en inventer", () => {
    expect(Object.keys(resourceGuideEnglishTexts).sort()).toEqual([...slugs].sort());
  });

  it.each(slugs)("a un titre et un résumé anglais différents du français pour %s", (slug) => {
    const french = resourceGuides.find((guide) => guide.slug === slug)!;
    const english = resourceGuideEnglishTexts[slug];
    expect(english.title).toBeTruthy();
    expect(english.summary).toBeTruthy();
    expect(english.title).not.toBe(french.title);
    expect(english.summary).not.toBe(french.summary);
    expect(`${english.title} ${english.summary}`).not.toMatch(/[éèêàçùôî]/);
  });

  it("traduit l'auteur de l'outil quand il contient des mots français", () => {
    for (const guide of resourceGuides) {
      if (/adapté|\bet\b|en partie|guide et skill|prompts de/.test(guide.toolAuthor)) {
        const englishAuthor = resourceGuideEnglishTexts[guide.slug].toolAuthor;
        expect(englishAuthor, guide.slug).toBeTruthy();
        expect(englishAuthor, guide.slug).not.toMatch(/adapté|\bet\b|en partie|guide et skill|prompts de/);
      }
    }
  });

  it("rend le catalogue français tel quel et le catalogue anglais traduit, sans toucher au reste", () => {
    expect(getLocalizedResourceGuides("fr")).toEqual(resourceGuides);
    getLocalizedResourceGuides("en").forEach((englishGuide, index) => {
      const frenchGuide = resourceGuides[index];
      expect(englishGuide.slug).toBe(frenchGuide.slug);
      expect(englishGuide.category).toBe(frenchGuide.category);
      expect(englishGuide.sourceUrl).toBe(frenchGuide.sourceUrl);
      expect(englishGuide.toolLicense).toBe(frenchGuide.toolLicense);
      expect(englishGuide.brands).toEqual(frenchGuide.brands);
    });
    expect(localizeResourceGuide(resourceGuides[0], "en").title).toBe(resourceGuideEnglishTexts[resourceGuides[0].slug].title);
  });

  it.each(slugs)("a un texte anglais pour %s, sans tiret cadratin ni accent français", (slug) => {
    const filePath = path.join(englishDirectory, `${slug}.md`);
    expect(existsSync(filePath)).toBe(true);
    const text = readFileSync(filePath, "utf8");
    expect(text).not.toContain("—");
    expect(text).not.toMatch(/[éèêàçùôî]/);
  });

  it("n'a aucun texte anglais orphelin, et autant de textes anglais que de textes français", () => {
    const slugSet = new Set(slugs);
    readdirSync(englishDirectory).forEach((fileName) => expect(slugSet.has(fileName.replace(/\.md$/, "")), fileName).toBe(true));
    expect(readdirSync(englishDirectory).length).toBe(readdirSync(frenchDirectory).length);
  });

  it.each(slugs)("garde les mêmes sections et les mêmes blocs de code en anglais pour %s", async (slug) => {
    const frenchText = await loadResourceGuideText(slug, "fr");
    const englishText = await loadResourceGuideText(slug, "en");
    expect(countSections(englishText)).toBe(countSections(frenchText));
    expect(englishText.match(/```/g)?.length ?? 0).toBe(frenchText.match(/```/g)?.length ?? 0);
    expect(englishText).toContain("```");
    expect(stripCodeBlocks(englishText)).not.toMatch(/^\s*(npx|\/[a-z-]+ )/m);
  });

  it.each(slugs)("publie un extrait public anglais pour %s", (slug) => {
    const preview = findResourceGuidePreview(slug, "en");
    expect(preview, slug).toBeDefined();
    expect(preview!.previewMarkdown.length).toBeGreaterThan(0);
    // The preview is cut by word count, so the English one may keep a different number of sections than the French one.
    expect(preview!.previewMarkdown).not.toBe(findResourceGuidePreview(slug, "fr")!.previewMarkdown);
  });

  it("refuse de charger le texte anglais d'une ressource inconnue", async () => {
    await expect(loadResourceGuideText("inconnue", "en")).rejects.toThrow();
  });
});
