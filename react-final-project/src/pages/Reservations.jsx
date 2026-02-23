import React, { useMemo, useState } from "react";
import Modal from "../components/Modal";
import ReservationCard from "../components/ReservationCard";
import { getFieldById, safeIncludes, sortReservations } from "../utils/reservationUtils";

export default function Reservations({ reservations, onDeleteReservation, onUpdateReservation }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("date_asc");
  const [confirmId, setConfirmId] = useState(null);

  const filtered = useMemo(() => {
    let list = reservations;

    if (query.trim()) {
      list = list.filter((r) => {
        const field = getFieldById(r.fieldId);
        return (
          safeIncludes(field?.name || "", query) ||
          safeIncludes(field?.location || "", query) ||
          safeIncludes(r.contactName, query) ||
          safeIncludes(r.phone, query) ||
          safeIncludes(r.date, query) ||
          safeIncludes(r.time, query)
        );
      });
    }

    if (status !== "All") list = list.filter((r) => r.status === status);

    return sortReservations(list, sortBy);
  }, [reservations, query, status, sortBy]);

  function toggleCancel(id, shouldCancel) {
    onUpdateReservation(id, { status: shouldCancel ? "Cancelled" : "Confirmed" });
  }

  return (
    <div className="page fade-in">
      <div className="page-head">
        <div>
          <h2>My Reservations</h2>
        </div>
      </div>

      <div className="panel">
        <div className="filters">
          <div className="field">
            <label>Search</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Field, city, date, contact..."
            />
          </div>

          <div className="field">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="All">All</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="field">
            <label>Sort</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date_asc">Soonest</option>
              <option value="date_desc">Latest</option>
              <option value="newest">Created (newest)</option>
              <option value="oldest">Created (oldest)</option>
            </select>
          </div>

          <div className="field">
            <label>Count</label>
            <input value={filtered.length} readOnly />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="emoji">🔎</div>
          <div>No results. Try clearing filters.</div>
        </div>
      ) : (
        <div className="cards">
          {filtered.map((r) => (
            <ReservationCard
              key={r.id}
              reservation={r}
              onDelete={(id) => setConfirmId(id)}
              onCancelToggle={toggleCancel}
            />
          ))}
        </div>
      )}

      <Modal
        open={Boolean(confirmId)}
        title="Delete reservation?"
        onClose={() => setConfirmId(null)}
      >
        <p className="muted">This action cannot be undone.</p>
        <div className="row">
          <button className="btn secondary" onClick={() => setConfirmId(null)}>Cancel</button>
          <button
            className="btn danger"
            onClick={() => {
              onDeleteReservation(confirmId);
              setConfirmId(null);
            }}
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}