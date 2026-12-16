import { useEffect, useRef, useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'

function PortfolioEmpty({ onBack, onNext }) {
  const [portfolio, setPortfolio] = useState([])
  const portfolioRef = useRef(portfolio)

  useEffect(() => () => {
    portfolioRef.current.forEach((item) => URL.revokeObjectURL(item.url))
  }, [])

  function addImages(event) {
    const images = Array.from(event.target.files || []).map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }))
    setPortfolio((current) => {
      const next = [...current, ...images]
      portfolioRef.current = next
      return next
    })
    event.target.value = ''
  }

  return (
    <DashboardShell step={11} onBack={onBack} onNext={onNext} nextLabel="Confirm">
      <div className="dashboard-heading">
        <h1>Add Your Portfolio Images</h1>
      </div>
      <div className="portfolio-grid">
        <label className="portfolio-slot portfolio-slot--add">
          <input type="file" accept="image/*" multiple onChange={addImages} />
          <span aria-hidden="true">+</span>
          <span className="sr-only">Add portfolio images</span>
        </label>
        {portfolio.map((image) => (
          <div className="portfolio-image" key={image.id}>
            <img src={image.url} alt={image.name} />
            <button
              type="button"
              aria-label={`Remove ${image.name}`}
              onClick={() => {
                URL.revokeObjectURL(image.url)
                setPortfolio((current) => {
                  const next = current.filter((item) => item.id !== image.id)
                  portfolioRef.current = next
                  return next
                })
              }}
            >
              ×
            </button>
          </div>
        ))}
        {Array.from({ length: Math.max(0, 5 - portfolio.length) }, (_, index) => (
          <div className="portfolio-slot" key={`empty-${index}`} />
        ))}
      </div>
    </DashboardShell>
  )
}

export default PortfolioEmpty
