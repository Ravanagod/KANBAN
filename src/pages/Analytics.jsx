import React, { useEffect, useState } from "react";
import { fetchTasks } from "../services/taskService.js";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Analytics() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await fetchTasks();
    setTasks(data || []);
  };

  const todo = tasks.filter(t => t.status === "todo").length;
  const progress = tasks.filter(t => t.status === "in-progress").length;
  const done = tasks.filter(t => t.status === "done").length;

  const totalTime = tasks.reduce((acc, t) => acc + (t.totalTime || 0), 0);

  const pieData = {
    labels: ["Todo", "In Progress", "Done"],
    datasets: [
      {
        data: [todo, progress, done],
        backgroundColor: ["#f39c12", "#3498db", "#2ecc71"],
        borderWidth: 1
      }
    ]
  };

  const barData = {
    labels: ["Total Time"],
    datasets: [
      {
        label: "Time (seconds)",
        data: [totalTime],
        backgroundColor: "#9b59b6"
      }
    ]
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
        minHeight: "100vh",
        fontFamily: "Segoe UI"
      }}
    >
      <h1 style={{ marginBottom: "30px" }}> Analytics Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "40px",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {/* PIE */}
        <div
          style={{
            width: "350px",
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}
        >
          <h3 style={{ textAlign: "center" }}>Task Distribution</h3>
          <Pie data={pieData} />
        </div>

        {/* BAR */}
        <div
          style={{
            width: "350px",
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}
        >
          <h3 style={{ textAlign: "center" }}>Total Time Spent</h3>
          <Bar data={barData} />
        </div>
      </div>

      {/* TOTAL TIME */}
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>⏱ Total Time: {totalTime} seconds</h2>
      </div>
    </div>
  );
}

export default Analytics;