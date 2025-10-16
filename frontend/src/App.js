import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./Welcome";
import Login from "./Login";
import Signup from "./Signup";
import UserDashboard from "./UserDashboard";
import SuperAdminDashboard from "./SuperAdminDashboard";
import DisplayTeachers from "./DisplayTeachers";
import AddTeacher from "./AddTeacher";
import UpdateTeacher from "./UpdateTeacher";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import CourseDashboard from "./CourseDashboard";
import AddCourse from "./AddCourse";
import EditCourse from "./EditCourse";
import "bootstrap/dist/css/bootstrap.min.css";
import JoinCourse from "./JoinCourse";
import AdminUsers from "./AdminUsers";
import EditUser from "./EditUser"; 
import AddUser from "./AddUser";
import AddStudentToCourse from "./AddStudentToCourse";
import AddBatch from "./AddBatch";
import AdminStudents from "./AdminStudents";
import EditStudent from "./EditStudent";
import AddStudent from "./AddStudent.js";


// Super Admin Login Component
function SuperAdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("superAdminLoggedIn", "true");
      window.location.href = "/super-admin-dashboard";
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <form onSubmit={handleLogin}>
        <h2>Super Admin Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        <button type="submit" style={{ width: "100%", padding: "10px" }}>
          Login
        </button>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      </form>
    </div>
  );
}

// Component to protect Super Admin routes
function RequireSuperAdmin({ children }) {
  const loggedIn = localStorage.getItem("superAdminLoggedIn");
  return loggedIn ? children : <Navigate to="/admin" />;
}

// Main App Component
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/teachers" element={<DisplayTeachers />} />
        <Route path="/teachers/add" element={<AddTeacher />} />
        <Route path="/teachers/update/:id" element={<UpdateTeacher />} />
        <Route path="/admin" element={<SuperAdminLoginPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        <Route path="/courses" element={<CourseDashboard />} />
        <Route path="/add-course" element={<AddCourse />} />
        <Route path="/courses/update/:id" element={<EditCourse />} />
        <Route path="/join-course/:id" element={<JoinCourse />} />
        <Route path="/users/add" element={<AddUser />} />
        <Route path="/add-student-to-course" element={<AddStudentToCourse />} />
        <Route path="/add-batch/:id" element={<AddBatch />} />
        <Route path="/users/update/:id" element={<EditUser />} />
        <Route path="/admin-students" element={<AdminStudents />} />
        <Route path="/students/update/:id" element={<EditStudent />} />
        <Route path="/students/add" element={<AddStudent />} />
        <Route path="/add-batch/:courseId" element={<AddBatch />} />

        <Route
          path="/super-admin-dashboard"
          element={
            <RequireSuperAdmin>
              <SuperAdminDashboard />
            </RequireSuperAdmin>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
