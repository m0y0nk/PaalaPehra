import React, { useEffect, useState } from "react";
import {
  confirmAlert,
  fetchLatestAlert,
  isMockMode,
  simulateEscalation,
  triggerReplay,
} from "./api.js";
import AlertCard from "./components/AlertCard.jsx";
import AudioPlayer from "./components/AudioPlayer.jsx";
import ActionButton from "./components/ActionButton.jsx";
import FamilyStatusCard from "./components/FamilyStatusCard.jsx";
import ReplayDrawer from "./components/ReplayDrawer.jsx";

export default function App() {
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLatestAlert()
      .then(setAlert)
      .catch((err) => setError(err.message));
  }, []);

  const handleConfirm = async () => {
    if (!alert) return;
    setLoading(true);
    setError("");
    try {
      const updated = await confirmAlert(alert.alertId);
      setAlert(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReplay = async () => {
    setLoading(true);
    setError("");
    try {
      const updated = await triggerReplay("plot-01", "potato");
      setAlert(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEscalate = async () => {
    if (!alert) return;
    setLoading(true);
    setError("");
    try {
      const updated = await simulateEscalation(alert.alertId);
      setAlert(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app-shell">
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "1.3rem" }}>Paala Pehra · पाला पहरा</h1>
          <small style={{ color: "#475569" }}>
            {isMockMode ? "Mock Mode (set VITE_API_BASE_URL for live)" : "Live AWS Backend"}
          </small>
        </div>
        {alert && <span className="badge badge-low">{alert.status}</span>}
      </header>

      {error && (
        <div className="card" style={{ background: "#fee2e2", color: "#991b1b" }}>
          {error}
        </div>
      )}

      {alert ? (
        <>
          <AlertCard alert={alert} />
          <AudioPlayer audioUrl={alert.audioUrl} adviceHindi={alert.adviceHindi} />
          <ActionButton
            status={alert.status}
            loading={loading}
            onConfirm={handleConfirm}
          />
          <FamilyStatusCard
            familyEscalated={alert.familyEscalated}
            status={alert.status}
          />
          <ReplayDrawer
            loading={loading}
            onReplay={handleReplay}
            onEscalate={handleEscalate}
          />
        </>
      ) : (
        <div className="card">Loading frost advisory...</div>
      )}
    </main>
  );
}
