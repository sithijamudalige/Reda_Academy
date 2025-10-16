// UserNavbar.js
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LogOut, Settings, ChevronDown } from "lucide-react";

const UserNavbar = () => {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/user", {
          withCredentials: true,
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) navigate("/login");
      }
    };
    fetchUser();
  }, [navigate]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { withCredentials: true }
      );
      navigate("/login");
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  if (!user) return null;

  return (
    <nav
      style={{
        backgroundColor: "#1e1e2f",
        color: "white",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.4)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Left Logo Section */}
      <div
        onClick={() => navigate("/")}
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          gap: "10px",
        }}
      >
        <img
          src="/logo192.png"
          alt="Logo"
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "6px",
          }}
        />
        <h1 style={{ fontSize: "20px", fontWeight: "bold", color: "#f1f1f1" }}>
          LearnSpace
        </h1>
      </div>

      {/* Right User Section */}
      <div ref={dropdownRef} style={{ position: "relative" }}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          style={{
            display: "flex",
            alignItems: "center",
            background: "transparent",
            border: "none",
            color: "white",
            cursor: "pointer",
            gap: "8px",
            padding: "5px 10px",
            borderRadius: "8px",
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#2b2b40")}
          onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <img
            src={
              user.image_url
                ? `http://localhost:5000${user.image_url}`
                : "http://localhost:5000/uploads/users/default.png"
            }
            alt="Profile"
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid #444",
            }}
          />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "14px", fontWeight: "500" }}>
              {user.full_name}
            </div>
            <div style={{ fontSize: "12px", color: "#ccc" }}>{user.role}</div>
          </div>
          <ChevronDown size={18} />
        </button>

        {dropdownOpen && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "110%",
              background: "#2b2b3d",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
              width: "250px",
              overflow: "hidden",
              zIndex: 1001,
              animation: "fadeIn 0.2s ease-in-out",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "10px 15px",
                borderBottom: "1px solid #3d3d5c",
                background: "#33334d",
              }}
            >
              <div style={{ fontWeight: "600" }}>{user.full_name}</div>
              <div style={{ fontSize: "13px", color: "#aaa" }}>{user.email}</div>
            </div>

            {/* Body */}
            <div style={{ padding: "12px 15px", fontSize: "13px", color: "#ddd" }}>
              {user.contact_number && (
                <p>
                  <b>Contact:</b> {user.contact_number}
                </p>
              )}
              {user.address && (
                <p>
                  <b>Address:</b> {user.address}
                </p>
              )}
              {user.guardian_name && (
                <p>
                  <b>Guardian:</b> {user.guardian_name} ({user.guardian_number})
                </p>
              )}
              {user.initials && (
                <p>
                  <b>Initials:</b> {user.initials}
                </p>
              )}
            </div>

            {/* Footer */}
            <div
              style={{
                borderTop: "1px solid #3d3d5c",
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 15px",
                background: "#33334d",
              }}
            >
              <button
                onClick={() => alert("Settings clicked!")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "#4ea1ff",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                <Settings size={16} /> Settings
              </button>
              <button
                onClick={handleLogout}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "#ff4d4d",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default UserNavbar;
