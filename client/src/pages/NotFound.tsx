import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <title>ページが見つかりません | Hibi Coffee</title>
      <h1>404</h1>
      <p>ページが見つかりませんでした。</p>
      <Link to="/">ホームに戻る</Link>
    </>
  )
}
