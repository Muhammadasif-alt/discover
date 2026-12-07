"use client";

import { useEffect, useId, useRef, useState, useActionState, useTransition } from "react";
import { LoaderCircle, Save, Sparkles, Trash2, Upload } from "lucide-react";
import { cn } from "cn";

import { deletePost, savePost } from "@/lib/actions/posts";
import { readingMinutes, slugify, type Post, type PostInput, type PostStatus } from "@/lib/schemas/post";
import { stripMarkdown, truncate } from "@/lib/text";
import { toDateTimeInput } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { ConfirmButton } from "@/components/admin/confirm-button";
import { ImageUploader } from "@/components/admin/image-uploader";
import { MarkdownEditor } from "@/components/admin/markdown-editor";
import { Panel } from "@/components/admin/panel";
import { TagInput } from "@/components/admin/schema-form";
import { PostStatusBadge } from "@/components/admin/status-badge";
import { useActionToasts } from "@/components/admin/use-action-toasts";

type PostFormValues = PostInput;

type PostFormProps = {
  /** The post being edited, or null for a new one. */
  post: Post | null;
  /** Categories already in use, offered as suggestions. */
  categories: string[];
};

/** Current date and time in UTC, as a value for <input type="datetime-local">. */
function utcNow(): string {
  return new Date().toISOString().slice(0, 16);
}

function toFormValues(post: Post | null): PostFormValues {
  return {
    id: post?.id || undefined,
    slug: post?.slug ?? "",
    title: post?.title ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverImage: post?.coverImage ?? "",
    category: post?.category || "General",
    tags: post?.tags ?? [],
    status: post?.status ?? "draft",
    publishedAt: toDateTimeInput(post?.publishedAt) || null,
    author: post?.author || "Divorce Starter Team",
    featured: post?.featured ?? false,
    metaTitle: post?.metaTitle ?? "",
    metaDescription: post?.metaDescription ?? "",
  };
}

/** Label and optional hint on the left, control (for example a switch) on the right. */
function SettingRow({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {hint && <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

/**
 * Create or edit a blog post. Saving calls the `savePost` server action, which
 * writes to Supabase and refreshes the public blog.
 */
export function PostForm({ post, categories }: PostFormProps) {
  const [state, formAction, isPending] = useActionState(savePost, {});
  const [, startTransition] = useTransition();
  const publishedAtId = useId();
  const authorId = useId();
  const categoryId = useId();
  const categoryListId = useId();
  const metaTitleId = useId();
  const metaDescriptionId = useId();

  const [values, setValues] = useState<PostFormValues>(() => toFormValues(post));
  // The web address follows the title until it is edited by hand.
  const [slugEdited, setSlugEdited] = useState(Boolean(post));
  const [saved, setSaved] = useState(() => JSON.stringify(values));
  // What was sent with the last save, so typing done meanwhile is not marked as saved.
  const sent = useRef<string | null>(null);
  const sentStatus = useRef<PostStatus | null>(null);

  useActionToasts(state, () => {
    setSaved(sent.current ?? JSON.stringify(values));
    const status = sentStatus.current;
    if (status) setValues((current) => ({ ...current, status }));
  });

  const errors = state.fieldErrors ?? {};
  const dirty = JSON.stringify(values) !== saved;
  const isPublished = values.status === "published";
  const words = values.content.trim().split(/\s+/).filter(Boolean).length;
  const tagError = Object.entries(errors).find(([key]) => key === "tags" || key.startsWith("tags."))?.[1];

  const set = <K extends keyof PostFormValues>(key: K, value: PostFormValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const onTitleChange = (title: string) =>
    setValues((current) => ({ ...current, title, slug: slugEdited ? current.slug : slugify(title) }));

  const save = (status: PostStatus) => {
    let next: PostFormValues = { ...values, status };
    // A draft may be saved before it has a title: it gets a placeholder and a free address.
    if (!next.title.trim() && status === "draft") {
      next = { ...next, title: "Untitled post", slug: next.slug || `untitled-post-${Math.random().toString(36).slice(2, 6)}` };
    }
    sent.current = JSON.stringify(next);
    sentStatus.current = status;
    startTransition(() => {
      formAction(next);
    });
  };

  // Ctrl/Cmd + S saves from anywhere in the editor.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        save(values.status);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Ask before closing the tab while there are unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  /** Save buttons, in the publishing panel and (smaller) in the bar at the bottom. */
  const actionButtons = (compact: boolean) => (
    <>
      {isPublished ? (
        <Button size={compact ? "sm" : "default"} onClick={() => save("published")} disabled={isPending}>
          {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <Save data-icon="inline-start" />}
          Update
        </Button>
      ) : (
        <>
          <Button
            size={compact ? "sm" : "default"}
            variant="outline"
            className="bg-white"
            onClick={() => save("draft")}
            disabled={isPending || (Boolean(post) && !dirty)}
          >
            Save draft
          </Button>
          <Button size={compact ? "sm" : "default"} onClick={() => save("published")} disabled={isPending}>
            {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <Upload data-icon="inline-start" />}
            Publish
          </Button>
        </>
      )}
    </>
  );

  return (
    <>
      <div className={cn("grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]", dirty && "pb-24")}>
        <div className="grid content-start gap-6">
          <Panel>
            <Input
              value={values.title}
              onChange={(event) => onTitleChange(event.target.value)}
              placeholder="Post title"
              aria-label="Post title"
              aria-invalid={errors.title ? true : undefined}
              maxLength={160}
              className="h-auto border-0 bg-transparent px-0 py-1 font-heading text-2xl font-bold text-foreground shadow-none focus-visible:ring-0 md:text-2xl placeholder:text-muted-foreground/50"
            />
            {errors.title && <FieldError className="mt-1">{errors.title}</FieldError>}

            <div className={cn("mt-3 flex items-center rounded-lg border bg-background", errors.slug ? "border-destructive" : "border-input")}>
              <span className="shrink-0 border-r px-2.5 py-1.5 font-mono text-xs text-muted-foreground">/blog/</span>
              <Input
                value={values.slug}
                onChange={(event) => {
                  setSlugEdited(true);
                  set("slug", event.target.value);
                }}
                aria-label="Web address (slug)"
                aria-invalid={errors.slug ? true : undefined}
                maxLength={96}
                spellCheck={false}
                className="h-8 border-0 bg-transparent font-mono text-[13px] shadow-none focus-visible:ring-0"
              />
            </div>
            {errors.slug ? (
              <FieldError className="mt-1.5">{errors.slug}</FieldError>
            ) : (
              <p className="mt-1.5 text-xs text-muted-foreground">
                Web address of the post: lowercase letters, numbers and hyphens. It fills in from the title until you change it.
              </p>
            )}
          </Panel>

          <Panel
            title="Article"
            description="Write in Markdown. The toolbar adds headings, lists, links and images. Check the Preview tab before publishing."
          >
            <MarkdownEditor
              value={values.content}
              onChange={(content) => set("content", content)}
              folder="posts"
              rows={20}
              placeholder="Start writing…"
              disabled={isPending}
            />
            {errors.content && <FieldError className="mt-2">{errors.content}</FieldError>}
            <p className="mt-2 text-xs text-muted-foreground">
              {words} word{words === 1 ? "" : "s"} · about {readingMinutes(values.content)} min read
            </p>
          </Panel>

          <Panel title="Excerpt" description="One or two sentences for the blog cards and search results.">
            <Textarea
              value={values.excerpt}
              onChange={(event) => set("excerpt", event.target.value)}
              rows={3}
              maxLength={400}
              aria-label="Excerpt"
              aria-invalid={errors.excerpt ? true : undefined}
              placeholder="What is this article about, and who is it for?"
              className="field-sizing-fixed resize-y bg-background"
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              {errors.excerpt ? (
                <FieldError>{errors.excerpt}</FieldError>
              ) : (
                <span className="text-xs tabular-nums text-muted-foreground">{values.excerpt.length}/400</span>
              )}
              <Button
                variant="ghost"
                size="sm"
                disabled={isPending || values.content.trim() === ""}
                onClick={() => set("excerpt", truncate(stripMarkdown(values.content), 200))}
              >
                <Sparkles data-icon="inline-start" />
                Write from the article
              </Button>
            </div>
          </Panel>

          <Panel title="Cover photo" description="Shown on the blog card and at the top of the article. Landscape, at least 1200px wide.">
            <ImageUploader
              value={values.coverImage}
              onChange={(coverImage) => set("coverImage", coverImage)}
              folder="posts"
              disabled={isPending}
            />
          </Panel>
        </div>

        <aside className="grid content-start gap-6">
          <Panel title="Publishing" actions={<PostStatusBadge status={values.status} />}>
            <div className="grid gap-2">{actionButtons(false)}</div>
            {isPublished && (
              <Button
                variant="ghost"
                size="sm"
                className="mt-1 text-muted-foreground hover:text-foreground"
                onClick={() => save("draft")}
                disabled={isPending}
              >
                Switch to draft
              </Button>
            )}

            <div className="mt-5 grid gap-4">
              <Field>
                <FieldLabel htmlFor={publishedAtId}>Publish date</FieldLabel>
                <div className="flex gap-2">
                  <Input
                    id={publishedAtId}
                    type="datetime-local"
                    value={values.publishedAt ?? ""}
                    onChange={(event) => set("publishedAt", event.target.value || null)}
                    className="flex-1 bg-background"
                  />
                  <Button variant="outline" onClick={() => set("publishedAt", utcNow())}>
                    Now
                  </Button>
                </div>
                <FieldDescription>Times are in UTC. Leave empty to use the moment the post goes live.</FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor={authorId}>Author</FieldLabel>
                <Input
                  id={authorId}
                  value={values.author}
                  onChange={(event) => set("author", event.target.value)}
                  maxLength={120}
                  aria-invalid={errors.author ? true : undefined}
                  className="bg-background"
                />
                {errors.author && <FieldError>{errors.author}</FieldError>}
              </Field>

              <SettingRow label="Featured post" hint="Shown as the large card at the top of the blog page.">
                <Switch
                  checked={values.featured}
                  onCheckedChange={(checked) => set("featured", checked)}
                  aria-label="Featured post"
                  disabled={isPending}
                />
              </SettingRow>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Tip: Ctrl + S (⌘ + S on a Mac) saves while you write.</p>
          </Panel>

          <Panel title="Organise">
            <div className="grid gap-4">
              <Field data-invalid={errors.category ? true : undefined}>
                <FieldLabel htmlFor={categoryId}>Category</FieldLabel>
                <Input
                  id={categoryId}
                  list={categoryListId}
                  value={values.category}
                  onChange={(event) => set("category", event.target.value)}
                  maxLength={60}
                  aria-invalid={errors.category ? true : undefined}
                  placeholder="Divorce"
                  className="bg-background"
                />
                <datalist id={categoryListId}>
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
                {errors.category ? (
                  <FieldError>{errors.category}</FieldError>
                ) : (
                  <FieldDescription>Used by the filters on the blog page.</FieldDescription>
                )}
              </Field>

              <Field data-invalid={tagError ? true : undefined}>
                <FieldLabel>Tags</FieldLabel>
                <TagInput value={values.tags} onChange={(tags) => set("tags", tags)} disabled={isPending} />
                {tagError ? (
                  <FieldError>{tagError}</FieldError>
                ) : (
                  <FieldDescription>Up to 12. Shown at the end of the article; they also pick the related guides on service pages.</FieldDescription>
                )}
              </Field>
            </div>
          </Panel>

          <Panel title="Search engine listing" description="What people see when Google shows this post.">
            <div className="grid gap-4">
              <Field data-invalid={errors.metaTitle ? true : undefined}>
                <div className="flex items-center justify-between gap-3">
                  <FieldLabel htmlFor={metaTitleId}>Page title</FieldLabel>
                  <span className="text-xs tabular-nums text-muted-foreground">{values.metaTitle.length}/70</span>
                </div>
                <Input
                  id={metaTitleId}
                  value={values.metaTitle}
                  onChange={(event) => set("metaTitle", event.target.value)}
                  maxLength={70}
                  aria-invalid={errors.metaTitle ? true : undefined}
                  placeholder={values.title || "Same as the post title"}
                  className="bg-background"
                />
                <FieldDescription>Leave empty to use the post title.</FieldDescription>
              </Field>

              <Field data-invalid={errors.metaDescription ? true : undefined}>
                <div className="flex items-center justify-between gap-3">
                  <FieldLabel htmlFor={metaDescriptionId}>Description</FieldLabel>
                  <span className="text-xs tabular-nums text-muted-foreground">{values.metaDescription.length}/170</span>
                </div>
                <Textarea
                  id={metaDescriptionId}
                  value={values.metaDescription}
                  onChange={(event) => set("metaDescription", event.target.value)}
                  rows={3}
                  maxLength={170}
                  aria-invalid={errors.metaDescription ? true : undefined}
                  placeholder={truncate(values.excerpt, 170) || "Same as the excerpt"}
                  className="field-sizing-fixed resize-y bg-background"
                />
                <FieldDescription>Leave empty to use the excerpt.</FieldDescription>
              </Field>

              <div className="rounded-lg border bg-muted/40 p-3" aria-label="Preview in Google">
                <p className="truncate text-xs text-muted-foreground">yoursite.com › blog › {values.slug || "…"}</p>
                <p className="mt-0.5 truncate text-brand-sky-800">{values.metaTitle || values.title || "Post title"}</p>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {values.metaDescription || values.excerpt || "The description appears here."}
                </p>
              </div>
            </div>
          </Panel>

          {post && (
            <Panel tone="danger" title="Delete post" description="The article disappears from the website. This cannot be undone.">
              <ConfirmButton
                title="Delete this post?"
                description={`"${post.title || "Untitled post"}" will be removed permanently from the website.`}
                confirmLabel="Delete post"
                onConfirm={() => deletePost({}, { id: post.id })}
                trigger={
                  <Button variant="destructive" size="sm" disabled={isPending}>
                    <Trash2 data-icon="inline-start" />
                    Delete post
                  </Button>
                }
              />
            </Panel>
          )}
        </aside>
      </div>

      {dirty && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-white/95 backdrop-blur lg:left-64">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 p-3 sm:p-4">
            <p className="text-sm text-muted-foreground">You have unsaved changes.</p>
            <div className="flex gap-2">{actionButtons(true)}</div>
          </div>
        </div>
      )}
    </>
  );
}
