'use client';

import { useEffect, useMemo, useState } from "react";

type RunEvent = { type: string; payload?: any; ts?: string };

export default function RunViewer() {
  const [events, setEvents] = useState<RunEvent[]>([]);
  const [status, setStatus] = useState<string>("Connecting…");

  const runId = "run_demo"; // replace with route param in real app

  useEffect(() => {
    const es = new EventSource(`/api/proxy/runs/${runId}/events`);
    es.onopen = () => setStatus("Live");
    es.onerror = () => setStatus("Disconnected (retrying)");
    es.addEventListener("run.step.started", (e: MessageEvent) => setEvents((prev) => [...prev, JSON.parse(e.data)]));
    es.addEventListener("run.step.completed", (e: MessageEvent) => setEvents((prev) => [...prev, JSON.parse(e.data)]));
    es.addEventListener("run.completed", (e: MessageEvent) => setEvents((prev) => [...prev, JSON.parse(e.data)]));
    return () => es.close();
  }, []);

  return (
    <main style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Run viewer</h1>
      <p>Status: {status}</p>
      <h2>Events</h2>
      <pre style={{ background: "#f4f4f4", padding: 12, borderRadius: 8, overflow: "auto" }}>
        {JSON.stringify(events, null, 2)}
      </pre>
    </main>
  );
}
