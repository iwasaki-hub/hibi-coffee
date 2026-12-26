# 次回 Codex に渡すプロンプト

以下をコピーして、sample-app フォルダを開いた Codex に貼り付けてください。

~~~text
Hibi Coffee の開発を再開します。まずルートの HANDOFF.md と git status --short --branch を確認し、対象のコードと照合してください。未追跡のソースと画像も既存の成果物として扱ってください。

React + TypeScript + Vite の client と Express + Mongoose の server です。最新の実装と検証履歴は HANDOFF.md を参照してください。既存のデザイン、モバイル表示、商品一覧と詳細の整合性、ブログとホームの新着の連携を保ってください。

動作確認では起動中のサーバーを再利用してください。両方停止中ならルートで npm run dev、片方だけ停止中なら npm --prefix client run dev または npm --prefix server run dev で必要な側だけ起動してください。

現状確認ではホーム、メニュー詳細、ブログ、管理画面入口 /lp-admin を確認してください。React の /status は HTTP の疎通、Express の http://127.0.0.1:3000/dashboard は Mongoose の接続状態を表示します。Atlas への ping が必要な場合は npm --prefix server run db:check で別途確認してください。

今後の目標は /lp-admin からオーナーがログインして記事を編集できるようにすることです。現在の投稿画面は認証なしの localStorage デモです。次の作業がまだ指定されていなければ、認証とブログAPIへの移行を段階的に進める案を提示し、実装前に今回の対象を確認してください。具体的な依頼をこの後に書いている場合は、その依頼を優先してください。

既存の .env は上書きせず、秘密情報を表示・記録しないでください。投稿テストには隔離したブラウザ環境を使ってください。Atlas の設定変更、実データへの書き込み、既存のローカル記事の削除や移行は、明示的な依頼があるまで行わないでください。

client の変更時は lint と build、server の変更時は変更した JS ごとに node --check を実行してください。UI の変更は PC とスマホの幅で主要な操作を確認し、検証結果と未確認事項を HANDOFF.md に反映してください。
~~~
