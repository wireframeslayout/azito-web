---
title: Mux ランタイム
description: セッション基盤（Mux ランタイム）の選択と、現行実装（tmux）の推奨設定。
---

AZITO のターミナルセッションは **Mux ランタイム**という抽象の上で動きます。サーバーごとに実行系統を選択でき、現行の実装は tmux です（将来的に別のマルチプレクサランタイムをラップする可能性があります）。

| 系統 | 内容 |
| --- | --- |
| **system** | ホストにインストール済みの tmux をそのまま使用 |
| **managed** | AZITO が管理するランタイム。静的バイナリ（tmux 3.6b）を SHA256 検証付きで自動ダウンロードし、専用ソケット・専用設定で起動 |

既定はサーバー設定または環境変数 `AZITO_MUX_RUNTIME` で指定できます。

:::caution
managed は **Linux（x86_64 / aarch64）専用**です。macOS のサーバーでは system を使用してください。
:::

## 推奨設定（system 系統）

AZITO が配布する推奨設定は次の6行です。

```text
set -sg escape-time 10
set -g focus-events on
set -g history-limit 50000
set -g mouse on
set -g base-index 1
setw -g pane-base-index 1
```

`base-index 1` / `pane-base-index 1` は AZITO のペイン参照規約（ウィンドウの第1ペイン）に必要です。system 系統では、サーバー設定画面の「推奨設定を適用」から `~/.tmux.conf` に `source-file` 行を冪等に追記できます（既存の設定行は書き換えません）。

managed 系統ではこの設定が最初から組み込まれています。
