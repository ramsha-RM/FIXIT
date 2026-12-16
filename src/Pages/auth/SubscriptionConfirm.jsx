import { useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'
import { subscriptionPlans } from '../../constants/subscriptionPlans'

function SubscriptionConfirm({ selectedPlan, onBack, onContinue }) {
  const plan = subscriptionPlans[selectedPlan]
  const [receiptMessage, setReceiptMessage] = useState('')

  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <section className="checkout-content checkout-result" aria-labelledby="subscription-confirm-title">
        <SubscriptionSuccessMark />
        <h1 id="subscription-confirm-title">Subscription Preview</h1>
        <p className="screen-description">
          Your selected {plan.name} plan has not been activated. Payment and plan activation require backend integration.
        </p>
        <div className="confirmation-actions">
          <button className="signup-submit" type="button" onClick={onContinue}>
            Explore the App
          </button>
          <button
            className="receipt-button"
            type="button"
            onClick={() => setReceiptMessage('A receipt is not available in this prototype.')}
          >
            View Receipt
          </button>
        </div>
        {receiptMessage && <p className="receipt-message" role="status">{receiptMessage}</p>}
      </section>
    </AuthLayout>
  )
}

function SubscriptionSuccessMark() {
  return (
    <svg
      className="checkout-result__icon"
      viewBox="0 0 160 160"
      role="img"
      aria-label="Subscription preview"
    >
      <circle cx="80" cy="80" r="52" fill="#FFF2E9" />
      <path d="m57 81 16 16 31-34" fill="none" stroke="#F56B2F" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37 39v9m-4-4h8m84 63v9m-4-4h8M49 117v7m-3-3h7m66-81v7m-3-3h7" stroke="#FFC15C" strokeWidth="4" strokeLinecap="round" />
      <circle cx="112" cy="51" r="4" fill="#F56B2F" />
      <circle cx="44" cy="91" r="3" fill="#FFC15C" />
      <path d="m34 66 5 5m-5 0 5-5m81 62 5 5m-5 0 5-5" stroke="#F56B2F" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export default SubscriptionConfirm
