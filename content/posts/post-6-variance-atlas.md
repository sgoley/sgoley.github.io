---
title: The Semantic Variance Atlas
author: Scott Goley
status: published
published: 2026-12-22
tags: [analytics, semantic-layer, agents, variance-atlas, mcp]
outcome: A pre-calculated map of statistically significant variance across every metric and business lever, grounding probabilistic AI agents before their first SQL query.
proof_label: Interactive page
proof_url: /VarianceAtlas/
---

# The Semantic Variance Atlas

[Open the interactive visual guide →](/VarianceAtlas/) · [Read the full technical spec (GitHub Gist)](https://gist.github.com/sgoley/47616d9e3c0b496f509343a7d4bfd1e1)

## The Mismatch Between Probabilistic Solvers and Analytics

An LLM agent is generative and probabilistic by nature. Ask two slightly rephrased versions of the same business question—*"Why did gross margin slip?"* vs. *"What drove margin variance this month?"*—and an agent left alone in a SQL warehouse will often explore different columns in different orders, stop at the first slice that sounds plausible, or get fooled by high-cardinality noise.

Analytics demands the opposite: an **agreed-upon, deterministic map of statistically significant variance** across every combination of dependent variable (KPI) and independent variable (business lever) in the semantic catalog.

For the past decade, BI teams paid analysts to run manual stepwise regression by hand—dragging dimensions into pivot tables until real KPI drivers surfaced. English-to-SQL agents speed up that grid search, but inherit its worst failure modes:

- **Phrasing sensitivity:** slightly different prompts produce divergent `GROUP BY` paths and conflicting executive narratives.
- **In-sample overfitting:** high-cardinality dimensions (`brand`, `sku`, `ticker`) look strongly predictive inside a naive SQL slice even when out-of-sample predictive power is negative.
- **Tautologies and exogenous blindness:** without explicit causal roles and an unexplained-residual boundary, agents cite accounting identities (*"margin fell because cost went up"*) or keep slicing SQL during an external outage whose real cause only exists in incident logs or Slack.

## Pre-Calculating the Map of the Maze

If a governed data sandbox is the maze an analyst agent has to solve, the **Semantic Variance Atlas** is a pre-calculated, multi-resolution map of that maze—compiled offline from semantic YAML and single-pass warehouse sufficient statistics, then mounted read-only into a host-brokered sandbox (`list_metric_maps`, `inspect_metric_map`, `<0.4 ms`, zero warehouse scans).

For every known metric (`additive`, `ratio`, `average`, `continuous`, and `dispersion`), each point-in-time Atlas card gives the agent five concrete answers before it writes a single query:

1. **Out-of-fold stepwise drivers (`stepwise_drivers`):** greedy forward 5-fold cross-validated incremental $R^2$ with shrinkage and minimum cell support—so Step 2 only counts *new* variance added on top of Step 1, and high-cardinality noise columns are pushed into `dead_ends` (`overfits_cv`).
2. **Trailing regime shifts (`regime_shifts`):** flags any dimension or interaction whose explanatory power just spiked relative to its 6–12 month baseline, surfacing the exact top moving segments.
3. **Exact mix-vs-rate delta decomposition (`delta_decomposition`):** additive waterfalls for sums, and exact symmetric Kitagawa / Brinson attribution for ratios, averages, and weighted continuous/dispersion metrics—automatically raising a `simpsons_paradox_alert` when opposing rate and mix effects hide a flat headline.
4. **Excluded downstream proxies (`excluded_proxies`):** parsed directly from semantic YAML (`causal_role: downstream_proxy`) so tautologies never enter candidate searches or narratives.
5. **Leak-free stop-digging gauge (`unexplained_residual`):** detects uniform cross-segment shocks and explained-variance collapses purely from warehouse statistics (zero incident labels), telling the agent to stop slicing SQL and check external incident or tribal context.

## What Happened in a Blind Head-to-Head A/B Test

To test whether the Atlas actually helps rather than just sounding good on paper, we compiled 506 read-only cards across 25 semantic metrics spanning two business stacks (synthetic retail with planted operational shocks + a 7-table e-commerce star schema), plus verified cross-domain portability on financial returns and intraday realized volatility.

We then ran two identical frontier analyst agents blindly across 8 executive diagnostic questions—**Control** (read-only SQL + semantic YAML + incident search) vs. **Treatment** (the exact same tools + read-only Variance Atlas):

- **Accuracy:** **80/80 (100%)** with the Atlas vs. **73/80 (91.3%)** without it (**0 vs. 1** false narratives—Control fell for in-sample `brand` overfitting on e-commerce gross margin and scored 3/10, while Treatment scored 10/10 with zero SQL queries).
- **SQL queries:** **11 vs. 22 (−50%)**, with 3 of 8 questions resolved at 100% accuracy and **0 SQL queries**.
- **Warehouse scan volume:** **−81.7% rows scanned** (4.68M vs. 25.60M) and **−80.4% physical bytes read** (17.0 MB vs. 87.0 MB), including **−95.9% bytes** on Simpson's paradox and **−99.7% rows** on exogenous outages.

For the interactive solver simulator, domain explorer, and per-question benchmark breakdown, open the [interactive Variance Atlas page](/VarianceAtlas/).
