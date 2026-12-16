import { useState } from 'react'

export function useRoleSelection(initialRole = 'contractor') {
  const [selectedRole, setSelectedRole] = useState(initialRole)

  function selectRole(role) {
    setSelectedRole(role)
  }

  return { selectedRole, selectRole }
}
