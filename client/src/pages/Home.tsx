import { ArrowDown, ArrowRight, ArrowUpRight, Clock, Coffee, Croissant, MapPin } from 'lucide-react'
import { posts } from '../posts'
import { Button } from '@/components/ui/button'
import { Story } from './About'
import ShopGuide from '../components/ShopGuide'
import FallingBrand from '../components/FallingBrand'

import { menu } from '../menu'

export default function Home() {
  return (
    <>
      <title>Hibi Coffee | 清澄白河の自家焙煎コーヒー</title>
      <section className="hero">
        <img src="/latte.png" alt="木のテーブルに置いたカフェラテとクロワッサン" fetchPriority="high" />
        <div>
          <FallingBrand />
          <h1>Coffee for<br /><em>every day.</em></h1>
          <p>日々に寄り添う、自家焙煎の一杯。</p>
          <Button asChild className="rounded-full">
            <a href="#menu">メニューを見る <ArrowDown size={18} /></a>
          </Button>
        </div>
      </section>
      <section id="news" className="wrap" aria-labelledby="news-title">
        <h2 id="news-title">News <span>お知らせ</span></h2>
        <ul>
          {posts.slice(0, 3).map(post => (
            <li key={post.slug}>
              <a className="news-item" href={'/blog/' + post.slug}>
                <time dateTime={post.date.replaceAll('.', '-')}>{post.date}</time>
                <span>{post.category}</span>
                <strong>{post.title}</strong>
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a className="news-all" href="/blog">ブログ一覧を見る <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
      <ShopGuide />
      <Story />
      <section id="menu" className="wrap">
        <h2>Menu</h2>
        <div className="lists">
          {menu.map(({ category, items }) => (
            <div key={category} id={category.toLowerCase()}>
              <h3>
                {category === 'Coffee' ? <Coffee aria-hidden="true" /> : <Croissant aria-hidden="true" />}
                {category}
              </h3>
              <ul>{items.map(item => (
                <li key={item.slug}>
                  <a className="menu-item" href={'/menu/' + item.slug}>
                    <span>{item.name}</span>
                    <span>¥{item.price}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}</ul>
            </div>
          ))}
        </div>
        <small>価格はすべて税込です。</small>
      </section>
      <section id="visit">
        <div className="wrap lists">
          <h2>Visit us</h2>
          <div>
            <h3>Hibi Coffee 清澄白河</h3>
            <p><Clock /> 8:00 – 18:00（水曜定休）</p>
            <p><MapPin /> 東京都江東区清澄・清澄白河駅から徒歩5分</p>
          </div>
        </div>
      </section>
    </>
  )
}

