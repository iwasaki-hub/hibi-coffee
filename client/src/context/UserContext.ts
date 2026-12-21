import { createContext, useContext } from 'react'

export type User = {
  id: string
  displayName: string
  role: 'admin' | 'user'
}

type UserState = {
  user: User | null
  startDemo: () => void
  logout: () => void
}

export const UserContext = createContext<UserState | null>(null)

export function useUser() {
  const state = useContext(UserContext)
  if (!state) throw new Error('useUser requires UserProvider')
  return { ...state, isAdmin: state.user?.role === 'admin' }
}
