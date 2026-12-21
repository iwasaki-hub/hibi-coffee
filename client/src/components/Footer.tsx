import { siFacebook, siInstagram, siLine, siX } from 'simple-icons'
import './Footer.css'

// 店舗のプロフィールが決まるまでは各サービスのトップページにリンクする。
const socialLinks = [
  { icon: siInstagram, href: 'https://www.instagram.com/' },
  { icon: siX, href: 'https://x.com/' },
  { icon: siFacebook, href: 'https://www.facebook.com/' },
  { icon: siLine, href: 'https://line.me/ja/' },
]

export default function Footer() {
  return (
    <footer>
      <a href="/">© Hibi Coffee</a>
      <small>架空の店舗を紹介するデモサイトです。</small>
      <a href="/blog">ブログ</a>
      <a href="/company">会社情報</a>
      <a href="/contact">お問い合わせ</a>
      <a href="/help">ヘルプ</a>
      <nav className="footer-social" aria-label="SNS">
        {socialLinks.map(({ icon, href }) => (
          <a key={icon.slug} href={href} target="_blank" rel="noopener noreferrer"
            aria-label={icon.title + '（新しいタブで開く）'} title={icon.title}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={icon.path} />
            </svg>
          </a>
        ))}
      </nav>
    </footer>
  )
}
