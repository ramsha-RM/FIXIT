import { useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import calendarIllustration from '../../assets/Auth-imgs/A whole year-pana.png'
import locationIllustration from '../../assets/Auth-imgs/Artboard.png'

function LocationPermission({ onContinue, onBack }) {
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function requestLocation() {
    if (!navigator.geolocation) {
      setStatus('Location access is not available in this browser.')
      return
    }
    setIsLoading(true)
    setStatus('')
    navigator.geolocation.getCurrentPosition(
      () => {
        setIsLoading(false)
        setStatus('Location access enabled.')
      },
      (error) => {
        setIsLoading(false)
        setStatus(error.code === 1
          ? 'Permission denied. You can allow location access in browser settings.'
          : 'We could not access your location. Please try again.')
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    )
  }

  return (
    <AuthLayout
      illustration={calendarIllustration}
      title={<>Seamless Scheduling<br />&amp; Support</>}
      description="Choose your service, schedule a time, and enjoy hassle-free support, all within the Fixit app. We're here to make home maintenance simple!"
      activeSlide={1}
      showHelp={false}
      onBack={onBack}
    >
      <section className="permission-content">
        <img src={locationIllustration} alt="" />
        <h1>Enable Location Access</h1>
        <p>Allow location access to find nearby professionals and improve service recommendations.</p>
        <button className="signup-submit" type="button" onClick={requestLocation} disabled={isLoading}>{isLoading ? 'Requesting access...' : 'Enable Location'}</button>
        <button className="permission-skip" type="button" onClick={onContinue}>Continue without location</button>
        <p className="permission-status" role="status" aria-live="polite">{status}</p>
      </section>
    </AuthLayout>
  )
}

export default LocationPermission
