import { ArrowUpRight } from 'lucide-react'

export default function Company() {
  return (
    <section className="subpage company">
      <title>会社情報 | Hibi Coffee</title>
      <span className="eyebrow">会社情報</span>
      <h1>Company</h1>
      <div className="lists">
        <img src="/shop.png" alt="清澄白河店の木のカウンター席" />
        <div>
          <h2>株式会社 日々珈琲</h2>
          <p>清澄白河で豆を焙煎し、店内の小さな厨房で毎朝パンを焼く。私たちは、そんな一日の始まりを大切にしています。</p>
          <dl>
            <div><dt>設立</dt><dd>2021年4月</dd></div>
            <div><dt>所在地</dt><dd>東京都江東区清澄</dd></div>
            <div><dt>事業内容</dt><dd>喫茶店の運営・コーヒー豆の焙煎販売</dd></div>
          </dl>
          <a href="/contact">お問い合わせ <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  )
}
