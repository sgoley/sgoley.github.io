(() => {
  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------------------------------------------------------------------------
  // 1. Hero Interactive Solver Simulator (Probabilistic Blind SQL vs. Atlas)
  // ---------------------------------------------------------------------------
  const phrasings = [
    {
      label: '"Why did gross margin move?"',
      blindPath: {
        queries: ["GROUP BY month", "GROUP BY brand", "GROUP BY category, brand"],
        trap: "Overfits brand (in-sample R² 0.83)",
        outcome: "False narrative (3/10)",
        sqlCount: "4 SQL • 5.4M rows",
        convergence: "Divergent",
      },
      atlasPath: {
        card: "inspect_metric_map('gross_margin_pct')",
        verify: "0–1 targeted verification query",
        outcome: "Agreed ground truth (10/10)",
        sqlCount: "0–1 SQL • 0–0.2M rows",
        convergence: "100% Identical",
      },
    },
    {
      label: '"What drove margin variance?"',
      blindPath: {
        queries: ["GROUP BY supply_cost_usd", "GROUP BY store", "GROUP BY day"],
        trap: "Cites downstream proxy tautology",
        outcome: "Restates formula",
        sqlCount: "5 SQL • 8.9M rows",
        convergence: "Divergent",
      },
      atlasPath: {
        card: "inspect_metric_map('gross_margin_pct')",
        verify: "Blocks 3 proxies, jumps to top lever",
        outcome: "Agreed ground truth (10/10)",
        sqlCount: "0–1 SQL • 0–0.2M rows",
        convergence: "100% Identical",
      },
    },
    {
      label: '"Which segment hurt margin?"',
      blindPath: {
        queries: ["GROUP BY channel", "GROUP BY promo", "SELECT * FROM items"],
        trap: "Scans raw items, misses mix reversal",
        outcome: "10.2M rows scanned",
        sqlCount: "6 SQL • 10.2M rows",
        convergence: "Divergent",
      },
      atlasPath: {
        card: "inspect_metric_map('gross_margin_pct')",
        verify: "Reads Kitagawa alert → rollup verify",
        outcome: "Agreed ground truth (10/10)",
        sqlCount: "1 SQL • 0.25M rows",
        convergence: "100% Identical",
      },
    },
  ];

  let activeMode = "blind";
  let activePhrasing = 0;

  function renderHeroStage() {
    const svg = document.getElementById("maze-svg");
    const verdict = document.getElementById("stage-verdict");
    if (!svg || !verdict) return;

    const p = phrasings[activePhrasing];
    const isAtlas = activeMode === "atlas";

    if (!isAtlas) {
      svg.innerHTML = `
        <defs>
          <marker id="arr-coral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff6661" />
          </marker>
          <marker id="arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#465b80" />
          </marker>
        </defs>

        <!-- Prompt node -->
        <rect x="12" y="92" width="132" height="58" rx="10" fill="#0d1e40" stroke="#55a6ff" stroke-width="1.5"/>
        <text x="78" y="114" text-anchor="middle" fill="#8ba2c4" font-family="JetBrains Mono" font-size="9">PROBABILISTIC LLM</text>
        <text x="78" y="133" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="10.5" font-weight="600">Phrasing #${activePhrasing + 1}</text>

        <!-- Divergent wandering paths -->
        <path d="M 144 108 C 185 108, 185 40, 224 40" fill="none" stroke="${activePhrasing === 0 ? '#ff6661' : '#35496c'}" stroke-width="${activePhrasing === 0 ? 2.4 : 1.3}" stroke-dasharray="${activePhrasing === 0 ? '' : '4 4'}" marker-end="${activePhrasing === 0 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 144 121 L 224 121" fill="none" stroke="${activePhrasing === 1 ? '#ff6661' : '#35496c'}" stroke-width="${activePhrasing === 1 ? 2.4 : 1.3}" stroke-dasharray="${activePhrasing === 1 ? '' : '4 4'}" marker-end="${activePhrasing === 1 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 144 134 C 185 134, 185 202, 224 202" fill="none" stroke="${activePhrasing === 2 ? '#ff6661' : '#35496c'}" stroke-width="${activePhrasing === 2 ? 2.4 : 1.3}" stroke-dasharray="${activePhrasing === 2 ? '' : '4 4'}" marker-end="${activePhrasing === 2 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>

        <!-- Middle exploratory queries -->
        <rect x="228" y="16" width="138" height="48" rx="8" fill="${activePhrasing === 0 ? 'rgba(255,102,97,0.14)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 0 ? '#ff6661' : 'rgba(255,255,255,0.1)'}"/>
        <text x="297" y="36" text-anchor="middle" fill="${activePhrasing === 0 ? '#ffd0ce' : '#647aa0'}" font-family="JetBrains Mono" font-size="9.2">GROUP BY brand</text>
        <text x="297" y="52" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">High-cardinality trap</text>

        <rect x="228" y="97" width="138" height="48" rx="8" fill="${activePhrasing === 1 ? 'rgba(255,102,97,0.14)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 1 ? '#ff6661' : 'rgba(255,255,255,0.1)'}"/>
        <text x="297" y="117" text-anchor="middle" fill="${activePhrasing === 1 ? '#ffd0ce' : '#647aa0'}" font-family="JetBrains Mono" font-size="9.2">GROUP BY cost_usd</text>
        <text x="297" y="133" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">Proxy tautology</text>

        <rect x="228" y="178" width="138" height="48" rx="8" fill="${activePhrasing === 2 ? 'rgba(255,102,97,0.14)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 2 ? '#ff6661' : 'rgba(255,255,255,0.1)'}"/>
        <text x="297" y="198" text-anchor="middle" fill="${activePhrasing === 2 ? '#ffd0ce' : '#647aa0'}" font-family="JetBrains Mono" font-size="9.2">SCAN raw_items</text>
        <text x="297" y="214" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">10M+ row brute force</text>

        <!-- Arrows to divergent outputs -->
        <path d="M 366 40 L 396 40" stroke="${activePhrasing === 0 ? '#ff6661' : '#35496c'}" stroke-width="1.8" marker-end="${activePhrasing === 0 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 366 121 L 396 121" stroke="${activePhrasing === 1 ? '#ff6661' : '#35496c'}" stroke-width="1.8" marker-end="${activePhrasing === 1 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 366 202 L 396 202" stroke="${activePhrasing === 2 ? '#ff6661' : '#35496c'}" stroke-width="1.8" marker-end="${activePhrasing === 2 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>

        <!-- Outcome cards -->
        <rect x="400" y="16" width="128" height="48" rx="8" fill="${activePhrasing === 0 ? 'rgba(255,102,97,0.2)' : 'rgba(255,255,255,0.025)'}" stroke="${activePhrasing === 0 ? '#ff6661' : 'rgba(255,255,255,0.08)'}"/>
        <text x="464" y="37" text-anchor="middle" fill="${activePhrasing === 0 ? '#fff' : '#647aa0'}" font-family="Inter" font-size="10" font-weight="600">Story A (Overfit)</text>
        <text x="464" y="52" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="8.5">False narrative</text>

        <rect x="400" y="97" width="128" height="48" rx="8" fill="${activePhrasing === 1 ? 'rgba(255,102,97,0.2)' : 'rgba(255,255,255,0.025)'}" stroke="${activePhrasing === 1 ? '#ff6661' : 'rgba(255,255,255,0.08)'}"/>
        <text x="464" y="118" text-anchor="middle" fill="${activePhrasing === 1 ? '#fff' : '#647aa0'}" font-family="Inter" font-size="10" font-weight="600">Story B (Proxy)</text>
        <text x="464" y="133" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="8.5">Circular answer</text>

        <rect x="400" y="178" width="128" height="48" rx="8" fill="${activePhrasing === 2 ? 'rgba(255,102,97,0.2)' : 'rgba(255,255,255,0.025)'}" stroke="${activePhrasing === 2 ? '#ff6661' : 'rgba(255,255,255,0.08)'}"/>
        <text x="464" y="199" text-anchor="middle" fill="${activePhrasing === 2 ? '#fff' : '#647aa0'}" font-family="Inter" font-size="10" font-weight="600">Story C (Slow)</text>
        <text x="464" y="214" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="8.5">5.5× rows scanned</text>
      `;

      verdict.innerHTML = `
        <div class="verdict-cell">
          <div class="verdict-k">Cross-Phrasing Stability</div>
          <div class="verdict-v warn">${p.blindPath.convergence}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Warehouse Effort</div>
          <div class="verdict-v">${p.blindPath.sqlCount}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Observed Risk</div>
          <div class="verdict-v warn">${p.blindPath.outcome}</div>
        </div>
      `;
    } else {
      svg.innerHTML = `
        <defs>
          <marker id="arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#12c7b3" />
          </marker>
          <marker id="arr-lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#c7e01f" />
          </marker>
        </defs>

        <!-- All 3 phrasings converge -->
        <rect x="10" y="22" width="128" height="44" rx="8" fill="${activePhrasing === 0 ? 'rgba(18,199,179,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 0 ? '#12c7b3' : 'rgba(255,255,255,0.12)'}"/>
        <text x="74" y="48" text-anchor="middle" fill="${activePhrasing === 0 ? '#fff' : '#8ba2c4'}" font-family="Inter" font-size="10" font-weight="600">Phrasing #1</text>

        <rect x="10" y="100" width="128" height="44" rx="8" fill="${activePhrasing === 1 ? 'rgba(18,199,179,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 1 ? '#12c7b3' : 'rgba(255,255,255,0.12)'}"/>
        <text x="74" y="126" text-anchor="middle" fill="${activePhrasing === 1 ? '#fff' : '#8ba2c4'}" font-family="Inter" font-size="10" font-weight="600">Phrasing #2</text>

        <rect x="10" y="178" width="128" height="44" rx="8" fill="${activePhrasing === 2 ? 'rgba(18,199,179,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 2 ? '#12c7b3' : 'rgba(255,255,255,0.12)'}"/>
        <text x="74" y="204" text-anchor="middle" fill="${activePhrasing === 2 ? '#fff' : '#8ba2c4'}" font-family="Inter" font-size="10" font-weight="600">Phrasing #3</text>

        <!-- Converging lines into Variance Atlas -->
        <path d="M 138 44 C 174 44, 174 112, 206 112" fill="none" stroke="${activePhrasing === 0 ? '#12c7b3' : 'rgba(18,199,179,0.35)'}" stroke-width="${activePhrasing === 0 ? 2.4 : 1.4}" marker-end="url(#arr-cyan)"/>
        <path d="M 138 122 L 206 122" fill="none" stroke="${activePhrasing === 1 ? '#12c7b3' : 'rgba(18,199,179,0.35)'}" stroke-width="${activePhrasing === 1 ? 2.4 : 1.4}" marker-end="url(#arr-cyan)"/>
        <path d="M 138 200 C 174 200, 174 132, 206 132" fill="none" stroke="${activePhrasing === 2 ? '#12c7b3' : 'rgba(18,199,179,0.35)'}" stroke-width="${activePhrasing === 2 ? 2.4 : 1.4}" marker-end="url(#arr-cyan)"/>

        <!-- Deterministic Variance Atlas Hub -->
        <rect x="210" y="54" width="166" height="136" rx="12" fill="rgba(18,199,179,0.14)" stroke="#12c7b3" stroke-width="1.8"/>
        <text x="293" y="76" text-anchor="middle" fill="#12c7b3" font-family="JetBrains Mono" font-size="9" font-weight="700">VARIANCE ATLAS (&lt;0.4ms)</text>
        <text x="293" y="99" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono" font-size="9.5">1. top_driver: CV R² 0.72</text>
        <text x="293" y="118" text-anchor="middle" fill="#c7e01f" font-family="JetBrains Mono" font-size="9">2. regime_shift: +24.3 pp</text>
        <text x="293" y="137" text-anchor="middle" fill="#ffba4a" font-family="JetBrains Mono" font-size="9">3. dead_end: brand (CV&lt;0)</text>
        <text x="293" y="156" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="9">4. proxy: cost_usd (skip)</text>
        <text x="293" y="176" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">0 Warehouse Scans</text>

        <!-- Single surgical arrow to verified answer -->
        <path d="M 376 122 L 406 122" stroke="#c7e01f" stroke-width="2.4" marker-end="url(#arr-lime)"/>

        <!-- Agreed Output -->
        <rect x="410" y="74" width="120" height="96" rx="12" fill="rgba(199,224,31,0.12)" stroke="#c7e01f" stroke-width="1.6"/>
        <text x="470" y="102" text-anchor="middle" fill="#c7e01f" font-family="JetBrains Mono" font-size="8.5" font-weight="700">VERIFIED ANSWER</text>
        <text x="470" y="124" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="10.5" font-weight="700">Same Drivers</text>
        <text x="470" y="142" text-anchor="middle" fill="#d9e8ff" font-family="Inter" font-size="9.5">Same Residual</text>
        <text x="470" y="158" text-anchor="middle" fill="#12c7b3" font-family="JetBrains Mono" font-size="8.5">80/80 • 0 False</text>
      `;

      verdict.innerHTML = `
        <div class="verdict-cell">
          <div class="verdict-k">Cross-Phrasing Stability</div>
          <div class="verdict-v good">${p.atlasPath.convergence}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Warehouse Effort</div>
          <div class="verdict-v good">${p.atlasPath.sqlCount}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Observed Result</div>
          <div class="verdict-v good">${p.atlasPath.outcome}</div>
        </div>
      `;
    }
  }

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderHeroStage();
    });
  });

  document.querySelectorAll(".phrasing-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activePhrasing = Number(chip.dataset.phrasing);
      document.querySelectorAll(".phrasing-chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
      });
      renderHeroStage();
    });
  });

  renderHeroStage();

  // ---------------------------------------------------------------------------
  // 2. Interactive Variance Atlas Explorer (3 Real Domains)
  // ---------------------------------------------------------------------------
  const atlasDomains = {
    retail: [
      {
        id: "surcharge",
        pill: "Regime Shift • May Margin Surcharge",
        question: '"Company gross margin stayed near 68% in May. Did any specific operational slice silently collapse?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2023-05",
        drivers: [
          { name: "channel x promo_tier", base: 0, inc: 52.0, tag: "Step 1 • +52.0%" },
          { name: "+ store x product_type", base: 52.0, inc: 24.3, tag: "Step 2 • +24.3%" },
          { name: "hour_of_day", base: 0, inc: 0.4, dead: true, tag: "dead_end (<2%)" },
          { name: "day / week / month", base: 0, inc: 0.2, dead: true, tag: "dead_end (<2%)" },
        ],
        proxies: ["realized_discount_amt", "net_tax_amt", "supply_cost_usd"],
        deltaTitle: "Regime Shift vs. Trailing 12-Month Baseline",
        deltaChip: { text: "REGIME SHIFT +24.3 PP", cls: "chip-gold" },
        kitagawa: [
          { label: "Baseline CV R²", val: "0.031", cls: "kit-neu" },
          { label: "May 2023 CV R²", val: "0.274", cls: "kit-pos" },
          { label: "Top Moving Slices", val: "37.7%", cls: "kit-neg" },
        ],
        kitNote: "store × product_type jumped +24.31 pp over its trailing median. Top moving segments: Philadelphia beverages (37.7% vs 68.5% normal) and Brooklyn jaffles (37.7% vs 67.7% normal).",
        explainedPct: 76.3,
        stopDigging: false,
        actionTone: "alert",
        actionChip: { text: "DRILL TOP SHIFT", cls: "chip-gold" },
        actionText: "Start SQL verification directly at store × product_type for Philadelphia beverages & Brooklyn jaffles. Skip calendar and hour_of_day cuts.",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2023-05",
          stepwise_drivers: [
            { step: 1, label: "channel x promo_tier", incremental_r2: 0.520, cumulative_r2: 0.520 },
            { step: 2, label: "store x product_type", incremental_r2: 0.243, cumulative_r2: 0.763 },
          ],
          regime_shifts: [
            { label: "store x product_type", delta_r2: 0.2431, is_regime_shift: true, top_moving_segments: ["store=Philadelphia x product_type=beverage", "store=Brooklyn x product_type=jaffle"] },
          ],
          excluded_proxies: ["realized_discount_amt", "net_tax_amt", "supply_cost_usd"],
          unexplained_residual: { total_explained_r2: 0.763, stop_digging: false, recommended_next_action: "drill_top_driver" },
        },
      },
      {
        id: "simpsons",
        pill: "Simpson's Paradox • Summer Mix-Shift",
        question: '"Headline gross margin stayed flat at ~68% from June through August. Are unit margins actually healthy?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2023-07",
        drivers: [
          { name: "channel x promo_tier", base: 0, inc: 70.6, tag: "Step 1 • +70.6%" },
          { name: "store x product_type", base: 0, inc: 1.1, dead: true, tag: "dead_end (<2%)" },
          { name: "hour_of_day", base: 0, inc: 0.2, dead: true, tag: "dead_end (<2%)" },
        ],
        proxies: ["realized_discount_amt", "net_tax_amt", "supply_cost_usd"],
        deltaTitle: "Exact Symmetric Kitagawa Decomposition (channel × promo_tier)",
        deltaChip: { text: "SIMPSON'S PARADOX ALERT", cls: "chip-coral" },
        kitagawa: [
          { label: "Rate Effect", val: "−12.23 pp", cls: "kit-neg" },
          { label: "Mix Effect", val: "+9.22 pp", cls: "kit-pos" },
          { label: "Identity Error", val: "< 1e-14", cls: "kit-neu" },
        ],
        kitNote: "Unit margins dropped sharply inside every channel × promo segment, while revenue shifted away from low-margin flash promos toward high-margin in-store sales—masking the decline at the headline.",
        explainedPct: 70.6,
        stopDigging: false,
        actionTone: "alert",
        actionChip: { text: "VERIFY MIX VS RATE", cls: "chip-coral" },
        actionText: "Alert fired: verify_mix_vs_rate on channel × promo_tier. Do not report flat headline margin as stable unit economics.",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2023-07",
          delta_decomposition: {
            method: "kitagawa_mix_rate",
            driver_label: "channel x promo_tier",
            rate_effect: -0.1223,
            mix_effect: 0.0922,
            identity_error: 0.0,
            simpsons_paradox_alert: true,
          },
          unexplained_residual: { total_explained_r2: 0.706, stop_digging: false, recommended_next_action: "verify_mix_vs_rate" },
        },
      },
      {
        id: "exogenous",
        pill: "Stop Digging • Feb Exogenous Outage",
        question: '"Orders fell 12,113 and gross margin dropped 3.5 pp in February. Which store or product caused it?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2023-02",
        drivers: [
          { name: "channel x promo_tier", base: 0, inc: 41.2, tag: "Baseline structure only" },
          { name: "store", base: 0, inc: 0.3, dead: true, tag: "dead_end (uniform drop)" },
          { name: "product_type", base: 0, inc: 0.1, dead: true, tag: "dead_end (uniform drop)" },
        ],
        proxies: ["realized_discount_amt", "net_tax_amt", "supply_cost_usd"],
        deltaTitle: "Uniform Cross-Segment Shock Signature (Zero Incident Labels)",
        deltaChip: { text: "STOP DIGGING • EXOGENOUS", cls: "chip-coral" },
        kitagawa: [
          { label: "Headline Z-Score", val: "−6.4 σ", cls: "kit-neg" },
          { label: "Segment Agreement", val: "100%", cls: "kit-neg" },
          { label: "SQL Rows Needed", val: "386 rows", cls: "kit-pos" },
        ],
        kitNote: "100% of major stores fell together by the same anomalous margin shift. Because no warehouse dimension differentiates the drop, the compiler fires uniform_exogenous_shock purely from warehouse stats.",
        explainedPct: 41.2,
        stopDigging: true,
        actionTone: "stop",
        actionChip: { text: "CHECK EXTERNAL CONTEXT", cls: "chip-coral" },
        actionText: "STOP DIGGING SQL: uniform_exogenous_shock detected. Escalate immediately to incident/Slack search → resolves to INC-2317 (Checkout gateway outage, Feb 6–13).",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2023-02",
          unexplained_residual: {
            total_explained_r2: 0.412,
            baseline_explained_r2: 0.684,
            unexplained_share: 0.588,
            headline_delta_z: -6.4,
            uniform_segment_shift_ratio: 1.0,
            stop_digging: true,
            stop_digging_reason: "uniform_exogenous_shock",
            recommended_next_action: "check_external_context",
          },
        },
      },
    ],
    ecommerce: [
      {
        id: "ecom-margin",
        pill: "Overfitting Guard • Gross Margin %",
        question: '"Which segmentation explains 2024 item gross margin, which columns are dead ends, and how much stays unexplained?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2024-12",
        drivers: [
          { name: "category x department", base: 0, inc: 71.9, tag: "Step 1 • +71.9% CV" },
          { name: "brand (high-card)", base: 0, inc: 0.0, dead: true, tag: "overfits_cv (REJECTED)" },
          { name: "traffic x country", base: 0, inc: 0.3, dead: true, tag: "dead_end (<2%)" },
          { name: "day / week / month", base: 0, inc: 0.1, dead: true, tag: "dead_end (98% lost)" },
        ],
        proxies: ["sale_price", "gross_profit", "status", "returned", "returned_at", "shipped_at"],
        deltaTitle: "In-Sample Trap vs. Out-of-Fold Ground Truth (Blind A/B Q6)",
        deltaChip: { text: "PREVENTED FALSE NARRATIVE", cls: "chip-lime" },
        kitagawa: [
          { label: "Blind SQL Agent", val: "brand (3/10)", cls: "kit-neg" },
          { label: "Atlas Ground Truth", val: "cat × dept", cls: "kit-pos" },
          { label: "Unexplained Share", val: "28.1%", cls: "kit-neu" },
        ],
        kitNote: "In our blind A/B test, the SQL-only agent got fooled by in-sample brand overfitting (claiming 17.2% unexplained). With the Atlas, Treatment answered 10/10 with 0 SQL queries.",
        explainedPct: 71.9,
        stopDigging: false,
        actionTone: "normal",
        actionChip: { text: "0 SQL QUERIES NEEDED", cls: "chip-cyan" },
        actionText: "Primary driver is category × department (71.9% CV R²; 28.1% unexplained). Reject brand (overfits_cv), calendar rollups, and all 6 outcome/lifecycle proxies.",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2024-12",
          stepwise_drivers: [{ step: 1, label: "category x department", standalone_r2: 0.719, incremental_r2: 0.719, cumulative_r2: 0.719 }],
          dead_ends: [
            { dimension: "brand", reason: "overfits_cv" },
            { dimension: "traffic", reason: "below_variance_threshold" },
            { dimension: "created_day", reason: "below_variance_threshold" },
          ],
          excluded_proxies: ["gross_profit", "returned", "returned_at", "sale_price", "shipped_at", "status"],
          unexplained_residual: { total_explained_r2: 0.719, unexplained_share: 0.281, stop_digging: false },
        },
      },
      {
        id: "ecom-returns",
        pill: "Negative Control • Return Rate",
        question: '"A PM wants to target a return-reduction campaign using warehouse dimensions. Which segment should they target?"',
        metricId: "return_rate",
        metricType: "ratio",
        window: "2024-12",
        drivers: [
          { name: "brand", base: 0, inc: 0.0, dead: true, tag: "overfits_cv (R² < 0)" },
          { name: "category", base: 0, inc: 0.0, dead: true, tag: "below_variance_threshold" },
          { name: "center / country", base: 0, inc: 0.1, dead: true, tag: "below_variance_threshold" },
          { name: "traffic / clock", base: 0, inc: 0.4, dead: true, tag: "below_variance_threshold" },
        ],
        proxies: ["status", "returned", "returned_at", "shipped_at"],
        deltaTitle: "Why Telling the PM 'No Signal' Saves Real Budget",
        deltaChip: { text: "99.4% UNEXPLAINED", cls: "chip-gold" },
        kitagawa: [
          { label: "In-Sample Brand Fit", val: "37.6% (FAKE)", cls: "kit-neg" },
          { label: "Out-of-Fold CV R²", val: "< 0.00", cls: "kit-pos" },
          { label: "Unexplained Share", val: "99.4%", cls: "kit-neu" },
        ],
        kitNote: "88% of brand-month cells have fewer than 5 items, making naive SQL slicing look predictive when held-out error is worse than the monthly average. Atlas advises skipping warehouse targeting immediately.",
        explainedPct: 0.6,
        stopDigging: false,
        actionTone: "alert",
        actionChip: { text: "MONITOR / INSTRUMENT Y,Z", cls: "chip-gold" },
        actionText: "Do not launch a warehouse-targeted return campaign. Almost 99.4% of return-rate variance is unexplained by existing dimensions—instrument sizing/fit or product-defect telemetry first.",
        json: {
          metric_id: "return_rate",
          metric_type: "ratio",
          window: "2024-12",
          stepwise_drivers: [],
          dead_ends: [
            { dimension: "brand", standalone_r2: -0.04, reason: "overfits_cv" },
            { dimension: "category", standalone_r2: -0.001, reason: "below_variance_threshold" },
          ],
          excluded_proxies: ["returned", "returned_at", "shipped_at", "status"],
          unexplained_residual: { total_explained_r2: 0.006, unexplained_share: 0.994, recommended_next_action: "monitor_normal_variation" },
        },
      },
    ],
    finance: [
      {
        id: "fin-vol",
        pill: "Dispersion • Intraday Realized Vol",
        question: '"Daily OHLCV lost intraday jump structure. Which non-calendar grain actually captures realized volatility?"',
        metricId: "intraday_realized_vol",
        metricType: "dispersion",
        window: "2024-08",
        drivers: [
          { name: "time_of_day", base: 0, inc: 74.2, tag: "Step 1 • +74.2% (U-shape)" },
          { name: "+ dte_bucket", base: 74.2, inc: 10.6, tag: "Step 2 • +10.6%" },
          { name: "noise_ticker (120 IDs)", base: 0, inc: 0.0, dead: true, tag: "overfits_cv (REJECTED)" },
          { name: "trade_day", base: 0, inc: 0.5, dead: true, tag: "dead_end (<2%)" },
        ],
        proxies: ["next_day_pnl"],
        deltaTitle: "Cross-Domain Portability: Same Compiler, Financial Dispersion Metric",
        deltaChip: { text: "DISPERSION METRIC", cls: "chip-cyan" },
        kitagawa: [
          { label: "Open / Close U-Shape", val: "74.2% CV", cls: "kit-pos" },
          { label: "0–7 DTE Increment", val: "+10.6%", cls: "kit-pos" },
          { label: "120-Ticker Noise", val: "Rejected", cls: "kit-neu" },
        ],
        kitNote: "The exact same sufficient-statistics compiler discovers intraday time_of_day structure (open/close volatility U-shape) and rejects high-cardinality ticker noise without a single finance-specific code branch.",
        explainedPct: 84.8,
        stopDigging: false,
        actionTone: "normal",
        actionChip: { text: "DRILL TOP DRIVER", cls: "chip-cyan" },
        actionText: "Aggregate at time_of_day × dte_bucket rather than daily bars; ignore random single-ticker cuts and block forward-looking next_day_pnl proxy.",
        json: {
          metric_id: "intraday_realized_vol",
          metric_type: "dispersion",
          window: "2024-08",
          stepwise_drivers: [
            { step: 1, label: "time_of_day", incremental_r2: 0.742, cumulative_r2: 0.742 },
            { step: 2, label: "dte_bucket", incremental_r2: 0.106, cumulative_r2: 0.848 },
          ],
          dead_ends: [{ dimension: "noise_ticker", reason: "overfits_cv" }],
          excluded_proxies: ["next_day_pnl"],
          unexplained_residual: { total_explained_r2: 0.848, unexplained_share: 0.152, stop_digging: false },
        },
      },
      {
        id: "fin-brinson",
        pill: "Continuous • Portfolio Return & Macro Shock",
        question: '"Portfolio returns plunged in October. Was it sector allocation mix, stock selection, or a uniform macro shock?"',
        metricId: "portfolio_return",
        metricType: "continuous",
        window: "2024-10",
        drivers: [
          { name: "sector", base: 0, inc: 16.8, tag: "Normal baseline driver" },
          { name: "time_of_day", base: 0, inc: 0.4, dead: true, tag: "dead_end (<2%)" },
          { name: "noise_ticker", base: 0, inc: 0.0, dead: true, tag: "overfits_cv (REJECTED)" },
        ],
        proxies: ["next_day_pnl"],
        deltaTitle: "Notional-Weighted Kitagawa = Exact Brinson Attribution",
        deltaChip: { text: "STOP DIGGING • MACRO SHOCK", cls: "chip-coral" },
        kitagawa: [
          { label: "Selection (Rate)", val: "−3.50%", cls: "kit-neg" },
          { label: "Allocation (Mix)", val: "+0.02%", cls: "kit-neu" },
          { label: "Sector Uniformity", val: "100%", cls: "kit-neg" },
        ],
        kitNote: "Weighted continuous metrics automatically decompose into exact Brinson selection vs. allocation effects. Because all 4 sectors dropped simultaneously, stop_digging escalates to macro/news context.",
        explainedPct: 16.8,
        stopDigging: true,
        actionTone: "stop",
        actionChip: { text: "CHECK MACRO CONTEXT", cls: "chip-coral" },
        actionText: "STOP DIGGING: uniform_exogenous_shock across 100% of sectors. Escalate to macro releases, central-bank announcements, and volatility regimes rather than slicing tickers.",
        json: {
          metric_id: "portfolio_return",
          metric_type: "continuous",
          window: "2024-10",
          delta_decomposition: {
            method: "kitagawa_mix_rate",
            driver_label: "sector",
            rate_effect: -0.035,
            mix_effect: 0.0002,
            identity_error: 0.0,
          },
          unexplained_residual: {
            total_explained_r2: 0.168,
            uniform_segment_shift_ratio: 1.0,
            stop_digging: true,
            stop_digging_reason: "uniform_exogenous_shock",
            recommended_next_action: "check_external_context",
          },
        },
      },
    ],
  };

  let activeDomain = "retail";
  let activeScenarioIdx = 0;

  function renderExplorer() {
    const scenarios = atlasDomains[activeDomain];
    const s = scenarios[activeScenarioIdx] || scenarios[0];

    const pillsEl = document.getElementById("scenario-pills");
    pillsEl.innerHTML = scenarios
      .map(
        (item, idx) =>
          `<button class="scenario-pill ${idx === activeScenarioIdx ? "active" : ""}" data-idx="${idx}">${item.pill}</button>`
      )
      .join("");

    pillsEl.querySelectorAll(".scenario-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScenarioIdx = Number(btn.dataset.idx);
        renderExplorer();
      });
    });

    document.getElementById("scenario-question").textContent = s.question;
    document.getElementById("driver-chip").textContent = `${s.metricId} • ${s.metricType}`;

    document.getElementById("driver-bars").innerHTML = s.drivers
      .map((d) => {
        const barHtml = d.dead
          ? `<div class="driver-dead-bar" style="width:${Math.max(2, d.inc)}%"></div>`
          : `<div class="driver-base" style="width:${d.base}%"></div><div class="driver-inc" style="left:${d.base}%;width:${d.inc}%"></div>`;
        return `
          <div class="driver-row">
            <div class="driver-name ${d.dead ? "dead" : ""}">${d.name}</div>
            <div class="driver-track">${barHtml}</div>
            <div class="driver-num">${d.dead ? d.tag : `<strong>${d.tag}</strong>`}</div>
          </div>
        `;
      })
      .join("");

    document.getElementById("proxy-tags").innerHTML =
      `<span class="mini-tag">excluded_proxies:</span>` +
      s.proxies.map((p) => `<span class="mini-tag proxy">${p}</span>`).join("");

    document.getElementById("delta-title").textContent = s.deltaTitle;
    const dChip = document.getElementById("delta-chip");
    dChip.textContent = s.deltaChip.text;
    dChip.className = `status-chip ${s.deltaChip.cls}`;

    document.getElementById("kitagawa-grid").innerHTML = s.kitagawa
      .map(
        (k) => `
        <div class="kit-box">
          <div class="kit-label">${k.label}</div>
          <div class="kit-val ${k.cls}">${k.val}</div>
        </div>
      `
      )
      .join("");
    document.getElementById("kitagawa-note").textContent = s.kitNote;

    const unexp = Math.max(0, +(100 - s.explainedPct).toFixed(1));
    document.getElementById("gauge-explained").style.width = `${s.explainedPct}%`;
    document.getElementById("gauge-unexplained").style.width = `${unexp}%`;
    document.getElementById("meta-explained").textContent = `Explained (CV R²): ${s.explainedPct.toFixed(1)}%`;
    document.getElementById("meta-unexplained").textContent = `Unexplained: ${unexp.toFixed(1)}%`;

    const rChip = document.getElementById("residual-chip");
    rChip.textContent = s.actionChip.text;
    rChip.className = `status-chip ${s.actionChip.cls}`;

    const aBox = document.getElementById("action-box");
    aBox.className = `action-box ${s.actionTone === "stop" ? "stop" : s.actionTone === "alert" ? "alert" : ""}`;
    aBox.textContent = s.actionText;

    document.getElementById("json-preview").textContent = JSON.stringify(s.json, null, 2);
  }

  document.querySelectorAll(".domain-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeDomain = tab.dataset.domain;
      activeScenarioIdx = 0;
      document.querySelectorAll(".domain-tab").forEach((t) => t.classList.toggle("active", t === tab));
      renderExplorer();
    });
  });

  renderExplorer();

  // ---------------------------------------------------------------------------
  // 3. Blind A/B Benchmark Interactive Bar Chart
  // ---------------------------------------------------------------------------
  const abRows = [
    { q: "Q1 • May Surcharge", ctrlBytes: 6.03, trtBytes: 12.06, ctrlSql: 3, trtSql: 3, ctrlScore: 10, trtScore: 10 },
    { q: "Q2 • Simpson's Mix", ctrlBytes: 38.80, trtBytes: 1.57, ctrlSql: 2, trtSql: 2, ctrlScore: 10, trtScore: 10 },
    { q: "Q3 • Feb Outage", ctrlBytes: 1.31, trtBytes: 0.52, ctrlSql: 2, trtSql: 1, ctrlScore: 10, trtScore: 10 },
    { q: "Q4 • Jan Outage", ctrlBytes: 1.31, trtBytes: 0.52, ctrlSql: 2, trtSql: 1, ctrlScore: 10, trtScore: 10 },
    { q: "Q5 • Multi-KPI Map", ctrlBytes: 24.38, trtBytes: 0.0, ctrlSql: 2, trtSql: 0, ctrlScore: 10, trtScore: 10 },
    { q: "Q6 • Margin CV Trap", ctrlBytes: 9.96, trtBytes: 0.0, ctrlSql: 4, trtSql: 0, ctrlScore: 3, trtScore: 10, fail: true },
    { q: "Q7 • Return Rate", ctrlBytes: 1.57, trtBytes: 0.0, ctrlSql: 3, trtSql: 0, ctrlScore: 10, trtScore: 10 },
    { q: "Q8 • Funnel Grain", ctrlBytes: 3.67, trtBytes: 2.36, ctrlSql: 4, trtSql: 4, ctrlScore: 10, trtScore: 10 },
  ];

  let activeAb = "bytes";

  function renderAbChart() {
    const container = document.getElementById("ab-chart");
    if (!container) return;

    const maxVal = activeAb === "bytes" ? 39 : activeAb === "sql" ? 4 : 10;
    container.innerHTML = abRows
      .map((r) => {
        const c = activeAb === "bytes" ? r.ctrlBytes : activeAb === "sql" ? r.ctrlSql : r.ctrlScore;
        const t = activeAb === "bytes" ? r.trtBytes : activeAb === "sql" ? r.trtSql : r.trtScore;
        const cPct = Math.max(c > 0 ? 3 : 0, (c / maxVal) * 100);
        const tPct = Math.max(t > 0 ? 3 : 1, (t / maxVal) * 100);
        const fmt =
          activeAb === "bytes"
            ? `${c.toFixed(1)} vs <strong>${t.toFixed(1)} MB</strong>`
            : activeAb === "sql"
              ? `${c} vs <strong>${t} SQL</strong>`
              : `${c}/10 vs <strong>${t}/10</strong>`;
        return `
          <div class="ab-row">
            <div class="ab-q">${r.q}</div>
            <div class="ab-dual">
              <div class="ab-track"><div class="ab-ctrl ${r.fail ? "fail" : ""}" style="width:${cPct}%"></div></div>
              <div class="ab-track"><div class="ab-trt" style="width:${tPct}%"></div></div>
            </div>
            <div class="ab-val">${fmt}</div>
          </div>
        `;
      })
      .join("");
  }

  document.querySelectorAll(".ab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeAb = btn.dataset.ab;
      document.querySelectorAll(".ab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAbChart();
    });
  });

  renderAbChart();
})();
