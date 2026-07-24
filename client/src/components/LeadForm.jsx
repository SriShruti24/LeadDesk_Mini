import { useState } from 'react'
import { BUDGET_RANGES } from '../utils/constants'
import { validateLeadForm } from '../utils/validators'
import { submitLead, ApiError } from '../services/api'

const INITIAL_VALUES = { name: '', email: '', budgetRange: '', message: '' }

function LeadForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [serverError, setServerError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const validationErrors = validateLeadForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')
    setServerError('')

    try {
      await submitLead(values)
      setStatus('success')
      setValues(INITIAL_VALUES)
    } catch (err) {
      if (err instanceof ApiError && err.fields) {
        const fieldErrors = {}
        for (const field of err.fields) fieldErrors[field.field] = field.message
        setErrors(fieldErrors)
      } else {
        setServerError(err.message)
      }
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-ink-200 bg-white p-8 text-center">
        <h3 className="text-lg font-semibold text-ink-950">Message sent</h3>
        <p className="mt-2 text-ink-700">
          Thanks for reaching out — we'll get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-medium text-brand-700 hover:text-brand-600"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-lg border border-ink-200 bg-white p-6 md:p-8"
    >
      {serverError && (
        <div
          role="alert"
          className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink-900">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className="mt-1.5 w-full rounded-md border border-ink-300 px-3 py-2 text-sm text-ink-950 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-sm text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink-900">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="mt-1.5 w-full rounded-md border border-ink-300 px-3 py-2 text-sm text-ink-950 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="budgetRange" className="text-sm font-medium text-ink-900">
            Budget range
          </label>
          <select
            id="budgetRange"
            name="budgetRange"
            value={values.budgetRange}
            onChange={handleChange}
            aria-invalid={Boolean(errors.budgetRange)}
            aria-describedby={errors.budgetRange ? 'budget-error' : undefined}
            className="mt-1.5 w-full rounded-md border border-ink-300 bg-white px-3 py-2 text-sm text-ink-950 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
          >
            <option value="">Select a range</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p id="budget-error" className="mt-1.5 text-sm text-red-600">
              {errors.budgetRange}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-medium text-ink-900">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="mt-1.5 w-full rounded-md border border-ink-300 px-3 py-2 text-sm text-ink-950 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-sm text-red-600">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 w-full rounded-md bg-brand-700 px-5 py-3 text-sm font-medium text-white hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}

export default LeadForm
