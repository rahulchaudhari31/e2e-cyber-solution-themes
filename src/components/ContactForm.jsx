import { useMemo, useState } from 'react'
import { services } from '../data/services'
import { contactPage } from '../data/pages'

const initial = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  message: '',
  website: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  else if (values.name.trim().length < 2) errors.name = 'Name is a bit too short.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (values.phone && !/^[+\d\s().-]{6,30}$/.test(values.phone.trim())) errors.phone = 'Please enter a valid phone number.'
  if (!values.service) errors.service = 'Please select a service.'
  if (!values.message.trim()) errors.message = 'Please tell us a little about your project.'
  else if (values.message.trim().length < 10) errors.message = 'Please add a bit more detail (10+ characters).'
  return errors
}

function ParticleBurst() {
  const dots = Array.from({ length: 12 })
  return (
    <span className="success-burst" aria-hidden="true">
      {dots.map((_, i) => (
        <span key={i} className="success-burst__dot" style={{ '--i': i }} />
      ))}
    </span>
  )
}

export default function ContactForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [statusMessage, setStatusMessage] = useState('')

  const serviceOptions = useMemo(() => services.map((s) => ({ value: s.title, label: s.title })), [])

  function setField(name, value) {
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) {
      const nextErrors = validate(next)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validate(values)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, phone: true, service: true, budget: true, message: true, company: true })
    if (Object.keys(nextErrors).length > 0) return

    setStatus('loading')
    setStatusMessage('')
    try {
      const apiBase = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '')
      const res = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) {
        const fieldErrors = data?.error?.fields || {}
        if (Object.keys(fieldErrors).length) setErrors((prev) => ({ ...prev, ...fieldErrors }))
        throw new Error(data?.error?.message || 'Something went wrong. Please try again.')
      }
      setStatus('success')
      setStatusMessage(data.message || 'Thank you — your message has been sent.')
      setValues(initial)
      setTouched({})
      setErrors({})
    } catch (err) {
      setStatus('error')
      setStatusMessage(err.message || 'We could not send your message right now.')
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <div className="form-success__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" className="form-success__ring" />
            <path d="m8 12 3 3 5-6" className="form-success__check" />
          </svg>
          <ParticleBurst />
        </div>
        <h3>Message received.</h3>
        <p>{statusMessage}</p>
        <button type="button" className="form-reset-link" onClick={() => { setStatus('idle'); setStatusMessage('') }}>
          Send another message
        </button>
      </div>
    )
  }

  const field = (name, label, type = 'text', props = {}) => {
    const error = errors[name]
    const filled = String(values[name] ?? '').length > 0
    return (
      <label className={`float-field${error ? ' is-error' : ''}${filled ? ' is-filled' : ''}`}>
        <input
          className="float-field__input"
          type={type}
          name={name}
          value={values[name]}
          onChange={(e) => setField(name, e.target.value)}
          onBlur={handleBlur}
          placeholder=" "
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          {...props}
        />
        <span className="float-field__label">{label}</span>
        <span className="float-field__line" aria-hidden="true" />
        {error ? <span className="field-error" id={`${name}-error`} role="alert">{error}</span> : null}
      </label>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__grid">
        {field('name', 'Your name *', 'text', { autoComplete: 'name', required: true })}
        {field('email', 'Email address *', 'email', { autoComplete: 'email', required: true, inputMode: 'email' })}
        {field('phone', 'Phone number', 'tel', { autoComplete: 'tel', inputMode: 'tel' })}
        {field('company', 'Company', 'text', { autoComplete: 'organization' })}

        <label className={`float-field float-field--select${errors.service ? ' is-error' : ''}${values.service ? ' is-filled' : ''}`}>
          <select
            className="float-field__input"
            name="service"
            value={values.service}
            onChange={(e) => setField('service', e.target.value)}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'service-error' : undefined}
            required
          >
            <option value="" disabled hidden></option>
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <span className="float-field__label">Service interested in *</span>
          <span className="float-field__caret" aria-hidden="true">▾</span>
          <span className="float-field__line" aria-hidden="true" />
          {errors.service ? <span className="field-error" id="service-error" role="alert">{errors.service}</span> : null}
        </label>

        <label className={`float-field float-field--select${errors.budget ? ' is-error' : ''}${values.budget ? ' is-filled' : ''}`}>
          <select
            className="float-field__input"
            name="budget"
            value={values.budget}
            onChange={(e) => setField('budget', e.target.value)}
            onBlur={handleBlur}
          >
            <option value=""></option>
            {contactPage.budgetRanges.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <span className="float-field__label">Budget range</span>
          <span className="float-field__caret" aria-hidden="true">▾</span>
          <span className="float-field__line" aria-hidden="true" />
        </label>
      </div>

      <label className={`float-field float-field--textarea${errors.message ? ' is-error' : ''}${values.message ? ' is-filled' : ''}`}>
        <textarea
          className="float-field__input float-field__input--textarea"
          name="message"
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          onBlur={handleBlur}
          placeholder=" "
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          required
        />
        <span className="float-field__label">Tell us about your project *</span>
        <span className="float-field__line" aria-hidden="true" />
        {errors.message ? <span className="field-error" id="message-error" role="alert">{errors.message}</span> : null}
      </label>

      {/* Honeypot - hidden from humans */}
      <label className="hp-field" aria-hidden="true" tabIndex={-1}>
        Website
        <input
          type="text"
          name="website"
          value={values.website}
          onChange={(e) => setField('website', e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>

      {status === 'error' ? (
        <div className="form-status form-status--error" role="alert">
          <span className="form-status__dot" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      ) : null}

      <div className="contact-form__actions">
        <button type="submit" className={`submit-button${status === 'loading' ? ' is-loading' : ''}`} disabled={status === 'loading'}>
          <span className="submit-button__label">{status === 'loading' ? 'Sending...' : 'Send message'}</span>
          <span className="submit-button__arrow" aria-hidden="true">
            {status === 'loading' ? <span className="submit-spinner" /> : '→'}
          </span>
        </button>
        <p className="contact-form__note">By sending, you agree we can reply to your enquiry. No spam, ever.</p>
      </div>
    </form>
  )
}



