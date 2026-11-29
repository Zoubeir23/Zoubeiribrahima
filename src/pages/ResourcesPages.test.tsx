import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ConsentProvider from "@/components/consent/ConsentProvider";
import { resourceBrandLogos } from "@/data/resourceBrandLogos";
import { findResourceGuidePreview } from "@/data/resourceGuidePreview";
import { resourceGuides } from "@/data/resourceGuides";
import { LanguageProvider } from "@/hooks/useLanguage";
import { filterResourceGuides } from "@/lib/resource-guide-search";

const accessState = { state: "locked" as "locked" | "unlocked", unlock: vi.fn() };
vi.mock("@/hooks/useResourceAccess", () => ({ useResourceAccess: () => accessState }));
vi.mock("@/data/resourceGuideText", () => ({
  loadResourceGuideText: async () => "## Présentation\n\nTexte de présentation.\n\n## Installer\n\n```bash\nnpx exemple\n```\n",
}));

const { default: ResourcesPage } = await import("@/pages/ResourcesPage");
const { default: ResourceGuidePage } = await import("@/pages/ResourceGuidePage");

const renderAt = (path: string) =>
  render(
    <LanguageProvider>
      <ConsentProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/ressources" element={<ResourcesPage />} />
            <Route path="/ressources/:slug" element={<ResourceGuidePage />} />
          </Routes>
        </MemoryRouter>
      </ConsentProvider>
    </LanguageProvider>,
  );

const firstGuide = resourceGuides[0];

describe("page Ressources", () => {
  it("liste chaque ressource avec un lien vers son guide", () => {
    renderAt("/ressources");
    expect(screen.getByRole("heading", { level: 1, name: "Ressources" })).toBeInTheDocument();
    const main = screen.getByRole("main");
    resourceGuides.forEach((guide) => {
      expect(within(main).getByRole("link", { name: new RegExp(guide.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) })).toHaveAttribute(
        "href",
        `/ressources/${guide.slug}`,
      );
    });
  });
});

describe("recherche dans les ressources", () => {
  const searchBox = () => screen.getByRole("searchbox", { name: /rechercher une ressource/i });
  const listedGuideHrefs = () =>
    within(screen.getByRole("main"))
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href) => href?.startsWith("/ressources/"));

  it("montre toutes les ressources tant que rien n'est tapé", () => {
    renderAt("/ressources");
    expect(searchBox()).toHaveValue("");
    expect(listedGuideHrefs()).toEqual(expect.arrayContaining(resourceGuides.map((guide) => `/ressources/${guide.slug}`)));
    expect(listedGuideHrefs()).toHaveLength(resourceGuides.length);
  });

  it("ne garde que les ressources qui correspondent aux mots tapés, et annonce le nombre", () => {
    renderAt("/ressources");
    fireEvent.change(searchBox(), { target: { value: "sécurité" } });
    const readPublicText = (guide: (typeof resourceGuides)[number]) => {
      const preview = findResourceGuidePreview(guide.slug);
      return preview ? `${preview.previewMarkdown} ${preview.lockedSectionTitles.join(" ")}` : "";
    };
    const expectedHrefs = filterResourceGuides(resourceGuides, "sécurité", readPublicText).map(
      (guide) => `/ressources/${guide.slug}`,
    );
    expect(expectedHrefs.length).toBeGreaterThan(0);
    expect(expectedHrefs.length).toBeLessThan(resourceGuides.length);
    expect(listedGuideHrefs()).toEqual(expectedHrefs);
    expect(screen.getByRole("status")).toHaveTextContent(String(expectedHrefs.length));
  });

  it("trouve le guide frontend avec le mot « responsive », absent de son titre", () => {
    renderAt("/ressources");
    fireEvent.change(searchBox(), { target: { value: "responsive" } });
    expect(listedGuideHrefs()).toContain("/ressources/frontend-design-et-medias-claude-code-ecc");
  });

  it("dit quand rien ne correspond et permet d'effacer la recherche", () => {
    renderAt("/ressources");
    fireEvent.change(searchBox(), { target: { value: "zzzzintrouvable" } });
    expect(screen.getByText(/aucune ressource ne correspond/i)).toBeInTheDocument();
    expect(listedGuideHrefs).toThrow();
    fireEvent.click(screen.getByRole("button", { name: /effacer la recherche/i }));
    expect(searchBox()).toHaveValue("");
    expect(screen.queryByText(/aucune ressource ne correspond/i)).not.toBeInTheDocument();
    expect(listedGuideHrefs()).toHaveLength(resourceGuides.length);
  });
});

describe("logos des ressources", () => {
  it("montre sur chaque carte le logo de la marque concernée", () => {
    renderAt("/ressources");
    const main = screen.getByRole("main");
    resourceGuides.forEach((guide) => {
      const card = within(main).getByRole("link", { name: new RegExp(guide.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) });
      const logoSources = [...card.querySelectorAll("img")].map((image) => image.getAttribute("src"));
      expect(logoSources, guide.slug).toEqual(guide.brands.map((brand) => resourceBrandLogos[brand].path));
    });
  });

  it("montre les logos en tête du guide", () => {
    renderAt(`/ressources/${firstGuide.slug}`);
    const logoSources = [...screen.getByRole("main").querySelectorAll("img")].map((image) => image.getAttribute("src"));
    expect(logoSources).toEqual(firstGuide.brands.map((brand) => resourceBrandLogos[brand].path));
  });

  it("précise que les logos appartiennent à leurs propriétaires", () => {
    renderAt("/ressources");
    expect(screen.getByText(/logos appartiennent à leurs propriétaires/i)).toBeInTheDocument();
  });
});

describe("page d'une ressource", () => {
  beforeEach(() => {
    accessState.state = "locked";
  });
  afterEach(() => {
    document.head.querySelector('meta[name="robots"]')?.remove();
  });

  it("montre le titre, la source et le formulaire tant que l'accès n'est pas débloqué, sans le texte", () => {
    renderAt(`/ressources/${firstGuide.slug}`);
    expect(screen.getByRole("heading", { level: 1, name: firstGuide.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Source/ })).toHaveAttribute("href", firstGuide.sourceUrl);
    expect(screen.getByLabelText("Prénom")).toBeInTheDocument();
    expect(screen.queryByText("npx exemple")).not.toBeInTheDocument();
  });

  it("montre l'extrait public et le plan de la suite avant le formulaire", () => {
    const preview = findResourceGuidePreview(firstGuide.slug)!;
    renderAt(`/ressources/${firstGuide.slug}`);
    const firstPreviewHeading = preview.previewMarkdown.match(/^## +(.+)$/m)![1];
    expect(screen.getByRole("heading", { level: 2, name: firstPreviewHeading })).toBeInTheDocument();
    const outline = screen.getByRole("list", { name: "Dans la suite du guide" });
    expect(within(outline).getAllByRole("listitem").map((item) => item.textContent)).toEqual(preview.lockedSectionTitles);
    expect(screen.getByRole("heading", { level: 2, name: "Débloque la suite du guide" })).toBeInTheDocument();
  });

  it("prévient que le formulaire sera redemandé si le visiteur quitte la page puis revient", () => {
    renderAt(`/ressources/${firstGuide.slug}`);
    expect(screen.getAllByText(/le formulaire te sera redemandé/i).length).toBeGreaterThan(0);
  });

  it("précise que chaque guide se débloque séparément", () => {
    renderAt(`/ressources/${firstGuide.slug}`);
    expect(screen.getAllByText(/Chaque guide se débloque séparément/).length).toBeGreaterThan(0);
  });

  it("affiche la suite du guide, sans répéter l'extrait, une fois l'accès débloqué", async () => {
    accessState.state = "unlocked";
    renderAt(`/ressources/${firstGuide.slug}`);
    expect(await screen.findByText("npx exemple")).toBeInTheDocument();
    expect(screen.queryByText("Texte de présentation.")).not.toBeInTheDocument();
    expect(screen.queryByRole("list", { name: "Dans la suite du guide" })).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Prénom")).not.toBeInTheDocument();
  });

  it("dit qu'une ressource inconnue est introuvable et l'exclut des moteurs", () => {
    renderAt("/ressources/inconnue");
    expect(screen.getByRole("heading", { level: 1, name: "Ressource introuvable" })).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, follow");
  });
});
