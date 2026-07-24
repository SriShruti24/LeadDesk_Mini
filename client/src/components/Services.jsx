const SERVICES = [
  {
    title: 'Product design',
    description:
      'Research-driven UX and interface design for web and product teams who need clarity, not just polish.',
  },
  {
    title: 'Web development',
    description:
      'Fast, accessible, maintainable builds — from marketing sites to full application front ends.',
  },
  {
    title: 'Growth engineering',
    description:
      'Instrumentation, experimentation, and performance work that ties engineering effort to real outcomes.',
  },
]

function Services() {
  return (
    <section id="services" className="border-t border-ink-200 bg-ink-50">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-950">
          What we do
        </h2>
        <p className="mt-2 max-w-xl text-ink-700">
          A small, senior team — no account layers, no handoffs between strangers.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.title}>
              <h3 className="font-semibold text-ink-950">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
