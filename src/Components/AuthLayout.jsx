import BrandLogo from './auth/BrandLogo.jsx'
import { Link } from 'react-router-dom'

function AuthLayout({
  children,
  illustration,
  title,
  description,
  activeSlide = 0,
  onSlideChange,
  showHelp = true,
  hidePromo = false,
  onBack,
}) {
  return (
    <div className={`auth-page${hidePromo ? ' auth-page--no-promo' : ''}`}>
      {!hidePromo && (
        <aside className="auth-promo">
          <BrandLogo />
          <img className="promo-art" src={illustration} alt="" />
          <div className="promo-copy">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="promo-indicators" aria-label="Onboarding slides">
            {[0, 1].map((slide) => (
              <button
                key={slide}
                className={activeSlide === slide ? 'is-active' : ''}
                type="button"
                aria-label={`Show onboarding slide ${slide + 1}`}
                aria-current={activeSlide === slide ? 'step' : undefined}
                disabled={!onSlideChange}
                onClick={() => onSlideChange?.(slide)}
              />
            ))}
          </div>
        </aside>
      )}

      <main className="auth-main">
        {showHelp ? (
          <div className="auth-topbar">
            {onBack && (
              <button className="back-button" type="button" onClick={onBack} aria-label="Go back">
                <span aria-hidden="true">←</span>
                Back
              </button>
            )}
            <details className="help-menu">
              <summary>Help</summary>
              <div className="help-menu__content">
                Need a hand? <a href="mailto:support@fixit.com">Contact support</a>
              </div>
            </details>
          </div>
        ) : (
          <div className="auth-topbar" aria-hidden="true" />
        )}

        {children}

        <footer className="auth-footer">
          <span>© 2024 All Right Reserved</span>
          <nav className="auth-footer__links" aria-label="Legal">
            <Link to="/terms">User Agreements</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
        </footer>
      </main>
    </div>
  )
}

export default AuthLayout
