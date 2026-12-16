import { useEffect, useRef, useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import { portfolioImages } from '../../data/portfolio'

function PortfolioFilled({ onBack, onNext }) {
  const [portfolio, setPortfolio] = useState(
    portfolioImages.map((image, index) => ({ id: `asset-${index}`, url: image, name: `Portfolio image ${index + 1}` })),
  )
  const [newImages, setNewImages] = useState([])
  const newImagesRef = useRef(newImages)

  useEffect(() => () => {
    newImagesRef.current.forEach((image) => URL.revokeObjectURL(image.url))
  }, [])

  function addImages(event) {
    const images = Array.from(event.target.files || []).map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }))
    setNewImages((current) => {
      const next = [...current, ...images]
      newImagesRef.current = next
      return next
    })
    event.target.value = ''
  }

  const allImages = [...portfolio, ...newImages]

  return (
    <DashboardShell step={12} onBack={onBack} onNext={onNext} nextLabel="Confirm">
      <div className="dashboard-heading">
        <h1>Add Your Portfolio Images</h1>
      </div>
      <div className="portfolio-grid portfolio-grid--filled">
        <label className="portfolio-slot portfolio-slot--add">
          <input type="file" accept="image/*" multiple onChange={addImages} />
          <span aria-hidden="true">+</span>
          <span className="sr-only">Add portfolio images</span>
        </label>
        {allImages.map((image) => (
          <div className="portfolio-image" key={image.id}>
            <img src={image.url} alt={image.name} />
            <button
              type="button"
              aria-label={`Remove ${image.name}`}
              onClick={() => {
                setPortfolio((current) => current.filter((item) => item.id !== image.id))
                setNewImages((current) => {
                  const next = current.filter((item) => item.id !== image.id)
                  newImagesRef.current = next
                  return next
                })
                if (newImages.some((item) => item.id === image.id)) URL.revokeObjectURL(image.url)
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </DashboardShell>
  )
}

export default PortfolioFilled
