import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from handler import handle_action


def main() -> None:
    schema_path = HERE.parents[1] / "shared" / "schema.json"
    base = json.loads(schema_path.read_text(encoding="utf-8"))
    store = {base["alertId"]: {**base, "status": "ALERT_SENT", "familyEscalated": False}}

    def mock_read(alert_id: str):
        return store.get(alert_id)

    def mock_write(alert_id: str, fields: dict):
        store[alert_id] = {**store[alert_id], **fields}
        return store[alert_id]

    # 1. CONFIRM blocks later escalation
    confirmed = handle_action(
        {"action": "CONFIRM", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert confirmed["status"] == "CONFIRMED"
    assert confirmed["familyEscalated"] is False

    still_confirmed = handle_action(
        {"action": "CHECK_ESCALATION", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert still_confirmed["status"] == "CONFIRMED"
    assert still_confirmed["familyEscalated"] is False

    # 2. Unconfirmed ALERT_SENT escalates to family
    store[base["alertId"]]["status"] = "ALERT_SENT"
    escalated = handle_action(
        {"action": "CHECK_ESCALATION", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert escalated["status"] == "FAMILY_ESCALATED"
    assert escalated["familyEscalated"] is True

    print("action-handler local test passed.")


if __name__ == "__main__":
    main()
