import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function RequireAdmin({ children }) {
  const { status } = useAuth()

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center text-ink-500">
        Loading…
      </div>
    )
  }

  if (status === 'anonymous') {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default RequireAdmin
