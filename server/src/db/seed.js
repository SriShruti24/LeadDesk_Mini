import 'dotenv/config'
import bcrypt from 'bcrypt'
import pool from './pool.js'
import { createAdmin } from '../services/adminsService.js'

const SALT_ROUNDS = 12

async function seed() {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD

  if (!email || !password) {
    throw new Error(
      'SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set in .env before seeding.',
    )
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
  const admin = await createAdmin({ email, passwordHash })
  console.log(`Admin account ready: ${admin.email} (id ${admin.id})`)
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err.message)
    process.exitCode = 1
  })
  .finally(() => pool.end())
