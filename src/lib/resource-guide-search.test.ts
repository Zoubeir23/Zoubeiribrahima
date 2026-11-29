import { describe, expect, it } from "vitest";
import type { ResourceGuide } from "@/data/resourceGuides";
import { filterResourceGuides, normalizeSearchText } from "@/lib/resource-guide-search";

const buildGuide = (overrides: Partial<ResourceGuide>): ResourceGuide => ({
  slug: "exemple",
  title: "Exemple",
  summary: "Un résumé.",
  category: "productivity",
  toolAuthor: "Auteur",
  toolLicense: null,
  sourceUrl: "https://example.com",
  brands: ["claude"],
  updatedIsoDate: "2026-11-29",
  ...overrides,
});

const guides: readonly ResourceGuide[] = [
  buildGuide({ slug: "design-mobile", title: "Interfaces responsives", summary: "Adapter une page au téléphone.", category: "design" }),
  buildGuide({ slug: "audit-securite", title: "Audit de sécurité", summary: "Chercher les failles.", category: "audit", toolAuthor: "Cloudflare" }),
  buildGuide({ slug: "seo", title: "Référencement", summary: "Un plugin pour Google.", category: "audit", brands: ["claude", "google"] }),
];

describe("normalizeSearchText", () => {
  it("passe en minuscules et retire les accents", () => {
    expect(normalizeSearchText("  SÉCURITÉ Été ")).toBe("securite ete");
  });
});

describe("filterResourceGuides", () => {
  it("rend toutes les ressources quand la recherche est vide ou n'a que des espaces", () => {
    expect(filterResourceGuides(guides, "")).toEqual(guides);
    expect(filterResourceGuides(guides, "   ")).toEqual(guides);
  });

  it("trouve par le titre, sans tenir compte des accents ni de la casse", () => {
    expect(filterResourceGuides(guides, "SECURITE").map((guide) => guide.slug)).toEqual(["audit-securite"]);
  });

  it("trouve par le résumé", () => {
    expect(filterResourceGuides(guides, "téléphone").map((guide) => guide.slug)).toEqual(["design-mobile"]);
  });

  it("trouve par l'auteur de l'outil, la catégorie et la marque", () => {
    expect(filterResourceGuides(guides, "cloudflare").map((guide) => guide.slug)).toEqual(["audit-securite"]);
    expect(filterResourceGuides(guides, "design").map((guide) => guide.slug)).toEqual(["design-mobile"]);
    expect(filterResourceGuides(guides, "google").map((guide) => guide.slug)).toEqual(["seo"]);
  });

  it("exige que tous les mots soient présents, dans n'importe quel ordre", () => {
    expect(filterResourceGuides(guides, "failles audit").map((guide) => guide.slug)).toEqual(["audit-securite"]);
    expect(filterResourceGuides(guides, "audit téléphone")).toEqual([]);
  });

  it("trouve un mot au début d'un mot plus long, par exemple « responsive » pour « responsives »", () => {
    expect(filterResourceGuides(guides, "responsive").map((guide) => guide.slug)).toEqual(["design-mobile"]);
  });

  it("trouve par les mots-clés d'un guide et par le texte public fourni en plus", () => {
    const withKeywords = [buildGuide({ slug: "avec-mots-cles", title: "Autre sujet", summary: "Rien de lié.", keywords: ["responsive", "mobile"] })];
    expect(filterResourceGuides(withKeywords, "responsive").map((guide) => guide.slug)).toEqual(["avec-mots-cles"]);
    expect(filterResourceGuides(guides, "plan caché")).toEqual([]);
    const readExtraText = (guide: ResourceGuide) => (guide.slug === "seo" ? "Le plan caché du guide" : "");
    expect(filterResourceGuides(guides, "plan caché", readExtraText).map((guide) => guide.slug)).toEqual(["seo"]);
  });

  it("garde l'ordre d'origine et ne modifie pas la liste reçue", () => {
    const copy = [...guides];
    expect(filterResourceGuides(guides, "audit").map((guide) => guide.slug)).toEqual(["audit-securite", "seo"]);
    expect(guides).toEqual(copy);
  });
});
