import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

function Home() {
  const navigate = useNavigate();
  const { dark } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark
          ? "linear-gradient(135deg, #232526, #414345)"
          : "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
        fontFamily: "Segoe UI"
      }}
    >
      {/* 🔹 NAVBAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 40px"
        }}
      >
        <h2>📋 Kanban Tracker</h2>

        <div>
          <button style={navBtn} onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button style={navBtn} onClick={() => navigate("/analytics")}>
            Analytics
          </button>
        </div>
      </div>

      {/* 🔹 HERO SECTION */}
      <div
        style={{
          textAlign: "center",
          marginTop: "80px"
        }}
      >
        <h1 style={{ fontSize: "48px" }}>
          🚀 Welcome to Kanban Tracker
        </h1>

        <p style={{ opacity: 0.9, marginTop: "10px" }}>
          Manage tasks, track time, and boost productivity
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          style={ctaBtn}
        >
          Get Started
        </button>
      </div>

      {/* 🔹 FEATURES */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "80px",
          flexWrap: "wrap"
        }}
      >
        <Feature
          title="📋 Task Management"
          desc="Organize your workflow with Kanban boards"
        />
        <Feature
          title="⏱ Real-time Tracking"
          desc="Track time spent on each task"
        />
        <Feature
          title="📊 Analytics"
          desc="Visual insights into productivity"
        />
      </div>

      {/* 🔹 CTA SECTION */}
      <div
        style={{
          textAlign: "center",
          marginTop: "80px"
        }}
      >
        <h2>Start managing your tasks smarter 🚀</h2>

        <button
          onClick={() => navigate("/dashboard")}
          style={ctaBtn}
        >
          Go to Dashboard
        </button>
      </div>

      {/* 🔹 FOOTER */}
      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
          padding: "20px",
          opacity: 0.7
        }}
      >
        © 2026 Kanban Tracker | MERN Project
      </div>
    </div>
  );
}

/* 🔹 FEATURE CARD */
const Feature = ({ title, desc }) => (
  <div
    style={{
      width: "250px",
      padding: "20px",
      borderRadius: "15px",
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(10px)",
      textAlign: "center",
      transition: "0.3s"
    }}
    onMouseEnter={(e) =>
      (e.currentTarget.style.transform = "translateY(-10px)")
    }
    onMouseLeave={(e) =>
      (e.currentTarget.style.transform = "translateY(0)")
    }
  >
    <h3>{title}</h3>
    <p style={{ fontSize: "14px", opacity: 0.9 }}>{desc}</p>
  </div>
);

/* 🔹 BUTTONS */
const navBtn = {
  marginLeft: "10px",
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  background: "#3498db",
  color: "white",
  cursor: "pointer"
};

const ctaBtn = {
  marginTop: "20px",
  padding: "12px 24px",
  border: "none",
  borderRadius: "10px",
  background: "linear-gradient(45deg, #2ecc71, #27ae60)",
  color: "white",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s"
};

export default Home;