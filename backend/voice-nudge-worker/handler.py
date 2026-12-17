import json
import os
from datetime import datetime, timezone
from typing import Any, Callable, Dict, Optional

CROP_HINDI = {
    "potato": "आलू",
    "mustard": "सरसों",
}


def _parse_event(event: Any) -> Dict[str, Any]:
    if event is None:
        return {}
    if not isinstance(event, dict):
        raise ValueError("Event payload must be a JSON object.")
    body = event.get("body")
    if isinstance(body, str):
        if not body.strip():
            return {}
        parsed = json.loads(body)
        if not isinstance(parsed, dict):
            raise ValueError("Request body JSON must be an object.")
        return parsed
    return event


def _format_http_response(status_code: int, payload: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
        },
        "body": json.dumps(payload, ensure_ascii=False),
    }


def build_voice_script_hindi(advisory: Dict[str, Any]) -> str:
    """Build a concise Hindi voice script aligned with IMD light-irrigation guidance."""
    if advisory.get("adviceHindi"):
        return str(advisory["adviceHindi"])
    crop = str(advisory.get("crop") or "potato").lower()
    crop_hi = CROP_HINDI.get(crop, "फसल")
    return f"आज रात पाले की संभावना है। {crop_hi} की फसल में हल्की सिंचाई करें और पुष्टि के लिए डन दबाएं।"


def _default_polly_synthesizer(text: str, alert_id: str) -> str:
    """Synthesize Hindi MP3 with Amazon Polly, upload to S3, and return a presigned URL."""
    import boto3

    region = os.environ.get("AWS_REGION") or os.environ.get("APP_REGION", "ap-south-1")
    voice_id = os.environ.get("POLLY_VOICE_ID", "Kajal")
    bucket = os.environ["AUDIO_BUCKET"]
    safe_key = f"advisories/{alert_id.replace('#', '_')}.mp3"

    polly = boto3.client("polly", region_name=region)
    try:
        resp = polly.synthesize_speech(
            Text=text,
            OutputFormat="mp3",
            VoiceId=voice_id,
            Engine="neural",
            LanguageCode="hi-IN",
        )
    except Exception:
        resp = polly.synthesize_speech(
            Text=text,
            OutputFormat="mp3",
            VoiceId=voice_id,
            LanguageCode="hi-IN",
        )

    audio_bytes = resp["AudioStream"].read()
    s3 = boto3.client("s3", region_name=region)
    s3.put_object(
        Bucket=bucket,
        Key=safe_key,
        Body=audio_bytes,
        ContentType="audio/mpeg",
    )
    return s3.generate_presigned_url(
        "get_object",
        Params={"Bucket": bucket, "Key": safe_key},
        ExpiresIn=86400,
    )


def _default_dynamo_reader(alert_id: str) -> Optional[Dict[str, Any]]:
    import boto3

    region = os.environ.get("AWS_REGION") or os.environ.get("APP_REGION", "ap-south-1")
    table = boto3.resource("dynamodb", region_name=region).Table(os.environ["TABLE_NAME"])
    resp = table.get_item(Key={"alertId": alert_id})
    return resp.get("Item")


def _default_dynamo_updater(alert_id: str, audio_url: str, sent_at: str) -> None:
    import boto3

    region = os.environ.get("AWS_REGION") or os.environ.get("APP_REGION", "ap-south-1")
    table = boto3.resource("dynamodb", region_name=region).Table(os.environ["TABLE_NAME"])
    table.update_item(
        Key={"alertId": alert_id},
        UpdateExpression="SET #s = :s, audioUrl = :u, sentAtUtc = :t",
        ExpressionAttributeNames={"#s": "status"},
        ExpressionAttributeValues={
            ":s": "ALERT_SENT",
            ":u": audio_url,
            ":t": sent_at,
        },
    )


def process_voice_nudge(
    event: Any,
    reader: Optional[Callable[[str], Optional[Dict[str, Any]]]] = None,
    synthesizer: Optional[Callable[[str, str], str]] = None,
    updater: Optional[Callable[[str, str, str], None]] = None,
) -> Dict[str, Any]:
    payload = _parse_event(event)
    alert_id = str(payload.get("alertId") or "").strip()
    if not alert_id:
        raise ValueError("alertId is required.")

    dry_run = os.environ.get("DRY_RUN", "").strip().lower() == "true"

    # Accept inline advisory for local tests or load from DynamoDB
    if "adviceHindi" in payload and "crop" in payload:
        advisory = dict(payload)
    elif reader is not None:
        advisory = reader(alert_id)
    elif dry_run:
        raise ValueError("DRY_RUN=true requires an inline advisory payload or mock reader.")
    else:
        advisory = _default_dynamo_reader(alert_id)

    if not advisory:
        raise ValueError(f"Advisory not found for alertId '{alert_id}'.")

    script = build_voice_script_hindi(advisory)
    if synthesizer is not None:
        audio_url = synthesizer(script, alert_id)
    elif dry_run:
        audio_url = f"https://example-audio-bucket/{alert_id.replace('#', '_')}.mp3"
    else:
        audio_url = _default_polly_synthesizer(script, alert_id)

    sent_at = datetime.now(timezone.utc).isoformat()
    if updater is not None:
        updater(alert_id, audio_url, sent_at)
    elif not dry_run:
        _default_dynamo_updater(alert_id, audio_url, sent_at)

    advisory["audioUrl"] = audio_url
    advisory["status"] = "ALERT_SENT"
    return advisory


def lambda_handler(event: Any, context: Any = None) -> Dict[str, Any]:
    is_http = isinstance(event, dict) and (
        "requestContext" in event or "httpMethod" in event
    )
    try:
        result = process_voice_nudge(event)
        return _format_http_response(200, result) if is_http else result
    except ValueError as exc:
        err = {"error": str(exc), "status": "INVALID_INPUT"}
        return _format_http_response(400, err) if is_http else err
