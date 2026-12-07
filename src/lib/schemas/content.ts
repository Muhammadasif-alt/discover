import { z } from "zod";

/**
 * Content schemas are the single source of truth for site content.
 * They type the default content, validate what comes out of Supabase,
 * and validate the admin forms on save.
 */

const text = z.string().default("");
const slug = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .max(96)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only");

export const serviceAccents = ["navy", "sky", "lime", "sun"] as const;
export type ServiceAccent = (typeof serviceAccents)[number];

export const linkSchema = z.object({
  label: z.string().default(""),
  href: z.string().default(""),
});

export const brandSchema = z.object({
  name: z.string().default("Divorce Starter"),
  tagline: text,
  logo: z.string().default("/brand/logo.png"),
  phone: text,
  email: text,
  address: text,
  hours: text,
  facebook: text,
  instagram: text,
  twitter: text,
  linkedin: text,
});

export const heroSchema = z.object({
  eyebrow: text,
  title: z.string().default("Legal paperwork,"),
  titleAccent: z.string().default("made simple."),
  description: text,
  primaryCta: linkSchema.default({ label: "Get started", href: "/contact" }),
  secondaryCta: linkSchema.default({ label: "Explore our services", href: "#services" }),
  image: z.string().default("/images/hero-main.webp"),
  imageAlt: text,
  badges: z.array(z.string()).default([]),
});

export const statSchema = z.object({
  value: z.string().default(""),
  label: z.string().default(""),
});

export const iconItemSchema = z.object({
  icon: z.string().default("check"),
  title: z.string().default(""),
  description: z.string().default(""),
});

export const stepsSchema = z.object({
  title: z.string().default("How it works"),
  description: text,
  image: z.string().default("/images/hero-celebrate.webp"),
  imageAlt: text,
  items: z.array(iconItemSchema).default([]),
});

export const whyUsSchema = z.object({
  title: z.string().default("Why people choose us"),
  description: text,
  items: z.array(iconItemSchema).default([]),
});

export const testimonialSchema = z.object({
  quote: z.string().default(""),
  name: z.string().default(""),
  location: text,
  service: text,
  avatar: text,
  rating: z.number().int().min(1).max(5).default(5),
});

export const testimonialsSchema = z.object({
  title: z.string().default("What our clients say"),
  description: text,
  items: z.array(testimonialSchema).default([]),
});

export const faqItemSchema = z.object({
  question: z.string().default(""),
  answer: z.string().default(""),
});

export const faqSchema = z.object({
  title: z.string().default("Frequently asked questions"),
  description: text,
  items: z.array(faqItemSchema).default([]),
});

export const ctaSchema = z.object({
  title: z.string().default(""),
  description: text,
  buttonLabel: z.string().default("Get started today"),
  buttonHref: z.string().default("/contact"),
  note: text,
});

export const aboutSchema = z.object({
  title: z.string().default("A simpler way to handle"),
  titleAccent: z.string().default("life's paperwork."),
  intro: text,
  image: z.string().default("/images/about/office.webp"),
  imageAlt: text,
  missionTitle: z.string().default("Our mission"),
  mission: text,
  secondaryImage: z.string().default("/images/about/handshake.webp"),
  secondaryImageAlt: text,
  valuesTitle: z.string().default("What we stand for"),
  values: z.array(iconItemSchema).default([]),
});

export const contactSchema = z.object({
  title: z.string().default("Let's get your paperwork started"),
  description: text,
  responseTime: z.string().default("We reply within one business day."),
});

export const seoSchema = z.object({
  title: z.string().default("Divorce Starter"),
  description: text,
  ogImage: z.string().default("/og.png"),
});

export const legalSchema = z.object({
  disclaimer: text,
});

export const siteContentSchema = z.object({
  brand: brandSchema,
  hero: heroSchema,
  stats: z.array(statSchema).default([]),
  steps: stepsSchema,
  whyUs: whyUsSchema,
  testimonials: testimonialsSchema,
  faq: faqSchema,
  cta: ctaSchema,
  about: aboutSchema,
  contact: contactSchema,
  seo: seoSchema,
  legal: legalSchema,
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type ContentSectionKey = keyof SiteContent;
export type Brand = SiteContent["brand"];
export type Hero = SiteContent["hero"];
export type Stat = SiteContent["stats"][number];
export type IconItem = z.infer<typeof iconItemSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type FaqItem = z.infer<typeof faqItemSchema>;

/** Sections of site content that are editable from the admin. */
export const contentSectionKeys = [
  "brand",
  "hero",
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
] as const satisfies readonly ContentSectionKey[];

/* ------------------------------------------------------------------ */

export const serviceStepSchema = z.object({
  title: z.string().default(""),
  description: z.string().default(""),
});

export const serviceSchema = z.object({
  id: z.string().default(""),
  slug,
  title: z.string().default(""),
  tagline: text,
  summary: text,
  description: text,
  price: text,
  timeline: text,
  image: text,
  imageAlt: text,
  icon: z.string().default("file-text"),
  accent: z.enum(serviceAccents).default("navy"),
  features: z.array(z.string()).default([]),
  steps: z.array(serviceStepSchema).default([]),
  requirements: z.array(z.string()).default([]),
  faqs: z.array(faqItemSchema).default([]),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
  metaDescription: text,
});

export type Service = z.infer<typeof serviceSchema>;
export type ServiceStep = z.infer<typeof serviceStepSchema>;
