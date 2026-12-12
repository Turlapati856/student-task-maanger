
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const API = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
      setError("");
    } catch (error) {
      setError("Unable to load tasks. Check your backend server.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim() || !dueDate) {
      setError("Please enter task title and due date.");
      return;
    }

    try {
      await axios.post(API, {
        title: title.trim(),
        description: description.trim(),
        dueDate
      });

      setTitle("");
      setDescription("");
      setDueDate("");
      setError("");
      fetchTasks();
    } catch (error) {
      setError("Unable to add task.");
    }
  };

  const toggleTask = async (task) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        completed: !task.completed
      });
      fetchTasks();
    } catch (error) {
      setError("Unable to update task.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch (error) {
      setError("Unable to delete task.");
    }
  };

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(task => !task.completed).length;
  const completedTasks = tasks.filter(task => task.completed).length;

  const filteredTasks = tasks.filter(task => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div className="app-container">

      <h1>Student Task Manager</h1>

      <p className="subtitle">
        Organize your tasks and manage your daily activities
      </p>

      <form onSubmit={addTask} className="task-form">
        <h2>Add New Task</h2>

        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={e => setDueDate(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <h2>Task Dashboard</h2>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Tasks</h3>
          <p>{pendingTasks}</p>
        </div>

        <div className="stat-card">
          <h3>Completed Tasks</h3>
          <p>{completedTasks}</p>
        </div>
      </div>

      <h2>My Tasks</h2>

      <div className="filter-buttons">
        <button onClick={() => setFilter("All")}>All Tasks</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
        <button onClick={() => setFilter("Completed")}>Completed</button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-message">No tasks found.</p>
      ) : (
        <div className="task-list">
          {filteredTasks.map(task => (
            <div className="task-card" key={task._id}>
              <h3>{task.title}</h3>

              <p>{task.description || "No description"}</p>

              <p>Due Date: {task.dueDate?.slice(0, 10)}</p>

              <p>
                Status:{" "}
                <span className={task.completed ? "completed" : "pending"}>
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </p>

              <button onClick={() => toggleTask(task)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                className="delete-button"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default App;

