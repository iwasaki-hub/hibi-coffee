import { ArrowUpRight, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

type StatusProps = {
  status: string
  result?: { time: Date; duration: number | null }
  onRetry: () => void
}

export default function Status({ status, result, onRetry }: StatusProps) {
  return (
    <section className="info-page">
      <title>接続状況 | Hibi Coffee</title>
      <h1>接続状況</h1>
      <dl className="divide-y border-b">
        <div><dt>サーバー</dt><dd>{status}</dd></div>
        <div><dt>応答時間</dt><dd>{result?.duration != null ? result.duration + ' ms' : '—'}</dd></div>
        <div><dt>最終確認</dt><dd>{result?.time.toLocaleTimeString('ja-JP') ?? '—'}</dd></div>
      </dl>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Button className="h-11 rounded-full px-5" disabled={!result} onClick={onRetry}>
          <RefreshCw aria-hidden="true" className={!result ? 'motion-safe:animate-spin' : undefined} />
          {result ? '接続を再確認' : '確認中…'}
        </Button>
        <Link to="/help">接続できないときは <ArrowUpRight size={17} /></Link>
      </div>
    </section>
  )
}
