"use client";

import { useId } from "react";
import { cn } from "cn";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FieldBase = {
  label: string;
  /** Adds "(optional)" to the label for fields that may stay empty. */
  optional?: boolean;
  error?: string;
  /** Helper text shown under the input when there is no error. */
  hint?: string;
  /** `lg` matches the taller buttons used on the public site. */
  inputSize?: "md" | "lg";
  /** Classes for the wrapping field (for example grid column spans). */
  wrapperClassName?: string;
};

const inputHeight = { md: "h-9", lg: "h-11" };

export type TextFieldProps = FieldBase &
  Omit<React.ComponentProps<typeof Input>, "className" | "size" | "id"> & { id?: string; className?: string };

export type TextareaFieldProps = FieldBase &
  Omit<React.ComponentProps<typeof Textarea>, "className" | "id"> & { id?: string; className?: string };

/** Label + input + error message. Pass `register("name")` props through `...input`. */
export function TextField({
  label,
  optional,
  error,
  hint,
  inputSize = "md",
  wrapperClassName,
  className,
  id,
  ...input
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <Field className={wrapperClassName} data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={inputId}>
        {label}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </FieldLabel>
      <Input
        id={inputId}
        aria-invalid={error ? true : undefined}
        className={cn("bg-background", inputHeight[inputSize], className)}
        {...input}
      />
      {error ? <FieldError>{error}</FieldError> : hint ? <FieldDescription>{hint}</FieldDescription> : null}
    </Field>
  );
}

export function TextareaField({
  label,
  optional,
  error,
  hint,
  wrapperClassName,
  className,
  id,
  ...input
}: TextareaFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <Field className={wrapperClassName} data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={inputId}>
        {label}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </FieldLabel>
      <Textarea
        id={inputId}
        aria-invalid={error ? true : undefined}
        className={cn("field-sizing-fixed min-h-24 resize-y bg-background", className)}
        {...input}
      />
      {error ? <FieldError>{error}</FieldError> : hint ? <FieldDescription>{hint}</FieldDescription> : null}
    </Field>
  );
}
