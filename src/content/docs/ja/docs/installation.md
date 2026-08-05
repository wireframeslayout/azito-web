---
title: インストール
description: ワンライナーで AZITO を導入する手順と、前提条件・初期設定。
---

AZITO はワンライナーでインストールできます。

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://github.com/wireframeslayout/azito/releases/latest/download/install.sh | bash
```

:::caution
`| sh` ではなく `| bash` を使ってください。`install.sh` は `set -euo pipefail` を使用しており、POSIX sh（dash）では失敗します。
:::

GitHub Releases の tarball（Node.js 同梱）を展開し、`~/.azito/hub/.env` の生成（UI トークン自動生成）とサービス登録（systemd / launchd）までを行います。Tailscale を検出すると、公開 URL やバインド先も対話的に設定できます。

バージョン指定などのオプションを渡す場合:

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://github.com/wireframeslayout/azito/releases/latest/download/install.sh | bash -s -- --version v0.3.0 --no-service
```

実行前に内容を確認したい場合は、ダウンロードしてから `less` で確認して実行してください。

## 前提条件

| ソフトウェア | 用途 |
| --- | --- |
| tmux | ターミナルセッション管理（インストーラが存在チェックを行います） |
| git | worktree ベースのタスク実行 |
| Docker | MinIO（ファイルストレージ）用・任意 |
| Tailscale | HTTPS / プッシュ通知 / リモートサーバー接続・任意 |

Node.js は同梱されているため不要です（ブラウザランタイム導入と supervised ウィンドウを使う場合のみ v24+ が必要）。コーディングエージェントを使う場合は、`claude`（Claude Code CLI）または `codex`（Codex CLI）が利用可能である必要があります。

## 起動とログイン

```bash
azito start      # サービス起動
azito status     # 状態確認
azito token show # UI トークンの表示
```

ブラウザで AZITO を開き、UI トークンを入力してログインします。トークンは `sessionStorage` に保存されるため、ブラウザのセッションごとに入力が必要です。

## アップデート

画面内のアップデータから実行できます（systemd / launchd 両対応、stable / rc チャンネル切替可）。

## 次のステップ

1. [harness を導入する](/ja/docs/reference/azt-harness/) — `/azt-*` スキルの API 呼び出しに必要
2. [最初のプロジェクトを作る](/ja/docs/first-project/)
3. [サーバーを追加する](/ja/docs/concepts/servers/) — リモートサーバーで使う場合

:::note
AZITO 自体を開発する場合は [開発者向けセットアップ](/ja/docs/development/) を参照してください。
:::
