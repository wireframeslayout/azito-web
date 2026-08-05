---
title: Your first project
description: The basic flow from creating a project to opening windows and running tasks.
---

![Workspace with the task sidebar open](../../../assets/screens/tasks.png)

## Create a project

1. Open the project list from the leftmost rail and create a new project
2. Set the working directory (the root of a git repository)
3. Optionally set an icon (emoji) and a theme color — they appear on the project bar and tabs

Each project unifies windows, tasks, files, repositories, and Units into a single workspace. Switching projects is one click from the sidebar title dropdown, and tabs persist across projects.

## Open a window

From the "Windows" view in the sidebar, launch Claude Code / Codex / a plain terminal on a server. Opened windows appear as tabs in the main area and can be arranged into split layouts by dragging.

The terminal runs in full xterm.js mode with touch scrolling and quick-action keys (Enter / Esc / Ctrl+C / arrows).

## Run a task

1. In the "Tasks" view, open "All tasks" → "+ New task" (the task form opens as a dedicated tab)
2. Choose the Unit to run with, and base / target branches if needed
3. On execution, a dedicated Git worktree and terminal window are created, and the Unit's phase loop (e.g. Planning → Implementing → Reviewing → Testing → Pushing) begins

You can also link GitHub / GitLab issues directly from the form to create issue-driven tasks. See [GitHub / GitLab integration](/docs/guides/github-integration/).

## Next steps

- [Creating and configuring projects](/docs/guides/projects/) — settings, file browsing, repository view
- [Creating and running tasks](/docs/guides/tasks/) — creation paths, in-flight operations, reviewing diffs
- [Unit, Sidekick, and Operation](/docs/concepts/unit-sidekick-operation/) — how execution teams are composed
