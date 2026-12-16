import AvailabilitySchedule from './AvailabilitySchedule.jsx'

function MondayAvailabilityModal({ onBack, onNext }) {
  return <AvailabilitySchedule onBack={onBack} onNext={onNext} modalDay="Monday" />
}

export default MondayAvailabilityModal
