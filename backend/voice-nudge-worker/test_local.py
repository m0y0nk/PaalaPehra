import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from handler import process_voice_nudge


def main() -> None:
    schema_path = HERE.parents[1] / "shared" / "schema.json"
    sample = json.loads(schema_path.read_text(encoding="utf-8"))
    sample["status"] = "PENDING_VOICE"
    sample["audioUrl"] = ""

    updated_records = []

    def mock_synth(text: str, alert_id: str) -> str:
        assert len(text) > 0
        return f"https://mock-s3.local/{alert_id.replace('#', '_')}.mp3"

    def mock_update(alert_id: str, audio_url: str, sent_at: str) -> None:
        updated_records.append((alert_id, audio_url, sent_at))

    out = process_voice_nudge(
        sample,
        synthesizer=mock_synth,
        updater=mock_update,
    )

    assert out["status"] == "ALERT_SENT"
    assert out["audioUrl"].endswith(".mp3")
    assert len(updated_records) == 1
    print("voice-nudge-worker local test passed:", json.dumps(out, ensure_ascii=False))


if __name__ == "__main__":
    main()
