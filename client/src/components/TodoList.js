import React, { useState } from "react";

export default function TodoList({ todos, onUpdate, onDelete, onToggleCompleted }) {
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: "", description: "" });

  function startEdit(todo) {
    setEditId(todo.id);
    setForm({ title: todo.title, description: todo.description || "" });
  }

  function cancelEdit() {
    setEditId(null);
    setForm({ title: "", description: "" });
  }

  function saveEdit(id) {
    if (!form.title.trim()) return;
    onUpdate(id, { title: form.title, description: form.description });
    cancelEdit();
  }

  return (
    <div className="todo-list">
      {todos.length === 0 && <p>No todos yet. Add one above!</p>}

      {todos.map((todo) => {
        const isEditing = editId === todo.id;
        return (
          <div key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
            <div className="todo-header">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggleCompleted(todo)}
              />
              {isEditing ? (
                <input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                />
              ) : (
                <strong>{todo.title}</strong>
              )}
            </div>

            {isEditing ? (
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            ) : (
              <p>{todo.description}</p>
            )}

            <div className="todo-actions">
              {isEditing ? (
                <>
                  <button onClick={() => saveEdit(todo.id)}>💾 Save</button>
                  <button onClick={cancelEdit}>❌ Cancel</button>
                </>
              ) : (
                <>
                  <button className="edit" onClick={() => startEdit(todo)}>✏️ Edit</button>
                  <button className="delete" onClick={() => onDelete(todo.id)}>🗑️ Delete</button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
