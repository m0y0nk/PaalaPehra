# Paala Pehra (Frost Watch)

**Team Netangayhu (`J9JA35`)** · Winter Hacks · Bharat Builds Tour · AWS Builder Center (Dec 17–20, 2026 IST)

Each afternoon, **Paala Pehra** checks the overnight forecast for a farmer's field. If frost is likely on **mustard (सरसों)** or **potato (आलू)**, it synthesizes a concise Hindi voice note suggesting light irrigation that evening (aligned with IMD guidance). The farmer taps **Done / हो गया** to confirm, or a family member gets nudged if unconfirmed after 45–60 minutes.

## Architecture & Tech Stack

- **Backend**: Python 3.12 AWS Lambdas + `boto3` (lazy-imported so local tests run without AWS packages)
  - `backend/frost-evaluator/` *(Track A — on `track-a/evaluator`)*: Open-Meteo forecast / replay fixture scorer → DynamoDB `PlotsAndAlerts` (`PENDING_VOICE`)
  - `backend/voice-nudge-worker/` *(Track B)*: Generates Hindi script + Amazon Polly MP3 → S3 `AUDIO_BUCKET` → DynamoDB (`ALERT_SENT`)
  - `backend/action-handler/` *(Track B)*: Handles `GET /alert`, `CONFIRM` (`CONFIRMED`), and `CHECK_ESCALATION` (`FAMILY_ESCALATED`)
- **State & Storage**: Amazon DynamoDB (`PlotsAndAlerts`, PK: `alertId`) + Amazon S3 (`AUDIO_BUCKET`)
- **Scheduling**: Amazon EventBridge Scheduler (daily afternoon check + 60-min escalation check)
- **Frontend**: Vite + React mobile-first web app in `frontend/` deployed on **AWS Amplify**
- **Infrastructure**: AWS SAM (`infra/template.yaml`)

## Repository Layout

```text
PaalaPehra/
├── shared/
│   ├── schema.json               # Locked 11-key advisory contract
│   ├── constants.json            # Shared enums (crops, risk, confidence, statuses)
│   ├── mockAlert.json            # Sample payload for offline UI/backend testing
│   └── replay_frost_night.json   # Historical frost-night fixture (Track A)
├── backend/
│   ├── frost-evaluator/          # Track A (Lambda 1, Python 3.12)
│   ├── voice-nudge-worker/       # Track B (Lambda 2, Python 3.12 + Polly + S3)
│   └── action-handler/           # Track B (Lambda 3, Python 3.12 + DynamoDB)
├── frontend/                     # Track C (Vite + React, Amplify)
└── infra/                        # Track D (AWS SAM template.yaml + deploy guide)
```

## Parallel Track Workflow

Cut feature branches from `main`:
- `track-a/evaluator` — Forecast, confidence scorer, replay fixture
- `track-b/voice-escalation` — `voice-nudge-worker`, `action-handler`, Polly + DynamoDB transitions
- `track-c/frontend` — Mobile-first Amplify UI
- `track-d/infra-demo` — `infra/template.yaml`, end-to-end smoke test, demo video & field quote

> **Important:** Do not rename the 11 keys in `shared/schema.json` without updating all four tracks.

## Quick Local Run

```bash
# Track B local tests (no AWS credentials needed)
python3 backend/voice-nudge-worker/test_local.py
python3 backend/action-handler/test_local.py

# Track C frontend (uses shared/mockAlert.json when VITE_API_BASE_URL is unset)
cd frontend && npm install && npm run dev
```
