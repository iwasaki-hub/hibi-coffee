import { useState } from 'react'
import { Copy, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

const address = import.meta.env.VITE_CONTACT_EMAIL?.trim()

export default function Contact() {
  const [notice, setNotice] = useState('')
  return (
    <section className="subpage">
      <title>お問い合わせ | Hibi Coffee</title>
      <span className="eyebrow">お問い合わせ</span>
      <h1>Contact</h1>
      <div className="lists">
        <div>
          <h2>ご来店や取材のご相談</h2>
          <p>{address ? '入力後にメールアプリが開きます。内容を確認して送信してください。' : 'デモ用フォームです。入力した文面をコピーできます。店舗への送信は行いません。'}</p>
          <a href="/help">よくある質問を見る →</a>
        </div>
        <form onChange={() => setNotice('')} onSubmit={async event => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const name = String(data.get('name')).trim()
          const message = String(data.get('message')).trim()
          if (!name || !message) {
            setNotice('お名前とお問い合わせ内容を入力してください。')
            return
          }
          const body = [name, data.get('email'), '', message].join('\n')
          if (address) {
            window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent('Hibi Coffee お問い合わせ') + '&body=' + encodeURIComponent(body)
            return
          }
          try {
            await navigator.clipboard.writeText(body)
            setNotice('文面をコピーしました。')
          } catch {
            setNotice('コピーできませんでした。入力欄から直接コピーしてください。')
          }
        }}>
          <label>お名前<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>メールアドレス<input name="email" type="email" autoComplete="email" required /></label>
          <label>お問い合わせ内容<textarea name="message" rows={5} maxLength={1000} required /></label>
          <Button className="rounded-full h-12 px-6 bg-[#342419]" type="submit">
            {address ? <><Mail />メールアプリを開く</> : <><Copy />文面をコピー</>}
          </Button>
          <div className="mt-3 text-sm" role="status">{notice}</div>
        </form>
      </div>
    </section>
  )
}
