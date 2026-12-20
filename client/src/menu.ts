export const menu = [
  { category: 'Coffee', items: [
    { slug: 'hibi-blend', name: '日々のブレンド', price: 550, english: 'Hibi Blend', description: 'ローストナッツの香ばしさと、冷めるにつれて広がるやわらかな甘み。朝の一杯におすすめの定番ブレンドです。', pair: 'banana-bread' },
    { slug: 'single-origin', name: 'シングルオリジン', price: 650, english: 'Single Origin', description: 'ひとつの産地から届いた豆をハンドドリップで。季節ごとに豆が替わりますので、今日の香りや味わいはスタッフにお尋ねください。', pair: 'scone' },
    { slug: 'latte', name: 'カフェラテ', price: 620, english: 'Caffè Latte', description: '日々のブレンドで抽出したエスプレッソに、きめ細かなスチームミルクを注ぎます。ミルクの甘みのあとに、ほろ苦さが残ります。', pair: 'croissant' },
    { slug: 'cold-brew', name: '水出しコーヒー', price: 600, english: 'Cold Brew', description: '冷たい水で一晩かけて抽出しました。まろやかな口当たりとすっきりした後味を、まずはブラックでお楽しみください。', pair: 'cheesecake' },
  ] },
  { category: 'Bakery', items: [
    { slug: 'croissant', name: 'バタークロワッサン', price: 380, english: 'Butter Croissant', description: '幾重にも折り込んだ生地を朝の厨房で焼き上げます。さくっと軽い表面と、内側のしっとりした層の違いをお楽しみください。', pair: 'latte' },
    { slug: 'scone', name: '全粒粉のスコーン', price: 350, english: 'Whole Wheat Scone', description: '全粒粉の香ばしさを生かして、甘さを控えめに仕上げました。ほろりと崩れる生地をひと口ずつ、温かいコーヒーと一緒に。', pair: 'single-origin' },
    { slug: 'banana-bread', name: 'バナナブレッド', price: 450, english: 'Banana Bread', description: '完熟バナナをたっぷりと練り込んだ、しっとりした焼き菓子。こんがり焼けた端の香ばしさが、ブレンドの風味によく合います。', pair: 'hibi-blend' },
    { slug: 'cheesecake', name: 'ベイクドチーズケーキ', price: 580, english: 'Baked Cheesecake', description: 'じっくり焼き上げた濃厚なチーズケーキ。なめらかな口どけとほのかな酸味に、冷たいコーヒーがよく合います。', pair: 'cold-brew' },
  ] },
]

export const menuItems = menu.flatMap(({ category, items }) =>
  items.map(item => ({ ...item, category }))
)
