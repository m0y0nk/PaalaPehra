import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from pathlib import Path
from typing import Any, Callable, Dict, Optional

from confidence import evaluate_frost, normalize_crop

IST = timezone(timedelta(hours=5, minutes=30))
OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast"
DEFAULT_LAT = 27.8974  # Aligarh, UP (matches replay fixture)
DEFAULT_LON = 78.0880


def _parse_bool(val: Any) -> bool:
    if isinstance(val, bool):
        return val
    if val is None:
        return False
    return str(val).strip().lower() in ("true", "1", "yes")


def _parse_event(event: Any) -> Dict[str, Any]:
    if event is None:
        return {}
    if not isinstance(event, dict):
        raise ValueError("Event payload must be a JSON object.")
    body = event.get("body")
    if isinstance(body, str):
        if not body.strip():
            return {}
        try:
            parsed = json.loads(body)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON in request body: {exc.msg}") from exc
        if not isinstance(parsed, dict):
            raise ValueError("Request body JSON must be an object.")
        return parsed
    return event


def _load_replay_fixture() -> Dict[str, Any]:
    here = Path(__file__).resolve().parent
    candidates = [
        here / "replay_frost_night.json",                        # Packaged Lambda zip
        here.parents[1] / "shared" / "replay_frost_night.json",  # Local repo layout
    ]
    for path in candidates:
        if path.is_file():
            with path.open("r", encoding="utf-8") as f:
                return json.load(f)
    raise FileNotFoundError(
        "Could not locate replay_frost_night.json next to handler.py or in shared/."
    )


def _fetch_live_forecast(lat: float, lon: float) -> Dict[str, Any]:
    if not (-90.0 <= lat <= 90.0) or not (-180.0 <= lon <= 180.0):
        raise ValueError(f"Invalid coordinates: lat={lat}, lon={lon}.")

    params = urllib.parse.urlencode(
        {
            "latitude": lat,
            "longitude": lon,
            "hourly": "temperature_2m,dew_point_2m,wind_speed_10m,cloud_cover",
            "wind_speed_unit": "kmh",
            "timezone": "Asia/Kolkata",
            "forecast_days": 2,
        }
    )
    url = f"{OPEN_METEO_FORECAST_URL}?{params}"
    req = urllib.request.Request(
        url, headers={"User-Agent": "paala-pehra-hackathon/1.0"}
    )
    with urllib.request.urlopen(req, timeout=8) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    hourly = data.get("hourly", {})
    times = hourly.get("time", [])
    temps = hourly.get("temperature_2m", [])
    dews = hourly.get("dew_point_2m", [])
    winds = hourly.get("wind_speed_10m", [])
    clouds = hourly.get("cloud_cover", [])

    if not times or not temps:
        raise ValueError("Live forecast response is missing hourly temperature data.")

    now_ist = datetime.now(IST).replace(tzinfo=None)
    if now_ist.hour < 6:
        window_start = now_ist.replace(hour=0, minute=0, second=0, microsecond=0)
        window_end = now_ist.replace(hour=7, minute=0, second=0, microsecond=0)
    else:
        window_start = now_ist.replace(hour=21, minute=0, second=0, microsecond=0)
        window_end = (now_ist + timedelta(days=1)).replace(
            hour=7, minute=0, second=0, microsecond=0
        )

    candidates = [
        idx
        for idx, ts in enumerate(times)
        if idx < len(temps)
        and temps[idx] is not None
        and window_start <= datetime.fromisoformat(ts) <= window_end
    ]
    if not candidates:
        candidates = [idx for idx, temp in enumerate(temps) if temp is not None]
    if not candidates:
        raise ValueError("Live forecast contains no valid temperature values.")

    coldest_idx = min(candidates, key=lambda i: temps[i])
    coldest_time = times[coldest_idx]
    alert_date = datetime.fromisoformat(coldest_time).date().isoformat()

    def _pick(series: list, index: int) -> Optional[float]:
        if index < len(series) and series[index] is not None:
            return float(series[index])
        return None

    return {
        "minTempC": float(temps[coldest_idx]),
        "dewPointC": _pick(dews, coldest_idx),
        "windKmh": _pick(winds, coldest_idx),
        "cloudCoverPct": _pick(clouds, coldest_idx),
        "alertDate": alert_date,
        "observedAtIst": coldest_time,
        "dataSource": "OPEN_METEO_FORECAST",
    }


def _to_dynamo_item(advisory: Dict[str, Any], meta: Dict[str, Any]) -> Dict[str, Any]:
    converted: Dict[str, Any] = {}
    for k, v in {**advisory, **meta}.items():
        if v is None and k in meta:
            continue
        if isinstance(v, bool) or v is None:
            converted[k] = v
        elif isinstance(v, float):
            converted[k] = Decimal(str(v))
        else:
            converted[k] = v
    return converted


def _default_dynamo_writer(item: Dict[str, Any]) -> None:
    import boto3  # Imported lazily so local runs work without AWS packages

    table_name = os.environ["TABLE_NAME"]
    region = os.environ.get("AWS_REGION") or os.environ.get("APP_REGION", "ap-south-1")
    table = boto3.resource("dynamodb", region_name=region).Table(table_name)
    table.put_item(Item=item)


def _format_http_response(status_code: int, payload: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "statusCode": status_code,
        "headers": {"Content-Type": "application/json; charset=utf-8"},
        "body": json.dumps(payload, ensure_ascii=False),
    }


def evaluate_plot(
    event: Any,
    writer: Optional[Callable[[Dict[str, Any]], None]] = None,
) -> Dict[str, Any]:
    payload = _parse_event(event)
    plot_id = str(payload.get("plotId") or "plot-01").strip() or "plot-01"
    replay = _parse_bool(payload.get("replay", False))

    if replay:
        fixture = _load_replay_fixture()
        crop = normalize_crop(payload.get("crop") or fixture.get("crop"))
        weather = fixture
        location_label = str(payload.get("locationLabel") or fixture["locationLabel"])
        alert_date = str(fixture.get("fixtureId") or "replay-frost-night")
        alert_id = f"{plot_id}#{alert_date}"
        mode = "REPLAY"
    else:
        crop = normalize_crop(payload.get("crop"))
        try:
            lat = float(payload.get("lat", os.environ.get("DEFAULT_LAT", DEFAULT_LAT)))
            lon = float(payload.get("lon", os.environ.get("DEFAULT_LON", DEFAULT_LON)))
        except (TypeError, ValueError) as exc:
            raise ValueError("lat and lon must be valid numbers.") from exc
        weather = _fetch_live_forecast(lat, lon)
        location_label = str(
            payload.get("locationLabel") or f"Field ({lat:.3f}, {lon:.3f})"
        )
        alert_date = weather["alertDate"]
        alert_id = f"{plot_id}#{alert_date}"
        mode = "LIVE"

    result = evaluate_frost(weather, crop=crop)

    # Exact 11-key contract matching shared/schema.json
    advisory = {
        "alertId": alert_id,
        "crop": crop,
        "locationLabel": location_label,
        "minTempC": round(float(weather["minTempC"]), 1),
        "frostRisk": result["frostRisk"],
        "confidence": result["confidence"],
        "confidenceNote": result["confidenceNote"],
        "adviceHindi": result["adviceHindi"],
        "status": "PENDING_VOICE",
        "familyEscalated": False,
        "audioUrl": "",
    }

    if writer is not None or os.environ.get("DRY_RUN", "").strip().lower() != "true":
        meta = {
            "plotId": plot_id,
            "alertDate": alert_date,
            "mode": mode,
            "riskScore": result["riskScore"],
            "dewPointC": weather.get("dewPointC"),
            "windKmh": weather.get("windKmh"),
            "cloudCoverPct": weather.get("cloudCoverPct"),
            "observedAtIst": weather.get("observedAtIst"),
            "dataSource": weather.get("dataSource"),
            "evaluatedAtUtc": datetime.now(timezone.utc).isoformat(),
        }
        item = _to_dynamo_item(advisory, meta)
        write_fn = writer or _default_dynamo_writer
        write_fn(item)

    return advisory


def lambda_handler(event: Any, context: Any = None) -> Dict[str, Any]:
    is_http = isinstance(event, dict) and (
        "requestContext" in event or "httpMethod" in event
    )
    try:
        advisory = evaluate_plot(event)
        return _format_http_response(200, advisory) if is_http else advisory
    except ValueError as exc:
        err = {"error": str(exc), "status": "INVALID_INPUT"}
        return _format_http_response(400, err) if is_http else err