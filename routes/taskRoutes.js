import express from "express";
import Task from "../models/Task.js";
import {
  createTask,
  getTasks,
  updateTask
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);

// ✅ DELETE ROUTE
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;