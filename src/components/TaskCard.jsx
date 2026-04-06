import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { deleteTask } from "../services/taskService.js";

function TaskCard({ task, index }) {
  return (
    <Draggable draggableId={String(task._id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            padding: "14px",
            marginBottom: "12px",
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            transform: snapshot.isDragging ? "scale(1.05)" : "scale(1)",
            transition: "all 0.3s ease",
            cursor: "grab",
            ...provided.draggableProps.style
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.03)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          <p style={{ fontWeight: "bold" }}>{task.title}</p>

          <p style={{ fontSize: "12px", color: "gray" }}>
            ⏱ {Math.floor(task.totalTime || 0)} sec
          </p>

          {/* DELETE BUTTON */}
          <button
            onClick={() => deleteTask(task._id)}
            style={{
              marginTop: "8px",
              background: "linear-gradient(45deg, #ff4d4d, #ff6b6b)",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "12px",
              transition: "0.3s"
            }}
          >
            🗑 Delete
          </button>
        </div>
      )}
    </Draggable>
  );
}

export default TaskCard;