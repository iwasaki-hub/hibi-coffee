const samples = [
  {
    slug: 'morning-latte', date: '2026.12.12', category: 'Coffee', image: '/latte.png',
    title: '朝のラテに、ひと口のクロワッサン',
    body: [
      '開店前のカウンターで、焼き上がったばかりのクロワッサンを半分に割ります。パリッとした表面から、バターの香りと湯気がふわっと立ち上がります。',
      '合わせるのは、日々のブレンドで淹れたカフェラテ。最初のひと口はラテだけで、次はパンをかじったあとに。ミルクの奥に隠れていた、ローストナッツのような香ばしさが顔を出します。',
      '少し時間のある朝は、最後のひと口までゆっくりと。ラテがぬるくなる頃の、丸い甘みも好きです。',
    ],
  },
  {
    slug: 'window-seat', date: '2026.11.21', category: 'Shop', image: '/shop.png',
    title: '窓辺の席から、清澄の朝を眺めて',
    body: [
      '八時に扉を開けるとき、真っ先に陽が差すのは窓際のカウンターです。木目の上で街路樹の影が揺れ、風の強さまでわかります。',
      'ここに座ると、店の奥から豆を挽く音が聞こえます。通勤の自転車が何台か通り過ぎる頃、目の前に一杯のコーヒーが届きます。',
      '読みかけの本を開く日も、ただ外を眺める日も。散歩の途中にひと息つきたくなったら、窓辺の席をのぞいてみてください。',
    ],
  },
]

export type Post = (typeof samples)[number]
const storageKey = 'hibi.blog.v1'

function readPosts(): Post[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (Array.isArray(data) && data.length && data.every(post =>
      post && typeof post.slug === 'string' && /^[a-z0-9-]+$/.test(post.slug) &&
      typeof post.title === 'string' && typeof post.date === 'string' &&
      typeof post.category === 'string' && ['/latte.png', '/shop.png'].includes(post.image) &&
      Array.isArray(post.body) && post.body.every((line: unknown) => typeof line === 'string')
    )) return data
  } catch {
    // The public blog remains readable when browser storage is blocked.
  }
  return samples
}

export const posts = readPosts()

export function savePost(post: Post) {
  const current = readPosts()
  const next = current.some(item => item.slug === post.slug)
    ? current.map(item => item.slug === post.slug ? post : item)
    : [post, ...current]
  localStorage.setItem(storageKey, JSON.stringify(next))
}
