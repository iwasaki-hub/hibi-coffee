import { ArrowLeft, ArrowRight } from 'lucide-react'
import { menuItems } from '../menu'

export default function MenuDetail({ item }: { item: typeof menuItems[number] }) {
  const pairing = menuItems.find(other => other.slug === item.pair)
  return (
    <article className="subpage menu-detail">
      <title>{item.name + ' | Hibi Coffee'}</title>
      <a href="/#menu"><ArrowLeft size={17} /> メニューに戻る</a>
      <div className="product-layout">
        <img
          src={'/menu/' + item.slug + '.jpg'}
          alt={item.name}
          width={1254}
          height={1254}
          fetchPriority="high"
        />
        <div>
          <div className="eyebrow">Menu / {item.category}</div>
          <h1>{item.english}</h1>
          <div className="product-line">
            <h2>{item.name}</h2>
            <span>¥{item.price} <small>税込</small></span>
          </div>
          <p>{item.description}</p>
          {pairing && (
            <a className="pairing" href={'/menu/' + pairing.slug}>
              <span><small>おすすめの組み合わせ</small>{pairing.name}</span>
              <ArrowRight size={20} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
