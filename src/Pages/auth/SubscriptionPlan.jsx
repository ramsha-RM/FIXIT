import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'
import { subscriptionPlans } from '../../constants/subscriptionPlans'

function SubscriptionPlan({ selectedPlan, onPlanChange, onContinue, onBack }) {
  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
      onBack={onBack}
    >
      <section className="checkout-content" aria-labelledby="plan-title">
        <h1 id="plan-title">Subscription Plans</h1>
        <div className="plan-options" role="radiogroup" aria-label="Subscription plan">
          {Object.values(subscriptionPlans).map((plan) => (
            <label
              key={plan.id}
              className={`plan-option${selectedPlan === plan.id ? ' is-selected' : ''}`}
            >
              <input
                type="radio"
                name="subscription-plan"
                value={plan.id}
                checked={selectedPlan === plan.id}
                onChange={() => onPlanChange(plan.id)}
              />
              <span className="plan-option__line">
                <strong>{plan.price} {plan.id === 'annual' ? 'Annually' : 'Monthly'}</strong>
                {plan.id === 'annual' && <strong className="plan-savings">Save 15%</strong>}
              </span>
              <span className="plan-option__line plan-option__line--secondary">
                <small>{plan.id === 'monthly' ? '$479.88/year • Billed monthly' : 'Billed annually'}</small>
                {plan.id === 'annual' && <small>7 days free trial</small>}
              </span>
            </label>
          ))}
        </div>
        <button className="signup-submit" type="button" onClick={onContinue}>
          Subscribe
        </button>
      </section>
    </AuthLayout>
  )
}

export default SubscriptionPlan
