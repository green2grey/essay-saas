# Run Events (v1)

## Event Envelope (required fields)

```json
{
  "schemaVersion": 1,
  "eventId": "evt_...",
  "seq": 1,
  "ts": "2026-01-17T00:00:00Z",
  "tenantId": "ten_...",
  "projectId": "prj_...",
  "runId": "run_...",
  "stage": "plan|retrieve|draft|critique|revise|finalize",
  "type": "run.stage.started",
  "severity": "info|warn|error",
  "actor": { "kind": "system|user", "id": "..." },
  "correlationId": "corr_...",
  "idempotencyKey": "ikey_...",
  "payload": {}
}
```

### Notes
- `seq` is monotonic per run.
- `idempotencyKey` prevents duplicate event writes on retries.
- `correlationId` ties related events across services.
- Events are persisted in app-db and streamed via SSE.
