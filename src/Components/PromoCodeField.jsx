import { useEffect, useRef, useState } from 'react'

function PromoCodeField() {
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const [isApplying, setIsApplying] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function applyCode() {
    if (!code.trim()) {
      setMessage('Enter a promo code to apply.')
      return
    }
    setIsApplying(true)
    setMessage('')
    timerRef.current = window.setTimeout(() => {
      setIsApplying(false)
      setMessage(code.trim().toUpperCase() === 'FIXIT15'
        ? 'Demo code FIXIT15 applied. No real discount was charged.'
        : 'That promo code is not valid.')
    }, 350)
  }

  return (
    <div className="promo-code">
      <input
        aria-label="Promo code"
        value={code}
        placeholder="Promo code"
        onChange={(event) => {
          setCode(event.target.value)
          setMessage('')
        }}
      />
      <button type="button" disabled={isApplying} onClick={applyCode}>
        {isApplying ? 'Applying...' : 'Apply'}
      </button>
      {message && <p className="promo-code__message" role="status">{message}</p>}
    </div>
  )
}

export default PromoCodeField
