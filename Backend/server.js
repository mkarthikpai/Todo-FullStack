const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const { randomUUID } = require('crypto')

const app = express()
const PORT = process.env.PORT || 5000
const DATA_FILE = path.join(__dirname, 'data', 'todos.json')

app.use(cors())
app.use(express.json())

function readTodos() {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8')
  return JSON.parse(raw)
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2))
}

// GET all todos
app.get('/api/todos', (req, res) => {
  const todos = readTodos()
  res.json(todos)
})

// POST create todo
app.post('/api/todos', (req, res) => {
  const { title } = req.body
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' })
  }
  const todo = {
    id: randomUUID(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  }
  const todos = readTodos()
  todos.unshift(todo)
  writeTodos(todos)
  res.status(201).json(todo)
})

// PUT update todo
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params
  const { title, completed } = req.body
  const todos = readTodos()
  const index = todos.findIndex(t => t.id === id)
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' })
  }
  if (title !== undefined) todos[index].title = title.trim()
  if (completed !== undefined) todos[index].completed = completed
  todos[index].updatedAt = new Date().toISOString()
  writeTodos(todos)
  res.json(todos[index])
})

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params
  const todos = readTodos()
  const index = todos.findIndex(t => t.id === id)
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' })
  }
  todos.splice(index, 1)
  writeTodos(todos)
  res.json({ message: 'Todo deleted' })
})

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`)
})
