---
title: Setting up autonomous execution
description: Define a Unit and run the plan-to-push autonomous loop.
---

How to hand the "plan → implement → review → test → push" loop to your agents.

## 1. Create a Unit

From the Unit view in the workspace, create a new Unit.

1. **Worker and model** — choose `claude` or `codex` and the model to use
2. **UnitType** — pick the built-in `devops` (planning → implementing → reviewing → testing → pushing)
3. **Self-review limit** — the retry cap for reviewing. Default is 2

![Unit list showing worker, model, and self-review counts](../../../../assets/screens/units.png)

## 2. Adjust per-phase Sidekicks (optional)

Start with the built-in `*-default` Sidekicks and swap only the phases that need it. For example:

- Assign a custom Sidekick with project-specific review criteria to reviewing
- Configure subagent delegation (`implementSubagent`) for the implementation phase, passing implementation rules reliably via files

## 3. Run tasks

Pick the Unit when creating a task and run it. While running:

- **Plan approval** — pause after planning to review the plan before implementation begins
- **Test-failure rollback** — failed tests roll back to reviewing for fixes
- **Stall detection** — silence is judged in stages, with retries when needed

## 4. Get notified, intervene when needed

With push notifications set up, plan reviews, questions, completions, and failures reach your phone. Let agents run overnight and review PRs in the morning.

:::tip
To drive phases interactively in Claude Code, use [azt-harness](/docs/reference/azt-harness/), which runs each phase as an `/azt-*` skill.
:::
