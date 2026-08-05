---
title: azt-harness
description: The harness that runs each phase as a Claude Code skill — /azt-* skills, azt-mcp, setup.sh.
---

azt-harness runs each task phase as a Claude Code `/azt-*` skill. Instead of relying on marker strings like `AZITO_DONE`, Claude Code progresses through plan → push while conversing naturally with the user. Setup for Codex (`~/.codex`) is also supported.

## What's included

| Component | Contents |
| --- | --- |
| skills | The `/azt-*` skills (installed into `~/.claude/skills/`) |
| azt-mcp | An MCP server exposing the AZITO API as tools |
| prompt-modules | Implementation rules passed to subagents (installed into `~/.claude/rules/`) |
| hooks | Completion (`azito-notify.sh`) and activity (`azito-activity.sh`) notifications |
| sidekicks | The built-in Sidekicks themselves |
| unit-types | The built-in UnitType (`devops.toml`) |
| bin | The `azitoctl` / `azs` utilities |
| tmux | Recommended tmux configuration (`azito.conf`) |

## Skill list

Phase execution: `/azt-plan` `/azt-implement` `/azt-review` `/azt-test` `/azt-push`

Support: `/azt-prepare` (worktree setup), `/azt-link` (issue linking), `/azt-issue` (issue creation), `/azt-mission` (batch execution), `/azt-sidekick` (run a Sidekick), `/azt-summon` (create a Sidekick), `azt-mcp` (MCP server)

For arguments and behavior of each skill, see [azt-* skills in depth](/docs/reference/azt-skills/).

## Setup

```bash
./harness/setup.sh \
  --azito-url http://localhost:3001 \
  --webhook-token <AZITO_WEBHOOK_TOKEN> \
  --ui-token <AZITO_UI_TOKEN> \
  --server-name local
```

`--azito-url` and `--webhook-token` are required. Omitting `--ui-token` prints a warning that azt-mcp API auth will be unavailable.

setup.sh performs:

1. Installing skills into `~/.claude/skills/` and prompt-modules into `~/.claude/rules/`
2. Marking the hook scripts and `bin/azitoctl` / `bin/azs` executable
3. Writing connection info to `~/.azito/azitoctl.env` (mode 600)
4. Merging the MCP server and hooks (Stop / UserPromptSubmit) into `~/.claude/settings.json`
5. If Codex is present, installing `~/.codex/skills` and running `codex mcp add`

:::tip
The harness can also be installed from the AZITO UI (server detail panel). For Agent servers it is transferred over SSH.
:::

## Tools exposed by azt-mcp

Nine tools mapping to the AZITO API — task retrieval and updates, log recording, phase progression, and more. The skills stay in sync with AZITO through these endpoints.

## Rotating the UI token

`azito token rotate` writes a new token to the token file and automatically updates `AZITO_UI_TOKEN` in `~/.azito/azitoctl*.env`. A server restart is required to take effect.
