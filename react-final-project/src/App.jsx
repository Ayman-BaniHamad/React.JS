import React, { useMemo, useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Reserve from "./pages/Reserve";
import Reservations from "./pages/Reservations";
import ReservationDetails from "./pages/ReservationDetails";
import ReservationCreated from "./pages/ReservationCreated";
import NotFound from "./pages/NotFound";
import useLocalStorage from "./hooks/useLocalStorage";
import {
  createReservation,
  updateReservation,
  deleteReservation,
} from "./utils/reservationUtils";

export default function App() {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  // Reservations store
  const [reservations, setReservations] = useLocalStorage("rfp_reservations_v1", []);
  function handleAddReservation(payload) {
    const created = createReservation(payload);
    setReservations((prev) => [created, ...prev]);
    return created;
  }

  function handleUpdateReservation(id, patch) {
    setReservations((prev) => updateReservation(prev, id, patch));
  }

  function handleDeleteReservation(id) {
    setReservations((prev) => deleteReservation(prev, id));
  }

  const routeLabel = useMemo(() => {
    const p = location.pathname;
    if (p === "/") return "Home";
    if (p.startsWith("/auth/signup")) return "Sign Up";
    if (p.startsWith("/auth/signin")) return "Sign In";
    if (p.startsWith("/reserve")) return "Reserve a Field";
    if (p.startsWith("/reservations")) return "Reservations";
    return "Field Booking";
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Header
        title="Arab Fields ⚽"
        subtitle={routeLabel}
        onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
        sidebarCollapsed={sidebarCollapsed}
      />

      <div className="app-body">
        <Sidebar collapsed={sidebarCollapsed}>
          <nav className="nav">
            <NavLink className="nav-link" to="/" end>
              <span className="nav-ico">🏠</span> <span className="nav-text">Home</span>
            </NavLink>

            <NavLink className="nav-link" to="/reserve">
              <span className="nav-ico">📅</span> <span className="nav-text">Reserve</span>
            </NavLink>

            <NavLink className="nav-link" to="/reservations">
              <span className="nav-ico">📋</span> <span className="nav-text">My Bookings</span>
            </NavLink>
          <NavLink className="nav-link" to="/contact">
               <span className="nav-ico">📞</span> <span className="nav-text">Contact Us</span>
</NavLink>
          </nav>
        </Sidebar>
        <main className="content">
          
          <Routes location={location} key={location.pathname}>     
          <Route path="/" element={<Home reservations={reservations} />} />  
            <Route path="/auth/signup" element={<SignUp />} />
            <Route path="/auth/signin" element={<SignIn />} />

            {/* Protected */}
            <Route
              path="/reserve"
              element={
                <ProtectedRoute>
                  <Reserve onAddReservation={handleAddReservation} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reservations"
              element={
                <ProtectedRoute>
                  <Reservations
                    reservations={reservations}
                    onDeleteReservation={handleDeleteReservation}
                    onUpdateReservation={handleUpdateReservation}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reservations/created"
              element={
                <ProtectedRoute>
                  <ReservationCreated />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reservations/:id"
              element={
                <ProtectedRoute>
                  <ReservationDetails
                    reservations={reservations}
                    onDeleteReservation={handleDeleteReservation}
                    onUpdateReservation={handleUpdateReservation}
                  />
                </ProtectedRoute>
              }
            />
              <Route path="/contact" element={<Contact />} />

              
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </main>
      </div>
    </div>
  );
}