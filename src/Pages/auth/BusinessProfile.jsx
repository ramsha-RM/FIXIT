import logo from '../../assets/BusinessProfile/business-profile-logo.png'
import character from '../../assets/BusinessProfile/business-profile-character.svg'
import frame from '../../assets/BusinessProfile/business-profile-frame.svg'
import medal from '../../assets/BusinessProfile/business-profile-medal.svg'
import stars from '../../assets/BusinessProfile/business-profile-stars.svg'
import '../../styles/business-profile.css'

function BusinessProfile({ onBack, onContinue }) {
  return (
    <div className="business-profile-page">
      <header className="business-profile-header">
        {onBack && (
          <button className="business-profile-back" type="button" onClick={onBack}>
            <span aria-hidden="true">←</span> Back
          </button>
        )}
        <Link className="business-profile-logo" to="/" aria-label="Fixit home">
          <img src={logo} alt="Fixit" />
        </Link>
        <details className="help-menu business-profile-help">
          <summary>Help</summary>
          <div className="help-menu__content">
            Need a hand? <a href="mailto:support@fixit.com">Contact support</a>
          </div>
        </details>
      </header>

      <main className="business-profile-content">
        <div className="business-profile-art" aria-hidden="true">
          <img className="business-profile-art__frame" src={frame} alt="" />
          <img className="business-profile-art__stars" src={stars} alt="" />
          <img className="business-profile-art__medal" src={medal} alt="" />
          <img className="business-profile-art__character" src={character} alt="" />
        </div>
        <div className="business-profile-copy">
          <h1>Build a Winning Business Profile.</h1>
          <p>
            A professional profile helps you get noticed by local clients. Showcase your skills
            experience, and past projects to build trust and increase your chances of being hired.
            Take a few minutes to update your profile - It&apos;s the key to unloacking more
            opportunities.
          </p>
        </div>
        <button className="business-profile-next" type="button" onClick={onContinue}>Next</button>
      </main>

      <footer className="business-profile-footer">
        <span>© 2024 All Right Reserved</span>
        <nav aria-label="Legal">
          <Link to="/terms">User Agreements</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </nav>
      </footer>
    </div>
  )
}

export default BusinessProfile
import { Link } from 'react-router-dom'
