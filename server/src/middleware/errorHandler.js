import AppError from '../utils/AppError.js'

export function notFoundHandler(req, res) {
  res.status(404).json({ error: { message: 'Not found.' } })
}

export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json({ error: { message: err.message, fields: err.fields } })
  }

  console.error(err)
  res.status(500).json({ error: { message: 'Internal server error.' } })
}
