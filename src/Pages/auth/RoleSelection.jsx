import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'
import { accountRoles } from '../../constants/roles'
import contractorIllustration from '../../assets/Auth-imgs/Walkie talkie-pana.png'
import userIllustration from '../../assets/Auth-imgs/Completed steps-pana.png'

function RoleSelection({ selectedRole, onRoleChange, onContinue }) {
  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
    >
      <section className="role-selection" aria-labelledby="role-title">
        <h1 id="role-title">Choose Your Account Type</h1>
        <p>Select the option that best fits your needs to personalize your experience.</p>
        <div className="role-cards" role="radiogroup" aria-label="Account type">
          <label className={`role-card${selectedRole === accountRoles.contractor ? ' is-selected' : ''}`}>
            <input type="radio" name="role" value={accountRoles.contractor} checked={selectedRole === accountRoles.contractor} onChange={() => onRoleChange(accountRoles.contractor)} />
            <span><small>I'm a</small><strong>Contractor</strong></span>
            <img src={contractorIllustration} alt="" />
          </label>
          <label className={`role-card${selectedRole === accountRoles.user ? ' is-selected' : ''}`}>
            <input type="radio" name="role" value={accountRoles.user} checked={selectedRole === accountRoles.user} onChange={() => onRoleChange(accountRoles.user)} />
            <span><small>I'm a</small><strong>User</strong></span>
            <img src={userIllustration} alt="" />
          </label>
        </div>
        <button className="signup-submit role-submit" type="button" onClick={onContinue}>Continue</button>
      </section>
    </AuthLayout>
  )
}

export default RoleSelection
