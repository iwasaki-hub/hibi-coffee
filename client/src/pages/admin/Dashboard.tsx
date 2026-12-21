import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import { posts } from '../../posts'

export default function Dashboard() {
  const { logout } = useUser()
  return (
    <section className="admin-panel">
      <title>ダッシュボード | Hibi Coffee</title>
      <h1>ダッシュボード</h1>
      <p>認証なしのデモです。記事の変更はこのブラウザだけに保存されます。</p>
      <Link className="admin-action" to="/lp-admin/blog">
        ブログ管理（{posts.length}件）<ArrowRight size={18} />
      </Link>
      <button type="button" className="admin-exit" onClick={logout}>ログアウト</button>
    </section>
  )
}
