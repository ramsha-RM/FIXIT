import { useRef, useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'

function ContractorLicenseUpload({ onBack, onNext }) {
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')
  const cameraInputRef = useRef(null)

  function addFiles(fileList) {
    const selectedFiles = Array.from(fileList || [])
    if (!selectedFiles.length) return
    setFiles((current) => [...current, ...selectedFiles])
    setError('')
  }

  function handleNext() {
    if (!files.length) {
      setError('Add at least one license or identification file.')
      return
    }
    setError('')
    onNext()
  }

  return (
    <DashboardShell step={4} onBack={onBack} onNext={handleNext}>
      <div className="dashboard-heading">
        <h1>Upload Your Contractor License</h1>
        <p>Please upload a clear image of your ID and License documentation.</p>
      </div>
      <label className="license-drop">
        <input type="file" accept="image/*,.pdf" multiple onChange={(event) => addFiles(event.target.files)} />
        <span className="license-document" aria-hidden="true">▤</span>
        <strong>Select Files</strong>
        <small>You can add multiple files</small>
      </label>
      {files.length > 0 && (
        <ul className="upload-file-list" aria-label="Selected license files">
          {files.map((file, index) => (
            <li key={`${file.name}-${file.lastModified}-${index}`}>
              <span>{file.name}</span>
              <button type="button" aria-label={`Remove ${file.name}`} onClick={() => setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))}>×</button>
            </li>
          ))}
        </ul>
      )}
      <div className="upload-divider"><span>or</span></div>
      <input
        ref={cameraInputRef}
        className="sr-only"
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(event) => addFiles(event.target.files)}
      />
      <button className="camera-button" type="button" onClick={() => cameraInputRef.current?.click()}>
        ▣ <span>Open Camera &amp; Take Photo</span>
      </button>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
    </DashboardShell>
  )
}

export default ContractorLicenseUpload
