import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

function Navbar() {
  const navigate = useNavigate();
  const { dark, toggleTheme } = useTheme();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: dark ? "#1e1e1e" : "#2c3e50",
        color: "white"
      }}
    >
      <h3>📋 Kanban Tracker</h3>

      <div>
        <button onClick={() => navigate("/dashboard")} style={btn}>
          Dashboard
        </button>

        <button onClick={() => navigate("/analytics")} style={btn}>
          Analytics
        </button>

        <button onClick={toggleTheme} style={btn}>
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
}

const btn = {
  marginLeft: "10px",
  padding: "8px 12px",
  background: "#3498db",
  border: "none",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Navbar;