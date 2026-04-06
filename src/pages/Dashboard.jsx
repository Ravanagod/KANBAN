import React, { useEffect, useState } from "react";
import Board from "../components/Board.jsx";
import Navbar from "../components/Navbar.jsx";
import { fetchTasks, createTask, updateTask } from "../services/taskService.js";
import { useTheme } from "../context/ThemeContext.jsx";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const { dark } = useTheme();

  const loadTasks = async () => {
    const data = await fetchTasks();
    setTasks(data || []);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
          background: dark
            ? "linear-gradient(to right, #232526, #414345)"
            : "linear-gradient(to right, #eef2f3, #dfe9f3)",
          color: dark ? "white" : "black",
          minHeight: "100vh"
        }}
      >
        <h1>🚀 Kanban Productivity Dashboard</h1>
        <p style={{ color: dark ? "#ccc" : "gray" }}>
          Organize tasks, track time, and visualize productivity
        </p>

        {/* INPUT */}
        <div style={{ marginBottom: "20px" }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
            style={{
              padding: "12px",
              width: "260px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: dark ? "#333" : "#fff",
              color: dark ? "white" : "black"
            }}
          />

          <button
            onClick={async () => {
              if (!title) return;
              await createTask(title);
              setTitle("");
              loadTasks();
            }}
            style={{
              marginLeft: "10px",
              padding: "12px",
              background: "#2ecc71",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Add Task
          </button>
        </div>

        {/* STATS */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
          <Stat title="Total" value={tasks.length} dark={dark} />
          <Stat title="Progress" value={tasks.filter(t => t.status==="in-progress").length} dark={dark} />
          <Stat title="Done" value={tasks.filter(t => t.status==="done").length} dark={dark} />
        </div>

        <Board
          tasks={tasks}
          onMove={async (id, status) => {
            await updateTask(id, status);
            loadTasks();
          }}
        />
      </div>
    </>
  );
}

const Stat = ({ title, value, dark }) => (
  <div
    style={{
      background: dark ? "#2c2c2c" : "#fff",
      color: dark ? "white" : "black",
      padding: "15px",
      borderRadius: "10px",
      width: "120px"
    }}
  >
    <h4>{title}</h4>
    <h2>{value}</h2>
  </div>
);

export default Dashboard;