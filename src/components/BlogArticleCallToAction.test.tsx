import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import BlogArticleCallToAction from "@/components/BlogArticleCallToAction";
import { LanguageProvider } from "@/hooks/useLanguage";

afterEach(() => window.localStorage.clear());

const renderCallToAction = (category?: string) =>
  render(
    <LanguageProvider>
      <MemoryRouter>
        <BlogArticleCallToAction category={category} />
      </MemoryRouter>
    </LanguageProvider>,
  );

describe("BlogArticleCallToAction", () => {
  it("speaks English when the site language is English", () => {
    window.localStorage.setItem("language", "en");
    renderCallToAction("saas");
    expect(screen.getByRole("heading", { level: 2, name: /project in mind/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Discover my SaaS development offer" })).toHaveAttribute("href", "/services/saas");
    expect(screen.queryByText(/projet/i)).not.toBeInTheDocument();
  });

  it.each([
    ["saas", "/services/saas"],
    ["python", "/services/web-applications"],
    ["devops", "/services/web-applications"],
    ["frontend", "/services/portfolio-websites"],
  ])("links a %s article to the matching service page", (category, servicePath) => {
    renderCallToAction(category);
    const serviceLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/services/"));
    expect(serviceLinks.map((link) => link.getAttribute("href"))).toEqual([servicePath]);
  });

  it("links only to the contact page when the category has no matching service", () => {
    renderCallToAction("ai");
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["/contact"]);
  });
});
