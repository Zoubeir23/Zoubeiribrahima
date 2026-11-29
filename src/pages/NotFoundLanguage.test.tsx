import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/hooks/useLanguage";
import NotFound from "@/pages/NotFound";

const renderNotFound = () =>
  render(
    <LanguageProvider>
      <MemoryRouter initialEntries={["/page-inexistante"]}>
        <NotFound />
      </MemoryRouter>
    </LanguageProvider>,
  );

describe("page introuvable : choix de la langue", () => {
  afterEach(() => window.localStorage.clear());

  it("propose de passer en anglais depuis le français, puis de revenir en français", () => {
    renderNotFound();
    expect(screen.getByText("La page demandée est introuvable ou a été déplacée.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Passer en anglais" }));
    expect(screen.getByText("The page you asked for could not be found or has been moved.")).toBeInTheDocument();
    expect(window.localStorage.getItem("language")).toBe("en");

    fireEvent.click(screen.getByRole("button", { name: "Switch to French" }));
    expect(screen.getByText("La page demandée est introuvable ou a été déplacée.")).toBeInTheDocument();
  });
});
