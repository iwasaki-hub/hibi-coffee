import { useState } from 'react'
import { ArrowUpRight, Eye, PenLine, Plus, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { posts, savePost, type Post } from '../../posts'
import './BlogEditor.css'

function newPost(): Post {
  return {
    slug: '', title: '', body: [], category: 'Coffee', image: '/latte.png',
    date: new Date().toLocaleDateString('sv-SE').replaceAll('-', '.'),
  }
}

export default function BlogEditor() {
  const [draft, setDraft] = useState(newPost)
  const [preview, setPreview] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState('')

  function select(post: Post) {
    if (dirty && !window.confirm('保存していない変更を破棄しますか？')) return
    setDraft(post)
    setDirty(false)
    setPreview(false)
    setError('')
  }

  function update(change: Partial<Post>) {
    setDraft({ ...draft, ...change })
    setDirty(true)
    setError('')
  }

  function save() {
    if (!draft.title.trim() || !draft.body.join('').trim()) {
      setError('タイトルと本文を入力してください。')
      setPreview(false)
      return
    }
    const slug = draft.slug || 'post-' + Date.now()
    try {
      savePost({ ...draft, slug, title: draft.title.trim() })
    } catch {
      setError('保存できませんでした。ブラウザの保存設定と空き容量をご確認ください。')
      return
    }
    window.location.assign('/blog/' + slug)
  }

  return (
    <section className="editor">
      <title>ブログ投稿 | Hibi Coffee</title>
      <div className="editor-top">
        <h1>ブログ投稿</h1>
        <a href="/blog">ブログを見る <ArrowUpRight size={16} /></a>
      </div>
      <p>オーナー向けのデモです。保存した記事はこのブラウザのブログにのみ反映されます。</p>
      <div className="editor-grid">
        <aside>
          <Button variant="outline" className="w-full h-11" onClick={() => select(newPost())}><Plus />新規投稿</Button>
          <h2>記事一覧</h2>
          {posts.map(post => (
            <button className="edit-item" type="button" key={post.slug} aria-pressed={draft.slug === post.slug} onClick={() => select(post)}>
              <img src={post.image} alt="" />
              <span><small>{post.date}</small>{post.title}</span>
            </button>
          ))}
        </aside>
        <form onSubmit={event => { event.preventDefault(); save() }}>
          <div className="editor-top">
            <h2>{preview ? 'プレビュー' : draft.slug ? '記事を編集' : '新しい記事'}</h2>
            <Button type="button" variant="ghost" onClick={() => setPreview(!preview)}>
              {preview ? <><PenLine />編集に戻る</> : <><Eye />プレビュー</>}
            </Button>
          </div>
          {preview ? (
            <article className="draft-preview">
              <small>{draft.date} / {draft.category}</small>
              <h3>{draft.title || '無題'}</h3>
              <img src={draft.image} alt="" />
              <p>{draft.body.join('\n\n')}</p>
            </article>
          ) : (
            <>
              <label>タイトル<input required maxLength={120} value={draft.title} placeholder="記事のタイトル" onChange={event => update({ title: event.target.value })} /></label>
              <div className="editor-fields">
                <label>カテゴリー<select value={draft.category} onChange={event => update({ category: event.target.value })}>
                  {['Coffee', 'Shop', 'Bakery', 'News'].map(name => <option key={name}>{name}</option>)}
                </select></label>
                <label>カバー写真<select value={draft.image} onChange={event => update({ image: event.target.value })}>
                  <option value="/latte.png">カフェラテ</option>
                  <option value="/shop.png">店内</option>
                </select></label>
              </div>
              <label>本文<textarea required rows={9} placeholder="ここに本文を入力してください" value={draft.body.join('\n\n')} onChange={event => update({ body: event.target.value.split('\n\n') })} /></label>
            </>
          )}
          <div role="alert">{error}</div>
          <Button className="rounded-full h-11 px-6 bg-[#342419]" type="submit"><Save />{draft.slug ? '変更を保存' : '記事を保存'}</Button>
        </form>
      </div>
    </section>
  )
}
