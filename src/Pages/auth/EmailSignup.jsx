import { useEffect, useRef, useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'

function ChevronDown() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function EmailSignup({ account, onAccountChange, onContinue, onBack }) {
  const [emailFocused, setEmailFocused] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function updateAccount(field, value) {
    onAccountChange((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!account.name.trim()) nextErrors.name = 'Enter your full name.'
    if (account.method === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (account.method === 'phone' && account.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setIsSubmitting(true)
    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false)
      onContinue?.()
    }, 500)
  }

  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <h1>Sign Up</h1>
        <p className="signup-form__intro">Help us personalize your experience and keep you updated with important information.</p>
        <div className="signup-method" role="tablist" aria-label="Sign-up method">
          <button type="button" role="tab" aria-selected={account.method === 'email'} className={account.method === 'email' ? 'is-active' : ''} onClick={() => onAccountChange((current) => ({ ...current, method: 'email' }))}>Email</button>
          <button type="button" role="tab" aria-selected={account.method === 'phone'} className={account.method === 'phone' ? 'is-active' : ''} onClick={() => onAccountChange((current) => ({ ...current, method: 'phone' }))}>Phone Number</button>
        </div>
        <label className={`signup-field${errors.name ? ' has-error' : ''}`}>
          <span>Full Name</span>
          <input name="name" autoComplete="name" value={account.name} placeholder="John Doe" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} onChange={(event) => updateAccount('name', event.target.value)} />
        </label>
        {errors.name && <p className="field-error" id="name-error" role="alert">{errors.name}</p>}
        {account.method === 'email' ? (
          <label className={`signup-field${emailFocused ? ' is-focused' : ''}${errors.email ? ' has-error' : ''}`}>
            <span>Email Address</span>
            <input type="email" name="email" autoComplete="email" value={account.email} placeholder="johndoe@gmail.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} onFocus={() => setEmailFocused(true)} onBlur={() => setEmailFocused(false)} onChange={(event) => updateAccount('email', event.target.value)} />
          </label>
        ) : (
          <label className={`signup-field is-focused${errors.phone ? ' has-error' : ''}`}>
            <span>Phone Number</span>
            <div className="phone-input">
              <span className="country-code" aria-label="Country code United States, plus 1">+1 <ChevronDown /></span>
              <input type="tel" name="phone" autoComplete="tel" value={account.phone} placeholder="(555) 000-0000" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} onChange={(event) => updateAccount('phone', event.target.value)} />
            </div>
          </label>
        )}
        {account.method === 'email' && errors.email && <p className="field-error" id="email-error" role="alert">{errors.email}</p>}
        {account.method === 'phone' && errors.phone && <p className="field-error" id="phone-error" role="alert">{errors.phone}</p>}
        <button className="signup-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Continuing...' : 'Continue'}</button>
      </form>
    </AuthLayout>
  )
}

export default EmailSignup
