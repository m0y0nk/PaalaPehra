# Track B · Hindi Voice & Escalation Pipeline

## B1. DynamoDB Table (`PlotsAndAlerts`)

- **Partition Key**: `alertId` (String, e.g. `plot-01#replay-frost-night` or `plot-01#2026-12-18`)
- **State Transitions**:

```text
PENDING_VOICE  ──(voice-nudge-worker: Polly MP3 + S3 URL)──▶  ALERT_SENT
                                                                  │
                    ┌──(action-handler: CONFIRM)──────────────────┤
                    ▼                                             │
                CONFIRMED                                         │
       (blocks later escalation)                                  │
                                                                  ▼
                                               (action-handler: CHECK_ESCALATION)
                                                                  │
                                                                  ▼
                                                          FAMILY_ESCALATED
                                                      (familyEscalated = true)
```

## B2. `voice-nudge-worker`

- Reads advisory by `alertId` from `PlotsAndAlerts` (or accepts inline payload / DynamoDB Stream `Records`).
- Generates concise Hindi script for `potato` (आलू) or `mustard` (सरसों) with IMD light-irrigation advice.
- Synthesizes MP3 via Amazon Polly (`POLLY_VOICE_ID=Kajal`, `LanguageCode=hi-IN`, falling back to `Aditi` standard if needed).
- Uploads MP3 to `AUDIO_BUCKET` (`advisories/<alertId>.mp3`) and generates a presigned `audioUrl`.
- Updates DynamoDB `status = "ALERT_SENT"`, `audioUrl`, and `sentAtUtc`.

## B3. `action-handler`

- `GET /alert?alertId=...`: Returns the advisory record for the UI.
- `CONFIRM`: Idempotently sets `status = "CONFIRMED"`, `familyEscalated = false`, and `confirmedAtUtc`.
- `CHECK_ESCALATION`: If `status == "ALERT_SENT"` (and optionally older than `minAgeMinutes`), sets `status = "FAMILY_ESCALATED"`, `familyEscalated = true`, and `escalatedAtUtc`. Never overrides `CONFIRMED`.
