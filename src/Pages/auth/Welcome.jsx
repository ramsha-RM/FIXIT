import { useEffect, useRef, useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import SocialIcon from '../../Components/auth/SocialIcon.jsx'
import { promoContent } from '../../constants/authContent'
import { accountRoles } from '../../constants/roles'
import calendarIllustration from '../../assets/Auth-imgs/A whole year-pana.png'

function Welcome({ role, activeSlide, onSlideChange, onContinue, onBack }) {
  const schedulingSlide = activeSlide === 1
  const [socialStatus, setSocialStatus] = useState('')
  const [loadingProvider, setLoadingProvider] = useState('')
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function continueWith(provider) {
    setLoadingProvider(provider)
    setSocialStatus(`Connecting to ${provider}...`)
    timerRef.current = window.setTimeout(() => {
      setLoadingProvider('')
      setSocialStatus(`${provider} sign-in is unavailable because no authentication provider is configured.`)
    }, 700)
  }

  return (
    <AuthLayout
      illustration={schedulingSlide ? calendarIllustration : promoContent.illustration}
      title={schedulingSlide ? <>Seamless Scheduling<br />&amp; Support</> : <>Book Trusted Experts<br />with Ease</>}
      description={schedulingSlide
        ? "Choose your service, schedule a time, and enjoy hassle-free support, all within the Fixit app. We're here to make home maintenance simple!"
        : promoContent.description}
      activeSlide={activeSlide}
      onSlideChange={onSlideChange}
      onBack={onBack}
    >
      <section className="started-content">
        <h1>{role === accountRoles.contractor ? 'New clients are waiting...' : 'Find trusted experts with ease'}</h1>
        <button className="signup-submit" type="button" onClick={onContinue}>Sign Up</button>
        <div className="social-divider"><span>or continue with</span></div>
        <div className="social-options">
          {['apple', 'google', 'facebook'].map((provider) => (
            <button key={provider} type="button" className="social-option" aria-label={`Continue with ${provider}`} disabled={Boolean(loadingProvider)} onClick={() => continueWith(provider)}>
              <SocialIcon type={provider} />
            </button>
          ))}
        </div>
        <p className="social-status" role="status" aria-live="polite">{socialStatus}</p>
        <p className="login-prompt">Already have an account? <button type="button" onClick={() => setSocialStatus('Account login is unavailable because no authentication provider is configured.')}>Log In</button></p>
      </section>
    </AuthLayout>
  )
}

export default Welcome
