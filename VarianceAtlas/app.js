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
  // 1. Hero Conceptual Workflow Model (Illustrative — not a phrasing benchmark)
  // ---------------------------------------------------------------------------
  const phrasings = [
    {
      label: '"Why did gross margin move?"',
      blindPath: {
        outcome: "Re-runs full discovery",
        sqlCount: "Exploratory SQL loop",
        convergence: "Prompt-dependent",
      },
      atlasPath: {
        outcome: "Shared starting prior",
        sqlCount: "0–1 verification SQL",
        convergence: "Same Atlas card",
      },
    },
    {
      label: '"What drove margin variance?"',
      blindPath: {
        outcome: "Risk of weak-cell noise",
        sqlCount: "Multi-pass GROUP BY",
        convergence: "Prompt-dependent",
      },
      atlasPath: {
        outcome: "Pre-screened CV drivers",
        sqlCount: "0–1 verification SQL",
        convergence: "Same Atlas card",
      },
    },
    {
      label: '"Which segment hurt margin?"',
      blindPath: {
        outcome: "Easy to miss mix shift",
        sqlCount: "Raw-table scan",
        convergence: "Prompt-dependent",
      },
      atlasPath: {
        outcome: "Kitagawa alert upfront",
        sqlCount: "Rollup verify SQL",
        convergence: "Same Atlas card",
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

        <rect x="12" y="92" width="132" height="58" rx="10" fill="#0d1e40" stroke="#55a6ff" stroke-width="1.5"/>
        <text x="78" y="114" text-anchor="middle" fill="#8ba2c4" font-family="JetBrains Mono" font-size="9">PROBABILISTIC LLM</text>
        <text x="78" y="133" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="10.5" font-weight="600">Phrasing #${activePhrasing + 1}</text>

        <path d="M 144 108 C 185 108, 185 40, 224 40" fill="none" stroke="${activePhrasing === 0 ? '#ff6661' : '#35496c'}" stroke-width="${activePhrasing === 0 ? 2.4 : 1.3}" stroke-dasharray="${activePhrasing === 0 ? '' : '4 4'}" marker-end="${activePhrasing === 0 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 144 121 L 224 121" fill="none" stroke="${activePhrasing === 1 ? '#ff6661' : '#35496c'}" stroke-width="${activePhrasing === 1 ? 2.4 : 1.3}" stroke-dasharray="${activePhrasing === 1 ? '' : '4 4'}" marker-end="${activePhrasing === 1 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 144 134 C 185 134, 185 202, 224 202" fill="none" stroke="${activePhrasing === 2 ? '#ff6661' : '#35496c'}" stroke-width="${activePhrasing === 2 ? 2.4 : 1.3}" stroke-dasharray="${activePhrasing === 2 ? '' : '4 4'}" marker-end="${activePhrasing === 2 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>

        <rect x="228" y="16" width="138" height="48" rx="8" fill="${activePhrasing === 0 ? 'rgba(255,102,97,0.14)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 0 ? '#ff6661' : 'rgba(255,255,255,0.1)'}"/>
        <text x="297" y="36" text-anchor="middle" fill="${activePhrasing === 0 ? '#ffd0ce' : '#647aa0'}" font-family="JetBrains Mono" font-size="9.2">Ad-hoc GROUP BY</text>
        <text x="297" y="52" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">Starts from scratch</text>

        <rect x="228" y="97" width="138" height="48" rx="8" fill="${activePhrasing === 1 ? 'rgba(255,102,97,0.14)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 1 ? '#ff6661' : 'rgba(255,255,255,0.1)'}"/>
        <text x="297" y="117" text-anchor="middle" fill="${activePhrasing === 1 ? '#ffd0ce' : '#647aa0'}" font-family="JetBrains Mono" font-size="9.2">Slice sparse cells</text>
        <text x="297" y="133" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">Needs manual CV check</text>

        <rect x="228" y="178" width="138" height="48" rx="8" fill="${activePhrasing === 2 ? 'rgba(255,102,97,0.14)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 2 ? '#ff6661' : 'rgba(255,255,255,0.1)'}"/>
        <text x="297" y="198" text-anchor="middle" fill="${activePhrasing === 2 ? '#ffd0ce' : '#647aa0'}" font-family="JetBrains Mono" font-size="9.2">SCAN raw_items</text>
        <text x="297" y="214" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">Heavy exploratory scan</text>

        <path d="M 366 40 L 396 40" stroke="${activePhrasing === 0 ? '#ff6661' : '#35496c'}" stroke-width="1.8" marker-end="${activePhrasing === 0 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 366 121 L 396 121" stroke="${activePhrasing === 1 ? '#ff6661' : '#35496c'}" stroke-width="1.8" marker-end="${activePhrasing === 1 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>
        <path d="M 366 202 L 396 202" stroke="${activePhrasing === 2 ? '#ff6661' : '#35496c'}" stroke-width="1.8" marker-end="${activePhrasing === 2 ? 'url(#arr-coral)' : 'url(#arr-dim)'}"/>

        <rect x="400" y="16" width="128" height="48" rx="8" fill="${activePhrasing === 0 ? 'rgba(255,102,97,0.2)' : 'rgba(255,255,255,0.025)'}" stroke="${activePhrasing === 0 ? '#ff6661' : 'rgba(255,255,255,0.08)'}"/>
        <text x="464" y="37" text-anchor="middle" fill="${activePhrasing === 0 ? '#fff' : '#647aa0'}" font-family="Inter" font-size="10" font-weight="600">Path A</text>
        <text x="464" y="52" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="8.5">Extra turns &amp; scans</text>

        <rect x="400" y="97" width="128" height="48" rx="8" fill="${activePhrasing === 1 ? 'rgba(255,102,97,0.2)' : 'rgba(255,255,255,0.025)'}" stroke="${activePhrasing === 1 ? '#ff6661' : 'rgba(255,255,255,0.08)'}"/>
        <text x="464" y="118" text-anchor="middle" fill="${activePhrasing === 1 ? '#fff' : '#647aa0'}" font-family="Inter" font-size="10" font-weight="600">Path B</text>
        <text x="464" y="133" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="8.5">Model-dependent rigor</text>

        <rect x="400" y="178" width="128" height="48" rx="8" fill="${activePhrasing === 2 ? 'rgba(255,102,97,0.2)' : 'rgba(255,255,255,0.025)'}" stroke="${activePhrasing === 2 ? '#ff6661' : 'rgba(255,255,255,0.08)'}"/>
        <text x="464" y="199" text-anchor="middle" fill="${activePhrasing === 2 ? '#fff' : '#647aa0'}" font-family="Inter" font-size="10" font-weight="600">Path C</text>
        <text x="464" y="214" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="8.5">2× SQL • 5.5× rows</text>
      `;

      verdict.innerHTML = `
        <div class="verdict-cell">
          <div class="verdict-k">Exploration Path</div>
          <div class="verdict-v warn">${p.blindPath.convergence}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Warehouse Pattern</div>
          <div class="verdict-v">${p.blindPath.sqlCount}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Failure Mode</div>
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

        <rect x="10" y="22" width="128" height="44" rx="8" fill="${activePhrasing === 0 ? 'rgba(18,199,179,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 0 ? '#12c7b3' : 'rgba(255,255,255,0.12)'}"/>
        <text x="74" y="48" text-anchor="middle" fill="${activePhrasing === 0 ? '#fff' : '#8ba2c4'}" font-family="Inter" font-size="10" font-weight="600">Phrasing #1</text>

        <rect x="10" y="100" width="128" height="44" rx="8" fill="${activePhrasing === 1 ? 'rgba(18,199,179,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 1 ? '#12c7b3' : 'rgba(255,255,255,0.12)'}"/>
        <text x="74" y="126" text-anchor="middle" fill="${activePhrasing === 1 ? '#fff' : '#8ba2c4'}" font-family="Inter" font-size="10" font-weight="600">Phrasing #2</text>

        <rect x="10" y="178" width="128" height="44" rx="8" fill="${activePhrasing === 2 ? 'rgba(18,199,179,0.16)' : 'rgba(255,255,255,0.03)'}" stroke="${activePhrasing === 2 ? '#12c7b3' : 'rgba(255,255,255,0.12)'}"/>
        <text x="74" y="204" text-anchor="middle" fill="${activePhrasing === 2 ? '#fff' : '#8ba2c4'}" font-family="Inter" font-size="10" font-weight="600">Phrasing #3</text>

        <path d="M 138 44 C 174 44, 174 112, 206 112" fill="none" stroke="${activePhrasing === 0 ? '#12c7b3' : 'rgba(18,199,179,0.35)'}" stroke-width="${activePhrasing === 0 ? 2.4 : 1.4}" marker-end="url(#arr-cyan)"/>
        <path d="M 138 122 L 206 122" fill="none" stroke="${activePhrasing === 1 ? '#12c7b3' : 'rgba(18,199,179,0.35)'}" stroke-width="${activePhrasing === 1 ? 2.4 : 1.4}" marker-end="url(#arr-cyan)"/>
        <path d="M 138 200 C 174 200, 174 132, 206 132" fill="none" stroke="${activePhrasing === 2 ? '#12c7b3' : 'rgba(18,199,179,0.35)'}" stroke-width="${activePhrasing === 2 ? 2.4 : 1.4}" marker-end="url(#arr-cyan)"/>

        <rect x="210" y="54" width="166" height="136" rx="12" fill="rgba(18,199,179,0.14)" stroke="#12c7b3" stroke-width="1.8"/>
        <text x="293" y="76" text-anchor="middle" fill="#12c7b3" font-family="JetBrains Mono" font-size="9" font-weight="700">VARIANCE ATLAS (&lt;0.4ms)</text>
        <text x="293" y="99" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono" font-size="9.5">1. stepwise CV R²</text>
        <text x="293" y="118" text-anchor="middle" fill="#c7e01f" font-family="JetBrains Mono" font-size="9">2. Kitagawa mix vs rate</text>
        <text x="293" y="137" text-anchor="middle" fill="#ffba4a" font-family="JetBrains Mono" font-size="9">3. dead_ends &amp; residual</text>
        <text x="293" y="156" text-anchor="middle" fill="#ff9c99" font-family="JetBrains Mono" font-size="9">4. YAML proxy tags</text>
        <text x="293" y="176" text-anchor="middle" fill="#93a9cc" font-family="Inter" font-size="9">0 Warehouse Scans</text>

        <path d="M 376 122 L 406 122" stroke="#c7e01f" stroke-width="2.4" marker-end="url(#arr-lime)"/>

        <rect x="410" y="74" width="120" height="96" rx="12" fill="rgba(199,224,31,0.12)" stroke="#c7e01f" stroke-width="1.6"/>
        <text x="470" y="102" text-anchor="middle" fill="#c7e01f" font-family="JetBrains Mono" font-size="8.5" font-weight="700">TARGETED VERIFY</text>
        <text x="470" y="124" text-anchor="middle" fill="#ffffff" font-family="Inter" font-size="10.5" font-weight="700">Half the SQL</text>
        <text x="470" y="142" text-anchor="middle" fill="#d9e8ff" font-family="Inter" font-size="9.5">Shared Baseline</text>
        <text x="470" y="158" text-anchor="middle" fill="#12c7b3" font-family="JetBrains Mono" font-size="8.5">11 vs 22 queries</text>
      `;

      verdict.innerHTML = `
        <div class="verdict-cell">
          <div class="verdict-k">Starting Point</div>
          <div class="verdict-v good">${p.atlasPath.convergence}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Warehouse Pattern</div>
          <div class="verdict-v good">${p.atlasPath.sqlCount}</div>
        </div>
        <div class="verdict-cell">
          <div class="verdict-k">Practical Win</div>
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
  // 2. Interactive Variance Atlas Explorer (Exact Compiled Values)
  // ---------------------------------------------------------------------------
  const atlasDomains = {
    retail: [
      {
        id: "surcharge",
        pill: "Compiled • May 2023 Regime Shift",
        question: '"Company gross margin stayed near 68.0% in May 2023. Which interaction shifted sharply relative to its trailing baseline?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2023-05",
        drivers: [
          { name: "store x promo_tier", base: 0, inc: 57.5, tag: "Step 1 • +57.5%" },
          { name: "+ product x channel", base: 57.5, inc: 41.8, tag: "Step 2 • +41.8%" },
          { name: "day / week / month", base: 0, inc: 0.0, dead: true, tag: "dead_end (<2%)" },
        ],
        proxies: ["net_tax_amt", "realized_discount_amt", "supply_cost_usd"],
        deltaTitle: "Regime Shift + Exact Kitagawa Check (Compiled May 2023 Card)",
        deltaChip: { text: "REGIME SHIFT +24.3 PP", cls: "chip-gold" },
        kitagawa: [
          { label: "store×product R²", val: "0.24 → 0.48", cls: "kit-pos" },
          { label: "Rate vs Mix (Step 1)", val: "+5.3 / −5.2 pp", cls: "kit-neu" },
          { label: "Identity Error", val: "6.9e-18", cls: "kit-neu" },
        ],
        kitNote: "Compiled May card: store × product_type jumped +24.31 pp over its trailing baseline (0.2414 → 0.4844), flagging Brooklyn jaffles and Philadelphia beverages as the top moving segments. Note: verifying unit supply_cost_usd still proved the surcharge—showing YAML proxy tags are context-dependent.",
        explainedPct: 99.3,
        stopDigging: false,
        actionTone: "alert",
        actionChip: { text: "VERIFY MIX VS RATE", cls: "chip-gold" },
        actionText: "Recommended action from compiled card: verify_mix_vs_rate, then inspect store × product_type shift (Brooklyn jaffles & Philadelphia beverages dropped to ~37.7% before recovering in June).",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2023-05",
          current_value: 0.6802,
          stepwise_drivers: [
            { step: 1, label: "store x promo_tier", incremental_r2: 0.5753, cumulative_r2: 0.5751 },
            { step: 2, label: "product_type x channel", incremental_r2: 0.4179, cumulative_r2: 0.993 },
          ],
          regime_shifts: [
            {
              label: "store x product_type",
              baseline_r2: 0.2414,
              current_r2: 0.4844,
              delta_r2: 0.2431,
              top_moving_segments: ["store=Brooklyn x product_type=jaffle", "store=Philadelphia x product_type=beverage"],
            },
          ],
          delta_decomposition: { method: "kitagawa_mix_rate", driver_label: "store x promo_tier", rate_effect: 0.0526, mix_effect: -0.0524, simpsons_paradox_alert: true },
          unexplained_residual: { total_explained_r2: 0.993, stop_digging: false, recommended_next_action: "verify_mix_vs_rate" },
        },
      },
      {
        id: "simpsons",
        pill: "Compiled • July 2023 Mix-Shift + Outage",
        question: '"Between June and July 2023, how much of the gross-margin shift came from within-segment rate drops vs. channel/promo mix?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2023-07",
        drivers: [
          { name: "week x promo_tier", base: 0, inc: 75.1, tag: "Step 1 • +75.1%" },
          { name: "+ channel", base: 75.1, inc: 16.5, tag: "Step 2 • +16.5%" },
          { name: "store / product_type", base: 0, inc: 0.0, dead: true, tag: "dead_end (<2%)" },
          { name: "hour_of_day", base: 0, inc: 0.0, dead: true, tag: "dead_end (<2%)" },
        ],
        proxies: ["net_tax_amt", "realized_discount_amt", "supply_cost_usd"],
        deltaTitle: "Exact Symmetric Kitagawa Decomposition (Compiled July 2023 Card)",
        deltaChip: { text: "SIMPSON'S + BROAD SHIFT", cls: "chip-coral" },
        kitagawa: [
          { label: "Rate Effect", val: "−12.23 pp", cls: "kit-neg" },
          { label: "Mix Effect", val: "+9.22 pp", cls: "kit-pos" },
          { label: "Net Headline Δ", val: "−3.01 pp", cls: "kit-neu" },
        ],
        kitNote: "Compiled July card: channel × promo_tier flagged a −12.23 pp rate drop partially offset by a +9.22 pp mix shift (simpsons_paradox_alert: true, identity error 3.05e-15). Because July also overlapped a 1-week partner dispute, stop_digging took action precedence.",
        explainedPct: 91.6,
        stopDigging: true,
        actionTone: "stop",
        actionChip: { text: "CHECK EXTERNAL CONTEXT", cls: "chip-coral" },
        actionText: "Compiled card triggers BOTH simpsons_paradox_alert (channel × promo_tier) AND check_external_context (uniform_segment_shift_ratio: 1.0 during the July partner dispute week).",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2023-07",
          current_value: 0.6496,
          stepwise_drivers: [
            { step: 1, label: "week x promo_tier", incremental_r2: 0.7538, cumulative_r2: 0.751 },
            { step: 2, label: "channel", incremental_r2: 0.1654, cumulative_r2: 0.9163 },
          ],
          delta_decomposition: {
            method: "kitagawa_mix_rate",
            driver_label: "channel x promo_tier",
            total_delta: -0.0301,
            rate_effect: -0.1223,
            mix_effect: 0.0922,
            identity_error: 3.05e-15,
            simpsons_paradox_alert: true,
          },
          unexplained_residual: { total_explained_r2: 0.9163, uniform_segment_shift_ratio: 1.0, stop_digging: true, recommended_next_action: "check_external_context" },
        },
      },
      {
        id: "exogenous",
        pill: "Compiled • Feb 2023 Broad Shift",
        question: '"Orders fell 12,113 and gross margin dropped 3.52 pp in February 2023. Did one store break, or did the whole business drop together?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2023-02",
        drivers: [
          { name: "week x promo_tier", base: 0, inc: 78.3, tag: "Step 1 • +78.3% (1-wk dip)" },
          { name: "+ channel", base: 78.3, inc: 14.8, tag: "Step 2 • +14.8%" },
          { name: "store / product_type", base: 0, inc: 0.0, dead: true, tag: "dead_end (uniform)" },
        ],
        proxies: ["net_tax_amt", "realized_discount_amt", "supply_cost_usd"],
        deltaTitle: "Broad Cross-Segment Shift Detection (Compiled Feb 2023 Card)",
        deltaChip: { text: "UNIFORM SHIFT • CHECK CONTEXT", cls: "chip-coral" },
        kitagawa: [
          { label: "Headline Δ", val: "−3.52 pp", cls: "kit-neg" },
          { label: "Store Agreement", val: "100%", cls: "kit-neg" },
          { label: "Synthetic Z-Score", val: "−394.6 σ", cls: "kit-neu" },
        ],
        kitNote: "Exact compiled Feb card: week × promo_tier explains 78.3% because the outage lasted one week (93.1% total explained), while 100% of stores moved together. Caveat: −394.6σ reflects the tight synthetic baseline, and uniformity flags broad shifts (policy OR outage), not guaranteed exogeneity.",
        explainedPct: 93.1,
        stopDigging: true,
        actionTone: "stop",
        actionChip: { text: "CHECK EXTERNAL CONTEXT", cls: "chip-coral" },
        actionText: "Broad cross-segment drop (uniform_segment_shift_ratio = 1.0 across all stores). Check incident logs or broad policy changes before slicing stores → resolves to INC-2317 (checkout gateway outage, Feb 6–13).",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2023-02",
          current_value: 0.6448,
          stepwise_drivers: [
            { step: 1, label: "week x promo_tier", incremental_r2: 0.7849, cumulative_r2: 0.7832 },
            { step: 2, label: "channel", incremental_r2: 0.1475, cumulative_r2: 0.9306 },
          ],
          unexplained_residual: {
            total_explained_r2: 0.9306,
            baseline_explained_r2: 0.9931,
            unexplained_share: 0.0694,
            headline_delta_z: -394.6154,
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
        pill: "Compiled • Dec 2024 Gross Margin %",
        question: '"Which segmentation explains 2024 e-commerce item gross margin, which columns add nothing, and how much remains unexplained?"',
        metricId: "gross_margin_pct",
        metricType: "ratio",
        window: "2024-12",
        drivers: [
          { name: "category x department", base: 0, inc: 74.3, tag: "Step 1 • +74.3% CV" },
          { name: "center", base: 0, inc: 0.3, dead: true, tag: "below_variance_threshold" },
          { name: "brand (sparse/mo)", base: 0, inc: 0.0, dead: true, tag: "coverage <80% / capped" },
          { name: "traffic / country", base: 0, inc: 0.0, dead: true, tag: "below_variance_threshold" },
        ],
        proxies: ["gross_profit", "returned", "returned_at", "sale_price", "shipped_at", "status"],
        deltaTitle: "Compiled Dec 2024 Card vs. Full-Year Sensitivity Note",
        deltaChip: { text: "CAT × DEPT LEADS", cls: "chip-cyan" },
        kitagawa: [
          { label: "Dec CV Explained", val: "74.3%", cls: "kit-pos" },
          { label: "2024 Median Unexp.", val: "28.1% (m=20)", cls: "kit-neu" },
          { label: "Full-Year Unexp.", val: "17.5%", cls: "kit-neu" },
        ],
        kitNote: "Compiled Dec card selects category × department (74.3% CV R²; 25.7% unexplained in Dec, 28.1% median across 12 months under m=20 shrinkage). Audit note: pooling the full year lowers unexplained share to 17.5% (matching Control's 17.2%), and brand fails monthly 80% coverage rather than having zero full-year signal.",
        explainedPct: 74.3,
        stopDigging: false,
        actionTone: "normal",
        actionChip: { text: "DRILL TOP DRIVER", cls: "chip-cyan" },
        actionText: "Primary driver is category × department. Adding brand on top degrades held-out fit. Exclude all 6 outcome/lifecycle fields tagged in YAML.",
        json: {
          metric_id: "gross_margin_pct",
          metric_type: "ratio",
          window: "2024-12",
          current_value: 0.5192,
          stepwise_drivers: [{ step: 1, label: "category x department", standalone_r2: 0.7428, incremental_r2: 0.7434, cumulative_r2: 0.7428 }],
          dead_ends: [
            { dimension: "brand", standalone_r2: -0.0006, reason: "overfits_cv" },
            { dimension: "center", standalone_r2: 0.0027, reason: "below_variance_threshold" },
            { dimension: "traffic", standalone_r2: -0.0001, reason: "below_variance_threshold" },
          ],
          excluded_proxies: ["gross_profit", "returned", "returned_at", "sale_price", "shipped_at", "status"],
          unexplained_residual: { total_explained_r2: 0.7428, unexplained_share: 0.2572, recommended_next_action: "drill_top_driver" },
        },
      },
      {
        id: "ecom-returns",
        pill: "Compiled • Dec 2024 Return Rate (Negative Result)",
        question: '"A PM wants to target a return-reduction campaign using warehouse dimensions. Which segment should they target?"',
        metricId: "return_rate",
        metricType: "ratio",
        window: "2024-12",
        drivers: [
          { name: "traffic x order_hour", base: 0, inc: 1.2, tag: "Step 1 • +1.2% (tiny)" },
          { name: "brand", base: 0, inc: 0.0, dead: true, tag: "overfits_cv (R² < 0)" },
          { name: "category / dept", base: 0, inc: 0.0, dead: true, tag: "below_variance_threshold" },
          { name: "center / country", base: 0, inc: 0.0, dead: true, tag: "below_variance_threshold" },
        ],
        proxies: ["gross_profit", "returned", "returned_at", "sale_price", "shipped_at", "status"],
        deltaTitle: "The Durable Win: Precomputed Default-On 'Don't Bother'",
        deltaChip: { text: "98.8% UNEXPLAINED", cls: "chip-lime" },
        kitagawa: [
          { label: "Dec Unexplained", val: "98.8%", cls: "kit-neu" },
          { label: "2024 Median Unexp.", val: "99.4%", cls: "kit-neu" },
          { label: "Treatment SQL Used", val: "0 queries", cls: "kit-pos" },
        ],
        kitNote: "Almost all return-rate variance is unexplained by existing warehouse dimensions (98.8% in Dec, 99.4% median across 2024). Handing the agent a precomputed 'nothing here' prevents wasted slicing and misguided targeting.",
        explainedPct: 1.2,
        stopDigging: false,
        actionTone: "alert",
        actionChip: { text: "MONITOR / INSTRUMENT Y,Z", cls: "chip-gold" },
        actionText: "Default-on negative result: skip warehouse-based return targeting. Instrument sizing/fit or product-defect telemetry before running a campaign.",
        json: {
          metric_id: "return_rate",
          metric_type: "ratio",
          window: "2024-12",
          current_value: 0.0943,
          stepwise_drivers: [{ step: 1, label: "traffic x order_hour", standalone_r2: 0.0123, incremental_r2: 0.0132, cumulative_r2: 0.0123 }],
          dead_ends: [
            { dimension: "brand", standalone_r2: -0.0062, reason: "overfits_cv" },
            { dimension: "category", standalone_r2: -0.0101, reason: "below_variance_threshold" },
          ],
          excluded_proxies: ["gross_profit", "returned", "returned_at", "sale_price", "shipped_at", "status"],
          unexplained_residual: { total_explained_r2: 0.0123, unexplained_share: 0.9877, recommended_next_action: "monitor_normal_variation" },
        },
      },
    ],
    finance: [
      {
        id: "fin-vol",
        pill: "Synthetic Fixture • Intraday Realized Vol",
        question: '"Portability test: can the exact same compiler discover intraday volatility structure on a dispersion metric?"',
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
        deltaTitle: "Synthetic Portability Proof: Same Compiler, Dispersion Metric",
        deltaChip: { text: "SYNTHETIC FIXTURE", cls: "chip-cyan" },
        kitagawa: [
          { label: "Open / Close U-Shape", val: "74.2% CV", cls: "kit-pos" },
          { label: "0–7 DTE Increment", val: "+10.6%", cls: "kit-pos" },
          { label: "120-Ticker Noise", val: "Rejected", cls: "kit-neu" },
        ],
        kitNote: "Compiled on a synthetic trading fixture to verify cross-domain API portability: the same sufficient-statistics compiler handles dispersion metrics, recovers intraday time_of_day structure, and rejects random high-cardinality ticker IDs.",
        explainedPct: 84.8,
        stopDigging: false,
        actionTone: "normal",
        actionChip: { text: "DRILL TOP DRIVER", cls: "chip-cyan" },
        actionText: "Aggregate at time_of_day × dte_bucket rather than daily bars; ignore random single-ticker cuts and exclude forward-looking next_day_pnl.",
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
        pill: "Synthetic Fixture • Brinson Portfolio Return",
        question: '"Portability test: does weighted Kitagawa produce exact Brinson selection-vs-allocation attribution on continuous returns?"',
        metricId: "portfolio_return",
        metricType: "continuous",
        window: "2024-10",
        drivers: [
          { name: "sector", base: 0, inc: 16.8, tag: "Baseline sector spread" },
          { name: "time_of_day", base: 0, inc: 0.4, dead: true, tag: "dead_end (<2%)" },
          { name: "noise_ticker", base: 0, inc: 0.0, dead: true, tag: "overfits_cv (REJECTED)" },
        ],
        proxies: ["next_day_pnl"],
        deltaTitle: "Notional-Weighted Kitagawa = Exact Brinson Attribution",
        deltaChip: { text: "SYNTHETIC • BROAD SHOCK", cls: "chip-coral" },
        kitagawa: [
          { label: "Selection (Rate)", val: "−3.50%", cls: "kit-neg" },
          { label: "Allocation (Mix)", val: "+0.02%", cls: "kit-neu" },
          { label: "Sector Agreement", val: "100%", cls: "kit-neg" },
        ],
        kitNote: "Synthetic portability test: notional-weighted continuous metrics decompose into exact Brinson selection vs. allocation effects. Because all sectors dropped together, the broad-shift flag escalates to macro context.",
        explainedPct: 16.8,
        stopDigging: true,
        actionTone: "stop",
        actionChip: { text: "CHECK MACRO CONTEXT", cls: "chip-coral" },
        actionText: "Broad cross-sector move detected (100% sector agreement). Check macro releases and volatility regimes alongside sector attribution.",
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
    { q: "Q6 • Margin (Rubric Gap)", ctrlBytes: 9.96, trtBytes: 0.0, ctrlSql: 4, trtSql: 0, ctrlScore: 3, trtScore: 10 },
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
              <div class="ab-track"><div class="ab-ctrl" style="width:${cPct}%"></div></div>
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
