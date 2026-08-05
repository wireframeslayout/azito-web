---
title: azt-* skills in depth
description: Roles, usage, and workflows of the 12 Claude Code skills provided by azt-harness.
---

azt-harness adds **12 skills** to Claude Code, organized into five groups.

| Group | Skills |
| --- | --- |
| Phase execution | `/azt-plan` `/azt-implement` `/azt-review` `/azt-test` `/azt-push` |
| Preparation | `/azt-prepare` `/azt-link` `/azt-issue` |
| Orchestration | `/azt-mission` |
| Sidekick management / general execution | `/azt-sidekick` `/azt-summon` |
| Infrastructure (MCP) | `azt-mcp` |

All skills talk to the AZITO REST API using the environment variables `AZITO_URL` (default `http://localhost:3001`) and `AZITO_UI_TOKEN`.

## The typical flow

<div class="sf-flow">
  <div class="sf-step sf-opt-en"><code>/azt-issue</code><span>create an issue</span></div>
  <div class="sf-conn" aria-hidden="true"></div>
  <div class="sf-step"><code>/azt-link &lt;task_id&gt; &lt;issue_url&gt;</code><span>link the issue to a task</span></div>
  <div class="sf-conn" aria-hidden="true"></div>
  <div class="sf-step"><code>/azt-prepare &lt;task_id&gt;</code><span>create the worktree and stand by</span></div>
  <div class="sf-conn" aria-hidden="true"></div>
  <div class="sf-step"><div class="sf-chain"><code>/azt-plan</code><span class="sf-a">→</span><code>/azt-implement</code><span class="sf-a">→</span><code>/azt-review</code><span class="sf-a">→</span><code>/azt-test</code><span class="sf-a">→</span><code>/azt-push</code></div><span>each skill suggests the next phase; push is terminal</span></div>
</div>

<style>
.sf-flow{display:flex;flex-direction:column;max-width:36rem;margin:1.5rem 0;font-size:var(--sl-text-sm)}
.sf-step{border:1px solid var(--sl-color-hairline);border-radius:.5rem;background:var(--sl-color-bg-nav);padding:.55rem 1rem;display:flex;flex-wrap:wrap;gap:.25rem .8rem;align-items:baseline}
.sf-step > span{color:var(--sl-color-gray-2)}
.sf-opt > span::after{content:'（任意）';color:var(--sl-color-gray-4);font-size:var(--sl-text-xs)}
.sf-opt-en > span::after{content:' (optional)';color:var(--sl-color-gray-4);font-size:var(--sl-text-xs)}
.sf-conn{width:2px;height:1.1rem;background:var(--sl-color-hairline);margin-left:1.6rem;position:relative}
.sf-conn::after{content:'';position:absolute;left:50%;bottom:0;width:.35rem;height:.35rem;border-right:2px solid var(--sl-color-hairline);border-bottom:2px solid var(--sl-color-hairline);transform:translateX(-50%) rotate(45deg)}
.sf-chain{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center}
.sf-chain > .sf-a{color:var(--sl-color-gray-4)}
</style>

For batch-running multiple tasks, use `/azt-mission` (below).

---

## Phase execution skills (5)

`/azt-plan` `/azt-implement` `/azt-review` `/azt-test` `/azt-push` are thin wrappers of identical structure, mapping 1:1 to the planning / implementing / reviewing / testing / pushing phases.

```
/azt-plan 143
```

1. Fetch the phase prompt via `GET /api/phase-prompts/<phase>?render=skill&task_id=<id>`
2. Follow the returned `prompt` — the body rendered server-side from the Sidekick that the task's Unit `phaseConfig` points at
3. Follow `nextPhase` in the response to suggest the next skill (e.g. `/azt-implement`). `/azt-push` is the final phase and ends with a completion report

The skills themselves are unaware of Sidekick internals. To change what a phase does, [swap the Sidekick](/docs/concepts/unit-sidekick-operation/), not the skill. Git operations in `/azt-push` are delegated to the Sidekick's bundled `scripts/push.sh`.

Questions go directly to the user. No marker strings like `AZITO_DONE` are involved.

---

## Preparation skills

### /azt-prepare — set up the working environment

```
/azt-prepare <task_id>
```

Finalizes the task's working directory and branch, creates the worktree, and stands by.

1. Fetch `workingDirectory` / `baseBranch` / `branch` from the task, project, and server settings
2. Confirm unset values interactively; suggest `task/<id>-<slug>` as the branch name and write the results back to the task
3. `git worktree add` at `<workingDirectory>/.worktrees/task-<id>` (errors out with no fallback on failure)
4. Move into the worktree, report readiness with `git status`, and suggest `/azt-plan`

### /azt-link — link an issue

```
/azt-link <task_id> <issue_url>
```

Parses a GitHub (`…/issues/123`) or GitLab (`…/-/issues/123`) issue URL and sets the task's `source` / `source_ref`. Asks before overwriting an existing link.

### /azt-issue — create an issue

```
/azt-issue [summary (optional)]
```

Interviews you about requirements and registers a GitHub Issue or AZITO task at implementation-ready detail. The implementation lives in the `issue-default` Sidekick; this skill is its wrapper.

---

## /azt-mission — orchestrating multiple tasks

A higher-order skill that batch-runs multiple AZITO tasks / GitHub Issues as a "mission".

```
/azt-mission [--parallel] [--base <branch>] [--project <id|slug>] <taskId | #issue>...
```

```bash
/azt-mission 143 144 145            # three tasks, serial
/azt-mission #270 #271 152          # issues become tasks first
/azt-mission --parallel 160 161 162 # parallel execution
```

| Option | Meaning |
| --- | --- |
| `--parallel` | Run in parallel (serial by default) |
| `--base <branch>` | Base of the integration branch / target of the final PR (default: project defaultBranch) |
| `--project <id\|slug>` | Project to import `#issue` into |

### How it proceeds

1. **Confirm settings** — base branch, integration-branch strategy, and subagent overrides in a single question
2. **Create the integration branch** — `mission/<slug>`, wiring each task's base / target
3. **Run and supervise** — instead of calling phase skills, it launches workers via `POST /api/units/:id/execute` and polls status:
   - `phase_review` → check the plan against acceptance criteria, approve or reject
   - `waiting_input` → answer pending questions
   - `failed` → inspect terminal output and recover
4. **Review and merge** — as each task completes (`review`), review the PR diff and squash-merge when clean; otherwise send follow-up fixes without merging
5. **Integration PR** — after all tasks finish, open one PR from the integration branch to base. **The final merge is left to the user**

Plan approvals, spec-level questions, forced runs under resource pressure, and the integration-PR merge always defer to the user.

Dependencies: `gh` (or `glab`), `jq`, `git`.

---

## Sidekick management / general execution

### /azt-sidekick — run Sidekicks by name

```
/azt-sidekick <sidekick_name...> [task_id]
```

Fetches the rendered body of each named Sidekick and follows it in order. **A trailing numeric argument is treated as task_id**, enabling `{{task.*}}` / `{{project.*}}` template expansion.

```bash
/azt-sidekick                       # no args → list as a table
/azt-sidekick pushing-default 42    # run in the context of task 42
/azt-sidekick robin falcon 42       # run several in order
```

Missing Sidekicks are skipped (never substituted) and the rest continue.

### /azt-summon — create Sidekicks from a conversation

```
/azt-summon [what to skill-ify (optional)]
```

Turns the current conversation's work into a Sidekick in the user layer; mentioning an existing one enters edit mode.

- Only **name / description / tags / isDefault** are confirmed — the body is drafted from the conversation
- A phase tag (planning–pushing) makes it assignable from a Unit's `phaseConfig`
- Editing a built-in copies it to the user layer (copy-on-write); deleting restores the built-in
- Deterministic steps belong in `scripts/`, with parameters passed as environment variables

Created Sidekicks run directly via `/azt-sidekick`, and automatically through the phase skills via their phase tags.

---

## azt-mcp — the MCP server

Not a slash command: a server exposing the AZITO API as Claude Code MCP tools, registered into `~/.claude/settings.json` by `setup.sh`.

| Tool | Contents |
| --- | --- |
| `azt_list_projects` | List projects |
| `azt_create_project` | Create a project (`name` required) |
| `azt_list_tasks` | List tasks (filter by `project_id` / `status` / `unit_id`) |
| `azt_create_task` | Create a task (`project_id`, `title` required) |
| `azt_list_units` | List Units |
| `azt_list_operations` | List running Operations |
| `azt_list_sidekicks` | List Sidekicks (bodies excluded) |
| `azt_render_sidekick` | Fetch a Sidekick's template-expanded body |
| `azt_get_phase_prompt` | Fetch a phase prompt |

Used for conversational operations like "register a task" or "what's running right now?". When connecting to a remote AZITO, set `AZITO_URL` to a reachable hostname (e.g. a Tailscale DNS name), not localhost.

## Related pages

- [azt-harness](/docs/reference/azt-harness/) — setup and bundled components
- [Unit, Sidekick, and Operation](/docs/concepts/unit-sidekick-operation/) — the execution model behind the skills
