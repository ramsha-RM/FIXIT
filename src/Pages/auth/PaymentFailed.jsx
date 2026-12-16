import AuthLayout from "../../Components/AuthLayout.jsx";
import { promoContent } from "../../constants/authContent";
import paymentFailedIcon from "../../assets/Auth-imgs/payment-failed.png";
function PaymentFailed({ onBack, onRetry }) {
  return (
    <AuthLayout
      illustration={promoContent.illustration}
      title={
        <>
          Book Trusted Experts
          <br />
          with Ease
        </>
      }
      description={promoContent.description}
      onBack={onBack}
    >
      <section
        className="checkout-content checkout-result"
        aria-labelledby="payment-failed-title"
      >
        <div className="payment-failed-icon" aria-hidden="true">
          <img src={paymentFailedIcon} alt="Payment Failed" />
        </div>
        <h1 id="payment-failed-title">Payment Failed</h1>
        <p className="screen-description">
          This is a simulated failure state. No payment was attempted.
        </p>
        <button className="signup-submit" type="button" onClick={onRetry}>
          Explore Payment Options
        </button>
      </section>
    </AuthLayout>
  );
}

export default PaymentFailed;
