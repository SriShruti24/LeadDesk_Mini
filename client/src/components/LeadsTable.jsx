import StatusBadge from './StatusBadge'
import StatusSelect from './StatusSelect'
import { formatDate, truncate } from '../utils/format'

function LeadsTable({ leads, updatingId, onChangeStatus }) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-lg border border-ink-200 bg-white lg:block">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-ink-200 bg-ink-50 text-xs uppercase tracking-wide text-ink-500">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Budget</th>
              <th className="px-4 py-3 font-medium">Message</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-200">
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="px-4 py-3 font-medium text-ink-950">{lead.name}</td>
                <td className="px-4 py-3 text-ink-700">{lead.email}</td>
                <td className="px-4 py-3 text-ink-700">{lead.budget_range}</td>
                <td className="px-4 py-3 text-ink-700" title={lead.message}>
                  {truncate(lead.message, 50)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-3 text-ink-500">{formatDate(lead.created_at)}</td>
                <td className="px-4 py-3">
                  <StatusSelect
                    value={lead.status}
                    disabled={updatingId === lead.id}
                    onChange={(status) => onChangeStatus(lead.id, status)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile / tablet cards */}
      <div className="space-y-3 lg:hidden">
        {leads.map((lead) => (
          <div key={lead.id} className="rounded-lg border border-ink-200 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-ink-950">{lead.name}</p>
                <p className="text-sm text-ink-500">{lead.email}</p>
              </div>
              <StatusBadge status={lead.status} />
            </div>
            <p className="mt-3 text-sm text-ink-700">{truncate(lead.message, 100)}</p>
            <div className="mt-3 flex items-center justify-between text-sm text-ink-500">
              <span>{lead.budget_range}</span>
              <span>{formatDate(lead.created_at)}</span>
            </div>
            <div className="mt-3">
              <StatusSelect
                value={lead.status}
                disabled={updatingId === lead.id}
                onChange={(status) => onChangeStatus(lead.id, status)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default LeadsTable
