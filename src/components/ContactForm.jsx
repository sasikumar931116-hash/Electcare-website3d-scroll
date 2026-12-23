import { useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'

const CONTACT_PATTERN = /^(\+?\d[\d\s()-]{7,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [channel, setChannel] = useState('')
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const field = event.target.name
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const validateAndRead = (form) => {
    const formData = new FormData(form)
    const values = {
      name: String(formData.get('name') ?? '').trim(),
      contact: String(formData.get('contact') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
      botField: String(formData.get('bot-field') ?? '').trim(),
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
    if (Object.keys(nextErrors).length > 0 || values.botField) return null
    return values
  }

  const sendViaWhatsApp = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const values = validateAndRead(form)
    if (!values) return

    const text = [
      'Hello Electcare Global Private Limited,',
      '',
      `Name: ${values.name}`,
      `Contact: ${values.contact}`,
      `Enquiry: ${values.message}`,
    ].join('\n')

    window.open(
      `https://wa.me/918870719804?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setChannel('WhatsApp')
    setStatus('done')
    form.reset()
  }

  const sendViaEmail = (event) => {
    const form = event.currentTarget.form
    if (!form) return
    const values = validateAndRead(form)
    if (!values) return

    const subject = `Website Enquiry from ${values.name} — Electcare Global`
    const body = [
      `Name: ${values.name}`,
      `Phone / Email: ${values.contact}`,
      '',
      'Message:',
      values.message,
    ].join('\n')

    window.location.href = `mailto:venugopal@svgelectric.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setChannel('Email')
    setStatus('done')
    form.reset()
  }

  if (status === 'done') {
    return (
      <div className="form-ok" role="status">
        <p>
          <strong>Ready to send via {channel}!</strong> Please finish sending the pre-filled message in your {channel} app. You can also reach us directly at{' '}
          <a href="tel:+918870719804" className="link-u font-semibold">+91 8870719804</a>.
        </p>
        <button type="button" className="btn-ghost mt-4" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={sendViaWhatsApp}
      onChange={handleChange}
      noValidate
      className="enq"
    >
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button type="submit" className="btn-primary w-full">
          <MessageCircle size={17} aria-hidden="true" />
          <span>Send via WhatsApp</span>
        </button>
        <button type="button" onClick={sendViaEmail} className="btn-ghost w-full">
          <Mail size={17} aria-hidden="true" />
          <span>Send via Email</span>
        </button>
      </div>
      <p className="small-copy" style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
        No login required — opens a ready-to-send message directly to our team.
      </p>
    </form>
  )
}
