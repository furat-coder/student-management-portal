import { useState } from "react";

function TaskManager({ tasks, addTask, toggleTask }) {

  const [taskInput, setTaskInput] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    if (taskInput.trim() === "") {
      return;
    }

    addTask(taskInput);

    setTaskInput("");
  }

  return (
    <section className="card">

      <h2>Task Manager</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter a task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <button type="submit">
          Add Task
        </button>

      </form>

      {tasks.map((task) => (

        <div className="task" key={task.id}>

          <span
            className={
              task.completed ? "completed" : ""
            }
          >
            {task.title}
          </span>

          <button
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? "Undo" : "Complete"}
          </button>

        </div>

      ))}

    </section>
  );
}

export default TaskManager;