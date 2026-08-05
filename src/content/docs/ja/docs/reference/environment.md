---
title: 環境変数
description: AZITO サーバーの主な環境変数リファレンス。
---

設定ファイルの場所は、リリース版が `~/.azito/hub/.env`、ソース版が `packages/server/.env` です。

## 認証

| 変数 | 内容 |
| --- | --- |
| `AZITO_UI_TOKEN` | UI ログイン用トークン。**未設定の場合はデータディレクトリの `ui-token` ファイルを参照し、無ければ自動生成**されます |
| `AZITO_WEBHOOK_TOKEN` | エージェント完了 Webhook の共有トークン（harness の setup.sh に渡します） |
| `AZITO_MASTER_KEY` | 資格情報の暗号化キー |

トークンの解決順はサーバー本体が「環境変数 → `ui-token` ファイル → 自動生成」、`azito token show` は「環境変数 → `.env` ファイル → `ui-token` ファイル」です。

## ネットワーク / 公開

| 変数 | 内容 |
| --- | --- |
| `PORT` | バックエンドのポート（既定 3001） |
| `AZITO_BIND` | バインド先アドレス |
| `AZITO_PUBLIC_URL` | 外部からアクセスする URL（PWA・プッシュ通知・Tailscale 構成で必要） |
| `AZITO_ALLOWED_ORIGINS` | 許可する Origin |

## ストレージ / データ

| 変数 | 内容 |
| --- | --- |
| `AZITO_DATA_DIR` | データディレクトリ（DB・ui-token・vapid-keys・sidekicks 等） |
| `AZITO_SIDEKICKS_DIR` | ユーザーレイヤー Sidekick の置き場所の上書き |
| `AZITO_UNIT_TYPES_DIR` | UnitType（TOML）の追加ディレクトリ |
| `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD` | MinIO（ファイルストレージ）の資格情報 |

## 通知

| 変数 | 内容 |
| --- | --- |
| `AZITO_VAPID_SUBJECT` | Web Push の VAPID subject（既定: `mailto:admin@example.com`）。鍵ペアは `vapid-keys.json` に自動生成されます |

## その他

| 変数 | 内容 |
| --- | --- |
| `AZITO_MUX_RUNTIME` | Mux ランタイムの既定（`system` / `managed`） |
| `AZITO_HARNESS_PREFIX` | harness のスキル名プレフィックス |
| `AZITO_RELEASE_REPO` / `AZITO_GITHUB_TOKEN` | アップデータが参照するリリースリポジトリと認証 |
