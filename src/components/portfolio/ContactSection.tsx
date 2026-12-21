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
  const [sent, setSent] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactEmail) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      return
    }
    setSent(true)
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${name}`,
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`)}`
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
            {sent ? (
              <div className="grid min-h-[280px] place-items-center text-center">
                <div>
                  <span className="mx-auto grid size-12 place-items-center bg-success/15 text-success">
                    <Check className="size-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">Message prepared</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your email client should open to send to {displayName}.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Name
                  </span>
                  <Input
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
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
                    maxLength={1000}
                    placeholder="Tell me about your project..."
                    className="min-h-32 resize-none rounded-[3px] border-border bg-background"
                  />
                </label>
                <Button
                  type="submit"
                  disabled={!contactEmail}
                  className="group h-11 w-full rounded-[3px] bg-signal text-xs font-medium uppercase tracking-wider text-signal-foreground hover:bg-signal/90"
                >
                  <Send className="brik-send-arrow mr-2 size-3.5" /> Send Message
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
