"use client";

import { useRef, useState, useActionState, useTransition } from "react";
import { LoaderCircle, Save, Trash2 } from "lucide-react";

import { deleteService, saveService } from "@/lib/actions/services";
import type { Service } from "@/lib/schemas/content";
import { serviceFields } from "@/lib/content-fields";
import { Button } from "@/components/ui/button";

import { ConfirmButton } from "@/components/admin/confirm-button";
import { Panel } from "@/components/admin/panel";
import { SchemaForm } from "@/components/admin/schema-form";
import { useActionToasts } from "@/components/admin/use-action-toasts";

/** Values of one service as the generic form edits them: everything except the id. */
function toFormValues(service: Service | null) {
  return { ...service, id: service?.id || undefined } as Record<string, unknown>;
}

/**
 * Create or edit a service (Divorce, Immigration, Bankruptcy, ...). The form is
 * generated from `serviceFields`, so a new field only needs a schema + a config entry.
 */
export function ServiceForm({ service }: { service: Service | null }) {
  const [state, formAction, isPending] = useActionState(saveService, {});
  const [, startTransition] = useTransition();
  const [values, setValues] = useState<Record<string, unknown>>(() => toFormValues(service));
  const [saved, setSaved] = useState(() => JSON.stringify(values));
  const sent = useRef<string | null>(null);

  useActionToasts(state, () => setSaved(sent.current ?? JSON.stringify(values)));

  const errors = state.fieldErrors ?? {};
  const dirty = JSON.stringify(values) !== saved;
  // A new service is passed in with schema defaults but without an id yet.
  const isNew = !service?.id;

  const save = () => {
    sent.current = JSON.stringify(values);
    startTransition(() => {
      formAction(values);
    });
  };

  return (
    <>
      <Panel>
        <SchemaForm fields={serviceFields} values={values} errors={errors} onChange={setValues} disabled={isPending} />
      </Panel>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button onClick={save} disabled={isPending || (!isNew && !dirty)} size="lg">
          {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <Save data-icon="inline-start" />}
          {dirty || isNew ? "Save changes" : "All changes saved"}
        </Button>
        {!isNew && !dirty && <p className="text-sm text-muted-foreground">The website is up to date.</p>}
      </div>

      {!isNew && (
        <Panel tone="danger" className="mt-6" title="Delete service" description="The service page disappears from the website. This cannot be undone.">
          <ConfirmButton
            title={`Delete ${service.title || "this service"}?`}
            description="Its page, and everything on it, will be removed permanently from the website."
            confirmLabel="Delete service"
            onConfirm={() => deleteService({}, { id: service.id })}
            trigger={
              <Button variant="destructive" size="sm" disabled={isPending}>
                <Trash2 data-icon="inline-start" />
                Delete service
              </Button>
            }
          />
        </Panel>
      )}
    </>
  );
}
