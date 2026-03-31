import React from "react";
import { TaskItem } from "./TaskItem";

export function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <section>
      {tasks.map((task, i) => (
        <article className="task-card" key={i}>
          <TaskItem
            task={task}
            deleteTask={deleteTask}
            completeTask={completeTask}
          />
        </article>
      ))}
    </section>
  );
}
