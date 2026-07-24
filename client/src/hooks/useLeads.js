import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchLeads, updateLeadStatus } from '../services/api'

function computeStats(leads) {
  const stats = { total: leads.length, NEW: 0, CONTACTED: 0, CLOSED: 0 }
  for (const lead of leads) stats[lead.status] = (stats[lead.status] || 0) + 1
  return stats
}

export function useLeads() {
  const [leads, setLeads] = useState([])
  const [stats, setStats] = useState({ total: 0, NEW: 0, CONTACTED: 0, CLOSED: 0 })
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const refreshStats = useCallback(async () => {
    const all = await fetchLeads('')
    setStats(computeStats(all))
  }, [])

  const loadLeads = useCallback(async (term) => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchLeads(term)
      setLeads(data)
    } catch (err) {
      setError(err.message || 'Failed to load leads.')
    } finally {
      setLoading(false)
    }
  }, [])

  const debounceRef = useRef(null)
  const isFirstRun = useRef(true)

  useEffect(() => {
    refreshStats().catch(() => {})
  }, [refreshStats])

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false
      loadLeads(searchTerm)
      return
    }

    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      loadLeads(searchTerm)
    }, 300)
    return () => clearTimeout(debounceRef.current)
  }, [searchTerm, loadLeads])

  async function changeStatus(id, status) {
    setUpdatingId(id)
    try {
      const updated = await updateLeadStatus(id, status)
      setLeads((prev) => prev.map((lead) => (lead.id === id ? updated : lead)))
      refreshStats().catch(() => {})
    } finally {
      setUpdatingId(null)
    }
  }

  return {
    leads,
    stats,
    searchTerm,
    setSearchTerm,
    loading,
    error,
    updatingId,
    changeStatus,
    retry: () => loadLeads(searchTerm),
  }
}
