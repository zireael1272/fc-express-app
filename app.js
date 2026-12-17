const express = require('express')

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('./controllers/tasks.controller')

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.send('app)))')
})

app.post('/tasks', createTask)
app.get('/tasks/', getTasks)
app.get('/tasks/:id', getTaskById)
app.patch('/tasks/:id', updateTask)
app.delete('/tasks/:id', deleteTask)

module.exports = app
