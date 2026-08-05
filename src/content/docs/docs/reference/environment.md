---
title: Environment variables
description: Reference for the AZITO server's main environment variables.
---

The config file lives at `~/.azito/hub/.env` for the release build and `packages/server/.env` for source setups.

## Authentication

| Variable | Contents |
| --- | --- |
| `AZITO_UI_TOKEN` | UI login token. **If unset, the `ui-token` file in the data directory is used, and auto-generated when missing** |
| `AZITO_WEBHOOK_TOKEN` | Shared token for the agent completion webhook (passed to the harness setup.sh) |
| `AZITO_MASTER_KEY` | Encryption key for credentials |

Resolution order: the server itself uses env var → `ui-token` file → auto-generate; `azito token show` uses env var → `.env` file → `ui-token` file.

## Network / exposure

| Variable | Contents |
| --- | --- |
| `PORT` | Backend port (default 3001) |
| `AZITO_BIND` | Bind address |
| `AZITO_PUBLIC_URL` | Externally reachable URL (needed for PWA, push notifications, Tailscale setups) |
| `AZITO_ALLOWED_ORIGINS` | Allowed origins |

## Storage / data

| Variable | Contents |
| --- | --- |
| `AZITO_DATA_DIR` | Data directory (DB, ui-token, vapid-keys, sidekicks, …) |
| `AZITO_SIDEKICKS_DIR` | Override for the user-layer Sidekick location |
| `AZITO_UNIT_TYPES_DIR` | Additional directory for UnitType TOML files |
| `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD` | MinIO (file storage) credentials |

## Notifications

| Variable | Contents |
| --- | --- |
| `AZITO_VAPID_SUBJECT` | Web Push VAPID subject (default `mailto:admin@example.com`). The key pair is auto-generated into `vapid-keys.json` |

## Others

| Variable | Contents |
| --- | --- |
| `AZITO_MUX_RUNTIME` | Default Mux runtime (`system` / `managed`) |
| `AZITO_HARNESS_PREFIX` | Skill-name prefix for the harness |
| `AZITO_RELEASE_REPO` / `AZITO_GITHUB_TOKEN` | Release repository and auth used by the updater |
