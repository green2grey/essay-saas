'use client';

import React from "react";

/**
 * Placeholder for Notion-like database table.
 * Codex should replace this with TanStack Table + virtualization:
 * - Sticky header
 * - URL-driven sort/filter/search
 * - Row click navigation
 */
export function DatabaseTableView(props: { title: string; columns: string[]; rows: string[][] }) {
  return (
    <section className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{props.title}</h2>
        <div className="text-xs text-muted-foreground">Table view</div>
      </div>

      <div className="overflow-hidden rounded-md border border-border">
        <div className="grid" style={{ gridTemplateColumns: `repeat(${props.columns.length}, minmax(0, 1fr))` }}>
          {props.columns.map((c) => (
            <div key={c} className="bg-surface px-3 py-2 text-xs font-medium text-muted-foreground border-b border-border">
              {c}
            </div>
          ))}
          {props.rows.map((r, i) =>
            r.map((cell, j) => (
              <div
                key={`${i}-${j}`}
                className="px-3 py-2 text-sm border-b border-border hover-surface"
                style={{ height: "var(--row-height)" }}
              >
                {cell}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
