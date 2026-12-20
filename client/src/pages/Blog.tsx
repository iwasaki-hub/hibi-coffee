import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { posts } from '../posts'

export default function Blog() {
  return (
    <section className="subpage">
      <title>ブログ | Hibi Coffee</title>
      <span className="eyebrow">ブログ</span>
      <h1>Blog</h1>
      <div className="lists">
        {posts.map(post => (
          <a className="post" key={post.slug} href={'/blog/' + post.slug}>
            <img src={post.image} alt="" />
            <small>{post.date} / {post.category}</small>
            <h2>{post.title} <ArrowUpRight /></h2>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Article({ post }: { post: typeof posts[number] }) {
  return (
    <article className="subpage article">
      <title>{post.title + ' | Hibi Coffee'}</title>
      <small>{post.date} / {post.category}</small>
      <h1>{post.title}</h1>
      <img src={post.image} alt="" />
      {post.body.map((line, index) => <p className="whitespace-pre-wrap" key={index}>{line}</p>)}
      <a href="/blog"><ArrowLeft /> ブログ一覧へ</a>
    </article>
  )
}

