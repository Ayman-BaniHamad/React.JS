import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getFieldById } from "../utils/reservationUtils";

export default function ReservationCard({ reservation, onDelete, onCancelToggle }) {
  const navigate = useNavigate();
  const field = getFieldById(reservation.fieldId);

  return (
    <div className="card hover-rise">
      <div className="card-row">
        <img className="thumb" src={field?.image} alt={field?.name || "field"} />
        <div className="card-main">
          <div className="card-title">
            <span>{field?.name || "Unknown Field"}</span>
            <span className={`badge ${reservation.status === "Confirmed" ? "ok" : "warn"}`}>
              {reservation.status}
            </span>
          </div>
          <div className="muted small">{field?.location}</div>

          <div className="meta">
            <span>📆 {reservation.date}</span>
            <span>⏰ {reservation.time}</span>
            <span>⏳ {reservation.durationHours}h</span>
          </div>

          <div className="muted small">Contact: {reservation.contactName} • {reservation.phone}</div>
        </div>
      </div>

      <div className="card-actions">
        <Link className="btn secondary" to={`/reservations/${reservation.id}`}>View</Link>

        <button className="btn secondary" onClick={() => navigate(`/reservations/${reservation.id}`)}>
          Edit
        </button>

        <button
          className="btn secondary"
          onClick={() => onCancelToggle(reservation.id, reservation.status !== "Cancelled")}
        >
          {reservation.status === "Cancelled" ? "Restore" : "Cancel"}
        </button>

        <button className="btn danger" onClick={() => onDelete(reservation.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}