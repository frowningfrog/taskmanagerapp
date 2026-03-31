import React from "react";

export function Stats({ tasks }) {
  let count = 0;

  tasks.map((task) => {
    if (task.completed === true) {
      count += 1;
    }
  });

  return (
    <>
      <p>Total number of tasks: {tasks.length}</p>
      <p>Completed: {count}</p>
    </>
  );
}
