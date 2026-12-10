const jwt = require('jsonwebtoken')
const User = require('../models/User')

function createToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt }
}

async function register(req, res) {
  const { name, email, password } = req.body
  if (!name || !email || !password) {
    const error = new Error('Name, email, and password are required.')
    error.statusCode = 400
    throw error
  }
  if (password.length < 8) {
    const error = new Error('Password must be at least 8 characters.')
    error.statusCode = 400
    throw error
  }

  const existingUser = await User.findOne({ email: email.trim().toLowerCase() })
  if (existingUser) {
    const error = new Error('An account already exists with that email.')
    error.statusCode = 409
    throw error
  }

  const user = await User.create({ name: name.trim(), email, password })
  res.status(201).json({ token: createToken(user._id), user: publicUser(user) })
}

async function login(req, res) {
  const { email, password } = req.body
  if (!email || !password) {
    const error = new Error('Email and password are required.')
    error.statusCode = 400
    throw error
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
  if (!user || !(await user.comparePassword(password))) {
    const error = new Error('Invalid email or password.')
    error.statusCode = 401
    throw error
  }

  res.json({ token: createToken(user._id), user: publicUser(user) })
}

async function getMe(req, res) {
  res.json({ user: publicUser(req.user) })
}

module.exports = { register, login, getMe }
