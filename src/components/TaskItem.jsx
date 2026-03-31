import React from "react";

export function TaskItem({ task, deleteTask, completeTask }) {
  return (
    <div className="item">
      <p
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.text}
      </p>
      <button
        className="ghost-button"
        type="button"
        onClick={() => completeTask(task.id)}
      >
        toggle complete
      </button>
      <button
        className="ghost-button"
        type="button"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}
