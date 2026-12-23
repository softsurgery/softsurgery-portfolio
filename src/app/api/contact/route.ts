import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { getPortfolioData } from '@/lib/portfolio-data'
import config from '@/payload.config'

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  const record = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {}
  const name = String(record.name || '').trim()
  const email = String(record.email || '').trim()
  const message = String(record.message || '').trim()

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: 'Name must be between 2 and 100 characters.' },
      { status: 400 },
    )
  }

  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 255) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }

  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { error: 'Message must be between 10 and 2000 characters.' },
      { status: 400 },
    )
  }

  const [payload, { profile }] = await Promise.all([
    getPayload({ config: await config }),
    getPortfolioData(),
  ])

  const saved = await payload.create({
    collection: 'contact-messages',
    data: {
      name,
      email,
      message,
      status: 'new',
      emailSent: false,
    },
    overrideAccess: true,
  })

  const notifyRecipients = Array.from(
    new Set(
      [
        profile?.contactEmail,
        profile?.email,
        process.env.CONTACT_NOTIFICATION_EMAIL,
        process.env.SMTP_FROM_ADDRESS,
        process.env.SMTP_USER,
        'contact@softsurgery.online',
      ]
        .map((addr) => addr?.trim())
        .filter((addr): addr is string => Boolean(addr)),
    ),
  )

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessageHtml = escapeHtml(message).replaceAll('\n', '<br />')

  try {
    await Promise.all([
      payload.sendEmail({
        to: email,
        subject: 'We received your message — softsurgery',
        text: `Hi ${name},\n\nThank you for reaching out! We received your message and will get back to you soon.\n\nYour message:\n${message}\n\nBest regards,\nsoftsurgery`,
        html: `<p>Hi ${safeName},</p><p>Thank you for reaching out! We received your message and will get back to you soon.</p><blockquote style="border-left:2px solid #ccc;padding-left:12px;color:#555;">${safeMessageHtml}</blockquote><p>Best regards,<br />softsurgery</p>`,
      }),
      payload.sendEmail({
        to: notifyRecipients,
        replyTo: email,
        subject: `New contact inquiry from ${name}`,
        text: `New contact message (#${saved.id})\n\nFrom: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>New contact message (#${saved.id})</strong></p><p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p><p>${safeMessageHtml}</p>`,
      }),
    ])

    await payload.update({
      collection: 'contact-messages',
      id: saved.id,
      data: { emailSent: true },
      overrideAccess: true,
    })

    return NextResponse.json({ ok: true, id: saved.id, emailSent: true }, { status: 201 })
  } catch (error) {
    console.error('Failed to send contact email:', error)
    return NextResponse.json(
      {
        error: 'Your message was saved, but sending the confirmation email failed.',
        id: saved.id,
        emailSent: false,
      },
      { status: 502 },
    )
  }
}
