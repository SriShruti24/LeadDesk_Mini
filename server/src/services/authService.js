import bcrypt from 'bcrypt'
import { findAdminByEmail } from './adminsService.js'
import { signToken } from '../utils/token.js'

export async function authenticateAdmin(email, password) {
  const admin = await findAdminByEmail(email)
  if (!admin) return null

  const passwordMatches = await bcrypt.compare(password, admin.password_hash)
  if (!passwordMatches) return null

  const token = signToken({ sub: admin.id })
  return { token, admin: { id: admin.id, email: admin.email } }
}
