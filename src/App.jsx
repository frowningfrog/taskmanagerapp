import React, { useState } from "react";
import { Header } from "./components/Header";
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";
import { Stats } from "./components/Stats";

const initialTasks = [
  {
    id: 1,
    text: "greet programs",
    completed: false,
  },
  {
    id: 2,
    text: "fight for the users",
    completed: false,
  },
];

export function App() {
  const [tasks, setTasks] = useState(initialTasks);

  function handleAddTask(newTask) {
    if (newTask !== "") {
      const nextTask = {
        id: Date.now(),
        text: newTask,
        completed: false,
      };

      setTasks((currentTasks) => [...currentTasks, nextTask]);
    }
  }

  function handleDeleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  function handleCompleteTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        task.completed = !task.completed;
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  return (
    <>
      <Header />
      <TaskInput addTask={handleAddTask} />
      <Stats tasks={tasks} />
      <TaskList
        tasks={tasks}
        deleteTask={handleDeleteTask}
        completeTask={handleCompleteTask}
      />
    </>
  );
}

export default App;
