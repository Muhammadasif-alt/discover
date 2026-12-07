"use client";

import { useRef, useState, useActionState, useTransition } from "react";
import { LoaderCircle, Save, TriangleAlert } from "lucide-react";

import { saveContentSection } from "@/lib/actions/content";
import type { ContentSectionKey } from "@/lib/schemas/content";
import { contentSectionConfig } from "@/lib/content-fields";
import { Button } from "@/components/ui/button";

import { Panel } from "@/components/admin/panel";
import { SchemaForm } from "@/components/admin/schema-form";
import { useActionToasts } from "@/components/admin/use-action-toasts";

type ContentFormProps = {
  section: ContentSectionKey;
  /** Section value with array sections wrapped as `{ items: [...] }` for the form. */
  values: Record<string, unknown>;
};

/**
 * Edits one section of the site content (hero, testimonials, contact details, ...).
 * Saving writes the whole section to Supabase and refreshes the public site.
 */
export function ContentSectionForm({ section, values }: ContentFormProps) {
  const config = contentSectionConfig[section];
  const [state, formAction, isPending] = useActionState(saveContentSection, {});
  const [, startTransition] = useTransition();
  const [form, setForm] = useState<Record<string, unknown>>(values);
  const [saved, setSaved] = useState(() => JSON.stringify(form));
  const sent = useRef<string | null>(null);

  useActionToasts(state, () => setSaved(sent.current ?? JSON.stringify(form)));

  const errors = state.fieldErrors ?? {};
  const dirty = JSON.stringify(form) !== saved;

  const save = () => {
    // Array sections (stats) are wrapped as { items: [...] } only for the form.
    const value = config.isList ? form.items ?? [] : form;
    sent.current = JSON.stringify(form);
    startTransition(() => {
      formAction({ key: section, value });
    });
  };

  return (
    <>
      {config.sample && (
        <p className="mb-6 flex items-start gap-2 rounded-xl border border-brand-sun-300 bg-brand-sun-50 px-4 py-3 text-sm text-foreground">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brand-sun-700" aria-hidden="true" />
          <span>This section currently holds sample content. Replace it with your own before going live.</span>
        </p>
      )}

      <Panel>
        <SchemaForm fields={config.fields} values={form} errors={errors} onChange={setForm} disabled={isPending} />
      </Panel>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button onClick={save} disabled={isPending || !dirty} size="lg">
          {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <Save data-icon="inline-start" />}
          {dirty ? "Save changes" : "All changes saved"}
        </Button>
        {dirty && <p className="text-sm text-muted-foreground">The website updates as soon as you save.</p>}
      </div>
    </>
  );
}
