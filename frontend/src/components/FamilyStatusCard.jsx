import React from "react";

export default function FamilyStatusCard({ familyEscalated, status }) {
  if (!familyEscalated && status !== "FAMILY_ESCALATED") {
    return null;
  }

  return (
    <section
      className="card"
      style={{ background: "#fef2f2", border: "1px solid #fecaca" }}
    >
      <strong style={{ color: "#991b1b" }}>
        Family Member Nudged / परिवार को सूचना भेजी गई
      </strong>
      <p style={{ margin: "6px 0 0", fontSize: "0.9rem", color: "#7f1d1d" }}>
        Farmer confirmation was overdue, so a family member has been alerted to check on the field.
      </p>
    </section>
  );
}
