import { useEffect, useRef, useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import PaymentMethodAccordion from '../../Components/PaymentMethodAccordion.jsx'
import PromoCodeField from '../../Components/PromoCodeField.jsx'
import { promoContent } from '../../constants/authContent'
import { subscriptionPlans } from '../../constants/subscriptionPlans'

function PaymentDetails({
  selectedPlan,
  selectedMethod,
  onMethodChange,
  onContinue,
  onFailure,
  onBack,
}) {
  const [expandedMethod, setExpandedMethod] = useState(selectedMethod)
  const [cardholder, setCardholder] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [securityCode, setSecurityCode] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const timerRef = useRef(null)
  const plan = subscriptionPlans[selectedPlan]

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function chooseMethod(methodId) {
    onMethodChange(methodId)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (selectedMethod !== 'card') {
      setError('This payment method is not connected in the prototype. Choose a card to continue.')
      return
    }

    if (selectedMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '')
      if (!cardholder.trim()) {
        setError('Enter the name on the card.')
        return
      }
      if (digits.length < 12 || digits.length > 19) {
        setError('Enter a valid card number.')
        return
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        setError('Enter the expiry date as MM/YY.')
        return
      }
      const [month, year] = expiry.split('/').map(Number)
      if (new Date(2000 + year, month, 1) <= new Date()) {
        setError('This card has expired.')
        return
      }
      if (!/^\d{3,4}$/.test(securityCode)) {
        setError('Enter a valid security code.')
        return
      }
    }

    setError('')
    setIsSubmitting(true)
    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false)
      onContinue?.()
    }, 400)
  }

  function formatCardNumber(value) {
    const digits = value.replace(/\D/g, '').slice(0, 19)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  function formatExpiry(value) {
    const digits = value.replace(/\D/g, '').slice(0, 4)
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  }

  function renderMethodDetails(methodId) {
    if (methodId !== 'card') {
      return (
        <p className="payment-method-note">
          This payment method is shown for preview only and is not connected.
        </p>
      )
    }

    return (
      <>
        <p className="accepted-cards-label">Accepted cards:</p>
        <div className="accepted-cards" aria-label="Accepted cards">
          <span>VISA</span>
          <span className="accepted-cards__mastercard" aria-label="Mastercard">
            <i />
            <i />
          </span>
          <span>DISCOVER</span>
          <span>AMEX</span>
        </div>
        <div className="payment-card-fields">
          <label className="checkout-field checkout-field--wide">
            <span>Name on Card</span>
            <input
              autoComplete="cc-name"
              value={cardholder}
              placeholder="John Doe"
              aria-invalid={Boolean(error)}
              onChange={(event) => { setCardholder(event.target.value); setError('') }}
            />
          </label>
          <label className="checkout-field checkout-field--wide">
            <span>Card Number</span>
            <input
              inputMode="numeric"
              autoComplete="cc-number"
              value={cardNumber}
              placeholder="XXXX - XXXX - XXXX - XXXX"
              aria-invalid={Boolean(error)}
              onChange={(event) => { setCardNumber(formatCardNumber(event.target.value)); setError('') }}
            />
          </label>
          <div className="checkout-field-row">
            <label className="checkout-field">
              <span>Expiration Date</span>
              <input
                inputMode="numeric"
                autoComplete="cc-exp"
                value={expiry}
                placeholder="MM / YY"
                aria-invalid={Boolean(error)}
                onChange={(event) => { setExpiry(formatExpiry(event.target.value)); setError('') }}
              />
            </label>
            <label className="checkout-field">
              <span>Security Code</span>
              <input
                inputMode="numeric"
                autoComplete="cc-csc"
                value={securityCode}
                placeholder="CVV"
                maxLength={4}
                aria-invalid={Boolean(error)}
                onChange={(event) => { setSecurityCode(event.target.value.replace(/\D/g, '').slice(0, 4)); setError('') }}
              />
            </label>
          </div>
        </div>
      </>
    )
  }

  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <form className="checkout-content payment-details" onSubmit={handleSubmit} noValidate>
        <h1>Payment Details</h1>
        <PromoCodeField />
        <PaymentMethodAccordion
          selectedMethod={selectedMethod}
          expandedMethod={expandedMethod}
          onMethodSelect={chooseMethod}
          onExpandedMethodChange={setExpandedMethod}
          renderDetails={renderMethodDetails}
        />
        <p className="prototype-notice">Payment processing is not connected. No payment will be processed.</p>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button className="signup-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Processing...' : `Pay ${plan.price}`}
        </button>
        {import.meta.env.DEV && (
          <button className="demo-failure-action" type="button" onClick={onFailure}>
            Simulate payment failure
          </button>
        )}
      </form>
    </AuthLayout>
  )
}

export default PaymentDetails
