import { useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import { useAppState } from '../../app/useAppState.js'

function BusinessProfileForm({ onBack, onNext }) {
  const { profile: saved, updateState } = useAppState()
  const [profile, setProfile] = useState({
    firstName: saved.firstName,
    lastName: saved.lastName,
    expertise: '',
    zip: saved.businessZip.length >= 5 ? saved.businessZip : '',
  })
  const [tags, setTags] = useState(saved.expertiseTags)
  const [error, setError] = useState('')

  function updateField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }))
    setError('')
  }

  function addExpertise() {
    const expertise = profile.expertise.trim()
    if (!expertise || tags.includes(expertise)) return
    setTags((current) => [...current, expertise])
    setProfile((current) => ({ ...current, expertise: '' }))
  }

  function handleNext() {
    if (!profile.firstName.trim() || !profile.lastName.trim()) {
      setError('Enter the owner first and last name.')
      return
    }
    if (!tags.length) {
      setError('Add at least one area of expertise.')
      return
    }
    if (!/^\d{5}(?:-\d{4})?$/.test(profile.zip.trim())) {
      setError('Enter a valid 5-digit ZIP code.')
      return
    }
    updateState((current) => ({ ...current, profile: { ...current.profile, firstName: profile.firstName.trim(), lastName: profile.lastName.trim(), businessZip: profile.zip.trim(), expertiseTags: tags, expertise: tags.join(', ') } }))
    onNext()
  }

  return (
    <DashboardShell step={1} onBack={onBack} onNext={handleNext}>
      <div className="dashboard-heading">
        <h1>Business Profile</h1>
        <p>Let us know about your business.</p>
      </div>
      <div className="business-form">
        <div className="business-name-row">
          <label className="dashboard-field">
            <span>Owner First Name</span>
            <input value={profile.firstName} autoComplete="given-name" onChange={(event) => updateField('firstName', event.target.value)} />
          </label>
          <label className="dashboard-field">
            <span>Owner Last Name</span>
            <input value={profile.lastName} autoComplete="family-name" onChange={(event) => updateField('lastName', event.target.value)} />
          </label>
        </div>
        <div className="expertise-block">
          <label>Expertise</label>
          <div className="expertise-search">
            <input
              value={profile.expertise}
              aria-label="Expertise"
              placeholder="Add an expertise"
              onChange={(event) => updateField('expertise', event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  addExpertise()
                }
              }}
            />
            <button type="button" aria-label="Add expertise" onClick={addExpertise}>+</button>
          </div>
          <div className="expertise-tags">
            {tags.map((tag) => (
              <button type="button" key={tag} onClick={() => setTags((current) => current.filter((item) => item !== tag))}>
                {tag} <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
        </div>
        <label className="dashboard-field dashboard-field--wide">
          <span>Enter business Zip</span>
          <input
            inputMode="numeric"
            autoComplete="postal-code"
            value={profile.zip}
            placeholder="e.g. 53441"
            aria-invalid={Boolean(error)}
            onChange={(event) => updateField('zip', event.target.value)}
          />
        </label>
      </div>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
    </DashboardShell>
  )
}

export default BusinessProfileForm
