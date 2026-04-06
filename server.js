import dotenv from "dotenv";
dotenv.config({ path: "../.env" });  // IMPORTANT: since .env is in root

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
import taskRoutes from "./routes/taskRoutes.js";
app.use("/api/tasks", taskRoutes);

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});