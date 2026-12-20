import { Bean, BookOpen, Building2, Clock, Coffee, Mail, MapPin, Menu, NotebookPen, PenLine, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const links = [
  { href: '/#story', label: '私たちについて', icon: Bean },
  { href: '/#menu', label: 'メニュー', icon: BookOpen },
  { href: '/#visit', label: '営業時間・アクセス', icon: MapPin },
  { href: '/blog', label: 'ブログ', icon: NotebookPen },
  { href: '/company', label: '会社情報', icon: Building2 },
  { href: '/contact', label: 'お問い合わせ', icon: Mail },
  { href: '/lp-admin', label: 'ブログ投稿', icon: PenLine },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <Coffee size={30} strokeWidth={1.6} />
        Hibi Coffee
      </Link>
      <a className="visit-link" href="/#visit" onClick={() => setOpen(false)}>
        <Clock size={17} strokeWidth={1.5} aria-hidden="true" /> 8:00 — 18:00
      </a>
      <Button
        variant="ghost"
        size="icon"
        className="menu-toggle"
        ref={toggle}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </Button>
      <nav id="site-nav" aria-label="メイン" onClick={() => setOpen(false)}>
        {links.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href}>
            <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}



