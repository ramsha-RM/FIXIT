import { useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import { useAppState } from '../../app/useAppState.js'

function WhyHireYou({ onBack, onNext }) {
  const { profile, updateState } = useAppState()
  const description = profile.description
  const setDescription = (value) => updateState((current) => ({ ...current, profile: { ...current.profile, description: value } }))
  const [error, setError] = useState('')

  function handleNext() {
    if (description.trim().length < 20) {
      setError('Write at least 20 characters about your business.')
      return
    }
    setError('')
    onNext()
  }

  return (
    <DashboardShell step={6} onBack={onBack} onNext={handleNext}>
      <div className="dashboard-heading">
        <h1>Why should clients hire you?</h1>
        <p>Explain what makes your business stand out.</p>
      </div>
      <textarea
        className="description-input"
        placeholder="Type your response here..."
        aria-label="Business description"
        maxLength={500}
        value={description}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          setDescription(event.target.value)
          setError('')
        }}
      />
      <span className="character-count">{description.length}/500</span>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
      <div className="description-example">
        <span>Example</span>
        <h2>An example for writing a <em>Business Description</em>.</h2>
        <p>
          At [Business Name], we're dedicated to delivering top-quality craftsmanship and exceptional
          services on every project. With over [X] years of experience in [Specific trade], we pride
          ourselves on attention to detail, timely completion, and transparent communication.
        </p>
      </div>
    </DashboardShell>
  )
}

export default WhyHireYou
