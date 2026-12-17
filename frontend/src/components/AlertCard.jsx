import React from "react";

const CROP_LABELS = {
  potato: "Potato / आलू",
  mustard: "Mustard / सरसों",
};

function badgeClass(level) {
  const key = String(level || "LOW").toLowerCase();
  return `badge badge-${key === "high" || key === "medium" ? key : "low"}`;
}

export default function AlertCard({ alert }) {
  return (
    <section className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <strong>{CROP_LABELS[alert.crop] || alert.crop}</strong>
        <span className={badgeClass(alert.frostRisk)}>Frost Risk: {alert.frostRisk}</span>
      </div>

      <p style={{ margin: "6px 0 12px", color: "#475569", fontSize: "0.9rem" }}>
        {alert.locationLabel}
      </p>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <span style={{ fontSize: "2rem", fontWeight: 800 }}>{alert.minTempC}°C</span>
        <span className={badgeClass(alert.confidence)}>Confidence: {alert.confidence}</span>
      </div>

      <p style={{ margin: 0, fontSize: "0.85rem", color: "#334155", lineHeight: 1.45 }}>
        {alert.confidenceNote}
      </p>
      <p style={{ margin: "8px 0 0", fontSize: "0.78rem", color: "#64748b" }}>
        Estimated from forecast data—not an in-field sensor.
      </p>
    </section>
  );
}
