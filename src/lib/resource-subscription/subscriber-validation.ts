import { z } from "zod";

// Validation of the resource access form, shared by the browser (immediate feedback) and the serverless
// function api/resources/subscribe.ts (the real check). Relative imports only: the function bundler does
// not resolve the "@/" alias.

export const MAXIMUM_FIRST_NAME_LENGTH = 60;
const MAXIMUM_EMAIL_LENGTH = 254;

export type SubscriberLanguage = "fr" | "en";

export interface SubscriberMessages {
  invalidFirstName: string;
  invalidEmail: string;
  disposableEmail: string;
  unknownEmailDomain: string;
  unknownResource: string;
  unexpected: string;
  /** The domain looks like a typo of a common one: asks if the visitor meant the corrected address. */
  emailCorrection: (correctedAddress: string) => string;
}

export const SUBSCRIBER_MESSAGES_BY_LANGUAGE: Readonly<Record<SubscriberLanguage, SubscriberMessages>> = {
  fr: {
    invalidFirstName: "Indique ton prénom, en lettres.",
    invalidEmail: "Cette adresse e-mail n'est pas valide.",
    disposableEmail: "Les adresses e-mail temporaires ne sont pas acceptées. Utilise ton adresse habituelle.",
    unknownEmailDomain: "Ce domaine ne reçoit pas d'e-mails. Vérifie l'adresse.",
    unknownResource: "Cette ressource n'existe pas.",
    unexpected: "L'inscription n'a pas abouti. Réessaie dans un instant.",
    emailCorrection: (correctedAddress) => `Tu voulais sans doute écrire ${correctedAddress} ?`,
  },
  en: {
    invalidFirstName: "Enter your first name, using letters.",
    invalidEmail: "This email address is not valid.",
    disposableEmail: "Temporary email addresses are not accepted. Use your usual address.",
    unknownEmailDomain: "This domain does not receive emails. Check the address.",
    unknownResource: "This resource does not exist.",
    unexpected: "The sign-up did not go through. Try again in a moment.",
    emailCorrection: (correctedAddress) => `Did you mean ${correctedAddress}?`,
  },
};

/** French messages: the default of the server and of the existing callers. */
export const SUBSCRIBER_MESSAGES = SUBSCRIBER_MESSAGES_BY_LANGUAGE.fr;

export function readSubscriberLanguage(rawBody: unknown): SubscriberLanguage {
  const language = typeof rawBody === "object" && rawBody !== null && "language" in rawBody ? rawBody.language : null;
  return language === "en" ? "en" : "fr";
}

// Temporary inbox services. Not exhaustive: the domain check on the server stops invented domains.
const DISPOSABLE_EMAIL_DOMAINS: ReadonlySet<string> = new Set([
  "10minutemail.com",
  "burnermail.io",
  "discard.email",
  "dispostable.com",
  "emailondeck.com",
  "fakeinbox.com",
  "getnada.com",
  "guerrillamail.com",
  "guerrillamail.net",
  "jetable.org",
  "mailinator.com",
  "maildrop.cc",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "mytemp.email",
  "sharklasers.com",
  "spamgourmet.com",
  "temp-mail.org",
  "tempail.com",
  "tempmail.com",
  "tempr.email",
  "throwawaymail.com",
  "trashmail.com",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
]);

// Frequent typos of the most used mailbox domains.
const EMAIL_DOMAIN_CORRECTIONS: Readonly<Record<string, string>> = {
  "gmial.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gnail.com": "gmail.com",
  "hotmial.com": "hotmail.com",
  "hotmial.fr": "hotmail.fr",
  "hotmal.com": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.co": "outlook.com",
  "yahooo.com": "yahoo.com",
  "yahooo.fr": "yahoo.fr",
  "yaho.fr": "yahoo.fr",
  "icloud.co": "icloud.com",
};

export function readEmailDomain(email: string): string {
  return email.slice(email.lastIndexOf("@") + 1).toLowerCase();
}

export function isDisposableEmailDomain(domain: string): boolean {
  return [...DISPOSABLE_EMAIL_DOMAINS].some((disposable) => domain === disposable || domain.endsWith(`.${disposable}`));
}

export function findEmailDomainCorrection(domain: string): string | null {
  return EMAIL_DOMAIN_CORRECTIONS[domain] ?? null;
}

export function createSubscriberSchema(language: SubscriberLanguage) {
  const messages = SUBSCRIBER_MESSAGES_BY_LANGUAGE[language];
  const emailSchema = z
    .string()
    .trim()
    .toLowerCase()
    .max(MAXIMUM_EMAIL_LENGTH, messages.invalidEmail)
    .email(messages.invalidEmail)
    .superRefine((email, context) => {
      const domain = readEmailDomain(email);
      const correction = findEmailDomainCorrection(domain);
      if (correction) {
        const correctedAddress = `${email.slice(0, email.lastIndexOf("@"))}@${correction}`;
        context.addIssue({ code: z.ZodIssueCode.custom, message: messages.emailCorrection(correctedAddress) });
      } else if (isDisposableEmailDomain(domain)) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: messages.disposableEmail });
      }
    });

  return z.object({
    firstName: z
      .string()
      .trim()
      .min(1, messages.invalidFirstName)
      .max(MAXIMUM_FIRST_NAME_LENGTH, messages.invalidFirstName)
      .regex(/^\p{L}[\p{L}\p{M}' -]*$/u, messages.invalidFirstName),
    email: emailSchema,
    resourceSlug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, messages.unknownResource),
  });
}

/** French schema: the default of the server and of the existing callers. */
export const subscriberSchema = createSubscriberSchema("fr");

export type Subscriber = z.infer<typeof subscriberSchema>;
