<div align="center">

# 🌱 Paala Pehra (पाला पहरा) — Frost Watch

**Voice-first overnight frost protection for Indian farmers, powered by serverless AWS.**

[![AWS](https://img.shields.io/badge/AWS-Lambda%20%7C%20DynamoDB%20%7C%20Polly%20%7C%20S3%20%7C%20EventBridge%20%7C%20Amplify-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white)](infra/template.yaml)
[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](backend/)
[![React](https://img.shields.io/badge/React-19%20%2B%20Vite%20%2B%20Tailwind%20v4-173F2A?style=for-the-badge&logo=react&logoColor=white)](frontend/)
[![Hackathon](https://img.shields.io/badge/Winter%20Hacks%202026-Bharat%20Builds%20Tour-38734C?style=for-the-badge)](#team--acknowledgements)

**Live App:** [paalapehra.amplify.app](https://paalapehra.amplify.app) &nbsp;·&nbsp; **Team:** Netangayhu (`J9JA35`)

</div>

---

## The Problem

Sudden winter frost (*pala*) can devastate standing **potato, mustard, wheat, and pea** crops across North India overnight. While light evening irrigation can protect crops by releasing latent heat as water cools, small-scale farmers face three critical gaps:

1. **Late or generic weather alerts** — regional forecasts rarely translate into actionable, crop-specific advice before sunset.
2. **Literacy & language barriers** — text-heavy English dashboards are hard to act on quickly in the field.
3. **Silent missed alerts** — if a farmer is away or misses an evening warning, nobody in the household knows to step in.

## Our Solution

**Paala Pehra** is an event-driven, bilingual (**हिंदी / English**) frost-watch platform:

- **Evaluates overnight risk (`21:00–07:00 IST`)** using Open-Meteo hourly temperature, dew point, wind speed, and cloud cover for the farmer's geocoded field.
- **Speaks the advisory aloud** via **Amazon Polly** (`hi-IN` MP3 stored in S3) with a single-tap **Done / हो गया** acknowledgement button.
- **Escalates unconfirmed alerts** to a family member automatically if the farmer does not confirm within the evening window.
- **Includes a transparent Confidence Tier** (`HIGH` / `MEDIUM` / `LOW`) with an explicit disclosure: *"Estimated from forecast data—not an in-field sensor."*

---

## Product Showcase

<div align="center">
  <img src="screenshots/landing_page.png" alt="Paala Pehra Landing Page" width="90%" />
  <p><em>Bilingual landing page introducing weather-based frost warnings and Hindi voice guidance</em></p>
</div>

| Features Overview | Farmer Registration (Geocoded) |
| :---: | :---: |
| <img src="screenshots/features.png" alt="Features Section" width="100%" /> | <img src="screenshots/signup_page.png" alt="Farmer Registration Page" width="100%" /> |
| *Three-step workflow: Weather Monitoring, Early Frost Warnings, and Hindi Voice Alerts* | *Captures crop, phone-derived plot ID, and auto-geocodes District + State via Open-Meteo* |

| Live Field Dashboard | Replay Past Frost Night (Demo Mode) |
| :---: | :---: |
| <img src="screenshots/forcast.png" alt="Live Field Dashboard" width="100%" /> | <img src="screenshots/replay_mode.png" alt="Replay Past Frost Night Drawer" width="100%" /> |
| *Overnight min temp, Frost Risk banner, Voice Advisory player, Done button, Family Escalation & Confidence* | *Interactive Scenario A (Farmer Confirms) & Scenario B (Missed Alert → Family Escalation) walkthrough* |

---

## Key Features

- **Real-Time Weather + Transparent Scoring**: Fetches Open-Meteo hourly forecasts (`temperature_2m`, `dew_point_2m`, `wind_speed_10m`, `cloud_cover`), extracts the coldest overnight hour, and computes a 0–8 frost risk score alongside a confidence tier and plain-English caveat.
- **Automatic District Geocoding**: Resolves Indian districts and states to `(lat, lon)` coordinates on registration using the Open-Meteo Geocoding API—zero hardcoded coordinates required.
- **Hindi Voice Advisories (Amazon Polly + S3)**: Synthesizes crisp Hindi MP3 advisories tailored to `potato` (`आलू`), `mustard` (`सरसों`), `wheat` (`गेहूं`), `peas` (`मटर`), or `other` (`फसल`), uploads them to a private S3 bucket, and serves time-limited presigned URLs—with browser `speechSynthesis` (`hi-IN` / `en-IN`) fallback.
- **Idempotent Confirmation & Family Escalation**: Farmers tap **Done / हो गया** to lock status as `CONFIRMED` (blocking any later escalation). Unconfirmed `ALERT_SENT` records transition to `FAMILY_ESCALATED` when the escalation clock fires.
- **Historical Frost-Night Replay Mode**: Replays a real Jan 2023 Aligarh cold-wave dataset (`2.9°C`, `HIGH` risk) through the exact same Lambda → DynamoDB → Polly pipeline so judges can test both scenarios in seconds.
- **Persistent Bilingual UI**: Seamless `हिंदी | EN` toggle persisted in `localStorage` across Landing, Registration, Login, Forgot Password, and Dashboard pages.

---

## Architecture & AWS Integration

Paala Pehra uses a decoupled, event-driven serverless architecture defined in [`infra/template.yaml`](infra/template.yaml):

```mermaid
flowchart LR
    EB1["EventBridge<br/>Afternoon Schedule<br/>(15:30 IST)"] --> FE["FrostEvaluatorFunction<br/>(Python 3.12 Lambda)"]
    UI["Amplify Web App<br/>(React + Vite)"] -->|"POST /replay"| API["API Gateway<br/>(HTTP API)"]
    API --> FE
    OM["Open-Meteo API<br/>(Forecast + Geocoding)"] --> FE
    FE -->|"PutItem<br/>status: PENDING_VOICE"| DDB[("DynamoDB<br/>PlotsAndAlerts")]
    DDB -->|"DynamoDB Stream<br/>(NEW_IMAGE)"| VW["VoiceNudgeWorkerFunction<br/>(Python 3.12 Lambda)"]
    VW -->|"SynthesizeSpeech<br/>(Kajal / Aditi hi-IN)"| POLLY["Amazon Polly"]
    VW -->|"PutObject + Presign"| S3[("Amazon S3<br/>AudioBucket")]
    VW -->|"UpdateItem<br/>status: ALERT_SENT + audioUrl"| DDB
    UI -->|"GET /alert<br/>POST /alerts/{id}/confirm"| API
    API --> AH["ActionHandlerFunction<br/>(Python 3.12 Lambda)"]
    EB2["EventBridge<br/>Escalation Schedule<br/>(16:30 IST)"] -->|"CHECK_ESCALATION"| AH
    AH -->|"UpdateItem<br/>CONFIRMED or FAMILY_ESCALATED"| DDB
```

### How Each AWS Service Is Used

| AWS Service | Resource / Function | Role in Paala Pehra |
|---|---|---|
| **Amazon EventBridge** | `AfternoonFrostSchedule` & `EscalationSchedule` | Triggers daily afternoon evaluation (`10:00 UTC` / `15:30 IST`) and evening escalation checks (`11:00 UTC` / `16:30 IST`, `minAgeMinutes: 45`). |
| **AWS Lambda** | `FrostEvaluatorFunction` | Fetches Open-Meteo overnight forecast (or loads `replay_frost_night.json`), scores frost risk & confidence, and writes `PENDING_VOICE` to DynamoDB. |
| **AWS Lambda** | `VoiceNudgeWorkerFunction` | Triggered by DynamoDB Streams (`NEW_IMAGE`), skips non-`PENDING_VOICE` updates to prevent loops, synthesizes Hindi MP3 via Polly, uploads to S3, and sets `ALERT_SENT`. |
| **AWS Lambda** | `ActionHandlerFunction` | Serves `GET /alert`, `GET /alerts/{alertId}/status`, idempotent `POST /alerts/{alertId}/confirm` (`CONFIRMED`), and `CHECK_ESCALATION` (`FAMILY_ESCALATED`). |
| **Amazon DynamoDB** | `PlotsAndAlerts` (`alertId` PK) | On-demand (`PAY_PER_REQUEST`) single-table state store with `NEW_IMAGE` Streams enabled. |
| **Amazon Polly** | `Kajal` (Neural `hi-IN`) / `Aditi` (Standard fallback) | Generates natural Hindi voice advisories with IMD-aligned light-irrigation guidance. |
| **Amazon S3** | `AudioBucket` | Private bucket (`PublicAccessBlock` enabled, CORS for `GET`/`HEAD`) storing synthesized MP3s accessed via 24-hour presigned URLs. |
| **Amazon API Gateway** | `PaalaPehraApi` (HTTP API) | Exposes `/replay`, `/alert`, `/action`, `/alerts/{alertId}/confirm`, and `/alerts/{alertId}/status` with CORS enabled. |
| **AWS Amplify** | `paalapehra` Hosting | Builds and hosts the React + Vite frontend (`frontend/`) with `VITE_API_BASE_URL` pointing to API Gateway. |

### Advisory State Machine

```text
PENDING_VOICE ──(VoiceNudgeWorkerFunction)──▶ ALERT_SENT
                                                  │
                 ┌──(ActionHandler: CONFIRM)──────┤
                 ▼                                ▼
             CONFIRMED             (ActionHandler: CHECK_ESCALATION)
     (blocks later escalation)                    │
                                                  ▼
                                          FAMILY_ESCALATED
```

---

## Tech Stack

- **Frontend**: React 19, Vite 8, Tailwind CSS v4, React Router v7 (`HashRouter`), Framer Motion, Lucide React
- **Backend**: Python 3.12, `boto3` (lazy-imported so unit tests run offline with zero AWS dependencies)
- **Infrastructure**: AWS SAM ([`infra/template.yaml`](infra/template.yaml))
- **Weather & Geocoding**: Open-Meteo Forecast API & Open-Meteo Geocoding API

---

## Project Structure

```text
PaalaPehra/
├── shared/
│   ├── schema.json                  # Locked 11-key advisory JSON contract
│   ├── constants.json               # Shared enums (crops, risk, confidence, statuses)
│   ├── mockAlert.json               # Sample payload for offline testing
│   └── replay_frost_night.json      # Historical Jan 2023 frost-night fixture
├── backend/
│   ├── frost-evaluator/             # Lambda 1: weather/replay scorer & confidence engine
│   ├── voice-nudge-worker/          # Lambda 2: Hindi script + Polly MP3 + S3 + DynamoDB
│   ├── action-handler/              # Lambda 3: GET, CONFIRM, and CHECK_ESCALATION
│   └── TRACK_B_STATE_MACHINE.md     # State machine & transition reference
├── frontend/                        # React + Vite mobile-first web app (AWS Amplify)
├── infra/
│   ├── template.yaml                # AWS SAM template (DynamoDB, S3, 3 Lambdas, HTTP API, EventBridge)
│   ├── smoke_test.py                # Offline & live end-to-end verification script
│   └── README.md                    # SAM & Amplify deployment guide
└── screenshots/                     # Application UI screenshots
```

---

## Getting Started Locally

### Prerequisites
- **Node.js** 18+ and **npm**
- **Python** 3.12+
- *(Optional for cloud deploy)* **AWS CLI** and **AWS SAM CLI**

### 1. Run Backend Unit & End-to-End Tests (Offline, No AWS Required)

```bash
python3 backend/frost-evaluator/test_local.py
python3 backend/voice-nudge-worker/test_local.py
python3 backend/action-handler/test_local.py
python3 infra/smoke_test.py
```

### 2. Run the Frontend Locally

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173`.
- Without `VITE_API_BASE_URL`, the app runs in **Demo / Mock Mode** while still fetching real Open-Meteo geocoding and overnight forecasts for your registered location.
- To connect to a deployed AWS backend, create `frontend/.env.local`:
  ```env
  VITE_API_BASE_URL=https://<your-api-id>.execute-api.ap-south-1.amazonaws.com
  ```

### 3. Deploy to AWS (SAM + Amplify)

```bash
cd infra
sam build
sam deploy --guided
```

Run the live smoke test against the `ApiBaseUrl` stack output:

```bash
python3 infra/smoke_test.py https://<your-api-id>.execute-api.ap-south-1.amazonaws.com
```

---

## Future Improvements

- **Real SMS / WhatsApp Delivery**: Integrate Amazon SNS or WhatsApp Business API for automated family nudges when `FAMILY_ESCALATED` triggers.
- **Server-Side Farmer Registry**: Persist farmer profiles, multiple plots, and family contacts in DynamoDB with Cognito OTP authentication.
- **Dynamic Multi-Plot Escalation**: Have `EscalationSchedule` query a GSI on `status = ALERT_SENT` rather than checking a single default `alertId`.
- **Hyperlocal Sensor Calibration**: Optionally pair regional Open-Meteo forecasts with low-cost in-field temperature sensors for `HIGH` confidence micro-climate alerts.

---

## Team & Acknowledgements

Built by **Team Netangayhu (`J9JA35`)** for **Winter Hacks 2026 · Bharat Builds Tour (AWS Builder Center)**:

- **Aditya Jaipuriar**
- **Hiten Upreti**
- **Mayank Soni**
- **Kumar Gaurav**

Acknowledgements:
- **Open-Meteo** for free, open-access weather forecast and geocoding APIs.
- **India Meteorological Department (IMD)** frost-mitigation guidance on light evening irrigation.
- **AWS Builder Center** for hosting Winter Hacks 2026 and providing serverless tooling.

Working: https://www.youtube.com/watch?v=NHg-McWPgQ8
