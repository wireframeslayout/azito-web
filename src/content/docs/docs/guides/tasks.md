---
title: Creating and running tasks
description: Task creation paths, running with Units, plan approval, questions and follow-ups, reviewing diffs.
---

## Creating a task

There are three ways to create a task.

### 1. From the task form

In the **Tasks** sidebar mode, open "**All tasks**" and hit "**+ New task**" in the header. The form opens as a dedicated tab.

| Field | Contents |
| --- | --- |
| Title / Description | Title is required. The description becomes the agent's instructions — be specific |
| Server environment | Selectable when the project has multiple registered servers |
| Unit assignment | Falls back to the project's default Unit when unset |
| Working directory | With path completion once a server is chosen |
| Self-review limit | 0 (skip) to 3. Switching Units follows that Unit's default |
| Require plan approval | Pause for review after planning completes |
| Priority | Normal / High / Urgent |
| Skip PR | ON pushes to a work branch without a PR; OFF asks for a target branch |
| Base branch | The branch to fork from (with completion) |
| Subagent override | Override the Unit's review / implement subagents (provider, model) per task |

The "**Import from GitHub**" button at the top of the form pre-fills an existing issue's title, body, and link.

### 2. Directly from a GitHub / GitLab issue

The "**Create task**" buttons in the [repository view](/docs/guides/projects/#repository-view) (list rows and issue detail) open a pre-filled form. To link an issue to an *existing* task, use the task detail's **Git tab** → "Import from GitHub", choosing "link only" or "link and overwrite title/description".

### 3. From the API / agents

Besides `POST /api/tasks`, tasks can be created via the azt-mcp `azt_create_task` tool or the `/azt-issue` skill. See [azt-* skills in depth](/docs/reference/azt-skills/).

## Running a task

- **Unit assigned** — the "**Run**" button in the task detail header (also available from task list rows). If execution resources are tight, a warning offers a forced run
- **No Unit assigned** — the task detail's **Unit tab** becomes an assignment form: pick a Unit (project default pre-selected), branch name (auto-generated when empty), Skip PR, and working directory, then "**Assign and run**"

Execution creates the worktree and terminal window and starts the phase loop.

## While it runs

- **Progress** — the phase progress bar at the top of the Unit tab (current phase, self-review count) and a live WebSocket log
- **Plan approval** (plan review pending) — the plan's Markdown and a feedback box appear under the header, with three responses: "**Approve / Replan / Reject**"
- **Answering questions** (waiting for input) — the agent's questions appear as selects or free-form inputs; send answers with an optional extra comment
- **Follow-ups** — the input at the bottom of the log sends further instructions. Phase-prompt chips let you direct re-runs of specific phases
- **Stop / Retry** — "Stop" in the header while running. After 5 minutes without activity, a warning bar with a "Retry" button appears; failed tasks can also be retried

## What the task detail shows

The task detail is a multi-pane tab layout (the "+" menu re-opens closed tabs and adds browser tabs / windows).

| Tab | Contents |
| --- | --- |
| Description | The task description rendered as Markdown |
| Unit | Phase progress and execution log (assignment form when no Unit) |
| Git | Linked issue, branches (base → worktree), worktree path, PR link, and a **changed-file list** (click to focus that file in the diff tab) |
| Commits | The worktree's commit list; selecting one shows **that commit's diff** below |
| Diff | The whole worktree's **Git diff** against the base branch |
| Summary | The auto-generated summary on task completion |
| Terminal | One tab per window tied to the task, with activity indicators |

## Archiving and deletion

From the "…" menu in the header: edit, **archive** (restorable together with its worktree and window), and delete. For deletion-time cleanup, see [Tasks and the worktree model](/docs/concepts/tasks-and-worktrees/).
