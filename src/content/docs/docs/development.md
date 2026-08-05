---
title: Developer setup
description: Running AZITO from source for development, and contribution prerequisites.
---

To develop or modify AZITO itself, run it from source instead of the release build.

:::note
If you just want to *use* AZITO, see [Installation](/docs/installation/) (the one-liner).
:::

## Prerequisites

- Node.js **v24 or later**
- tmux / git
- (To use agents) the `claude` / `codex` CLI

## Setup

```bash
git clone https://github.com/wireframeslayout/azito.git azito
cd azito
npm ci
```

### Environment variables (required)

AZITO refuses to start without auth tokens. Create `packages/server/.env`:

```bash
cat > packages/server/.env <<EOF
AZITO_UI_TOKEN=$(openssl rand -hex 32)
AZITO_WEBHOOK_TOKEN=$(openssl rand -hex 32)
EOF
chmod 600 packages/server/.env
```

For Tailscale access or MinIO, see [Environment variables](/docs/reference/environment/).

### Start

```bash
npm run dev
```

The backend (Fastify, `:3001`) and frontend (Vite, `:5173`) start together. Open `http://localhost:5173` and log in with `AZITO_UI_TOKEN`.

:::caution
The source setup has no `azito` CLI wrapper (the release installer provides it). Read the token directly from `.env`.
:::

## Differences from the release build

| | Release | Source |
| --- | --- | --- |
| Config file | `~/.azito/hub/.env` | `packages/server/.env` |
| Start | systemd / launchd service | `npm run dev` |
| `azito` CLI | yes | no |
| In-app updater | yes | no (update via `git pull`) |

## Contributing

AZITO is released under AGPL-3.0. Contributions require agreeing to the CLA (Contributor License Agreement). See `CONTRIBUTING.md` and `CLA.md` in the repository.
