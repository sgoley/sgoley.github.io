---
title: Glovebox
author: Scott Goley
status: published
published: 2026-12-11
tags: [python, data-engineering, sandbox, duckdb, dbt, snowflake, bigquery, ai, agents]
featured: 1
shelf: open
part: Built
outcome: An open, composable data-engineering sandbox spec and CLI with state carve-outs, logical time, governed tools, SPCS support, and slim OCI images.
proof_label: Docs
proof_url: https://scottgoley.com/glovebox/
repo: glovebox
---

# Glovebox

Documentation: [scottgoley.com/glovebox](https://scottgoley.com/glovebox/)  
Repository: [github.com/sgoley/glovebox](https://github.com/sgoley/glovebox)

Code sandboxes can treat Git as the whole world; data engineering cannot. Correctness depends on mutable warehouse state, logical time, sanitized representative data, blast-radius controls, and upstream operational context that should never turn into a live credential inside the container.

Glovebox defines an open `v1alpha1` manifest specification, CLI, and layered OCI image stack where agents reach into data ecosystems only through fixed, governed interfaces.

## What is built today

- **Manifest spec & CLI**: JSON Schema validation, `extends` inheritance overlays, and `validate`, `info`, and `plan` commands for dry-run lifecycle contracts.
- **Hardened local DuckDB lifecycle**: executable `up`, `reset`, and `down` commands with file carve-outs, copy checkpoints, and four-flag DuckDB lockdown.
- **Governed tool policy**: defaults to `governed-tools-only` (`allowRawSql: false`, `allowLiveUpstreamApis: false`), append-only tool audit logging, and fail-closed `glovebox selftest` checks.
- **Dual-layer orchestration contracts**: Director/Worker role prompt templates (`builtin://director`, retriever/writer/verifier workers), nonce-framed data envelopes, and receipt-backed verification gates.
- **Snowpark Container Services (SPCS)**: `glovebox spcs render` and mirroring scripts for zero-egress execution inside Snowflake.
- **Slim multi-arch OCI layers**: `core` → `dbt` → single-adapter images (`dbt-bigquery`, `dbt-snowflake`, `dbt-databricks`, `dbt-postgres`) for `linux/amd64` and `linux/arm64`.

## Roadmap

Glovebox is currently a `v1alpha1` abstract scaffold. Cloud carve-out executors (BigQuery, Snowflake, Databricks), upstream snapshot collectors, Arrow/Parquet referential-sampling extraction, multi-tick replay, and the governed MCP control-plane server are planned for subsequent phases.
