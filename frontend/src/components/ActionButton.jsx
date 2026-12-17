import React from "react";

export default function ActionButton({ status, loading, onConfirm }) {
  const isConfirmed = status === "CONFIRMED";

  return (
    <button
      type="button"
      className="btn-primary"
      disabled={isConfirmed || loading}
      onClick={onConfirm}
    >
      {isConfirmed
        ? "Confirmed / पुष्टि हो गई ✓"
        : loading
        ? "Saving..."
        : "Done / हो गया"}
    </button>
  );
}
