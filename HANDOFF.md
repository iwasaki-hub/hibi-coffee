# Hibi Coffee 開発引き継ぎ

最終更新 2026-12-20（日本時間）

架空のコーヒーショップのLP。直近の作業は全8品のメニュー詳細への写真追加。次回は [Codex用プロンプト](./NEXT_PROMPT.md) を使って再開できる。

**重要**　初回コミットは main ブランチに作成。作成時点ではリモート未登録。既存ファイルを上書きする前に内容を確認する。Git の差分だけでは現在の実装全体を把握できない。

## 起動と確認

リポジトリ直下で PowerShell を2つ開く。依存関係は導入済み。別環境で復元する場合は、先に各ディレクトリで npm ci を実行する。ルートに一括起動コマンドはない。

**ターミナル1 — Express**

~~~powershell
cd server
npm run dev
~~~

**ターミナル2 — Vite**

~~~powershell
cd client
npm run dev
~~~

- [ホーム](http://localhost:5173/) と [投稿画面](http://localhost:5173/lp-admin) を確認。既に起動中なら再利用する。Vite が別ポートを選ぶと CORS の許可元と一致しない場合がある。
- [Express](http://127.0.0.1:3000/) の GET / は {"status":"ok"} を返す。DB未接続でも応答する。/status もこのHTTP疎通だけを表示する。
- DBはルートから npm --prefix server run db:check で別途確認。前回は MongoDB Atlas の Web Projects / WebCluster への ping 成功。サーバー起動時にも接続結果が表示される。ログ共有時はDB名とユーザー名を伏せる。
- server/.env は設定済み。既存ファイルを .env.example で上書きしない。設定項目は PORT、CLIENT_ORIGINS、MONGODB_URI、MONGODB_DB、MONGODB_DB_USERNAME、MONGODB_DB_USER_PASSWORD。実値は資料や Git に残さない。client の VITE_ 変数はブラウザに公開される。
- 環境変数を変更したら対象の開発サーバーを再起動する。

## 実装マップ

| 場所 | 内容 |
| --- | --- |
| client/src/App.tsx、main.tsx | React Router、共通レイアウト、スクロール演出、ハッシュ位置の復元、HTTP疎通確認 |
| client/src/components/Header.tsx、Header.css | アイコン付きナビ、モバイルメニュー、ブログ投稿へのリンク |
| client/src/pages/Home.tsx | / の写真、#news 新着3件、#story、#menu、#visit |
| client/src/menu.ts、pages/MenuDetail.tsx | Coffee 4品、Bakery 4品。/menu/各slug に税込価格、商品説明、ペアリング、一覧への戻りリンク |
| client/public/ | latte.png、shop.png、menu/各slug.jpg 8枚。生成画像。詳細写真は正方形 |
| client/src/posts.ts、pages/Blog.tsx | /blog 一覧と /blog/各slug の詳細。サンプル2件。記事ごとのルートは App.tsx で生成 |
| client/src/pages/BlogAdmin.tsx | /lp-admin で新規作成、編集、カテゴリ、写真2択、プレビュー、保存 |
| client/src/pages/Contact.tsx | /contact は標準で文面コピー。VITE_CONTACT_EMAIL 設定時はメールアプリ起動。サーバー送信・保存なし |
| その他 | /about、/company、/help、404。/status は直打ち用で公開ナビから削除済み |
| server/server.js、server/config/db.js | Express 5、CORS、Morgan、dotenv、Mongoose。DB接続ログと ping。業務API・モデル・認証は未実装 |

React + TypeScript + Vite、Tailwind CSS v4、shadcn/ui、Lucide React を使用。共通CSSは client/src/index.css と App.css。アイボリーとブラウン、英字セリフ体、自然光の写真、控えめなモーションを維持。店名・所在地・営業時間・価格・会社情報はデモ用。

## 保存と認証の注意点

- /lp-admin は現時点ではログイン不要のUIデモ。投稿データは同一ブラウザ・同一オリジンの localStorage（hibi.blog.v1）だけに保存。別端末やAtlasには反映されない。動作確認には分離したブラウザ環境を使う。
- posts.ts は初期読み込み時に記事を取得。新規は先頭、編集は元の順番。保存後のページ再読み込みで反映。API移行時はホーム・一覧・詳細・編集が同じデータを参照するようにする。既存のローカル記事を無断で削除・一括移行しない。
- bcryptjs、jsonwebtoken、helmet は導入済み。認証や保護はまだ有効化していない。

## 次回の候補

ユーザーの将来構想は /lp-admin でオーナーがログインし、ブログを編集できるようにすること。以下は提案で、着手範囲は次回決める。

1. オーナー認証と管理画面の保護。ログイン入口を /lp-admin に残し、既存エディターを再利用する。未認証の更新をサーバー側でも拒否する。
2. ブログのモデルとAPI。公開記事の取得とオーナー専用の作成・編集を分ける。ローカル記事をどう扱うか決めてから切り替える。
3. 必要に応じて画像アップロード、お問い合わせ送信を追加する。

## 検証

直近の変更後に以下のフロントエンド検証は成功。全8品の詳細で画像読み込み・正方形表示・横はみ出しなしを幅375pxと1280pxで確認した。server の npm test は初期のダミーで、自動テストは未整備。

~~~powershell
npm --prefix client run lint
npm --prefix client run build
node --check server/server.js
node --check server/config/db.js
~~~

回帰確認はホームからメニュー詳細と一覧への復帰、モバイルナビ、テスト用投稿から新着・一覧・詳細への反映を優先する。
