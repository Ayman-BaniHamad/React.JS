import React, { useContext } from "react";
import ThemeToggle from "./ThemeToggle";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Header({ title, subtitle, onToggleSidebar, sidebarCollapsed }) {
  const { isAuthed, currentUser, signOut } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <header className="header">
      <button className="icon-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar" title="Toggle sidebar">
        {sidebarCollapsed ? "➡️" : "⬅️"}
      </button>

      <div className="header-title">
        <div className="h1">{title}</div>
        <div className="sub">{subtitle}</div>
      </div>

      <div className="header-actions">
        <ThemeToggle />

        {isAuthed ? (
          <>
            <div className="chip">👤 {currentUser?.name}</div>
            <button
              className="btn secondary"
              onClick={() => {
                signOut();
                navigate("/auth/signin");
              }}
            >
              Sign Out
            </button>
          </>
        ) : (
          <button className="btn secondary" onClick={() => navigate("/auth/signin")}>
            🔐 Sign In
          </button>
        )}
      </div>
    </header>
  );
}