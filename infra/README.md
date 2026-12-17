# Infrastructure & Deployment (Track D)

This folder provisions the Paala Pehra backend using **AWS SAM** (`template.yaml`), aligned with **Python 3.12** across all three Lambdas.

## Prerequisites

- AWS CLI configured (`aws configure` or `aws login`)
- AWS SAM CLI installed (`sam --version`)
- Track A (`backend/frost-evaluator/`) merged into `main` (and `shared/replay_frost_night.json` copied into `backend/frost-evaluator/` before `sam build`, or packaged via SAM)

## Deploy

```bash
cd infra
sam build
sam deploy --guided
```

Copy the `ApiBaseUrl` stack output and set `VITE_API_BASE_URL` in **AWS Amplify** environment variables for `frontend/`.

## End-to-End Smoke Test Checklist

1. Invoke `FrostEvaluatorFunction` with `{"plotId": "plot-01", "crop": "potato", "replay": true}` → verify `PENDING_VOICE` item in `PlotsAndAlerts`.
2. Invoke `VoiceNudgeWorkerFunction` with `{"alertId": "plot-01#replay-frost-night"}` → verify MP3 in `AudioBucket` and `ALERT_SENT` in DynamoDB.
3. Open Amplify UI → play Hindi audio → tap **Done / हो गया** → verify `CONFIRMED` in DynamoDB.
4. Trigger `ActionHandlerFunction` with `{"action": "CHECK_ESCALATION", "alertId": "plot-01#replay-frost-night"}` on a fresh `ALERT_SENT` record → verify `familyEscalated: true` and `FAMILY_ESCALATED`.
