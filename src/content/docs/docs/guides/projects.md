---
title: Creating and configuring projects
description: Project creation, settings (servers, repositories, secrets), file browsing, and the repository view.
---

Projects are AZITO's unit of work. Windows, tasks, files, repositories, and Units come together in each project's workspace.

## Create a project

1. From the global **Projects** list, choose "**New project**"
2. Fill in the form and hit **Create project**

| Field | Contents |
| --- | --- |
| Name / Slug | Required. Typing a name auto-generates the slug (`a-z0-9-`) |
| Description | Optional |
| Icon | An emoji, or an **uploaded image** (with crop, zoom, and pan editing) |
| Color | 10 presets plus a color picker. Reflected on the project bar and tabs |
| Repository URL / Default branch | The primary repository and base branch (default `main`) |
| Unit prompt | Extra instructions passed to agents project-wide |

## Project settings

After creation, manage details in project settings (the gear at the bottom of the sidebar). Five sections: **General / Repositories / Servers / Secrets / Danger**.

- **General** — everything from the creation form, plus a **default Unit**: used when a task is created without choosing a Unit
- **Repositories** — connect GitHub / GitLab repositories (provider, URL, access token; owner/repo parsed from the URL). Used by the [repository view](#repository-view)
- **Servers** — register where the project runs: server, working directory, branch, and session name. With multiple entries, each task can choose its target server
- **Secrets** — secrets passed to task runs as `AZITO_SECRET_<NAME>` (names are uppercase alphanumerics and `_`)
- **Danger** — project deletion

## File browsing (Files view)

The **Files** mode in the sidebar opens a file explorer rooted at the working directory.

- **Preview** — clicked files open in a tab. Syntax highlighting for TypeScript / JavaScript / JSON / CSS / HTML (XML) / Markdown / Python / Bash / YAML / SQL (other languages auto-detected). Markdown offers **source / preview / split** modes; images (PNG / JPEG / GIF / WebP / SVG) and PDFs render inline
- **Download** — from the button above the preview (50 MB limit, binary-safe)
- **Open in VS Code / Zed** — buttons above the preview open the file's **parent folder** over an SSH remote connection (Tailscale hostname auto-detected)
- **Git diff** — the button above the tree opens a diff tab for the whole working tree

## Repository view

The **Repositories** mode in the sidebar works with issues and PRs / MRs of connected repositories.

- **Issues tab** — a list with open / closed status dots and label chips. Search within the repository; "Load more" for pagination
- **Pull Requests tab** — a list with Open / Merged / Closed / Draft status badges and `head → base` branch chips. Click to open GitHub / GitLab
- **Create a task from an issue** — the "**Create task**" button on a list row or in the issue detail opens a task form pre-filled with the title, body, and issue link (`owner/repo#number`). Issues that already have a task show "View task" instead

For the full task flow, see [Creating and running tasks](/docs/guides/tasks/).
