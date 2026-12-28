const mongoose = require('mongoose')

// how a task is saved in MongoDB
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'title is required'],
      trim: true,
      minlength: [1, 'title can not be empty'],
      maxlength: [100, 'title must be 100 characters or less'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'description must be 500 characters or less'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  // adds createdAt and updatedAt automatically
  { timestamps: true }
)

// when a task is sent as JSON: use "id" instead of "_id" and hide "__v"
taskSchema.set('toJSON', {
  transform: (doc, ret) => ({
    id: ret._id.toString(),
    title: ret.title,
    description: ret.description,
    completed: ret.completed,
    createdAt: ret.createdAt,
    updatedAt: ret.updatedAt,
  }),
})

module.exports = mongoose.model('Task', taskSchema)
