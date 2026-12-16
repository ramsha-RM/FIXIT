import BrandLogo from '../auth/BrandLogo.jsx'
import { Link } from 'react-router-dom'
import '../../styles/dashboard.css'

function DashboardProgress({ step = 1 }) {
  return (
    <div className="dashboard-progress" aria-label={`Onboarding step ${step} of 12`}>
      {Array.from({ length: 6 }, (_, index) => (
        <span key={index} className={index < step ? 'is-active' : ''} />
      ))}
    </div>
  )
}

function DashboardShell({
  children,
  step = 1,
  className = '',
  onBack,
  onNext,
  nextLabel = 'Next',
  nextDisabled = false,
}) {
  return (
    <div className={`dashboard-page ${className}`}>
      <header className="dashboard-header">
        <BrandLogo />
        <div className="dashboard-header__actions">
          {onBack && (
            <button className="dashboard-back" type="button" onClick={onBack}>
              <span aria-hidden="true">←</span> Back
            </button>
          )}
          <details className="help-menu dashboard-help">
            <summary>Help</summary>
            <div className="help-menu__content">
              Need a hand? <a href="mailto:support@fixit.com">Contact support</a>
            </div>
          </details>
        </div>
      </header>

      <main className="dashboard-main">
        <DashboardProgress step={step} />
        {children}
        {onNext && (
          <button
            className="dashboard-next"
            type="button"
            onClick={onNext}
            disabled={nextDisabled}
          >
            {nextLabel}
          </button>
        )}
      </main>

      <footer className="dashboard-footer">
        <span>© 2024 All Right Reserved</span>
        <nav aria-label="Legal">
          <Link to="/terms">User Agreements</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </nav>
      </footer>
    </div>
  )
}

export { DashboardProgress }
export default DashboardShell
