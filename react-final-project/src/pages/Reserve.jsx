import React from "react";
import { useNavigate } from "react-router-dom";
import ReservationForm from "../components/ReservationForm";

export default function Reserve({ onAddReservation }) {
  const navigate = useNavigate();

  function handleSubmit(payload) {
    const created = onAddReservation(payload);

    // ✅ Mandatory: Form -> useNavigate -> Display page
    navigate("/reservations/created", {
      state: { createdReservation: created },
    });
  }

  return (
    <div className="page fade-in">
      <h2>Reserve a Field</h2>
      <p className="muted">
        Submit the form and we will navigate to a new page using <b>useNavigate</b>.
        That page reads the data using <b>useLocation</b>.
      </p>

      <div className="panel">
        <ReservationForm submitLabel="Confirm Booking" onSubmit={handleSubmit} />
      </div>
    </div>
  );
}