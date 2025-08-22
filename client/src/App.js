import React, { useEffect, useState } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTodos() {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE);
      setTodos(res.data);
      setError("");
    } catch (e) {
      setError("Failed to load todos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function addTodo(data) {
    try {
      const res = await axios.post(API_BASE, data);
      setTodos(prev => [res.data, ...prev]);
    } catch {
      alert("Failed to add todo");
    }
  }

  async function updateTodo(id, data) {
    try {
      const res = await axios.put(`${API_BASE}/${id}`, data);
      setTodos(prev => prev.map(t => (t.id === id ? res.data : t)));
    } catch {
      alert("Failed to update todo");
    }
  }

  async function deleteTodo(id) {
    try {
      await axios.delete(`${API_BASE}/${id}`);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch {
      alert("Failed to delete todo");
    }
  }

  async function toggleCompleted(todo) {
    updateTodo(todo.id, { completed: !todo.completed });
  }

  return (
    <div className="app-container">
      <h1>📝 To-Do List</h1>
      <p className="subtitle">Create • View • Update • Delete</p>

      <TodoForm onAdd={addTodo} />

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "crimson" }}>{error}</p>
      ) : (
        <TodoList
          todos={todos}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
          onToggleCompleted={toggleCompleted}
        />
      )}
    </div>
  );
}
