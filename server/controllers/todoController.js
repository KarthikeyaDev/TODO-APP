const { v4: uuidv4 } = require("uuid");

// In-memory storage
let todos = [
  {
    id: uuidv4(),
    title: "Finish the assignment",
    description: "Complete the full-stack todo list app",
    completed: false
  }
];

// GET /api/todos
function getTodos(req, res) {
  res.json(todos);
}

// GET /api/todos/:id
function getTodoById(req, res) {
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
}

// POST /api/todos
function createTodo(req, res) {
  const { title, description = "", completed = false } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }
  const newTodo = {
    id: uuidv4(),
    title: title.trim(),
    description: description.trim(),
    completed: Boolean(completed)
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
}

// PUT /api/todos/:id
function updateTodo(req, res) {
  const { id } = req.params;
  const idx = todos.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ message: "Todo not found" });

  const { title, description, completed } = req.body;
  if (title !== undefined) todos[idx].title = String(title).trim();
  if (description !== undefined) todos[idx].description = String(description).trim();
  if (completed !== undefined) todos[idx].completed = Boolean(completed);

  res.json(todos[idx]);
}

// DELETE /api/todos/:id
function deleteTodo(req, res) {
  const { id } = req.params;
  const exists = todos.some(t => t.id === id);
  if (!exists) return res.status(404).json({ message: "Todo not found" });
  todos = todos.filter(t => t.id !== id);
  res.status(204).send();
}

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};
