import { site } from "../data/site";

export type LeadResult = "sent" | "mailto";

/**
 * Delivers a contact message or lead.
 * With VITE_CONTACT_ENDPOINT set it POSTs JSON there; otherwise it opens the
 * visitor's mail app addressed to the support email.
 */
export const sendLead = async (
  subject: string,
  fields: Record<string, string>,
): Promise<LeadResult> => {
  if (!site.contactEndpoint) {
    const body = Object.entries(fields)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return "mailto";
  }

  const response = await fetch(site.contactEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, ...fields }),
  });
  if (!response.ok) throw new Error(`Lead request failed: ${response.status}`);
  return "sent";
};
