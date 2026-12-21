import { Clock, Coffee, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import './Header.css'

const links = [
  { href: '/#story', label: '私たちについて' },
  { href: '/#menu', label: 'メニュー' },
  { href: '/#visit', label: '営業時間・アクセス' },
  { href: '/blog', label: 'ブログ' },
  { href: '/company', label: '会社情報' },
  { href: '/contact', label: 'お問い合わせ' },
]

export default function Header() {
  const { isAdmin } = useUser()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const closeMenu = () => setOpen(false)
    window.addEventListener('scroll', closeMenu, { passive: true })
    return () => window.removeEventListener('scroll', closeMenu)
  }, [open])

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
        {links.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        {isAdmin && <Link to="/lp-admin" className="admin-link">管理画面</Link>}
      </nav>
    </header>
  )
}



