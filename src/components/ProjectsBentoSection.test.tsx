import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import ConsentProvider from "@/components/consent/ConsentProvider";
import ProjectsBentoSection from "@/components/ProjectsBentoSection";
import { LanguageProvider } from "@/hooks/useLanguage";
import { projectsContent } from "@/lib/projects-content";

const SNAPFOLIOO_REPOSITORY_URL = "https://github.com/Zoubeir23/SnapFolioo";
const SMART_HR_REPOSITORY_URL = "https://github.com/Zoubeir23/Smart-HR";
const LAUNCH_AND_FOUNDER_WORDING = /fondateur|founder|lead dev|en production|in production|produit lancé|product launched|vedette|featured/i;

const renderProjectsSection = () =>
  render(
    <LanguageProvider>
      <ConsentProvider>
        <MemoryRouter>
          <ProjectsBentoSection />
        </MemoryRouter>
      </ConsentProvider>
    </LanguageProvider>,
  );

describe("projects section", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("lists every project as a card of the same kind", () => {
    renderProjectsSection();
    for (const project of projectsContent.fr.projects) {
      expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    }
  });

  it("links Snapfolioo to its GitHub repository only, never to its former website", () => {
    renderProjectsSection();
    expect(screen.getAllByRole("link").filter((link) => link.getAttribute("href")?.includes("snapfolioo.com"))).toHaveLength(0);

    const snapfoliooCard = screen.getByRole("heading", { name: "Snapfolioo" }).closest("li");
    expect(snapfoliooCard).not.toBeNull();
    const snapfoliooLinks = within(snapfoliooCard as HTMLElement).getAllByRole("link");
    expect(snapfoliooLinks).toHaveLength(1);
    expect(snapfoliooLinks[0]).toHaveAttribute("href", SNAPFOLIOO_REPOSITORY_URL);
    expect(snapfoliooLinks[0]).toHaveAttribute("target", "_blank");
    expect(snapfoliooLinks[0]).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("links Smart-HR to its own public GitHub repository", () => {
    renderProjectsSection();
    const smartHrCard = screen.getByRole("heading", { name: "Smart-HR" }).closest("li");
    expect(smartHrCard).not.toBeNull();
    const smartHrLinks = within(smartHrCard as HTMLElement).getAllByRole("link");
    expect(smartHrLinks).toHaveLength(1);
    expect(smartHrLinks[0]).toHaveAttribute("href", SMART_HR_REPOSITORY_URL);
  });

  it.each(["fr", "en"] as const)("shows Smart-HR as open source, not as coming soon (%s)", (language) => {
    const smartHr = projectsContent[language].projects.find((project) => project.title === "Smart-HR");
    expect(smartHr?.status).toBe("Open source");
    expect(smartHr?.repositoryUrl).toBe(SMART_HR_REPOSITORY_URL);
  });

  it.each(["fr", "en"] as const)("shows Tchokos SARL as completed, with its code on the HooYia GitHub (%s)", (language) => {
    const tchokos = projectsContent[language].projects.find((project) => project.title.startsWith("Tchokos"));
    expect(tchokos?.status).toMatch(/^(Terminé|Completed)$/);
    expect(tchokos?.description).toMatch(/HooYia/);
    expect(tchokos?.repositoryUrl).toBeUndefined();
  });

  it.each(["fr", "en"] as const)("lists Postlyne as a project still in progress, without a repository link (%s)", (language) => {
    const postlyne = projectsContent[language].projects.find((project) => project.title === "Postlyne");
    expect(postlyne, "Postlyne").toBeDefined();
    expect(postlyne?.status).toMatch(/^(En cours|In progress)$/);
    expect(postlyne?.description).toMatch(/LinkedIn/);
    expect(postlyne?.description).toMatch(/MCP/);
    expect(postlyne?.repositoryUrl).toBeUndefined();
    expect(postlyne?.tags).toEqual(expect.arrayContaining(["Next.js", "TypeScript", "Supabase"]));
  });

  it.each(["fr", "en"] as const)("lists DocFlowAI as a prototype, without a repository link (%s)", (language) => {
    const docFlow = projectsContent[language].projects.find((project) => project.title === "DocFlowAI");
    expect(docFlow, "DocFlowAI").toBeDefined();
    expect(docFlow?.status).toBe("Prototype");
    expect(docFlow?.description).toMatch(/IA|AI/);
    expect(docFlow?.repositoryUrl).toBeUndefined();
    expect(docFlow?.tags).toEqual(expect.arrayContaining(["Next.js", "TypeScript", "Supabase"]));
  });

  it.each(["fr", "en"] as const)("no longer claims a founder role, a launch or a production service (%s)", (language) => {
    const everyProjectText = projectsContent[language].projects
      .map((project) => [project.title, project.status, project.description, project.linkLabel].join(" "))
      .join(" ");
    expect(everyProjectText).not.toMatch(LAUNCH_AND_FOUNDER_WORDING);
  });
});
