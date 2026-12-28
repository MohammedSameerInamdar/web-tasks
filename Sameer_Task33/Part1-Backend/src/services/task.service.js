// the service talks to the database, the controller never uses the model directly
const Task = require('../models/Task')
const ApiError = require('../utils/ApiError')

// a MongoDB id is 24 hexadecimal characters
function checkId(id) {
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    throw new ApiError(400, "Invalid task id: '" + id + "'")
  }
}

// so that characters like . or * typed in the search box are treated as normal text
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const SORT_OPTIONS = {
  createdAt: { createdAt: 1 },
  '-createdAt': { createdAt: -1 },
  title: { title: 1 },
  '-title': { title: -1 },
}

async function getAllTasks({ completed, search, sort }) {
  const filter = {}

  if (completed !== undefined) {
    filter.completed = completed === 'true'
  }

  if (search) {
    filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' }
  }

  // newest first if no sort is given
  return Task.find(filter).sort(SORT_OPTIONS[sort || '-createdAt'])
}

async function getTaskById(id) {
  checkId(id)

  const task = await Task.findById(id)
  if (!task) {
    throw new ApiError(404, "Task with id '" + id + "' was not found")
  }
  return task
}

async function createTask({ title, description }) {
  return Task.create({ title, description })
}

// PUT: replace the task (fields that are not sent go back to the default value)
async function replaceTask(id, { title, description, completed }) {
  checkId(id)

  const task = await Task.findByIdAndUpdate(
    id,
    { title, description: description ?? '', completed: completed ?? false },
    { returnDocument: 'after', runValidators: true }
  )
  if (!task) {
    throw new ApiError(404, "Task with id '" + id + "' was not found")
  }
  return task
}

// PATCH: change only the fields that were sent
async function updateTaskPart(id, changes) {
  checkId(id)

  const task = await Task.findByIdAndUpdate(id, changes, {
    returnDocument: 'after',
    runValidators: true,
  })
  if (!task) {
    throw new ApiError(404, "Task with id '" + id + "' was not found")
  }
  return task
}

async function deleteTask(id) {
  checkId(id)

  const task = await Task.findByIdAndDelete(id)
  if (!task) {
    throw new ApiError(404, "Task with id '" + id + "' was not found")
  }
  return task
}

async function deleteCompletedTasks() {
  const result = await Task.deleteMany({ completed: true })
  return result.deletedCount
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  replaceTask,
  updateTaskPart,
  deleteTask,
  deleteCompletedTasks,
}
