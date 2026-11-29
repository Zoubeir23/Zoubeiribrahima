import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

const submitResourceSubscription = vi.fn();
vi.mock("@/lib/resource-subscription/submit-resource-subscription", () => ({
  submitResourceSubscription: (input: unknown) => submitResourceSubscription(input),
}));

import ResourceAccessForm from "@/components/resources/ResourceAccessForm";
import { LanguageProvider } from "@/hooks/useLanguage";

function renderForm(onUnlocked = vi.fn()) {
  render(
    <LanguageProvider>
      <MemoryRouter>
        <ResourceAccessForm resourceSlug="claude-seo-audit-de-site" onUnlocked={onUnlocked} />
      </MemoryRouter>
    </LanguageProvider>,
  );
  return onUnlocked;
}

function fill(firstName: string, email: string) {
  fireEvent.change(screen.getByLabelText("Prénom"), { target: { value: firstName } });
  fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: "Débloquer ce guide" }));
}

describe("formulaire d'accès aux ressources en anglais", () => {
  beforeEach(() => {
    submitResourceSubscription.mockReset();
    window.localStorage.clear();
    window.localStorage.setItem("language", "en");
  });

  it("affiche le formulaire, les erreurs et la langue envoyée au serveur en anglais", async () => {
    submitResourceSubscription.mockResolvedValue({ success: true });
    const onUnlocked = renderForm();
    expect(screen.getByLabelText("First name")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "privacy policy" })).toHaveAttribute("href", "/privacy");
    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Awa" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "awa@gmial.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Unlock this guide" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Did you mean awa@gmail.com?");
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "awa@gmail.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Unlock this guide" }));
    await waitFor(() => expect(onUnlocked).toHaveBeenCalledWith("Awa"));
    expect(submitResourceSubscription).toHaveBeenCalledWith(expect.objectContaining({ language: "en" }));
  });
});

describe("formulaire d'accès aux ressources", () => {
  beforeEach(() => {
    submitResourceSubscription.mockReset();
    window.localStorage.clear();
  });

  it("débloque après la confirmation du serveur", async () => {
    submitResourceSubscription.mockResolvedValue({ success: true });
    const onUnlocked = renderForm();
    fill(" Awa ", "Awa@Gmail.com");
    await waitFor(() => expect(onUnlocked).toHaveBeenCalledWith("Awa"));
    expect(submitResourceSubscription).toHaveBeenCalledWith({
      firstName: "Awa",
      email: "awa@gmail.com",
      resourceSlug: "claude-seo-audit-de-site",
      website: "",
      language: "fr",
    });
  });

  it("envoie la saisie au serveur à chaque visite : c'est lui qui connaît les e-mails déjà enregistrés", async () => {
    submitResourceSubscription.mockResolvedValue({ success: true });
    const firstVisit = renderForm();
    fill("Awa", "awa@gmail.com");
    await waitFor(() => expect(firstVisit).toHaveBeenCalledTimes(1));
    cleanup();

    const secondVisit = renderForm();
    fill("Awa", "awa@gmail.com");
    await waitFor(() => expect(secondVisit).toHaveBeenCalledWith("Awa"));
    expect(submitResourceSubscription).toHaveBeenCalledTimes(2);
    // Only the language choice is stored: never the access to a guide, nor the email.
    expect(window.localStorage.getItem("language")).toBe("fr");
    expect(window.localStorage.getItem("resourceLibraryAccess")).toBeNull();
    expect(window.localStorage.getItem("registeredResourceEmails")).toBeNull();
  });

  it("signale une faute de frappe sans appeler le serveur", () => {
    renderForm();
    fill("Awa", "awa@gmial.com");
    expect(screen.getByRole("alert")).toHaveTextContent("Tu voulais sans doute écrire awa@gmail.com ?");
    expect(screen.getByLabelText("E-mail")).toHaveAttribute("aria-invalid", "true");
    expect(submitResourceSubscription).not.toHaveBeenCalled();
  });

  it("affiche le refus du serveur et garde la saisie", async () => {
    submitResourceSubscription.mockResolvedValue({ success: false, error: "Ce domaine ne reçoit pas d'e-mails. Vérifie l'adresse." });
    const onUnlocked = renderForm();
    fill("Awa", "awa@domaine-invente.com");
    expect(await screen.findByRole("alert")).toHaveTextContent("Ce domaine ne reçoit pas d'e-mails.");
    expect(screen.getByLabelText("E-mail")).toHaveValue("awa@domaine-invente.com");
    expect(onUnlocked).not.toHaveBeenCalled();
  });

  it("explique l'usage des données et mène à la politique de confidentialité", () => {
    renderForm();
    expect(screen.getByRole("link", { name: "politique de confidentialité" })).toHaveAttribute("href", "/privacy");
  });
});
