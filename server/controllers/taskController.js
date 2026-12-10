const Task = require('../models/Task')

function idError() {
  const error = new Error('Task not found.')
  error.statusCode = 404
  return error
}

async function getTasks(req, res) {
  const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 })
  res.json({ tasks })
}

async function getTask(req, res) {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
  if (!task) throw idError()
  res.json({ task })
}

async function createTask(req, res) {
  const task = await Task.create({ ...req.body, userId: req.user._id })
  res.status(201).json({ task })
}

async function updateTask(req, res) {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    req.body,
    { new: true, runValidators: true },
  )
  if (!task) throw idError()
  res.json({ task })
}

async function deleteTask(req, res) {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
  if (!task) throw idError()
  res.status(204).send()
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask }
