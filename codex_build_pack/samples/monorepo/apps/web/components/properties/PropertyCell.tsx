'use client';

import React from "react";
import { cn } from "../../lib/utils";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export type Property =
  | { key: string; label: string; type: "text"; value: string }
  | { key: string; label: string; type: "number"; value: number }
  | { key: string; label: string; type: "toggle"; value: boolean }
  | { key: string; label: string; type: "select"; value: string; options: string[] }
  | { key: string; label: string; type: "multiselect"; value: string[]; options?: string[] }
  | { key: string; label: string; type: "people"; value: { user_id: string; name: string }[] }
  | { key: string; label: string; type: "date"; value: string | null } // YYYY-MM-DD
  | { key: string; label: string; type: "relation"; value: { id: string; title: string; href: string }[] }
  | { key: string; label: string; type: "rollup"; value: string | number };

export function PropertyCell(props: {
  p: Property;
  onPatch: (key: string, value: any) => Promise<void>;
}) {
  const p = props.p;

  if (p.type === "text") {
    return <Input defaultValue={p.value} onBlur={(e) => props.onPatch(p.key, e.target.value)} />;
  }

  if (p.type === "multiselect") {
    return (
      <div className="flex flex-wrap gap-2">
        {p.value.map((t) => (
          <Badge key={t} variant="default">{t}</Badge>
        ))}
        <Button variant="ghost" size="sm" onClick={() => props.onPatch(p.key, [...p.value, "NewTag"])}>
          + Add
        </Button>
      </div>
    );
  }

  if (p.type === "people") {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {p.value.map((u) => (
          <Badge key={u.user_id} variant="default">{u.name}</Badge>
        ))}
        <Button variant="ghost" size="sm" onClick={() => props.onPatch(p.key, p.value)}>
          + Assign
        </Button>
      </div>
    );
  }

  if (p.type === "date") {
    return (
      <input
        type="date"
        defaultValue={p.value ?? ""}
        className="h-8 rounded-sm border border-border bg-background px-3 text-sm"
        onBlur={(e) => props.onPatch(p.key, e.target.value || null)}
      />
    );
  }

  if (p.type === "relation") {
    return (
      <div className="flex flex-wrap gap-2">
        {p.value.map((r) => (
          <a key={r.id} href={r.href} className="h-7 rounded-sm border border-border bg-surface px-2 text-sm hover:bg-surface-2">
            {r.title}
          </a>
        ))}
        <Button variant="ghost" size="sm" onClick={() => props.onPatch(p.key, p.value)}>
          + Link
        </Button>
      </div>
    );
  }

  if (p.type === "rollup") {
    return <div className="text-sm text-foreground">{String(p.value)}</div>;
  }

  // fallback
  return <div className="text-sm text-muted-foreground">Unsupported</div>;
}
