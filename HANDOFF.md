# Hibi Coffee 開発引き継ぎ

最終更新 2026-12-26（日本時間）｜確認したコミット f7d0639（main）

## 再開時の要点

架空のコーヒーショップのサイト。Vercel で公開しているのは client のみ。管理画面は認証のないデモで、記事はブラウザ内に保存する。オーナー認証とブログ API は未実装。

作業前に `git status --short --branch` と対象コードを確認し、未追跡のソースや画像も既存の成果物として扱う。再開用の文例は [NEXT_PROMPT.md](./NEXT_PROMPT.md) を参照する。

| 確認したいこと | 開発環境での確認先 | 確認できる範囲 |
| --- | --- | --- |
| 記事の管理 | [管理画面入口](http://localhost:5173/lp-admin) からデモを開始 | /lp-admin/dashboard から /lp-admin/blog へ移動 |
| HTTP の疎通 | [React の状態画面](http://localhost:5173/status) または [Express の JSON](http://127.0.0.1:3000/) | GET / が {"status":"ok"} を返す。DB 未接続でも応答する |
| Express が保持する接続状態 | [Express の稼働状況](http://127.0.0.1:3000/dashboard) | 手動更新時の Mongoose の readyState。DB への問い合わせは行わない |
| Atlas への接続 | `npm --prefix server run db:check` | 別プロセスから DB に ping を送る |

## 本番公開

2026-12-20 に GitHub iwasaki-hub/hibi-coffee の main を Vercel の hibi-coffee に連携。client のみを [本番サイト](https://hibi-coffee-rho.vercel.app/) に自動デプロイする。client/vercel.json で React Router の直接アクセスに対応。Express は未公開。/lp-admin は公開状態の localStorage デモで認証なし。

コミット d643416 で client の lint・build 成功。本番の /、/menu/hibi-blend、/blog、/lp-admin を幅375pxと1280pxで直接開き、HTTP 200・画面表示・横はみ出しなしを確認。投稿保存は未実施。

## 起動と確認

開発時の Vite は全ネットワークインターフェースで待ち受ける。信頼できるネットワークで使用し、同じ Wi-Fi の端末からは起動ログの Network に表示される Wi-Fi 側の URL を開く。preview は localhost 限定。Express の公開範囲は変更なし。client の lint・build 成功。開発PCで Wi-Fi 側の URL を幅375px・1280pxで開き、ホームの8品を確認。別端末からの通信は未検証。

リポジトリ直下で `npm run dev` を実行すると、concurrently が Vite と Express を一括起動する。ログは client と server で区別される。別環境ではルート、client、server の各ディレクトリで先に `npm ci` を実行する。

一括起動で Vite の HTTP 200 と Express の status ok を確認。テスト端末では Ctrl+C の終了を確認できず、検証用プロセスを個別に停止した。片方が既に起動中の場合は以下の個別起動を使う。

~~~powershell
npm --prefix server run dev
npm --prefix client run dev
~~~

個別起動はリポジトリ直下で別々のターミナルを使う。

- [ホーム](http://localhost:5173/) と [管理画面入口](http://localhost:5173/lp-admin) を確認。既に起動中なら再利用する。Vite が別ポートを選ぶと CORS の許可元と一致しない場合がある。
- Express は 127.0.0.1 のみで待ち受ける。client の VITE_API_URL の既定値は http://127.0.0.1:3000。別端末で開くと、その端末自身を参照する。
- DBはルートから npm --prefix server run db:check で別途確認。前回は MongoDB Atlas の Web Projects / WebCluster への ping 成功。サーバー起動時にも接続結果が表示される。ログ共有時はDB名とユーザー名を伏せる。
- server/.env は設定済み。既存ファイルを .env.example で上書きしない。設定項目は PORT、CLIENT_ORIGINS、MONGODB_URI、MONGODB_DB、MONGODB_DB_USERNAME、MONGODB_DB_USER_PASSWORD。実値は資料や Git に残さない。client の VITE_ 変数はブラウザに公開される。
- 環境変数を変更したら対象の開発サーバーを再起動する。

## 実装マップ

| 場所 | 内容 |
| --- | --- |
| client/src/App.tsx、main.tsx | React Router、共通レイアウト、スクロール演出、ハッシュ位置の復元、HTTP疎通確認 |
| client/src/components/Header.tsx、Header.css | 固定ヘッダー。幅1260px以下は右寄せメニュー。ページスクロールや Escape で閉じ、メニュー内スクロールでは維持 |
| client/src/components/Footer.tsx | 共通フッター。Instagram・X・Facebook・LINE は各サービスのトップページを仮設定。店舗 URL 確定後に socialLinks を更新 |
| client/src/components/FallingBrand.tsx、ShopGuide.tsx | ホーム冒頭の豆と店名の演出（Matter.js）、お知らせと Our story の間の写真リンク6件 |
| client/src/pages/Home.tsx | / の写真、#news 新着3件、#story、#menu、#visit |
| client/src/menu.ts、pages/MenuDetail.tsx | Coffee 4品、Bakery 4品。/menu/各slug に税込価格、商品説明、ペアリング、一覧への戻りリンク |
| client/public/ | latte.png、shop.png、menu/各slug.jpg 8枚。生成画像。詳細写真は正方形 |
| client/src/posts.ts、pages/Blog.tsx | /blog 一覧と /blog/各slug の詳細。サンプル2件。記事ごとのルートは App.tsx で生成 |
| client/src/pages/admin/ | AdminLayout、Login（/lp-admin）、Dashboard（/lp-admin/dashboard）、BlogEditor（/lp-admin/blog） |
| client/src/pages/Contact.tsx | /contact は標準で文面コピー。VITE_CONTACT_EMAIL 設定時はメールアプリ起動。サーバー送信・保存なし |
| その他 | /about、/company、/help、404。/status は直打ち用で公開ナビから削除済み |
| server/views/dashboard.ejs、server/public/dashboard.css | Express の /dashboard。CSS は /assets から配信。応答は no-store |
| server/server.js、server/config/db.js | Express 5、CORS、Morgan、dotenv、Mongoose。DB接続ログと ping。業務API・モデル・認証は未実装 |

React + TypeScript + Vite、Tailwind CSS v4、shadcn/ui、Lucide React を使用。共通CSSは client/src/index.css と App.css。アイボリーとブラウン、英字セリフ体、自然光の写真、控えめなモーションを維持。店名・所在地・営業時間・価格・会社情報はデモ用。

## 保存と認証の注意点

- main.tsx の UserProvider が公開サイトと管理画面でユーザー情報を共有する。ログイン欄は無効。デモ ID だけを sessionStorage（hibi.admin.demo.v1）に保持し、ログアウトでタブの ID と Context のユーザーを消去して /lp-admin に戻る。管理者だけに表示するヘッダーリンクや noindex にアクセス制御の効果はない。
- /lp-admin は現時点ではログイン不要のUIデモ。投稿データは同一ブラウザ・同一オリジンの localStorage（hibi.blog.v1）だけに保存。別端末やAtlasには反映されない。動作確認には分離したブラウザ環境を使う。
- posts.ts は初期読み込み時に記事を取得。新規は先頭、編集は元の順番。保存後のページ再読み込みで反映。API移行時はホーム・一覧・詳細・編集が同じデータを参照するようにする。既存のローカル記事を無断で削除・一括移行しない。
- bcryptjs、jsonwebtoken、helmet は導入済み。認証や保護はまだ有効化していない。

## 次回の候補

ユーザーの将来構想は /lp-admin でオーナーがログインし、ブログを編集できるようにすること。以下は提案で、着手範囲は次回決める。

1. オーナー認証と管理画面の保護。ログイン入口を /lp-admin に残し、既存エディターを再利用する。未認証の更新をサーバー側でも拒否する。
2. ブログのモデルとAPI。公開記事の取得とオーナー専用の作成・編集を分ける。ローカル記事をどう扱うか決めてから切り替える。
3. 必要に応じて画像アップロード、お問い合わせ送信を追加する。

## 検証

2026-12-26 は引き継ぎ文書のみ更新。server/server.js と server/config/db.js の構文確認に成功。以下は過去の検証記録で、今回は再実行していない。

- client の lint・build に成功。375px・1280px で全8品の詳細写真、固定ヘッダー、フッター、デモ開始・再読み込み・ログアウト後の転送を確認。
- 375px・844px でナビの開閉、375px・768px・1280px で写真リンクの1列・2列・3列表示、320px で動きを減らす設定時の静止表示を確認。
- Express の稼働状況画面で接続状態5通りの描画、375px・1280px で更新時刻の変化、JSON リンク、横はみ出しなしを確認。当時の DB は接続済み。

server の npm test はダミーで、自動テストは未整備。手動で実行する検証コマンドは以下のとおり。

~~~powershell
npm --prefix client run lint
npm --prefix client run build
node --check server/server.js
node --check server/config/db.js
~~~

回帰確認はホームからメニュー詳細と一覧への復帰、モバイルナビ、テスト用投稿から新着・一覧・詳細への反映を優先する。
