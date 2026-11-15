
import { useState } from "react";
import "./style.css";
function TaskManager() {

  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add Task yaha task add kr skte hai 
  function addTask() {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  }

  // for deleting the task 
  function deleteTask(index) {
    const updatedTasks = tasks.filter((item, i) => i !== index);
    setTasks(updatedTasks);
  }

  // Edit  any Task
  function editTask(index) {
    setTask(tasks[index]);
    setEditIndex(index);
  }

  // Update Task here 
  function updateTask() {
    if (task.trim() === "") return;

    const updatedTasks = [...tasks];
    updatedTasks[editIndex] = task;

    setTasks(updatedTasks);
    setTask("");
    setEditIndex(null);
  }

  return (
    <div>
      <h1>My Task Manager</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={editIndex === null ? addTask : updateTask}>
        {editIndex === null ? "Add Task" : "Update Task"}
      </button>

      <ul>
        {tasks.map((item, index) => (
         <ul>
  {tasks.map((item, index) => (
    <li key={index}>
      <span className="task-text">{item}</span>

      <div className="task-buttons">
        <button onClick={() => editTask(index)}>Edit</button>

        <button onClick={() => deleteTask(index)}>Delete</button>
      </div>
    </li>
  ))}
</ul>
        ))}
      </ul>

    </div>
  );
}

export default TaskManager;
