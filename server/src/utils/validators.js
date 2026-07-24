import { BUDGET_RANGES, LEAD_STATUSES } from './constants.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLeadInput(input) {
  const errors = []
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  const budgetRange =
    typeof input.budgetRange === 'string' ? input.budgetRange.trim() : ''
  const message = typeof input.message === 'string' ? input.message.trim() : ''

  if (!name) {
    errors.push({ field: 'name', message: 'Name is required.' })
  } else if (name.length < 2 || name.length > 100) {
    errors.push({
      field: 'name',
      message: 'Name must be between 2 and 100 characters.',
    })
  }

  if (!email) {
    errors.push({ field: 'email', message: 'Email is required.' })
  } else if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.push({ field: 'email', message: 'Enter a valid email address.' })
  }

  if (!budgetRange) {
    errors.push({ field: 'budgetRange', message: 'Budget range is required.' })
  } else if (!BUDGET_RANGES.includes(budgetRange)) {
    errors.push({ field: 'budgetRange', message: 'Select a valid budget range.' })
  }

  if (!message) {
    errors.push({ field: 'message', message: 'Message is required.' })
  } else if (message.length < 10 || message.length > 2000) {
    errors.push({
      field: 'message',
      message: 'Message must be between 10 and 2000 characters.',
    })
  }

  return {
    valid: errors.length === 0,
    errors,
    data: { name, email, budgetRange, message },
  }
}

export function validateStatusInput(input) {
  const status = typeof input.status === 'string' ? input.status.trim() : ''

  if (!status || !LEAD_STATUSES.includes(status)) {
    return {
      valid: false,
      errors: [
        {
          field: 'status',
          message: `Status must be one of: ${LEAD_STATUSES.join(', ')}.`,
        },
      ],
    }
  }

  return { valid: true, errors: [], data: { status } }
}
