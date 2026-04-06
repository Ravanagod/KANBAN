import React from "react";
import Column from "./Column.jsx";
import { DragDropContext } from "@hello-pangea/dnd";

function Board({ tasks, onMove }) {
  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const taskId = result.draggableId;
    const newStatus = result.destination.droppableId;

    await onMove(taskId, newStatus);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div style={{ display: "flex", gap: "20px" }}>
        <Column id="todo" title="TODO" tasks={tasks.filter(t => t.status === "todo")} />
        <Column id="in-progress" title="IN PROGRESS" tasks={tasks.filter(t => t.status === "in-progress")} />
        <Column id="done" title="DONE" tasks={tasks.filter(t => t.status === "done")} />
      </div>
    </DragDropContext>
  );
}

export default Board;