import jwt from 'jsonwebtoken'

const JWT_EXPIRY = '7d'
export const COOKIE_NAME = 'ld_session'
export const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

export function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: JWT_EXPIRY })
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET)
}

export function cookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production'
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: COOKIE_MAX_AGE_MS,
    path: '/',
  }
}
