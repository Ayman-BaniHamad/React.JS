import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getFieldById } from "../utils/reservationUtils";

export default function ReservationCreated() {
  const location = useLocation();
  const created = location.state?.createdReservation;

  if (!created) {
    return (
      <div className="page fade-in">
        <h2>Booking Data Missing</h2>
        <p className="muted">
          If you refreshed the page, navigation state is lost. Go to My Bookings.
        </p>
        <Link className="btn" to="/reservations">📋 My Bookings</Link>
      </div>
    );
  }

  const field = getFieldById(created.fieldId);

  return (
    <div className="page fade-in">
      <div className="page-head">
        <div>
          <h2>Booking Confirmed ✅</h2>
          <p className="muted">
            Data received using <b>useNavigate</b> and read using <b>useLocation</b>.
          </p>
        </div>
        <div className="row">
          <Link className="btn secondary" to="/reserve">New Booking</Link>
          <Link className="btn" to="/reservations">My Bookings</Link>
        </div>
      </div>

      <div className="panel">
        <div className="details">
          <img className="thumb xl" src={field?.image} alt={field?.name} />
          <div>
            <div className="details-title">
              <span>{field?.name}</span>
              <span className="badge ok">Confirmed</span>
            </div>
            <div className="muted">{field?.location}</div>

            <div className="meta" style={{ marginTop: 10 }}>
              <span>📆 {created.date}</span>
              <span>⏰ {created.time}</span>
              <span>⏳ {created.durationHours}h</span>
              <span>👥 {created.players} players</span>
            </div>

            <div className="muted small" style={{ marginTop: 10 }}>
              Contact: {created.contactName} • {created.phone}
            </div>

            {created.notes ? (
              <div className="notes">
                <div className="muted small">Notes</div>
                <div>{created.notes}</div>
              </div>
            ) : (
              <div className="muted small" style={{ marginTop: 10 }}>No notes.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}