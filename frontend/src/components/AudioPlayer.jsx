import React, { useRef, useState } from "react";

export default function AudioPlayer({ audioUrl, adviceHindi }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="card">
      <div style={{ fontWeight: 700, marginBottom: 8 }}>
        Hindi Voice Advisory / हिंदी सलाह
      </div>

      {audioUrl ? (
        <>
          <audio
            ref={audioRef}
            src={audioUrl}
            onEnded={() => setPlaying(false)}
          />
          <button type="button" className="btn-secondary" onClick={togglePlay}>
            {playing ? "Pause Voice Note / रोकें" : "Play Voice Note / सुनें"}
          </button>
        </>
      ) : (
        <div style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: 8 }}>
          Audio URL pending (Polly MP3 will appear here in live/replay mode).
        </div>
      )}

      <p style={{ margin: "12px 0 0", fontSize: "1.02rem", lineHeight: 1.55 }}>
        {adviceHindi}
      </p>
    </section>
  );
}
