import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function SignUp() {
  const { signUp, error, clearError } = useContext(AuthContext);
  const navigate = useNavigate();

  const [values, setValues] = useState({ name: "", email: "", password: "" });

  function setField(name, val) {
    clearError();
    setValues((v) => ({ ...v, [name]: val }));
  }

  function onSubmit(e) {
    e.preventDefault();
    const ok = signUp(values);
    if (ok) navigate("/reserve");
  }

  return (
    <div className="page fade-in">
      <h2>Create Account</h2>
      <p className="muted">You must have an account to reserve fields.</p>

      <div className="panel">
        <form className="form" onSubmit={onSubmit}>
          <div className="grid">
            <div className="field">
              <label>Name</label>
              <input value={values.name} onChange={(e) => setField("name", e.target.value)} />
            </div>

            <div className="field">
              <label>Email</label>
              <input value={values.email} onChange={(e) => setField("email", e.target.value)} />
            </div>

            <div className="field full">
              <label>Password</label>
              <input
                type="password"
                value={values.password}
                onChange={(e) => setField("password", e.target.value)}
                placeholder="Min 6 characters"
              />
            </div>
          </div>

          {error && <div className="error-box">{error}</div>}

          <div className="row">
            <button className="btn" type="submit">Sign Up</button>
            <Link className="btn secondary" to="/auth/signin">Already have an account?</Link>
          </div>
        </form>
      </div>
    </div>
  );
}