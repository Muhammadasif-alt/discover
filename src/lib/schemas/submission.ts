import { z } from "zod";

export const submissionStatuses = ["new", "contacted", "in_progress", "closed"] as const;
export type SubmissionStatus = (typeof submissionStatuses)[number];

export const submissionStatusLabels: Record<SubmissionStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In progress",
  closed: "Closed",
};

export const leadServices = ["divorce", "immigration", "bankruptcy", "general"] as const;
export type LeadService = (typeof leadServices)[number];

export const leadServiceLabels: Record<LeadService, string> = {
  divorce: "Divorce",
  immigration: "Immigration",
  bankruptcy: "Bankruptcy",
  general: "Not sure yet",
};

/** Public contact / lead form. `website` is a honeypot that must stay empty. */
export const leadSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name").max(80, "That name is too long"),
  lastName: z.string().trim().max(80, "That name is too long").default(""),
  email: z.email("Please enter a valid email address").max(160),
  phone: z.string().trim().max(40, "That phone number is too long").default(""),
  service: z.enum(leadServices).default("general"),
  message: z
    .string()
    .trim()
    .max(2000, "Please keep your message under 2,000 characters")
    .default(""),
  source: z.string().trim().max(120).default(""),
  consent: z.boolean().refine((accepted) => accepted, "Please tick the box so we can contact you."),
  website: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** A submission as it is read in the admin panel. */
export const submissionSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string().default(""),
  email: z.string(),
  phone: z.string().default(""),
  service: z.string().default("general"),
  message: z.string().default(""),
  status: z.string().default("new"),
  notes: z.string().default(""),
  isRead: z.boolean().default(false),
  source: z.string().default(""),
  createdAt: z.string().default(""),
  updatedAt: z.string().default(""),
});

export type Submission = z.infer<typeof submissionSchema>;

/** Admin edits to a submission. */
export const submissionUpdateSchema = z.object({
  id: z.string().min(1),
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().max(80).default(""),
  email: z.email("Enter a valid email address").max(160),
  phone: z.string().trim().max(40).default(""),
  service: z.string().trim().min(1).max(40),
  message: z.string().max(5000).default(""),
  status: z.enum(submissionStatuses),
  notes: z.string().max(5000).default(""),
});

export type SubmissionUpdate = z.infer<typeof submissionUpdateSchema>;

export const submissionStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(submissionStatuses),
});

export const submissionDeleteSchema = z.object({
  id: z.string().min(1),
});

/** Statuses that still need the admin's attention. */
export const openSubmissionStatuses: readonly SubmissionStatus[] = ["new", "contacted", "in_progress"];
