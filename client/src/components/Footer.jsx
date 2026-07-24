import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-ink-950">Northbeam</p>
            <p className="mt-1 text-sm text-ink-500">
              Digital product studio · hello@northbeam.example
            </p>
          </div>

          <Link to="/admin/login" className="text-sm text-ink-500 hover:text-ink-700">
            Admin login
          </Link>
        </div>

        <div className="mt-8 border-t border-ink-200 pt-6 text-sm text-ink-500">
          <p>© {new Date().getFullYear()} Northbeam. All rights reserved.</p>
          <p className="mt-2">
            Built for Digital Heroes Training Task —{' '}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-700 hover:text-brand-600"
            >
              digitalheroesco.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
