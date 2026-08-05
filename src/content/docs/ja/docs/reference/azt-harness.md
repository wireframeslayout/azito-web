---
title: azt-harness
description: 各フェーズを Claude Code のスキルとして実行するハーネス。/azt-* スキル・azt-mcp・setup.sh。
---

azt-harness は、タスクの各フェーズを Claude Code の `/azt-*` スキルとして実行するためのハーネスです。`AZITO_DONE` のようなマーカー文字列に依存せず、Claude Code がユーザーと自然に対話しながら plan → push を進めます。Codex（`~/.codex`）へのセットアップにも対応しています。

## 同梱物

| 要素 | 内容 |
| --- | --- |
| skills | `/azt-*` スキル群（`~/.claude/skills/` に配置） |
| azt-mcp | AZITO API を MCP ツールとして公開するサーバー |
| prompt-modules | サブエージェントへ渡す実装ルール（`~/.claude/rules/` に配置） |
| hooks | 完了通知（`azito-notify.sh`）とアクティビティ通知（`azito-activity.sh`） |
| sidekicks | ビルトイン Sidekick 本体 |
| unit-types | ビルトイン UnitType（`devops.toml`） |
| bin | `azitoctl` / `azs` ユーティリティ |
| tmux | 推奨 tmux 設定（`azito.conf`） |

## スキル一覧

フェーズ実行: `/azt-plan` `/azt-implement` `/azt-review` `/azt-test` `/azt-push`

補助: `/azt-prepare`（worktree 準備）、`/azt-link`（イシュー紐づけ）、`/azt-issue`（イシュー作成）、`/azt-mission`（複数タスクの一括実行）、`/azt-sidekick`（Sidekick 実行）、`/azt-summon`（Sidekick 生成）、`azt-mcp`（MCP サーバー）

各スキルの引数・動作の詳細は [azt-* スキル詳解](/ja/docs/reference/azt-skills/) を参照してください。

## セットアップ

```bash
./harness/setup.sh \
  --azito-url http://localhost:3001 \
  --webhook-token <AZITO_WEBHOOK_TOKEN> \
  --ui-token <AZITO_UI_TOKEN> \
  --server-name local
```

`--azito-url` と `--webhook-token` は必須です。`--ui-token` を省略すると azt-mcp の API 認証が使えない旨の警告が表示されます。

setup.sh は次の処理を行います。

1. skills を `~/.claude/skills/` へ、prompt-modules を `~/.claude/rules/` へ配置
2. hook スクリプトと `bin/azitoctl` / `bin/azs` に実行権を付与
3. 接続情報を `~/.azito/azitoctl.env` に書き出し（mode 600）
4. `~/.claude/settings.json` に MCP サーバーと hooks（Stop / UserPromptSubmit）をマージ
5. Codex が存在すれば `~/.codex/skills` の配置と `codex mcp add` を実行

:::tip
harness は AZITO の画面（サーバー詳細パネル）からもインストールできます。Agent サーバーへは SSH 経由で転送されます。
:::

## azt-mcp が公開するツール

タスクの取得・更新・ログ記録・フェーズ進行など、AZITO API に対応する9つのツールを公開します。スキルはこれらのツールを通じて AZITO と状態を同期します。

## UI トークンのローテーション

`azito token rotate` を実行すると、新しいトークンがファイルに書き出され、`~/.azito/azitoctl*.env` の `AZITO_UI_TOKEN` も自動で追随更新されます。反映にはサーバーの再起動が必要です。
