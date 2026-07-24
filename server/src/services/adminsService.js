import pool from '../db/pool.js'

export async function findAdminByEmail(email) {
  const result = await pool.query(
    'SELECT id, email, password_hash FROM admins WHERE email = $1',
    [email],
  )
  return result.rows[0] || null
}

export async function findAdminById(id) {
  const result = await pool.query('SELECT id, email FROM admins WHERE id = $1', [id])
  return result.rows[0] || null
}

export async function createAdmin({ email, passwordHash }) {
  const result = await pool.query(
    `INSERT INTO admins (email, password_hash)
     VALUES ($1, $2)
     ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
     RETURNING id, email, created_at`,
    [email, passwordHash],
  )
  return result.rows[0]
}
