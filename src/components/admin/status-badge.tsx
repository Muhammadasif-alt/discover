import { cn } from "cn";

import { submissionStatusLabels, type SubmissionStatus } from "@/lib/schemas/submission";
import { postStatusLabels, type PostStatus } from "@/lib/schemas/post";
import { Badge } from "@/components/ui/badge";

const submissionStatusStyles: Record<SubmissionStatus, string> = {
  new: "bg-brand-sky-50 text-brand-sky-800 ring-brand-sky-200",
  contacted: "bg-brand-navy-50 text-brand-navy-700 ring-brand-navy-200",
  in_progress: "bg-brand-sun-50 text-brand-sun-800 ring-brand-sun-200",
  closed: "bg-muted text-muted-foreground ring-border",
};

export function SubmissionStatusBadge({ status }: { status: string }) {
  const key = (submissionStatusLabels as Record<string, string>)[status] ? (status as SubmissionStatus) : "new";
  return (
    <Badge variant="outline" className={cn("capitalize", submissionStatusStyles[key])}>
      {submissionStatusLabels[key]}
    </Badge>
  );
}

const postStatusStyles: Record<PostStatus, string> = {
  published: "bg-brand-lime-50 text-brand-lime-800 ring-brand-lime-200",
  draft: "bg-muted text-muted-foreground ring-border",
};

export function PostStatusBadge({ status }: { status: PostStatus }) {
  return (
    <Badge variant="outline" className={cn(postStatusStyles[status])}>
      {postStatusLabels[status]}
    </Badge>
  );
}

/** Small label for the service a visitor asked about. */
export function ServiceTag({ service }: { service: string }) {
  const labels: Record<string, string> = { divorce: "Divorce", immigration: "Immigration", bankruptcy: "Bankruptcy", general: "General" };
  return (
    <Badge variant="secondary" className="font-medium">
      {labels[service] ?? service}
    </Badge>
  );
}
