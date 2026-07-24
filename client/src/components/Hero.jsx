function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
          Digital product studio
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink-950 md:text-5xl">
          We build digital products that move the metrics that matter.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700">
          Northbeam partners with ambitious teams to design, build, and ship web
          and product experiences — from the first sprint to scale.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#lead-form"
            className="rounded-md bg-brand-700 px-5 py-3 text-sm font-medium text-white hover:bg-brand-600"
          >
            Start your project
          </a>
          <a
            href="#services"
            className="text-sm font-medium text-ink-700 hover:text-ink-950"
          >
            See what we do →
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
