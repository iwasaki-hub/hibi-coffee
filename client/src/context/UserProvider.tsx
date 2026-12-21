import { useEffect, useState, type ReactNode } from 'react'
import { UserContext, type User } from './UserContext'

const demoUser: User = { id: 'demo', displayName: 'デモオーナー', role: 'admin' }
const storageKey = 'hibi.admin.demo.v1'

function restoreDemo() {
  try {
    return sessionStorage.getItem(storageKey) === demoUser.id ? demoUser : null
  } catch {
    return null
  }
}

export default function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(restoreDemo)

  useEffect(() => {
    // 履歴キャッシュから復元された画面にもログアウトを反映する。
    function syncSession(event: PageTransitionEvent) {
      if (event.persisted) setUser(restoreDemo())
    }
    window.addEventListener('pageshow', syncSession)
    return () => window.removeEventListener('pageshow', syncSession)
  }, [])

  function changeUser(next: User | null) {
    setUser(next)
    try {
      if (next) sessionStorage.setItem(storageKey, next.id)
      else sessionStorage.removeItem(storageKey)
    } catch {
      // ストレージが使えない場合も画面遷移中は Context で保持する。
    }
  }

  return (
    <UserContext.Provider value={{
      user,
      startDemo: () => changeUser(demoUser),
      logout: () => changeUser(null),
    }}>
      {children}
    </UserContext.Provider>
  )
}
