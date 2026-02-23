import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function SignIn() {
  const { signIn, error, clearError } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: "", password: "" });

  function setField(name, val) {
    clearError();
    setValues((v) => ({ ...v, [name]: val }));
  }

  function onSubmit(e) {
    e.preventDefault();
    const ok = signIn(values);
    if (ok) {
      const next = location.state?.from || "/reserve";
      navigate(next);
    }
  }

  return (
    <div className="page fade-in">
      <h2>Sign In</h2>
      <p className="muted">Access your reservations and reserve new slots.</p>

      <div className="panel">
        <form className="form" onSubmit={onSubmit}>
          <div className="grid">
            <div className="field">
              <label>Email</label>
              <input value={values.email} onChange={(e) => setField("email", e.target.value)} />
            </div>

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                value={values.password}
                onChange={(e) => setField("password", e.target.value)}
              />
            </div>
          </div>

          {error && <div className="error-box">{error}</div>}

          <div className="row">
            <button className="btn" type="submit">Sign In</button>
            <Link className="btn secondary" to="/auth/signup">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}