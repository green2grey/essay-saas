'use client';

import React, { useState } from "react";

/**
 * Notion-like "Properties" grid. Minimal day-1 implementation:
 * - renders key/value pairs
 * - inline edit for text/number/toggle/select
 * - calls onPatch(propertyKey, value)
 */
export type Property =
  | { key: string; label: string; type: "text"; value: string }
  | { key: string; label: string; type: "number"; value: number }
  | { key: string; label: string; type: "toggle"; value: boolean }
  | { key: string; label: string; type: "select"; value: string; options: string[] };

export function PropertiesGrid(props: {
  properties: Property[];
  onPatch: (key: string, value: unknown) => Promise<void>;
}) {
  return (
    <div style={{ padding: "14px 22px", display: "grid", gridTemplateColumns: "160px 1fr", gap: "10px 16px" }}>
      {props.properties.map((p) => (
        <PropertyRow key={p.key} p={p} onPatch={props.onPatch} />
      ))}
    </div>
  );
}

function PropertyRow(props: { p: Property; onPatch: (key: string, value: unknown) => Promise<void> }) {
  const { p } = props;
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function save(val: unknown) {
    setSaving(true);
    setErr(null);
    try {
      await props.onPatch(p.key, val);
    } catch (e: any) {
      setErr(e?.message ?? "Failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div style={{ fontSize: 12, color: "#666", paddingTop: 6 }}>{p.label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {p.type === "text" ? (
          <input defaultValue={p.value} onBlur={(e) => save(e.target.value)} style={inputStyle} />
        ) : p.type === "number" ? (
          <input type="number" defaultValue={p.value} onBlur={(e) => save(Number(e.target.value))} style={inputStyle} />
        ) : p.type === "toggle" ? (
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" defaultChecked={p.value} onChange={(e) => save(e.target.checked)} />
            <span style={{ fontSize: 13 }}>{p.value ? "On" : "Off"}</span>
          </label>
        ) : p.type === "select" ? (
          <select defaultValue={p.value} onChange={(e) => save(e.target.value)} style={inputStyle}>
            {p.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ) : null}

        {saving ? <span style={{ fontSize: 12, color: "#666" }}>Saving…</span> : null}
        {err ? <span style={{ fontSize: 12, color: "crimson" }}>{err}</span> : null}
      </div>
    </>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  border: "1px solid #ddd",
  borderRadius: 8,
  padding: "8px 10px",
  fontSize: 13
};
