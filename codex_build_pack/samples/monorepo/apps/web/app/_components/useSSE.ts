'use client';

import { useEffect, useRef, useState } from "react";

export type SSEEvent = { type: string; payload?: any; ts?: string };

/**
 * useSSE: minimal SSE subscription hook.
 * - url should include auth via cookies or proxy route
 * - on reconnect, server should replay recent events (DB-backed)
 */
export function useSSE(url: string) {
  const [events, setEvents] = useState<SSEEvent[]>([]);
  const [status, setStatus] = useState<"connecting" | "live" | "error">("connecting");
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    const es = new EventSource(url);
    esRef.current = es;
    es.onopen = () => setStatus("live");
    es.onerror = () => setStatus("error");

    es.onmessage = (e: MessageEvent) => {
      try {
        const data = JSON.parse(e.data);
        setEvents((prev) => [...prev, { type: (data?.type ?? "message"), ...data }]);
      } catch {
        // ignore
      }
    };

    return () => {
      es.close();
      esRef.current = null;
    };
  }, [url]);

  return { events, status };
}
