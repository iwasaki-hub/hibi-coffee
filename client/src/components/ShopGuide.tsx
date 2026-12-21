import { ChevronRight } from 'lucide-react'
import './ShopGuide.css'

const links = [
  { title: '営業時間・アクセス', href: '#visit', image: '/shop.png' },
  { title: 'コーヒーを選ぶ', href: '#coffee', image: '/menu/hibi-blend.jpg' },
  { title: '焼き菓子とパン', href: '#bakery', image: '/menu/croissant.jpg' },
  { title: 'お店のブログ', href: '/blog', image: '/latte.png' },
  { title: 'よくあるご質問', href: '/help', image: '/menu/cheesecake.jpg' },
  { title: 'お問い合わせ', href: '/contact', image: '/menu/cold-brew.jpg' },
]

export default function ShopGuide() {
  return (
    <section className="shop-guide" aria-labelledby="guide-title">
      <div className="wrap">
        <h2 id="guide-title">Hibi Coffee のお店・サービスを知る</h2>
        <ul>
          {links.map(({ title, href, image }) => (
            <li key={href}>
              <a href={href}>
                <img src={image} alt="" loading="lazy" />
                <span>{title}<ChevronRight aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
