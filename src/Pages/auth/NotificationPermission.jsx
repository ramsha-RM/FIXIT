import { useState } from 'react'
import AuthLayout from '../../Components/AuthLayout.jsx'
import calendarIllustration from '../../assets/Auth-imgs/A whole year-pana.png'
import notificationIllustration from '../../assets/Auth-imgs/notification.png'

function NotificationPermission({ onContinue, onBack }) {
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function requestNotifications() {
    if (typeof Notification === 'undefined') {
      setStatus('Notifications are not available in this browser.')
      return
    }
    if (Notification.permission === 'denied') {
      setStatus('Notifications are blocked. Allow them in browser settings.')
      return
    }
    setIsLoading(true)
    try {
      const permission = await Notification.requestPermission()
      setStatus(permission === 'granted'
        ? 'Notifications enabled.'
        : 'Notification permission was not granted.')
    } catch {
      setStatus('Notifications could not be enabled. Please try again.')
    } finally {
      setIsLoading(false)
    }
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
      <section className="permission-content notification-content">
        <img src={notificationIllustration} alt="" />
        <h1>Enable Notifications</h1>
        <p>Enable notifications so you never miss booking updates, messages, or important account alerts.</p>
        <button className="signup-submit" type="button" onClick={requestNotifications} disabled={isLoading}>{isLoading ? 'Requesting access...' : 'Enable Notifications'}</button>
        <button className="permission-skip" type="button" onClick={onContinue}>Continue without notifications</button>
        <p className="permission-status" role="status" aria-live="polite">{status}</p>
      </section>
    </AuthLayout>
  )
}

export default NotificationPermission
