import { useState } from 'react'
import { createPortal } from 'react-dom'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import { useAppState } from '../../app/useAppState.js'
import useDialogAccessibility from '../../hooks/useDialogAccessibility.js'
import { availabilityDays } from '../../data/availability'

function AvailabilitySchedule({ onBack, onNext, onAddTime, modalDay }) {
  const [activeModalDay, setActiveModalDay] = useState(modalDay || null)
  const { availability, updateState } = useAppState()
  const setAvailability = (update) => updateState((current) => ({ ...current, availability: update(current.availability) }))
  const [timeRange, setTimeRange] = useState({ from: '09:00', to: '18:00' })
  const [error, setError] = useState('')
  const modalRef = useDialogAccessibility(Boolean(activeModalDay), closeModal)

  function closeModal() {
    setActiveModalDay(null)
    onAddTime?.(null)
  }

  function openModal(day) {
    setActiveModalDay(day)
    setError('')
    onAddTime?.(day)
  }

  function saveAvailability() {
    if (!timeRange.from || !timeRange.to) {
      setError('Choose both a start and end time.')
      return
    }
    if (timeRange.from >= timeRange.to) {
      setError('End time must be later than start time.')
      return
    }
    setAvailability((current) => ({
      ...current,
      [activeModalDay]: `${formatTime(timeRange.from)} - ${formatTime(timeRange.to)}`,
    }))
    setError('')
    closeModal()
  }

  function formatTime(value) {
    const [hours, minutes] = value.split(':').map(Number)
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHours = hours % 12 || 12
    return `${String(displayHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`
  }

  function confirmAvailability() {
    if (!Object.values(availability).some((value) => value && value !== 'Not Available')) {
      setError('Set availability for at least one day.')
      return
    }
    setError('')
    onNext()
  }

  return (
    <DashboardShell
      step={8}
      className={activeModalDay ? 'dashboard-modal-open' : ''}
      onBack={onBack}
    >
      <div className="availability-heading">
        <h1>Add your Availability</h1>
      </div>
      <div className="availability-grid">
        {availabilityDays.map((day) => (
          <div className="availability-row" key={day}>
            <strong>{day}</strong>
            {!availability[day] ? (
              <button type="button" onClick={() => openModal(day)}>Add Time</button>
            ) : (
              <button
                type="button"
                className={availability[day] === 'Not Available' ? 'is-unavailable' : ''}
                onClick={() => openModal(day)}
              >
                {availability[day]}
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="availability-actions">
        <button className="calendar-button" type="button" aria-label="Open calendar">▣</button>
        <button className="dashboard-next" type="button" onClick={confirmAvailability}>Confirm</button>
      </div>
      {error && !activeModalDay && <p className="dashboard-error" role="alert">{error}</p>}
      {activeModalDay && createPortal(
        <div className="availability-modal-backdrop" role="presentation">
          <div ref={modalRef} className="availability-modal" role="dialog" aria-modal="true" aria-labelledby="availability-modal-title">
            <button className="modal-close" type="button" aria-label="Close availability dialog" onClick={closeModal}>×</button>
            <p id="availability-modal-title">Add your availability for <strong>"{activeModalDay}"</strong></p>
            <div className="time-fields">
              <label>
                From
                <input
                  type="time"
                  value={timeRange.from}
                  onChange={(event) => setTimeRange((current) => ({ ...current, from: event.target.value }))}
                />
              </label>
              <label>
                To
                <input
                  type="time"
                  value={timeRange.to}
                  onChange={(event) => setTimeRange((current) => ({ ...current, to: event.target.value }))}
                />
              </label>
            </div>
            {error && <p className="dashboard-error" role="alert">{error}</p>}
            <button className="dashboard-next" type="button" onClick={saveAvailability}>Set</button>
          </div>
        </div>,
        document.body,
      )}
    </DashboardShell>
  )
}

export default AvailabilitySchedule
