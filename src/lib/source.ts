import { leadServiceLabels, leadServices, type LeadService } from "@/lib/schemas/submission";

/** "contact-page" -> "Contact page", "service:divorce" -> "Divorce service page". */
export function describeSource(source: string): string {
  if (!source) return "Website";
  if (source.startsWith("service:")) {
    const service = source.slice("service:".length);
    return `${leadServiceLabels[service as LeadService] ?? service} service page`;
  }
  return source
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function isLeadService(value: string): value is LeadService {
  return (leadServices as readonly string[]).includes(value);
}

export function initialsOf(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "?";
}
