import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "cn";

import { SmartImage } from "@/components/shared/smart-image";

/** Renders markdown with the site's typography (see `.prose` in globals.css). */
export function Markdown({ content, className }: { content: string; className?: string }) {
  if (!content) return null;

  return (
    <div className={cn("prose", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) =>
            href?.startsWith("/") ? (
              <a href={href}>{children}</a>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
          img: ({ src, alt }) =>
            typeof src === "string" ? (
              <SmartImage src={src} alt={alt ?? ""} width={1200} height={675} className="h-auto w-full" />
            ) : null,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
