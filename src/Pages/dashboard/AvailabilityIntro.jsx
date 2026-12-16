
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx';
import calendarIcon from '../../assets/Auth-imgs/Calender.png';

function AvailabilityIntro({ onBack, onNext }) {
  return (
    <DashboardShell
      step={7}
      onBack={onBack}
      onNext={onNext}
      nextLabel="View Calendar"
    >
      <div className="availability-heading">
        <h1>Add your Availability</h1>

        <img src={calendarIcon} alt="Calendar Icon" />

        <h2>View Your Calendar</h2>
        <p>Please select dates from calendar and set your availability.</p>
      </div>
    </DashboardShell>
  );
}

export default AvailabilityIntro;