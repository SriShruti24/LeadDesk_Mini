import AppError from '../utils/AppError.js'
import { COOKIE_NAME, verifyToken } from '../utils/token.js'
import { findAdminById } from '../services/adminsService.js'

export default async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME]
  if (!token) {
    throw new AppError(401, 'Authentication required.')
  }

  let payload
  try {
    payload = verifyToken(token)
  } catch {
    throw new AppError(401, 'Invalid or expired session.')
  }

  const admin = await findAdminById(payload.sub)
  if (!admin) {
    throw new AppError(401, 'Invalid or expired session.')
  }

  req.admin = admin
  next()
}
