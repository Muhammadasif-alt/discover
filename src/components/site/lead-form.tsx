"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";

import { submitLead } from "@/lib/actions/leads";
import { leadSchema, leadServiceLabels, leadServices, type LeadService } from "@/lib/schemas/submission";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TextField, TextareaField } from "@/components/shared/form-fields";

type LeadFormValues = z.input<typeof leadSchema>;

const serviceItems = leadServices.map((value) => ({ value, label: leadServiceLabels[value] }));

/**
 * Public contact form. Submissions are stored in Supabase and appear in the
 * admin panel under "Submissions".
 */
export function LeadForm({
  service = "general",
  source,
  configured = true,
}: {
  /** Pre-selects a service, e.g. on a service page. */
  service?: LeadService;
  /** Tells the admin which page the message came from. */
  source: string;
  /** False when Supabase keys are missing; shows a notice instead of failing silently. */
  configured?: boolean;
}) {
  const [sent, setSent] = useState(false);
  const [isPending, startTransition] = useTransition();

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service,
      message: "",
      consent: false,
      source,
      website: "",
    },
  });

  const onSubmit = (values: LeadFormValues) => {
    startTransition(async () => {
      const result = await submitLead({}, { ...values, source });

      if (result.fieldErrors) {
        for (const [field, message] of Object.entries(result.fieldErrors)) {
          if (field in values) {
            form.setError(field as keyof LeadFormValues, { type: "server", message });
          } else {
            toast.error(message);
          }
        }
        return;
      }
      if (result.error) {
        toast.error(result.error);
        return;
      }

      form.reset();
      setSent(true);
    });
  };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-brand-lime-200 bg-brand-lime-50 px-6 py-12 text-center" role="status">
        <span className="flex size-14 items-center justify-center rounded-full bg-white text-brand-lime-600 shadow-sm">
          <CircleCheck className="size-7" />
        </span>
        <h3 className="mt-5 font-heading text-2xl font-bold text-foreground">Thank you, we received your message.</h3>
        <p className="mt-2 max-w-md text-muted-foreground">
          A document specialist will get back to you within one business day. Need help sooner? Call us, we answer.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      {!configured && (
        <p className="rounded-lg border border-brand-sun-300 bg-brand-sun-50 px-4 py-3 text-sm text-brand-sun-700">
          The form is preview-only until Supabase is connected. Add your project keys to <code>.env.local</code> to start
          receiving messages.
        </p>
      )}

      {/* Hidden honeypot: bots fill it in, people never see it. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="First name"
          error={errors.firstName?.message}
          autoComplete="given-name"
          placeholder="Jane"
          inputSize="lg"
          {...register("firstName")}
        />
        <TextField
          label="Last name"
          optional
          error={errors.lastName?.message}
          autoComplete="family-name"
          placeholder="Doe"
          inputSize="lg"
          {...register("lastName")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Email"
          type="email"
          error={errors.email?.message}
          autoComplete="email"
          placeholder="jane@example.com"
          inputSize="lg"
          {...register("email")}
        />
        <TextField
          label="Phone"
          optional
          type="tel"
          error={errors.phone?.message}
          autoComplete="tel"
          placeholder="(555) 123-4567"
          inputSize="lg"
          {...register("phone")}
        />
      </div>

      <Controller
        control={control}
        name="service"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid || undefined}>
            <FieldLabel htmlFor="lead-service">How can we help?</FieldLabel>
            <Select items={serviceItems} value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="lead-service" size="default" className="h-11 w-full bg-background" aria-invalid={fieldState.invalid || undefined}>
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
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <TextareaField
        label="Tell us about your situation"
        optional
        error={errors.message?.message}
        placeholder="What do you need help with?"
        rows={5}
        {...register("message")}
      />

      <Controller
        control={control}
        name="consent"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid || undefined}>
            <FieldLabel className="items-start gap-3 font-normal text-sm leading-relaxed text-muted-foreground">
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                aria-invalid={fieldState.invalid || undefined}
                className="mt-0.5"
              />
              <span>
                I agree to be contacted about my request and I accept the{" "}
                <Link href="/privacy" className="font-medium text-brand-navy-700 underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </span>
            </FieldLabel>
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isPending} className="sm:min-w-48">
          {isPending ? (
            <>
              <LoaderCircle className="animate-spin" data-icon="inline-start" />
              Sending…
            </>
          ) : (
            <>
              <Send data-icon="inline-start" />
              Send my message
            </>
          )}
        </Button>
        <p className="text-xs text-muted-foreground">We reply within one business day. No obligation.</p>
      </div>
    </form>
  );
}
