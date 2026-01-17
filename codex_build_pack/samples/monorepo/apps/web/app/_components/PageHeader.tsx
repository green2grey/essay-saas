'use client';

import React from "react";

export function PageHeader(props: {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  right?: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div style={{ padding: "18px 22px", borderBottom: "1px solid #eee" }}>
      {props.breadcrumbs?.length ? (
        <div style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>
          {props.breadcrumbs.map((b, i) => (
            <span key={i}>
              {b.href ? (
                <a href={b.href} style={{ color: "#666", textDecoration: "none" }}>
                  {b.label}
                </a>
              ) : (
                b.label
              )}
              {i < props.breadcrumbs!.length - 1 ? " / " : ""}
            </span>
          ))}
        </div>
      ) : null}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 28, margin: 0 }}>{props.title}</h1>
          {props.subtitle ? <p style={{ margin: "6px 0 0", color: "#666" }}>{props.subtitle}</p> : null}
        </div>
        <div>{props.right}</div>
      </div>
    </div>
  );
}
