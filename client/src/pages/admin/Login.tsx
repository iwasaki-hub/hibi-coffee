import { ArrowRight } from 'lucide-react'
import { useUser } from '../../context/UserContext'

export default function Login() {
  const { startDemo } = useUser()
  return (
    <section className="admin-panel">
      <title>オーナーログイン | Hibi Coffee</title>
      <h1>オーナーログイン</h1>
      <p>ログイン機能は準備中です。デモは認証なしで試せます。</p>
      <fieldset disabled>
        <label>メールアドレス<input type="email" /></label>
        <label>パスワード<input type="password" /></label>
        <button type="button">ログイン</button>
      </fieldset>
      <button type="button" className="admin-action" onClick={startDemo}>デモを開く <ArrowRight size={18} /></button>
    </section>
  )
}
