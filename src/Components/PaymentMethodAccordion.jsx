import { paymentMethods } from '../constants/paymentMethods'

function PaymentMethodAccordion({
  selectedMethod,
  expandedMethod,
  onMethodSelect,
  onExpandedMethodChange,
  renderDetails,
}) {
  function toggleMethod(methodId) {
    onMethodSelect(methodId)
    onExpandedMethodChange(expandedMethod === methodId ? null : methodId)
  }

  return (
    <div className="payment-method-list">
      {paymentMethods.map((method) => {
        const isExpanded = expandedMethod === method.id
        const isSelected = selectedMethod === method.id

        return (
          <section
            className={`payment-method-row${isExpanded ? ' is-expanded' : ''}`}
            key={method.id}
          >
            <button
              className="payment-method-trigger"
              type="button"
              aria-expanded={isExpanded}
              aria-pressed={isSelected}
              onClick={() => toggleMethod(method.id)}
            >
              <PaymentMethodIcon type={method.icon} />
              <span className="payment-method-trigger__label">{method.label}</span>
              <svg className="payment-method-chevron" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m4 6 4 4 4-4" />
              </svg>
              <span className="sr-only">{isSelected ? 'Selected' : 'Select'} payment method</span>
            </button>
            {isExpanded && (
              <div className="payment-method-details">
                {renderDetails(method.id)}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

function PaymentMethodIcon({ type }) {
  if (type === 'card') {
    return (
      <svg className="payment-method-icon payment-method-icon--card" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 9h18M7 15h4" />
      </svg>
    )
  }

  if (type === 'paypal') {
    return <span className="payment-method-icon payment-method-icon--paypal" aria-hidden="true">P</span>
  }

  if (type === 'google-pay') {
    return <span className="payment-method-icon payment-method-icon--google" aria-hidden="true">G<span>Pay</span></span>
  }

  return (
    <svg className="payment-method-icon payment-method-icon--apple" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16.4 12.8c0-2 1.6-3 1.7-3.1a4 4 0 0 0-3.2-1.7c-1.3-.1-2.5.8-3.2.8-.6 0-1.6-.8-2.7-.8a4.2 4.2 0 0 0-3.6 2.2c-1.5 2.6-.4 6.5 1 8.6.7 1 1.5 2 2.6 2 1 0 1.4-.7 2.7-.7s1.7.7 2.8.7 1.8-1 2.5-2a9 9 0 0 0 1.2-2.3 3.7 3.7 0 0 1-1.8-3.7ZM14.3 6.7a3.8 3.8 0 0 0 .9-2.8 4 4 0 0 0-2.6 1.3 3.6 3.6 0 0 0-.9 2.7 3.3 3.3 0 0 0 2.6-1.2Z" />
    </svg>
  )
}

export default PaymentMethodAccordion
