---
title: azt-* スキル詳解
description: azt-harness が提供する12個の Claude Code スキルの役割・使い方・連携フロー。
---

azt-harness は Claude Code に **12個のスキル**を追加します。役割ごとに5つのグループに分かれます。

| グループ | スキル |
| --- | --- |
| フェーズ実行 | `/azt-plan` `/azt-implement` `/azt-review` `/azt-test` `/azt-push` |
| 準備・前処理 | `/azt-prepare` `/azt-link` `/azt-issue` |
| オーケストレーション | `/azt-mission` |
| Sidekick 管理・汎用実行 | `/azt-sidekick` `/azt-summon` |
| 基盤（MCP） | `azt-mcp` |

すべてのスキルは環境変数 `AZITO_URL`（既定 `http://localhost:3001`）と `AZITO_UI_TOKEN` を使って AZITO の REST API と通信します。

## 典型的なフロー

<div class="sf-flow">
  <div class="sf-step sf-opt"><code>/azt-issue</code><span>イシューを作成</span></div>
  <div class="sf-conn" aria-hidden="true"></div>
  <div class="sf-step"><code>/azt-link &lt;task_id&gt; &lt;issue_url&gt;</code><span>タスクにイシューを紐づけ</span></div>
  <div class="sf-conn" aria-hidden="true"></div>
  <div class="sf-step"><code>/azt-prepare &lt;task_id&gt;</code><span>worktree を作成して作業スタンバイ</span></div>
  <div class="sf-conn" aria-hidden="true"></div>
  <div class="sf-step"><div class="sf-chain"><code>/azt-plan</code><span class="sf-a">→</span><code>/azt-implement</code><span class="sf-a">→</span><code>/azt-review</code><span class="sf-a">→</span><code>/azt-test</code><span class="sf-a">→</span><code>/azt-push</code></div><span>各スキルが次フェーズを案内し、push が終端</span></div>
</div>

<style>
.sf-flow{display:flex;flex-direction:column;max-width:36rem;margin:1.5rem 0;font-size:var(--sl-text-sm)}
.sf-step{border:1px solid var(--sl-color-hairline);border-radius:.5rem;background:var(--sl-color-bg-nav);padding:.55rem 1rem;display:flex;flex-wrap:wrap;gap:.25rem .8rem;align-items:baseline}
.sf-step > span{color:var(--sl-color-gray-2)}
.sf-opt > span::after{content:'（任意）';color:var(--sl-color-gray-4);font-size:var(--sl-text-xs)}
.sf-opt-en > span::after{content:' (optional)';color:var(--sl-color-gray-4);font-size:var(--sl-text-xs)}
.sf-conn{width:2px;height:1.1rem;background:var(--sl-color-hairline);margin-left:1.6rem;position:relative}
.sf-conn::after{content:'';position:absolute;left:50%;bottom:0;width:.35rem;height:.35rem;border-right:2px solid var(--sl-color-hairline);border-bottom:2px solid var(--sl-color-hairline);transform:translateX(-50%) rotate(45deg)}
.sf-chain{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center}
.sf-chain > .sf-a{color:var(--sl-color-gray-4)}
</style>

複数タスクをまとめて自動実行する場合は `/azt-mission`（後述）を使います。

---

## フェーズ実行スキル（5種）

`/azt-plan` `/azt-implement` `/azt-review` `/azt-test` `/azt-push` は同じ構造を持つ薄いラッパーで、それぞれ planning / implementing / reviewing / testing / pushing フェーズに1対1で対応します。

```
/azt-plan 143
```

1. `GET /api/phase-prompts/<phase>?render=skill&task_id=<id>` でフェーズプロンプトを取得
2. 返ってきた `prompt`（タスクの Unit の `phaseConfig` が指す Sidekick からサーバー側でレンダリングされた本文）の指示に従って作業
3. レスポンスの `nextPhase` に従い、次のスキル（例: `/azt-implement`）の実行を案内。`/azt-push` は最終フェーズなので完了報告で終了

スキル自身は Sidekick の中身を意識しません。フェーズごとの作業内容を変えたいときは、スキルではなく [Sidekick を差し替えます](/ja/docs/concepts/unit-sidekick-operation/)。`/azt-push` の git 操作は Sidekick 同梱の `scripts/push.sh` に委譲されます。

質問があればユーザーに直接確認しながら進みます。`AZITO_DONE` のようなマーカー文字列には依存しません。

---

## 準備・前処理スキル

### /azt-prepare — 作業環境の準備

```
/azt-prepare <task_id>
```

タスクの作業ディレクトリ・ブランチを確定し、worktree を作って作業スタンバイまで進めます。

1. タスクとプロジェクト・サーバー設定から `workingDirectory` / `baseBranch` / `branch` を取得
2. 未設定の項目は対話で確定。ブランチ名は `task/<id>-<slug>` を提案し、確定値をタスクへ書き戻し
3. `<workingDirectory>/.worktrees/task-<id>` に `git worktree add`（失敗時はフォールバックせずエラー終了）
4. worktree へ移動し、`git status` を添えて準備完了を報告。次に `/azt-plan` を案内

### /azt-link — イシューの紐づけ

```
/azt-link <task_id> <issue_url>
```

GitHub（`…/issues/123`）または GitLab（`…/-/issues/123`）のイシュー URL を解析し、タスクの `source` / `source_ref` を設定します。既にリンク済みの場合は上書き確認を挟みます。

### /azt-issue — イシューの作成

```
/azt-issue [概要（任意）]
```

要件を対話でヒアリングし、実装可能な詳細度のイシューに仕立てて GitHub Issue または AZITO タスクとして登録します。実装は Sidekick `issue-default` に集約されており、このスキルはそのラッパーです。

---

## /azt-mission — 複数タスクのオーケストレーション

複数の AZITO タスク / GitHub Issue を「ミッション」として一括自動実行する上位スキルです。

```
/azt-mission [--parallel] [--base <branch>] [--project <id|slug>] <taskId | #issue>...
```

```bash
/azt-mission 143 144 145            # タスク3件を直列実行
/azt-mission #270 #271 152          # Issue はタスク化してから実行
/azt-mission --parallel 160 161 162 # 並列実行
```

| オプション | 意味 |
| --- | --- |
| `--parallel` | 並列実行（省略時は直列） |
| `--base <branch>` | 統合ブランチの起点／最終PRの向き先（既定はプロジェクトの defaultBranch） |
| `--project <id\|slug>` | `#issue` のインポート先プロジェクト |

### 動作の流れ

1. **設定確認** — ベースブランチ・統合ブランチ方式・サブエージェント上書きを1回の質問でユーザーに確認します
2. **統合ブランチ作成** — `mission/<slug>` ブランチを作成し、各タスクの base / target を設定
3. **実行と監視** — フェーズスキルを直接呼ぶのではなく、`POST /api/units/:id/execute` でワーカーを起動し、ステータスをポーリングしながら監督します
   - `phase_review` → 計画を受け入れ基準と照合して承認 / 差し戻し
   - `waiting_input` → 保留中の質問に回答
   - `failed` → ターミナル出力を調査して復旧
4. **レビューとマージ** — タスクが完了（`review`）するたびに PR を差分レビューし、問題なければ squash マージ。指摘があればマージせずフォローアップ指示を送ります
5. **統合 PR** — 全タスク完了後、統合ブランチ → base の PR を1本作成します。**最終マージはユーザーに委ねます**

計画承認・仕様判断が必要な質問・リソース逼迫時の強制実行・統合PRのマージは、必ずユーザーの判断を仰ぎます。

依存コマンド: `gh`（または `glab`）、`jq`、`git`。

---

## Sidekick 管理・汎用実行スキル

### /azt-sidekick — Sidekick を名前で実行

```
/azt-sidekick <sidekick_name...> [task_id]
```

指定した Sidekick のレンダリング済み本文を取得し、その指示に順次従います。**最後の引数が数値なら task_id** として扱われ、`{{task.*}}` / `{{project.*}}` テンプレートが展開されます。

```bash
/azt-sidekick                       # 引数なし → 一覧を表で提示
/azt-sidekick pushing-default 42    # タスク42の文脈で実行
/azt-sidekick robin falcon 42       # 複数を指定順に実行
```

見つからない Sidekick は（別名で代用せず）スキップして残りを続行します。

### /azt-summon — 会話から Sidekick を生成

```
/azt-summon [何をスキル化するか（任意）]
```

いまの会話の作業内容を Sidekick としてユーザーレイヤーに作成・編集します。既存 Sidekick への言及なら編集モードに入ります。

- 確認するのは **name / description / tags / isDefault** の4項目だけ。本文は会話文脈から下書きされます
- phase タグ（planning 〜 pushing）を付ければ、Unit の `phaseConfig` からフェーズに割当可能になります
- ビルトインの編集は copy-on-write でユーザーレイヤーにコピーされ、削除すればビルトインに戻せます
- 決定的な処理は本文ではなく `scripts/` に切り出し、パラメータは環境変数で渡す規約です

作った Sidekick は `/azt-sidekick` で直接実行できるほか、phase タグ経由でフェーズスキルからも自動的に使われます。

---

## azt-mcp — MCP サーバー

スラッシュコマンドではなく、AZITO API を Claude Code の MCP ツールとして公開するサーバーです。`setup.sh` 実行時に `~/.claude/settings.json` へ自動登録されます。

| ツール | 内容 |
| --- | --- |
| `azt_list_projects` | プロジェクト一覧を取得 |
| `azt_create_project` | プロジェクトを作成（`name` 必須） |
| `azt_list_tasks` | タスク一覧を取得（`project_id` / `status` / `unit_id` でフィルタ） |
| `azt_create_task` | タスクを作成（`project_id`・`title` 必須） |
| `azt_list_units` | Unit 一覧を取得 |
| `azt_list_operations` | 実行中の Operation 一覧を取得 |
| `azt_list_sidekicks` | Sidekick 一覧を取得（本文は含まない） |
| `azt_render_sidekick` | Sidekick のテンプレート展開済み本文を取得 |
| `azt_get_phase_prompt` | フェーズプロンプトを取得 |

「タスクを登録して」「いま何が動いてる？」のような対話的な操作に使われます。リモートの AZITO に接続する場合は、`AZITO_URL` に localhost ではなく Tailscale の DNS 名などを指定してください。

## 関連ページ

- [azt-harness](/ja/docs/reference/azt-harness/) — セットアップ手順と同梱物
- [Unit と Sidekick と Operation](/ja/docs/concepts/unit-sidekick-operation/) — スキルの背後にある実行モデル
