---
title: ATLAS-86
author: Scott Goley
status: published
published: 2026-11-20
tags: [python, flask, jira, confluence, terminal, local-web]
shelf: install
part: Built
outcome: A local-web Jira and Confluence client rendered as a keyboard-first 80s phosphor-green terminal, with no Node or frontend build step.
proof_label: Source
proof_url: https://github.com/sgoley/atlas86
---

# ATLAS-86

Repository: [github.com/sgoley/atlas86](https://github.com/sgoley/atlas86)

ATLAS-86 is a lightweight local-web client for Jira and Confluence styled as a phosphor-green 1980s terminal in your browser. It runs on Python and Flask with no Node runtime, no frontend framework, and no build step.

## What it does

- Works with both Atlassian Cloud and Jira/Confluence Server & Data Center.
- Keyboard-first navigation for browsing issues, boards, and Confluence pages locally at `127.0.0.1:8686`.
- Stores credentials via environment variables or `~/.atlas86.env` (`0600`) on the host; API tokens are never sent back to the browser or logged.

## Install

```bash
pipx install git+https://github.com/sgoley/atlas86
atlas86
```
