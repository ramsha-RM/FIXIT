import { useEffect, useState } from 'react'
import DashboardShell from '../../Components/Dashboard/DashboardShell.jsx'
import userOne from '../../assets/Avatar/User-1.png'
import userTwo from '../../assets/Avatar/User-2.png'
import userThree from '../../assets/Avatar/User-3.png'

function ProfilePhoto({ onBack, onNext }) {
  const [photoUrl, setPhotoUrl] = useState('')
  const [photoName, setPhotoName] = useState('')
  const [error, setError] = useState('')

  useEffect(() => () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl)
  }, [photoUrl])

  function selectPhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    setPhotoUrl(URL.createObjectURL(file))
    setPhotoName(file.name)
    setError('')
  }

  function handleNext() {
    if (!photoUrl) {
      setError('Upload a profile photo or company logo.')
      return
    }
    setError('')
    onNext()
  }

  return (
    <DashboardShell step={5} onBack={onBack} onNext={handleNext}>
      <div className="dashboard-heading">
        <h1>Clients prefer Experts with a clear profile photo or logo</h1>
        <p>Upload a clear image that represents you.</p>
      </div>
      <label className="profile-photo-upload">
        <input type="file" accept="image/*" onChange={selectPhoto} />
        {photoUrl ? <img src={photoUrl} alt="Selected profile" /> : '+'}
        <span className="sr-only">Upload profile photo</span>
      </label>
      {photoName && <p className="dashboard-status" role="status">{photoName} selected</p>}
      {error && <p className="dashboard-error" role="alert">{error}</p>}
      <div className="profile-tip-card">
        <h2>Upload a <em>clear image</em> that represents you or your company.</h2>
        <div>
          {[userOne, userTwo, userThree].map((avatar) => (
            <img key={avatar} src={avatar} alt="" />
          ))}
        </div>
      </div>
    </DashboardShell>
  )
}

export default ProfilePhoto
