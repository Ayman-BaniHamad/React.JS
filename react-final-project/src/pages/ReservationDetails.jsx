import React, { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReservationForm from "../components/ReservationForm";
import { getFieldById } from "../utils/reservationUtils";

export default function ReservationDetails({ reservations, onDeleteReservation, onUpdateReservation }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const reservation = useMemo(() => reservations.find((r) => r.id === id), [reservations, id]);

  if (!reservation) {
    return (
      <div className="page fade-in">
        <h2>Reservation Not Found</h2>
        <Link className="btn" to="/reservations">Back</Link>
      </div>
    );
  }

  const existingReservations = reservations.filter((r) => r.id !== id);
  const field = getFieldById(reservation.fieldId);

  function handleSubmit(payload) {
    onUpdateReservation(id, payload);
    navigate("/reservations");
  }

  return (
    <div className="page fade-in">
      <div className="page-head">
        <div>
          <h2>Edit Reservation</h2>
          <p className="muted">
            {field?.name} • {reservation.date} {reservation.time}
          </p>
        </div>
        <div className="row">
          <Link className="btn secondary" to="/reservations">⬅️ Back</Link>
          <button
            className="btn danger"
            onClick={() => {
              onDeleteReservation(id);
              navigate("/reservations");
            }}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="panel">
        <ReservationForm
          initialValues={reservation}
          submitLabel="Save Changes"
          existingReservations={existingReservations}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}