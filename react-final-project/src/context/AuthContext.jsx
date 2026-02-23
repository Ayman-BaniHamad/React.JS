import React, { createContext, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { hashPassword, isValidEmail, normalizeEmail } from "../utils/authUtils";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage("rfp_users_v1", []);
  const [session, setSession] = useLocalStorage("rfp_session_v1", null);
  const [error, setError] = useState("");

  const currentUser = useMemo(() => {
    if (!session?.email) return null;
    return users.find((u) => u.email === session.email) || null;
  }, [session, users]);

  function clearError() {
    setError("");
  }

  function signUp({ name, email, password }) {
    clearError();
    const n = String(name || "").trim();
    const e = normalizeEmail(email);
    const p = String(password || "");

    if (!n) return setError("Name is required."), false;
    if (!e) return setError("Email is required."), false;
    if (!isValidEmail(e)) return setError("Email is not valid."), false;
    if (p.length < 6) return setError("Password must be at least 6 characters."), false;

    if (users.some((u) => u.email === e)) {
      setError("An account with this email already exists.");
      return false;
    }

    const newUser = {
      id: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: n,
      email: e,
      passwordHash: hashPassword(p),
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [newUser, ...prev]);
    setSession({ email: e, signedInAt: new Date().toISOString() });
    return true;
  }

  function signIn({ email, password }) {
    clearError();
    const e = normalizeEmail(email);
    const p = String(password || "");

    if (!e) return setError("Email is required."), false;
    if (!p) return setError("Password is required."), false;

    const user = users.find((u) => u.email === e);
    if (!user) return setError("No account found for this email."), false;

    if (user.passwordHash !== hashPassword(p)) {
      setError("Incorrect password.");
      return false;
    }

    setSession({ email: e, signedInAt: new Date().toISOString() });
    return true;
  }

  function signOut() {
    clearError();
    setSession(null);
  }

  const value = useMemo(
    () => ({
      users,
      currentUser,
      isAuthed: Boolean(currentUser),
      error,
      clearError,
      signUp,
      signIn,
      signOut,
    }),
    [users, currentUser, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}