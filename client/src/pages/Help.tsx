import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

const questions = [
  ['営業時間と定休日は？', '朝8時から夕方6時まで営業しています。毎週水曜日はお休みです。'],
  ['最寄り駅はどこですか？', '清澄白河駅から歩いて5分ほどです。'],
  ['メニューの価格は税込ですか？', 'はい。ドリンクも焼き菓子も税込価格で表示しています。'],
]

export default function Help() {
  return (
    <section className="info-page">
      <title>ヘルプ | Hibi Coffee</title>
      <h1>ヘルプ</h1>
      {questions.map(([question, answer]) => (
        <details key={question} className="group border-b">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold">
            {question}
            <Plus className="size-5 shrink-0 group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
      <Link className="mt-5" to="/contact">お問い合わせ <ArrowRight size={17} /></Link>
    </section>
  )
}

