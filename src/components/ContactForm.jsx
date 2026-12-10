import { useState } from 'react'

const CONTACT_PATTERN = /^(\+?\d[\d\s()-]{7,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const field = event.target.name
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    if (status === 'error') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const values = {
      name: String(formData.get('name') ?? '').trim(),
      contact: String(formData.get('contact') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    }
    const nextErrors = {}

    if (!values.name) nextErrors.name = 'Please enter your name.'
    if (!CONTACT_PATTERN.test(values.contact)) {
      nextErrors.contact = 'Enter a valid phone number or email address.'
    }
    if (values.message.length < 10) {
      nextErrors.message = 'Please tell us a little more (at least 10 characters).'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const body = new URLSearchParams({
      'form-name': 'enquiry',
      name: values.name,
      contact: values.contact,
      message: values.message,
      'bot-field': String(formData.get('bot-field') ?? ''),
    })

    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!response.ok) throw new Error(`Enquiry submission failed with status ${response.status}`)
      form.reset()
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="form-ok" role="status">
        <p>Thank you. We have received your enquiry and will get back to you shortly.</p>
        <button type="button" className="btn-ghost mt-4" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form
      name="enquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      aria-busy={status === 'sending'}
      className="enq"
    >
      <input type="hidden" name="form-name" value="enquiry" />
      <p className="enq__honeypot" hidden>
        <label>
          Leave this field empty:
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <label htmlFor="enquiry-name">
        Name
        <input
          id="enquiry-name"
          name="name"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
        />
        {errors.name && <small id="enquiry-name-error" role="alert">{errors.name}</small>}
      </label>

      <label htmlFor="enquiry-contact">
        Phone or email
        <input
          id="enquiry-contact"
          name="contact"
          type="text"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? 'enquiry-contact-error' : undefined}
        />
        {errors.contact && <small id="enquiry-contact-error" role="alert">{errors.contact}</small>}
      </label>

      <label htmlFor="enquiry-message">
        How can we help?
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          minLength={10}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
        />
        {errors.message && <small id="enquiry-message-error" role="alert">{errors.message}</small>}
      </label>

      <button type="submit" className="btn-primary w-full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending enquiry…' : 'Send enquiry'}
        <span className="arrow" aria-hidden="true">→</span>
      </button>
      {status === 'error' && (
        <small role="alert">
          We couldn&apos;t send your enquiry. Please call +91 8870719804 or try again.
        </small>
      )}
    </form>
  )
}
