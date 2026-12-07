import type { ContentSectionKey } from "@/lib/schemas/content";
import { leadServiceLabels } from "@/lib/schemas/submission";

/**
 * Field definitions that drive the generic admin form (`SchemaForm`).
 * One entry per editable thing: text, long text, markdown, image, list, ...
 */

export type FieldConfig =
  | { key: string; label: string; kind: "text"; placeholder?: string; hint?: string; width?: "half" }
  | { key: string; label: string; kind: "textarea"; rows?: number; hint?: string }
  | { key: string; label: string; kind: "markdown"; hint?: string }
  | { key: string; label: string; kind: "image"; folder?: string; hint?: string }
  | { key: string; label: string; kind: "select"; options: { value: string; label: string }[]; hint?: string }
  | { key: string; label: string; kind: "icon"; hint?: string }
  | { key: string; label: string; kind: "switch"; hint?: string }
  | { key: string; label: string; kind: "number"; min?: number; hint?: string }
  | { key: string; label: string; kind: "tags"; hint?: string }
  | { key: string; label: string; kind: "list"; itemLabel: string; fields: FieldConfig[]; hint?: string };

export type SectionConfig = {
  title: string;
  description: string;
  fields: FieldConfig[];
  /** True when the section value is an array (wrapped as `{ items: [...] }` in the form). */
  isList?: boolean;
  /** Marks content that is sample data the owner should replace. */
  sample?: boolean;
};

export const LIST_KEY = "items";

const accentOptions = [
  { value: "navy", label: "Navy (Divorce blue)" },
  { value: "sky", label: "Sky blue" },
  { value: "lime", label: "Lime green" },
  { value: "sun", label: "Yellow" },
];

const text = (key: string, label: string, extra: Partial<Extract<FieldConfig, { kind: "text" }>> = {}): FieldConfig => ({
  key,
  label,
  kind: "text",
  ...extra,
});

const longText = (key: string, label: string, hint?: string): FieldConfig => ({ key, label, kind: "textarea", rows: 3, hint });

const iconItemFields = (): FieldConfig[] => [
  { key: "icon", label: "Icon", kind: "icon" },
  text("title", "Title"),
  longText("description", "Description"),
];

export const contentSectionConfig: Record<ContentSectionKey, SectionConfig> = {
  brand: {
    title: "Brand & contact",
    description: "Your name, logo and contact details. They appear in the header, footer, contact page and emails.",
    fields: [
      text("name", "Site name", { width: "half" }),
      text("tagline", "Tagline", { width: "half", placeholder: "Legal paperwork, made simple." }),
      {
        key: "logo",
        label: "Logo",
        kind: "image",
        hint: "A transparent PNG about 200px wide looks best. It sits on a white bar.",
      },
      text("phone", "Phone", { width: "half" }),
      text("email", "Email address", { width: "half" }),
      text("address", "Address"),
      text("hours", "Opening hours", { width: "half", placeholder: "Mon–Fri, 9:00 AM – 6:00 PM ET" }),
      text("facebook", "Facebook URL", { width: "half" }),
      text("instagram", "Instagram URL", { width: "half" }),
      text("twitter", "X / Twitter URL", { width: "half" }),
      text("linkedin", "LinkedIn URL", { width: "half" }),
    ],
  },
  hero: {
    title: "Homepage hero",
    description: "The first screen visitors see: headline, text, buttons and photo.",
    fields: [
      text("eyebrow", "Small label above the title", { placeholder: "Divorce · Immigration · Bankruptcy" }),
      text("title", "Title (first part)", { width: "half" }),
      text("titleAccent", "Title (green part)", { width: "half" }),
      longText("description", "Intro text"),
      text("primaryCta.label", "Primary button text", { width: "half" }),
      text("primaryCta.href", "Primary button link", { width: "half", placeholder: "/contact" }),
      text("secondaryCta.label", "Secondary button text", { width: "half" }),
      text("secondaryCta.href", "Secondary button link", { width: "half", placeholder: "#services" }),
      { key: "image", label: "Main photo", kind: "image" },
      text("imageAlt", "Photo description (for accessibility and Google Images)"),
      { key: "badges", label: "Trust points under the buttons", kind: "tags", hint: "The first item is also shown as a card on the photo." },
    ],
  },
  stats: {
    title: "Key figures",
    description: "The row of figures directly under the hero.",
    isList: true,
    sample: true,
    fields: [
      {
        key: LIST_KEY,
        label: "Figures",
        kind: "list",
        itemLabel: "Figure",
        hint: "The first figure is also shown on the hero photo. Four figures fit the row best.",
        fields: [text("value", "Figure", { placeholder: "100%" }), text("label", "Label", { placeholder: "Online, start to finish" })],
      },
    ],
  },
  steps: {
    title: "How it works",
    description: "The three-step explanation on the homepage.",
    fields: [
      text("title", "Section title"),
      longText("description", "Section text"),
      { key: "image", label: "Photo", kind: "image" },
      text("imageAlt", "Photo description"),
      { key: "items", label: "Steps", kind: "list", itemLabel: "Step", fields: iconItemFields() },
    ],
  },
  whyUs: {
    title: "Why choose us",
    description: "Benefit cards on the dark blue band of the homepage.",
    fields: [
      text("title", "Section title"),
      longText("description", "Section text"),
      { key: "items", label: "Benefits", kind: "list", itemLabel: "Benefit", fields: iconItemFields() },
    ],
  },
  testimonials: {
    title: "Testimonials",
    description: "Client quotes on the homepage.",
    sample: true,
    fields: [
      text("title", "Section title"),
      longText("description", "Section text"),
      {
        key: "items",
        label: "Testimonials",
        kind: "list",
        itemLabel: "Testimonial",
        hint: "Sample content: replace the quotes, names and photos with real client reviews you have permission to use.",
        fields: [
          { key: "quote", label: "Quote", kind: "textarea", rows: 4 },
          text("name", "Name", { width: "half" }),
          text("location", "City / state", { width: "half" }),
          text("service", "Service used", { width: "half", placeholder: "Divorce" }),
          { key: "avatar", label: "Photo", kind: "image", folder: "people", hint: "Square photo, at least 200×200." },
          { key: "rating", label: "Rating (1–5)", kind: "number", min: 1 },
        ],
      },
    ],
  },
  faq: {
    title: "FAQ",
    description: "Frequently asked questions on the homepage.",
    fields: [
      text("title", "Section title"),
      longText("description", "Section text"),
      {
        key: "items",
        label: "Questions",
        kind: "list",
        itemLabel: "Question",
        fields: [text("question", "Question"), { key: "answer", label: "Answer", kind: "textarea", rows: 4 }],
      },
    ],
  },
  cta: {
    title: "Call to action",
    description: "The blue banner above the footer.",
    fields: [
      text("title", "Title"),
      longText("description", "Text"),
      text("buttonLabel", "Button text", { width: "half" }),
      text("buttonHref", "Button link", { width: "half", placeholder: "/contact" }),
      text("note", "Small note under the buttons", { placeholder: "No obligation. Free consultation." }),
    ],
  },
  about: {
    title: "About page",
    description: "Your story, mission and values.",
    fields: [
      text("title", "Page title (first part)", { width: "half" }),
      text("titleAccent", "Page title (green part)", { width: "half" }),
      { key: "intro", label: "Introduction", kind: "markdown" },
      { key: "image", label: "Main photo", kind: "image" },
      text("imageAlt", "Photo description"),
      text("missionTitle", "Mission heading"),
      { key: "mission", label: "Mission", kind: "markdown" },
      { key: "secondaryImage", label: "Wide photo (shown under the values)", kind: "image" },
      text("secondaryImageAlt", "Wide photo description"),
      text("valuesTitle", "Values heading"),
      { key: "values", label: "Values", kind: "list", itemLabel: "Value", fields: iconItemFields() },
    ],
  },
  contact: {
    title: "Contact page",
    description: "Heading and text of the contact page. The form itself always saves to Submissions.",
    fields: [
      text("title", "Page title"),
      longText("description", "Page text"),
      text("responseTime", "Reply promise shown on the contact page"),
    ],
  },
  seo: {
    title: "SEO",
    description: "How the homepage looks in Google and when the link is shared.",
    fields: [
      text("title", "Page title", { hint: "About 60 characters." }),
      { key: "description", label: "Meta description", kind: "textarea", rows: 3, hint: "About 155 characters." },
      { key: "ogImage", label: "Share image", kind: "image", hint: "1200×630 px, shown on Facebook, WhatsApp and X." },
    ],
  },
  legal: {
    title: "Legal disclaimer",
    description: "Shown in the footer and on the Terms page.",
    fields: [{ key: "disclaimer", label: "Disclaimer", kind: "textarea", rows: 6 }],
  },
};

export const contentSectionOrder: ContentSectionKey[] = [
  "hero",
  "brand",
  "stats",
  "steps",
  "whyUs",
  "testimonials",
  "faq",
  "cta",
  "about",
  "contact",
  "seo",
  "legal",
];

export const serviceFields: FieldConfig[] = [
  text("title", "Title", { width: "half" }),
  {
    key: "slug",
    label: "URL slug",
    kind: "text",
    width: "half",
    placeholder: "divorce",
    hint: "Lowercase letters and hyphens. Changing it breaks links to the old address.",
  },
  { key: "isActive", label: "Visible on the website", kind: "switch" },
  { key: "accent", label: "Accent colour", kind: "select", options: accentOptions, hint: "Used for the icon and links of this service." },
  { key: "icon", label: "Icon", kind: "icon" },
  { key: "sortOrder", label: "Sort order", kind: "number", min: 0, hint: "Lower numbers come first." },
  longText("tagline", "Tagline"),
  longText("summary", "Short description (service card)"),
  text("price", "Price label", { width: "half", placeholder: "From $299" }),
  text("timeline", "Timeline label", { width: "half", placeholder: "Ready in 3–5 business days" }),
  { key: "image", label: "Photo", kind: "image", folder: "services", hint: "Landscape, at least 1200px wide." },
  text("imageAlt", "Photo description"),
  { key: "description", label: "Full description", kind: "markdown" },
  { key: "features", label: "What is included", kind: "tags", hint: "One line per item. The first three appear on the homepage card." },
  {
    key: "steps",
    label: "Process steps",
    kind: "list",
    itemLabel: "Step",
    fields: [text("title", "Step title"), longText("description", "Step text")],
  },
  { key: "requirements", label: "Documents the client needs", kind: "tags" },
  {
    key: "faqs",
    label: "Questions and answers",
    kind: "list",
    itemLabel: "Question",
    fields: [text("question", "Question"), { key: "answer", label: "Answer", kind: "textarea", rows: 4 }],
  },
  { key: "metaDescription", label: "Google description", kind: "textarea", rows: 2, hint: "About 155 characters." },
];

export const categoryOptions = [
  { value: "Divorce", label: "Divorce" },
  { value: "Immigration", label: "Immigration" },
  { value: "Bankruptcy", label: "Bankruptcy" },
  { value: "General", label: "General" },
];

export const serviceFilterOptions = Object.entries(leadServiceLabels).map(([value, label]) => ({ value, label }));
