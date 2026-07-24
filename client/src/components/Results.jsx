const STATS = [
  { value: '40+', label: 'products shipped' },
  { value: '12', label: 'industries served' },
  { value: '4.9/5', label: 'average client rating' },
]

function Results() {
  return (
    <section id="results" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="grid gap-8 border-t border-ink-200 pt-10 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-semibold tracking-tight text-ink-950">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Results
