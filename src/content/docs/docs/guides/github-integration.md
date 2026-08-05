---
title: GitHub / GitLab integration
description: Fetching issues and PRs/MRs, and creating tasks from issues.
---

Connect repositories to a project to work with issues and PRs / MRs directly from the workspace. Self-hosted GitLab is supported.

## What you can do

- **Fetch and search issues** — list and search the repository's issues and read their contents
- **Create tasks from issues** — link an issue in the task form and the agent reads and interprets it (handled by the `issue`-tagged Sidekick)
- **List PRs / MRs** — with status badges and branch info
- **Task badges** — tasks display task ID, issue number, and PR number badges to track the correspondence

## Setup

1. Connect a repository (GitHub / GitLab) in the project settings
2. Configure an access token (and the host URL for self-hosted GitLab)

## Interplay with task execution

- The pushing phase pushes the worktree branch and creates the PR / MR
- A skip-PR execution mode (skipPr) and target-branch selection are available
