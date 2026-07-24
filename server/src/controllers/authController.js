import AppError from '../utils/AppError.js'
import { authenticateAdmin } from '../services/authService.js'
import { COOKIE_NAME, cookieOptions } from '../utils/token.js'

export async function login(req, res) {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  const password = typeof req.body?.password === 'string' ? req.body.password : ''

  if (!email || !password) {
    throw new AppError(400, 'Email and password are required.')
  }

  const result = await authenticateAdmin(email, password)
  if (!result) {
    throw new AppError(401, 'Invalid email or password.')
  }

  res.cookie(COOKIE_NAME, result.token, cookieOptions())
  res.json({ data: result.admin })
}

export async function logout(req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions())
  res.json({ data: { loggedOut: true } })
}

export async function me(req, res) {
  res.json({ data: req.admin })
}
