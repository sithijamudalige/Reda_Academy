import React from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Online Learning Platform</h1>
      <button 
        onClick={() => navigate("/login")} 
        style={{ marginRight: "10px", padding: "10px 20px" }}
      >
        Login
      </button>
      <button 
        onClick={() => navigate("/signup")} 
        style={{ padding: "10px 20px" }}
      >
        Signup
      </button>
    </div>
  );
}

export default Welcome;
