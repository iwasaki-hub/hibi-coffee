# Hibi Coffee 開発引き継ぎ

最終更新 2026-12-22（日本時間）

Express に [EJS の稼働状況画面](http://127.0.0.1:3000/dashboard) を追加。server/views/dashboard.ejs と server/public/dashboard.css を使用。手動更新時に Mongoose の readyState を参照し、DB の ping や読み書きは行わない。GET / は従来どおり JSON。server/server.js の構文、5状態のテンプレート描画、375px・1280pxで更新時刻の変化、横はみ出しなし、JSON リンクを確認。動作確認時は MongoDB 接続済み。

公開ヘッダーを画面上部に固定。ページスクロールでハンバーガーメニューを閉じ、メニュー内のスクロールでは維持する。375px・844pxで閉じる動作と再展開、1280pxを含む各幅でヘッダー固定とメニュー見出しへの移動を確認。client の lint・build 成功。

client に matter-js と開発用の @types/matter-js を追加。ホームの FallingBrand.tsx で線画の豆を一粒だけ落とし、斜体の「hibi coffee」と細いラインを順に表示。375px・1280pxで表示と動作、320pxで動きを減らす設定時の静止表示、各幅でメニュー遷移を確認。client の lint・build 成功。

公開フッターに simple-icons の Instagram・X・Facebook・LINE を追加。店舗URL未指定のため client/src/components/Footer.tsx の socialLinks は各サービスのトップページを仮設定。375px・1280pxでアイコン描画、リンク先設定、Tab移動、横はみ出しなしを確認。client の lint・build 成功。

ホームのお知らせと Our story の間に ShopGuide.tsx と ShopGuide.css を追加。既存写真の6枚のカードから店舗情報、Coffee、Bakery、ブログ、ヘルプ、お問い合わせへ移動できる。375px・768px・1280pxで1列・2列・3列の表示、写真読み込み、横はみ出しなしを確認。6リンクと client の lint・build を確認済み。

ダッシュボードの「ログアウト」は useUser().logout() で現在のタブのデモIDと Context のユーザーを消去し、/lp-admin に戻る。履歴キャッシュ復元時も状態を同期。375px・1280pxでログアウト後の戻る操作、再読み込み、ダッシュボード直アクセス、公開ヘッダーの管理リンク非表示を確認。client の lint・build 成功。

main.tsx の UserProvider で公開サイトと管理画面のユーザー情報を共有。useUser() の isAdmin（role が admin）の場合だけヘッダーに「管理画面」を表示。管理画面は専用レイアウトと noindex を使用。ログイン欄は無効で、sessionStorage の hibi.admin.demo.v1 にデモIDだけを保持。実際の認証・サーバー側の権限確認は未実装。

375px・1280pxでデモ前後のボタン非表示、デモ中の再読み込み後の表示、/lp-admin 経由のダッシュボード遷移を確認。client の lint・build 成功。

client の lint・build 成功。隔離ブラウザで375px・1280pxのデモ開始、編集画面の再読み込みと名前表示、終了時のデモID削除、直アクセス時の転送、記事ストレージに変更がないことを確認。

架空のコーヒーショップのLP。共通フッターを App.tsx から client/src/components/Footer.tsx に分離。既存のCSSとリンクを維持。client の lint・build 成功。375px・1280px でホームのフッターからブログへの遷移、リンク5件、横はみ出しなしを確認。

**重要**　初回コミットは main ブランチに作成。作成時点ではリモート未登録。既存ファイルを上書きする前に内容を確認する。Git の差分だけでは現在の実装全体を把握できない。

## 本番公開

2026-12-20 に GitHub iwasaki-hub/hibi-coffee の main を Vercel の hibi-coffee に連携。client のみを [本番サイト](https://hibi-coffee-rho.vercel.app/) に自動デプロイする。client/vercel.json で React Router の直接アクセスに対応。Express は未公開。/lp-admin は公開状態の localStorage デモで認証なし。

コミット d643416 で client の lint・build 成功。本番の /、/menu/hibi-blend、/blog、/lp-admin を幅375pxと1280pxで直接開き、HTTP 200・画面表示・横はみ出しなしを確認。投稿保存は未実施。

## 起動と確認

開発時の Vite は全ネットワークインターフェースで待ち受ける。信頼できるネットワークで使用し、同じ Wi-Fi の端末からは起動ログの Network に表示される Wi-Fi 側の URL を開く。preview は localhost 限定。Express の公開範囲は変更なし。client の lint・build 成功。開発PCで Wi-Fi 側の URL を幅375px・1280pxで開き、ホームの8品を確認。別端末からの通信は未検証。

リポジトリ直下で `npm run dev` を実行すると、concurrently が Vite と Express を一括起動する。ログは client と server で区別される。別環境ではルート、client、server の各ディレクトリで先に `npm ci` を実行する。

一括起動で Vite の HTTP 200 と Express の status ok を確認。テスト端末では Ctrl+C の終了を確認できず、検証用プロセスを個別に停止した。片方が既に起動中の場合は以下の個別起動を使う。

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

- [ホーム](http://localhost:5173/) と [管理画面入口](http://localhost:5173/lp-admin) を確認。既に起動中なら再利用する。Vite が別ポートを選ぶと CORS の許可元と一致しない場合がある。
- [Express](http://127.0.0.1:3000/) の GET / は {"status":"ok"} を返す。DB未接続でも応答する。/status もこのHTTP疎通だけを表示する。
- DBはルートから npm --prefix server run db:check で別途確認。前回は MongoDB Atlas の Web Projects / WebCluster への ping 成功。サーバー起動時にも接続結果が表示される。ログ共有時はDB名とユーザー名を伏せる。
- server/.env は設定済み。既存ファイルを .env.example で上書きしない。設定項目は PORT、CLIENT_ORIGINS、MONGODB_URI、MONGODB_DB、MONGODB_DB_USERNAME、MONGODB_DB_USER_PASSWORD。実値は資料や Git に残さない。client の VITE_ 変数はブラウザに公開される。
- 環境変数を変更したら対象の開発サーバーを再起動する。

## 実装マップ

client/public/sample.svg を削除し、client/index.html で白地にブラウンのカップを描いた /favicon.svg を指定。client の lint・build 成功。ブラウザで16px表示時の背景とカップの色を確認。

右寄せメニューに内側の細い枠線とハイライト、二重の外影を追加。375px・844pxで208×316pxを維持し、1280pxで通常ナビのまま。各幅でブログ遷移と横はみ出しなしを確認。client の lint・build 成功。

Header.css の共通ナビにガラス風のハイライトを追加。375px・1280pxでホバーとTab操作、横はみ出しなしを確認。client の lint・build 成功。

Header.css で幅1260px以下のナビをボタンの右端に揃え、ヘッダー直下に重ねて表示。375px・844pxでメニューが208×316pxに収まり、開閉時の本文移動なし、Escapeでの閉鎖、ブログへの遷移を確認。1280pxで通常ナビ表示を確認。client の lint・build 成功。

| 場所 | 内容 |
| --- | --- |
| client/src/App.tsx、main.tsx | React Router、共通レイアウト、スクロール演出、ハッシュ位置の復元、HTTP疎通確認 |
| client/src/components/Header.tsx、Header.css | 公開ナビ6項目。ロゴ・時計・開閉アイコンは維持 |
| client/src/pages/Home.tsx | / の写真、#news 新着3件、#story、#menu、#visit |
| client/src/menu.ts、pages/MenuDetail.tsx | Coffee 4品、Bakery 4品。/menu/各slug に税込価格、商品説明、ペアリング、一覧への戻りリンク |
| client/public/ | latte.png、shop.png、menu/各slug.jpg 8枚。生成画像。詳細写真は正方形 |
| client/src/posts.ts、pages/Blog.tsx | /blog 一覧と /blog/各slug の詳細。サンプル2件。記事ごとのルートは App.tsx で生成 |
| client/src/pages/admin/ | AdminLayout、Login（/lp-admin）、Dashboard（/lp-admin/dashboard）、BlogEditor（/lp-admin/blog） |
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
