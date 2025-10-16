import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Welcome from "./Welcome";
import Signup from "./Signup";
import Login from "./Login";
import UserDashboard from "./UserDashboard";
import SuperAdminLogin from "./SuperAdminLogin";
import SuperAdminDashboard from "./SuperAdminDashboard";

// Components
import RequireSuperAdmin from "./components/RequireSuperAdmin";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default Landing Page */}
        <Route path="/" element={<Welcome />} />

        {/* User Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />

        {/* Super Admin Routes */}
        <Route path="/admin" element={<SuperAdminLogin />} />
        <Route
          path="/super-admin-dashboard"
          element={
            <RequireSuperAdmin>
              <SuperAdminDashboard />
            </RequireSuperAdmin>
          }
        />

        {/* Redirect unknown routes to Welcome */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
