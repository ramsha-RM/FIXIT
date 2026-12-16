import AvailabilitySchedule from './AvailabilitySchedule.jsx'

function TuesdayAvailabilityModal({ onBack, onNext }) {
  return <AvailabilitySchedule onBack={onBack} onNext={onNext} modalDay="Tuesday" />
}

export default TuesdayAvailabilityModal
