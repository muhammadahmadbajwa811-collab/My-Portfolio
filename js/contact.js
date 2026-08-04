/*
  ============================================
  contact.js — message form validation + send
  ============================================
  Checks name, email, subject, message.
  Sends to Gmail through FormSubmit.
  ============================================
*/

const MY_EMAIL = 'muhammadahmadbajwa811@gmail.com'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const NAME_RE = /^[\p{L}\p{M}' .\-]+$/u

const LIMITS = {
  name: { min: 2, max: 60 },
  email: { max: 100 },
  subject: { min: 3, max: 100 },
  message: { min: 20, max: 2000 },
}

const form = document.getElementById('contact-form')
if (!form) {
  // Not on the contact page
} else {
  const fields = ['name', 'email', 'subject', 'message']
  const touched = {}

  function validateField(field, value) {
    const trimmed = value.trim()

    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.'
      if (trimmed.length < LIMITS.name.min) return 'Name must be at least ' + LIMITS.name.min + ' characters.'
      if (trimmed.length > LIMITS.name.max) return 'Name must be under ' + LIMITS.name.max + ' characters.'
      if (!NAME_RE.test(trimmed)) return 'Name can only include letters, spaces, hyphens, and apostrophes.'
      return ''
    }

    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.'
      if (trimmed.length > LIMITS.email.max) return 'Email must be under ' + LIMITS.email.max + ' characters.'
      if (/\s/.test(trimmed) || !EMAIL_RE.test(trimmed)) {
        return 'Please enter a valid email address (e.g. name@example.com).'
      }
      return ''
    }

    if (field === 'subject') {
      if (!trimmed) return 'Please enter a purpose or subject.'
      if (trimmed.length < LIMITS.subject.min) {
        return 'Subject must be at least ' + LIMITS.subject.min + ' characters.'
      }
      if (trimmed.length > LIMITS.subject.max) {
        return 'Subject must be under ' + LIMITS.subject.max + ' characters.'
      }
      return ''
    }

    if (field === 'message') {
      if (!trimmed) return 'Please write your message.'
      if (trimmed.length < LIMITS.message.min) {
        return 'Message must be at least ' + LIMITS.message.min + ' characters.'
      }
      if (trimmed.length > LIMITS.message.max) {
        return 'Message must be under ' + LIMITS.message.max + ' characters.'
      }
      return ''
    }

    return ''
  }

  function setError(field, msg) {
    const input = document.getElementById('contact-' + field)
    const err = document.getElementById('contact-' + field + '-error')
    if (err) err.textContent = msg || ''
    if (input) input.classList.toggle('field-input-error', Boolean(msg))
  }

  fields.forEach(function (field) {
    const input = document.getElementById('contact-' + field)
    if (!input) return

    input.addEventListener('input', function () {
      if (field === 'message') {
        const len = input.value.trim().length
        const counter = document.getElementById('msg-count')
        if (counter) {
          counter.textContent = len + '/' + LIMITS.message.max
          counter.className =
            'font-mono text-[10px] tracking-wide ' +
            (len > 0 && len < LIMITS.message.min ? 'text-red-700' : 'text-[var(--color-muted)]')
        }
      }
      if (touched[field]) setError(field, validateField(field, input.value))
      const formError = document.getElementById('form-error')
      if (formError) formError.classList.add('hidden')
    })

    input.addEventListener('blur', function () {
      touched[field] = true
      setError(field, validateField(field, input.value))
    })
  })

  form.addEventListener('submit', async function (event) {
    event.preventDefault()

    // Honeypot field (bots fill this; humans do not)
    if (form.website && form.website.value) return

    const values = {}
    let firstInvalid = null

    fields.forEach(function (f) {
      touched[f] = true
      values[f] = document.getElementById('contact-' + f).value
      const msg = validateField(f, values[f])
      setError(f, msg)
      if (msg && !firstInvalid) firstInvalid = f
    })

    const formError = document.getElementById('form-error')
    if (firstInvalid) {
      if (formError) {
        formError.textContent = 'Please fix the highlighted fields and try again.'
        formError.classList.remove('hidden')
      }
      document.getElementById('contact-' + firstInvalid).focus()
      return
    }

    const btn = document.getElementById('submit-btn')
    btn.disabled = true
    btn.textContent = 'Sending...'

    try {
      const response = await fetch('https://formsubmit.co/ajax/' + MY_EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _subject: '[Portfolio] ' + values.subject.trim(),
          purpose: values.subject.trim(),
          message: values.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await response.json().catch(function () {
        return {}
      })
      if (!response.ok) throw new Error(data.message || 'Unable to send message right now.')

      document.getElementById('form-panel').innerHTML =
        '<div class="glass rounded-xl p-6 sm:p-8">' +
        '<h2 class="heading-md text-xl sm:text-2xl">Message sent</h2>' +
        '<p class="mt-3 text-[var(--color-ink-soft)]">Thanks for reaching out. I&rsquo;ll get back to you as soon as I can.</p>' +
        '<div class="mt-6 flex flex-wrap gap-3">' +
        '<button type="button" class="btn-primary" onclick="location.reload()">Send another message</button>' +
        '<a href="index.html" class="btn-ghost">Back to home</a>' +
        '</div></div>'
    } catch (err) {
      if (formError) {
        formError.textContent = err.message || 'Something went wrong. Please try again.'
        formError.classList.remove('hidden')
      }
      btn.disabled = false
      btn.innerHTML = 'Send to Gmail <span aria-hidden>&rarr;</span>'
    }
  })
}
