import { useState } from "react";
import TaskItem from "../components/TaskItem";

function Tasks({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) {
  const [newTask, setNewTask] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (newTask.trim() === "") {
      return;
    }

    onAddTask(newTask.trim());
    setNewTask("");
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div>
      <div className="page-heading">
        <div>
          <h2>Task Manager</h2>
          <p>Manage your learning tasks.</p>
        </div>

        <span className="task-summary">
          {completedTasks}/{tasks.length} completed
        </span>
      </div>

      <div className="task-container">
        <form className="task-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter a new task..."
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
          />

          <button type="submit" className="primary-button">
            Add Task
          </button>
        </form>

        <div className="task-list">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))
          ) : (
            <div className="empty-state">
              <h3>No tasks yet</h3>
              <p>Add your first task above.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tasks;