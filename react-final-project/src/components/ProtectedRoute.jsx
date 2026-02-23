import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthed } = useContext(AuthContext);
  const location = useLocation();

  if (!isAuthed) {
    return <Navigate to="/auth/signin" replace state={{ from: location.pathname }} />;
  }
  return children;
}