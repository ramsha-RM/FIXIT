// import { useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import { useAppState } from '../../app/useAppState.js'
import mapImage from '../../assets/Dashboard-imgs/Location.png'

function WorkRadius({ onBack, onNext }) {
  const { profile, updateState } = useAppState()
  const radius = parseInt(profile.workingRadius, 10) || 55
  const setRadius = (value) => updateState((current) => ({ ...current, profile: { ...current.profile, workingRadius: `${value} miles` } }))

  return (
    <DashboardShell step={2} onBack={onBack} onNext={onNext}>
      <div className="dashboard-heading">
        <h1>Choose a work radius.</h1>
        <p>Choose the maximum distance you're willing to travel for work.</p>
      </div>
      <div className="radius-card">
        <img src={mapImage} alt="Map around the business location" />
        <div className="radius-controls">
          <h2>Select by Distance</h2>
          <p>Choose the maximum distance you're willing to travel for work.</p>
          <label htmlFor="work-radius">Distance from Business Location</label>
          <input
            id="work-radius"
            className="radius-range"
            type="range"
            min="10"
            max="100"
            value={radius}
            aria-valuetext={`${radius} miles`}
            onChange={(event) => setRadius(Number(event.target.value))}
          />
          <output htmlFor="work-radius">{radius} miles</output>
        </div>
      </div>
    </DashboardShell>
  )
}

export default WorkRadius
