import json
import os
import urllib.parse
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from typing import Any, Callable, Dict, Optional


def _parse_event(event: Any) -> Dict[str, Any]:
    if event is None:
        return {}
    if not isinstance(event, dict):
        raise ValueError("Event payload must be a JSON object.")

    path_params = event.get("pathParameters") or {}
    path_alert_id = path_params.get("alertId")
    if path_alert_id:
        path_alert_id = urllib.parse.unquote(str(path_alert_id))

    http_method = (
        event.get("httpMethod")
        or event.get("requestContext", {}).get("http", {}).get("method")
        or ""
    ).upper()
    if http_method == "GET":
        qs = event.get("queryStringParameters") or {}
        return {
            "action": "GET",
            "alertId": path_alert_id or qs.get("alertId", "plot-01#replay-frost-night"),
        }

    body = event.get("body")
    if isinstance(body, str):
        if not body.strip():
            return {"alertId": path_alert_id} if path_alert_id else {}
        try:
            parsed = json.loads(body)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON in request body: {exc.msg}") from exc
        if not isinstance(parsed, dict):
            raise ValueError("Request body JSON must be an object.")
        if path_alert_id and not parsed.get("alertId"):
            parsed["alertId"] = path_alert_id
        return parsed
    return event


def _clean_decimals(obj: Any) -> Any:
    if isinstance(obj, Decimal):
        return float(obj)
    if isinstance(obj, dict):
        return {k: _clean_decimals(v) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_clean_decimals(v) for v in obj]
    return obj


def _format_http_response(status_code: int, payload: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
        },
        "body": json.dumps(_clean_decimals(payload), ensure_ascii=False),
    }


def _default_dynamo_reader(alert_id: str) -> Optional[Dict[str, Any]]:
    import boto3

    region = os.environ.get("AWS_REGION") or os.environ.get("APP_REGION", "ap-south-1")
    table = boto3.resource("dynamodb", region_name=region).Table(os.environ["TABLE_NAME"])
    resp = table.get_item(Key={"alertId": alert_id})
    return resp.get("Item")


def _default_dynamo_writer(alert_id: str, fields: Dict[str, Any]) -> Dict[str, Any]:
    import boto3

    region = os.environ.get("AWS_REGION") or os.environ.get("APP_REGION", "ap-south-1")
    table = boto3.resource("dynamodb", region_name=region).Table(os.environ["TABLE_NAME"])

    expr_parts = []
    attr_names = {}
    attr_values = {}
    for idx, (k, v) in enumerate(fields.items()):
        name_key = f"#f{idx}"
        val_key = f":v{idx}"
        attr_names[name_key] = k
        attr_values[val_key] = v
        expr_parts.append(f"{name_key} = {val_key}")

    resp = table.update_item(
        Key={"alertId": alert_id},
        UpdateExpression="SET " + ", ".join(expr_parts),
        ExpressionAttributeNames=attr_names,
        ExpressionAttributeValues=attr_values,
        ReturnValues="ALL_NEW",
    )
    return resp.get("Attributes", {})


def _is_overdue(item: Dict[str, Any], min_age_minutes: float, now_utc: datetime) -> bool:
    if min_age_minutes <= 0:
        return True
    sent_raw = item.get("sentAtUtc")
    if not sent_raw:
        return True
    try:
        sent_dt = datetime.fromisoformat(str(sent_raw).replace("Z", "+00:00"))
        if sent_dt.tzinfo is None:
            sent_dt = sent_dt.replace(tzinfo=timezone.utc)
        return (now_utc - sent_dt) >= timedelta(minutes=min_age_minutes)
    except ValueError:
        return True


def handle_action(
    event: Any,
    reader: Optional[Callable[[str], Optional[Dict[str, Any]]]] = None,
    writer: Optional[Callable[[str, Dict[str, Any]], Dict[str, Any]]] = None,
) -> Dict[str, Any]:
    payload = _parse_event(event)
    action = str(payload.get("action") or "").strip().upper()
    alert_id = str(payload.get("alertId") or "").strip()

    if not alert_id:
        raise ValueError("alertId is required.")
    if action not in ("GET", "CONFIRM", "CHECK_ESCALATION"):
        raise ValueError("action must be 'GET', 'CONFIRM', or 'CHECK_ESCALATION'.")

    read_fn = reader or _default_dynamo_reader
    item = read_fn(alert_id)
    if not item:
        raise ValueError(f"Advisory not found for alertId '{alert_id}'.")

    if action == "GET":
        return _clean_decimals(item)

    now_utc = datetime.now(timezone.utc)
    now_iso = now_utc.isoformat()
    current_status = str(item.get("status") or "")

    if action == "CONFIRM":
        # Idempotent: once CONFIRMED, preserve original confirmation timestamp
        if current_status == "CONFIRMED":
            return _clean_decimals(item)
        updates = {
            "status": "CONFIRMED",
            "familyEscalated": False,
            "confirmedAtUtc": now_iso,
        }
        write_fn = writer or _default_dynamo_writer
        updated = write_fn(alert_id, updates)
        return _clean_decimals(updated or {**item, **updates})

    # CHECK_ESCALATION: only escalate if still ALERT_SENT and overdue
    if current_status == "ALERT_SENT":
        min_age = float(payload.get("minAgeMinutes", 0))
        if not _is_overdue(item, min_age, now_utc):
            return _clean_decimals(item)
        updates = {
            "status": "FAMILY_ESCALATED",
            "familyEscalated": True,
            "escalatedAtUtc": now_iso,
        }
        write_fn = writer or _default_dynamo_writer
        updated = write_fn(alert_id, updates)
        return _clean_decimals(updated or {**item, **updates})

    return _clean_decimals(item)


def lambda_handler(event: Any, context: Any = None) -> Dict[str, Any]:
    is_http = isinstance(event, dict) and (
        "requestContext" in event or "httpMethod" in event
    )
    try:
        result = handle_action(event)
        return _format_http_response(200, result) if is_http else result
    except ValueError as exc:
        err = {"error": str(exc), "status": "INVALID_INPUT"}
        return _format_http_response(400, err) if is_http else err
