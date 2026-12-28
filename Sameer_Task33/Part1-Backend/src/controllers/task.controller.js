// the controller takes the request, calls the service and sends the response
const taskService = require('../services/task.service')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')

// GET /api/tasks
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await taskService.getAllTasks(req.query)
  res.status(200).json({ count: tasks.length, tasks: tasks })
})

// GET /api/tasks/:id
const getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id)
  res.status(200).json(task)
})

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body)
  res.status(201).json(task)
})

// PUT /api/tasks/:id
const replaceTask = asyncHandler(async (req, res) => {
  const task = await taskService.replaceTask(req.params.id, req.body)
  res.status(200).json(task)
})

// PATCH /api/tasks/:id
const updateTaskPart = asyncHandler(async (req, res) => {
  const task = await taskService.updateTaskPart(req.params.id, req.body)
  res.status(200).json(task)
})

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id)
  res.status(200).json({ message: 'Task deleted successfully', id: req.params.id })
})

// DELETE /api/tasks?completed=true
const deleteCompletedTasks = asyncHandler(async (req, res) => {
  // completed=true is required, so a plain DELETE /api/tasks can never remove everything
  if (req.query.completed !== 'true') {
    throw new ApiError(400, 'To delete many tasks use DELETE /api/tasks?completed=true')
  }

  const deletedCount = await taskService.deleteCompletedTasks()
  res.status(200).json({ message: 'Completed tasks deleted successfully', deletedCount: deletedCount })
})

module.exports = {
  getTasks,
  getTask,
  createTask,
  replaceTask,
  updateTaskPart,
  deleteTask,
  deleteCompletedTasks,
}
