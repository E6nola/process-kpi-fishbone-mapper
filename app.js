(() => {
  const STORAGE_KEY = "bpr_fishbone_state_v1";

  const CATEGORIES = ["Man", "Machine", "Method", "Material", "Measurement", "Environment"];
  const CATEGORY_CODES = {
    Man: "MAN",
    Machine: "MAC",
    Method: "MTH",
    Material: "MAT",
    Measurement: "MSR",
    Environment: "ENV"
  };

  const SCENARIOS = {
    o2c: {
      id: "o2c",
      label: "Order-to-Cash",
      problemStatement: "Delayed Order-to-Cash & High Rework",
      monthlyVolume: 1200,
      hourlyRate: 45,
      primaryCauseId: "c5",
      nextId: 20,
      steps: [
        { id: "s1", name: "Sales Order Intake & Validation", asIsMin: 22, toBeMin: 3, asIsErr: 7.5, toBeErr: 0.5, lever: "Portal Schema Validation" },
        { id: "s2", name: "Credit Limit & Risk Check", asIsMin: 35, toBeMin: 2, asIsErr: 4.0, toBeErr: 0.2, lever: "Automated Rule Engine" },
        { id: "s3", name: "Multi-Tier Manager Approval", asIsMin: 48, toBeMin: 8, asIsErr: 3.0, toBeErr: 0.5, lever: "Threshold Auto-Routing" },
        { id: "s4", name: "ERP Fulfillment & PO Sync", asIsMin: 18, toBeMin: 1, asIsErr: 8.0, toBeErr: 0.1, lever: "Webhook ERP Integration" },
        { id: "s5", name: "3-Way Invoice Reconciliation", asIsMin: 29, toBeMin: 4, asIsErr: 6.5, toBeErr: 0.4, lever: "OCR + Auto-Matching" }
      ],
      causes: [
        { id: "c1", category: "Man", text: "Manual spreadsheet re-keying", active: true },
        { id: "c2", category: "Man", text: "Inconsistent triage training", active: true },
        { id: "c3", category: "Machine", text: "Siloed CRM and ERP databases", active: true },
        { id: "c4", category: "Machine", text: "Legacy batch nightly sync", active: true },
        { id: "c5", category: "Method", text: "Sequential email sign-offs", active: true },
        { id: "c6", category: "Method", text: "Unclear exception escalation", active: true },
        { id: "c7", category: "Material", text: "Incomplete customer tax IDs", active: true },
        { id: "c8", category: "Material", text: "Unstandardized PDF PO formats", active: true },
        { id: "c9", category: "Measurement", text: "No live SLA stage timers", active: true },
        { id: "c10", category: "Measurement", text: "Monthly lag in defect audit", active: true },
        { id: "c11", category: "Environment", text: "End-of-month volume spikes", active: true },
        { id: "c12", category: "Environment", text: "Cross-branch policy variance", active: true }
      ]
    },
    discharge: {
      id: "discharge",
      label: "Hospital Discharge",
      problemStatement: "Delayed Inpatient Discharge & Bed Turnaround",
      monthlyVolume: 850,
      hourlyRate: 62,
      primaryCauseId: "hd5",
      nextId: 40,
      steps: [
        { id: "hs1", name: "Attending Physician Sign-Off", asIsMin: 42, toBeMin: 9, asIsErr: 3.5, toBeErr: 0.4, lever: "Mobile EHR Alert Queue" },
        { id: "hs2", name: "Pharmacy Medication Reconciliation", asIsMin: 36, toBeMin: 7, asIsErr: 5.5, toBeErr: 0.5, lever: "E-Prescribing Cross-Check" },
        { id: "hs3", name: "Insurance & Billing Clearance", asIsMin: 54, toBeMin: 11, asIsErr: 7.0, toBeErr: 0.8, lever: "Pre-Discharge Claims API" },
        { id: "hs4", name: "Patient Aftercare Briefing", asIsMin: 24, toBeMin: 10, asIsErr: 4.0, toBeErr: 0.6, lever: "Structured Digital Checklist" },
        { id: "hs5", name: "Bed Turnover Dispatch", asIsMin: 28, toBeMin: 5, asIsErr: 2.5, toBeErr: 0.3, lever: "Auto Housekeeping Trigger" }
      ],
      causes: [
        { id: "hd1", category: "Man", text: "Ward nurse shift handoff gaps", active: true },
        { id: "hd2", category: "Man", text: "Delayed specialist rounds", active: true },
        { id: "hd3", category: "Machine", text: "Disconnected pharmacy queue", active: true },
        { id: "hd4", category: "Machine", text: "Manual payer eligibility portal", active: true },
        { id: "hd5", category: "Method", text: "Serial billing before clearance", active: true },
        { id: "hd6", category: "Method", text: "Paper discharge summary packets", active: true },
        { id: "hd7", category: "Material", text: "Missing diagnostic coding notes", active: true },
        { id: "hd8", category: "Measurement", text: "Unmonitored bed-ready latency", active: true },
        { id: "hd9", category: "Measurement", text: "No per-ward bottleneck report", active: true },
        { id: "hd10", category: "Environment", text: "Peak morning admission surge", active: true }
      ]
    },
    procure: {
      id: "procure",
      label: "Procurement PO",
      problemStatement: "Slow Purchase Order Cycle & Exceptions",
      monthlyVolume: 640,
      hourlyRate: 50,
      primaryCauseId: "pr3",
      nextId: 60,
      steps: [
        { id: "ps1", name: "Requisition Intake & Coding", asIsMin: 26, toBeMin: 4, asIsErr: 8.5, toBeErr: 0.6, lever: "Guided Catalog Intake" },
        { id: "ps2", name: "Vendor Quote Comparison", asIsMin: 44, toBeMin: 9, asIsErr: 4.5, toBeErr: 0.4, lever: "Contract Rate Lookup" },
        { id: "ps3", name: "Budget Owner Sign-Off", asIsMin: 38, toBeMin: 6, asIsErr: 2.0, toBeErr: 0.2, lever: "Parallel Tier Approval" },
        { id: "ps4", name: "PO Issuance & Supplier Ack", asIsMin: 19, toBeMin: 2, asIsErr: 5.0, toBeErr: 0.3, lever: "EDI Supplier Dispatch" },
        { id: "ps5", name: "Goods Receipt Verification", asIsMin: 25, toBeMin: 5, asIsErr: 6.0, toBeErr: 0.5, lever: "Barcode Mobile Receiving" }
      ],
      causes: [
        { id: "pr1", category: "Man", text: "Unassigned cost-center owners", active: true },
        { id: "pr2", category: "Machine", text: "No ERP budget check at intake", active: true },
        { id: "pr3", category: "Method", text: "Off-catalog free-text requests", active: true },
        { id: "pr4", category: "Method", text: "Manual PDF quote collection", active: true },
        { id: "pr5", category: "Material", text: "Stale vendor master price lists", active: true },
        { id: "pr6", category: "Material", text: "Mismatched unit-of-measure codes", active: true },
        { id: "pr7", category: "Measurement", text: "Hidden PO approval aging", active: true },
        { id: "pr8", category: "Measurement", text: "Quarterly spend variance audit", active: true },
        { id: "pr9", category: "Environment", text: "Quarter-end budget freeze rush", active: true },
        { id: "pr10", category: "Environment", text: "Regional tax compliance rules", active: true }
      ]
    }
  };

  function cloneScenario(scenarioId) {
    const src = SCENARIOS[scenarioId] || SCENARIOS.o2c;
    return {
      scenarioId: src.id,
      problemStatement: src.problemStatement,
      monthlyVolume: src.monthlyVolume,
      hourlyRate: src.hourlyRate,
      activeCategory: "All",
      primaryCauseId: src.primaryCauseId,
      nextId: src.nextId,
      steps: src.steps.map(s => ({ ...s })),
      causes: src.causes.map(c => ({ ...c }))
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.steps) && Array.isArray(parsed.causes)) {
          const fallback = cloneScenario("o2c");
          return {
            scenarioId: SCENARIOS[parsed.scenarioId] ? parsed.scenarioId : fallback.scenarioId,
            problemStatement: typeof parsed.problemStatement === "string" ? parsed.problemStatement : fallback.problemStatement,
            monthlyVolume: Math.max(1, Number(parsed.monthlyVolume) || fallback.monthlyVolume),
            hourlyRate: Math.max(1, Number(parsed.hourlyRate) || fallback.hourlyRate),
            activeCategory: parsed.activeCategory === "All" || CATEGORIES.includes(parsed.activeCategory) ? parsed.activeCategory : "All",
            primaryCauseId: parsed.primaryCauseId || (parsed.causes.find(c => c.active)?.id || ""),
            nextId: Number(parsed.nextId) || 100,
            steps: parsed.steps,
            causes: parsed.causes
          };
        }
      }
    } catch (_) {}
    return cloneScenario("o2c");
  }

  let state = loadState();
  let bannerTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showStatus(message) {
    const banner = document.getElementById("status-banner");
    const textEl = document.getElementById("status-banner-text");
    if (!banner || !textEl) return;
    textEl.textContent = message;
    banner.classList.add("is-visible");
    if (bannerTimer) window.clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => {
      banner.classList.remove("is-visible");
    }, 2600);
  }

  function wrapLines(text, maxChars, maxLines) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return ["Process Bottleneck"];
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (candidate.length <= maxChars) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}.` : word;
      }
      if (lines.length === maxLines - 1) break;
    }
    if (current && lines.length < maxLines) lines.push(current);
    const joined = words.join(" ");
    const rendered = lines.join(" ");
    if (rendered.length < joined.length && lines.length) {
      const last = lines[lines.length - 1];
      lines[lines.length - 1] = last.length > maxChars - 3 ? `${last.slice(0, maxChars - 3)}...` : `${last}...`;
    }
    return lines;
  }

  function getBottleneckStep() {
    if (!state.steps.length) return null;
    return state.steps.reduce((best, cur) =>
      Number(cur.asIsMin || 0) > Number(best.asIsMin || 0) ? cur : best,
      state.steps[0]
    );
  }

  function computeMetrics() {
    const totalAsIs = state.steps.reduce((a, s) => a + Math.max(0, Number(s.asIsMin || 0)), 0);
    const totalToBe = state.steps.reduce((a, s) => a + Math.max(0, Number(s.toBeMin || 0)), 0);
    const minSavedPerTx = totalAsIs - totalToBe;
    const reductionPct = totalAsIs > 0 ? (minSavedPerTx / totalAsIs) * 100 : 0;
    const annualHoursSaved = (minSavedPerTx / 60) * state.monthlyVolume * 12;
    const annualCostSaved = annualHoursSaved * state.hourlyRate;

    const avgAsIsErr = state.steps.length
      ? state.steps.reduce((a, s) => a + Math.max(0, Number(s.asIsErr || 0)), 0) / state.steps.length
      : 0;
    const avgToBeErr = state.steps.length
      ? state.steps.reduce((a, s) => a + Math.max(0, Number(s.toBeErr || 0)), 0) / state.steps.length
      : 0;
    const errDelta = avgAsIsErr - avgToBeErr;
    const bottleneck = getBottleneckStep();
    const activeCauses = state.causes.filter(c => c.active).length;

    return {
      totalAsIs,
      totalToBe,
      minSavedPerTx,
      reductionPct,
      annualHoursSaved,
      annualCostSaved,
      avgAsIsErr,
      avgToBeErr,
      errDelta,
      bottleneck,
      activeCauses
    };
  }

  function renderScenarioBar() {
    document.querySelectorAll(".scenario-pill").forEach(btn => {
      const active = btn.dataset.scenario === state.scenarioId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    const scenLabel = document.getElementById("settlement-scenario-label");
    if (scenLabel) {
      scenLabel.textContent = (SCENARIOS[state.scenarioId] || SCENARIOS.o2c).label;
    }
  }

  function renderCategoryDiscs() {
    document.querySelectorAll(".cat-disc").forEach(btn => {
      const active = btn.dataset.cat === state.activeCategory;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderKPIs() {
    const m = computeMetrics();

    document.getElementById("kpi-cycle-reduction").textContent = `${m.reductionPct.toFixed(1)}%`;

    const minTag = document.getElementById("kpi-minutes-tag");
    const minSign = m.minSavedPerTx >= 0 ? "-" : "+";
    const absMin = Math.round(Math.abs(m.minSavedPerTx));
    minTag.innerHTML = `<span class="sn-vertical-rl">${minSign}${absMin} MIN</span>`;

    document.getElementById("kpi-cycle-ratio").textContent = `${Math.round(m.totalAsIs)}m / ${Math.round(m.totalToBe)}m`;
    document.getElementById("kpi-cycle-sub").textContent = `${state.steps.length} workflow ${state.steps.length === 1 ? "stage" : "stages"}`;

    const errSign = m.errDelta >= 0 ? "-" : "+";
    document.getElementById("kpi-error-delta").textContent = `${errSign}${Math.abs(m.errDelta).toFixed(1)} pts`;
    document.getElementById("kpi-error-sub").textContent = `${m.avgAsIsErr.toFixed(1)}% to ${m.avgToBeErr.toFixed(1)}% avg error`;

    document.getElementById("kpi-bottleneck-time").textContent = m.bottleneck ? `${m.bottleneck.asIsMin} min` : "0 min";
    document.getElementById("kpi-bottleneck-name").textContent = m.bottleneck ? m.bottleneck.name : "No stages logged";

    document.getElementById("kpi-active-causes").textContent = `${m.activeCauses}/${state.causes.length}`;
    document.getElementById("kpi-causes-sub").textContent = "active";

    // Tri-Band Settlement Drawer
    document.getElementById("settle-asis").textContent = `${Math.round(m.totalAsIs)} min / tx`;
    document.getElementById("settle-tobe").textContent = `${Math.round(m.totalToBe)} min / tx`;
    document.getElementById("settle-volume").textContent = `${state.monthlyVolume.toLocaleString("en-US")} tx / mo`;

    const roundedCost = Math.round(m.annualCostSaved);
    const costPrefix = roundedCost < 0 ? "-$" : "$";
    document.getElementById("settle-cost").textContent = `${costPrefix}${Math.abs(roundedCost).toLocaleString("en-US")} (@ $${state.hourlyRate}/hr)`;

    document.getElementById("kpi-hours-saved").textContent = `${Math.round(m.annualHoursSaved).toLocaleString("en-US")} hrs`;
    document.getElementById("kpi-hours-sub").textContent = `At ${state.monthlyVolume.toLocaleString("en-US")} tx/month`;

    // Swiss Proportional Composition Tape
    const totalBase = Math.max(m.totalAsIs, m.totalToBe, 1);
    const bottleneckSaved = m.bottleneck ? Math.max(0, Number(m.bottleneck.asIsMin || 0) - Number(m.bottleneck.toBeMin || 0)) : 0;
    const totalSavedClamped = Math.max(0, m.minSavedPerTx);
    const otherSaved = Math.max(0, totalSavedClamped - bottleneckSaved);
    const residual = Math.max(0, m.totalToBe);
    const sumSeg = Math.max(1, bottleneckSaved + otherSaved + residual);

    const pctBottle = (bottleneckSaved / sumSeg) * 100;
    const pctOther = (otherSaved / sumSeg) * 100;
    const pctRes = Math.max(0, 100 - pctBottle - pctOther);

    const segB = document.getElementById("seg-bottleneck");
    const segS = document.getElementById("seg-saved");
    const segR = document.getElementById("seg-residual");

    segB.style.width = `${pctBottle.toFixed(2)}%`;
    segS.style.width = `${pctOther.toFixed(2)}%`;
    segR.style.width = `${pctRes.toFixed(2)}%`;

    segB.textContent = pctBottle >= 36 ? `BOTTLENECK ${pctBottle.toFixed(0)}%` : (pctBottle >= 14 ? `${pctBottle.toFixed(0)}%` : "");
    segS.textContent = pctOther >= 34 ? `RECLAIMED · ${pctOther.toFixed(0)}%` : (pctOther >= 14 ? `${pctOther.toFixed(0)}%` : "");
    segR.textContent = pctRes >= 26 ? `TO-BE ${pctRes.toFixed(0)}%` : (pctRes >= 11 ? `${pctRes.toFixed(0)}%` : "");

    document.getElementById("tape-total-note").textContent = `100% Baseline = ${Math.round(totalBase)} min`;
    document.getElementById("legend-bottleneck").textContent = `${Math.round(bottleneckSaved)}m (${pctBottle.toFixed(1)}%)`;
    document.getElementById("legend-saved").textContent = `${Math.round(otherSaved)}m (${pctOther.toFixed(1)}%)`;
    document.getElementById("legend-residual").textContent = `${Math.round(residual)}m (${pctRes.toFixed(1)}%)`;
  }

  function renderFishboneSvg() {
    const wrap = document.getElementById("fishbone-svg-wrap");
    const width = 1120;
    const height = 472;
    const spineY = 236;
    const spineStartX = 28;
    const headX = 898;

    const topCats = ["Man", "Machine", "Method"];
    const botCats = ["Material", "Measurement", "Environment"];
    const colXs = [285, 562, 839];

    let ribsSvg = "";

    const drawBranch = (cat, anchorX, isTop) => {
      const tipX = anchorX - 72;
      const tipY = isTop ? 58 : 414;
      const boxY = isTop ? 20 : 420;
      const boxW = 138;
      const boxH = 30;

      const allCatItems = state.causes.filter(c => c.category === cat && c.active);
      const visibleItems = allCatItems.slice(0, 5);
      const overflowCount = Math.max(0, allCatItems.length - visibleItems.length);

      const isFocused = state.activeCategory === cat;
      const isDimmed = state.activeCategory !== "All" && !isFocused;

      const ribColor = isDimmed ? "#E8E8EC" : "#1D1D1F";
      const ribWidth = isFocused ? "2.2" : "1.4";
      const headerFill = isFocused ? "#1D1D1F" : (isDimmed ? "#EFEFF2" : "#1D1D1F");
      const headerText = isFocused ? "#1D1D1F" : (isDimmed ? "#6E6E73" : "#FFFFFF");
      const headerStroke = isFocused ? "#1D1D1F" : (isDimmed ? "#E8E8EC" : "#1D1D1F");

      ribsSvg += `
        <line x1="${tipX}" y1="${tipY}" x2="${anchorX}" y2="${spineY}" stroke="${ribColor}" stroke-width="${ribWidth}"/>
        <g class="fishbone-cat-group" data-cat="${esc(cat)}" role="button" tabindex="0" aria-label="Filter ${esc(cat)} root causes (${allCatItems.length} active)">
          <rect x="${tipX - boxW / 2}" y="${boxY}" width="${boxW}" height="${boxH}" fill="${headerFill}" stroke="${headerStroke}" stroke-width="1"/>
          <text x="${tipX}" y="${boxY + 19}" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11.5" font-weight="600" letter-spacing="1.4" fill="${headerText}">${esc(cat.toUpperCase())} · ${allCatItems.length}</text>
        </g>
      `;

      if (!visibleItems.length) {
        const midX = (tipX + anchorX) / 2;
        const midY = (tipY + spineY) / 2;
        ribsSvg += `
          <text x="${(midX - 12).toFixed(1)}" y="${(midY + 4).toFixed(1)}" text-anchor="end" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12" font-style="italic" fill="#6E6E73">No active factors</text>
        `;
        return;
      }

      visibleItems.forEach((item, idx) => {
        const t = (idx + 1) / (visibleItems.length + 1);
        const bx = tipX + (anchorX - tipX) * t;
        const by = tipY + (spineY - tipY) * t;
        const isPrimary = item.id === state.primaryCauseId;
        const label = item.text.length > 26 ? `${item.text.slice(0, 24)}...` : item.text;
        const subX = bx - 170;

        const twigStroke = isPrimary ? "#1D1D1F" : (isDimmed ? "#E8E8EC" : "#6E6E73");
        const twigWidth = isPrimary ? "1.7" : "1";
        const textFill = isDimmed ? "#6E6E73" : "#1D1D1F";
        const textWeight = isPrimary ? "600" : "400";

        const nodeMarkup = isPrimary
          ? `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="8.5" fill="none" stroke="#6E6E73" stroke-width="2.4"/>
             <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.4" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.3"/>`
          : `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.4" fill="${isDimmed ? "#E8E8EC" : "#1D1D1F"}"/>`;

        ribsSvg += `
          <g class="fishbone-cause-node" data-id="${esc(item.id)}" role="button" tabindex="0" aria-label="Spotlight root cause: ${esc(item.text)}">
            <line x1="${subX.toFixed(1)}" y1="${by.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${twigStroke}" stroke-width="${twigWidth}"/>
            ${nodeMarkup}
            <text x="${(bx - 12).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="end" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12.5" font-weight="${textWeight}" fill="${textFill}">${esc(label)}</text>
          </g>
        `;
      });

      if (overflowCount > 0) {
        const badgeY = isTop ? spineY - 12 : spineY + 20;
        ribsSvg += `
          <text x="${(anchorX - 10).toFixed(1)}" y="${badgeY}" text-anchor="end" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="600" fill="#6E6E73">+${overflowCount} more</text>
        `;
      }
    };

    topCats.forEach((cat, i) => drawBranch(cat, colXs[i], true));
    botCats.forEach((cat, i) => drawBranch(cat, colXs[i], false));

    const headLines = wrapLines(state.problemStatement || "Process Bottleneck", 20, 3);
    const headBoxX = headX + 6;
    const headBoxW = 196;
    const headBoxH = 112;
    const headBoxY = spineY - headBoxH / 2;
    const textStartY = spineY - ((headLines.length - 1) * 17) / 2 + 13;

    const headTextSvg = headLines.map((ln, idx) =>
      `<text x="${headBoxX + headBoxW / 2}" y="${textStartY + idx * 18}" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="600" fill="#FFFFFF">${esc(ln)}</text>`
    ).join("");

    wrap.innerHTML = `
      <svg id="fishbone-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Ishikawa 6M Fishbone Root-Cause Diagram for ${esc(state.problemStatement)}">
        <rect x="0" y="0" width="${width}" height="${height}" fill="#F5F5F7"/>
        <line x1="${spineStartX}" y1="${spineY}" x2="${headX}" y2="${spineY}" stroke="#1D1D1F" stroke-width="2.4"/>
        <circle cx="${spineStartX}" cy="${spineY}" r="3.8" fill="#1D1D1F"/>
        <polygon points="${headX - 10},${spineY - 6} ${headX + 4},${spineY} ${headX - 10},${spineY + 6}" fill="#1D1D1F"/>
        ${ribsSvg}
        <rect x="${headBoxX}" y="${headBoxY}" width="${headBoxW}" height="${headBoxH}" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.5"/>
        <text x="${headBoxX + headBoxW / 2}" y="${headBoxY + 21}" text-anchor="middle" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="10" font-weight="600" letter-spacing="1.8" fill="#A1A1A6">EFFECT</text>
        <line x1="${headBoxX + 22}" y1="${headBoxY + 28}" x2="${headBoxX + headBoxW - 22}" y2="${headBoxY + 28}" stroke="#3A3A3C" stroke-width="1"/>
        ${headTextSvg}
      </svg>
    `;
  }

  function renderCauseRegistry() {
    const reg = document.getElementById("cause-registry");
    const filtered = (state.activeCategory === "All"
      ? state.causes
      : state.causes.filter(c => c.category === state.activeCategory)
    ).slice().sort((a, b) => {
      const aPri = a.id === state.primaryCauseId ? -1 : 0;
      const bPri = b.id === state.primaryCauseId ? -1 : 0;
      return aPri - bPri;
    });

    if (!filtered.length) {
      reg.innerHTML = `
        <div class="cause-empty">
          No root causes logged under <strong>${esc(state.activeCategory)}</strong>. Add one above to plot it on the Ishikawa diagram.
        </div>
      `;
      return;
    }

    reg.innerHTML = filtered.map(item => {
      const isPrimary = item.id === state.primaryCauseId;
      const code = CATEGORY_CODES[item.category] || item.category.slice(0, 3).toUpperCase();
      return `
        <div class="cause-row ${item.active ? "" : "is-inactive"} ${isPrimary ? "is-primary" : ""}">
          <label class="cause-check-label">
            <input type="checkbox" class="cause-toggle" data-id="${esc(item.id)}" ${item.active ? "checked" : ""}>
            <span class="cause-text-wrap">
              <span class="cause-cat-code">${esc(code)}${isPrimary ? " · PRIMARY CULPRIT" : ""}</span>
              <span class="cause-label-text">${esc(item.text)}</span>
            </span>
          </label>
          <div class="cause-row-actions">
            <button
              class="btn-spotlight ${isPrimary ? "is-primary" : ""}"
              data-id="${esc(item.id)}"
              type="button"
              aria-label="${isPrimary ? "Unmark primary culprit" : "Spotlight as primary culprit"}: ${esc(item.text)}"
              aria-pressed="${isPrimary ? "true" : "false"}"
              title="Spotlight on Fishbone SVG"
            >
              <svg class="icon-svg" width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="4.5"/>
              </svg>
            </button>
            <button
              class="btn-ghost-danger cause-delete"
              data-id="${esc(item.id)}"
              type="button"
              aria-label="Remove root cause: ${esc(item.text)}"
              title="Remove cause"
            >
              <svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderComparisonChart() {
    const wrap = document.getElementById("comparison-svg-wrap");
    const steps = state.steps;
    if (!steps.length) {
      wrap.hidden = true;
      wrap.innerHTML = "";
      return;
    }
    wrap.hidden = false;

    const bottleneck = getBottleneckStep();
    const width = 860;
    const rowH = 44;
    const padTop = 36;
    const height = padTop + steps.length * rowH + 10;
    const labelW = 248;
    const barArea = 480;
    const maxMin = Math.max(10, ...steps.map(s => Math.max(Number(s.asIsMin || 0), Number(s.toBeMin || 0))));

    const rowsSvg = steps.map((s, idx) => {
      const y = padTop + idx * rowH;
      const asIsVal = Math.max(0, Number(s.asIsMin || 0));
      const toBeVal = Math.max(0, Number(s.toBeMin || 0));
      const wAsIs = Math.max(asIsVal > 0 ? 4 : 0, (asIsVal / maxMin) * barArea);
      const wToBe = Math.max(toBeVal > 0 ? 4 : 0, (toBeVal / maxMin) * barArea);
      const delta = asIsVal - toBeVal;
      const deltaStr = delta >= 0 ? `-${delta}m` : `+${Math.abs(delta)}m`;
      const isBottle = bottleneck && bottleneck.id === s.id;
      const ord = String(idx + 1).padStart(2, "0");
      const label = s.name.length > 26 ? `${s.name.slice(0, 24)}...` : s.name;

      return `
        <line x1="0" y1="${y - 4}" x2="${width}" y2="${y - 4}" stroke="#E8E8EC" stroke-width="1"/>
        ${isBottle ? `<circle cx="10" cy="${y + 18}" r="4" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1"/>` : ""}
        <text x="24" y="${y + 22}" font-family="'Newsreader', Georgia, serif" font-size="13" font-weight="500" fill="#1D1D1F">${ord}</text>
        <text x="48" y="${y + 22}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12" font-weight="${isBottle ? "600" : "400"}" fill="#1D1D1F">${esc(label)}</text>
        <rect x="${labelW}" y="${y + 4}" width="${wAsIs.toFixed(1)}" height="11" fill="#1D1D1F"/>
        <text x="${(labelW + wAsIs + 8).toFixed(1)}" y="${y + 13}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="500" fill="#1D1D1F">${asIsVal}m</text>
        <rect x="${labelW}" y="${y + 19}" width="${wToBe.toFixed(1)}" height="11" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1"/>
        <text x="${(labelW + wToBe + 8).toFixed(1)}" y="${y + 28}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="600" fill="#6E6E73">${toBeVal}m</text>
        <text x="${width - 6}" y="${y + 22}" text-anchor="end" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="12" font-weight="600" fill="${delta < 0 ? "#C81E1E" : "#1D1D1F"}">${deltaStr}</text>
      `;
    }).join("");

    wrap.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="As-Is versus To-Be Cycle Time Comparison Chart per process stage">
        <rect x="${labelW}" y="8" width="12" height="10" fill="#1D1D1F"/>
        <text x="${labelW + 18}" y="17" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1.2" fill="#1D1D1F">AS-IS MANUAL (MIN)</text>
        <rect x="${labelW + 176}" y="8" width="12" height="10" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1"/>
        <text x="${labelW + 194}" y="17" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="11" font-weight="600" letter-spacing="1.2" fill="#1D1D1F">TO-BE TARGET (MIN)</text>
        <text x="${width - 6}" y="17" text-anchor="end" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="10.5" font-weight="600" letter-spacing="1.2" fill="#6E6E73">DELTA / TX</text>
        ${rowsSvg}
      </svg>
    `;
  }

  function renderStepsTable() {
    const tbody = document.getElementById("steps-tbody");
    const emptyEl = document.getElementById("steps-empty-state");
    const wrapEl = document.getElementById("steps-table-wrap");

    if (!state.steps.length) {
      emptyEl.hidden = false;
      wrapEl.hidden = true;
      tbody.innerHTML = "";
      return;
    }

    emptyEl.hidden = true;
    wrapEl.hidden = false;
    const bottleneck = getBottleneckStep();

    tbody.innerHTML = state.steps.map((s, idx) => {
      const hrsSaved = ((Number(s.asIsMin || 0) - Number(s.toBeMin || 0)) / 60) * state.monthlyVolume * 12;
      const isBottle = bottleneck && bottleneck.id === s.id;
      const ord = String(idx + 1).padStart(2, "0");

      return `
        <tr data-step-id="${esc(s.id)}" class="${isBottle ? "is-bottleneck" : ""}">
          <td class="step-index-cell">
            <div class="step-num-wrap">
              ${isBottle ? `<span class="status-dot status-dot--solar" title="Primary Bottleneck" aria-hidden="true"></span>` : ""}
              <span class="step-ordinal">${ord}</span>
            </div>
          </td>
          <td>
            <input class="cell-input step-edit" data-field="name" type="text" value="${esc(s.name)}" aria-label="Stage ${ord} name">
            ${isBottle ? `<span class="bottleneck-tag">Bottleneck</span>` : ""}
          </td>
          <td>
            <input class="cell-input cell-input--num step-edit" data-field="asIsMin" type="number" min="0" value="${s.asIsMin}" aria-label="Stage ${ord} As-Is minutes">
          </td>
          <td>
            <input class="cell-input cell-input--num step-edit" data-field="toBeMin" type="number" min="0" value="${s.toBeMin}" aria-label="Stage ${ord} To-Be minutes">
          </td>
          <td>
            <input class="cell-input cell-input--num step-edit" data-field="asIsErr" type="number" min="0" max="100" step="0.1" value="${s.asIsErr}" aria-label="Stage ${ord} As-Is error percent">
          </td>
          <td>
            <input class="cell-input cell-input--num step-edit" data-field="toBeErr" type="number" min="0" max="100" step="0.1" value="${s.toBeErr}" aria-label="Stage ${ord} To-Be error percent">
          </td>
          <td>
            <input class="cell-input step-edit" data-field="lever" type="text" value="${esc(s.lever)}" aria-label="Stage ${ord} automation lever">
          </td>
          <td class="saved-cell ${hrsSaved < 0 ? "is-negative" : ""}">
            <span class="saved-badge">${Math.round(hrsSaved).toLocaleString("en-US")} hrs</span>
          </td>
          <td>
            <button class="btn-ghost-danger step-remove" data-id="${esc(s.id)}" type="button" aria-label="Remove stage ${esc(s.name)}" title="Remove stage">
              <svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18"/>
              </svg>
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function renderAll() {
    document.getElementById("problem-statement").value = state.problemStatement;
    document.getElementById("monthly-volume").value = state.monthlyVolume;
    document.getElementById("hourly-rate").value = state.hourlyRate;
    renderScenarioBar();
    renderCategoryDiscs();
    renderKPIs();
    renderFishboneSvg();
    renderCauseRegistry();
    renderComparisonChart();
    renderStepsTable();
  }

  // Scenario Presets
  document.querySelector(".scenario-bar").addEventListener("click", e => {
    const btn = e.target.closest(".scenario-pill");
    if (!btn) return;
    const scenId = btn.dataset.scenario;
    if (!SCENARIOS[scenId]) return;
    state = cloneScenario(scenId);
    saveState();
    renderAll();
    showStatus(`Loaded scenario: ${SCENARIOS[scenId].label}`);
  });

  // Circular 6M Category Discs
  document.getElementById("cat-disc-bar").addEventListener("click", e => {
    const btn = e.target.closest(".cat-disc");
    if (!btn) return;
    const cat = btn.dataset.cat;
    state.activeCategory = cat;
    if (cat !== "All" && CATEGORIES.includes(cat)) {
      document.getElementById("cause-category").value = cat;
    }
    saveState();
    renderCategoryDiscs();
    renderFishboneSvg();
    renderCauseRegistry();
  });

  // Clickable SVG Fishbone Categories & Cause Nodes
  const handleFishboneInteraction = target => {
    const causeNode = target.closest(".fishbone-cause-node");
    if (causeNode) {
      const cid = causeNode.dataset.id;
      state.primaryCauseId = state.primaryCauseId === cid ? "" : cid;
      saveState();
      renderFishboneSvg();
      renderCauseRegistry();
      const item = state.causes.find(c => c.id === cid);
      if (item) {
        showStatus(state.primaryCauseId === cid ? `Primary culprit: ${item.text}` : "Cleared primary culprit spotlight");
      }
      return;
    }

    const catGroup = target.closest(".fishbone-cat-group");
    if (catGroup) {
      const cat = catGroup.dataset.cat;
      state.activeCategory = state.activeCategory === cat ? "All" : cat;
      if (state.activeCategory !== "All") {
        document.getElementById("cause-category").value = state.activeCategory;
      }
      saveState();
      renderCategoryDiscs();
      renderFishboneSvg();
      renderCauseRegistry();
    }
  };

  document.getElementById("fishbone-svg-wrap").addEventListener("click", e => {
    handleFishboneInteraction(e.target);
  });

  document.getElementById("fishbone-svg-wrap").addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      const interactive = e.target.closest(".fishbone-cause-node, .fishbone-cat-group");
      if (interactive) {
        e.preventDefault();
        handleFishboneInteraction(interactive);
      }
    }
  });

  // Problem Head Live Input
  document.getElementById("problem-statement").addEventListener("input", e => {
    state.problemStatement = e.target.value;
    saveState();
    renderFishboneSvg();
  });

  // Volume & Labor Rate Inputs
  document.getElementById("monthly-volume").addEventListener("input", e => {
    const val = Math.max(1, Number(e.target.value) || 0);
    state.monthlyVolume = val;
    saveState();
    renderKPIs();
    renderStepsTable();
  });

  document.getElementById("hourly-rate").addEventListener("input", e => {
    const val = Math.max(1, Number(e.target.value) || 0);
    state.hourlyRate = val;
    saveState();
    renderKPIs();
  });

  // Add 6M Cause Form
  document.getElementById("cause-form").addEventListener("submit", e => {
    e.preventDefault();
    const cat = document.getElementById("cause-category").value;
    const textInput = document.getElementById("cause-text");
    const errEl = document.getElementById("cause-form-error");
    const text = textInput.value.trim();

    if (!text) {
      errEl.textContent = "Enter a root-cause factor before adding.";
      textInput.focus();
      return;
    }

    errEl.textContent = "";
    state.nextId += 1;
    const newId = `c${state.nextId}`;
    state.causes.push({
      id: newId,
      category: cat,
      text,
      active: true
    });
    if (state.activeCategory !== "All" && state.activeCategory !== cat) {
      state.activeCategory = cat;
    }
    textInput.value = "";
    saveState();
    renderAll();
    showStatus(`Added ${cat} factor to Fishbone`);
  });

  // Toggle Cause Active
  document.getElementById("cause-registry").addEventListener("change", e => {
    const chk = e.target.closest(".cause-toggle");
    if (!chk) return;
    const item = state.causes.find(c => c.id === chk.dataset.id);
    if (!item) return;
    item.active = chk.checked;
    if (!item.active && state.primaryCauseId === item.id) {
      state.primaryCauseId = "";
    }
    saveState();
    renderKPIs();
    renderFishboneSvg();
    renderCauseRegistry();
  });

  // Spotlight or Delete Cause
  document.getElementById("cause-registry").addEventListener("click", e => {
    const spotBtn = e.target.closest(".btn-spotlight");
    if (spotBtn) {
      const cid = spotBtn.dataset.id;
      const item = state.causes.find(c => c.id === cid);
      if (item && !item.active) item.active = true;
      state.primaryCauseId = state.primaryCauseId === cid ? "" : cid;
      saveState();
      renderKPIs();
      renderFishboneSvg();
      renderCauseRegistry();
      return;
    }

    const delBtn = e.target.closest(".cause-delete");
    if (!delBtn) return;
    const cid = delBtn.dataset.id;
    state.causes = state.causes.filter(c => c.id !== cid);
    if (state.primaryCauseId === cid) state.primaryCauseId = "";
    saveState();
    renderKPIs();
    renderFishboneSvg();
    renderCauseRegistry();
  });

  // Inline Process Step Editing
  document.getElementById("steps-tbody").addEventListener("input", e => {
    const inp = e.target.closest(".step-edit");
    if (!inp) return;
    const row = inp.closest("tr");
    const step = state.steps.find(s => s.id === row.dataset.stepId);
    if (!step) return;
    const field = inp.dataset.field;
    step[field] = (field === "name" || field === "lever") ? inp.value : Math.max(0, Number(inp.value) || 0);
    saveState();
    renderKPIs();
    renderComparisonChart();

    const hrsSaved = ((Number(step.asIsMin || 0) - Number(step.toBeMin || 0)) / 60) * state.monthlyVolume * 12;
    const badge = row.querySelector(".saved-badge");
    const cell = row.querySelector(".saved-cell");
    if (badge) badge.textContent = `${Math.round(hrsSaved).toLocaleString("en-US")} hrs`;
    if (cell) cell.classList.toggle("is-negative", hrsSaved < 0);

    // Update bottleneck row wash cleanly without losing input focus
    const bottleneck = getBottleneckStep();
    document.querySelectorAll("#steps-tbody tr").forEach(tr => {
      tr.classList.toggle("is-bottleneck", Boolean(bottleneck && tr.dataset.stepId === bottleneck.id));
    });
  });

  // Remove Step
  document.getElementById("steps-tbody").addEventListener("click", e => {
    const btn = e.target.closest(".step-remove");
    if (!btn) return;
    state.steps = state.steps.filter(s => s.id !== btn.dataset.id);
    saveState();
    renderAll();
  });

  // Add Process Step Form
  document.getElementById("step-form").addEventListener("submit", e => {
    e.preventDefault();
    const nameInput = document.getElementById("new-step-name");
    const errEl = document.getElementById("step-form-error");
    const name = nameInput.value.trim();

    if (!name) {
      errEl.textContent = "Enter a process stage name before adding.";
      nameInput.focus();
      return;
    }

    errEl.textContent = "";
    state.nextId += 1;
    state.steps.push({
      id: `s${state.nextId}`,
      name,
      asIsMin: Math.max(0, Number(document.getElementById("new-step-asis").value) || 0),
      toBeMin: Math.max(0, Number(document.getElementById("new-step-tobe").value) || 0),
      asIsErr: Math.max(0, Number(document.getElementById("new-step-asis-err").value) || 0),
      toBeErr: Math.max(0, Number(document.getElementById("new-step-tobe-err").value) || 0),
      lever: document.getElementById("new-step-lever").value.trim() || "Automation"
    });
    nameInput.value = "";
    saveState();
    renderAll();
    showStatus(`Added stage: ${name}`);
  });

  // Restore Default Stages (Empty State Action)
  document.getElementById("btn-restore-steps").addEventListener("click", () => {
    const baseline = cloneScenario(state.scenarioId);
    state.steps = baseline.steps;
    saveState();
    renderAll();
    showStatus("Restored default process stages");
  });

  // Reset Demo
  document.getElementById("btn-reset-demo").addEventListener("click", () => {
    state = cloneScenario("o2c");
    saveState();
    renderAll();
    showStatus("Reset workspace to Order-to-Cash baseline");
  });

  // Print Report
  document.getElementById("btn-print-report").addEventListener("click", () => {
    window.print();
  });

  // Export Standalone Fishbone SVG
  document.getElementById("btn-export-svg").addEventListener("click", () => {
    const svg = document.getElementById("fishbone-svg");
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = `<?xml version="1.0" encoding="UTF-8"?>\n${serializer.serializeToString(svg)}`;
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ishikawa-6m-${state.scenarioId || "diagram"}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showStatus("Downloaded standalone Ishikawa 6M SVG");
  });

  // Export Process CSV
  document.getElementById("btn-export-csv").addEventListener("click", () => {
    const lines = ["Section,NameOrCategory,AsIsMinOrActive,ToBeMin,AsIsErrPct,ToBeErrPct,LeverOrNote,AnnualHoursSaved,EstLaborSavingsUSD"];
    state.steps.forEach(s => {
      const hrs = ((Number(s.asIsMin || 0) - Number(s.toBeMin || 0)) / 60) * state.monthlyVolume * 12;
      const usd = Math.round(hrs * state.hourlyRate);
      lines.push(["ProcessStep", s.name, s.asIsMin, s.toBeMin, s.asIsErr, s.toBeErr, s.lever, Math.round(hrs), usd]
        .map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));
    });
    state.causes.forEach(c => {
      const role = c.id === state.primaryCauseId ? "Active (Primary)" : (c.active ? "Active" : "Inactive");
      lines.push(["Ishikawa6M", c.category, role, "", "", "", c.text, "", ""]
        .map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "process-kpi-fishbone-export.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showStatus("Exported process KPI and 6M ledger CSV");
  });

  renderAll();
})();
