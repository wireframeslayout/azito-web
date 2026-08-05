---
title: Mux runtime
description: Choosing the session backend (Mux runtime) and the recommended config for the current tmux implementation.
---

AZITO's terminal sessions run on top of an abstraction called the **Mux runtime**. The backend is selectable per server; the current implementation is tmux (other multiplexer runtimes may be wrapped in the future).

| Mode | Contents |
| --- | --- |
| **system** | Use the tmux already installed on the host |
| **managed** | An AZITO-managed runtime: a static binary (tmux 3.6b) auto-downloaded with SHA256 verification, running on a dedicated socket with a dedicated config |

The default can be set per server or via the `AZITO_MUX_RUNTIME` environment variable.

:::caution
managed is **Linux only (x86_64 / aarch64)**. Use system on macOS servers.
:::

## Recommended configuration (system mode)

AZITO's recommended settings are these six lines:

```text
set -sg escape-time 10
set -g focus-events on
set -g history-limit 50000
set -g mouse on
set -g base-index 1
setw -g pane-base-index 1
```

`base-index 1` / `pane-base-index 1` are required by AZITO's pane-reference convention (the first pane of a window). In system mode, "Apply recommended config" in the server settings idempotently appends a `source-file` line to `~/.tmux.conf` (existing lines are never rewritten).

In managed mode this configuration is built in from the start.
