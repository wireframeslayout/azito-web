# azito-web

AZITO 公式サイト（ランディングページ + ドキュメント）。

- フレームワーク: [Astro](https://astro.build) + [Starlight](https://starlight.astro.build)
- LP: `src/pages/index.astro`（カスタムページ）
- Docs: `src/content/docs/docs/`（日本語・ルートロケール）、`src/content/docs/en/docs/`（英語。未翻訳ページは日本語にフォールバック）
- テーマ: `src/styles/theme.css`（ダークネイビー × 赤青シグネチャーグラデーション）
- ブランドアセット: `src/assets/wordmark.svg`（本体リポジトリの AzitoLogo から抽出した静的版）、`src/assets/icon.svg`
- スクリーンショット: `src/assets/screens/`（AZITO 実機を Playwright で撮影。撮影ヘルパーは `shots/capture.mjs`）

## 開発

```bash
npm ci
npm run dev      # 開発サーバー
npm run build    # dist/ へ静的ビルド
npm run preview  # ビルド結果のプレビュー
```

## コンテンツの方針

ドキュメントの記述は azito-agent-base の実装（modules / harness / install.sh）と突き合わせて検証済みの内容のみを載せる。本体の docs/ja が古い箇所があるため、転記ではなくコード準拠で書く。
