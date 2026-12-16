import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppStateContext } from './AppStateContext'
import { mockContractorProfile } from '../data/profiles'
import { availabilityDays, mockAvailability } from '../data/availability'
import { initialBlockedUsers } from '../data/chats'
import { accountRoles } from '../constants/roles'
import { subscriptionPlans } from '../constants/subscriptionPlans'

const storageKey = 'fixit-app-state'
const { firstName, lastName, email, phone, expertise, hourlyRate, workingRadius, businessZip, description } = mockContractorProfile

const initialState = {
  role: accountRoles.contractor,
  welcomeSlide: 0,
  account: { method: 'email', name: '', email: '', phone: '' },
  profile: { firstName, lastName, email, phone, expertise, hourlyRate, workingRadius, businessZip, description, expertiseTags: ['Plumbing Pipe Repair', 'Toilet Repair'] },
  availability: mockAvailability,
  selectedPlan: 'annual',
  selectedPaymentMethod: 'card',
  blockedUsers: initialBlockedUsers,
}

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value)

// Keep only stored values whose type matches the default.
function restore(defaults, stored) {
  if (Array.isArray(defaults)) return Array.isArray(stored) ? stored : defaults
  if (isObject(defaults)) {
    return Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, restore(value, stored?.[key])]))
  }
  return typeof stored === typeof defaults ? stored : defaults
}

function readStoredState() {
  try {
    const state = restore(initialState, JSON.parse(window.sessionStorage.getItem(storageKey)))
    if (!Object.hasOwn(subscriptionPlans, state.selectedPlan)) state.selectedPlan = initialState.selectedPlan
    state.availability = restore(Object.fromEntries(availabilityDays.map((day) => [day, mockAvailability[day]])), state.availability)
    return state
  } catch {
    return initialState
  }
}

function AppStateProvider({ children }) {
  const [state, updateState] = useState(readStoredState)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // Storage may be unavailable; state still works in memory.
    }
  }, [state])

  const resetState = useCallback(() => updateState(initialState), [])

  const value = useMemo(() => ({
    ...state,
    profile: { ...state.profile, name: `${state.profile.firstName} ${state.profile.lastName}`.trim(), avatar: mockContractorProfile.avatar },
    updateState,
    resetState,
  }), [state, resetState])

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export { AppStateProvider }
