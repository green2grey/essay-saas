'use client';

import React, { ReactNode, useState } from "react";

/**
 * Notion-like shell:
 * - left sidebar
 * - topbar
 * - content canvas
 * - optional right drawer (context)
 *
 * This is intentionally minimal; Codex should later migrate to Tailwind/shadcn.
 */
export function AppShell(props: {
  sidebar: ReactNode;
  topbar: ReactNode;
  children: ReactNode;
  rightDrawer?: ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", height: "100vh" }}>
      <aside style={{ borderRight: "1px solid #e5e5e5", padding: 12, overflow: "auto" }}>
        {props.sidebar}
      </aside>

      <div style={{ display: "grid", gridTemplateRows: "56px 1fr", position: "relative" }}>
        <header
          style={{
            borderBottom: "1px solid #e5e5e5",
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {props.topbar}
          </div>

          {props.rightDrawer ? (
            <button
              onClick={() => setDrawerOpen((v) => !v)}
              style={{ border: "1px solid #ddd", padding: "6px 10px", borderRadius: 8 }}
            >
              {drawerOpen ? "Close" : "Open"} context
            </button>
          ) : null}
        </header>

        <main style={{ overflow: "auto" }}>{props.children}</main>

        {props.rightDrawer && drawerOpen ? (
          <section
            style={{
              position: "absolute",
              top: 56,
              right: 0,
              height: "calc(100% - 56px)",
              width: 420,
              borderLeft: "1px solid #e5e5e5",
              background: "white",
              overflow: "auto",
              padding: 12
            }}
          >
            {props.rightDrawer}
          </section>
        ) : null}
      </div>
    </div>
  );
}
