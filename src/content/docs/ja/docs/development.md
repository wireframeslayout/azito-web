---
title: 開発者向けセットアップ
description: ソースコードから AZITO を起動して開発する手順と、コントリビューションの前提。
---

AZITO 自体を開発・改修する場合は、リリース版ではなくソースから起動します。

:::note
AZITO を「使う」だけなら [インストール](/ja/docs/installation/)（ワンライナー）を参照してください。
:::

## 前提条件

- Node.js **v24 以上**
- tmux / git
- （エージェントを使う場合）`claude` / `codex` CLI

## セットアップ

```bash
git clone https://github.com/wireframeslayout/azito.git azito
cd azito
npm ci
```

### 環境変数の設定（必須）

AZITO は認証トークンなしでは起動しません。`packages/server/.env` を作成します。

```bash
cat > packages/server/.env <<EOF
AZITO_UI_TOKEN=$(openssl rand -hex 32)
AZITO_WEBHOOK_TOKEN=$(openssl rand -hex 32)
EOF
chmod 600 packages/server/.env
```

Tailscale 経由のアクセスや MinIO を使う場合の追加変数は [環境変数](/ja/docs/reference/environment/) を参照してください。

### 起動

```bash
npm run dev
```

バックエンド（Fastify、`:3001`）とフロントエンド（Vite、`:5173`）が同時に起動します。ブラウザで `http://localhost:5173` を開き、`AZITO_UI_TOKEN` を入力してログインします。

:::caution
ソース版には `azito` CLI ラッパーはありません（リリース版のインストーラが配置するものです）。トークンは `.env` を直接確認してください。
:::

## リリース版との違い

| | リリース版 | ソース版 |
| --- | --- | --- |
| 設定ファイル | `~/.azito/hub/.env` | `packages/server/.env` |
| 起動 | systemd / launchd サービス | `npm run dev` |
| `azito` CLI | あり | なし |
| 画面内アップデータ | あり | なし（`git pull` で更新） |

## コントリビューション

AZITO は AGPL-3.0 で公開されています。コントリビューションには CLA（Contributor License Agreement）への同意が必要です。詳細はリポジトリの `CONTRIBUTING.md` と `CLA.md` を参照してください。
