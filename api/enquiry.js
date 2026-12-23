function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const CONTACT_PATTERN = /^(\+?\d[\d\s()-]{7,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  let payload = req.body
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload)
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' })
    }
  }

  const name = String(payload?.name ?? '').trim()
  const contact = String(payload?.contact ?? '').trim()
  const message = String(payload?.message ?? '').trim()
  const botField = String(payload?.botField ?? '').trim()

  // Silently accept honeypot submissions so bots receive no useful signal
  if (botField) {
    return res.status(200).json({ ok: true })
  }

  if (!name || name.length > 120) {
    return res.status(400).json({ error: 'Please enter a valid name.' })
  }
  if (!CONTACT_PATTERN.test(contact) || contact.length > 160) {
    return res.status(400).json({ error: 'Enter a valid phone number or email address.' })
  }
  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' })
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (!resendApiKey) {
    return res.status(503).json({
      error:
        'Email delivery is not configured yet. Please call +91 8870719804 or email venugopal@svgelectric.com directly.',
    })
  }

  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'venugopal@svgelectric.com'
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || 'Electcare Website <onboarding@resend.dev>'

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0f1b2a; max-width: 600px;">
      <div style="background: linear-gradient(90deg, #005FAB, #00A650); padding: 16px 20px; border-radius: 8px 8px 0 0;">
        <h2 style="margin: 0; color: #ffffff; font-size: 18px;">New Website Enquiry — Electcare Global</h2>
      </div>
      <div style="border: 1px solid #d7e0ea; border-top: 0; padding: 20px; border-radius: 0 0 8px 8px;">
        <p style="margin: 0 0 10px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0 0 10px;"><strong>Phone / Email:</strong> ${escapeHtml(contact)}</p>
        <p style="margin: 14px 0 6px;"><strong>Message:</strong></p>
        <p style="margin: 0; white-space: pre-wrap; background: #f5f8fb; padding: 12px; border-radius: 6px;">${escapeHtml(message)}</p>
      </div>
    </div>
  `

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Enquiry from ${name} — Electcare Website`,
        text: `Name: ${name}\nContact: ${contact}\n\nMessage:\n${message}`,
        html,
        ...(contact.includes('@') ? { reply_to: contact } : {}),
      }),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      console.error('Resend API error:', response.status, detail)
      return res.status(502).json({
        error: 'We could not deliver your enquiry right now. Please call +91 8870719804 or email venugopal@svgelectric.com.',
      })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Enquiry handler error:', err)
    return res.status(500).json({
      error: 'Unexpected server error. Please call +91 8870719804 or email venugopal@svgelectric.com.',
    })
  }
}
