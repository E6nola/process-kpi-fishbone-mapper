(() => {
  const STORAGE_KEY = "bpr_fishbone_state_v1";

  const CATEGORIES = ["Man", "Machine", "Method", "Material", "Measurement", "Environment"];

  function getDefaultState() {
    return {
      problemStatement: "Delayed Order-to-Cash & High Rework",
      monthlyVolume: 1200,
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
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.steps) && Array.isArray(parsed.causes)) return parsed;
      }
    } catch (_) {}
    return getDefaultState();
  }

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

  function renderKPIs() {
    const totalAsIs = state.steps.reduce((a, s) => a + Number(s.asIsMin || 0), 0);
    const totalToBe = state.steps.reduce((a, s) => a + Number(s.toBeMin || 0), 0);
    const reductionPct = totalAsIs > 0 ? ((totalAsIs - totalToBe) / totalAsIs) * 100 : 0;
    const annualHoursSaved = ((totalAsIs - totalToBe) / 60) * state.monthlyVolume * 12;

    const avgAsIsErr = state.steps.length
      ? state.steps.reduce((a, s) => a + Number(s.asIsErr || 0), 0) / state.steps.length
      : 0;
    const avgToBeErr = state.steps.length
      ? state.steps.reduce((a, s) => a + Number(s.toBeErr || 0), 0) / state.steps.length
      : 0;
    const errDelta = avgAsIsErr - avgToBeErr;
    const activeCauses = state.causes.filter(c => c.active).length;

    document.getElementById("kpi-cycle-reduction").textContent = `${reductionPct.toFixed(1)}%`;
    document.getElementById("kpi-cycle-sub").textContent = `As-Is ${totalAsIs}m -> To-Be ${totalToBe}m`;

    document.getElementById("kpi-hours-saved").textContent = `${Math.round(annualHoursSaved).toLocaleString("en-US")} hrs`;
    document.getElementById("kpi-hours-sub").textContent = `At ${state.monthlyVolume.toLocaleString("en-US")} tx/month`;

    document.getElementById("kpi-error-delta").textContent = `-${errDelta.toFixed(1)} pts`;
    document.getElementById("kpi-error-sub").textContent = `${avgAsIsErr.toFixed(1)}% -> ${avgToBeErr.toFixed(1)}% avg error`;

    document.getElementById("kpi-active-causes").textContent = String(activeCauses);
    document.getElementById("kpi-causes-sub").textContent = `${state.causes.length} total logged across 6M`;
  }

  function renderFishboneSvg() {
    const wrap = document.getElementById("fishbone-svg-wrap");
    const width = 1040;
    const height = 430;
    const spineY = 215;
    const spineStartX = 48;
    const headX = 835;

    const topCats = ["Man", "Machine", "Method"];
    const botCats = ["Material", "Measurement", "Environment"];
    const colXs = [210, 465, 720];

    let ribsSvg = "";

    const drawBranch = (cat, anchorX, isTop) => {
      const tipX = anchorX - 92;
      const tipY = isTop ? 44 : 386;
      const boxY = isTop ? 14 : 392;

      ribsSvg += `
        <line x1="${tipX}" y1="${tipY}" x2="${anchorX}" y2="${spineY}" stroke="#16587B" stroke-width="2.4"/>
        <rect x="${tipX - 58}" y="${boxY}" width="116" height="24" rx="4" fill="#12263A"/>
        <text x="${tipX}" y="${boxY + 16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">${esc(cat)}</text>
      `;

      const items = state.causes.filter(c => c.category === cat && c.active).slice(0, 5);
      items.forEach((item, idx) => {
        const t = (idx + 1) / (items.length + 1);
        const bx = tipX + (anchorX - tipX) * t;
        const by = tipY + (spineY - tipY) * t;
        const label = item.text.length > 26 ? item.text.slice(0, 24) + "..." : item.text;
        const subX = bx - 135;

        ribsSvg += `
          <line x1="${subX.toFixed(1)}" y1="${by.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#526375" stroke-width="1.3"/>
          <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.6" fill="#16587B"/>
          <text x="${(bx - 6).toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#12263A">${esc(label)}</text>
        `;
      });
    };

    topCats.forEach((cat, i) => drawBranch(cat, colXs[i], true));
    botCats.forEach((cat, i) => drawBranch(cat, colXs[i], false));

    const headText = (state.problemStatement || "Process Bottleneck").trim();
    const line1 = headText.length > 22 ? headText.slice(0, 22) : headText;
    const line2 = headText.length > 22 ? headText.slice(22, 44) : "";

    wrap.innerHTML = `
      <svg id="fishbone-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Ishikawa 6M Fishbone Diagram">
        <line x1="${spineStartX}" y1="${spineY}" x2="${headX}" y2="${spineY}" stroke="#12263A" stroke-width="3.5"/>
        <polygon points="${headX - 8},${spineY - 7} ${headX + 4},${spineY} ${headX - 8},${spineY + 7}" fill="#12263A"/>
        ${ribsSvg}
        <rect x="${headX + 4}" y="${spineY - 40}" width="184" height="80" rx="6" fill="#16587B" stroke="#12263A" stroke-width="2"/>
        <text x="${headX + 96}" y="${line2 ? spineY - 4 : spineY + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">${esc(line1)}</text>
        ${line2 ? `<text x="${headX + 96}" y="${spineY + 14}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#E2DDD5">${esc(line2)}</text>` : ""}
      </svg>
    `;
  }

  function renderCauseRegistry() {
    const reg = document.getElementById("cause-registry");
    reg.innerHTML = CATEGORIES.map(cat => {
      const items = state.causes.filter(c => c.category === cat);
      const activeCount = items.filter(c => c.active).length;
      return `
        <div class="cat-box">
          <div class="cat-title"><span>${cat}</span><span>${activeCount}/${items.length}</span></div>
          <div class="cause-list">
            ${items.map(item => `
              <div class="cause-item ${item.active ? "" : "inactive"}">
                <label>
                  <input type="checkbox" class="cause-toggle" data-id="${esc(item.id)}" ${item.active ? "checked" : ""}>
                  <span>${esc(item.text)}</span>
                </label>
                <button class="btn-del-mini cause-delete" data-id="${esc(item.id)}" type="button" aria-label="Delete cause">&times;</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  function renderComparisonChart() {
    const wrap = document.getElementById("comparison-svg-wrap");
    const steps = state.steps;
    if (!steps.length) {
      wrap.innerHTML = "";
      return;
    }

    const width = 960;
    const rowH = 34;
    const padTop = 26;
    const height = padTop + steps.length * rowH + 16;
    const labelW = 240;
    const barArea = 610;
    const maxMin = Math.max(10, ...steps.map(s => Math.max(Number(s.asIsMin), Number(s.toBeMin))));

    const rowsSvg = steps.map((s, idx) => {
      const y = padTop + idx * rowH;
      const wAsIs = (Number(s.asIsMin) / maxMin) * barArea;
      const wToBe = (Number(s.toBeMin) / maxMin) * barArea;
      const label = s.name.length > 30 ? s.name.slice(0, 28) + "..." : s.name;
      return `
        <text x="${labelW - 10}" y="${y + 15}" text-anchor="end" font-size="11.5" font-weight="600" fill="#12263A">${esc(label)}</text>
        <rect x="${labelW}" y="${y + 2}" width="${wAsIs.toFixed(1)}" height="10" rx="2" fill="#B45309"/>
        <text x="${(labelW + wAsIs + 6).toFixed(1)}" y="${y + 11}" font-size="10" font-family="ui-monospace, monospace" fill="#B45309">${s.asIsMin}m</text>
        <rect x="${labelW}" y="${y + 15}" width="${wToBe.toFixed(1)}" height="10" rx="2" fill="#0F766E"/>
        <text x="${(labelW + wToBe + 6).toFixed(1)}" y="${y + 24}" font-size="10" font-family="ui-monospace, monospace" fill="#0F766E">${s.toBeMin}m</text>
      `;
    }).join("");

    wrap.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="As-Is versus To-Be Cycle Time Comparison Chart">
        <rect x="${labelW}" y="4" width="10" height="10" rx="2" fill="#B45309"/>
        <text x="${labelW + 15}" y="13" font-size="11" font-weight="600" fill="#526375">As-Is Manual Time (min)</text>
        <rect x="${labelW + 185}" y="4" width="10" height="10" rx="2" fill="#0F766E"/>
        <text x="${labelW + 200}" y="13" font-size="11" font-weight="600" fill="#526375">To-Be Automated Time (min)</text>
        ${rowsSvg}
      </svg>
    `;
  }

  function renderStepsTable() {
    const tbody = document.getElementById("steps-tbody");
    tbody.innerHTML = state.steps.map(s => {
      const hrsSaved = ((Number(s.asIsMin) - Number(s.toBeMin)) / 60) * state.monthlyVolume * 12;
      return `
        <tr data-step-id="${esc(s.id)}">
          <td><input class="cell-input step-edit" data-field="name" type="text" value="${esc(s.name)}"></td>
          <td><input class="cell-input cell-num step-edit" data-field="asIsMin" type="number" min="0" value="${s.asIsMin}"></td>
          <td><input class="cell-input cell-num step-edit" data-field="toBeMin" type="number" min="0" value="${s.toBeMin}"></td>
          <td><input class="cell-input cell-num step-edit" data-field="asIsErr" type="number" min="0" step="0.1" value="${s.asIsErr}"></td>
          <td><input class="cell-input cell-num step-edit" data-field="toBeErr" type="number" min="0" step="0.1" value="${s.toBeErr}"></td>
          <td><input class="cell-input step-edit" data-field="lever" type="text" value="${esc(s.lever)}"></td>
          <td><span class="saved-badge">${Math.round(hrsSaved).toLocaleString("en-US")} hrs</span></td>
          <td><button class="btn btn-ghost btn-sm step-remove" data-id="${esc(s.id)}" type="button">Delete</button></td>
        </tr>
      `;
    }).join("");
  }

  function renderAll() {
    document.getElementById("problem-statement").value = state.problemStatement;
    document.getElementById("monthly-volume").value = state.monthlyVolume;
    renderKPIs();
    renderFishboneSvg();
    renderCauseRegistry();
    renderComparisonChart();
    renderStepsTable();
  }

  document.getElementById("problem-statement").addEventListener("input", e => {
    state.problemStatement = e.target.value;
    saveState();
    renderFishboneSvg();
  });

  document.getElementById("monthly-volume").addEventListener("input", e => {
    const val = Math.max(1, Number(e.target.value) || 0);
    state.monthlyVolume = val;
    saveState();
    renderKPIs();
    renderStepsTable();
  });

  document.getElementById("cause-form").addEventListener("submit", e => {
    e.preventDefault();
    const cat = document.getElementById("cause-category").value;
    const textInput = document.getElementById("cause-text");
    const text = textInput.value.trim();
    if (!text) return;
    state.nextId += 1;
    state.causes.push({
      id: `c${state.nextId}`,
      category: cat,
      text,
      active: true
    });
    textInput.value = "";
    saveState();
    renderAll();
  });

  document.getElementById("cause-registry").addEventListener("change", e => {
    const chk = e.target.closest(".cause-toggle");
    if (!chk) return;
    const item = state.causes.find(c => c.id === chk.dataset.id);
    if (!item) return;
    item.active = chk.checked;
    saveState();
    renderKPIs();
    renderFishboneSvg();
    renderCauseRegistry();
  });

  document.getElementById("cause-registry").addEventListener("click", e => {
    const btn = e.target.closest(".cause-delete");
    if (!btn) return;
    state.causes = state.causes.filter(c => c.id !== btn.dataset.id);
    saveState();
    renderKPIs();
    renderFishboneSvg();
    renderCauseRegistry();
  });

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
    const hrsSaved = ((Number(step.asIsMin) - Number(step.toBeMin)) / 60) * state.monthlyVolume * 12;
    const badge = row.querySelector(".saved-badge");
    if (badge) badge.textContent = `${Math.round(hrsSaved).toLocaleString("en-US")} hrs`;
  });

  document.getElementById("steps-tbody").addEventListener("click", e => {
    const btn = e.target.closest(".step-remove");
    if (!btn) return;
    state.steps = state.steps.filter(s => s.id !== btn.dataset.id);
    saveState();
    renderAll();
  });

  document.getElementById("step-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("new-step-name").value.trim();
    if (!name) return;
    state.nextId += 1;
    state.steps.push({
      id: `s${state.nextId}`,
      name,
      asIsMin: Number(document.getElementById("new-step-asis").value) || 0,
      toBeMin: Number(document.getElementById("new-step-tobe").value) || 0,
      asIsErr: Number(document.getElementById("new-step-asis-err").value) || 0,
      toBeErr: Number(document.getElementById("new-step-tobe-err").value) || 0,
      lever: document.getElementById("new-step-lever").value.trim() || "Automation"
    });
    document.getElementById("new-step-name").value = "";
    saveState();
    renderAll();
  });

  document.getElementById("btn-reset-demo").addEventListener("click", () => {
    state = getDefaultState();
    saveState();
    renderAll();
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    const lines = ["Section,NameOrCategory,AsIsMinOrActive,ToBeMin,AsIsErrPct,ToBeErrPct,LeverOrNote,AnnualHoursSaved"];
    state.steps.forEach(s => {
      const hrs = ((Number(s.asIsMin) - Number(s.toBeMin)) / 60) * state.monthlyVolume * 12;
      lines.push(["ProcessStep", s.name, s.asIsMin, s.toBeMin, s.asIsErr, s.toBeErr, s.lever, Math.round(hrs)]
        .map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));
    });
    state.causes.forEach(c => {
      lines.push(["Ishikawa6M", c.category, c.active ? "Active" : "Inactive", "", "", "", c.text, ""]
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
  });

  renderAll();
})();
