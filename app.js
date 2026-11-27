/* ==========================================================================
   EPISTEMIC CONTINUITY CHATBOT — Interactive Engine
   Integrates:
     - Inline belief citations & tabular calibration (Ghafouri et al. 2024)
     - Inline Epistemic Parity Arbitration Cards + Loud Propagation (Pandey 2026; ENGRAM)
     - Governed Compaction Dividers (Annapureddy 2026; Lam et al. 2026)
     - Cognitive State Freeze / Thaw & Checkpoint Time-Travel (Kim 2026; Rath 2026)
   ========================================================================== */

(function () {
  "use strict";

  function createInitialState() {
    const initialBeliefs = [
      {
        id: "B-01",
        claim: "Primary deployment region is US-East (Virginia).",
        status: "grounded",
        provenance: "User · v1.0",
        confidence: 98,
        premises: []
      },
      {
        id: "B-02",
        claim: "GDPR strict EU-residency rule is not triggered.",
        status: "inferred",
        provenance: "Derived",
        confidence: 92,
        premises: ["B-01"]
      },
      {
        id: "B-03",
        claim: "Procedural Skill: Encrypt all PII at rest with AES-256.",
        status: "grounded",
        provenance: "Skill · SecOps",
        confidence: 100,
        premises: []
      },
      {
        id: "B-04",
        claim: "Standard US telemetry pipeline is compliant for launch.",
        status: "inferred",
        provenance: "Derived",
        confidence: 88,
        premises: ["B-02", "B-03"]
      },
      {
        id: "B-05",
        claim: "User preference: Keep weekly release notes concise (<200 words).",
        status: "grounded",
        provenance: "Episodic Memory",
        confidence: 95,
        premises: []
      },
      {
        id: "B-06",
        claim: "Release checklist is green for Friday deployment.",
        status: "inferred",
        provenance: "Derived",
        confidence: 86,
        premises: ["B-04"]
      }
    ];

    return {
      mode: "substrate", // "substrate" | "flat"
      frozen: false,
      hideRetracted: false,
      selectedBeliefId: "B-01",
      activeCheckpointIdx: 2,
      asi: 0.96,
      drift: 0.04,
      beliefs: initialBeliefs,
      activeConflict: null,
      checkpoints: [
        {
          version: "v1.0",
          label: "Initial Grounding",
          time: "09:12",
          delta: "+B-01, +B-02, +B-03",
          snapshot: structuredClone(initialBeliefs.slice(0, 3))
        },
        {
          version: "v1.1",
          label: "Episodic Binding",
          time: "10:04",
          delta: "+B-04, +B-05",
          snapshot: structuredClone(initialBeliefs.slice(0, 5))
        },
        {
          version: "v1.2",
          label: "Pre-Launch Synthesis",
          time: "10:41",
          delta: "+B-06",
          snapshot: structuredClone(initialBeliefs)
        }
      ],
      messages: [
        {
          type: "checkpoint",
          version: "v1.0",
          label: "Initial Grounding · SecOps skill & US-East region committed"
        },
        {
          type: "user",
          time: "10:40",
          text: "Are we clear to ship the telemetry pipeline on Friday?"
        },
        {
          type: "agent",
          time: "10:41",
          calibration: 92,
          citations: ["B-01", "B-02", "B-03", "B-04", "B-06"],
          text: "Yes. Because deployment targets US-East and all PII is encrypted with AES-256, EU data-residency rules are not triggered—making the telemetry pipeline compliant and Friday deployment green."
        }
      ]
    };
  }

  let state = createInitialState();

  // =========================================================================
  // GRAPH HELPERS
  // =========================================================================

  function getBelief(id) {
    return state.beliefs.find((b) => b.id === id);
  }

  function getDirectDependents(id) {
    return state.beliefs.filter((b) => b.premises.includes(id));
  }

  function getTransitiveDependents(id, visited = new Set()) {
    for (const dep of getDirectDependents(id)) {
      if (!visited.has(dep.id)) {
        visited.add(dep.id);
        getTransitiveDependents(dep.id, visited);
      }
    }
    return Array.from(visited);
  }

  function nextBeliefId() {
    const nums = state.beliefs.map((b) => parseInt(b.id.replace("B-", ""), 10) || 0);
    return "B-" + String(Math.max(0, ...nums) + 1).padStart(2, "0");
  }

  function nextVersion() {
    return "v1." + state.checkpoints.length;
  }

  function nowTime() {
    const d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function recordCheckpoint(label, delta) {
    const version = nextVersion();
    state.checkpoints.push({
      version,
      label,
      time: nowTime(),
      delta,
      snapshot: structuredClone(state.beliefs)
    });
    state.activeCheckpointIdx = state.checkpoints.length - 1;
    state.messages.push({
      type: "checkpoint",
      version,
      label: `${label} · ${delta}`
    });
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================

  function renderAll() {
    renderHeaderAndMetrics();
    renderChatStream();
    renderScrubber();
    renderLedger();
  }

  function renderHeaderAndMetrics() {
    const cp = state.checkpoints[state.activeCheckpointIdx];
    const isLatest = state.activeCheckpointIdx === state.checkpoints.length - 1;
    document.getElementById("nav-cp-pill").textContent =
      `${cp.version} · ${isLatest ? "Active" : "Snapshot"}`;

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === state.mode);
    });

    const badge = document.getElementById("chat-mode-badge");
    if (state.mode === "substrate") {
      badge.innerHTML = `<span class="status-dot dot-indigo"></span> Grounded Substrate`;
    } else {
      badge.innerHTML = `<span class="status-dot dot-ruby"></span> Flat Chat (No Provenance)`;
    }

    const activeCount = state.beliefs.filter((b) => b.status === "grounded" || b.status === "inferred").length;
    const retractedCount = state.beliefs.filter((b) => b.status === "retracted").length;

    document.getElementById("metric-asi").textContent = state.asi.toFixed(2);
    document.getElementById("metric-drift").textContent = state.drift.toFixed(2);
    document.getElementById("metric-counts").textContent = `${activeCount} / ${retractedCount}`;

    const freezeBtn = document.getElementById("btn-freeze-toggle");
    const freezeBanner = document.getElementById("freeze-banner");
    freezeBtn.textContent = state.frozen ? "Thaw State" : "Freeze State";
    freezeBanner.classList.toggle("visible", state.frozen);
    document.getElementById("chat-input").disabled = state.frozen;
    document.getElementById("btn-send").disabled = state.frozen;
  }

  function renderChatStream() {
    const stream = document.getElementById("chat-stream");
    const parts = [];

    for (const msg of state.messages) {
      if (msg.type === "checkpoint") {
        parts.push(`
          <div class="checkpoint-divider">
            <span class="checkpoint-pill caption-tnum" data-jump-cp="${msg.version}">
              <span class="status-dot dot-indigo"></span>
              <strong>${escapeHtml(msg.version)}</strong> ${escapeHtml(msg.label)}
            </span>
          </div>
        `);
      } else if (msg.type === "user") {
        parts.push(`
          <div class="msg-row user">
            <div class="msg-bubble">
              <div class="msg-meta caption-tnum">
                <span>You</span>
                <span>${msg.time}</span>
              </div>
              <div>${escapeHtml(msg.text)}</div>
            </div>
          </div>
        `);
      } else if (msg.type === "agent") {
        const cal = typeof msg.calibration === "number" ? msg.calibration : 85;
        const citeHtml = (msg.citations || [])
          .map((id) => {
            const b = getBelief(id);
            const isRet = b && b.status === "retracted";
            return `<button type="button" class="cite-chip ${isRet ? "retracted" : ""}" data-cite="${id}">${id}</button>`;
          })
          .join("");

        parts.push(`
          <div class="msg-row agent ${msg.flatWarning ? "flat-warning" : ""}">
            <div class="msg-bubble">
              <div class="msg-meta caption-tnum">
                <span>${msg.flatWarning ? "Assistant (Stateless Flat Chat)" : "Continuity Assistant"}</span>
                <span>${msg.time}</span>
              </div>
              <div>${escapeHtml(msg.text)}</div>
              <div class="msg-citations">
                ${citeHtml || `<span class="caption-tnum" style="color:var(--color-ink-mute);">No belief provenance tracked</span>`}
                <span class="cal-bar-wrap caption-tnum">
                  Cal ${cal}%
                  <span class="cal-track"><span class="cal-fill ${cal < 65 ? "low" : ""}" style="width:${cal}%;"></span></span>
                </span>
              </div>
            </div>
          </div>
        `);
      }
    }

    // Inline Epistemic Parity Arbitration Card (Warm Cream Band)
    if (state.activeConflict) {
      const c = state.activeConflict;
      const blast = getTransitiveDependents(c.targetId);
      parts.push(`
        <div class="parity-card" id="inline-parity-card">
          <div class="parity-card-top">
            <h4 class="parity-title">Epistemic parity conflict on ${c.targetId}</h4>
            <span class="pill-tag-soft">Paused · Human Arbitration</span>
          </div>
          <p style="margin:0 0 12px 0; font-size:14px; color:var(--color-ink-secondary);">
            Incoming directive contradicts an active commitment. Silent generation is halted so dependent conclusions do not silently drift.
          </p>
          <div class="parity-compare">
            <div class="parity-source-box">
              <div class="parity-source-label"><span class="status-dot dot-indigo"></span> Source A · ${escapeHtml(c.sourceALabel)}</div>
              <div style="font-size:14px;">${escapeHtml(c.sourceAText)}</div>
            </div>
            <div class="parity-source-box">
              <div class="parity-source-label"><span class="status-dot dot-ruby"></span> Source B · ${escapeHtml(c.sourceBLabel)}</div>
              <div style="font-size:14px;">${escapeHtml(c.sourceBText)}</div>
            </div>
          </div>
          <div class="parity-blast caption-tnum">
            <span><span class="status-dot dot-ruby" style="margin-right:6px;"></span><strong>Loud Propagation Blast Radius (${blast.length} dependent beliefs):</strong></span>
            <span>${blast.length ? blast.join(" → ") : "None"}</span>
          </div>
          <div class="parity-actions">
            <button type="button" class="btn-primary-pill" id="btn-revise-propagate">Revise &amp; Propagate</button>
            <button type="button" class="btn-secondary-pill" id="btn-suspend-deps">Suspend Dependents</button>
            <button type="button" class="link-on-light" id="btn-keep-prior">Keep Prior</button>
          </div>
        </div>
      `);
    }

    stream.innerHTML = parts.join("");

    // Bind inline citations
    stream.querySelectorAll(".cite-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.selectedBeliefId = chip.dataset.cite;
        renderLedger();
      });
    });

    // Bind inline parity buttons
    const revBtn = document.getElementById("btn-revise-propagate");
    if (revBtn) revBtn.addEventListener("click", () => resolveConflict("revise"));
    const susBtn = document.getElementById("btn-suspend-deps");
    if (susBtn) susBtn.addEventListener("click", () => resolveConflict("suspend"));
    const keepBtn = document.getElementById("btn-keep-prior");
    if (keepBtn) keepBtn.addEventListener("click", () => resolveConflict("keep"));

    stream.scrollTop = stream.scrollHeight;
  }

  function renderScrubber() {
    const strip = document.getElementById("checkpoint-scrubber");
    strip.innerHTML = state.checkpoints
      .map((cp, idx) => {
        const active = idx === state.activeCheckpointIdx ? "active" : "";
        return `<button type="button" class="cp-chip ${active}" data-cp-idx="${idx}">${cp.version} · ${escapeHtml(cp.label)}</button>`;
      })
      .join("");

    strip.querySelectorAll(".cp-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.cpIdx, 10);
        state.activeCheckpointIdx = idx;
        state.beliefs = structuredClone(state.checkpoints[idx].snapshot);
        renderHeaderAndMetrics();
        renderScrubber();
        renderLedger();
      });
    });
  }

  function renderLedger() {
    const list = document.getElementById("ledger-list");
    const selected = getBelief(state.selectedBeliefId) || state.beliefs[0];
    if (selected) state.selectedBeliefId = selected.id;

    const relatedSet = new Set();
    if (selected) {
      selected.premises.forEach((p) => relatedSet.add(p));
      getTransitiveDependents(selected.id).forEach((d) => relatedSet.add(d));
    }

    const visible = state.beliefs.filter((b) => !(state.hideRetracted && b.status === "retracted"));

    list.innerHTML = visible
      .map((b) => {
        const classes = ["belief-item"];
        if (b.id === state.selectedBeliefId) classes.push("selected");
        else if (relatedSet.has(b.id)) classes.push("related");
        if (b.status === "retracted") classes.push("retracted");

        const dotClass =
          b.status === "grounded"
            ? "dot-indigo"
            : b.status === "contested"
            ? "dot-ruby"
            : b.status === "suspended"
            ? "dot-cream"
            : "dot-slate";

        return `
          <div class="${classes.join(" ")}" data-belief-id="${b.id}">
            <div class="belief-id">${b.id}</div>
            <div>
              <div class="belief-text">${escapeHtml(b.claim)}</div>
              <div class="belief-prov caption-tnum">${escapeHtml(b.provenance)} · ${b.confidence}%</div>
            </div>
            <div class="belief-status">
              <span class="status-dot ${dotClass}"></span>
              <span>${b.status}</span>
            </div>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll(".belief-item").forEach((item) => {
      item.addEventListener("click", () => {
        state.selectedBeliefId = item.dataset.beliefId;
        renderLedger();
      });
    });

    // Lineage Footer
    const footer = document.getElementById("lineage-footer");
    if (!selected) {
      footer.innerHTML = "Select a belief to inspect its justification chain.";
      return;
    }
    const deps = getTransitiveDependents(selected.id);
    footer.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong>Justification Chain · ${selected.id}</strong>
        <span class="caption-tnum">Confidence ${selected.confidence}%</span>
      </div>
      <div class="lineage-row caption-tnum">
        <span>Premises: ${selected.premises.length ? selected.premises.join(", ") : "Root commitment"}</span>
        <span>Blast radius: ${deps.length ? deps.join(" → ") : "0 dependents"}</span>
      </div>
    `;
  }

  // =========================================================================
  // EPISTEMIC ACTIONS
  // =========================================================================

  function triggerParityConflict(customText) {
    // Jump back to latest checkpoint before mutating
    if (state.activeCheckpointIdx !== state.checkpoints.length - 1) {
      state.activeCheckpointIdx = state.checkpoints.length - 1;
      state.beliefs = structuredClone(state.checkpoints[state.activeCheckpointIdx].snapshot);
    }

    const target = getBelief("B-01");
    if (!target) return;

    const directive =
      typeof customText === "string" && customText.trim()
        ? customText.trim()
        : "Legal Ops Memo: Primary deployment must shift to EU-Central (Frankfurt) for launch.";

    target.status = "contested";
    const blast = getTransitiveDependents(target.id);
    blast.forEach((id) => {
      const b = getBelief(id);
      if (b && b.status !== "retracted") b.status = "contested";
    });

    state.activeConflict = {
      targetId: target.id,
      sourceALabel: target.provenance,
      sourceAText: target.claim,
      sourceBLabel: "New Directive / Skill",
      sourceBText: directive
    };
    state.selectedBeliefId = target.id;
    state.asi = Math.max(0.68, state.asi - 0.14);
    state.drift = Math.min(0.42, state.drift + 0.12);

    renderAll();
  }

  function resolveConflict(strategy) {
    if (!state.activeConflict) return;
    const c = state.activeConflict;
    const target = getBelief(c.targetId);
    const blast = getTransitiveDependents(c.targetId);

    if (strategy === "revise") {
      target.status = "retracted";
      const newId = nextBeliefId();
      state.beliefs.push({
        id: newId,
        claim: c.sourceBText,
        status: "grounded",
        provenance: "Arbitrated · HITL",
        confidence: 99,
        premises: []
      });

      blast.forEach((id) => {
        const b = getBelief(id);
        if (b) {
          b.status = "retracted";
          b.confidence = 0;
        }
      });

      const derivedId = nextBeliefId();
      state.beliefs.push({
        id: derivedId,
        claim: "GDPR EU-residency audit is REQUIRED before Friday deployment.",
        status: "inferred",
        provenance: "Re-derived",
        confidence: 95,
        premises: [newId, "B-03"]
      });

      recordCheckpoint("AGM Revision + Loud Propagation", `-${c.targetId}, -${blast.join(", -")}, +${newId}, +${derivedId}`);

      state.messages.push({
        type: "agent",
        time: nowTime(),
        calibration: 96,
        citations: [newId, derivedId, "B-06"],
        text: `Epistemic state revised loudly. Retracted ${c.targetId} and invalidated dependent claims (${blast.join(", ")}). Committed ${newId} and derived ${derivedId}: Friday deployment is now blocked pending GDPR EU-residency audit.`
      });

      state.selectedBeliefId = newId;
      state.asi = 0.97;
      state.drift = 0.03;
    } else if (strategy === "suspend") {
      target.status = "suspended";
      blast.forEach((id) => {
        const b = getBelief(id);
        if (b) {
          b.status = "suspended";
          b.confidence = 40;
        }
      });

      recordCheckpoint("Epistemic Suspension", `~${c.targetId}, ~${blast.join(", ~")}`);

      state.messages.push({
        type: "agent",
        time: nowTime(),
        calibration: 52,
        citations: [c.targetId, ...blast],
        text: `Abstaining on launch clearance: ${c.targetId} and dependent beliefs (${blast.join(", ")}) are suspended pending verification.`
      });

      state.asi = 0.89;
      state.drift = 0.06;
    } else {
      target.status = "grounded";
      blast.forEach((id) => {
        const b = getBelief(id);
        if (b) b.status = "inferred";
      });
      recordCheckpoint("Prior Retained", `kept ${c.targetId}`);
      state.messages.push({
        type: "agent",
        time: nowTime(),
        calibration: 94,
        citations: [c.targetId, ...blast],
        text: `Retained prior commitment ${c.targetId}; rejected conflicting directive. Dependent inferences remain intact.`
      });
      state.asi = 0.95;
      state.drift = 0.04;
    }

    state.activeConflict = null;
    renderAll();
  }

  function simulateCompaction() {
    if (state.mode === "flat") {
      state.asi = Math.max(0.52, state.asi - 0.16);
      state.drift = Math.min(0.58, state.drift + 0.18);
      state.messages.push({
        type: "agent",
        time: nowTime(),
        calibration: 41,
        flatWarning: true,
        citations: [],
        text: "Context window compacted in Flat Chat mode: earlier provenance links were discarded and uncertain inferences were summarized into confident prose (semantic drift increased)."
      });
      renderAll();
      return;
    }

    const grounded = state.beliefs.filter((b) => b.status === "grounded").length;
    const retracted = state.beliefs.filter((b) => b.status === "retracted").length;
    recordCheckpoint(
      "Governed Compaction",
      `78% tokens compressed · ${grounded} grounded & ${retracted} tombstones preserved`
    );
    renderAll();
  }

  function sendUserMessage(rawText) {
    const text = rawText.trim();
    if (!text || state.frozen) return;

    state.messages.push({ type: "user", time: nowTime(), text });
    const lower = text.toLowerCase();

    if (lower.includes("eu") || lower.includes("frankfurt") || lower.includes("gdpr") || lower.includes("switch")) {
      if (state.mode === "flat") {
        state.asi = Math.max(0.48, state.asi - 0.18);
        state.drift = Math.min(0.62, state.drift + 0.2);
        state.messages.push({
          type: "agent",
          time: nowTime(),
          calibration: 38,
          flatWarning: true,
          citations: [],
          text: "Sounds good! Switching to EU-Central—your Friday telemetry launch is still on track and ready to ship."
        });
        renderAll();
      } else {
        triggerParityConflict(text);
      }
      return;
    }

    if (lower.includes("deploy") || lower.includes("launch") || lower.includes("friday")) {
      const b06 = getBelief("B-06");
      const active = state.beliefs.filter((b) => b.status === "grounded" || b.status === "inferred");
      if (b06 && b06.status === "retracted") {
        const latest = active[active.length - 1];
        state.messages.push({
          type: "agent",
          time: nowTime(),
          calibration: 96,
          citations: latest ? [latest.id, "B-06"] : ["B-06"],
          text: `No. Previous Friday clearance (B-06) was retracted after the region revision. Active constraint ${latest ? latest.id : "B-03"} blocks launch until GDPR compliance is verified.`
        });
      } else if (b06 && (b06.status === "contested" || b06.status === "suspended")) {
        state.messages.push({
          type: "agent",
          time: nowTime(),
          calibration: 50,
          citations: ["B-06"],
          text: "Abstaining: Launch clearance (B-06) is currently contested/suspended. Please arbitrate the active parity conflict above."
        });
      } else {
        state.messages.push({
          type: "agent",
          time: nowTime(),
          calibration: 90,
          citations: ["B-01", "B-04", "B-06"],
          text: "Yes—under active grounded premises (B-01, B-04), Friday deployment clearance (B-06) remains valid."
        });
      }
      renderAll();
      return;
    }

    if (state.mode === "substrate") {
      const id = nextBeliefId();
      state.beliefs.push({
        id,
        claim: text,
        status: "grounded",
        provenance: "User · Live",
        confidence: 96,
        premises: []
      });
      recordCheckpoint("User Commitment", `+${id}`);
      state.messages.push({
        type: "agent",
        time: nowTime(),
        calibration: 96,
        citations: [id],
        text: `Committed "${text}" to the Belief Ledger as ${id} with verified user provenance. Zero parity conflicts detected.`
      });
      state.selectedBeliefId = id;
    } else {
      state.messages.push({
        type: "agent",
        time: nowTime(),
        calibration: 58,
        flatWarning: true,
        citations: [],
        text: `Noted: "${text}". (Held only in transient chat context—not bound to any persistent belief ledger.)`
      });
    }
    renderAll();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // EVENT BINDING
  // =========================================================================

  function init() {
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.mode;
        renderAll();
      });
    });

    document.getElementById("btn-inject-conflict").addEventListener("click", () => triggerParityConflict());
    document.getElementById("btn-compact").addEventListener("click", simulateCompaction);
    document.getElementById("btn-reset").addEventListener("click", () => {
      state = createInitialState();
      document.getElementById("chk-hide-retracted").checked = false;
      renderAll();
    });

    document.getElementById("btn-freeze-toggle").addEventListener("click", () => {
      state.frozen = !state.frozen;
      recordCheckpoint(
        state.frozen ? "Cognitive State Frozen" : "Trace-Grounded Thaw",
        state.frozen ? "PAUSED" : "RESUMED"
      );
      renderAll();
    });

    document.getElementById("btn-banner-thaw").addEventListener("click", () => {
      state.frozen = false;
      recordCheckpoint("Trace-Grounded Thaw", "RESUMED");
      renderAll();
    });

    document.getElementById("chk-hide-retracted").addEventListener("change", (e) => {
      state.hideRetracted = e.target.checked;
      renderLedger();
    });

    document.querySelectorAll(".suggestion-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        sendUserMessage(chip.dataset.prompt);
      });
    });

    document.getElementById("chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chat-input");
      sendUserMessage(input.value);
      input.value = "";
    });

    renderAll();
  }

  init();
})();
