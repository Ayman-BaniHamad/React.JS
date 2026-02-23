import React, { useState } from "react";

export default function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!values.name.trim()) return setError("Name is required.");
    if (!values.email.trim()) return setError("Email is required.");
    if (!values.message.trim()) return setError("Message cannot be empty.");

    setSubmitted(true);
  }

  return (
    <div className="page fade-in">
      <h2>Contact Us 📞</h2>
      <p className="muted">
        Have questions about reservations? Send us a message.
      </p>

      <div className="panel">
        {submitted ? (
          <div>
            <h3>Thank you for contacting us! ✅</h3>
            <p className="muted">
              We will get back to you soon.
            </p>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit}>
            <div className="grid">
              <div className="field">
                <label>Name</label>
                <input
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                />
              </div>

              <div className="field">
                <label>Email</label>
                <input
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                />
              </div>

              <div className="field full">
                <label>Message</label>
                <textarea
                  rows={5}
                  value={values.message}
                  onChange={(e) => setField("message", e.target.value)}
                />
              </div>
            </div>

            {error && <div className="error-box">{error}</div>}

            <div className="form-actions">
              <button className="btn" type="submit">
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}