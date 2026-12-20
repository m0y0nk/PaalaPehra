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

import handler
from confidence import evaluate_frost
from handler import _parse_bool, evaluate_plot, lambda_handler


def _matches_schema_types(actual: dict, example: dict) -> None:
    assert set(actual.keys()) == set(example.keys()), (
        f"Schema key mismatch: {set(actual.keys()) ^ set(example.keys())}"
    )
    for key, sample_val in example.items():
        val = actual[key]
        if isinstance(sample_val, bool):
            assert isinstance(val, bool), f"{key}: expected bool, got {type(val).__name__}"
        elif isinstance(sample_val, (int, float)):
            assert isinstance(val, (int, float)) and not isinstance(val, bool), (
                f"{key}: expected number, got {type(val).__name__}"
            )
        else:
            assert isinstance(val, type(sample_val)), (
                f"{key}: expected {type(sample_val).__name__}, got {type(val).__name__}"
            )


def main() -> None:
    schema_path = HERE.parents[1] / "shared" / "schema.json"
    schema_example = json.loads(schema_path.read_text(encoding="utf-8"))

    written_items = []

    def fake_writer(item: dict) -> None:
        written_items.append(item)

    # 1. Replay mode (potato) - primary A4 check
    replay_output = evaluate_plot(
        {"plotId": "plot-01", "crop": "potato", "replay": True},
        writer=fake_writer,
    )
    _matches_schema_types(replay_output, schema_example)
    assert replay_output["alertId"] == "plot-01#replay-frost-night"
    assert replay_output["crop"] == "potato"
    assert replay_output["frostRisk"] == "HIGH"
    assert replay_output["confidence"] == "MEDIUM"
    assert replay_output["status"] == "PENDING_VOICE"
    assert replay_output["familyEscalated"] is False
    assert replay_output["audioUrl"] == ""
    assert "not an in-field sensor" in replay_output["confidenceNote"]
    assert "आलू" in replay_output["adviceHindi"]

    # Verify DynamoDB record metadata & Decimal conversion (no native floats)
    db_item = written_items[0]
    assert db_item["mode"] == "REPLAY"
    assert db_item["plotId"] == "plot-01"
    assert db_item["alertDate"] == "replay-frost-night"
    assert db_item["riskScore"] == 7
    for numeric_key in ("minTempC", "dewPointC", "windKmh", "cloudCoverPct"):
        assert isinstance(db_item[numeric_key], Decimal), (
            f"{numeric_key} must be Decimal for DynamoDB, got {type(db_item[numeric_key]).__name__}"
        )

    # 2. Replay mode with mustard override
    mustard_output = evaluate_plot(
        {"plotId": "plot-02", "crop": "mustard", "replay": True},
        writer=fake_writer,
    )
    _matches_schema_types(mustard_output, schema_example)
    assert mustard_output["alertId"] == "plot-02#replay-frost-night"
    assert mustard_output["crop"] == "mustard"
    assert "सरसों" in mustard_output["adviceHindi"]

    # 3. Mocked LIVE mode (offline test of live path without hitting Open-Meteo)
    orig_fetch = handler._fetch_live_forecast
    try:
        handler._fetch_live_forecast = lambda lat, lon: {
            "minTempC": 3.5,
            "dewPointC": 2.0,
            "windKmh": 6.0,
            "cloudCoverPct": 15.0,
            "alertDate": "2026-12-18",
            "observedAtIst": "2026-12-18T05:00",
            "dataSource": "OPEN_METEO_FORECAST",
        }
        live_output = evaluate_plot(
            {"plotId": "plot-live", "crop": "potato", "replay": False},
            writer=fake_writer,
        )
        _matches_schema_types(live_output, schema_example)
        assert live_output["alertId"] == "plot-live#2026-12-18"
        assert live_output["frostRisk"] == "HIGH"
        assert written_items[-1]["mode"] == "LIVE"
        assert isinstance(written_items[-1]["minTempC"], Decimal)
    finally:
        handler._fetch_live_forecast = orig_fetch

    # 4. Bool parsing, HTTP wrapper, and invalid input handling
    assert _parse_bool(True) is True
    assert _parse_bool("true") is True
    assert _parse_bool("1") is True
    assert _parse_bool(False) is False
    assert _parse_bool("false") is False
    assert _parse_bool(None) is False

    prev_dry_run = os.environ.get("DRY_RUN")
    os.environ["DRY_RUN"] = "true"
    try:
        http_ok = lambda_handler(
            {
                "httpMethod": "POST",
                "requestContext": {},
                "body": json.dumps({"plotId": "plot-03", "crop": "potato", "replay": True}),
            }
        )
        assert http_ok["statusCode"] == 200
        http_body = json.loads(http_ok["body"])
        _matches_schema_types(http_body, schema_example)
        assert http_body["alertId"] == "plot-03#replay-frost-night"

        direct_err = lambda_handler({"plotId": "plot-01", "crop": "sugarcane", "replay": True})
        assert direct_err["status"] == "INVALID_INPUT"

        http_err = lambda_handler(
            {
                "httpMethod": "POST",
                "requestContext": {},
                "body": json.dumps({"plotId": "plot-01", "crop": "sugarcane", "replay": True}),
            }
        )
        assert http_err["statusCode"] == 400
    finally:
        if prev_dry_run is None:
            os.environ.pop("DRY_RUN", None)
        else:
            os.environ["DRY_RUN"] = prev_dry_run

    # 5. Confidence scorer edge cases
    deep_freeze = evaluate_frost(
        {"minTempC": -0.5, "dewPointC": -1.0, "windKmh": 3.0, "cloudCoverPct": 5.0}
    )
    assert deep_freeze["frostRisk"] == "HIGH" and deep_freeze["confidence"] == "HIGH"

    mild_night = evaluate_frost(
        {"minTempC": 11.0, "dewPointC": 6.0, "windKmh": 10.0, "cloudCoverPct": 50.0}
    )
    assert mild_night["frostRisk"] == "LOW" and mild_night["confidence"] == "HIGH"

    borderline = evaluate_frost(
        {"minTempC": 3.8, "dewPointC": 1.5, "windKmh": 11.0, "cloudCoverPct": 45.0}
    )
    assert borderline["frostRisk"] == "MEDIUM" and borderline["confidence"] == "LOW"

    inconsistent_dew = evaluate_frost(
        {"minTempC": 2.0, "dewPointC": 4.0, "windKmh": 5.0, "cloudCoverPct": 10.0}
    )
    assert inconsistent_dew["confidence"] == "LOW"

    missing_signals = evaluate_frost({"minTempC": 2.0})
    assert missing_signals["confidence"] == "LOW"
    assert "Missing forecast signal(s)" in missing_signals["confidenceNote"]

    missing_temp = evaluate_frost({})
    assert missing_temp["frostRisk"] == "LOW" and missing_temp["confidence"] == "LOW"

    out_of_range = evaluate_frost(
        {"minTempC": 2.0, "dewPointC": 1.0, "windKmh": 5.0, "cloudCoverPct": 120.0}
    )
    assert out_of_range["confidence"] == "LOW"

    bad_types = evaluate_frost(
        {"minTempC": True, "dewPointC": float("nan"), "windKmh": float("inf"), "cloudCoverPct": 10.0}
    )
    assert bad_types["frostRisk"] == "LOW" and bad_types["confidence"] == "LOW"

    print("PASS: All Track A local unit tests passed (schema, Decimal, replay, live mock, HTTP, edge cases).\n")
    print(json.dumps(replay_output, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()