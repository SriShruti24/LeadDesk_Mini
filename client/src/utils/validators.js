import { BUDGET_RANGES } from './constants'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLeadForm(values) {
  const errors = {}

  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) {
    errors.name = 'Name is required.'
  } else if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.'
  }

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.budgetRange) {
    errors.budgetRange = 'Select a budget range.'
  } else if (!BUDGET_RANGES.includes(values.budgetRange)) {
    errors.budgetRange = 'Select a valid budget range.'
  }

  if (!message) {
    errors.message = 'Message is required.'
  } else if (message.length < 10) {
    errors.message = 'Tell us a bit more — at least 10 characters.'
  } else if (message.length > 2000) {
    errors.message = 'Message must be under 2000 characters.'
  }

  return errors
}
