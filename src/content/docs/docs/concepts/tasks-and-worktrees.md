---
title: Tasks and the worktree model
description: Per-task worktrees and branches, stall detection, and cleanup.
---

AZITO creates a Git worktree and a terminal window per task, isolating each task's execution from the others.

## Branch and worktree conventions

| Item | Convention |
| --- | --- |
| Branch name | `task/<taskId>-<slug>` (slug auto-generated from the title); user-specified names also supported |
| Worktree path | `<workingDirectory>/.worktrees/task-<taskId>` |
| Base branch | Resolved in order: task setting → server setting → project default → `main` |

If you specify a branch name, an existing branch (local or `origin/`) is checked out; otherwise a new one is created. An execution mode that skips PR creation (skipPr) is available.

If worktree creation fails, the task fails immediately with no fallback (fail-fast).

## Task lifecycle

1. Starting a task creates the worktree and terminal window, then begins the phase loop defined by the Unit's UnitType
2. Phase starts, LLM inputs/outputs, commands, and status changes are recorded as execution logs
3. When all phases complete, the task enters review; inspect diffs and commits in the task detail
4. Sending a follow-up resumes execution

### Stall detection

Worker silence is judged in stages:

- **Activity monitoring** — terminal output tracked at roughly 30-second granularity
- **Idle detection** — after 2 minutes without output, fall back to an LLM "still working?" classification
- **Timeout** — 5 minutes maximum, extended while the classifier reports active work

Stalled or failed tasks can be retried; on server restart, in-flight tasks are auto-recovered (up to 3 concurrently).

### Session recovery

If an agent's pane is lost, it can be restarted from the saved session ID (equivalent to `claude --resume`). On task resume, context is restored from the execution logs.

## Archiving and cleanup

Finished tasks can be archived and later restored together with their worktree and terminal window. Deleting a task cleans up related resources in this order:

1. Destroy the terminal window
2. Remove the worktree (only when its path matches the `<workingDir>/.worktrees/task-<id>` convention; non-conforming paths are never deleted, for safety)
3. Delete temporary files (Local server only)
