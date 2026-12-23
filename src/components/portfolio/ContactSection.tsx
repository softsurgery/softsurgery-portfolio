'use client'

import React, { FormEvent, useState } from 'react'
import { Check, Github, Linkedin, Mail, Send, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface ContactSectionProps {
  displayName: string
  contactEmail?: string
  githubUrl?: string
  linkedinUrl?: string
  twitterUrl?: string
}

export function ContactSection({
  displayName,
  contactEmail,
  githubUrl,
  linkedinUrl,
  twitterUrl,
}: ContactSectionProps) {
  const [sentEmail, setSentEmail] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return
    setError(null)

    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setError('Please fill in your name, a valid email, and a message (at least 10 characters).')
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      const result = (await response.json().catch(() => ({}))) as { error?: string }
      if (!response.ok) {
        setError(result.error || 'Failed to send message. Please try again.')
        return
      }
      form.reset()
      setSentEmail(email)
    } catch {
      setError('Network error while sending your message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-b border-border">
      <div data-gsap="contact-panel">
        <div className="grid lg:grid-cols-2">
          <div className="border-b border-border px-5 py-12 sm:px-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-16">
            <span className="font-mono text-xs uppercase tracking-wider text-signal">
              05 / Contact
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Let&apos;s build something remarkable.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Have a product to launch, an architecture to scale, or a collaboration in mind? Reach
              out directly.
            </p>

            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium text-signal hover:underline"
              >
                <Mail className="size-4" /> {contactEmail}
              </a>
            )}

            {(githubUrl || linkedinUrl || twitterUrl) && (
              <div className="mt-8 flex gap-2">
                {githubUrl && (
                  <Button asChild variant="outline" size="icon" className="size-9 rounded-[3px]">
                    <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                      <Github className="size-4" />
                    </a>
                  </Button>
                )}
                {linkedinUrl && (
                  <Button asChild variant="outline" size="icon" className="size-9 rounded-[3px]">
                    <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                      <Linkedin className="size-4" />
                    </a>
                  </Button>
                )}
                {twitterUrl && (
                  <Button asChild variant="outline" size="icon" className="size-9 rounded-[3px]">
                    <a href={twitterUrl} target="_blank" rel="noreferrer" aria-label="Twitter">
                      <Twitter className="size-4" />
                    </a>
                  </Button>
                )}
              </div>
            )}
          </div>

          <form onSubmit={submit} className="bg-card px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            {sentEmail ? (
              <div className="grid min-h-[280px] place-items-center text-center">
                <div>
                  <span className="mx-auto grid size-12 place-items-center bg-success/15 text-success">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">Message sent</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Thanks for reaching out to {displayName}. A confirmation email has been sent to{' '}
                    <span className="font-mono text-foreground">{sentEmail}</span>.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSentEmail(null)}
                    className="mt-6 h-9 rounded-[3px] font-mono text-xs uppercase tracking-wider"
                  >
                    Send another message
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {error && (
                  <p
                    role="alert"
                    className="border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
                  >
                    {error}
                  </p>
                )}
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Name
                  </span>
                  <Input
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    disabled={submitting}
                    placeholder="Your name"
                    className="h-11 rounded-[3px] border-border bg-background"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </span>
                  <Input
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    disabled={submitting}
                    placeholder="you@company.com"
                    className="h-11 rounded-[3px] border-border bg-background"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Message
                  </span>
                  <Textarea
                    name="message"
                    required
                    minLength={10}
                    maxLength={2000}
                    disabled={submitting}
                    placeholder="Tell me about your project..."
                    className="min-h-32 resize-none rounded-[3px] border-border bg-background"
                  />
                </label>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="group h-11 w-full rounded-[3px] bg-signal text-xs font-medium uppercase tracking-wider text-signal-foreground hover:bg-signal/90"
                >
                  <Send className="brik-send-arrow mr-2 size-3.5" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
