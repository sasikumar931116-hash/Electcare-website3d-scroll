import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section section--compact min-h-[70vh] bg-navy flex flex-col items-center justify-center text-center">
      <div className="container flex flex-col items-center">
        <span className="eyebrow text-[var(--on-dark-accent)]">Page not found</span>
        <h1 className="text-white">We can&apos;t find that page</h1>
        <p className="mb-6 max-w-lg text-[var(--on-dark-muted)]">
          The link may be out of date, or the page may have moved. Let&apos;s get you back to Electcare.
        </p>
        <Link to="/" className="btn-primary">Back to home</Link>
      </div>
    </section>
  )
}
