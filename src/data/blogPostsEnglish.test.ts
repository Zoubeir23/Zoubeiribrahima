import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blogPosts";
import { blogPostEnglishTexts } from "@/data/blogPostsEnglish";
import { getLocalizedBlogPosts } from "@/lib/localized-blog-posts";

const FRENCH_WORDS = /\b(Table des matieres|Preface|Chapitre|Exercice|Bonjour|Pourquoi|Introduction a|une|les|des|pour|avec|dans)\b/;

describe("articles de blog en anglais", () => {
  it("traduit chaque article, sans en oublier ni en inventer", () => {
    expect(Object.keys(blogPostEnglishTexts).sort()).toEqual(blogPosts.map((post) => post.slug).sort());
  });

  it.each(blogPosts.map((post) => post.slug))("a un texte anglais complet pour %s", (slug) => {
    const english = blogPostEnglishTexts[slug];
    const french = blogPosts.find((post) => post.slug === slug)!;
    for (const field of ["title", "coverAlt", "readingTime", "date", "excerpt", "intro"] as const) {
      expect(english[field], field).toBeTruthy();
      // "2 minutes" is written the same way in both languages.
      if (field !== "readingTime") expect(english[field], `${field} ne doit pas rester en français`).not.toBe(french[field]);
    }
    const hasBody = Boolean(english.contentMarkdown) || (english.sections?.length ?? 0) > 0;
    expect(hasBody, "corps de l'article").toBe(true);
    if (french.contentMarkdown) {
      expect(english.contentMarkdown, "le corps ne doit pas être le texte français").not.toBe(french.contentMarkdown);
    } else {
      expect(english.sections.length).toBe(french.sections.length);
      // "Conclusion" is written the same way in both languages.
      english.sections.forEach((section, index) => {
        if (section.heading !== "Conclusion") expect(section.heading).not.toBe(french.sections[index].heading);
      });
    }
  });

  it("ne laisse aucun mot français dans les titres, résumés et introductions anglais", () => {
    for (const [slug, english] of Object.entries(blogPostEnglishTexts)) {
      expect(`${english.title} ${english.excerpt} ${english.intro}`, slug).not.toMatch(FRENCH_WORDS);
    }
  });

  it("n'a aucun fichier d'article anglais orphelin", () => {
    const englishArticleFiles = readdirSync(path.join(process.cwd(), "src", "data", "articles-en"));
    expect(englishArticleFiles.length).toBe(10);
    englishArticleFiles.forEach((fileName) => expect(fileName).toMatch(/\.md$/));
  });

  it("garde le slug, la catégorie, la couverture et les dates en passant à l'anglais", () => {
    const englishPosts = getLocalizedBlogPosts("en");
    englishPosts.forEach((englishPost, index) => {
      const frenchPost = blogPosts[index];
      expect(englishPost.slug).toBe(frenchPost.slug);
      expect(englishPost.category).toBe(frenchPost.category);
      expect(englishPost.coverImage).toBe(frenchPost.coverImage);
      expect(englishPost.publishedIsoDate).toBe(frenchPost.publishedIsoDate);
    });
  });

  it("rend les articles français tels quels", () => {
    expect(getLocalizedBlogPosts("fr")).toBe(blogPosts);
  });
});
