export type Block =
  | { id: string; type: "database"; title?: string; config: { databaseType: "documents"|"runs"; viewId?: string|null } }
  | { id: string; type: "editor"; title?: string; config: { storageKey: string } }
  | { id: string; type: "run_output"; title?: string; config: { source: "latest_final"; showCitations?: boolean } }
  | { id: string; type: "metrics"; title?: string; config: { } }
  | { id: string; type: "divider"; title?: string; config: { } }
  | { id: string; type: "callout"; title?: string; config: { tone: "info"|"warning"; text: string } };
