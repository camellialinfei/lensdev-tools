(() => {
  const $ = (id) => document.getElementById(id);
  const CFG = window.SITE_CONFIG || {};

  // Representative public API pricing tiers (USD per 1M tokens)
  const AI_MODELS = [
    { name: "Gemini 2.5 Flash / Mini Tier", inRate: 0.15, outRate: 0.60 },
    { name: "DeepSeek / Open-Weight Fast Tier", inRate: 0.27, outRate: 1.10 },
    { name: "Gemini 2.5 Pro Tier", inRate: 1.25, outRate: 10.00 },
    { name: "GPT-4o / Flagship General Tier", inRate: 2.50, outRate: 10.00 },
    { name: "Claude Sonnet Coding Tier", inRate: 3.00, outRate: 15.00 },
  ];

  // Tab switch
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = $(`tab-${btn.dataset.tab}`);
      if (target) target.classList.add("active");
    });
  });

  // Render Affiliate Cards & Featured Product from config.js
  function renderAffiliates(containerId, categories) {
    const el = $(containerId);
    if (!el || !Array.isArray(CFG.affiliates)) return;
    const list = CFG.affiliates.filter((item) => !categories || categories.includes(item.category));
    el.innerHTML = list.map((a) => `
      <div class="aff-item">
        <div>
          <div class="aff-item-head">
            <strong>${a.name}</strong>
            <span class="aff-tag">${a.badge}</span>
          </div>
          <p class="aff-desc" style="margin-top: 6px;">${a.tagline}</p>
          <div class="aff-meta" style="margin-top: 6px;">${a.priceNote}</div>
        </div>
        <a class="btn-secondary" href="${a.url}" target="_blank" rel="noopener noreferrer sponsored">${a.cta}</a>
      </div>
    `).join("");
  }

  function renderSidebarProduct() {
    const slot = $("sidebar-gumroad-slot");
    if (!slot || !Array.isArray(CFG.gumroadProducts) || !CFG.gumroadProducts.length) return;
    const featured = CFG.gumroadProducts.find((p) => p.featured) || CFG.gumroadProducts[0];
    slot.innerHTML = `
      <span class="promo-badge">${featured.badge}</span>
      <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
        <h3 style="margin:0; font-size:17px;">${featured.name}</h3>
        <span class="promo-price">${featured.price}</span>
      </div>
      <p style="font-size:13.5px; color:#334155; margin:8px 0 12px;">${featured.summary}</p>
      <a class="btn-primary" style="width:100%; text-align:center;" href="${featured.url}" target="_blank" rel="noopener noreferrer">${featured.cta}</a>
    `;
  }

  // 1. AI Token & Cost Estimator
  function estimateTokens(text) {
    if (!text) return 0;
    const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
    const nonCjk = text.length - cjk;
    return Math.max(1, Math.round(cjk * 1.4 + nonCjk / 4.0));
  }

  function calcAi() {
    if (!$("ai-text")) return;
    const txt = $("ai-text").value || "";
    const inTok = estimateTokens(txt);
    const outTok = Math.max(0, parseFloat($("ai-out-tokens").value) || 0);
    const reqDay = Math.max(1, parseFloat($("ai-req-day").value) || 1);
    const cachePct = Math.min(95, Math.max(0, parseFloat($("ai-cache-pct").value) || 0)) / 100;
    const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const monthlyCalls = reqDay * 30;
    const monthlyTokens = (inTok + outTok) * monthlyCalls;

    $("ai-chars").textContent = txt.length.toLocaleString();
    $("ai-words").textContent = words.toLocaleString();
    $("ai-in-tokens").textContent = inTok.toLocaleString();
    $("ai-mo-tokens").textContent = monthlyTokens >= 1e6
      ? `${(monthlyTokens / 1e6).toFixed(2)}M`
      : monthlyTokens.toLocaleString();

    const effInTok = inTok * (1 - cachePct * 0.75);
    const tbody = document.querySelector("#ai-cost-table tbody");
    tbody.innerHTML = AI_MODELS.map((m) => {
      const perCall = (effInTok / 1e6) * m.inRate + (outTok / 1e6) * m.outRate;
      const per1k = perCall * 1000;
      const monthly = perCall * monthlyCalls;
      return `
        <tr>
          <td><strong>${m.name}</strong></td>
          <td>$${m.inRate.toFixed(2)}</td>
          <td>$${m.outRate.toFixed(2)}</td>
          <td>$${per1k.toFixed(3)}</td>
          <td><strong>$${monthly.toFixed(2)}</strong></td>
        </tr>
      `;
    }).join("");
  }

  ["ai-text", "ai-out-tokens", "ai-req-day", "ai-cache-pct"].forEach((id) => {
    if ($(id)) $(id).addEventListener("input", calcAi);
  });

  // 2. SRT Subtitle Cleaner & Pacing Checker
  function parseSrtTimeToSec(ts) {
    const m = ts.trim().match(/(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/);
    if (!m) return 0;
    return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseInt(m[3], 10) + parseInt(m[4].padEnd(3, "0"), 10) / 1000;
  }

  function calcSrt() {
    if (!$("srt-input")) return;
    const raw = ($("srt-input").value || "").replace(/\r\n/g, "\n").trim();
    const maxCps = Math.max(5, parseFloat($("srt-max-cps").value) || 18);
    const maxChars = Math.max(10, parseFloat($("srt-max-chars").value) || 42);
    const mode = $("srt-mode").value;

    const blocks = raw ? raw.split(/\n{2,}/) : [];
    const cues = [];
    let flagged = 0;
    let totalDur = 0;
    let cpsSum = 0;

    for (const blk of blocks) {
      const lines = blk.split("\n").map((l) => l.trim()).filter(Boolean);
      const timeIdx = lines.findIndex((l) => l.includes("-->"));
      if (timeIdx === -1) continue;
      const [sStr, eStr] = lines[timeIdx].split("-->");
      const start = parseSrtTimeToSec(sStr || "");
      const end = parseSrtTimeToSec(eStr || "");
      const dur = Math.max(0.1, end - start);
      const text = lines.slice(timeIdx + 1).join(" ").replace(/\s+/g, " ").trim();
      if (!text) continue;

      const cps = text.length / dur;
      if (cps > maxCps || text.length > maxChars) flagged += 1;
      totalDur = Math.max(totalDur, end);
      cpsSum += cps;
      cues.push({ timeLine: `${sStr.trim()} --> ${eStr.trim()}`, text });
    }

    const avgCps = cues.length ? cpsSum / cues.length : 0;
    $("srt-cues").textContent = String(cues.length);
    $("srt-dur").textContent = `${totalDur.toFixed(1)}s`;
    $("srt-avg-cps").textContent = avgCps.toFixed(1);
    $("srt-flags").innerHTML = flagged > 0
      ? `<span class="warn-pill">${flagged}</span>`
      : `<span class="ok-pill">0 (Clean)</span>`;

    if (mode === "plain_text") {
      $("srt-output").value = cues.map((c) => c.text).join("\n");
    } else {
      $("srt-output").value = cues.map((c, idx) => `${idx + 1}\n${c.timeLine}\n${c.text}`).join("\n\n");
    }
  }

  ["srt-input", "srt-max-cps", "srt-max-chars", "srt-mode"].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener("input", calcSrt);
      $(id).addEventListener("change", calcSrt);
    }
  });

  if ($("srt-copy-btn")) {
    $("srt-copy-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("srt-output").value || "");
        $("srt-copy-btn").textContent = "Copied!";
        setTimeout(() => { $("srt-copy-btn").textContent = "Copy Cleaned Output"; }, 1400);
      } catch (_) {}
    });
  }
  if ($("srt-dl-btn")) {
    $("srt-dl-btn").addEventListener("click", () => {
      const isTxt = $("srt-mode").value === "plain_text";
      const blob = new Blob([$("srt-output").value || ""], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = isTxt ? "cleaned_transcript.txt" : "cleaned_subtitles.srt";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  // 3. YouTube & Shorts RPM Revenue Estimator
  function calcRpm() {
    if (!$("rpm-niche")) return;
    const [longRpm, shortRpm] = $("rpm-niche").value.split("|").map(Number);
    const longViews = Math.max(0, parseFloat($("rpm-long-views").value) || 0);
    const shortViews = Math.max(0, parseFloat($("rpm-short-views").value) || 0);
    const convPct = Math.max(0, parseFloat($("rpm-conv").value) || 0) / 100;
    const aov = Math.max(0, parseFloat($("rpm-aov").value) || 0);

    const longRev = (longViews / 1000) * longRpm;
    const shortRev = (shortViews / 1000) * shortRpm;
    const adsenseTotal = longRev + shortRev;
    // Assume ~1.5% of total viewers click description links, then convert at convPct
    const estClicks = (longViews * 0.025) + (shortViews * 0.004);
    const estOrders = Math.round(estClicks * convPct * 10) / 10;
    const extraRev = estOrders * aov;
    const totalRev = adsenseTotal + extraRev;
    const liftPct = adsenseTotal > 0 ? Math.round((extraRev / adsenseTotal) * 100) : 0;

    $("out-rpm-total").textContent = `$${totalRev.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    $("out-rpm-lift").textContent = `Digital products + affiliates add +${liftPct}% over AdSense alone`;
    $("out-rpm-long").textContent = `$${longRev.toFixed(0)}`;
    $("out-rpm-short").textContent = `$${shortRev.toFixed(0)}`;
    $("out-rpm-sales").textContent = `${estOrders.toFixed(1)} orders / mo`;
    $("out-rpm-extra").textContent = `$${extraRev.toFixed(0)}`;
  }

  ["rpm-niche", "rpm-long-views", "rpm-short-views", "rpm-conv", "rpm-aov"].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener("input", calcRpm);
      $(id).addEventListener("change", calcRpm);
    }
  });

  // 4. Camera Focal Length & DoF
  function calcPhoto() {
    if (!$("photo-sensor")) return;
    const [cropStr, cocStr] = $("photo-sensor").value.split("|");
    const crop = parseFloat(cropStr) || 1.0;
    const coc = parseFloat(cocStr) || 0.03;
    const f = Math.max(1, parseFloat($("photo-fl").value) || 50);
    const N = Math.max(0.7, parseFloat($("photo-f").value) || 1.8);
    const sMm = Math.max(100, (parseFloat($("photo-dist").value) || 2.5) * 1000);

    const eqFl = f * crop;
    const eqF = N * crop;
    const H = (f * f) / (N * coc) + f;
    const nearMm = (H * sMm) / (H + (sMm - f));
    const farMm = sMm < H ? (H * sMm) / (H - (sMm - f)) : Infinity;
    const dofM = Number.isFinite(farMm) ? (farMm - nearMm) / 1000 : Infinity;

    const sensorW = 36 / crop;
    const fovDeg = 2 * Math.atan(sensorW / (2 * f)) * (180 / Math.PI);

    let use = "General Everyday";
    if (eqFl < 24) use = "Ultra-Wide Architecture / Vlog";
    else if (eqFl < 35) use = "Landscape / Environmental";
    else if (eqFl <= 55) use = "Street / Natural Documentary";
    else if (eqFl <= 105) use = "Portrait / Background Compression";
    else use = "Telephoto / Wildlife / Sports";

    $("out-dof").textContent = Number.isFinite(dofM) ? `${dofM.toFixed(2)} m` : "Infinite (to horizon)";
    $("out-eq-fl").textContent = `35mm Equivalent: ${eqFl.toFixed(0)}mm · f/${eqF.toFixed(1)} DoF`;
    $("out-near").textContent = `${(nearMm / 1000).toFixed(2)} m`;
    $("out-far").textContent = Number.isFinite(farMm) ? `${(farMm / 1000).toFixed(2)} m` : "∞";
    $("out-hyper").textContent = `${(H / 1000).toFixed(2)} m`;
    $("out-fov").textContent = `${fovDeg.toFixed(1)}°`;
    $("out-use").textContent = use;
  }

  ["photo-sensor", "photo-fl", "photo-f", "photo-dist"].forEach((id) => {
    if ($(id)) {
      $(id).addEventListener("input", calcPhoto);
      $(id).addEventListener("change", calcPhoto);
    }
  });

  // 5. Video Bitrate & File Size
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  function calcVideo() {
    if (!$("vid-preset")) return;
    const [w, h] = $("vid-preset").value.split("|").map(Number);
    const sec = Math.max(1, parseFloat($("vid-sec").value) || 60);
    const vbr = Math.max(0.5, parseFloat($("vid-vbr").value) || 12);
    const abr = Math.max(64, parseFloat($("vid-abr").value) || 192);

    const vMB = (vbr * sec) / 8;
    const aMB = ((abr / 1000) * sec) / 8;
    const totalMB = vMB + aMB;
    const uploadSec = (totalMB * 8) / 50;
    const g = gcd(w, h);

    $("out-vid-size").textContent = totalMB >= 1024 ? `${(totalMB / 1024).toFixed(2)} GB` : `${totalMB.toFixed(2)} MB`;
    $("out-vid-ratio").textContent = `Aspect Ratio: ${w / g}:${h / g} (${w} × ${h})`;
    $("out-vstream").textContent = `${vMB.toFixed(2)} MB`;
    $("out-astream").textContent = `${aMB.toFixed(2)} MB`;
    $("out-upload").textContent = uploadSec >= 60 ? `${(uploadSec / 60).toFixed(1)} min` : `${Math.ceil(uploadSec)} sec`;
  }

  if ($("vid-preset")) {
    $("vid-preset").addEventListener("change", () => {
      const parts = $("vid-preset").value.split("|").map(Number);
      $("vid-vbr").value = String(parts[2]);
      calcVideo();
    });
  }
  ["vid-sec", "vid-vbr", "vid-abr"].forEach((id) => {
    if ($(id)) $(id).addEventListener("input", calcVideo);
  });

  if ($("year")) $("year").textContent = String(new Date().getFullYear());
  renderSidebarProduct();
  renderAffiliates("aff-slot-ai", ["dev", "productivity", "voice"]);
  renderAffiliates("aff-slot-srt", ["voice", "video"]);
  renderAffiliates("aff-slot-rpm", ["voice", "video", "productivity"]);
  calcAi();
  calcSrt();
  calcRpm();
  calcPhoto();
  calcVideo();
})();
