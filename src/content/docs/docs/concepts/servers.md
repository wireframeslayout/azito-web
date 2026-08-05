---
title: Servers
description: The Local / Agent server types, Tailscale, and automatic deployment.
---

AZITO can span multiple development servers. There are two server types.

| Type | Description |
| --- | --- |
| **Local** | The machine running the AZITO Hub itself. Registered by default |
| **Agent** | An AZITO agent running on a remote machine. One-click auto-deploy over SSH |

:::note
There is no "SSH server" type. SSH is the channel used to deploy and recover Agents.
:::

## Adding an Agent server

Choose auto-install when adding a server, and the agent is deployed over SSH; on success it is registered as an Agent server.

Agents are version-checked when the Hub starts, and auto-updated when the bundle hash differs. Updates are deferred while tasks are running, and unreachable agents are recovered over SSH.

## Server detail panel

Per server, the install status of dependencies (tmux / Node.js / harness — plus Tailscale for Agent servers) is visualized with one-click install actions. The harness can also be installed from the UI.

## Tailscale

We recommend Tailscale's private network for connecting to remote servers. Its HTTPS certificates also satisfy the HTTPS requirement for PWA and push notifications.

## Mux runtime

The session backend (Mux runtime) is selectable per server: standard system runtime or the AZITO-managed one. See [Mux runtime](/docs/reference/tmux/).
