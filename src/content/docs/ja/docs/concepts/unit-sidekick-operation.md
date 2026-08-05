---
title: Unit と Sidekick と Operation
description: AZITO の自律実行を構成する3つの概念と、その関係。
---

AZITO の自律実行は、「誰が・どのフェーズを・どう実行するか」を3つの概念で組み立てます。

- **Sidekick** — フェーズごとの「作業内容」を定義するタグ付きスキルパッケージ
- **Unit** — フェーズ構成と実行ランタイムを束ねる「オペレーションを実行するチーム」
- **Operation** — Unit がタスクを遂行する1回の実行ラン

<div class="uso-diagram">
  <div class="uso-card">
    <div class="uso-head">Unit<span>チーム定義</span></div>
    <div class="uso-row"><code>unitType</code><span>フェーズループの定義（例: devops = planning → … → pushing）</span></div>
    <div class="uso-row"><code>phaseConfig</code><span>フェーズごとの Sidekick 割当と有効/無効</span></div>
    <div class="uso-row"><code>workerType / Model</code><span>ワーカー（claude / codex）とモデル</span></div>
    <div class="uso-row"><code>selfReviewMaxAttempts</code><span>セルフレビューの上限回数</span></div>
  </div>
  <div class="uso-conn" aria-hidden="true"></div>
  <div class="uso-op"><strong>Operation</strong><span>実行するたびに1つ作られる実行ラン</span></div>
</div>

<style>
.uso-diagram{display:flex;flex-direction:column;align-items:stretch;max-width:34rem;margin:1.5rem 0;font-size:var(--sl-text-sm)}
.uso-card{border:1px solid var(--sl-color-hairline);border-radius:.5rem;overflow:hidden;background:var(--sl-color-bg-nav)}
.uso-head{padding:.6rem 1rem;border-bottom:1px solid var(--sl-color-hairline);color:var(--sl-color-white);font-weight:600}
.uso-head > span{color:var(--sl-color-gray-3);font-weight:400;font-size:var(--sl-text-xs);margin-left:.5rem}
.uso-row{display:grid;grid-template-columns:minmax(11rem,auto) 1fr;gap:.25rem 1rem;padding:.5rem 1rem;border-bottom:1px solid var(--sl-color-hairline)}
.uso-row:last-child{border-bottom:0}
.uso-row > span{color:var(--sl-color-gray-2)}
@media (max-width:640px){.uso-row{grid-template-columns:1fr}}
.uso-conn{width:2px;height:1.4rem;background:var(--sl-color-hairline);align-self:center;position:relative}
.uso-conn::after{content:'';position:absolute;left:50%;bottom:0;width:.4rem;height:.4rem;border-right:2px solid var(--sl-color-hairline);border-bottom:2px solid var(--sl-color-hairline);transform:translateX(-50%) rotate(45deg)}
.uso-op{border:1px solid var(--sl-color-hairline);border-radius:.5rem;background:var(--sl-color-bg-nav);padding:.6rem 1rem;text-align:center}
.uso-op > span{display:block;color:var(--sl-color-gray-2);font-size:var(--sl-text-xs)}
</style>

## Sidekick — フェーズの作業内容を定義する

Sidekick は、プロンプト・ルール・スクリプト・参照資料をまとめたスキルパッケージです。**phase タグ**（`planning` / `implementing` / `reviewing` / `testing` / `pushing`）を持つ Sidekick はそのフェーズに割り当てられます。それ以外のタグ（`issue` / `browser` など）は自由形式です。

![Sidekick 一覧画面。フェーズタグごとにビルトインとカスタムの Sidekick が並ぶ](../../../../../assets/screens/sidekicks.png)

### ビルトイン Sidekick（7種）

| 名前 | タグ | 役割 |
| --- | --- | --- |
| `planning-default` | planning | タスクを分析し実装計画を作成する |
| `implementing-default` | implementing | 計画に従って実装する |
| `reviewing-default` | reviewing | 自身の実装をレビューし問題を修正する |
| `testing-default` | testing | 実装したコードのテストを実行する |
| `pushing-default` | pushing | コミット・push・PR 作成 |
| `issue-default` | issue | イシュー起点タスクの読解 |
| `browser-ops` | browser | ブラウザ操作 |

ビルトインはカスタマイズ可能で、編集するとオリジナルを変更せずにユーザーレイヤーへコピーが作成されます（copy-on-write）。同名の Sidekick はユーザーレイヤーが優先されます。

## Unit — 実行チームを定義する

Unit はプロジェクトのワークスペースから作成・編集します。主な設定は次のとおりです。

| 設定 | 内容 |
| --- | --- |
| `unitType` | フェーズループの定義（TOML）。ビルトインは `devops`（planning → implementing → reviewing → testing → pushing） |
| `phaseConfig` | フェーズごとの Sidekick 割当と有効/無効。UnitType のフェーズが持つタグに一致する Sidekick のみ割当可能 |
| `workerType` / `workerModel` | ワーカーの種別（claude / codex）とモデル |
| `selfReviewMaxAttempts` | セルフレビューの再試行上限（既定 2。タスク側で上書き可能） |
| `reviewSubagent` / `implementSubagent` | サブエージェント委譲の設定（agent / model / 追加引数） |
| `systemPrompt` | Unit 共通の追加指示 |

フェーズの語彙は固定ではありません。UnitType（TOML）を追加すれば、独自のフェーズ名・順序でループを定義できます。

:::note[UnitType の追加について]
UnitType の TOML 定義は、現在は画面上から作成・編集できません（ビルトインは `devops` のみ）。今後のアップデートで、`devops` 以外の UnitType を追加できるようにする予定です。
:::

## Operation — 実行ラン

Unit を実行するたびに Operation が1つ走ります。Operation はフェーズ遷移・実行ログ・成果物（ブランチ、PR）と結びつき、次のような制御が働きます。

- **計画承認** — planning フェーズの完了後、計画のレビュー待ちで一時停止できます
- **テスト失敗の巻き戻し** — testing で失敗すると reviewing に巻き戻して修正を試みます
- **セルフレビュー再試行** — reviewing の指摘修正を `selfReviewMaxAttempts` 回まで繰り返します
- **停滞検知** — ワーカーの無出力を段階的に判定し（アクティビティ監視 → アイドル判定 → 最大5分でタイムアウト）、LLM による「作業継続中か」の分類で誤検知を抑えます

詳細なタスクのライフサイクルは [タスクと Worktree 実行モデル](/ja/docs/concepts/tasks-and-worktrees/) を参照してください。
