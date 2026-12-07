"use client";

import { useId, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, X } from "lucide-react";
import { cn } from "cn";

import type { FieldConfig } from "@/lib/content-fields";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Icon, iconOptions } from "@/components/shared/icon";

import { ImageUploader } from "@/components/admin/image-uploader";
import { MarkdownEditor } from "@/components/admin/markdown-editor";

type Path = Array<string | number>;

type SchemaFormProps = {
  fields: FieldConfig[];
  values: Record<string, unknown>;
  /** Validation messages from the server, keyed by field path (e.g. "items.0.title"). */
  errors?: Record<string, string>;
  onChange: (values: Record<string, unknown>) => void;
  disabled?: boolean;
};

/* ------------------------------------------------------------------ */
/* Helpers for reading and updating nested values immutably            */
/* ------------------------------------------------------------------ */

export function getPath(source: unknown, path: Path): unknown {
  let current: unknown = source;
  for (const key of path) {
    if (current === null || current === undefined) return undefined;
    current = (current as Record<string | number, unknown>)[key];
  }
  return current;
}

export function setPath(source: unknown, path: Path, value: unknown): unknown {
  if (path.length === 0) return value;
  const [key, ...rest] = path;

  if (typeof key === "number") {
    const list: unknown[] = Array.isArray(source) ? [...source] : [];
    list[key] = rest.length ? setPath(list[key], rest, value) : value;
    return list;
  }

  const record: Record<string, unknown> = { ...((source ?? {}) as Record<string, unknown>) };
  record[key] = rest.length ? setPath(record[key], rest, value) : value;
  return record;
}

/** Start value for a new row in a list, based on its field kinds. */
export function emptyItem(fields: FieldConfig[]): Record<string, unknown> {
  const item: Record<string, unknown> = {};
  for (const field of fields) {
    item[field.key] =
      field.kind === "number" ? (field.key === "rating" ? 5 : 0)
      : field.kind === "switch" ? false
      : field.kind === "tags" || field.kind === "list" ? []
      : "";
  }
  return item;
}

/* ------------------------------------------------------------------ */
/* The form                                                            */
/* ------------------------------------------------------------------ */

/**
 * Renders a form from field definitions (see lib/content-fields.ts) and edits a
 * plain JSON object. Used for site content sections and for services.
 */
export function SchemaForm({ fields, values, errors = {}, onChange, disabled }: SchemaFormProps) {
  return (
    <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      {fields.map((field) => (
        <FieldRenderer
          key={field.key}
          field={field}
          path={[field.key]}
          values={values}
          errors={errors}
          onChange={onChange}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

type FieldRendererProps = {
  field: FieldConfig;
  path: Path;
  values: Record<string, unknown>;
  errors: Record<string, string>;
  onChange: (values: Record<string, unknown>) => void;
  disabled?: boolean;
};

function FieldRenderer({ field, path, values, errors, onChange, disabled }: FieldRendererProps) {
  const id = useId();
  const value = getPath(values, path);
  const error = errors[path.join(".")];
  const update = (next: unknown) => onChange(setPath(values, path, next) as Record<string, unknown>);
  const wide = field.kind !== "text" || field.width !== "half";

  let control: React.ReactNode;

  switch (field.kind) {
    case "text":
      control = (
        <Input
          id={id}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => update(event.target.value)}
          placeholder={field.placeholder}
          disabled={disabled}
          className="bg-background"
        />
      );
      break;
    case "number":
      control = (
        <Input
          id={id}
          type="number"
          min={field.min}
          value={typeof value === "number" ? value : ""}
          onChange={(event) => update(event.target.value === "" ? 0 : Number(event.target.value))}
          disabled={disabled}
          className="max-w-32 bg-background"
        />
      );
      break;
    case "textarea":
      control = (
        <Textarea
          id={id}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => update(event.target.value)}
          rows={field.rows ?? 3}
          disabled={disabled}
          className="field-sizing-fixed resize-y bg-background"
        />
      );
      break;
    case "markdown":
      control = (
        <MarkdownEditor
          value={typeof value === "string" ? value : ""}
          onChange={update}
          disabled={disabled}
          folder="content"
        />
      );
      break;
    case "image":
      control = (
        <ImageUploader
          value={typeof value === "string" ? value : ""}
          folder={field.folder}
          onChange={update}
          disabled={disabled}
        />
      );
      break;
    case "icon":
      control = <IconSelect id={id} value={typeof value === "string" ? value : ""} onChange={update} disabled={disabled} />;
      break;
    case "select":
      control = (
        <Select
          items={field.options}
          value={typeof value === "string" ? value : null}
          onValueChange={(next) => update(next)}
          disabled={disabled}
        >
          <SelectTrigger id={id} className="w-full bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {field.options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
      break;
    case "switch":
      control = (
        <Switch
          id={id}
          checked={value === true}
          onCheckedChange={(checked) => update(checked)}
          disabled={disabled}
        />
      );
      break;
    case "tags":
      control = <TagInput value={Array.isArray(value) ? (value as string[]) : []} onChange={update} disabled={disabled} />;
      break;
    case "list":
      control = (
        <ListEditor field={field} path={path} values={values} errors={errors} onChange={onChange} disabled={disabled} />
      );
      break;
  }

  return (
    <Field className={cn(wide && "sm:col-span-2")} data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id} className={field.kind === "list" || field.kind === "tags" ? "mb-1" : undefined}>
        {field.label}
      </FieldLabel>
      {control}
      {error ? <FieldError>{error}</FieldError> : field.hint ? <FieldDescription>{field.hint}</FieldDescription> : null}
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Specialised controls                                                */
/* ------------------------------------------------------------------ */

const tagBoxClass =
  "flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-background px-2 py-1.5 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50";

export function TagInput({
  value,
  onChange,
  disabled,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const parts = raw
      .split(/[,\n]/)
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    onChange([...value, ...parts.filter((part) => !value.includes(part))]);
    setDraft("");
  };

  return (
    <div className={tagBoxClass} onClick={() => inputRef.current?.focus()}>
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-md bg-brand-navy-50 py-0.5 pr-1 pl-2 text-xs font-medium text-brand-navy-800"
        >
          {tag}
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            disabled={disabled}
            onClick={(event) => {
              event.stopPropagation();
              onChange(value.filter((item) => item !== tag));
            }}
            className="rounded p-0.5 text-brand-navy-500 transition-colors hover:bg-brand-navy-100 hover:text-brand-navy-800"
          >
            <X className="size-3" aria-hidden="true" />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        value={draft}
        disabled={disabled}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            add(draft);
          } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => draft && add(draft)}
        placeholder={value.length === 0 ? "Type and press Enter (comma separates too)" : undefined}
        className="min-w-40 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </div>
  );
}

function IconSelect({
  id,
  value,
  onChange,
  disabled,
}: {
  id: string;
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
}) {
  return (
    <Select items={iconOptions} value={value || null} onValueChange={(next) => onChange(next ?? "")} disabled={disabled}>
      <SelectTrigger id={id} className="w-full bg-background sm:max-w-72">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {iconOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <Icon name={option.value} className="size-4" />
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function ListEditor({
  field,
  path,
  values,
  errors,
  onChange,
  disabled,
}: {
  field: Extract<FieldConfig, { kind: "list" }>;
  path: Path;
  values: Record<string, unknown>;
  errors: Record<string, string>;
  onChange: (values: Record<string, unknown>) => void;
  disabled?: boolean;
}) {
  const current = getPath(values, path);
  const items: unknown[] = Array.isArray(current) ? current : [];

  const replace = (next: unknown[]) => onChange(setPath(values, path, next) as Record<string, unknown>);
  const remove = (index: number) => replace(items.filter((_, position) => position !== index));
  const move = (index: number, offset: number) => {
    const target = index + offset;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    replace(next);
  };

  const listError = errors[path.join(".")];

  return (
    <div className="grid gap-3">
      {items.map((_, index) => (
        <div key={index} className="rounded-lg border bg-muted/30 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {field.itemLabel} {index + 1}
            </p>
            <div className="flex gap-0.5">
              <Button type="button" variant="ghost" size="icon-sm" aria-label="Move up" disabled={disabled || index === 0} onClick={() => move(index, -1)}>
                <ArrowUp />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Move down"
                disabled={disabled || index === items.length - 1}
                onClick={() => move(index, 1)}
              >
                <ArrowDown />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${field.itemLabel.toLowerCase()} ${index + 1}`}
                disabled={disabled}
                onClick={() => remove(index)}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 />
              </Button>
            </div>
          </div>
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            {field.fields.map((subField) => (
              <FieldRenderer
                key={subField.key}
                field={subField}
                path={[...path, index, subField.key]}
                values={values}
                errors={errors}
                onChange={onChange}
                disabled={disabled}
              />
            ))}
          </div>
        </div>
      ))}

      {listError && <p className="text-sm text-destructive">{listError}</p>}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="justify-self-start bg-background"
        disabled={disabled}
        onClick={() => replace([...items, emptyItem(field.fields)])}
      >
        <Plus data-icon="inline-start" />
        Add {field.itemLabel.toLowerCase()}
      </Button>
    </div>
  );
}
