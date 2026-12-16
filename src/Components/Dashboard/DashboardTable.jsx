import DashboardIcon from './DashboardIcon.jsx'
import jobImage from '../../assets/Dashboard-imgs/Rectangle- (1).png'

function FavoriteButton({ active = false, onToggle }) {
  return (
    <button
      className={`table-favorite ${active ? 'is-active' : ''}`}
      type="button"
      onClick={(event) => {
        event.stopPropagation()
        onToggle?.()
      }}
      onKeyDown={(event) => event.stopPropagation()}
      aria-label={active ? 'Remove favorite' : 'Add favorite'}
    >
      <DashboardIcon name="heart" size={19} />
    </button>
  )
}

function DashboardTable({
  columns,
  rows,
  variant = 'jobs',
  favorites,
  onFavorite,
  onRowClick,
}) {
  return (
    <div className={`dashboard-table dashboard-table--${variant}`}>
      <div className="dashboard-table__head">
        {columns.map((column) => <span key={column}>{column}</span>)}
      </div>
      <div className="dashboard-table__body">
        {rows.map((row, index) => (
          <div
            className="dashboard-table__row"
            role="button"
            tabIndex={0}
            key={row.id ?? index}
            onClick={() => onRowClick?.(row)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') onRowClick?.(row)
            }}
          >
            {variant === 'jobs' && (
              <>
                <span className="table-job">
                  <img src={row.image ?? jobImage} alt="" />
                  <span><strong>{row.name}</strong><small>{row.description}</small></span>
                </span>
                <span>{row.location}</span>
                <span className="table-tags"><em>{row.category}</em><em>{row.trade}</em><em>{row.extra}</em></span>
                <span>{row.date}</span>
                <FavoriteButton active={favorites?.has(row.id)} onToggle={() => onFavorite?.(row.id)} />
              </>
            )}
            {variant === 'contracts' && (
              <>
                <span className="table-job">
                  <img src={row.image ?? jobImage} alt="" />
                  <span><strong>{row.name}</strong><small>{row.description}</small></span>
                </span>
                <span>{row.date}</span>
                <span>{row.category}</span>
                <span className={row.status === 'Completed' ? 'table-estimate is-complete' : 'table-estimate'}>{row.estimate}</span>
                <span className={`table-status table-status--${row.status.toLowerCase().replace(' ', '-')}`}>{row.status}</span>
                {row.status === 'In Progress' && <button className="table-action" type="button" onClick={(event) => { event.stopPropagation(); row.onComplete?.() }}>Complete Job</button>}
              </>
            )}
            {variant === 'saved' && (
              <>
                <span className="table-job">
                  <img src={row.image ?? jobImage} alt="" />
                  <span><strong>{row.name}</strong><small>{row.description}</small></span>
                </span>
                <span>{row.location}</span>
                <span className="table-tags"><em>{row.category}</em><em>{row.trade}</em><em>{row.extra}</em></span>
                <span>{row.date}</span>
                <FavoriteButton active={favorites?.has(row.id)} onToggle={() => onFavorite?.(row.id)} />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default DashboardTable
