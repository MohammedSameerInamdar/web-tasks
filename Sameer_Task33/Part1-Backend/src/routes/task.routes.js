const express = require('express')
const controller = require('../controllers/task.controller')
const {
  validateCreate,
  validateReplace,
  validateUpdatePart,
  validateListQuery,
} = require('../middleware/validateTask')

const router = express.Router()

// /api/tasks
router
  .route('/')
  .get(validateListQuery, controller.getTasks)
  .post(validateCreate, controller.createTask)
  .delete(controller.deleteCompletedTasks)

// /api/tasks/:id
router
  .route('/:id')
  .get(controller.getTask)
  .put(validateReplace, controller.replaceTask)
  .patch(validateUpdatePart, controller.updateTaskPart)
  .delete(controller.deleteTask)

module.exports = router
