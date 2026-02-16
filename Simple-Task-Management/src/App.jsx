import React, { useState } from "react";
import "./App.css";

function App() {
  // State to store task input
  const [taskInput, setTaskInput] = useState("");

  //State to store list of tasks
  const [tasks, setTasks] = useState([]);

  // State for error message
  const [errorMessage, setErrorMessage] = useState("");

  //Function to add a new task
  const handleAddTask = () => {
    const trimmedTask = taskInput.trim();

    // Validation: prevent empty task
    if (trimmedTask === "") {
      setErrorMessage("Task cannot be empty");
      return;
    }

    // Clear error message
    setErrorMessage("");

    // Create new task object
    const newTask = {
      id: Date.now(),
      title: trimmedTask,
      completed: false,
    };

    // Update task list
    setTasks([...tasks, newTask]);

    // Clear input field
    setTaskInput("");
  };

  // Toggle task completion
  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <h2>Task Manager</h2>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter a task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      {errorMessage && <p className="error">{errorMessage}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggleTask(task.id)}
            />
            <span className={task.completed ? "completed" : ""}>
              {task.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
