import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { profile } from '../data/profile'

const initial = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const NAME_RE = /^[\p{L}\p{M}' .\-]+$/u

const LIMITS = {
  name: { min: 2, max: 60 },
  email: { max: 100 },
  subject: { min: 3, max: 100 },
  message: { min: 20, max: 2000 },
}

function validateField(field, value) {
  const trimmed = value.trim()

  switch (field) {
    case 'name': {
      if (!trimmed) return 'Please enter your name.'
      if (trimmed.length < LIMITS.name.min) {
        return `Name must be at least ${LIMITS.name.min} characters.`
      }
      if (trimmed.length > LIMITS.name.max) {
        return `Name must be under ${LIMITS.name.max} characters.`
      }
      if (!NAME_RE.test(trimmed)) {
        return 'Name can only include letters, spaces, hyphens, and apostrophes.'
      }
      return ''
    }
    case 'email': {
      if (!trimmed) return 'Please enter your email address.'
      if (trimmed.length > LIMITS.email.max) {
        return `Email must be under ${LIMITS.email.max} characters.`
      }
      if (/\s/.test(trimmed) || !EMAIL_RE.test(trimmed)) {
        return 'Please enter a valid email address (e.g. name@example.com).'
      }
      return ''
    }
    case 'subject': {
      if (!trimmed) return 'Please enter a purpose or subject.'
      if (trimmed.length < LIMITS.subject.min) {
        return `Subject must be at least ${LIMITS.subject.min} characters.`
      }
      if (trimmed.length > LIMITS.subject.max) {
        return `Subject must be under ${LIMITS.subject.max} characters.`
      }
      return ''
    }
    case 'message': {
      if (!trimmed) return 'Please write your message.'
      if (trimmed.length < LIMITS.message.min) {
        return `Message must be at least ${LIMITS.message.min} characters.`
      }
      if (trimmed.length > LIMITS.message.max) {
        return `Message must be under ${LIMITS.message.max} characters.`
      }
      return ''
    }
    default:
      return ''
  }
}

function validateForm(form) {
  return {
    name: validateField('name', form.name),
    email: validateField('email', form.email),
    subject: validateField('subject', form.subject),
    message: validateField('message', form.message),
  }
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="text-xs font-medium text-red-700" role="alert">
      {message}
    </p>
  )
}

export default function ContactFormPage() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  function update(field) {
    return (event) => {
      const value = event.target.value
      setForm((prev) => ({ ...prev, [field]: value }))
      if (touched[field] || errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
      }
      if (status === 'error') {
        setStatus('idle')
        setErrorMsg('')
      }
    }
  }

  function handleBlur(field) {
    return (event) => {
      setTouched((prev) => ({ ...prev, [field]: true }))
      setErrors((prev) => ({ ...prev, [field]: validateField(field, event.target.value) }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (form.website) return

    const nextErrors = validateForm(form)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    const firstInvalid = ['name', 'email', 'subject', 'message'].find((key) => nextErrors[key])
    if (firstInvalid) {
      setStatus('error')
      setErrorMsg('Please fix the highlighted fields and try again.')
      const el = document.getElementById(`contact-${firstInvalid}`)
      el?.focus()
      return
    }

    setStatus('sending')
    setErrorMsg('')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          purpose: form.subject.trim(),
          message: form.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message right now.')
      }

      setStatus('success')
      setForm(initial)
      setErrors({})
      setTouched({})
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  const messageLen = form.message.trim().length

  return (
    <div className="pt-20 sm:pt-24">
      <div className="site-shell pb-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[var(--color-muted)] uppercase transition underline-offset-4 hover:underline"
        >
          <span aria-hidden>&larr;</span> Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Contact form
          </span>
          <h1 className="heading-xl mt-5 text-[2.1rem] sm:text-4xl md:text-5xl">
            Send me a message
          </h1>
          <span className="gold-rule" aria-hidden />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
            Fill in your details below and I&rsquo;ll receive your message in my Gmail inbox.
          </p>

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:gap-8">
            {status === 'success' ? (
              <div className="glass rounded-xl p-6 sm:p-8">
                <h2 className="heading-md text-xl sm:text-2xl">Message sent</h2>
                <p className="mt-3 text-[var(--color-ink-soft)]">
                  Thanks for reaching out. I&rsquo;ll get back to you as soon as I can.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setStatus('idle')
                      setErrorMsg('')
                    }}
                  >
                    Send another message
                  </button>
                  <Link to="/" className="btn-ghost">
                    Back to home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-xl p-5 sm:p-8" noValidate>
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={update('website')}
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                  aria-hidden
                />

                <div className="grid gap-5">
                  <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
                    Your name
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={update('name')}
                      onBlur={handleBlur('name')}
                      required
                      maxLength={LIMITS.name.max}
                      autoComplete="name"
                      placeholder="e.g. Ali Khan"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`field-input${errors.name ? ' field-input-error' : ''}`}
                    />
                    <FieldError id="contact-name-error" message={errors.name} />
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
                    Your email
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={update('email')}
                      onBlur={handleBlur('email')}
                      required
                      maxLength={LIMITS.email.max}
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`field-input${errors.email ? ' field-input-error' : ''}`}
                    />
                    <FieldError id="contact-email-error" message={errors.email} />
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
                    Purpose / subject
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={update('subject')}
                      onBlur={handleBlur('subject')}
                      required
                      maxLength={LIMITS.subject.max}
                      placeholder="Internship opportunity, collaboration, etc."
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`field-input${errors.subject ? ' field-input-error' : ''}`}
                    />
                    <FieldError id="contact-subject-error" message={errors.subject} />
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-[var(--color-ink)]">
                    <span className="flex items-center justify-between gap-3">
                      Message
                      <span
                        className={`font-mono text-[10px] tracking-wide ${
                          messageLen > 0 && messageLen < LIMITS.message.min
                            ? 'text-red-700'
                            : 'text-[var(--color-muted)]'
                        }`}
                      >
                        {messageLen}/{LIMITS.message.max}
                      </span>
                    </span>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={update('message')}
                      onBlur={handleBlur('message')}
                      required
                      maxLength={LIMITS.message.max}
                      rows={6}
                      placeholder="Write your message here..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`field-input min-h-[10rem] resize-y${
                        errors.message ? ' field-input-error' : ''
                      }`}
                    />
                    <FieldError id="contact-message-error" message={errors.message} />
                  </label>
                </div>

                {status === 'error' && errorMsg && (
                  <p className="mt-4 text-sm font-medium text-red-700" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'sending' ? 'Sending...' : 'Send to Gmail'}
                    <span aria-hidden>&rarr;</span>
                  </button>
                  <Link to="/" className="btn-ghost">
                    Cancel
                  </Link>
                </div>
              </form>
            )}

            <aside className="flex flex-col gap-5">
              <div className="glass rounded-xl p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-navy)] uppercase">
                  My accounts
                </p>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--color-navy)]" aria-hidden>
                      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                    </svg>
                    LinkedIn
                    <span className="ml-auto text-[var(--color-navy)]" aria-hidden>
                      &rarr;
                    </span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--color-navy)]" aria-hidden>
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                    <span className="ml-auto text-[var(--color-navy)]" aria-hidden>
                      &rarr;
                    </span>
                  </a>
                </div>
              </div>

              <div className="glass rounded-xl p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-navy)] uppercase">
                  Direct connect
                </p>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1.5 block break-all text-sm font-medium text-[var(--color-ink)] underline-offset-4 hover:underline"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                      Location
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[var(--color-ink)]">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
