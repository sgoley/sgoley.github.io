---
title: bqrest
author: Scott Goley
status: published
published: 2026-11-21
tags: [go, bigquery, rest, tui, data-platform, cloud-run]
shelf: install
part: Built
outcome: A self-hosted, read-only Go REST gateway for allowlisted BigQuery tables and columns, paired with a config TUI.
proof_label: Source
proof_url: https://github.com/sgoley/bqrest
---

# bqrest

Repository: [github.com/sgoley/bqrest](https://github.com/sgoley/bqrest)

`bqrest` is a self-hosted, read-only REST gateway for allowlisted BigQuery insights. It is built for on-demand, cursor-paged bulk reads that downstream systems can cache, without exposing arbitrary SQL or running a scheduled sync service.

## What it does

- **Strict allowlist configuration**: versioned JSON config with explicit projects, datasets, tables/views, enabled top-level columns, per-connection query/output limits, and per-consumer token grants.
- **Fail-closed validation**: rejects unknown keys, duplicate names or grants, missing runtime secrets, resources outside configured datasets, and empty column allowlists.
- **Built-in TUI**: inspect connections, consumers, and credential-reference status, load BigQuery dataset metadata, toggle exposed tables and columns, and atomically save validated configs without printing secrets or credential file paths.
- **Cloud Run bootstrap**: includes a one-click Cloud Run demo deployment to verify container startup and `/healthz`.
