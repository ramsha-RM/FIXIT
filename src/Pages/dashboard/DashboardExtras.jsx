import { useMemo, useState } from 'react'
import ContractorDashboardShell from '../../Components/Dashboard/ContractorDashboardShell.jsx'
import DashboardIcon from '../../Components/Dashboard/DashboardIcon.jsx'
import DashboardTable from '../../Components/Dashboard/DashboardTable.jsx'
import { useAppState } from '../../app/useAppState.js'
import useDialogAccessibility from '../../hooks/useDialogAccessibility.js'
import { chatAvatars, chatPeople, initialChatMessages } from '../../data/chats'
import { mockJobs, mockJobDetail } from '../../data/jobs'
import { mockNotifications, mockNotificationRows } from '../../data/notifications'

const avatar = (number) => chatAvatars[number - 1]

function Chats({ onNavigate, initialMenuOpen = false, initialBlocked = false }) {
  const { blockedUsers, updateState } = useAppState()
  const blockedNames = new Set(blockedUsers.map(([name]) => name))
  const [menuOpen, setMenuOpen] = useState(initialMenuOpen)
  const [blocked, setBlocked] = useState(initialBlocked)
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [activePerson, setActivePerson] = useState(() => chatPeople.find(([name]) => !blockedNames.has(name))?.[0] ?? '')
  const [profileStatus, setProfileStatus] = useState('')
  const [messages, setMessages] = useState(initialChatMessages)
  const blockDialogRef = useDialogAccessibility(blocked, () => setBlocked(false))

  function sendMessage() {
    if (!message.trim()) return
    setMessages((current) => [...current, ['in', message.trim(), 'Now']])
    setMessage('')
    setProfileStatus('Message added locally; delivery requires backend integration.')
  }

  return (
    <ContractorDashboardShell active="Chats" title="Chats" onNavigate={onNavigate}>
      <section className="chat-layout">
        <aside className="chat-list">
          <div className="chat-list__title"><h2>Chats</h2><button type="button" aria-label="Compose" onClick={() => setProfileStatus('Starting a new chat requires backend integration.')}><DashboardIcon name="edit" size={18} /></button></div>
          <label className="chat-search"><input aria-label="Search chats" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" /><DashboardIcon name="search" size={18} /></label>
          <div className="chat-people">
            {chatPeople.filter(([name, preview]) => !blockedNames.has(name) && `${name} ${preview}`.toLowerCase().includes(search.trim().toLowerCase())).map(([name, preview, image], index) => (
              <button className={name === activePerson ? 'is-selected' : ''} type="button" key={name} onClick={() => setActivePerson(name)}>
                <img src={avatar(image)} alt="" /><span><strong>{name}</strong><small>{preview}</small></span><time>2 mins</time>{index < 2 && <b>4</b>}
              </button>
            ))}
          </div>
        </aside>
        <section className="chat-thread">
          <header>
            <div><img src={avatar(chatPeople.find(([name]) => name === activePerson)?.[2] ?? 4)} alt="" /><span><strong>{activePerson}</strong><small><i />Online</small></span></div>
            <button type="button" aria-label="Conversation menu" onClick={() => setMenuOpen((value) => !value)}><DashboardIcon name="more" size={22} /></button>
            {menuOpen && <div className="chat-menu"><button type="button" onClick={() => { setProfileStatus(`${activePerson}'s profile is available after profile integration.`); setMenuOpen(false) }}>View Profile</button><button type="button" onClick={() => { setMessages([]); setMenuOpen(false) }}>Clear Chat</button><button type="button" onClick={() => setBlocked(true)}>Block</button></div>}
          </header>
          <div className="chat-messages">
            <span className="chat-day">Today</span>
            {messages.map(([direction, text, time], index) => (
              <div className={`chat-bubble chat-bubble--${direction}`} key={`${text}-${index}`}>
                <p>{text}</p><small>{time}<DashboardIcon name="check" size={13} /></small>
              </div>
            ))}
          </div>
          <form className="chat-compose" onSubmit={(event) => { event.preventDefault(); sendMessage() }}>
            <input aria-label="Chat message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Type your message..." disabled={!activePerson} />
            <button type="button" aria-label="Emoji" onClick={() => setMessage((current) => `${current}${String.fromCodePoint(0x1f642)}`)}><DashboardIcon name="smile" size={21} /></button>
            <button type="submit" aria-label="Send" disabled={!activePerson}><DashboardIcon name="send" size={19} /></button>
          </form>
        </section>
      </section>
      {blocked && (
        <div className="dashboard-modal-backdrop">
          <section ref={blockDialogRef} className="dashboard-modal block-modal" role="dialog" aria-modal="true" aria-labelledby="block-chat-title">
            <button className="modal-close" type="button" onClick={() => setBlocked(false)} aria-label="Close"><DashboardIcon name="close" size={19} /></button>
            <div className="block-icon"><DashboardIcon name="block" size={28} /></div>
            <h2 id="block-chat-title">Block User?</h2>
            <p>Are you sure you want to block this user?</p>
            <div><button type="button" onClick={() => setBlocked(false)}>Cancel</button><button className="is-primary" type="button" onClick={() => { updateState((current) => ({ ...current, blockedUsers: current.blockedUsers.some(([name]) => name === activePerson) ? current.blockedUsers : [...current.blockedUsers, [activePerson, 'Chat contact']] })); setMessages([]); setActivePerson(chatPeople.find(([name]) => name !== activePerson && !blockedNames.has(name))?.[0] ?? ''); setProfileStatus('User blocked locally; backend synchronization is not configured.'); setMenuOpen(false); setBlocked(false) }}>Block</button></div>
          </section>
        </div>
      )}
      {profileStatus && <p className="chat-status" role="status">{profileStatus}</p>}
    </ContractorDashboardShell>
  )
}

function Notifications({ onNavigate, empty = false }) {
  const [showNotifications] = useState(!empty)
  const [favorites, setFavorites] = useState(new Set([1, 3, 6]))
  return (
    <ContractorDashboardShell active="Notifications" title="Notifications" onNavigate={onNavigate}>
      <section className="notification-layout">
        <div className="notification-feed">
          {showNotifications ? mockNotifications.map(([title, text, time], index) => (
            <article key={title}>
              <span className="notification-icon"><DashboardIcon name={index === 0 ? 'check' : index === 1 ? 'calendar' : index === 2 ? 'bell' : 'edit'} size={19} /></span>
              <span><strong>{title}</strong><small>{text}</small></span><time>{time}</time>
            </article>
          )) : (
            <div className="notification-empty"><span><DashboardIcon name="bell" size={35} /></span><strong>No Notifications Yet</strong><p>Your notifications will show up here.</p></div>
          )}
        </div>
        <NotificationTable
          favorites={favorites}
          onFavorite={(id) => setFavorites((current) => {
            const next = new Set(current)
            next.has(id) ? next.delete(id) : next.add(id)
            return next
          })}
        />
      </section>
    </ContractorDashboardShell>
  )
}

function NotificationTable({ favorites, onFavorite }) {
  return (
    <div className="notification-table">
      <div className="notification-table__head"><span>ACTION</span><span>CATEGORY</span><span>DATE POSTED</span><span>FAVORITE</span></div>
      {mockNotificationRows.map((row) => (
        <div className="notification-table__row" key={row.id}>
          <span>{row.action}</span><span className="table-tags"><em>{row.category}</em><em>{row.trade}</em><em>{row.extra}</em></span><span>{row.date}</span>
          <button className={favorites.has(row.id) ? 'is-active' : ''} type="button" aria-label={favorites.has(row.id) ? 'Remove favorite' : 'Add favorite'} onClick={() => onFavorite(row.id)}><DashboardIcon name="heart" size={18} /></button>
        </div>
      ))}
    </div>
  )
}

function Contracts({ onNavigate, initialTab = 'Saved' }) {
  const [tab, setTab] = useState(initialTab)
  const [favorites, setFavorites] = useState(new Set([1, 3, 6]))
  const [completedIds, setCompletedIds] = useState(new Set())
  const [completionStatus, setCompletionStatus] = useState('')
  const contractRows = useMemo(() => mockJobs.map((job) => ({
    ...job,
    date: tab === 'Completed' ? 'May 02, 2024' : 'May 02, 2024',
    estimate: tab === 'Completed' ? '$400' : '$400',
    status: tab === 'Completed' || completedIds.has(job.id) ? 'Completed' : tab === 'In Progress' ? 'In Progress' : 'Saved',
    onComplete: () => {
      setCompletedIds((current) => new Set(current).add(job.id))
      setCompletionStatus('Job marked complete locally; backend synchronization is not configured.')
    },
  })), [tab, completedIds])

  function toggleFavorite(id) {
    setFavorites((current) => {
      const next = new Set(current)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <ContractorDashboardShell active="Contracts" title="Contracts" onNavigate={onNavigate}>
      <section className="contracts-page">
        <div className="contract-tabs">{['Saved', 'In Progress', 'Completed'].map((label) => <button className={tab === label ? 'is-active' : ''} type="button" key={label} onClick={() => setTab(label)}>{label}</button>)}</div>
        {tab === 'Saved' ? (
          <DashboardTable columns={['NAME / IMAGES', 'LOCATION', 'CATEGORY', 'DATE POSTED', 'FAVORITE']} rows={mockJobs} variant="saved" favorites={favorites} onFavorite={toggleFavorite} />
        ) : (
          <DashboardTable columns={['JOB NAME', 'DATE POSTED', 'CATEGORY', 'ESTIMATE', 'STATUS', '']} rows={contractRows} variant="contracts" />
        )}
        {completionStatus && <p className="settings-status" role="status">{completionStatus}</p>}
      </section>
    </ContractorDashboardShell>
  )
}

function Jobs({ onNavigate, onOpenJob, initialFilterOpen = false }) {
  const [favorites, setFavorites] = useState(new Set([1, 3, 6]))
  const [filterOpen, setFilterOpen] = useState(initialFilterOpen)
  const [category, setCategory] = useState('Plumber')
  const [range, setRange] = useState(20)
  const [search, setSearch] = useState('')
  const [appliedCategory, setAppliedCategory] = useState('Plumber')
  const [appliedRange, setAppliedRange] = useState(20)
  const filteredJobs = useMemo(() => mockJobs.filter((job) => (
    job.trade === appliedCategory
    && job.location.toLowerCase().includes(search.trim().toLowerCase())
  )).slice(0, appliedRange >= 40 ? mockJobs.length : Math.max(3, Math.ceil(appliedRange / 10))), [search, appliedCategory, appliedRange])
  const filterDialogRef = useDialogAccessibility(filterOpen, () => setFilterOpen(false))

  function toggleFavorite(id) {
    setFavorites((current) => {
      const next = new Set(current)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <ContractorDashboardShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
      <section className="jobs-page">
        <div className="jobs-toolbar"><label><select aria-label="Job category" value={category} onChange={(event) => { setCategory(event.target.value); setAppliedCategory(event.target.value) }}><option>Plumber</option><option>Electrician</option><option>Painter</option></select></label><label className="jobs-search"><input aria-label="Search jobs" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" /><DashboardIcon name="search" size={19} /></label><button type="button" aria-label="Filter" onClick={() => setFilterOpen(true)}><DashboardIcon name="filter" size={22} /></button></div>
        <h2>Jobs Near Me</h2>
        <DashboardTable columns={['NAME / IMAGES', 'LOCATION', 'CATEGORY', 'DATE POSTED', 'FAVORITE']} rows={filteredJobs} favorites={favorites} onFavorite={toggleFavorite} onRowClick={onOpenJob} />
      </section>
      {filterOpen && (
        <div className="dashboard-modal-backdrop">
          <section ref={filterDialogRef} className="dashboard-modal filter-modal" role="dialog" aria-modal="true" aria-labelledby="filter-modal-title">
            <div className="filter-modal__title"><h2 id="filter-modal-title">Filters</h2><button type="button" onClick={() => setFilterOpen(false)} aria-label="Close"><DashboardIcon name="close" size={18} /></button></div>
            <p>Please select your filter for contractors.</p>
            <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>Plumber</option><option>Electrician</option><option>Painter</option></select></label>
            <label>Location Range<input type="range" min="0" max="100" value={range} onChange={(event) => setRange(event.target.value)} /><span><em>0mi</em><em>20mi</em><em>40mi</em><em>60mi</em><em>80mi</em><em>100mi</em></span></label>
            <button className="modal-primary" type="button" onClick={() => { setAppliedCategory(category); setAppliedRange(Number(range)); setFilterOpen(false) }}>Apply Filter</button>
          </section>
        </div>
      )}
    </ContractorDashboardShell>
  )
}

function JobDetails({ onNavigate, onEstimate, success = false, onDone }) {
  const [estimate, setEstimate] = useState(450)
  const successDialogRef = useDialogAccessibility(success, onDone)
  return (
    <ContractorDashboardShell active="Dashboard" title="Dashboard" onNavigate={onNavigate}>
      <section className="job-details">
        <header><button type="button" aria-label="Back" onClick={() => onNavigate?.('Jobs')}><DashboardIcon name="arrowLeft" size={19} /></button><h2>Job Details</h2></header>
        <div className="job-details__content">
          <h3>Job Title</h3><h4>{mockJobDetail.title}</h4>
          <p>{mockJobDetail.description}</p>
          <dl><div><dt>Category</dt><dd>{mockJobDetail.category}</dd></div><div><dt>Location</dt><dd>{mockJobDetail.location}</dd></div><div><dt>Date</dt><dd>{mockJobDetail.date}</dd></div></dl>
          <h3>Pictures</h3>
          <div className="job-pictures">{mockJobDetail.pictures.map((picture, index) => <img src={picture} alt={`Job picture ${index + 1}`} key={picture} />)}</div>
          <div className="estimate-control"><button type="button" aria-label="Decrease estimate" onClick={() => setEstimate((value) => Math.max(0, value - 50))}><DashboardIcon name="minus" size={21} /></button><strong>${estimate}</strong><button type="button" aria-label="Increase estimate" onClick={() => setEstimate((value) => value + 50)}><DashboardIcon name="plus" size={21} /></button><button className="estimate-submit" type="button" onClick={onEstimate}>Send Estimate</button></div>
        </div>
      </section>
      {success && (
        <div className="dashboard-modal-backdrop">
          <section ref={successDialogRef} className="dashboard-modal success-modal" role="dialog" aria-modal="true" aria-labelledby="estimate-success-title">
            <button className="modal-close" type="button" onClick={onDone} aria-label="Close"><DashboardIcon name="close" size={19} /></button>
            <div className="success-mark"><DashboardIcon name="check" size={40} /></div>
            <h2 id="estimate-success-title">Estimate Preview Submitted</h2><p>Your estimate is shown in this prototype only; backend delivery is not configured.</p><button className="modal-primary" type="button" onClick={onDone}>Done</button>
          </section>
        </div>
      )}
    </ContractorDashboardShell>
  )
}

function EstimateSuccess({ onNavigate, onDone }) {
  return <JobDetails onNavigate={onNavigate} onEstimate={() => {}} success onDone={onDone} />
}

export { Chats, Notifications, Contracts, Jobs, JobDetails, EstimateSuccess }
