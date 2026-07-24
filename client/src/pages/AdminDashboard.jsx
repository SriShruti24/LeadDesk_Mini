import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useLeads } from '../hooks/useLeads'
import SummaryCard from '../components/SummaryCard'
import LeadsTable from '../components/LeadsTable'

function AdminDashboard() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const {
    leads,
    stats,
    searchTerm,
    setSearchTerm,
    loading,
    error,
    updatingId,
    changeStatus,
    retry,
  } = useLeads()

  async function handleLogout() {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <header className="border-b border-ink-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-ink-950">LeadDesk Mini</p>
            <p className="text-sm text-ink-500">Admin Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            {admin?.email && <p className="text-sm text-ink-500">{admin.email}</p>}
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md border border-ink-300 px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <SummaryCard label="Total Leads" value={stats.total} />
          <SummaryCard label="New" value={stats.NEW} />
          <SummaryCard label="Contacted" value={stats.CONTACTED} />
          <SummaryCard label="Closed" value={stats.CLOSED} />
        </div>

        <div className="mt-8">
          <label htmlFor="search" className="sr-only">
            Search leads
          </label>
          <input
            id="search"
            type="search"
            placeholder="Search by name, email, or message…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md rounded-md border border-ink-300 px-3 py-2 text-sm text-ink-950 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600"
          />
        </div>

        <div className="mt-6">
          {loading && (
            <div className="rounded-lg border border-ink-200 bg-white py-16 text-center text-ink-500">
              Loading leads…
            </div>
          )}

          {!loading && error && (
            <div className="rounded-lg border border-red-200 bg-red-50 py-12 text-center">
              <p className="text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-3 text-sm font-medium text-red-700 underline hover:text-red-800"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && leads.length === 0 && searchTerm && (
            <div className="rounded-lg border border-ink-200 bg-white py-16 text-center text-ink-500">
              No leads match “{searchTerm}”.
            </div>
          )}

          {!loading && !error && leads.length === 0 && !searchTerm && (
            <div className="rounded-lg border border-ink-200 bg-white py-16 text-center text-ink-500">
              No leads yet. New submissions from the landing page will appear here.
            </div>
          )}

          {!loading && !error && leads.length > 0 && (
            <LeadsTable leads={leads} updatingId={updatingId} onChangeStatus={changeStatus} />
          )}
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
