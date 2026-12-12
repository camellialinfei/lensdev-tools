(() => {
  const $ = (id) => document.getElementById(id);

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

  // 1. AI Token & Cost Estimator
  function estimateTokens(text) {
    if (!text) return 0;
    const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
    const nonCjk = text.length - cjk;
    return Math.max(1, Math.round(cjk * 1.4 + nonCjk / 4.0));
  }

  function calcAi() {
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
    $(id).addEventListener("input", calcAi);
  });

  // 2. Camera Focal Length & DoF
  function calcPhoto() {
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
    $(id).addEventListener("input", calcPhoto);
    $(id).addEventListener("change", calcPhoto);
  });

  // 3. Video Bitrate & File Size
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  function calcVideo() {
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

  $("vid-preset").addEventListener("change", () => {
    const parts = $("vid-preset").value.split("|").map(Number);
    $("vid-vbr").value = String(parts[2]);
    calcVideo();
  });
  ["vid-sec", "vid-vbr", "vid-abr"].forEach((id) => {
    $(id).addEventListener("input", calcVideo);
  });

  $("year").textContent = String(new Date().getFullYear());
  calcAi();
  calcPhoto();
  calcVideo();
})();
