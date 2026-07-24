const STYLES = {
  NEW: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
  CONTACTED: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
  CLOSED: 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-200',
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STYLES[status] || ''}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge
