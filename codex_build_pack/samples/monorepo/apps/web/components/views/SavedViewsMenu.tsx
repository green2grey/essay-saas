'use client';

import React, { useMemo, useState } from "react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";

/**
 * Minimal SavedViewsMenu skeleton.
 * Codex should replace with Radix dropdown + rename/duplicate/set-default actions.
 */
export type SavedView = {
  view_id: string;
  name: string;
  is_default: boolean;
  is_pinned: boolean;
};

export function SavedViewsMenu(props: {
  views: SavedView[];
  currentViewId?: string | null;
  onSelect: (viewId: string | null) => void;
  onCreate: () => void;
}) {
  const current = props.views.find(v => v.view_id === props.currentViewId) ?? null;
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="md" onClick={() => props.onCreate()}>
        + View
      </Button>
      <div className="flex items-center gap-1">
        {props.views.map((v) => (
          <button
            key={v.view_id}
            onClick={() => props.onSelect(v.view_id)}
            className={cn(
              "h-8 rounded-sm border border-border px-3 text-sm hover:bg-surface-2",
              props.currentViewId === v.view_id ? "bg-surface-2 font-medium" : "bg-surface"
            )}
          >
            {v.name}
          </button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground">
        Current: {current?.name ?? "URL view"}
      </div>
    </div>
  );
}
