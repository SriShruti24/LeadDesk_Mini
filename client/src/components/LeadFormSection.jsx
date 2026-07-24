import LeadForm from './LeadForm'

function LeadFormSection() {
  return (
    <section id="lead-form" className="border-t border-ink-200 bg-ink-50">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-950">
            Tell us about your project
          </h2>
          <p className="mt-2 text-ink-700">
            Share a few details and we'll follow up within one business day.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <LeadForm />
        </div>
      </div>
    </section>
  )
}

export default LeadFormSection
