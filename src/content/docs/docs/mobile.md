---
title: Using from your phone
description: Installing as a PWA, push notifications, and mobile-optimized controls.
---

AZITO works as a PWA (Progressive Web App). Add it to your home screen and you can check on agents and issue instructions from anywhere, with a near-native feel.

![Task detail on a phone, with commit, diff, and terminal tabs](../../../assets/screens/mobile-task.png)

## Setup

PWA installation and push notifications require HTTPS. We recommend using Tailscale's HTTPS certificates (see `AZITO_PUBLIC_URL` and friends in [Environment variables](/docs/reference/environment/)).

1. Open AZITO in your phone's browser and use "Add to Home Screen"
2. Allow push notifications from the notification settings

## Push notifications

Notifications arrive not only on task completion and failure, but whenever human judgment is needed: plan review pending, questions from agents, approval requests, and idle detection. "Let the agents run, look when notified" becomes a workable routine.

## Mobile optimizations

- **Touch-friendly terminal** — swipe scrolling plus quick-action keys (Enter / Esc / Ctrl+C / arrows)
- **Bottom-bar navigation** — one tap to projects, window list, active windows, and notifications
- **Task detail** — switch between commits, diff, and terminal in tabs. Review a diff and send a follow-up without leaving your phone
