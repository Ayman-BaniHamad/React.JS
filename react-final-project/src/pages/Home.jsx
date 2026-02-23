import React, { useContext, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FIELDS } from "../utils/reservationUtils";

export default function Home({ reservations }) {
  const { isAuthed } = useContext(AuthContext);
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const total = reservations.length;
    const confirmed = reservations.filter((r) => r.status === "Confirmed").length;
    const cancelled = total - confirmed;
    return { total, confirmed, cancelled };
  }, [reservations]);

  return (
    <div className="page fade-in">
      <div className="page-head">
        <div>
          <h2>Book a Football Field ⚽</h2>
        
        </div>

        <div className="row">
          {isAuthed ? (
            <>
              <Link className="btn" to="/reserve">📅 Reserve Now</Link>
              <Link className="btn secondary" to="/reservations">📋 My Bookings</Link>
            </>
          ) : (
            <>
              <button className="btn" onClick={() => navigate("/auth/signup")}>Create Account</button>
              <button className="btn secondary" onClick={() => navigate("/auth/signin")}>Sign In</button>
            </>
          )}
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="stat-num">{stats.total}</div>
          <div className="muted">Total bookings</div>
        </div>
        <div className="stat">
          <div className="stat-num">{stats.confirmed}</div>
          <div className="muted">Confirmed</div>
        </div>
        <div className="stat">
          <div className="stat-num">{stats.cancelled}</div>
          <div className="muted">Cancelled</div>
        </div>
      </div>

      <div className="panel">
        <h3>Available Fields</h3>
        <div className="fields">
          {FIELDS.map((f) => (
            <div key={f.id} className="fieldCard hover-rise">
              <img className="wideImg" src={f.image} alt={f.name} />
              <div className="fieldCardBody">
                <div className="fieldTitle">{f.name}</div>
                <div className="muted small">{f.location}</div>
                <div className="row" style={{ marginTop: 10 }}>
                  <Link className="btn secondary" to={isAuthed ? "/reserve" : "/auth/signin"}>
                    {isAuthed ? "Reserve" : "Sign in to reserve"}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}