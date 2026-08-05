---
title: Unit, Sidekick, and Operation
description: The three concepts that make up AZITO's autonomous execution, and how they relate.
---

AZITO's autonomous execution is assembled from three concepts that answer "who runs which phase, and how".

- **Sidekick** — a tagged skill package defining the *work* for each phase
- **Unit** — the "team" bundling phase configuration and the execution runtime
- **Operation** — a single execution run of a Unit working on a task

<div class="uso-diagram">
  <div class="uso-card">
    <div class="uso-head">Unit<span>team definition</span></div>
    <div class="uso-row"><code>unitType</code><span>phase-loop definition (e.g. devops = planning → … → pushing)</span></div>
    <div class="uso-row"><code>phaseConfig</code><span>per-phase Sidekick assignment and enable/disable</span></div>
    <div class="uso-row"><code>workerType / Model</code><span>worker (claude / codex) and model</span></div>
    <div class="uso-row"><code>selfReviewMaxAttempts</code><span>self-review retry limit</span></div>
  </div>
  <div class="uso-conn" aria-hidden="true"></div>
  <div class="uso-op"><strong>Operation</strong><span>one execution run, recorded per run</span></div>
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

## Sidekick — defining the work for a phase

A Sidekick is a skill package bundling prompts, rules, scripts, and reference material. Sidekicks with a **phase tag** (`planning` / `implementing` / `reviewing` / `testing` / `pushing`) can be assigned to that phase. Other tags (`issue`, `browser`, …) are free-form.

![Sidekick list, with built-in and custom Sidekicks grouped by phase tag](../../../../assets/screens/sidekicks.png)

### Built-in Sidekicks (7)

| Name | Tags | Role |
| --- | --- | --- |
| `planning-default` | planning | Analyze the task and create an implementation plan |
| `implementing-default` | implementing | Implement according to the plan |
| `reviewing-default` | reviewing | Review one's own implementation and fix issues |
| `testing-default` | testing | Run tests for the implemented code |
| `pushing-default` | pushing | Commit, push, and create the PR |
| `issue-default` | issue | Read and interpret issue-driven tasks |
| `browser-ops` | browser | Browser operations |

Built-ins are customizable: editing one creates a copy in the user layer without touching the original (copy-on-write). A user-layer Sidekick with the same name takes precedence.

## Unit — defining the execution team

Units are created and edited from the project workspace. The main settings:

| Setting | Contents |
| --- | --- |
| `unitType` | The phase-loop definition (TOML). Built-in: `devops` (planning → implementing → reviewing → testing → pushing) |
| `phaseConfig` | Per-phase Sidekick assignment and enable/disable. Only Sidekicks matching the phase's tags can be assigned |
| `workerType` / `workerModel` | Worker type (claude / codex) and model |
| `selfReviewMaxAttempts` | Self-review retry limit (default 2; can be overridden per task) |
| `reviewSubagent` / `implementSubagent` | Subagent delegation settings (agent / model / extra args) |
| `systemPrompt` | Extra instructions shared across the Unit |

The phase vocabulary is not fixed: adding a UnitType (TOML) lets you define custom phase names and ordering.

:::note[About adding UnitTypes]
UnitType TOML definitions cannot currently be created or edited in the UI (the only built-in is `devops`). A future update will make it possible to add UnitTypes beyond `devops`.
:::

## Operation — the execution run

Each time a Unit runs, one Operation is in flight. It ties together phase transitions, execution logs, and artifacts (branch, PR), with the following controls:

- **Plan approval** — pause for review after the planning phase completes
- **Test-failure rollback** — a failing testing phase rolls back to reviewing for fixes
- **Self-review retries** — review fixes repeat up to `selfReviewMaxAttempts`
- **Stall detection** — worker silence is judged in stages (activity monitoring → idle detection → a 5-minute cap), with an LLM "still working?" classification to suppress false positives

For the full task lifecycle, see [Tasks and the worktree model](/docs/concepts/tasks-and-worktrees/).
