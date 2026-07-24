function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-lg font-semibold tracking-tight text-ink-950">
          Northbeam
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-700 md:flex">
          <a href="#services" className="hover:text-ink-950">
            Services
          </a>
          <a href="#results" className="hover:text-ink-950">
            Results
          </a>
          <a href="#lead-form" className="hover:text-ink-950">
            Contact
          </a>
        </nav>

        <a
          href="#lead-form"
          className="rounded-md bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          Start a project
        </a>
      </div>
    </header>
  )
}

export default Navbar
