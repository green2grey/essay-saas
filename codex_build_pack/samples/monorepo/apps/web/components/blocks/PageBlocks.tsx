'use client';

import React from "react";
import type { Block } from "./blocks";
import { Button } from "../ui/button";
import { DatabaseTableView } from "../../app/_components/DatabaseTableView";
import { MarkdownRenderer } from "../markdown/MarkdownRenderer";

/**
 * Minimal Notion-like block renderer.
 * Codex should:
 * - persist blocks via API
 * - implement move up/down + delete
 * - implement insert menu
 */
export function PageBlocks(props: {
  blocks: Block[];
  onChange: (blocks: Block[]) => void;
}) {
  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= props.blocks.length) return;
    const next = [...props.blocks];
    const tmp = next[i];
    next[i] = next[j];
    next[j] = tmp;
    props.onChange(next);
  }

  function remove(i: number) {
    const next = props.blocks.filter((_, idx) => idx !== i);
    props.onChange(next);
  }

  return (
    <div className="px-6 py-4 space-y-4">
      {props.blocks.map((b, i) => (
        <section key={b.id} className="rounded-md border border-border bg-background">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <div className="text-sm font-medium">{b.title ?? blockLabel(b.type)}</div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => move(i, -1)}>Up</Button>
              <Button variant="ghost" size="sm" onClick={() => move(i, 1)}>Down</Button>
              <Button variant="destructive" size="sm" onClick={() => remove(i)}>Delete</Button>
            </div>
          </div>

          <div className="p-4">
            <BlockBody block={b} />
          </div>
        </section>
      ))}

      <Button
        variant="outline"
        onClick={() => props.onChange([...props.blocks, { id: crypto.randomUUID(), type: "divider", config: {} } as any])}
      >
        + Add block
      </Button>
    </div>
  );
}

function BlockBody(props: { block: Block }) {
  const b = props.block;
  if (b.type === "database") {
    // placeholder: use real TanStack table + data
    return (
      <DatabaseTableView
        title={b.config.databaseType === "documents" ? "Documents" : "Runs"}
        columns={["Title", "Status"]}
        rows={[
          ["Example row", "READY"],
          ["Example row 2", "PROCESSING"]
        ]}
      />
    );
  }
  if (b.type === "editor") {
    return <div className="text-sm text-muted-foreground">Editor block placeholder (storageKey: {b.config.storageKey})</div>;
  }
  if (b.type === "run_output") {
    return <MarkdownRenderer markdown={"# Latest Final Output\n\n(placeholder)"} />;
  }
  if (b.type === "divider") {
    return <hr className="border-border" />;
  }
  if (b.type === "callout") {
    return <div className="rounded-md border border-border bg-surface p-3 text-sm">{b.config.text}</div>;
  }
  if (b.type === "metrics") {
    return <div className="grid grid-cols-3 gap-3">
      <Metric label="Docs" value="12" />
      <Metric label="Runs" value="34" />
      <Metric label="Approvals" value="1" />
    </div>;
  }
  return <div className="text-sm text-muted-foreground">Unknown block</div>;
}

function Metric(props: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-surface p-3">
      <div className="text-xs text-muted-foreground">{props.label}</div>
      <div className="text-xl font-semibold">{props.value}</div>
    </div>
  );
}

function blockLabel(type: Block["type"]): string {
  return {
    database: "Database",
    editor: "Editor",
    run_output: "Run output",
    metrics: "Metrics",
    divider: "Divider",
    callout: "Callout"
  }[type];
}
