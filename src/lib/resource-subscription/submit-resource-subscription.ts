import { SUBSCRIBER_MESSAGES_BY_LANGUAGE, type SubscriberLanguage } from "./subscriber-validation";

// Sends the access form to the serverless function. A network failure becomes a clear message, never an exception.

export const RESOURCE_SUBSCRIPTION_ENDPOINT = "/api/resources/subscribe";

export interface ResourceSubscriptionInput {
  firstName: string;
  email: string;
  resourceSlug: string;
  website: string;
  /** Language of the visitor: the server answers its errors in it. French when absent. */
  language?: SubscriberLanguage;
}

export type ResourceSubscriptionResult = { success: true } | { success: false; error: string };

const readError = (body: unknown): string | null =>
  typeof body === "object" && body !== null && "error" in body && typeof body.error === "string" ? body.error : null;

export async function submitResourceSubscription(
  input: ResourceSubscriptionInput,
  fetchImplementation: typeof fetch = fetch,
): Promise<ResourceSubscriptionResult> {
  const messages = SUBSCRIBER_MESSAGES_BY_LANGUAGE[input.language ?? "fr"];
  try {
    const response = await fetchImplementation(RESOURCE_SUBSCRIPTION_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (response.ok) return { success: true };
    // A server failure or an unsupported request says nothing useful to the visitor: show the localized message.
    if (response.status >= 500 || response.status === 415) return { success: false, error: messages.unexpected };
    const body: unknown = await response.json().catch(() => null);
    return { success: false, error: readError(body) ?? messages.unexpected };
  } catch {
    return { success: false, error: messages.unexpected };
  }
}
