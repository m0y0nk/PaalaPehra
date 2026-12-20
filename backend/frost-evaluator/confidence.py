import math
from typing import Any, Dict, Optional

BASE_CAVEAT = (
    "Estimated from forecast data—not an in-field sensor; "
    "local micro-slope, wind shelter, and in-field canopy temperature are not measured."
)

CROP_HINDI = {
    "potato": "आलू",
    "mustard": "सरसों",
    "wheat": "गेहूं",
    "peas": "मटर",
    "other": "फसल",
}


def normalize_crop(crop: Optional[str]) -> str:
    if crop is None:
        return "potato"
    if not isinstance(crop, str):
        raise ValueError(f"Unsupported crop '{crop}'. Expected one of: {', '.join(CROP_HINDI)}.")
    value = crop.strip().lower()
    if value == "":
        return "potato"
    if value not in CROP_HINDI:
        raise ValueError(f"Unsupported crop '{crop}'. Expected one of: {', '.join(CROP_HINDI)}.")
    return value


def build_hindi_advice(crop: str, frost_risk: str) -> str:
    crop_hi = CROP_HINDI[normalize_crop(crop)]
    if frost_risk == "HIGH":
        return f"आज रात पाले की संभावना है। {crop_hi} की फसल में हल्की सिंचाई करें और पुष्टि के लिए डन दबाएं।"
    if frost_risk == "MEDIUM":
        return f"आज रात हल्के पाले का खतरा हो सकता है। {crop_hi} की फसल पर नजर रखें और पुष्टि के लिए डन दबाएं।"
    return f"आज रात {crop_hi} की फसल के लिए पाले का खतरा कम है। सामान्य देखभाल जारी रखें और पुष्टि के लिए डन दबाएं।"


def _to_float(val: Any) -> Optional[float]:
    if isinstance(val, bool) or val is None or val == "":
        return None
    try:
        num = float(val)
    except (TypeError, ValueError):
        return None
    if math.isnan(num) or math.isinf(num):
        return None
    return num


def evaluate_frost(weather: Dict[str, Any], crop: str = "potato") -> Dict[str, Any]:
    crop_key = normalize_crop(crop)
    min_temp = _to_float(weather.get("minTempC"))
    dew_point = _to_float(weather.get("dewPointC"))
    wind_kmh = _to_float(weather.get("windKmh"))
    cloud_pct = _to_float(weather.get("cloudCoverPct"))

    missing = [
        name
        for name, val in [
            ("minTempC", min_temp),
            ("dewPointC", dew_point),
            ("windKmh", wind_kmh),
            ("cloudCoverPct", cloud_pct),
        ]
        if val is None
    ]

    if min_temp is None:
        return {
            "frostRisk": "LOW",
            "confidence": "LOW",
            "riskScore": 0,
            "confidenceNote": f"Forecast minimum temperature missing. {BASE_CAVEAT}",
            "adviceHindi": build_hindi_advice(crop_key, "LOW"),
        }

    # --- Frost Risk Score (0-8 points) ---
    score = 0
    if min_temp <= 2.0:
        score += 4
    elif min_temp <= 4.0:
        score += 3
    elif min_temp <= 6.0:
        score += 1

    if cloud_pct is not None and 0.0 <= cloud_pct <= 100.0:
        if cloud_pct <= 25.0:
            score += 2
        elif cloud_pct <= 60.0:
            score += 1

    if wind_kmh is not None and 0.0 <= wind_kmh <= 8.0:
        score += 1

    if dew_point is not None and -0.5 <= (min_temp - dew_point) <= 2.5:
        score += 1

    # Temperature guards prevent false alarms on warm calm nights
    if min_temp <= 0.0:
        frost_risk = "HIGH"
    elif min_temp > 6.5:
        frost_risk = "LOW"
    elif score >= 6:
        frost_risk = "HIGH"
    elif score >= 3:
        frost_risk = "MEDIUM"
    else:
        frost_risk = "LOW"

    # --- Confidence Tier & Plain-English Note ---
    reasons = []
    inconsistent_dew = dew_point is not None and dew_point > (min_temp + 0.5)
    invalid_range = (
        (cloud_pct is not None and not (0.0 <= cloud_pct <= 100.0))
        or (wind_kmh is not None and wind_kmh < 0.0)
    )
    borderline_mix = (
        2.5 <= min_temp <= 5.5
        and cloud_pct is not None
        and 30.0 <= cloud_pct <= 70.0
    )

    if missing:
        confidence = "LOW"
        reasons.append(f"Missing forecast signal(s): {', '.join(missing)}")
    elif invalid_range:
        confidence = "LOW"
        reasons.append("One or more weather inputs are out of physical range")
    elif inconsistent_dew:
        confidence = "LOW"
        reasons.append("Dew point exceeds forecast min temperature (noisy reading)")
    elif borderline_mix:
        confidence = "LOW"
        reasons.append("Borderline temperature with partial cloud cover")
    elif min_temp <= 0.0 or min_temp > 9.0:
        confidence = "HIGH"
        reasons.append(
            "Sub-zero forecast strongly favors frost"
            if min_temp <= 0.0
            else "Overnight forecast is well above the frost threshold"
        )
    else:
        confidence = "MEDIUM"
        if min_temp > 6.5:
            reasons.append("Overnight temperature is above the frost-risk threshold")
        elif cloud_pct is not None and cloud_pct <= 25.0 and wind_kmh is not None and wind_kmh <= 8.0:
            reasons.append("Clear, calm night forecast near frost threshold")
        else:
            reasons.append("Forecast signals are consistent at regional resolution")

    return {
        "frostRisk": frost_risk,
        "confidence": confidence,
        "riskScore": score,
        "confidenceNote": f"{'; '.join(reasons)}. {BASE_CAVEAT}",
        "adviceHindi": build_hindi_advice(crop_key, frost_risk),
    }