import { describe, expect, it } from "vitest";
import { certifications } from "@/data/certifications";
import { getCertificationDate, getCertificationTitle } from "@/lib/certification-display";

const FRENCH_TITLE_WORDS = /\b(Developper|Generer|Depannage|Bien demarrer|fondements|taches|essentiel|metier|Preparer|preparer|Optimiser|Maitrise|debutants|Cours|Certificat)\b/;
const FRENCH_MONTHS = /^(janv\.|fevr\.|mars|avr\.|mai|juin|juil\.|aout|sept\.|oct\.|nov\.|dec\.)\s/;

describe("certification display", () => {
  it("shows no French title in English", () => {
    for (const certification of certifications) {
      expect(getCertificationTitle(certification, "en"), certification.id).not.toMatch(FRENCH_TITLE_WORDS);
    }
  });

  it("keeps the French titles in French", () => {
    for (const certification of certifications) {
      expect(getCertificationTitle(certification, "fr")).toBe(certification.title);
    }
  });

  it("shows no French month in English", () => {
    for (const certification of certifications) {
      expect(getCertificationDate(certification, "en"), certification.id).not.toMatch(FRENCH_MONTHS);
    }
  });

  it("translates a month abbreviation and keeps the year", () => {
    const certification = certifications.find((candidate) => candidate.date === "janv. 2026");
    expect(certification).toBeDefined();
    expect(getCertificationDate(certification!, "en")).toBe("Jan. 2026");
  });
});
