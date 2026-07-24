const API_URL = import.meta.env.VITE_API_URL

class ApiError extends Error {
  constructor(message, status, fields) {
    super(message)
    this.status = status
    this.fields = fields
  }
}

async function request(path, options = {}) {
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new ApiError('Unable to reach the server. Please check your connection and try again.')
  }

  const body = await res.json().catch(() => null)

  if (!res.ok) {
    const message = body?.error?.message || 'Something went wrong. Please try again.'
    throw new ApiError(message, res.status, body?.error?.fields)
  }

  return body?.data
}

export function submitLead(payload) {
  return request('/api/leads', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function login(email, password) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function logout() {
  return request('/api/auth/logout', { method: 'POST' })
}

export function fetchCurrentAdmin() {
  return request('/api/auth/me')
}

export function fetchLeads(search) {
  const query = search ? `?search=${encodeURIComponent(search)}` : ''
  return request(`/api/leads${query}`)
}

export function updateLeadStatus(id, status) {
  return request(`/api/leads/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export { ApiError }
