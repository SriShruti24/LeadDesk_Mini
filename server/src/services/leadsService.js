import pool from '../db/pool.js'

export async function createLead({ name, email, budgetRange, message }) {
  const result = await pool.query(
    `INSERT INTO leads (name, email, budget_range, message)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, budget_range, message, status, created_at, updated_at`,
    [name, email, budgetRange, message],
  )
  return result.rows[0]
}

export async function listLeads({ search }) {
  if (search) {
    const result = await pool.query(
      `SELECT id, name, email, budget_range, message, status, created_at, updated_at
       FROM leads
       WHERE name ILIKE $1 OR email ILIKE $1 OR message ILIKE $1
       ORDER BY created_at DESC`,
      [`%${search}%`],
    )
    return result.rows
  }

  const result = await pool.query(
    `SELECT id, name, email, budget_range, message, status, created_at, updated_at
     FROM leads
     ORDER BY created_at DESC`,
  )
  return result.rows
}

export async function updateLeadStatus(id, status) {
  const result = await pool.query(
    `UPDATE leads
     SET status = $1, updated_at = now()
     WHERE id = $2
     RETURNING id, name, email, budget_range, message, status, created_at, updated_at`,
    [status, id],
  )
  return result.rows[0] || null
}
