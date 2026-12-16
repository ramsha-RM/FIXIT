import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'

function OtpPlaceholder({ account, onContinue, onBack }) {
  const destination = account.method === 'phone' ? account.phone : account.email
  const destinationLabel = account.method === 'phone' ? 'phone number' : 'email address'

  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <section className="otp-content" aria-labelledby="otp-sent-title">
        <div className="otp-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect x="5" y="10" width="38" height="28" rx="5" stroke="currentColor" strokeWidth="2" />
            <path d="m8 14 16 12 16-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="screen-eyebrow">VERIFY YOUR ACCOUNT</p>
        <h1 id="otp-sent-title">Check your {account.method === 'phone' ? 'phone' : 'email'}</h1>
        <p className="screen-description">
          A verification code would be sent to your {destinationLabel}
          {destination && <strong> {destination}</strong>}.
        </p>
        <p className="prototype-notice">Code delivery is not connected in this prototype.</p>
        <button className="signup-submit" type="button" onClick={onContinue}>
          Enter verification code
        </button>
        <button className="text-action" type="button" onClick={onBack}>
          Change {account.method === 'phone' ? 'phone number' : 'email address'}
        </button>
      </section>
    </AuthLayout>
  )
}

export default OtpPlaceholder
