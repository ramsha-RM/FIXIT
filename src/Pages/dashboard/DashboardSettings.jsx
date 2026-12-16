import { useState } from 'react'
import ContractorDashboardShell from '../../Components/Dashboard/ContractorDashboardShell.jsx'
import DashboardIcon from '../../Components/Dashboard/DashboardIcon.jsx'
import { useAppState } from '../../app/useAppState.js'
import useDialogAccessibility from '../../hooks/useDialogAccessibility.js'
import { dashboardPortfolioImages } from '../../data/portfolio'
import { availabilityDays } from '../../data/availability'
import { mockTransactions } from '../../data/transactions'
import { appointmentCounts, appointmentColumns, appointmentTemplate } from '../../data/appointments'
import { legalSections } from '../../data/legal'
import { blockedUserAvatars } from '../../data/chats'
import { mockSubscription } from '../../data/subscriptions'

function SettingsTabs({ active, onChange }) {
  return (
    <div className="settings-tabs" aria-label="Business settings sections">
      {['Details', 'Portfolio', 'Availability'].map((tab) => (
        <button
          className={active === tab ? 'is-active' : ''}
          type="button"
          key={tab}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

function BusinessProfileSettings({ onNavigate, initialTab = 'Details', initialAvailabilityModal = null, showTabs = true, active = 'Settings' }) {
  const { profile, availability } = useAppState()
  const [tab, setTab] = useState(initialTab)
  const [selectedImages, setSelectedImages] = useState(new Set([0]))
  const [saved, setSaved] = useState(false)
  const [portfolioItems, setPortfolioItems] = useState(dashboardPortfolioImages)
  const [availabilityModal, setAvailabilityModal] = useState(initialAvailabilityModal)
  const availabilityDialogRef = useDialogAccessibility(Boolean(availabilityModal), () => setAvailabilityModal(null))

  function toggleImage(index) {
    setSelectedImages((current) => {
      const next = new Set(current)
      next.has(index) ? next.delete(index) : next.add(index)
      return next
    })
  }

  return (
    <ContractorDashboardShell active={active} title="Business Settings" onNavigate={onNavigate}>
      <section className="settings-page">
        {showTabs && <SettingsTabs active={tab} onChange={setTab} />}
        {tab === 'Details' && (
          <div className="business-profile-settings">
            <h2>Edit Business Profile</h2>
            <form onSubmit={(event) => { event.preventDefault(); setSaved(true) }}>
              <div className="profile-upload">
                <img src={profile.avatar} alt={profile.name} />
                <label>
                  <span><strong>Click to Upload</strong> or drag and drop JPEG, PNG or MP4</span>
                  <small>Max size 100MB</small>
                  <input type="file" accept=".jpg,.jpeg,.png,.mp4" />
                </label>
              </div>
              <label className="settings-field"><span>First Name</span><input defaultValue={profile.firstName} /></label>
              <label className="settings-field"><span>Last Name</span><input defaultValue={profile.lastName} /></label>
              <label className="settings-field"><span>Email address</span><input type="email" defaultValue={profile.email} /></label>
              <label className="settings-field"><span>Phone Number</span><input defaultValue={profile.phone} /></label>
              <label className="settings-field"><span>Expertise</span><input defaultValue={profile.expertise} /></label>
              <label className="settings-field"><span>Hourly Rate (Optional)</span><input defaultValue={profile.hourlyRate} /></label>
              <label className="settings-field"><span>Working Radius</span><input defaultValue={profile.workingRadius} /></label>
              <label className="settings-field"><span>Business Zip</span><input placeholder={`e.g. ${profile.businessZip}`} /></label>
              <label className="settings-field settings-field--textarea"><span>Business Description</span><textarea placeholder="Type your response here..." /></label>
              <button className="settings-submit" type="submit">Save &amp; Update</button>
              {saved && <p className="settings-status" role="status">Profile changes are local to this prototype; backend persistence is not configured.</p>}
            </form>
          </div>
        )}
        {tab === 'Portfolio' && (
          <div className="portfolio-settings">
            <div className="portfolio-settings__header"><h2>Portfolio</h2></div>
            <div className="portfolio-grid">
              {portfolioItems.map((image, index) => (
                <article key={`${image}-${index}`}>
                  <img src={image} alt={`Portfolio item ${index + 1}`} />
                  <button
                    type="button"
                    aria-label={selectedImages.has(index) ? 'Deselect portfolio item' : 'Select portfolio item'}
                    className={selectedImages.has(index) ? 'is-selected' : ''}
                    onClick={() => toggleImage(index)}
                  >
                    {selectedImages.has(index) && <DashboardIcon name="check" size={15} />}
                  </button>
                  <button type="button" aria-label={`Delete portfolio item ${index + 1}`} className="portfolio-delete" onClick={() => setPortfolioItems((current) => current.filter((_, itemIndex) => itemIndex !== index))}>
                    <DashboardIcon name="close" size={17} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
        {tab === 'Availability' && (
          <div className="settings-availability">
            <div className="settings-availability__title"><span>Availability</span><button type="button" onClick={() => setAvailabilityModal('Tuesday')}>Add Time</button></div>
            <div className="availability-grid">
              {availabilityDays.map((day) => [day, availability[day] || 'Not Available']).map(([day, time]) => (
                <div key={day}><strong>{day}</strong><span className={time === 'Not Available' ? 'is-unavailable' : ''}>{time}</span></div>
              ))}
            </div>
          </div>
        )}
      </section>
      {availabilityModal && (
        <div className="dashboard-modal-backdrop">
          <section ref={availabilityDialogRef} className="dashboard-modal availability-modal" role="dialog" aria-modal="true" aria-labelledby="settings-availability-title">
            <button type="button" className="modal-close" aria-label="Close" onClick={() => setAvailabilityModal(null)}><DashboardIcon name="close" size={18} /></button>
            <h2 id="settings-availability-title">Add your availability for <span>“{availabilityModal}”</span></h2>
            <div>
              <label><span>From</span><input type="time" defaultValue="18:00" /></label>
              <label><span>To</span><input type="time" defaultValue="21:00" /></label>
            </div>
            <button className="modal-primary" type="button" onClick={() => setAvailabilityModal(null)}>Set</button>
          </section>
        </div>
      )}
    </ContractorDashboardShell>
  )
}

function Subscriptions({ onNavigate, expired = false }) {
  const [cancelled, setCancelled] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState('')

  return (
    <ContractorDashboardShell active="Settings" title="Subscriptions" onNavigate={onNavigate}>
      <section className="subscription-settings">
        <div className="subscription-alert">
          <span><DashboardIcon name="help" size={22} /></span>
          <div><strong>We need your Attention!</strong><p>{expired ? 'Your plan has expired. Renew it to keep your account active.' : 'Your plan will expire soon, you will need to update your payment method.'}</p></div>
        </div>
        <article className="subscription-card">
          <div className="subscription-card__plan"><span><DashboardIcon name="briefcase" size={26} /></span><div><small>Your Current Plan</small><strong>{mockSubscription.plan.name}</strong></div><div><strong>{mockSubscription.plan.price}</strong><small>{mockSubscription.billingLabel}</small></div></div>
          <div className="subscription-card__dates">
            <div><small>Activated on</small><strong>{mockSubscription.activatedOn}</strong></div>
            <div><small>Expires on</small><strong>{mockSubscription.expiresOn}</strong></div>
            <span className={expired ? 'is-expired' : ''}>{expired ? 'Expired' : 'Active'}</span>
          </div>
          <div className="subscription-card__actions">
            {expired ? (
              <button className="is-primary" type="button" onClick={() => { setCancelled(false); setPaymentStatus('Renewal requires payment-provider integration. Your demo plan remains expired.') }}>Renew Plan</button>
            ) : (
              <>
                <button type="button" onClick={() => setCancelled(true)}>Cancel Subscription</button>
                <button className="is-primary" type="button" onClick={() => setPaymentStatus('Payment update requires backend integration.')}>Update Payment</button>
              </>
            )}
          </div>
          {cancelled && <p className="subscription-cancelled" role="status">Your subscription cancellation request has been saved.</p>}
          {paymentStatus && <p className="subscription-cancelled" role="status">{paymentStatus}</p>}
        </article>
        <h2>Transaction History</h2>
        <div className="transaction-table">
          <div className="transaction-table__head"><span>Payment Method</span><span>Date</span><span>Price</span></div>
          {mockTransactions.map(({ method, number, date, location, amount }, index) => (
            <div className="transaction-table__row" key={`${method}-${index}`}>
              <span><i><b /><b /></i><span><strong>{method}</strong><small>{number}</small></span></span>
              <span><strong>{date}</strong><small>{location}</small></span>
              <strong>{amount}</strong>
            </div>
          ))}
        </div>
      </section>
    </ContractorDashboardShell>
  )
}

function ChangeLanguageModal({ open, onClose, onNavigate }) {
  const [language, setLanguage] = useState('English')
  const dialogRef = useDialogAccessibility(open, onClose)
  if (!open) return null

  return (
    <ContractorDashboardShell active="Settings" title="Business Settings" onNavigate={onNavigate}>
      <section className="settings-page settings-page--behind-modal">
        <SettingsTabs active="Details" onChange={() => {}} />
      </section>
      <div className="dashboard-modal-backdrop">
        <section ref={dialogRef} className="dashboard-modal language-modal" role="dialog" aria-modal="true" aria-labelledby="language-title">
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}><DashboardIcon name="close" size={18} /></button>
          <h2 id="language-title">Change Language</h2>
          <div role="radiogroup" aria-label="Language">
            {['English', 'Arabic', 'Spanish'].map((item) => (
              <label key={item}>
                <input type="radio" name="language" value={item} checked={language === item} onChange={() => setLanguage(item)} />
                <span>{item}</span>
              </label>
            ))}
          </div>
          <button className="modal-primary" type="button" onClick={onClose}>Change</button>
        </section>
      </div>
    </ContractorDashboardShell>
  )
}

function AccountSettings({ onNavigate }) {
  const [notifications, setNotifications] = useState(true)
  const [saved, setSaved] = useState(false)
  const [deleteStatus, setDeleteStatus] = useState('')
  const [passwordError, setPasswordError] = useState('')

  return (
    <ContractorDashboardShell active="Settings" title="Settings" onNavigate={onNavigate}>
      <section className="account-settings-page">
        <form onInput={() => { setSaved(false); setPasswordError('') }} onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          if (formData.get('newPassword') !== formData.get('confirmPassword')) {
            setPasswordError('New password and confirmation must match.')
            return
          }
          setSaved(true)
        }}>
          <h2>Change Password</h2>
          <label><span>Current Password</span><input type="password" name="currentPassword" placeholder="••••••••••••" required /></label>
          <label><span>Create password</span><input type="password" name="newPassword" placeholder="••••••••••••" minLength={8} required /></label>
          <label><span>Confirm password</span><input type="password" name="confirmPassword" placeholder="••••••••••••" minLength={8} required /></label>
          <div className="account-settings-row"><strong>Notifications Settings</strong><button className={notifications ? 'is-on' : ''} type="button" role="switch" aria-checked={notifications} onClick={() => setNotifications((value) => !value)}><span /></button></div>
          <div className="account-settings-row"><strong>Delete Account</strong><button className="delete-account" type="button" onClick={() => setDeleteStatus('Account deletion requires backend authorization.')}>Yes Delete Account</button></div>
          {deleteStatus && <p className="settings-status" role="status">{deleteStatus}</p>}
          {passwordError && <p className="settings-status" role="alert">{passwordError}</p>}
          <button className="settings-submit" type="submit">Save &amp; Update</button>
          {saved && <p className="settings-status" role="status">Settings validated locally; backend updates are not configured.</p>}
        </form>
      </section>
    </ContractorDashboardShell>
  )
}

function EditProfile({ onNavigate }) {
  const { profile, updateState } = useAppState()
  const [saved, setSaved] = useState(false)
  return (
    <ContractorDashboardShell active="Settings" title="Settings" onNavigate={onNavigate}>
      <section className="edit-profile-page">
        <h2>Edit Profile</h2>
        <form onSubmit={(event) => { event.preventDefault(); const changes = Object.fromEntries(new FormData(event.currentTarget)); delete changes.photo; updateState((current) => ({ ...current, profile: { ...current.profile, ...changes } })); setSaved(true) }}>
          <div className="profile-upload">
            <img src={profile.avatar} alt={profile.name} />
            <label><span><strong>Click to Upload</strong> or drag and drop JPEG, PNG or MP4</span><small>(Max size 100MB)</small><input type="file" name="photo" accept=".jpg,.jpeg,.png,.mp4" /></label>
          </div>
          <label className="settings-field"><span>First Name</span><input name="firstName" defaultValue={profile.firstName} /></label>
          <label className="settings-field"><span>Last Name</span><input name="lastName" defaultValue={profile.lastName} /></label>
          <label className="settings-field"><span>Email address</span><input type="email" name="email" defaultValue={profile.email} /></label>
          <label className="settings-field"><span>Phone Number</span><input name="phone" defaultValue={profile.phone} /></label>
          <button className="settings-submit" type="submit">Save &amp; Update</button>
          {saved && <p className="settings-status" role="status">Profile changes are local to this prototype; backend persistence is not configured.</p>}
        </form>
      </section>
    </ContractorDashboardShell>
  )
}

function LegalPage({ type, onNavigate }) {
  return (
    <ContractorDashboardShell active="Settings" title={type === 'Terms' ? 'Terms to Use' : 'Privacy Policy'} onNavigate={onNavigate}>
      <article className="legal-page">
        <h2>Fixit {type === 'Terms' ? 'Terms of Use' : 'Privacy Policy'}</h2>
        {legalSections[type].map(([heading, text]) => (
          <section key={heading}><h3>{heading}</h3><p>{text}</p></section>
        ))}
      </article>
    </ContractorDashboardShell>
  )
}

function BlockList({ onNavigate }) {
  const { blockedUsers, updateState } = useAppState()
  const [search, setSearch] = useState('')
  const dialogRef = useDialogAccessibility(true, () => onNavigate('Dashboard'))
  return (
    <ContractorDashboardShell active="Block List" title="Dashboard" onNavigate={onNavigate}>
      <section className="jobs-page jobs-page--dimmed" />
      <div className="dashboard-modal-backdrop">
        <section ref={dialogRef} className="dashboard-modal block-list-modal" role="dialog" aria-modal="true" aria-labelledby="block-list-title">
          <button type="button" className="modal-close" aria-label="Close" onClick={() => onNavigate('Dashboard')}><DashboardIcon name="close" size={18} /></button>
          <h2 id="block-list-title">Block List</h2>
          <label className="block-list-search"><input aria-label="Search blocked users" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" /><DashboardIcon name="search" size={19} /></label>
          <div>
            {blockedUsers.filter(([name, role]) => `${name} ${role}`.toLowerCase().includes(search.trim().toLowerCase())).map(([name, role], index) => (
              <article key={name}>
                <img src={blockedUserAvatars[index % blockedUserAvatars.length]} alt="" />
                <span><strong>{name}</strong><small>{role}</small></span>
                <button type="button" onClick={() => updateState((current) => ({ ...current, blockedUsers: current.blockedUsers.filter((item) => item[0] !== name) }))}>Unblock</button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </ContractorDashboardShell>
  )
}

function ContactSupport({ onNavigate }) {
  const { profile } = useAppState()
  const [submitted, setSubmitted] = useState(false)
  const dialogRef = useDialogAccessibility(true, () => onNavigate('Dashboard'))
  return (
    <ContractorDashboardShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
      <section className="jobs-page jobs-page--dimmed" />
      <div className="dashboard-modal-backdrop">
        <section ref={dialogRef} className="dashboard-modal support-modal" role="dialog" aria-modal="true" aria-labelledby="support-modal-title">
          <button type="button" className="modal-close" aria-label="Close" onClick={() => onNavigate('Dashboard')}><DashboardIcon name="close" size={18} /></button>
          <h2 id="support-modal-title">Contact Support</h2>
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            <label><span>First name</span><input defaultValue={profile.firstName} required /></label>
            <label><span>Email address</span><input type="email" defaultValue={profile.email} required /></label>
            <label><span>Your Query</span><textarea placeholder="Type your query here..." required /></label>
            <button className="modal-primary" type="submit">Submit</button>
            {submitted && <p role="status">Request recorded in this prototype; support delivery requires backend integration.</p>}
          </form>
        </section>
      </div>
    </ContractorDashboardShell>
  )
}

function BusinessDetails({ onNavigate }) {
  const { profile } = useAppState()
  return (
    <ContractorDashboardShell active="Business Settings" title="Business Settings" onNavigate={onNavigate}>
      <section className="business-details-page">
        <SettingsTabs active="Details" onChange={(tab) => onNavigate(tab === 'Details' ? 'Business Settings' : tab)} />
        <div className="business-details-card">
          <div className="business-details-card__profile">
            <img src={profile.avatar} alt={profile.name} />
            <div><strong>{profile.name}</strong><span>{profile.expertise}</span></div>
            <dl><div><dt>Working Radius</dt><dd>{profile.workingRadius}</dd></div><div><dt>Business Zip</dt><dd>{profile.businessZip}</dd></div></dl>
            <button type="button" onClick={() => onNavigate('Edit Profile')}><DashboardIcon name="edit" size={16} /> Edit</button>
          </div>
          <h3>Business Description</h3>
          <p>{profile.description}</p>
        </div>
      </section>
    </ContractorDashboardShell>
  )
}

function Appointments({ onNavigate }) {
  const { profile } = useAppState()
  const [activeTab, setActiveTab] = useState('Scheduled')
  const [expanded, setExpanded] = useState(new Set())
  const [collapsed, setCollapsed] = useState(new Set())
  const [removedAppointments, setRemovedAppointments] = useState(new Set())
  const [appointmentStatus, setAppointmentStatus] = useState('')
  function toggleExpanded(key, initialOpen) {
    if (initialOpen) {
      setCollapsed((current) => {
        const next = new Set(current)
        next.has(key) ? next.delete(key) : next.add(key)
        return next
      })
      return
    }
    setExpanded((current) => {
      const next = new Set(current)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  return (
    <ContractorDashboardShell active="Appointments" title="Appointments" onNavigate={onNavigate}>
      <section className="appointments-page">
        <div className="appointment-tabs">
          {Object.entries(appointmentCounts).map(([label, count]) => (
            <button className={activeTab === label ? `is-active is-${label.toLowerCase().replace(' ', '-')}` : ''} type="button" key={label} onClick={() => setActiveTab(label)}>
              <span>{label}</span><small>{count}</small>
            </button>
          ))}
        </div>
        <div className="appointment-columns">
          {appointmentColumns.map(([column, count, hasActions]) => (
            <div key={column}>
              {Array.from({ length: count }, (_, index) => {
                const key = `${column}-${index}`
                if (removedAppointments.has(key)) return null
                const initialOpen = column === 'Scheduled' && index === 0
                const isExpanded = expanded.has(key) || (initialOpen && !collapsed.has(key))
                return (
                <article className={`appointment-card ${isExpanded ? 'is-expanded' : ''}`} key={key}>
                  <img src={profile.avatar} alt="" />
                  <div><strong>{appointmentTemplate.name}</strong><small>Date &amp; Time</small><span>{appointmentTemplate.dateTime}</span></div>
                  {hasActions && <div className="appointment-actions"><button type="button" aria-label="Decline" onClick={() => { setRemovedAppointments((current) => new Set(current).add(key)); setAppointmentStatus('Appointment declined locally.') }}><DashboardIcon name="close" size={18} /></button><button type="button" aria-label="Accept" onClick={() => { setRemovedAppointments((current) => new Set(current).add(key)); setAppointmentStatus('Appointment accepted locally.') }}><DashboardIcon name="check" size={18} /></button></div>}
                  <button type="button" onClick={() => toggleExpanded(key, initialOpen)}>{isExpanded ? 'Show Less' : 'Show More'} <DashboardIcon name="arrowRight" size={13} /></button>
                  {isExpanded && (
                    <div className="appointment-details">
                      <dl><div><dt>Phone Number</dt><dd>{appointmentTemplate.phone}</dd></div><div><dt>Address</dt><dd>{appointmentTemplate.address}</dd></div></dl>
                      <small>Additional Notes</small>
                      <p>{appointmentTemplate.notes}</p>
                    </div>
                  )}
                </article>
                )
              })}
            </div>
          ))}
        </div>
        {appointmentStatus && <p className="settings-status" role="status">{appointmentStatus}</p>}
      </section>
    </ContractorDashboardShell>
  )
}

function ContractorVerification({ onNavigate }) {
  const [status, setStatus] = useState('')

  return (
    <ContractorDashboardShell active="Get Verified" title="Get Verified" onNavigate={onNavigate}>
      <section className="settings-page">
        <article className="business-details-card">
          <h2>Contractor Verification</h2>
          <p>Verification is not connected in this frontend prototype. Upload and identity review require backend integration.</p>
          <button
            className="settings-submit"
            type="button"
            onClick={() => setStatus('Verification request saved locally. Backend review is required.')}
          >
            Request Verification
          </button>
          {status && <p className="settings-status" role="status">{status}</p>}
        </article>
      </section>
    </ContractorDashboardShell>
  )
}

export {
  AccountSettings,
  Appointments,
  BlockList,
  BusinessDetails,
  BusinessProfileSettings,
  ChangeLanguageModal,
  ContactSupport,
  ContractorVerification,
  EditProfile,
  LegalPage,
  Subscriptions,
}
