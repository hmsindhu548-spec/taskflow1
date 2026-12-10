function errorHandler(error, req, res, next) {
  let statusCode = error.statusCode || error.status || 500

  if (error.name === 'ValidationError') statusCode = 400
  if (error.name === 'CastError') statusCode = 400

  if (statusCode >= 500) {
    console.error(error)
  }

  res.status(statusCode).json({
    message: statusCode >= 500 ? 'Internal server error' : error.message,
  })
}

module.exports = errorHandler
