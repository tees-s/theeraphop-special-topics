import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Import สไตล์ที่เราเขียนไว้

/* const API_URL = "http://localhost:5000/tasks"; */
const API_URL = "https://theeraphop-special-topics.onrender.com/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    try {
      const res = await axios.post(API_URL, { text: input });
      setTasks([res.data, ...tasks]);
      setInput("");
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <header>
          <h1>Focus.</h1>
          <p>จัดการงานของคุณให้เป็นระเบียบ</p>
        </header>

        <form onSubmit={addTask} className="input-group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="สิ่งที่ต้องทำวันนี้..."
          />
          <button type="submit" className="btn-add">Add</button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task._id} className="task-item">
              <div className="task-content" onClick={() => toggleTask(task._id)}>
                <div className={`checkbox ${task.completed ? 'completed' : ''}`}>
                  {task.completed && <small style={{color: 'white'}}>✓</small>}
                </div>
                <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                  {task.text}
                </span>
              </div>
              <button className="btn-delete" onClick={() => deleteTask(task._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '14px', marginTop: '20px' }}>
            ยินดีด้วย! คุณทำงานครบหมดแล้ว
          </p>
        )}
      </div>
    </div>
  );
}

export default App;