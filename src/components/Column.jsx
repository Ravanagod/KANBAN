import React from "react";
import TaskCard from "./TaskCard.jsx";
import { Droppable } from "@hello-pangea/dnd";

function Column({ title, tasks, id }) {
  return (
    <Droppable droppableId={id}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(10px)",
            padding: "20px",
            borderRadius: "15px",
            width: "30%",
            minHeight: "320px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-5px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <h3 style={{ marginBottom: "10px" }}>{title}</h3>

          {tasks.map((task, index) => (
            <TaskCard key={task._id} task={task} index={index} />
          ))}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}

export default Column;