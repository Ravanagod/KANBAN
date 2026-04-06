import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  status: {
    type: String,
    default: "todo"
  },
  totalTime: {
    type: Number,
    default: 0
  },
  startedAt: {
    type: Date,
    default: null
  },
  isRunning: {
    type: Boolean,
    default: false
  }
});

export default mongoose.model("Task", taskSchema);