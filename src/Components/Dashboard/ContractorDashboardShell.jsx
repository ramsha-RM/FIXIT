import BrandLogo from '../auth/BrandLogo.jsx'
import DashboardIcon from './DashboardIcon.jsx'
import { useAppState } from '../../app/useAppState.js'
import '../../styles/dashboard-extras.css'

const navItems = [
  ['dashboard', 'Dashboard'],
  ['bell', 'Notifications'],
  ['chat', 'Chats'],
  ['briefcase', 'Jobs'],
  ['settings', 'Settings'],
]

const accountItems = [
  ['Business Settings', 'Business Settings'],
  ['Get Verified', 'Get Verified'],
  ['Subscriptions', 'Subscriptions'],
  ['Block List', 'Block List'],
  ['Change Language', 'Change Language'],
  ['Log Out', 'Log Out'],
]

function ContractorDashboardShell({ active, title, onNavigate, children, overlay = null }) {
  const { profile } = useAppState()
  const showAccountMenu = [
    'Settings',
    'Business Settings',
    'Get Verified',
    'Subscriptions',
    'Block List',
    'Change Language',
    'Edit Profile',
    'Log Out',
  ].includes(active)

  return (
    <div className="contractor-dashboard">
      <aside className="contractor-sidebar">
        <BrandLogo />
        <nav aria-label="Contractor dashboard">
          {navItems.map(([icon, label]) => (
            <button
              key={label}
              type="button"
              className={active === label ? 'is-active' : ''}
              onClick={() => onNavigate?.(label)}
            >
              <DashboardIcon name={icon} size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        {showAccountMenu && (
          <nav className="contractor-sidebar__account" aria-label="Account">
            {accountItems.map(([label, target]) => (
              <button
                key={label}
                type="button"
                className={active === label ? 'is-active' : ''}
                onClick={() => onNavigate?.(target)}
              >
                <DashboardIcon name={label === 'Subscriptions' ? 'briefcase' : label === 'Block List' ? 'block' : label === 'Change Language' ? 'edit' : label === 'Log Out' ? 'arrowRight' : label === 'Get Verified' ? 'check' : 'settings'} size={18} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        )}
        <button className="contractor-profile" type="button" aria-label="Open profile" onClick={() => onNavigate?.('Edit Profile')}>
          <img src={profile.avatar} alt="" />
          <span><strong>{profile.name}</strong><small>{profile.expertise}</small></span>
          <DashboardIcon name="more" size={18} />
        </button>
      </aside>

      <header className="contractor-topbar">
        <h1>{title}</h1>
        <div className="contractor-topbar__actions">
          <button type="button" aria-label="Help" onClick={() => onNavigate?.('Contact Support')}><DashboardIcon name="help" size={20} /></button>
          <button type="button" aria-label="Calendar" onClick={() => onNavigate?.('Appointments')}><DashboardIcon name="calendar" size={20} /></button>
          <button type="button" aria-label="Notifications" onClick={() => onNavigate?.('Notifications')}><DashboardIcon name="bell" size={20} /><span /></button>
          <div className="contractor-location"><DashboardIcon name="pin" size={20} /><span>Your location<strong>Washington DC, USA</strong></span></div>
        </div>
      </header>

      <main className="contractor-content">{children}</main>
      {overlay}
    </div>
  )
}

export default ContractorDashboardShell
