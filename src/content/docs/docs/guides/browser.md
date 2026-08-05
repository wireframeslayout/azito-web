---
title: Agent browser operations
description: Launching Chromium and letting agents operate the browser over CDP.
---

AZITO supports **launching Chromium on the server and letting agents operate it**. Verification, screenshots, and web-UI checks can be delegated to agents as part of a task.

## How it works

1. `POST /api/browser/open` opens a Chromium (Playwright) tab on the server. The response includes a CDP endpoint
2. The agent connects to that tab via CDP (Chrome DevTools Protocol) to interact, type, and take screenshots
3. When done, the tab group is closed

The browser launches with a **persistent profile**, so signed-in sessions survive across runs. Available on both Local and Agent servers.

## The browser-ops Sidekick

The built-in `browser-ops` Sidekick (`browser` tag) provides the standard procedure: connection steps, login policy, and log hygiene (never leaking credentials into output). The routine connect / input / save / close steps ship as a helper script, so agents drive the browser through safe function calls.

```bash
/azt-sidekick browser-ops        # run browser operations following the standard procedure
```

## Installing the browser runtime

Chromium installs from the AZITO UI.

1. Open **Servers** from the global menu and go to the server's detail page
2. In the **Setup** section, press **Install** on the "**Browser runtime (Chromium)**" row (marked optional)
3. Under the hood this runs `npx playwright install chromium`, pinned to the same Playwright version the Hub uses (10-minute timeout). Only Chromium is installed
4. On Linux, the **Noto Sans CJK JP fonts are installed automatically** so Japanese pages render correctly (font failures are warnings only)

The same Setup section shows the install status and offers reinstallation. The procedure is identical for Local and Agent servers.

### Prerequisites

- **Node.js v24+** — required for `npx`. Install it from the Node.js row in Setup first if missing
- **Linux or macOS** — other operating systems are not supported
- On remote (Agent) servers, agents connect to the browser on that server
