---
title: ntfy-tui
author: Scott Goley
status: published
published: 2026-12-02
tags: [python, tui, cli, textual, ntfy, sqlite, homelab]
shelf: install
part: Built
outcome: A Textual terminal UI and CLI for ntfy with live streams, native OS notifications, an append-only SQLite archive, and lifecycle tracking.
proof_label: Source
proof_url: https://github.com/sgoley/ntfy-tui
---

# ntfy-tui

Repository: [github.com/sgoley/ntfy-tui](https://github.com/sgoley/ntfy-tui)

`ntfy-tui` is a terminal UI and CLI for [ntfy](https://ntfy.sh) built with Python and Textual. It subscribes to live topic streams, delivers native OS notifications, inspects server caches, and keeps a local append-only SQLite archive so messages remain searchable after the server cache expires.

## What it does

- **Live TUI**: server/topic tree, connection health, activity sparkline, lifecycle counts, filterable event table, detail inspector, raw JSON viewer, and publish composer.
- **Lifecycle reconstruction**: tracks active, cleared, deleted, and superseded notification states by sequence ID, redacting retained content when a publisher deletes a sequence.
- **Full CLI**: `history`, `archive`, `listen`, `publish`, `clear`, `delete`, and `sync` subcommands.
- **Homelab-friendly networking**: Bearer token or Basic auth, per-server custom CA bundles (for internal/Caddy CAs without disabling TLS verification), and incremental replication from permanent server archive feeds.
- **Native notifications**: macOS, Linux, and Windows notifications alongside the terminal view.

## Install

```bash
uvx --from git+https://github.com/sgoley/ntfy-tui ntfy-tui
```
