'use client';

import React, { useEffect, useMemo, useState } from "react";
import { Command } from "cmdk";
import { cn } from "../../lib/utils";

/**
 * Notion-like command palette using cmdk.
 * - Cmd/Ctrl+K to open
 * - Quick actions + entity search results
 */
export function CommandPalette(props: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  items: { id: string; label: string; group?: string; onSelect: () => void }[];
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isK = e.key.toLowerCase() === "k";
      const meta = e.metaKey || e.ctrlKey;
      if (meta && isK) {
        e.preventDefault();
        props.onOpenChange(!props.open);
      }
      if (e.key === "Escape") props.onOpenChange(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [props.open]);

  if (!props.open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/20" onClick={() => props.onOpenChange(false)} />
      <div className="fixed left-1/2 top-24 w-[640px] -translate-x-1/2 rounded-md border border-border bg-background shadow-dialog">
        <Command className="w-full" shouldFilter={true}>
          <Command.Input
            value={query}
            onValueChange={setQuery}
            placeholder="Search or type a command…"
            className="h-11 w-full border-b border-border bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Command.List className="max-h-[420px] overflow-auto py-1">
            <Command.Empty className="px-4 py-3 text-sm text-muted-foreground">No results.</Command.Empty>
            {props.items.map((it) => (
              <Command.Item
                key={it.id}
                value={it.label}
                onSelect={() => {
                  it.onSelect();
                  props.onOpenChange(false);
                }}
                className={cn(
                  "mx-1 rounded-sm px-3 py-2 text-sm cursor-pointer",
                  "data-[selected=true]:bg-surface-2"
                )}
              >
                {it.label}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
