'use client';

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Notion-like Markdown renderer.
 * - Avoid heavy typography; keep dense and readable.
 * - Uses semantic tokens via Tailwind classes.
 */
export function MarkdownRenderer(props: { markdown: string }) {
  return (
    <div className="px-6 py-4">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="text-2xl font-semibold tracking-[-0.01em] mb-3">{children}</h1>,
          h2: ({ children }) => <h2 className="text-xl font-semibold tracking-[-0.01em] mt-6 mb-2">{children}</h2>,
          h3: ({ children }) => <h3 className="text-lg font-semibold mt-5 mb-2">{children}</h3>,
          p: ({ children }) => <p className="text-sm leading-6 text-foreground mb-3">{children}</p>,
          ul: ({ children }) => <ul className="pl-5 list-disc text-sm leading-6 mb-3">{children}</ul>,
          ol: ({ children }) => <ol className="pl-5 list-decimal text-sm leading-6 mb-3">{children}</ol>,
          li: ({ children }) => <li className="mb-1">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-border pl-4 text-sm text-muted-foreground my-4">{children}</blockquote>
          ),
          code: ({ children }) => (
            <code className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-xs">{children}</code>
          ),
          pre: ({ children }) => (
            <pre className="rounded-md border border-border bg-surface px-3 py-2 overflow-auto text-xs font-mono my-4">
              {children}
            </pre>
          )
        }}
      >
        {props.markdown}
      </ReactMarkdown>
    </div>
  );
}
