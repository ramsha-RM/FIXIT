import { useEffect, useRef, useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'

function CreatePassword({ onContinue, onBack }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function handleSubmit(event) {
    event.preventDefault()
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setError('')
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
      showHelp
      onBack={onBack}
    >
      <form className="password-form" onSubmit={handleSubmit} noValidate>
        <h1>Create Your Password</h1>
        <p>Help us personalize your experience and keep you updated with important information.</p>
        <label className="password-field">
          <span>Create password</span>
          <input type={showPassword ? 'text' : 'password'} name="new-password" autoComplete="new-password" value={password} placeholder="••••••••" aria-invalid={Boolean(error)} onChange={(event) => { setPassword(event.target.value); setError('') }} />
        </label>
        <label className="password-field">
          <span>Confirm password</span>
          <input type={showPassword ? 'text' : 'password'} name="confirm-password" autoComplete="new-password" value={confirmPassword} placeholder="••••••••" aria-invalid={Boolean(error)} aria-describedby={error ? 'password-error' : undefined} onChange={(event) => { setConfirmPassword(event.target.value); setError('') }} />
        </label>
        <button className="password-visibility" type="button" aria-pressed={showPassword} onClick={() => setShowPassword((current) => !current)}>
          {showPassword ? 'Hide password' : 'Show password'}
        </button>
        {error && <p className="field-error" id="password-error" role="alert">{error}</p>}
        <button className="signup-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating account...' : 'Continue'}</button>
      </form>
    </AuthLayout>
  )
}

export default CreatePassword
