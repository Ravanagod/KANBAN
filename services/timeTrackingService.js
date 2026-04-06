export const updateTaskTime = (task, newStatus) => {
  const now = new Date();

  if (newStatus === "in-progress" && !task.startTime) {
    task.startTime = now;
  }

  if (newStatus === "done" && task.startTime) {
    task.endTime = now;
    task.totalTime += (task.endTime - task.startTime) / 1000;
  }

  task.status = newStatus;
  return task;
};