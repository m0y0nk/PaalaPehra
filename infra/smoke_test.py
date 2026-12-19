"""End-to-end Track D smoke test (offline pipeline + optional live API check).

Usage:
  python3 infra/smoke_test.py                          # Offline end-to-end check
  python3 infra/smoke_test.py https://<api-id>.execute-api.ap-south-1.amazonaws.com
"""

import importlib.util
import json
import sys
import urllib.request
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[1]


def _load_module(name: str, file_path: Path):
    parent_dir = str(file_path.parent)
    if parent_dir not in sys.path:
        sys.path.insert(0, parent_dir)
    spec = importlib.util.spec_from_file_location(name, str(file_path))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run_offline_e2e() -> None:
    evaluator = _load_module("frost_eval_handler", ROOT / "backend" / "frost-evaluator" / "handler.py")
    voice_worker = _load_module("voice_worker_handler", ROOT / "backend" / "voice-nudge-worker" / "handler.py")
    action_handler = _load_module("action_handler", ROOT / "backend" / "action-handler" / "handler.py")

    dynamo_store = {}

    def put_item(item):
        dynamo_store[item["alertId"]] = dict(item)

    def get_item(alert_id: str):
        return dynamo_store.get(alert_id)

    def update_voice(alert_id: str, audio_url: str, sent_at: str):
        dynamo_store[alert_id]["audioUrl"] = audio_url
        dynamo_store[alert_id]["status"] = "ALERT_SENT"
        dynamo_store[alert_id]["sentAtUtc"] = sent_at

    def update_action(alert_id: str, fields: dict):
        dynamo_store[alert_id].update(fields)
        return dynamo_store[alert_id]

    # 1. Track A: Evaluate replay frost night -> PENDING_VOICE
    advisory = evaluator.evaluate_plot(
        {"plotId": "plot-01", "crop": "potato", "replay": True},
        writer=put_item,
    )
    assert advisory["status"] == "PENDING_VOICE"
    alert_id = advisory["alertId"]

    # 2. Track B (Voice): Simulate DynamoDB Stream NEW_IMAGE -> ALERT_SENT
    stream_event = {
        "Records": [
            {
                "dynamodb": {
                    "NewImage": {
                        "alertId": {"S": alert_id},
                        "status": {"S": "PENDING_VOICE"},
                    }
                }
            }
        ]
    }
    voiced = voice_worker.process_voice_nudge(
        stream_event,
        reader=get_item,
        synthesizer=lambda text, aid: f"https://mock-s3.local/{aid.replace('#', '_')}.mp3",
        updater=update_voice,
    )
    assert voiced["status"] == "ALERT_SENT"
    assert voiced["audioUrl"].endswith(".mp3")

    # 3. Track B (Stream loop guard): ALERT_SENT stream event must be skipped
    skipped = voice_worker.process_voice_nudge(
        {
            "Records": [
                {
                    "dynamodb": {
                        "NewImage": {
                            "alertId": {"S": alert_id},
                            "status": {"S": "ALERT_SENT"},
                        }
                    }
                }
            ]
        }
    )
    assert skipped.get("skipped") is True

    # 4. Track C -> Track B (Confirm): Farmer taps Done -> CONFIRMED
    confirmed = action_handler.handle_action(
        {"httpMethod": "POST", "pathParameters": {"alertId": alert_id}, "body": json.dumps({"action": "CONFIRM"})},
        reader=get_item,
        writer=update_action,
    )
    assert confirmed["status"] == "CONFIRMED"
    assert confirmed["familyEscalated"] is False

    print("PASS: Offline end-to-end replay pipeline verified (PENDING_VOICE -> ALERT_SENT -> CONFIRMED).")


def run_live_smoke(base_url: str) -> None:
    base = base_url.rstrip("/")

    def _req(method: str, path: str, body: dict = None):
        data = json.dumps(body).encode("utf-8") if body is not None else None
        req = urllib.request.Request(
            f"{base}{path}",
            data=data,
            method=method,
            headers={"Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=15) as resp:
            return json.loads(resp.read().decode("utf-8"))

    replay = _req("POST", "/replay", {"plotId": "plot-01", "crop": "potato", "replay": True})
    alert_id = replay["alertId"]
    print("1. Replay triggered:", alert_id, replay["status"])

    fetched = _req("GET", f"/alert?alertId={urllib.parse.quote(alert_id)}")
    print("2. Fetched alert:", fetched["status"], fetched.get("audioUrl"))

    confirmed = _req("POST", f"/alerts/{urllib.parse.quote(alert_id)}/confirm", {"action": "CONFIRM", "alertId": alert_id})
    print("3. Confirmed alert:", confirmed["status"])


if __name__ == "__main__":
    run_offline_e2e()
    if len(sys.argv) > 1:
        run_live_smoke(sys.argv[1])
