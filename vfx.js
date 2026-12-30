/* =====================================================================
 * vfx.js — ฉบับสมบูรณ์ไฟล์เดียวจบ (วางทับทั้งไฟล์ ไม่ต้องแก้ part1/style)
 * ===================================================================== */
(function () {
  "use strict";

  // ── 0) ฉีด CSS ทั้งหมด (SSS + KG6 + โล่ฮีโร่ 3 ใบขึ้นไป + +100 ซ้อนจาง) ─
  function fwVfxInjectCss() {
    if (document.getElementById("fw-vfx-style")) return;
    const st = document.createElement("style");
    st.id = "fw-vfx-style";
    st.textContent = `
      .fw-fx-dim {
        position: fixed; inset: 0;
        background: rgba(0, 0, 0, 0.52);
        pointer-events: none; z-index: 9990;
        animation: fwDimFade 0.42s ease-out forwards;
      }
      @keyframes fwDimFade {
        0% { opacity: 0; } 25% { opacity: 1; } 100% { opacity: 0; }
      }
      .fw-fx-clone {
        position: fixed; pointer-events: none; z-index: 9995;
        transition: transform 0.22s cubic-bezier(.18,.9,.3,1.2), opacity 0.16s ease;
        box-shadow: 0 0 24px rgba(0, 229, 255, 0.65);
      }
      .fw-fx-slash {
        position: fixed; width: 130px; height: 5px;
        margin-left: -65px; margin-top: -2.5px;
        background: linear-gradient(90deg, transparent, #fff, #38bdf8, transparent);
        border-radius: 999px; pointer-events: none; z-index: 9998;
        animation: fwSlashNormal 0.35s ease-out forwards;
      }
      @keyframes fwSlashNormal {
        0% { opacity: 1; transform: rotate(-35deg) scaleX(0.2); }
        50% { opacity: 1; transform: rotate(-35deg) scaleX(1.1); }
        100% { opacity: 0; transform: rotate(-35deg) scaleX(1.3); }
      }
      .fw-fx-ring {
        position: fixed; width: 18px; height: 18px;
        margin-left: -9px; margin-top: -9px;
        border-radius: 50%; border: 2px solid #38bdf8;
        pointer-events: none; z-index: 9997;
        animation: fwRingNormal 0.38s ease-out forwards;
      }
      @keyframes fwRingNormal {
        0% { opacity: 0.9; transform: scale(1); }
        100% { opacity: 0; transform: scale(4.5); }
      }
      .fw-fx-slash-sss-a, .fw-fx-slash-sss-b {
        position: fixed; width: 170px; height: 8px;
        margin-left: -85px; margin-top: -4px;
        background: linear-gradient(90deg, transparent, #fff, #00e5ff, #ffd700, transparent);
        box-shadow: 0 0 18px #00e5ff, 0 0 28px #b026ff;
        border-radius: 999px; pointer-events: none; z-index: 9998;
        animation: fwSlashSSS 0.42s ease-out forwards;
      }
      .fw-fx-slash-sss-a { transform: rotate(42deg) scaleX(0.2); }
      .fw-fx-slash-sss-b { transform: rotate(-42deg) scaleX(0.2); }
      @keyframes fwSlashSSS {
        0% { opacity: 1; transform: scaleX(0.2); }
        45% { opacity: 1; transform: scaleX(1.15); }
        100% { opacity: 0; transform: scaleX(1.35); }
      }
      .fw-fx-ring-sss {
        position: fixed; width: 24px; height: 24px;
        margin-left: -12px; margin-top: -12px;
        border-radius: 50%;
        border: 3px solid #ffd700;
        box-shadow: 0 0 20px #00e5ff, inset 0 0 12px #b026ff;
        pointer-events: none; z-index: 9997;
        animation: fwRingSSS 0.45s ease-out forwards;
      }
      @keyframes fwRingSSS {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(6.5); }
      }
      .fw-board-shake {
        animation: fwShakeNormal 0.24s ease-out;
      }
      @keyframes fwShakeNormal {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(-3px, 2px); }
        75% { transform: translate(3px, -2px); }
      }
      .fw-board-shake-sss {
        animation: fwShakeSSS 0.34s cubic-bezier(.36,.07,.19,.97);
      }
      @keyframes fwShakeSSS {
        0%, 100% { transform: translate(0, 0); }
        20% { transform: translate(-6px, 5px); }
        40% { transform: translate(6px, -5px); }
        60% { transform: translate(-4px, -4px); }
        80% { transform: translate(4px, 3px); }
      }
      .fw-hit-flash {
        filter: brightness(2.1) contrast(1.2) !important;
        transition: filter 0.12s ease;
      }
      .fw-fx-dmg {
        position: fixed;
        transform: translate(-50%, -50%);
        font-size: 16px; font-weight: 900;
        color: #f87171;
        text-shadow: 0 2px 6px rgba(0,0,0,0.9);
        pointer-events: none; z-index: 10010;
        animation: fwDmgPop 0.95s ease-out forwards;
      }
      .fw-fx-dmg.shield { color: #38bdf8; }
      .fw-fx-dmg.draw { color: #facc15; }
      @keyframes fwDmgPop {
        0% { opacity: 1; transform: translate(-50%, -50%) scale(0.9); }
        30% { opacity: 1; transform: translate(-50%, -95%) scale(1.2); }
        100% { opacity: 0; transform: translate(-50%, -145%) scale(1); }
      }
      /* ตัวเลข +100 เรียงซ้อนแล้วค่อยๆ จางหายไปทีละอัน */
      .fw-fx-buff-stack {
        position: fixed;
        transform: translate(-50%, -50%);
        font-size: 18px;
        font-weight: 900;
        color: #00ffaa;
        text-shadow:
          0 0 8px #00e5ff,
          0 0 14px rgba(0, 255, 136, 0.9),
          0 2px 5px rgba(0, 0, 0, 0.95);
        pointer-events: none;
        z-index: 10020;
        animation: fwBuffStackFade 1.25s ease-out forwards;
      }
      @keyframes fwBuffStackFade {
        0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
        15%  { opacity: 1; transform: translate(-50%, -50%) scale(1.18); }
        35%  { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -92%) scale(0.92); }
      }
      .fw-kg6-aura {
        z-index: 20 !important;
      }
      .fw-kg6-shield-blink {
        animation: fwKg6ShieldBlink 0.38s ease-out;
      }
      @keyframes fwKg6ShieldBlink {
        0%   { filter: brightness(1); transform: scale(1); }
        35%  {
          filter: brightness(2.2);
          transform: scale(1.06);
          box-shadow: 0 0 26px #ffffff, 0 0 40px #00f0ff, inset 0 0 24px #ffffff !important;
        }
        100% { filter: brightness(1); transform: scale(1); }
      }
      .fw-kg6-buff-pulse { animation: fwKg6BuffFlash 0.3s ease-out; }
      @keyframes fwKg6BuffFlash {
        0%   { box-shadow: none; filter: brightness(1); }
        45%  {
          box-shadow: inset 0 0 20px rgba(0, 255, 136, 0.95), inset 0 0 28px rgba(255, 42, 85, 0.9);
          filter: brightness(1.38);
        }
        100% { box-shadow: none; filter: brightness(1); }
      }
    `;
    document.head.appendChild(st);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fwVfxInjectCss);
  } else {
    fwVfxInjectCss();
  }

  // ── 1) ดึง state จาก window.FWEngine โดยตรง ───────────────────────────
  function fwGetStateSafe() {
    return (window.FWEngine && window.FWEngine.state) || window.state || null;
  }

  // ── 2) ระบบเสียงสังเคราะห์ (Web Audio API) ─────────────────────────────
  let _fwAudioCtx = null;
  function fwGetAudioCtx() {
    if (!_fwAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) _fwAudioCtx = new AC();
    }
    if (_fwAudioCtx && _fwAudioCtx.state === "suspended") {
      _fwAudioCtx.resume().catch(() => {});
    }
    return _fwAudioCtx;
  }

  function fwPlaySfx(type, stepIndex = 0) {
    try {
      const ctx = fwGetAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === "slash") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.16);
      } else if (type === "hit") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.24);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.27);
      } else if (type === "shield") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.18);
        g.gain.setValueAtTime(0.22, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.23);
      } else if (type === "destroy") {
        const bufSize = Math.floor(ctx.sampleRate * 0.25);
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
        const noise = ctx.createBufferSource();
        noise.buffer = buf;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.exponentialRampToValueAtTime(180, now + 0.24);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.25, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        noise.connect(filter).connect(g).connect(ctx.destination);
        noise.start(now);
      } else if (type === "kg6_attack") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.35);
        g.gain.setValueAtTime(0.2, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.37);
      } else if (type === "kg6_buff") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "triangle";
        const freq = 340 + Math.min(stepIndex, 12) * 55;
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.14);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.17);
      } else if (type === "kg6_reflect") {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(780, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.28);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.31);
      }
    } catch (_) {}
  }

  function fwSpawnDmgText(el, text, cls) {
    if (!el || !text) return;
    const r = el.getBoundingClientRect();
    const pop = document.createElement("div");
    pop.className = "fw-fx-dmg" + (cls ? ` ${cls}` : "");
    pop.textContent = text;
    pop.style.left = `${r.left + r.width / 2}px`;
    pop.style.top = `${r.top + r.height / 2}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  }

  // สร้างตัวเลข +100 ซ้อนทับเรียงชั้นแล้วค่อยๆ จางหายไปทีละอัน
  function fwSpawnBuffStackText(el, index) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pop = document.createElement("div");
    pop.className = "fw-fx-buff-stack";
    pop.textContent = "+100";
    // เยื้องซ้อนกันเล็กน้อยเป็นขั้นๆ กลางตัวการ์ด
    const offsetY = -index * 14;
    const offsetX = (index % 2 === 0 ? -1 : 1) * 4;
    pop.style.left = `${r.left + r.width / 2 + offsetX}px`;
    pop.style.top = `${r.top + r.height / 2 + offsetY}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1280);
  }

  // ── 3) เครื่องยนต์ Canvas 2D สำหรับ KG6 ──────────────────────────────────
  function fwKg6GetCanvas() {
    let cv = document.getElementById("fw-kg6-vfx-canvas");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.id = "fw-kg6-vfx-canvas";
      cv.style.cssText =
        "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;";
      document.body.appendChild(cv);
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight;
    if (cv.width !== w * dpr || cv.height !== h * dpr) {
      cv.width = w * dpr; cv.height = h * dpr;
    }
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function fwKg6DrawBolt(ctx, x1, y1, x2, y2, color, width, displace) {
    if (displace < 4) {
      ctx.strokeStyle = color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      return;
    }
    const mx = (x1 + x2) * 0.5 + (Math.random() - 0.5) * displace;
    const my = (y1 + y2) * 0.5 + (Math.random() - 0.5) * displace;
    fwKg6DrawBolt(ctx, x1, y1, mx, my, color, width, displace * 0.55);
    fwKg6DrawBolt(ctx, mx, my, x2, y2, color, width, displace * 0.55);
  }

  function fwKg6PlayAttackVfx(atkEl, defEl) {
    if (!atkEl || !defEl) return;
    const { ctx, w, h } = fwKg6GetCanvas();
    const a = atkEl.getBoundingClientRect();
    const d = defEl.getBoundingClientRect();
    const sx = a.left + a.width / 2, sy = a.top + a.height / 2;
    const ex = d.left + d.width / 2, ey = d.top + d.height / 2;
    const maxRing = Math.max(d.width, d.height) * 0.7;
    const colors = ["#ff2a55", "#b026ff", "#00e5ff", "#ffd700"];
    const t0 = performance.now(), dur = 350;
    fwPlaySfx("kg6_attack");

    function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      const curX = sx + (ex - sx) * Math.min(1, p * 1.15);
      const curY = sy + (ey - sy) * Math.min(1, p * 1.15);

      colors.forEach((col, i) => {
        ctx.shadowColor = col; ctx.shadowBlur = 14;
        ctx.globalAlpha = 1 - p * 0.55;
        fwKg6DrawBolt(ctx, sx, sy, curX, curY, col, 2.2 - i * 0.25, 22);
      });
      ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 18;
      ctx.globalAlpha = 0.9 * (1 - p * 0.6);
      fwKg6DrawBolt(ctx, sx, sy, curX, curY, "#ffffff", 1.4, 12);

      if (p > 0.5) {
        const rp = (p - 0.5) / 0.5;
        const rad = maxRing * (0.35 + rp * 0.95);
        ctx.globalAlpha = (1 - rp) * 0.9;
        ctx.lineWidth = 4 * (1 - rp) + 1;
        ctx.strokeStyle = "#ffd700";
        ctx.shadowColor = "#00e5ff"; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(ex, ey, rad, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      if (p < 1) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  function fwKg6PlayGraveBuffVfx(slotId, gyCount) {
    const count = Math.max(0, Number(gyCount) || 0);
    if (count <= 0) return;
    const cardEl = document.getElementById(slotId);
    const gyEl = document.getElementById("p-r2-s0") || cardEl;
    if (!cardEl) return;

    const maxVisual = Math.min(count, 10);

    // 1) เด้งตัวเลข +100 ซ้อนทับกันทีละอันแล้วค่อยๆ จางหายไปทีละ 100
    for (let i = 0; i < maxVisual; i++) {
      setTimeout(() => {
        fwPlaySfx("kg6_buff", i);
        cardEl.classList.remove("fw-kg6-buff-pulse");
        void cardEl.offsetWidth;
        cardEl.classList.add("fw-kg6-buff-pulse");
        fwSpawnBuffStackText(cardEl, i);
      }, i * 160);
    }

    // 2) เม็ดแสงแดง+เขียวพุ่งจากสุสานเข้าตัว KG6
    const { ctx, w, h } = fwKg6GetCanvas();
    const gRect = gyEl.getBoundingClientRect();
    const cRect = cardEl.getBoundingClientRect();
    const sx = gRect.left + gRect.width / 2, sy = gRect.top + gRect.height / 2;
    const ex = cRect.left + cRect.width / 2, ey = cRect.top + cRect.height / 2;
    const gap = 140, travel = 260;
    const total = maxVisual * gap + travel + 120;
    const t0 = performance.now();

    function frame(now) {
      const elapsed = now - t0;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < maxVisual; i++) {
        const lt = (elapsed - i * gap) / travel;
        if (lt < 0 || lt > 1) continue;
        const px = sx + (ex - sx) * lt;
        const py = sy + (ey - sy) * lt - Math.sin(lt * Math.PI) * 26;
        const col = i % 2 === 0 ? "#ff2a55" : "#00ff88";

        ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      if (elapsed < total) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  function fwKg6BlinkShields() {
    document.querySelectorAll(".fw-kg6-aura").forEach((el) => {
      el.classList.remove("fw-kg6-shield-blink");
      void el.offsetWidth;
      el.classList.add("fw-kg6-shield-blink");
    });
  }

  function fwKg6PlayReflectVfx(fromSlotId, targetEls) {
    const fromEl = document.getElementById(fromSlotId);
    if (!fromEl || !targetEls) return;
    const targets = Array.isArray(targetEls) ? targetEls.filter(Boolean) : [targetEls];
    if (!targets.length) return;

    fwKg6BlinkShields();
    fwPlaySfx("kg6_reflect");

    targets.forEach((tgtEl, idx) => {
      setTimeout(() => {
        fwKg6PlayAttackVfx(fromEl, tgtEl);
      }, idx * 140);
    });
  }

  // ── 4) ตัวจัดการโจมตีหลัก (KG6 พุ่งชนตัวจริง 0.18s + สายฟ้า 4 สี) ──────
  function fwPlayAttackAnim(atkSlotId, defSlotId, onImpact) {
    const atkEl = document.getElementById(atkSlotId);
    const defEl = document.getElementById(defSlotId);
    const boardEl = document.getElementById("board");

    const st = fwGetStateSafe();
    const atkCard = st && st.boardCards ? st.boardCards[atkSlotId] : null;
    const code = String((atkCard && (atkCard.code || atkCard.id)) || "").toUpperCase();
    const isSSS =
      String((atkCard && atkCard.rank) || "").toUpperCase() === "SSS" ||
      (atkEl && atkEl.classList.contains("fw-rank-SSS")) ||
      code === "KG6";

    if (!atkEl || !defEl) {
      fwPlaySfx("slash");
      fwPlaySfx("hit");
      if (typeof onImpact === "function") onImpact();
      return;
    }

    if (code === "KG6") {
      const aRect = atkEl.getBoundingClientRect();
      const dRect = defEl.getBoundingClientRect();
      const dx = dRect.left + dRect.width / 2 - (aRect.left + aRect.width / 2);
      const dy = dRect.top + dRect.height / 2 - (aRect.top + aRect.height / 2);

      const clone = atkEl.cloneNode(true);
      clone.className = "fw-fx-clone";
      clone.style.left = `${aRect.left}px`;
      clone.style.top = `${aRect.top}px`;
      clone.style.width = `${aRect.width}px`;
      clone.style.height = `${aRect.height}px`;
      clone.style.margin = "0";
      clone.style.transition = "transform 0.18s cubic-bezier(.15,.9,.25,1), opacity 0.15s ease";
      document.body.appendChild(clone);

      fwKg6PlayAttackVfx(atkEl, defEl);

      requestAnimationFrame(() => {
        clone.style.transform = `translate(${dx * 0.88}px, ${dy * 0.88}px) scale(1.22)`;
      });

      setTimeout(() => {
        fwPlaySfx("hit");
        defEl.classList.add("fw-hit-flash");
        if (boardEl) {
          boardEl.classList.remove("fw-board-shake-sss");
          void boardEl.offsetWidth;
          boardEl.classList.add("fw-board-shake-sss");
        }
        clone.style.opacity = "0";
        clone.style.transform = `translate(${dx * 0.92}px, ${dy * 0.92}px) scale(1.05)`;
      }, 180);

      setTimeout(() => {
        clone.remove();
        defEl.classList.remove("fw-hit-flash");
        if (boardEl) boardEl.classList.remove("fw-board-shake-sss");
        if (typeof onImpact === "function") onImpact();
      }, 350);
      return;
    }

    const aRect = atkEl.getBoundingClientRect();
    const dRect = defEl.getBoundingClientRect();
    const dx = dRect.left + dRect.width / 2 - (aRect.left + aRect.width / 2);
    const dy = dRect.top + dRect.height / 2 - (aRect.top + aRect.height / 2);

    let dimEl = null;
    if (isSSS) {
      dimEl = document.createElement("div");
      dimEl.className = "fw-fx-dim";
      document.body.appendChild(dimEl);
    }

    const clone = atkEl.cloneNode(true);
    clone.className = "fw-fx-clone";
    clone.style.left = `${aRect.left}px`;
    clone.style.top = `${aRect.top}px`;
    clone.style.width = `${aRect.width}px`;
    clone.style.height = `${aRect.height}px`;
    clone.style.margin = "0";
    document.body.appendChild(clone);

    fwPlaySfx("slash");
    if (isSSS) fwPlaySfx("shield");

    requestAnimationFrame(() => {
      clone.style.transform = `translate(${dx * 0.85}px, ${dy * 0.85}px) scale(${isSSS ? 1.28 : 1.12})`;
    });

    setTimeout(() => {
      const cx = dRect.left + dRect.width / 2;
      const cy = dRect.top + dRect.height / 2;

      if (isSSS) {
        const sA = document.createElement("div");
        sA.className = "fw-fx-slash-sss-a";
        sA.style.left = `${cx}px`; sA.style.top = `${cy}px`;
        document.body.appendChild(sA);

        const sB = document.createElement("div");
        sB.className = "fw-fx-slash-sss-b";
        sB.style.left = `${cx}px`; sB.style.top = `${cy}px`;
        document.body.appendChild(sB);

        const ring = document.createElement("div");
        ring.className = "fw-fx-ring-sss";
        ring.style.left = `${cx}px`; ring.style.top = `${cy}px`;
        document.body.appendChild(ring);

        setTimeout(() => { sA.remove(); sB.remove(); ring.remove(); }, 560);
      } else {
        const slash = document.createElement("div");
        slash.className = "fw-fx-slash";
        slash.style.left = `${cx}px`; slash.style.top = `${cy}px`;
        document.body.appendChild(slash);

        const ring = document.createElement("div");
        ring.className = "fw-fx-ring";
        ring.style.left = `${cx}px`; ring.style.top = `${cy}px`;
        document.body.appendChild(ring);

        setTimeout(() => { slash.remove(); ring.remove(); }, 420);
      }

      defEl.classList.add("fw-hit-flash");
      if (boardEl) {
        const shakeCls = isSSS ? "fw-board-shake-sss" : "fw-board-shake";
        boardEl.classList.remove("fw-board-shake", "fw-board-shake-sss");
        void boardEl.offsetWidth;
        boardEl.classList.add(shakeCls);
      }

      fwPlaySfx("hit");
      if (isSSS) setTimeout(() => fwPlaySfx("destroy"), 90);

      setTimeout(() => {
        clone.style.opacity = "0";
        clone.style.transform = "translate(0, 0) scale(1)";
      }, isSSS ? 110 : 60);

      setTimeout(() => {
        clone.remove();
        if (dimEl) dimEl.remove();
        defEl.classList.remove("fw-hit-flash");
        if (boardEl) boardEl.classList.remove("fw-board-shake", "fw-board-shake-sss");
        if (typeof onImpact === "function") onImpact();
      }, isSSS ? 420 : 280);
    }, isSSS ? 230 : 180);
  }

  // ── 5) ออร่าโล่สะท้อน (ไม่รวมตัวมันเอง) + ยิงแสงนับสุสาน +100 อัตโนมัติ ──
  let _fwKg6LastAtk = null;
  let _fwKg6LastSlot = null;

  function fwKg6SyncReflectAura() {
    const st = fwGetStateSafe();
    if (!st || !st.boardCards) return;
    const heroSlots = ["p-r1-s0", "p-r1-s1", "p-r2-s1", "p-r2-s2", "p-r2-s3"];

    const isKg = (c) => {
      if (!c || c.faceDown) return false;
      const t = String(c.tag || "").toUpperCase();
      const id = String(c.code || c.id || "").toUpperCase();
      return t === "KG" || id.startsWith("KG");
    };
    const isKg6 = (c) => {
      if (!c || c.faceDown) return false;
      const id = String(c.code || c.id || "").toUpperCase();
      const rank = String(c.rank || "").toUpperCase();
      return rank === "SSS" && id === "KG6";
    };

    const kg6Slot = heroSlots.find((s) => isKg6(st.boardCards[s])) || null;
    const kg6Card = kg6Slot ? st.boardCards[kg6Slot] : null;

    // ตรวจจับตอน KG6 ลงสนามครั้งแรก หรือตอน ATK เพิ่มขึ้น -> ยิงแสงแดง+เขียว + ตัวเลข +100 ซ้อนจาง
    if (kg6Slot && kg6Card) {
      const curAtk = Number(kg6Card.atk) || 0;
      const gy = (st.graveyard && st.graveyard.p) || [];
      const gyKnights = gy.filter((c) => isKg(c)).length;

      if (_fwKg6LastSlot !== kg6Slot) {
        _fwKg6LastSlot = kg6Slot;
        _fwKg6LastAtk = curAtk;
        if (gyKnights > 0) fwKg6PlayGraveBuffVfx(kg6Slot, gyKnights);
      } else if (_fwKg6LastAtk !== null && curAtk > _fwKg6LastAtk) {
        const diff = curAtk - _fwKg6LastAtk;
        _fwKg6LastAtk = curAtk;
        const hits = Math.max(1, Math.min(10, Math.round(diff / 100)));
        fwKg6PlayGraveBuffVfx(kg6Slot, hits);
      } else {
        _fwKg6LastAtk = curAtk;
      }
    } else {
      _fwKg6LastSlot = null;
      _fwKg6LastAtk = null;
    }

    // กรองเอาเฉพาะอัศวิน KG ที่ไม่ใช่ KG6 (ไม่รวมตัวมันเอง)
    const otherKgSlots = heroSlots.filter((s) => {
      const c = st.boardCards[s];
      return isKg(c) && !isKg6(c);
    });
    const shouldActivateShield = Boolean(kg6Slot) && otherKgSlots.length >= 3;

    heroSlots.forEach((s) => {
      const el = document.getElementById(s);
      if (!el) return;
      const c = st.boardCards[s];
      const glowThis = shouldActivateShield && isKg(c) && !isKg6(c);

      el.classList.toggle("fw-kg6-aura", glowThis);
      if (glowThis) {
        el.style.outline = "2px solid rgba(0, 229, 255, 0.7)";
        el.style.outlineOffset = "-1px";
        el.style.boxShadow = "0 0 8px rgba(0, 229, 255, 0.45), inset 0 0 8px rgba(0, 229, 255, 0.25)";
        el.style.animation = "none";
      } else {
        el.style.outline = "";
        el.style.outlineOffset = "";
        el.style.boxShadow = "";
        el.style.animation = "";
      }
    });
  }

  // ── 6) Hook อัตโนมัติเข้า window.FWEngine.render & CARD_DB.KG6 ──────────
  function fwKg6TryAutoHook() {
    const db = (window.FWCardDB && window.FWCardDB.DEFS) || window.CARD_DB;
    const kg6 = db && db.KG6;
    if (kg6 && !kg6._vfxHooked) {
      kg6._vfxHooked = true;
      if (typeof kg6.resolveReflect === "function") {
        const origReflect = kg6.resolveReflect.bind(kg6);
        kg6.resolveReflect = function (ctx, targetType, payload) {
          const ok = origReflect(ctx, targetType, payload);
          if (ok && ctx && ctx.state && ctx.state.boardCards) {
            const type = String(targetType || "").toLowerCase();
            const heroSlots = ["p-r1-s0", "p-r1-s1", "p-r2-s1", "p-r2-s2", "p-r2-s3"];
            const mySlot = heroSlots.find((s) => {
              const c = ctx.state.boardCards[s];
              return c && (c.code === "KG6" || c.id === "KG6");
            });

            let targets = [];
            if (payload && Array.isArray(payload.targetSlots) && payload.targetSlots.length) {
              targets = payload.targetSlots.map((id) => document.getElementById(id)).filter(Boolean);
            } else if (type === "lp" || type === "shield") {
              const bar = document.getElementById("o-bar");
              if (bar) targets = [bar];
            } else {
              const enemyCards = Array.from(document.querySelectorAll('[id^="o-r"]'));
              const count = Math.max(1, Number((payload && payload.count) || 1));
              targets = enemyCards.slice(0, count);
            }

            if (mySlot && targets.length) fwKg6PlayReflectVfx(mySlot, targets);
          }
          return ok;
        };
      }
    }

    if (window.FWEngine && typeof window.FWEngine.render === "function" && !window.FWEngine.render._vfxHooked) {
      const origRender = window.FWEngine.render;
      const wrapped = function (...args) {
        const r = origRender.apply(this, args);
        fwKg6SyncReflectAura();
        return r;
      };
      wrapped._vfxHooked = true;
      window.FWEngine.render = wrapped;
    }
  }

  window.fwGetAudioCtx = fwGetAudioCtx;
  window.fwPlaySfx = fwPlaySfx;
  window.fwSpawnDmgText = fwSpawnDmgText;
  window.fwSpawnBuffStackText = fwSpawnBuffStackText;
  window.fwPlayAttackAnim = fwPlayAttackAnim;
  window.fwKg6PlayAttackVfx = fwKg6PlayAttackVfx;
  window.fwKg6PlayGraveBuffVfx = fwKg6PlayGraveBuffVfx;
  window.fwKg6BlinkShields = fwKg6BlinkShields;
  window.fwKg6PlayReflectVfx = fwKg6PlayReflectVfx;
  window.fwKg6SyncReflectAura = fwKg6SyncReflectAura;

  fwKg6TryAutoHook();
  setInterval(() => {
    fwKg6TryAutoHook();
    fwKg6SyncReflectAura();
  }, 400);
})();
