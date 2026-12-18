import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import HeroSection from "@/components/HeroSection";
import { LanguageProvider } from "@/hooks/useLanguage";
import { landingContent } from "@/lib/landing-content";

const renderHero = () =>
  render(
    <LanguageProvider>
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    </LanguageProvider>,
  );

describe("HeroSection", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("sends the primary action to the contact page", () => {
    renderHero();
    expect(screen.getByRole("link", { name: landingContent.fr.hero.primaryAction })).toHaveAttribute("href", "/contact");
  });

  it("sends the secondary action to the projects page", () => {
    renderHero();
    expect(screen.getByRole("link", { name: landingContent.fr.hero.secondaryAction })).toHaveAttribute("href", "/projects");
  });

  it("offers the CV as a discreet third action that downloads the PDF, never replacing the two main actions", () => {
    renderHero();
    const cvLink = screen.getByRole("link", { name: landingContent.fr.hero.cvAction });
    expect(cvLink).toHaveAttribute("href", "/CV.pdf");
    expect(cvLink).toHaveAttribute("download", "Zoubeir-Ibrahima-Amed-CV.pdf");
    expect(screen.getByRole("link", { name: landingContent.fr.hero.primaryAction })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: landingContent.fr.hero.secondaryAction })).toHaveAttribute("href", "/projects");
  });

  it("translates the CV action in English", () => {
    window.localStorage.setItem("language", "en");
    renderHero();
    const cvLink = screen.getByRole("link", { name: "Download my CV" });
    expect(cvLink).toHaveAttribute("href", "/CV-en.pdf");
    expect(cvLink).toHaveAttribute("download", "Zoubeir-Ibrahima-Amed-CV-EN.pdf");
  });

  it("shows the translated location", () => {
    renderHero();
    expect(screen.getByText(landingContent.fr.hero.location)).toBeInTheDocument();
  });
});
