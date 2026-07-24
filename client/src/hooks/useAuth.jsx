import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { fetchCurrentAdmin, login as loginRequest, logout as logoutRequest } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [status, setStatus] = useState('loading') // loading | authenticated | anonymous

  useEffect(() => {
    fetchCurrentAdmin()
      .then((data) => {
        setAdmin(data)
        setStatus('authenticated')
      })
      .catch(() => {
        setStatus('anonymous')
      })
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await loginRequest(email, password)
    setAdmin(data)
    setStatus('authenticated')
  }, [])

  const logout = useCallback(async () => {
    await logoutRequest().catch(() => {})
    setAdmin(null)
    setStatus('anonymous')
  }, [])

  return (
    <AuthContext.Provider value={{ admin, status, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
