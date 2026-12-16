import { useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      setMessage('Please enter a valid email.')
      return
    }
    setStatus('loading')
    setMessage('')
    try {
      const apiBase = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '')
      const res = await fetch(`${apiBase}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data?.error?.message || 'Could not subscribe right now.')
      setStatus('success')
      setMessage(data.message || 'Subscribed — check your inbox.')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setMessage(err.message || 'Could not subscribe right now.')
    }
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
      <label className="newsletter-form__label" htmlFor="footer-newsletter">Newsletter</label>
      <p className="newsletter-form__hint">Occasional notes on digital craft. No noise.</p>
      <div className="newsletter-form__row">
        <input
          id="footer-newsletter"
          className={`newsletter-form__input${status === 'error' ? ' is-error' : ''}`}
          type="email"
          name="email"
          placeholder="you@company.com"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status !== 'idle') { setStatus('idle'); setMessage('') } }}
          aria-label="Email address for newsletter"
          aria-describedby="newsletter-status"
        />
        <button type="submit" className="newsletter-form__btn" disabled={status === 'loading'}>
          {status === 'loading' ? '...' : 'Join'}
        </button>
      </div>
      <div id="newsletter-status" className={`newsletter-form__status newsletter-form__status--${status}`} aria-live="polite">
        {message}
      </div>
    </form>
  )
}

