import json
import os
import sys
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from handler import build_voice_script_hindi, lambda_handler, process_voice_nudge


def main() -> None:
    schema_path = HERE.parents[1] / "shared" / "schema.json"
    sample = json.loads(schema_path.read_text(encoding="utf-8"))
    sample["status"] = "PENDING_VOICE"
    sample["audioUrl"] = ""

    # 1. Inline advisory -> Polly mock -> ALERT_SENT with exact 11-key schema
    updated_records = []

    def mock_synth(text: str, alert_id: str) -> str:
        assert "आलू" in text or "सरसों" in text
        return f"https://mock-s3.local/{alert_id.replace('#', '_')}.mp3"

    def mock_update(alert_id: str, audio_url: str, sent_at: str) -> None:
        updated_records.append((alert_id, audio_url, sent_at))

    out = process_voice_nudge(
        sample,
        synthesizer=mock_synth,
        updater=mock_update,
    )
    assert set(out.keys()) == set(sample.keys()), "Output keys must match shared/schema.json"
    assert out["status"] == "ALERT_SENT"
    assert out["audioUrl"].endswith(".mp3")
    assert len(updated_records) == 1

    # 2. Reader lookup (simulating DynamoDB Decimal values + mustard script fallback)
    def mock_reader(alert_id: str):
        return {
            **sample,
            "alertId": alert_id,
            "crop": "mustard",
            "minTempC": Decimal("1.8"),
            "adviceHindi": "",
        }

    out_mustard = process_voice_nudge(
        {"Records": [{"dynamodb": {"NewImage": {"alertId": {"S": "plot-02#2026-12-18"}}}}]},
        reader=mock_reader,
        synthesizer=mock_synth,
        updater=mock_update,
    )
    assert "सरसों" in out_mustard["adviceHindi"]
    assert isinstance(out_mustard["minTempC"], float)
    assert out_mustard["status"] == "ALERT_SENT"

    # 3. DRY_RUN HTTP mode
    os.environ["DRY_RUN"] = "true"
    http_resp = lambda_handler(
        {
            "httpMethod": "POST",
            "body": json.dumps(sample, ensure_ascii=False),
        }
    )
    assert http_resp["statusCode"] == 200
    parsed = json.loads(http_resp["body"])
    assert parsed["status"] == "ALERT_SENT"

    # 4. Missing alertId returns 400 on HTTP
    bad_resp = lambda_handler({"httpMethod": "POST", "body": "{}"})
    assert bad_resp["statusCode"] == 400

    # 5. Script helper covers both crops
    assert "सरसों" in build_voice_script_hindi({"crop": "mustard", "frostRisk": "HIGH"})
    assert "आलू" in build_voice_script_hindi({"crop": "potato", "frostRisk": "MEDIUM"})

    print("voice-nudge-worker all local tests passed.")


if __name__ == "__main__":
    main()
