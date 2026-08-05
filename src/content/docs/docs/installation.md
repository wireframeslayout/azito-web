---
title: Installation
description: Installing AZITO with the one-liner, prerequisites, and initial setup.
---

AZITO installs with a one-liner.

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://github.com/wireframeslayout/azito/releases/latest/download/install.sh | bash
```

:::caution
Use `| bash`, not `| sh`. `install.sh` relies on `set -euo pipefail`, which POSIX sh (dash) does not support.
:::

The installer extracts the tarball from GitHub Releases (Node.js bundled), generates `~/.azito/hub/.env` (with an auto-generated UI token), and registers a systemd / launchd service. If Tailscale is detected, it interactively configures the public URL and bind address.

To pass options such as a specific version:

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://github.com/wireframeslayout/azito/releases/latest/download/install.sh | bash -s -- --version v0.3.0 --no-service
```

If you want to inspect the script first, download it, review it with `less`, then run it.

## Prerequisites

| Software | Purpose |
| --- | --- |
| tmux | Terminal session management (the installer checks for its presence) |
| git | Worktree-based task execution |
| Docker | For MinIO (file storage) — optional |
| Tailscale | HTTPS / push notifications / remote servers — optional |

Node.js is bundled, so it is not required (only needed as v24+ for the browser runtime install and supervised windows). To use coding agents, the `claude` (Claude Code CLI) or `codex` (Codex CLI) command must be available.

## Start and log in

```bash
azito start      # start the service
azito status     # check status
azito token show # show the UI token
```

Open AZITO in your browser and log in with the UI token. The token is stored in `sessionStorage`, so you enter it once per browser session.

## Updating

Use the in-app updater (works with both systemd and launchd; stable / rc channels available).

## Next steps

1. [Install the harness](/docs/reference/azt-harness/) — required for `/azt-*` skills to call the API
2. [Create your first project](/docs/first-project/)
3. [Add a server](/docs/concepts/servers/) — when working with remote servers

:::note
To develop AZITO itself, see [Developer setup](/docs/development/).
:::
