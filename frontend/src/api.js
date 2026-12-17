import mockAlert from "../../shared/mockAlert.json";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export const isMockMode = !API_BASE_URL;

export async function fetchLatestAlert(alertId = "plot-01#replay-frost-night") {
  if (isMockMode) {
    return { ...mockAlert };
  }
  const res = await fetch(`${API_BASE_URL}/alert?alertId=${encodeURIComponent(alertId)}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch alert (${res.status})`);
  }
  return res.json();
}

export async function confirmAlert(alertId) {
  if (isMockMode) {
    return {
      ...mockAlert,
      alertId,
      status: "CONFIRMED",
      familyEscalated: false,
    };
  }
  const res = await fetch(`${API_BASE_URL}/action`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "CONFIRM", alertId }),
  });
  if (!res.ok) {
    throw new Error(`Confirm failed (${res.status})`);
  }
  return res.json();
}

export async function triggerReplay(plotId = "plot-01", crop = "potato") {
  if (isMockMode) {
    return {
      ...mockAlert,
      alertId: `${plotId}#replay-frost-night`,
      crop,
      status: "ALERT_SENT",
      familyEscalated: false,
    };
  }
  const res = await fetch(`${API_BASE_URL}/replay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ plotId, crop, replay: true }),
  });
  if (!res.ok) {
    throw new Error(`Replay failed (${res.status})`);
  }
  return res.json();
}

export async function simulateEscalation(alertId) {
  if (isMockMode) {
    return {
      ...mockAlert,
      alertId,
      status: "FAMILY_ESCALATED",
      familyEscalated: true,
    };
  }
  const res = await fetch(`${API_BASE_URL}/action`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "CHECK_ESCALATION", alertId }),
  });
  if (!res.ok) {
    throw new Error(`Escalation check failed (${res.status})`);
  }
  return res.json();
}
