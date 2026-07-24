function SummaryCard({ label, value }) {
  return (
    <div className="rounded-lg border border-ink-200 bg-white px-5 py-4">
      <p className="text-sm text-ink-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-ink-950">{value}</p>
    </div>
  )
}

export default SummaryCard
