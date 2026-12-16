import AuthLayout from '../../Components/AuthLayout.jsx'
import { promoContent } from '../../constants/authContent'
import successMark from '../../assets/Auth-imgs/Winning.png'

function AccountCreated({ onContinue }) {
  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={<>Book Trusted Experts<br />with Ease</>}
      description={promoContent.description}
    >
      <section className="created-content">
        <img className="created-mark" src={successMark} alt="" />
        <h1>Account Setup Preview</h1>
        <p className="prototype-notice">No account has been created on a server. Continue to preview the remaining setup screens.</p>
        <button className="signup-submit" type="button" onClick={onContinue}>Continue</button>
      </section>
    </AuthLayout>
  )
}

export default AccountCreated
