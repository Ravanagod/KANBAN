import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const task = await Task.create({
    title: req.body.title
  });
  res.json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ error: "Task not found" });

  const newStatus = req.body.status;

  // ⏱ START TIMER
  if (newStatus === "in-progress" && !task.isRunning) {
    task.startedAt = new Date();
    task.isRunning = true;
  }

  // ⏱ STOP TIMER
  if (task.isRunning && newStatus !== "in-progress") {
    const now = new Date();
    const diff = (now - task.startedAt) / 1000;
    task.totalTime += diff;
    task.isRunning = false;
    task.startedAt = null;
  }

  task.status = newStatus;
  await task.save();

  res.json(task);
};