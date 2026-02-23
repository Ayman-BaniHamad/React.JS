import React, { useMemo, useState } from "react";
import { FIELDS, TIME_SLOTS } from "../utils/reservationUtils";

function isValidPhone(phone) {
  // Simple rule for coursework: digits + optional +, spaces, -
  return /^[+]?[\d\s-]{8,20}$/.test(phone.trim());
}

function todayYMD() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function ReservationForm({
  initialValues,
  submitLabel = "Submit",
  onSubmit,
  existingReservations = [],
}) {
  const [values, setValues] = useState(() => ({
    fieldId: initialValues?.fieldId ?? FIELDS[0].id,
    date: initialValues?.date ?? todayYMD(),
    time: initialValues?.time ?? TIME_SLOTS[0],
    durationHours: initialValues?.durationHours ?? 1,
    players: initialValues?.players ?? 10,
    contactName: initialValues?.contactName ?? "",
    phone: initialValues?.phone ?? "",
    notes: initialValues?.notes ?? "",
    status: initialValues?.status ?? "Confirmed",
  }));

  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState("");

  const slotTaken = useMemo(() => {
    // same field + same date + same time cannot be double-booked (unless editing itself)
    return existingReservations.some(
      (r) =>
        r.fieldId === values.fieldId &&
        r.date === values.date &&
        r.time === values.time
    );
  }, [existingReservations, values.fieldId, values.date, values.time]);

  const errors = useMemo(() => {
    const e = {};
    if (!values.contactName.trim()) e.contactName = "Contact name is required.";
    if (!values.phone.trim()) e.phone = "Phone is required.";
    else if (!isValidPhone(values.phone)) e.phone = "Phone format looks invalid.";
    if (Number(values.durationHours) < 1 || Number(values.durationHours) > 3) e.durationHours = "Duration must be 1–3 hours.";
    if (Number(values.players) < 5 || Number(values.players) > 22) e.players = "Players must be 5–22.";
    if (slotTaken) e.time = "This slot is already booked for that field.";
    return e;
  }, [values, slotTaken]);

  const canSubmit = Object.keys(errors).length === 0;

  function setField(name, val) {
    setValues((v) => ({ ...v, [name]: val }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitError("");
    setTouched({
      fieldId: true,
      date: true,
      time: true,
      durationHours: true,
      players: true,
      contactName: true,
      phone: true,
      notes: true,
    });

    if (!canSubmit) {
      setSubmitError("Please fix the errors above.");
      return;
    }

    onSubmit?.({
      ...values,
      durationHours: Number(values.durationHours),
      players: Number(values.players),
      contactName: values.contactName.trim(),
      phone: values.phone.trim(),
      notes: values.notes.trim(),
    });
  }

  const field = FIELDS.find((f) => f.id === values.fieldId);

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="grid">
        <div className="field">
          <label>Field</label>
          <select value={values.fieldId} onChange={(e) => setField("fieldId", e.target.value)}>
            {FIELDS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} — {f.location}
              </option>
            ))}
          </select>
          <div className="previewWide">
            <img className="wideImg" src={field?.image} alt={field?.name} />
          </div>
        </div>

        <div className="field">
          <label>Date</label>
          <input
            type="date"
            value={values.date}
            min={todayYMD()}
            onChange={(e) => setField("date", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, date: true }))}
          />
        </div>

        <div className="field">
          <label>Time</label>
          <select
            value={values.time}
            onChange={(e) => setField("time", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, time: true }))}
          >
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {touched.time && errors.time && <div className="error">{errors.time}</div>}
        </div>

        <div className="field">
          <label>Duration (hours)</label>
          <input
            type="number"
            value={values.durationHours}
            min={1}
            max={3}
            onChange={(e) => setField("durationHours", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, durationHours: true }))}
          />
          {touched.durationHours && errors.durationHours && <div className="error">{errors.durationHours}</div>}
        </div>

        <div className="field">
          <label>Players</label>
          <input
            type="number"
            value={values.players}
            min={5}
            max={22}
            onChange={(e) => setField("players", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, players: true }))}
          />
          {touched.players && errors.players && <div className="error">{errors.players}</div>}
        </div>

        <div className="field">
          <label>Contact Name</label>
          <input
            value={values.contactName}
            onChange={(e) => setField("contactName", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, contactName: true }))}
            placeholder="e.g. Aymen"
          />
          {touched.contactName && errors.contactName && <div className="error">{errors.contactName}</div>}
        </div>

        <div className="field">
          <label>Phone</label>
          <input
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            placeholder="e.g. +966 5x xxx xxxx"
          />
          {touched.phone && errors.phone && <div className="error">{errors.phone}</div>}
        </div>

        <div className="field full">
          <label>Notes (optional)</label>
          <textarea
            rows={4}
            value={values.notes}
            onChange={(e) => setField("notes", e.target.value)}
            placeholder="Any details: team name, special requests..."
          />
        </div>
      </div>

      {submitError && <div className="error-box">{submitError}</div>}

      <div className="form-actions">
        <button className="btn" type="submit" disabled={!canSubmit}>
          {submitLabel}
        </button>
        {!canSubmit && <span className="muted small">Fix validation errors to submit.</span>}
      </div>
    </form>
  );
}