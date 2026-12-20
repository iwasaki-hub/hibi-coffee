# Hibi Coffee 開発ガイド

このリポジトリ全体に適用する。ユーザーへの説明は日本語で行う。

## 作業を始めるとき

- 開発再開時は HANDOFF.md と git status --short --branch を確認し、対象のコードと照合する。未追跡のソースや画像も既存の成果物として扱う。
- NEXT_PROMPT.md は再開用の文例。今後の候補は、依頼された範囲で実装する。
- client と server は独立した npm プロジェクト。依存パッケージは使用する側に追加し、対応する package-lock.json も確認する。

## 実装方針

- client は React、TypeScript、Vite。ルートは client/src/App.tsx、画面は pages、共通部品は components に置く。既存の shadcn/ui、Tailwind CSS、Lucide を活用する。
- デザイン変更の指定がなければ、アイボリーとブラウン、英字セリフ体、自然光の写真を基調にする。キーボード操作、モバイル表示、動きを減らす設定に配慮する。
- 商品一覧と詳細は client/src/menu.ts、ブログとホームのお知らせは client/src/posts.ts を共有している。データ取得方法を変えるときも各画面で内容が一致するようにする。
- server は Express、CommonJS、Mongoose。HTTP の疎通と MongoDB への接続は別々に確認する。

## 設定とデータ

- 既存の .env の値を保護する。秘密情報をログ、返信、Git に含めない。設定項目を追加したら該当する .env.example に安全な例を記載する。VITE_ 変数には公開可能な値だけを使う。
- 投稿テストには隔離したブラウザ環境を使う。既存の localStorage の記事を保護し、明示的な依頼がない限り Atlas の設定変更や実データへの書き込み・移行は行わない。

## 起動と検証

リポジトリ直下から実行する。起動中のサーバーは再利用する。

| 目的 | コマンド |
| --- | --- |
| フロントエンド起動 | npm --prefix client run dev |
| API 起動 | npm --prefix server run dev |
| フロントエンド検証 | npm --prefix client run lint と npm --prefix client run build |
| サーバー構文確認 | node --check server/server.js など変更した JS ごとに実行 |
| Atlas 接続確認 | npm --prefix server run db:check |

- 変更に関連する検証を行う。UI は PC とスマホの幅で主要な操作を確認する。未検証の項目や制約は完了報告に含める。
- 機能、起動方法、検証結果、残課題が変わったら HANDOFF.md を更新する。
