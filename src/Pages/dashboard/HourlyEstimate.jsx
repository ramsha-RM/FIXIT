import { useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import { useAppState } from '../../app/useAppState.js'

function HourlyEstimate({ onBack, onNext }) {
  const { profile, updateState } = useAppState()
  const hourlyRate = profile.hourlyRate.replace('$', '')
  const setHourlyRate = (value) => updateState((current) => ({ ...current, profile: { ...current.profile, hourlyRate: value && `$${value}` } }))
  const [error, setError] = useState('')

  function handleNext() {
    const amount = Number(hourlyRate)
    if (hourlyRate && (!Number.isFinite(amount) || amount <= 0)) {
      setError('Enter a valid hourly rate greater than zero.')
      return
    }
    setError('')
    onNext()
  }

  return (
    <DashboardShell step={3} onBack={onBack} onNext={handleNext}>
      <div className="dashboard-heading">
        <h1>Hourly Estimate <em>(Optional)</em></h1>
        <p>Please add your hourly estimate below.</p>
      </div>
      <label className="hourly-field">
        <span>Starting hourly rate :</span>
        <span className="hourly-field__prefix" aria-hidden="true">$</span>
        <input
          inputMode="decimal"
          value={hourlyRate}
          aria-label="Starting hourly rate"
          aria-invalid={Boolean(error)}
          onChange={(event) => {
            setHourlyRate(event.target.value.replace(/[^0-9.]/g, ''))
            setError('')
          }}
        />
      </label>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
    </DashboardShell>
  )
}

export default HourlyEstimate
