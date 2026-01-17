'use client';

import React from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { cn } from "../../lib/utils";

/**
 * Notion-like BlockEditor using TipTap.
 * - Minimal block set (heading, paragraph, bullet/ordered list, code block, blockquote)
 * - Styled to match markdown renderer
 *
 * Persist:
 * - simplest: store as HTML or JSON
 * - recommended: store as JSON and also derive Markdown for export
 */
export function BlockEditor(props: {
  value?: string; // initial HTML or JSON-stringified doc
  placeholder?: string;
  onChange?: (doc: { html: string; json: any }) => void;
  className?: string;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        codeBlock: true,
        blockquote: true
      }),
      Placeholder.configure({
        placeholder: props.placeholder ?? "Write…"
      })
    ],
    content: props.value ?? "",
    editorProps: {
      attributes: {
        class: cn(
          "min-h-[160px] text-sm leading-6 text-foreground outline-none",
          // Notion-like selection feel
          "selection:bg-primary/15"
        )
      }
    },
    onUpdate({ editor }) {
      props.onChange?.({ html: editor.getHTML(), json: editor.getJSON() });
    }
  });

  return (
    <div className={cn("rounded-md border border-border bg-background px-4 py-3 shadow-subtle", props.className)}>
      <EditorContent editor={editor} />
      <EditorHelp />
    </div>
  );
}

function EditorHelp() {
  return (
    <div className="mt-3 text-xs text-muted-foreground">
      <span className="mr-2">Tips:</span>
      <kbd className="rounded-sm border border-border bg-surface px-1">Cmd</kbd>+
      <kbd className="rounded-sm border border-border bg-surface px-1">B</kbd> bold •
      <kbd className="ml-2 rounded-sm border border-border bg-surface px-1">Cmd</kbd>+
      <kbd className="rounded-sm border border-border bg-surface px-1">Shift</kbd>+
      <kbd className="rounded-sm border border-border bg-surface px-1">7</kbd> ordered list
    </div>
  );
}
