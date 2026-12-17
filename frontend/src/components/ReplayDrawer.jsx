import React, { useState } from "react";

export default function ReplayDrawer({ onReplay, onEscalate, loading }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="card">
      <button
        type="button"
        className="btn-secondary"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? "Hide Demo Replay Drawer" : "Replay Past Frost Night (Demo)"}
      </button>

      {open && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
          <button
            type="button"
            className="btn-secondary"
            disabled={loading}
            onClick={onReplay}
          >
            1. Trigger Replay Frost Night (Potato)
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={loading}
            onClick={onEscalate}
          >
            2. Simulate Missed Alert → Family Nudge
          </button>
        </div>
      )}
    </section>
  );
}
