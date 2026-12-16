import { useEffect, useRef, useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'

function OtpVerification({ account, onContinue, onBack }) {
  const [code, setCode] = useState(Array(5).fill(''))
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [secondsRemaining, setSecondsRemaining] = useState(54)
  const inputRefs = useRef([])
  const submitTimerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(submitTimerRef.current), [])

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setSecondsRemaining((remaining) => Math.max(remaining - 1, 0))
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  const destination = account.method === 'phone'
    ? `••••••${account.phone.slice(-4)}`
    : maskEmail(account.email)

  function updateCode(index, value) {
    const digits = value.replace(/\D/g, '')
    const nextCode = [...code]

    if (digits.length > 1) {
      const pastedDigits = digits.slice(0, 5 - index)
      pastedDigits.split('').forEach((digit, offset) => {
        nextCode[index + offset] = digit
      })
      setCode(nextCode)
      setError('')
      inputRefs.current[Math.min(index + pastedDigits.length, 4)]?.focus()
      return
    }

    nextCode[index] = digits
    setCode(nextCode)
    setError('')
    if (digits && index < 4) inputRefs.current[index + 1]?.focus()
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!/^\d{5}$/.test(code.join(''))) {
      setError('Enter the 5-digit code to continue.')
      return
    }

    setError('')
    setIsSubmitting(true)
    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false)
      onContinue?.()
    }, 350)
  }

  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <form className="otp-content otp-verification" onSubmit={handleSubmit} noValidate>
        <h1>Verify Your OTP</h1>
        <p className="screen-description">
          Enter the 5-digit demo code for your {account.method === 'phone' ? 'phone' : 'email'}
          <br />
          address <strong>{destination}</strong>
        </p>
        <p className="prototype-notice">Code delivery and verification are not connected in this prototype.</p>
        <div className="otp-code-fields" role="group" aria-label="5-digit verification code">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(element) => { inputRefs.current[index] = element }}
              className={`otp-code-input${error ? ' has-error' : ''}`}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={index === 0 ? 5 : 1}
              aria-label={`Digit ${index + 1} of 5`}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'otp-error' : undefined}
              value={digit}
              onChange={(event) => updateCode(index, event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Backspace' && !code[index] && index > 0) {
                  inputRefs.current[index - 1]?.focus()
                }
                if (event.key === 'ArrowLeft' && index > 0) inputRefs.current[index - 1]?.focus()
                if (event.key === 'ArrowRight' && index < 4) inputRefs.current[index + 1]?.focus()
              }}
            />
          ))}
        </div>
        {error && <p className="field-error" id="otp-error" role="alert">{error}</p>}
        <div className="otp-resend">
          <span>Didn’t receive code?</span>
          {secondsRemaining > 0 ? (
            <span className="otp-countdown" aria-live="off">
              00:{String(secondsRemaining).padStart(2, '0')}
            </span>
          ) : (
            <button
              type="button"
              className="otp-resend__button"
              onClick={() => {
                setSecondsRemaining(54)
                setStatus('Code delivery is not connected in this prototype.')
              }}
            >
              Resend code
            </button>
          )}
        </div>
        <p className="otp-status" role="status" aria-live="polite">{status}</p>
        <button className="signup-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Verifying...' : 'Continue'}
        </button>
      </form>
    </AuthLayout>
  )
}

function maskEmail(email) {
  const [localPart = '', domain = ''] = email.split('@')
  if (!localPart || !domain) return 'your email'
  return `${localPart[0]}******@${domain}`
}

export default OtpVerification
