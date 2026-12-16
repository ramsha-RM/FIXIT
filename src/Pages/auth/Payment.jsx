import { useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import PaymentMethodAccordion from '../../Components/PaymentMethodAccordion.jsx'
import PromoCodeField from '../../Components/PromoCodeField.jsx'
import { promoContent } from '../../constants/authContent'
import { subscriptionPlans } from '../../constants/subscriptionPlans'

function Payment({
  selectedPlan,
  selectedMethod,
  onMethodChange,
  onContinue,
  onBack,
}) {
  const [expandedMethod, setExpandedMethod] = useState(null)
  const plan = subscriptionPlans[selectedPlan]

  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <section className="checkout-content payment-screen" aria-labelledby="payment-title">
        <h1 id="payment-title">Payment Method</h1>
        <PromoCodeField />
        <PaymentMethodAccordion
          selectedMethod={selectedMethod}
          expandedMethod={expandedMethod}
          onMethodSelect={onMethodChange}
          onExpandedMethodChange={setExpandedMethod}
          renderDetails={(methodId) => (
            <p className="payment-method-note">
              {methodId === 'card'
                ? 'Credit and debit cards are accepted.'
                : `${methodLabel(methodId)} checkout is not connected in this prototype.`}
            </p>
          )}
        />
        <p className="prototype-notice">Payment methods are for preview only. No payment will be processed.</p>
        <button className="signup-submit" type="button" onClick={onContinue}>
          Pay {plan.price}
        </button>
      </section>
    </AuthLayout>
  )
}

function methodLabel(methodId) {
  return {
    paypal: 'PayPal',
    'google-pay': 'Google Pay',
    'apple-pay': 'Apple Pay',
  }[methodId]
}

export default Payment
