import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page fade-in">
      <h2>404 - Page not found</h2>
      <p className="muted">The page you tried to open doesn’t exist.</p>
      <Link className="btn" to="/">Go Home</Link>
    </div>
  );
}