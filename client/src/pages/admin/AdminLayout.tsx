import { Coffee } from 'lucide-react'
import { Link, Navigate, Outlet, useMatch } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import './Admin.css'

export default function AdminLayout() {
  const { user, isAdmin } = useUser()
  const login = useMatch('/lp-admin')
  const editing = useMatch('/lp-admin/blog')
  if (!isAdmin && !login) return <Navigate to="/lp-admin" replace />
  if (isAdmin && login) return <Navigate to="/lp-admin/dashboard" replace />
  return (
    <>
      <meta name="robots" content="noindex, nofollow" />
      <header className="admin-bar">
        <a href="/"><Coffee size={24} /> Hibi Coffee</a>
        {editing ? <Link to="/lp-admin/dashboard">管理トップへ</Link> : <a href="/">サイトを見る</a>}
      </header>
      <main className="admin-main">
        {user && <p className="admin-user">{user.displayName}</p>}
        <Outlet />
      </main>
    </>
  )
}
