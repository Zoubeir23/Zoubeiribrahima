import { describe, expect, it } from "vitest";
import { aboutContent } from "@/lib/about-content";
import { certificationsContent } from "@/lib/certifications-content";
import { contactContent } from "@/lib/contact-content";
import { experienceContent } from "@/lib/experience-content";
import { landingContent } from "@/lib/landing-content";
import { legalContent } from "@/lib/legal-content";
import { pageContent } from "@/lib/page-content";
import { projectsContent } from "@/lib/projects-content";
import { servicesContent } from "@/lib/services-content";
import { skillsContent } from "@/lib/skills-content";
import { collectKeyPaths, collectTexts } from "@/test/content-parity";

const contentModules = {
  about: aboutContent,
  skills: skillsContent,
  projects: projectsContent,
  experience: experienceContent,
  certifications: certificationsContent,
  contact: contactContent,
  services: servicesContent,
  legal: legalContent,
  pages: pageContent,
};

describe.each(Object.entries(contentModules))("%s content", (_name, content) => {
  it("exposes the same structure in French and English", () => {
    expect(collectKeyPaths(content.en)).toEqual(collectKeyPaths(content.fr));
  });

  it("never leaves an empty string", () => {
    for (const language of ["fr", "en"] as const) {
      expect(collectTexts(content[language]).filter((text) => text.trim() === "")).toEqual([]);
    }
  });
});

describe("services content", () => {
  it("covers every service slug with at least three offerings and a quote message", async () => {
    const { serviceSlugs } = await import("@/lib/service-meta");
    for (const language of ["fr", "en"] as const) {
      for (const slug of serviceSlugs) {
        const service = servicesContent[language].services[slug];
        expect(service.offerings.length).toBeGreaterThanOrEqual(3);
        for (const offering of service.offerings) {
          expect(offering.quoteMessage.trim()).not.toBe("");
          expect(offering.emoji.trim()).not.toBe("");
          expect(offering.chips.length).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("legal content", () => {
  it("documents what the site really uses in both languages", () => {
    for (const language of ["fr", "en"] as const) {
      const privacyText = collectTexts(legalContent[language].privacy).join(" ");
      for (const provider of ["Vercel", "Formspree", "Calendly", "WhatsApp"]) {
        expect(privacyText).toContain(provider);
      }
      expect(privacyText).toContain("Zoubeiribrahima@gmail.com");
    }
  });

  it("gives every section a title and at least one paragraph", () => {
    for (const language of ["fr", "en"] as const) {
      for (const document of [legalContent[language].privacy, legalContent[language].terms]) {
        expect(document.sections.length).toBeGreaterThanOrEqual(6);
        for (const section of document.sections) {
          expect(section.title.trim()).not.toBe("");
          expect(section.paragraphs.length).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("skills stack from the CV", () => {
  const expectedStackItems = [
    "JavaScript", "Python", "PHP", "Java", "SQL",
    "React", "Tailwind CSS",
    "Node.js", "Django", "Laravel",
    "PostgreSQL", "Supabase", "MySQL",
    "Git", "GitHub", "Claude Code", "VS Code", "Warp",
  ];

  it("lists every language, framework, database and tool of the CV in both languages", () => {
    for (const language of ["fr", "en"] as const) {
      const items = skillsContent[language].stack.groups.flatMap((group) => group.items);
      for (const expected of expectedStackItems) {
        expect(items, `${language}: ${expected}`).toContain(expected);
      }
    }
  });

  it("groups the stack into languages, frontend, backend, databases, tools and methodologies", () => {
    for (const language of ["fr", "en"] as const) {
      expect(skillsContent[language].stack.groups).toHaveLength(6);
    }
  });
});

describe("experience content follows the CV", () => {
  const findExperience = (language: "fr" | "en", company: string) =>
    experienceContent[language].experiences.find((item) => item.company === company);

  it("marks the HooYia internship as finished", () => {
    for (const language of ["fr", "en"] as const) {
      expect(findExperience(language, "HooYia")?.isCurrent, `${language} HooYia`).toBe(false);
    }
  });

  it("does not list Snapfolioo as a job: it is an open source project", () => {
    for (const language of ["fr", "en"] as const) {
      expect(findExperience(language, "Snapfolioo"), `${language} Snapfolioo`).toBeUndefined();
    }
  });

  it("states the three month duration of the HooYia internship", () => {
    for (const language of ["fr", "en"] as const) {
      const period = findExperience(language, "HooYia")?.period ?? "";
      expect(period).toMatch(/3/);
      expect(period).not.toMatch(/présent|present/i);
    }
  });

  it("lists the ongoing Smart Group Sénégal internship first, located in Dakar", () => {
    for (const language of ["fr", "en"] as const) {
      const [latestExperience] = experienceContent[language].experiences;
      expect(latestExperience.company, `${language} company`).toBe("Smart Group Sénégal");
      expect(latestExperience.isCurrent, `${language} current`).toBe(true);
      expect(latestExperience.location, `${language} location`).toContain("Dakar");
      expect(latestExperience.period, `${language} period`).toMatch(/2026/);
      expect(latestExperience.description, `${language} description`).toMatch(/SaaS/);
    }
  });

  it("lists the ongoing Master in Data Science and AI first, started in 2026 and not finished", () => {
    for (const language of ["fr", "en"] as const) {
      const [latestDegree] = experienceContent[language].education;
      expect(latestDegree.degree, `${language} degree`).toMatch(/Master/);
      expect(latestDegree.degree, `${language} degree subject`).toMatch(/Data Science/);
      expect(latestDegree.degree, `${language} degree subject`).toMatch(/Intelligence|Artificial/);
      expect(latestDegree.school, `${language} school`).toMatch(/ISI/);
      expect(latestDegree.school, `${language} school`).toContain("Dakar");
      expect(latestDegree.period, `${language} period`).toMatch(/^2026 — (en cours|ongoing)$/);
    }
  });

  it("does not present the bachelor's degree as ongoing once the Master has started", () => {
    for (const language of ["fr", "en"] as const) {
      const bachelor = experienceContent[language].education.find((item) => /IAGE/.test(item.degree));
      expect(bachelor?.period, `${language} bachelor`).toBe("2023 — 2026");
    }
  });

  it("lists the career-ops open source contribution as a current remote activity, after the Smart Group internship", () => {
    for (const language of ["fr", "en"] as const) {
      const experiences = experienceContent[language].experiences;
      const careerOps = experiences.find((item) => item.company.startsWith("career-ops"));
      expect(careerOps, `${language} career-ops`).toBeDefined();
      expect(experiences.indexOf(careerOps!), `${language} order`).toBe(1);
      expect(careerOps?.isCurrent, `${language} current`).toBe(true);
      expect(careerOps?.period, `${language} period`).toMatch(/2026/);
      expect(careerOps?.location, `${language} location`).toMatch(/distance|Remote/i);
      expect(careerOps?.description, `${language} description`).toMatch(/85/);
      expect(careerOps?.description, `${language} description`).toMatch(/Senjob/);
      expect(careerOps?.description, `${language} description`).toMatch(/MyCareersFuture/);
    }
  });

  it("describes Snapfolioo as an open source project with its authentication and storage", () => {
    for (const language of ["fr", "en"] as const) {
      const snapfolioo = projectsContent[language].projects.find((project) => project.title === "Snapfolioo");
      expect(snapfolioo?.status, `${language} status`).toBe("Open source");
      expect(snapfolioo?.description, `${language} description`).toContain("Google");
      expect(snapfolioo?.description, `${language} description`).toContain("Supabase");
    }
  });
});

describe("location follows the CV", () => {
  it("names Dakar in the hero, the footer and the contact section", () => {
    for (const language of ["fr", "en"] as const) {
      expect(landingContent[language].hero.location, `${language} hero`).toContain("Dakar");
      expect(landingContent[language].footer.location, `${language} footer`).toContain("Dakar");
      expect(contactContent[language].locationValue, `${language} contact`).toContain("Dakar");
    }
  });
});

describe("page metadata", () => {
  const pageKeys = ["home", "services", "skills", "projects", "experience", "certifications", "faq", "contact", "blog"] as const;

  it("describes every page with a title and a search-friendly description", () => {
    for (const language of ["fr", "en"] as const) {
      for (const key of pageKeys) {
        const meta = pageContent[language][key];
        expect(meta.title.trim(), `${language} ${key} title`).not.toBe("");
        expect(meta.description.length, `${language} ${key} description`).toBeGreaterThan(60);
        expect(meta.description.length, `${language} ${key} description`).toBeLessThanOrEqual(170);
      }
    }
  });

  it("gives every home teaser a title, a description and a link label", () => {
    for (const language of ["fr", "en"] as const) {
      for (const teaser of Object.values(pageContent[language].teasers)) {
        expect(teaser.title.trim()).not.toBe("");
        expect(teaser.description.trim()).not.toBe("");
        expect(teaser.linkLabel.trim()).not.toBe("");
      }
    }
  });
});

