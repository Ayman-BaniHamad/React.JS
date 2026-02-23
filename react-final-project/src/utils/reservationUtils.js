function fallbackId() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export const FIELDS = [
  {
    id: "green-arena",
    name: "Green Arena",
    location: "Riyadh",
    image: "https://images.unsplash.com/photo-1546608235-3310a2494cdf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Zm9vdGJhbGwlMjBzdGFkaXVtfGVufDB8fDB8fHww",
  },
  {
    id: "skyline-pitch",
    name: "Skyline Pitch",
    location: "Jeddah",
    image: "https://plus.unsplash.com/premium_photo-1664304626749-1795986d6b96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHNwb3J0cyUyMGZpZWxkfGVufDB8fDB8fHww",
  },
  {
    id: "desert-kickoff",
    name: "Desert Kickoff",
    location: "Dammam",
    image: "https://plus.unsplash.com/premium_photo-1661868926397-0083f0503c07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9vdGJhbGx8ZW58MHx8MHx8fDA%3D",
  },
];

export const TIME_SLOTS = ["16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

export function createReservation(payload) {
  const id =
    (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : fallbackId();

  const now = new Date().toISOString();

  return {
    id,
    createdAt: now,
    updatedAt: now,

    fieldId: payload.fieldId,
    date: payload.date,          // YYYY-MM-DD
    time: payload.time,          // HH:mm
    durationHours: Number(payload.durationHours), // 1..3
    players: Number(payload.players),             // 5..22
    contactName: payload.contactName.trim(),
    phone: payload.phone.trim(),
    notes: payload.notes?.trim() ?? "",
    status: payload.status ?? "Confirmed", // Confirmed | Cancelled
  };
}

export function updateReservation(list, id, patch) {
  const now = new Date().toISOString();
  return list.map((r) => (r.id === id ? { ...r, ...patch, updatedAt: now } : r));
}

export function deleteReservation(list, id) {
  return list.filter((r) => r.id !== id);
}

export function safeIncludes(hay, needle) {
  return String(hay).toLowerCase().includes(String(needle).toLowerCase());
}

export function sortReservations(list, sortBy) {
  const copy = [...list];
  if (sortBy === "newest") copy.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  else if (sortBy === "oldest") copy.sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));
  else if (sortBy === "date_asc") copy.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  else if (sortBy === "date_desc") copy.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  return copy;
}

export function getFieldById(fieldId) {
  return FIELDS.find((f) => f.id === fieldId) || null;
}