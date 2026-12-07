"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Heading1,
  Heading2,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  LoaderCircle,
  Quote,
  Undo,
} from "lucide-react";
import { toast } from "sonner";

import { uploadImage } from "@/lib/actions/media";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Markdown } from "@/components/shared/markdown";

type MarkdownEditorProps = {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  /** Storage folder for images inserted with the toolbar button. */
  folder?: string;
  disabled?: boolean;
};

/**
 * Markdown editor with a formatting toolbar and a live preview tab.
 * Supports headings, bold, italic, quotes, lists, links, tables (GitHub style).
 */
export function MarkdownEditor({
  value,
  onChange,
  rows = 14,
  placeholder,
  folder = "content",
  disabled,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState("write");
  const [isUploading, setIsUploading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  // Toolbar actions also run after an upload, so they must read the newest text and not the one from the render they were created in.
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  }, [value]);

  /** Typing one character at a time must not flood the history: the textarea has its own undo for that. */
  const isKeystroke = (next: string) =>
    (next.length === latest.current.length + 1 && next.startsWith(latest.current)) ||
    (next.length === latest.current.length - 1 && latest.current.startsWith(next));

  const edit = (next: string) => {
    if (!isKeystroke(next)) setHistory((past) => [...past.slice(-30), latest.current]);
    onChange(next);
  };

  const undo = () => {
    const previous = history[history.length - 1];
    if (previous === undefined) return;
    setHistory(history.slice(0, -1));
    onChange(previous);
  };

  /** Wraps the selection, or inserts the placeholder text when nothing is selected. */
  const wrap = (before: string, after = "", placeholder = "") => {
    const element = textareaRef.current;
    if (!element) return;
    const text = latest.current;
    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = text.slice(start, end) || placeholder;
    edit(`${text.slice(0, start)}${before}${selected}${after}${text.slice(end)}`);
    restoreSelection(start + before.length, start + before.length + selected.length);
  };

  /** Prefixes every line of the selection, e.g. "- " for bullet lists. */
  const prefixLines = (prefix: string) => {
    const element = textareaRef.current;
    if (!element) return;
    const text = latest.current;
    const start = element.selectionStart;
    const end = element.selectionEnd;
    const lineStart = text.lastIndexOf("\n", start - 1) + 1;
    const block = text
      .slice(lineStart, end)
      .split("\n")
      .map((line) => (line.trim() ? `${prefix}${line}` : line))
      .join("\n");
    edit(`${text.slice(0, lineStart)}${block}${text.slice(end)}`);
    restoreSelection(lineStart, lineStart + block.length);
  };

  const restoreSelection = (start: number, end: number) => {
    requestAnimationFrame(() => {
      const element = textareaRef.current;
      if (!element) return;
      element.focus();
      element.setSelectionRange(start, end);
    });
  };

  const insertImage = async (file: File) => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      const result = await uploadImage(formData);
      if (!result.url) {
        toast.error(result.error ?? "The upload failed.");
        return;
      }
      const markdown = `![${file.name.replace(/\.\w+$/, "")}](${result.url})`;
      wrap(markdown, "", "");
      toast.success("Image added. Update the text in brackets to describe it.");
    } finally {
      setIsUploading(false);
    }
  };

  // Buttons describe themselves; the switch keeps ref access inside the click handler.
  type ToolbarAction = "heading" | "subheading" | "bold" | "italic" | "quote" | "bullets" | "numbers" | "link";
  const toolbar: { label: string; icon: typeof Bold; action: ToolbarAction }[] = [
    { label: "Heading", icon: Heading2, action: "heading" },
    { label: "Subheading", icon: Heading1, action: "subheading" },
    { label: "Bold", icon: Bold, action: "bold" },
    { label: "Italic", icon: Italic, action: "italic" },
    { label: "Quote", icon: Quote, action: "quote" },
    { label: "Bullet list", icon: List, action: "bullets" },
    { label: "Numbered list", icon: ListOrdered, action: "numbers" },
    { label: "Link", icon: Link2, action: "link" },
  ];

  const runAction = (action: ToolbarAction) => {
    switch (action) {
      case "heading":
        prefixLines("## ");
        break;
      case "subheading":
        prefixLines("### ");
        break;
      case "bold":
        wrap("**", "**", "bold text");
        break;
      case "italic":
        wrap("_", "_", "italic text");
        break;
      case "quote":
        prefixLines("> ");
        break;
      case "bullets":
        prefixLines("- ");
        break;
      case "numbers":
        prefixLines("1. ");
        break;
      case "link":
        wrap("[", "](https://)", "link text");
        break;
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-1.5 py-1">
        <div className="flex flex-wrap items-center gap-0.5" role="toolbar" aria-label="Formatting">
          {toolbar.map(({ label, icon: ToolbarIcon, action }) => (
            <Button
              key={label}
              type="button"
              variant="ghost"
              size="icon-sm"
              title={label}
              aria-label={label}
              disabled={disabled}
              onClick={() => runAction(action)}
            >
              <ToolbarIcon />
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            title="Insert image"
            aria-label="Insert image"
            disabled={disabled || isUploading}
            onClick={() => fileRef.current?.click()}
          >
            {isUploading ? <LoaderCircle className="animate-spin" /> : <ImagePlus />}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) insertImage(file);
            }}
          />
          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
          <Button type="button" variant="ghost" size="icon-sm" title="Undo" aria-label="Undo" disabled={disabled || history.length === 0} onClick={undo}>
            <Undo />
          </Button>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="write">Write</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {tab === "write" ? (
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => edit(event.target.value)}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          spellCheck={false}
          className="field-sizing-fixed resize-y rounded-none border-0 bg-background font-mono text-[13px] leading-relaxed focus-visible:ring-0"
        />
      ) : (
        <div className="min-h-72 p-5" style={{ minHeight: `calc(${rows} * 1.3rem)` }}>
          <Markdown content={value || "_Nothing to preview yet._"} />
        </div>
      )}
    </div>
  );
}
