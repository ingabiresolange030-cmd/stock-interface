import React from "react";
import { BrowserRouter, Routes, Route,useLocation } from "react-router-dom";
import Stockin from "./Pages/Stockin";
import Stockout from "./Pages/Stockout";
import Sparepart from "./Pages/Sparepart";
import Reports from "./Pages/Reports";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Dashbord";

function AppContent() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <div>
      {/* PAGES */}
      <Routes>
        <Route path="/stockin" element={<Stockin />} />
        <Route path="/stockout" element={<Stockout />} />
        <Route path="/sparepart" element={<Sparepart />} />
        <Route path="/report" element={<Reports />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;