# Infrastructure & Deployment (Track D)

This folder provisions the Paala Pehra backend using **AWS SAM** (`template.yaml`), aligned with **Python 3.12** across all three Lambdas.

## Prerequisites

- AWS CLI configured (`aws configure` or `aws login`) in `ap-south-1`
- AWS SAM CLI (`brew install aws-sam-cli`)

## Deploy Backend (AWS SAM)

```bash
cd infra
sam build
sam deploy --guided
```

Suggested `sam deploy --guided` answers:
- **Stack Name**: `paala-pehra`
- **AWS Region**: `ap-south-1`
- **Confirm changes before deploy**: `Y`
- **Allow SAM CLI IAM role creation**: `Y`
- **Disable rollback**: `N`

Copy the `ApiBaseUrl` stack output after deployment.

## Deploy Frontend (AWS Amplify)

1. Connect the `m0y0nk/PaalaPehra` GitHub repo (`main` branch) in **AWS Amplify Hosting**.
2. Set the app root / build settings to `frontend/`:
   - Build command: `npm ci && npm run build`
   - Output directory: `dist`
3. Add environment variable in Amplify:
   - `VITE_API_BASE_URL` = `<ApiBaseUrl from SAM output>`

## Smoke Test (D2)

```bash
# Offline end-to-end test (no AWS required)
python3 infra/smoke_test.py

# Live deployed API smoke test
python3 infra/smoke_test.py https://<api-id>.execute-api.ap-south-1.amazonaws.com
```
