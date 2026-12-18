import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getCvFile } from "@/lib/cv-files";

const publicDirectory = path.join(process.cwd(), "public");
const MAXIMUM_CV_WEIGHT_IN_BYTES = 300 * 1024;

describe("CV files", () => {
  it("serves the French CV at the historical /CV.pdf address and the English one at /CV-en.pdf", () => {
    expect(getCvFile("fr")).toEqual({ href: "/CV.pdf", downloadName: "Zoubeir-Ibrahima-Amed-CV.pdf" });
    expect(getCvFile("en")).toEqual({ href: "/CV-en.pdf", downloadName: "Zoubeir-Ibrahima-Amed-CV-EN.pdf" });
  });

  it.each(["fr", "en"] as const)("has a real, light PDF file for the %s CV", (language) => {
    const filePath = path.join(publicDirectory, getCvFile(language).href);
    expect(existsSync(filePath)).toBe(true);
    expect(readFileSync(filePath).subarray(0, 5).toString()).toBe("%PDF-");
    expect(statSync(filePath).size).toBeLessThanOrEqual(MAXIMUM_CV_WEIGHT_IN_BYTES);
  });

  it("keeps a copy of both CVs in docs/cv, identical to the files served by the site", () => {
    for (const [language, copyName] of [
      ["fr", "cv-zoubeir-ibrahima-amed-fr.pdf"],
      ["en", "cv-zoubeir-ibrahima-amed-en.pdf"],
    ] as const) {
      const served = readFileSync(path.join(publicDirectory, getCvFile(language).href));
      const copy = readFileSync(path.join(process.cwd(), "docs", "cv", copyName));
      expect(copy.equals(served), copyName).toBe(true);
    }
  });
});
