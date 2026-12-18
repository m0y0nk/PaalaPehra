import json
import sys
from datetime import datetime, timezone
from decimal import Decimal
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
    store = {
        base["alertId"]: {
            **base,
            "minTempC": Decimal("1.5"),
            "status": "ALERT_SENT",
            "familyEscalated": False,
            "sentAtUtc": datetime.now(timezone.utc).isoformat(),
        }
    }

    def mock_read(alert_id: str):
        return store.get(alert_id)

    def mock_write(alert_id: str, fields: dict):
        store[alert_id] = {**store[alert_id], **fields}
        return store[alert_id]

    # 1. GET returns clean float (no Decimal)
    fetched = handle_action(
        {"httpMethod": "GET", "queryStringParameters": {"alertId": base["alertId"]}},
        reader=mock_read,
    )
    assert isinstance(fetched["minTempC"], float)
    assert fetched["status"] == "ALERT_SENT"

    # 2. CONFIRM is idempotent and blocks later escalation
    confirmed = handle_action(
        {"action": "CONFIRM", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert confirmed["status"] == "CONFIRMED"
    assert confirmed["familyEscalated"] is False
    first_ts = confirmed["confirmedAtUtc"]

    confirmed_again = handle_action(
        {"action": "CONFIRM", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert confirmed_again["confirmedAtUtc"] == first_ts

    still_confirmed = handle_action(
        {"action": "CHECK_ESCALATION", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert still_confirmed["status"] == "CONFIRMED"
    assert still_confirmed["familyEscalated"] is False

    # 3. Overdue check: if minAgeMinutes=45 and sent just now, stays ALERT_SENT
    store[base["alertId"]]["status"] = "ALERT_SENT"
    not_yet = handle_action(
        {"action": "CHECK_ESCALATION", "alertId": base["alertId"], "minAgeMinutes": 45},
        reader=mock_read,
        writer=mock_write,
    )
    assert not_yet["status"] == "ALERT_SENT"
    assert not_yet["familyEscalated"] is False

    # 4. Demo / overdue escalation flips familyEscalated=True
    escalated = handle_action(
        {"action": "CHECK_ESCALATION", "alertId": base["alertId"]},
        reader=mock_read,
        writer=mock_write,
    )
    assert escalated["status"] == "FAMILY_ESCALATED"
    assert escalated["familyEscalated"] is True

    print("action-handler all local tests passed.")


if __name__ == "__main__":
    main()
