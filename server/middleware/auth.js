const jwt = require('jsonwebtoken')
const User = require('../models/User')

async function auth(req, res, next) {
  try {
    const authorization = req.get('authorization') || ''
    const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : null
    if (!token) {
      const error = new Error('Authentication required.')
      error.statusCode = 401
      throw error
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.sub)
    if (!user) {
      const error = new Error('Authentication required.')
      error.statusCode = 401
      throw error
    }

    req.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      error.statusCode = 401
      error.message = 'Authentication required.'
    }
    next(error)
  }
}

module.exports = auth
