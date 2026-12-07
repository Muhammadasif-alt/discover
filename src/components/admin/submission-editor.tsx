"use client";

import { useState, useActionState, useTransition } from "react";
import { LoaderCircle, Mail, Save, Trash2 } from "lucide-react";

import { deleteSubmission, updateSubmission } from "@/lib/actions/submissions";
import {
  leadServiceLabels,
  leadServices,
  submissionStatusLabels,
  submissionStatuses,
  type SubmissionStatus,
} from "@/lib/schemas/submission";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TextField } from "@/components/shared/form-fields";
import { formatDateTime } from "@/lib/format";
import { describeSource } from "@/lib/source";
import type { Submission } from "@/lib/schemas/submission";

import { ConfirmButton } from "@/components/admin/confirm-button";
import { SubmissionStatusBadge } from "@/components/admin/status-badge";
import { useActionToasts } from "@/components/admin/use-action-toasts";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: SubmissionStatus;
  notes: string;
};

const serviceItems = leadServices.map((value) => ({ value, label: leadServiceLabels[value] }));
const statusItems = submissionStatuses.map((value) => ({ value, label: submissionStatusLabels[value] }));

/** View and edit one submission: the message, contact details, status and internal notes. */
export function SubmissionEditor({ submission }: { submission: Submission }) {
  const [state, formAction, isPending] = useActionState(updateSubmission, {});
  const [, startTransition] = useTransition();

  const [form, setForm] = useState<FormValues>({
    firstName: submission.firstName,
    lastName: submission.lastName,
    email: submission.email,
    phone: submission.phone,
    service: submission.service,
    message: submission.message,
    status: (submissionStatuses as readonly string[]).includes(submission.status)
      ? (submission.status as SubmissionStatus)
      : "new",
    notes: submission.notes,
  });
  const [saved, setSaved] = useState(() => JSON.stringify(form));

  useActionToasts(state, () => setSaved(JSON.stringify(form)));

  const errors = state.fieldErrors ?? {};
  const dirty = JSON.stringify(form) !== saved;
  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const save = () => {
    startTransition(() => {
      formAction({ id: submission.id, ...form });
    });
  };

  const mailto = `mailto:${form.email}?subject=${encodeURIComponent("Re: your enquiry — Divorce Starter")}`;

  return (
    <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="grid content-start gap-6">
        <section className="rounded-xl border bg-white p-5 shadow-soft">
          <h2 className="font-heading text-base font-bold text-foreground">Message</h2>
          <Textarea
            value={form.message}
            onChange={(event) => set("message", event.target.value)}
            rows={8}
            placeholder="No message was typed."
            aria-label="Message"
            className="mt-3 field-sizing-fixed resize-y bg-background leading-relaxed"
          />
          {errors.message && <p className="mt-1.5 text-sm text-destructive">{errors.message}</p>}
        </section>

        <section className="rounded-xl border bg-white p-5 shadow-soft">
          <h2 className="font-heading text-base font-bold text-foreground">Internal notes</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">Only visible to admins. Never shown on the website.</p>
          <Textarea
            value={form.notes}
            onChange={(event) => set("notes", event.target.value)}
            rows={6}
            placeholder="Calls made, documents requested, follow-up date…"
            aria-label="Internal notes"
            className="mt-3 field-sizing-fixed resize-y bg-background leading-relaxed"
          />
        </section>
      </div>

      <div className="grid content-start gap-6">
        <section className="rounded-xl border bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-base font-bold text-foreground">Contact details</h2>
            <SubmissionStatusBadge status={form.status} />
          </div>

          <div className="mt-4 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="First name" value={form.firstName} onChange={(event) => set("firstName", event.target.value)} error={errors.firstName} />
              <TextField label="Last name" value={form.lastName} onChange={(event) => set("lastName", event.target.value)} error={errors.lastName} />
            </div>
            <TextField label="Email" type="email" value={form.email} onChange={(event) => set("email", event.target.value)} error={errors.email} />
            <TextField label="Phone" type="tel" value={form.phone} onChange={(event) => set("phone", event.target.value)} error={errors.phone} />

            <Field>
              <FieldLabel htmlFor="submission-service">Service</FieldLabel>
              <Select items={serviceItems} value={form.service} onValueChange={(next) => set("service", next ?? "general")}>
                <SelectTrigger id="submission-service" className="w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {serviceItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="submission-status">Status</FieldLabel>
              <Select
                items={statusItems}
                value={form.status}
                onValueChange={(next) => set("status", (next as SubmissionStatus | null) ?? "new")}
              >
                <SelectTrigger id="submission-status" className="w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg bg-muted/60 p-3 text-sm">
              <dt className="text-muted-foreground">Received</dt>
              <dd className="text-foreground">{formatDateTime(submission.createdAt)}</dd>
              <dt className="text-muted-foreground">Via</dt>
              <dd className="text-foreground">{describeSource(submission.source)}</dd>
            </dl>
          </div>

          <div className="mt-5 grid gap-2">
            <Button onClick={save} disabled={!dirty || isPending}>
              {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <Save data-icon="inline-start" />}
              {dirty ? "Save changes" : "All changes saved"}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" nativeButton={false} render={<a href={mailto} />}>
                <Mail data-icon="inline-start" />
                Email
              </Button>
              {form.phone ? (
                <Button variant="outline" nativeButton={false} render={<a href={`tel:${form.phone.replace(/[^\d+]/g, "")}`} />}>
                  Call
                </Button>
              ) : (
                <Button variant="outline" disabled>
                  Call
                </Button>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-destructive/30 bg-white p-5">
          <h2 className="font-heading text-base font-bold text-foreground">Remove</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Deleting a submission cannot be undone. Consider setting the status to Closed instead.
          </p>
          <ConfirmButton
            title="Delete this submission?"
            description={`The message from ${[form.firstName, form.lastName].filter(Boolean).join(" ") || "this visitor"} will be removed permanently.`}
            confirmLabel="Delete submission"
            onConfirm={() => deleteSubmission({}, { id: submission.id })}
            trigger={
              <Button variant="destructive" size="sm" className="mt-3">
                <Trash2 data-icon="inline-start" />
                Delete submission
              </Button>
            }
          />
        </section>
      </div>
    </div>
  );
}
