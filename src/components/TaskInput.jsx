import React from "react";
import { useState } from "react";

export function TaskInput({ addTask }) {
  const [newTask, setNewTask] = useState("");

  return (
    <div>
      <input
        className="get"
        type="text"
        value={newTask}
        placeholder={"new task"}
        onChange={(e) => setNewTask(e.target.value)}
      ></input>
      <button
        className="get"
        onClick={() => {
          addTask(newTask);
          setNewTask("");
        }}
      >
        Add
      </button>
    </div>
  );
}
