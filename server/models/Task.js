const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'A task must belong to a user.'],
    index: true,
  },
  title: {
    type: String,
    required: [true, 'Task title is required.'],
    trim: true,
    maxlength: [120, 'Task title cannot be longer than 120 characters.'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot be longer than 1000 characters.'],
    default: '',
  },
  priority: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending',
  },
  dueDate: {
    type: Date,
    required: [true, 'Due date is required.'],
  },
}, {
  timestamps: true,
})

module.exports = mongoose.model('Task', taskSchema)
