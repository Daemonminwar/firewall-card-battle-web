/* [6] FW-SHUFFLE-ANIM : อนิเมชั่นสับเด็คเท่ ๆ ทุกครั้งที่จบเทิร์น */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine) return;

  /* --- [เริ่มฟังก์ชัน: ensureShuffleStyles] --- */
  function ensureShuffleStyles() {
    if (document.getElementById("fw-shuffle-anim-style")) return;
    const style = document.createElement("style");
    style.id = "fw-shuffle-anim-style";
    style.textContent = `
      #fw-shuffle-stage {
        position: fixed;
        inset: 0;
        z-index: 9998;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        background: rgba(4, 10, 20, 0.35);
        animation: fwStageFade 0.85s ease forwards;
      }
      .fw-shuf-stack { position: relative; width: 78px; height: 112px; }
      .fw-shuf-card {
        position: absolute;
        inset: 0;
        border-radius: 7px;
        border: 1.5px solid #38bdf8;
        background-color: #0f2137;
        background-size: cover;
        background-position: center;
        box-shadow: 0 0 18px rgba(56, 189, 248, 0.75);
      }
      .fw-shuf-c1 { animation: fwRiffleLeft 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      .fw-shuf-c2 { animation: fwRiffleRight 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      .fw-shuf-c3 { animation: fwRiffleMid 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      .fw-shuf-label {
        margin-top: 12px;
        padding: 4px 12px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid #38bdf8;
        color: #7dd3fc;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.5px;
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.6);
      }
      @keyframes fwRiffleLeft {
        0% { transform: translate(0, 0) rotate(0deg) scale(0.85); opacity: 0; }
        25% { transform: translate(-44px, -8px) rotate(-14deg) scale(1.04); opacity: 1; }
        55% { transform: translate(10px, 2px) rotate(4deg) scale(1); opacity: 1; }
        80% { transform: translate(-22px, -4px) rotate(-8deg) scale(1.02); opacity: 1; }
        100% { transform: translate(0, 0) rotate(0deg) scale(0.92); opacity: 0; }
      }
      @keyframes fwRiffleRight {
        0% { transform: translate(0, 0) rotate(0deg) scale(0.85); opacity: 0; }
        25% { transform: translate(44px, -8px) rotate(14deg) scale(1.04); opacity: 1; }
        55% { transform: translate(-10px, 2px) rotate(-4deg) scale(1); opacity: 1; }
        80% { transform: translate(22px, -4px) rotate(8deg) scale(1.02); opacity: 1; }
        100% { transform: translate(0, 0) rotate(0deg) scale(0.92); opacity: 0; }
      }
      @keyframes fwRiffleMid {
        0% { transform: scale(0.85); opacity: 0; }
        25% { transform: translateY(-14px) scale(1.08); opacity: 1; }
        60% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: scale(0.92); opacity: 0; }
      }
      @keyframes fwStageFade {
        0% { opacity: 0; }
        15% { opacity: 1; }
        80% { opacity: 1; }
        100% { opacity: 0; }
      }
      @keyframes fwDeckShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-3px) rotate(-2deg); }
        50% { transform: translateX(3px) rotate(2deg); }
        75% { transform: translateX(-2px); }
      }
      .fw-deck-shuffling {
        animation: fwDeckShake 0.35s ease 2;
        box-shadow: 0 0 18px rgba(56, 189, 248, 0.95) !important;
      }
    `;
    document.head.appendChild(style);
  }
  /* --- [จบฟังก์ชัน: ensureShuffleStyles] --- */

  /* --- [เริ่มฟังก์ชัน: playShuffleAnimation] --- */
  function playShuffleAnimation() {
    ensureShuffleStyles();
    const old = document.getElementById("fw-shuffle-stage");
    if (old) old.remove();

    const backUrl =
      window.FWCardDB && window.FWCardDB.BACK_IMG && window.FWCardDB.BACK_IMG.p
        ? `url("${window.FWCardDB.BACK_IMG.p}")`
        : "linear-gradient(135deg, #0f2942, #1e3a5f)";

    const stage = document.createElement("div");
    stage.id = "fw-shuffle-stage";
    stage.innerHTML = `
      <div class="fw-shuf-stack">
        <div class="fw-shuf-card fw-shuf-c1"></div>
        <div class="fw-shuf-card fw-shuf-c2"></div>
        <div class="fw-shuf-card fw-shuf-c3"></div>
      </div>
      <div class="fw-shuf-label">🔀 เก็บมือ & สับเด็ค</div>
    `;
    stage.querySelectorAll(".fw-shuf-card").forEach((c) => {
      c.style.backgroundImage = backUrl;
    });
    document.body.appendChild(stage);

    const deckSlot = document.getElementById("p-r3-s4");
    if (deckSlot) {
      deckSlot.classList.add("fw-deck-shuffling");
      setTimeout(() => deckSlot.classList.remove("fw-deck-shuffling"), 750);
    }

    setTimeout(() => {
      if (stage.parentNode) stage.remove();
    }, 880);
  }
  /* --- [จบฟังก์ชัน: playShuffleAnimation] --- */

  const prevTurnEnd = window.onFirewallTurnEnded;
  window.onFirewallTurnEnded = function (info) {
    if (typeof prevTurnEnd === "function") prevTurnEnd(info);
    if (info && info.activeSide === "o") playShuffleAnimation();
  };

  window.FWShuffleAnim = { play: playShuffleAnimation };
})();
/* --- [จบส่วน: [6] FW-SHUFFLE-ANIM] --- */

/* [7] FW-POLISH (UI เท่านั้น) : ป๊อปอัพยูกิโอ + เซ็นเซอร์ DIS + แปลภาษา + แชท + ลบกระเป๋า */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine) return;
  const state = engine.state;

  let currentLang = "th";
  const ATTACK_SLOTS = ["p-r1-s0", "p-r1-s1"];
  const SAC_SLOTS = ["p-r2-s1", "p-r2-s2", "p-r2-s3"];
  const SUP_SLOTS = ["p-r3-s0", "p-r3-s1", "p-r3-s2", "p-r3-s3"];
  const RANK_COLORS = {
    N: "#7a766a",
    R: "#3f8060",
    S: "#2f6f9e",
    SR: "#8d4fa6",
    SSS: "#b98a1d"
  };

  const BTN_TO_EN = {
    ลงช่อง: "Play",
    จิ้มสังเวย: "Sacrifice",
    สังเวยไม่ครบ: "Need Sac",
    โควตาเต็ม: "Quota Full",
    ตี: "ATK",
    สลับ: "Swap",
    ยกเลิก: "Cancel",
    ใช้: "Use",
    ออโต้: "Auto",
    หงาย: "Flip",
    คว่ำ: "Hide",
    เลือก: "Pick",
    จบเทิร์น: "End Turn",
    ข้ามเทิร์นศัตรู: "Skip Enemy",
    "จั่ว +1": "Draw +1",
    คว่ำหน้า: "Face Down",
    สนาม: "Field",
    ซัพพอร์ต: "Support"
  };

  /* --- [เริ่มฟังก์ชัน: removeUnusedBagUI] --- */
  function removeUnusedBagUI() {
    document.querySelectorAll("button, a, div, span").forEach((el) => {
      if (
        el.children.length === 0 &&
        /กระเป๋า|bag|inventory/i.test((el.textContent || "").trim())
      ) {
        if (el.tagName === "BUTTON" || el.tagName === "A") el.remove();
      }
    });
    ["btnBag", "fw-bag-btn", "bag-panel", "fw-bag-modal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
  }
  /* --- [จบฟังก์ชัน: removeUnusedBagUI] --- */

  /* --- [เริ่มฟังก์ชัน: ensurePolishStyles] --- */
  function ensurePolishStyles() {
    let style = document.getElementById("fw-polish-style");
    if (!style) {
      style = document.createElement("style");
      style.id = "fw-polish-style";
      document.head.appendChild(style);
    }
    style.textContent = `
      .slot:not(.fw-selecting) .fw-slot-fg > div { display: none !important; }
      
      #fw-ygo-popup {
        position: fixed; z-index: 10015; display: none; flex-direction: column; gap: 5px;
        min-width: 122px; padding: 7px; border-radius: 9px;
        background: rgba(10, 20, 36, 0.96); border: 1.5px solid #38bdf8;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.78), 0 0 14px rgba(56, 189, 248, 0.45);
        transform: translate(-50%, -100%);
      }
      #fw-ygo-popup.show { display: flex; }
      .fw-ygo-title {
        font-size: 10px; font-weight: 700; color: #7dd3fc; text-align: center;
        padding-bottom: 4px; border-bottom: 1px solid rgba(56, 189, 248, 0.3);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 145px;
      }
      .fw-ygo-btn {
        width: 100%; padding: 6px 10px; border-radius: 6px;
        border: 1px solid rgba(56, 189, 248, 0.55);
        background: linear-gradient(180deg, #16304f, #0d1f36);
        color: #f8fafc; font-size: 12px; font-weight: 700; cursor: pointer; text-align: center;
      }
      .fw-ygo-btn:active { transform: scale(0.97); }
      .fw-ygo-btn:disabled { opacity: 0.4; cursor: not-allowed; }
      .fw-ygo-btn.atk { border-color: #f59e0b; color: #fde68a; background: linear-gradient(180deg, #451a03, #271002); }
      .fw-ygo-btn.ef  { border-color: #a855f7; color: #e9d5ff; background: linear-gradient(180deg, #3b0764, #22053a); }

      .fw-hand-badge {
        display: inline-block !important; top: 20px !important; left: 3px !important;
        padding: 1px 5px !important; font-size: 9px !important; font-weight: 800 !important;
        color: #ffffff !important; border: 1px solid rgba(255, 255, 255, 0.45) !important;
        border-radius: 4px !important; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
      }
      .fw-hand-badge.fw-hide-rank { display: none !important; }
      .fw-slot-rank {
        position: absolute; top: 17px; left: 2px; z-index: 4; padding: 0 4px;
        font-size: 8px; font-weight: 800; line-height: 1.3; color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.45); border-radius: 3px;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85); pointer-events: none;
      }
      .fw-deck-bg {
        position: absolute; inset: 0; width: 100%; height: 100%;
        object-fit: cover; z-index: 0; opacity: 0.9; pointer-events: none;
      }
      .fw-deck-has-bg .fw-slot-fg { justify-content: center !important; gap: 2px; }
      .fw-deck-has-bg .fw-slot-fg span, .fw-deck-has-bg .fw-slot-fg b {
        background: rgba(6, 12, 22, 0.82); padding: 1px 5px; border-radius: 4px; color: #e0f2fe;
      }
      .fw-slot-fg { height: 100% !important; justify-content: space-between !important; padding: 2px !important; box-sizing: border-box !important; }
      .slot .fw-slot-fg > span.fw-slot-label {
        width: 100%; font-size: 8px !important; padding: 1px 2px !important;
        background: rgba(6, 12, 22, 0.85) !important; border-radius: 2px;
      }
      .slot .fw-slot-fg > b.fw-slot-label {
        position: absolute !important; right: 2px !important; bottom: 2px !important; margin: 0 !important;
        padding: 1px 4px !important; background: rgba(6, 12, 22, 0.95) !important;
        color: #facc15 !important; border: 1px solid rgba(250, 204, 21, 0.5); font-size: 9px !important; z-index: 4;
      }
      .hand-card-box { justify-content: space-between !important; padding: 3px !important; }
      .fw-hand-scrim {
        background: linear-gradient(to bottom, rgba(6,12,22,0.75) 0%, rgba(6,12,22,0.05) 30%, rgba(6,12,22,0.05) 65%, rgba(6,12,22,0.92) 100%) !important;
      }
      .fw-hand-content { height: 100% !important; justify-content: space-between !important; }
      .hand-card-name { background: rgba(6, 12, 22, 0.82); padding: 1px 3px; border-radius: 3px; text-align: center; }
      .hand-card-meta {
        align-self: flex-end; background: rgba(6, 12, 22, 0.94); color: #facc15 !important;
        padding: 1px 4px; border-radius: 3px; font-weight: 700; margin-top: auto;
      }

      #fw-top-tools { position: fixed; top: 8px; right: 8px; z-index: 9995; display: flex; gap: 6px; }
      .fw-tool-pill {
        background: rgba(15, 23, 42, 0.92); color: #7dd3fc; border: 1px solid #38bdf8;
        border-radius: 999px; padding: 4px 10px; font-size: 11px; font-weight: 700;
        cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      }
      #fw-inspect-modal {
        position: fixed; inset: 0; z-index: 10020; background: rgba(4, 10, 20, 0.88);
        display: none; align-items: center; justify-content: center; padding: 16px;
      }
      #fw-inspect-modal.show { display: flex; }
      .fw-inspect-card {
        width: 100%; max-width: 310px; background: #0f1b2d; border: 1.5px solid #38bdf8;
        border-radius: 12px; overflow: hidden; color: #f8fafc; box-shadow: 0 14px 36px rgba(0,0,0,0.7);
      }
      .fw-inspect-img { width: 100%; max-height: 320px; object-fit: contain; display: block; }
      .fw-inspect-body { padding: 12px; }
      .fw-inspect-title { font-size: 15px; font-weight: 700; color: #7dd3fc; }
      .fw-inspect-sub { font-size: 11px; color: #94a3b8; margin: 2px 0 8px; }
      .fw-inspect-ef {
        font-size: 13px; line-height: 1.45; background: rgba(15, 35, 58, 0.7);
        padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(56, 189, 248, 0.25);
      }
      .fw-inspect-foot { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; }

      #fw-chat-panel {
        position: fixed; right: 10px; bottom: 68px; width: 270px; max-height: 320px; z-index: 10010;
        background: rgba(12, 22, 38, 0.96); border: 1px solid #38bdf8; border-radius: 10px;
        display: none; flex-direction: column; overflow: hidden; box-shadow: 0 10px 28px rgba(0,0,0,0.65);
      }
      #fw-chat-panel.show { display: flex; }
      .fw-chat-head { display: flex; justify-content: space-between; align-items: center; padding: 7px 10px; background: #13253e; font-size: 12px; font-weight: 700; color: #7dd3fc; }
      .fw-chat-list { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
      .fw-chat-msg { background: #1a2d47; padding: 6px 8px; border-radius: 7px; color: #f1f5f9; }
      .fw-chat-tr-btn { margin-top: 4px; font-size: 10px; padding: 2px 6px; border-radius: 4px; border: 1px solid #38bdf8; background: transparent; color: #7dd3fc; cursor: pointer; }
      .fw-chat-input-row { display: flex; gap: 4px; padding: 6px; border-top: 1px solid #263c59; }
      .fw-chat-input-row input { flex: 1; background: #0a1424; border: 1px solid #334155; border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 12px; }
    `;
  }
  /* --- [จบฟังก์ชัน: ensurePolishStyles] --- */

  /* --- [เริ่มฟังก์ชัน: ensureYgoPopup] --- */
  function ensureYgoPopup() {
    let pop = document.getElementById("fw-ygo-popup");
    if (pop) return pop;
    pop = document.createElement("div");
    pop.id = "fw-ygo-popup";
    pop.onclick = (e) => e.stopPropagation();
    document.body.appendChild(pop);
    return pop;
  }
  /* --- [จบฟังก์ชัน: ensureYgoPopup] --- */

  /* --- [เริ่มฟังก์ชัน: closeYgoPopup] --- */
  function closeYgoPopup() {
    const pop = document.getElementById("fw-ygo-popup");
    if (pop) pop.classList.remove("show");
  }
  /* --- [จบฟังก์ชัน: closeYgoPopup] --- */

  /* --- [เริ่มฟังก์ชัน: openYgoPopup] --- */
  function openYgoPopup(slotId, slotEl) {
    const card = state.boardCards[slotId];
    if (!card || !slotId.startsWith("p-")) return;
    const isMyTurn = state.activeSide === "p";
    const en = currentLang === "en";

    const pop = ensureYgoPopup();
    pop.innerHTML = "";

    const title = document.createElement("div");
    title.className = "fw-ygo-title";
    title.textContent = card.faceDown
      ? en
        ? "Face Down"
        : "การ์ดคว่ำหน้า"
      : en && card.nameEn
      ? card.nameEn
      : card.name;
    pop.appendChild(title);

    function addBtn(label, cls, disabled, fn) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `fw-ygo-btn ${cls || ""}`;
      b.textContent = label;
      b.disabled = Boolean(disabled);
      b.onclick = () => {
        closeYgoPopup();
        fn();
      };
      pop.appendChild(b);
    }

    if (ATTACK_SLOTS.includes(slotId)) {
      const canAtk = isMyTurn && (state.attackQuota[slotId] || 0) > 0;
      addBtn(en ? "⚔️ Attack" : "⚔️ โจมตี", "atk", !canAtk, () =>
        engine.startAttackSelection(slotId)
      );
    }
    if (ATTACK_SLOTS.includes(slotId) || SAC_SLOTS.includes(slotId)) {
      addBtn(en ? "🔄 Swap Slot" : "🔄 สลับช่อง", "", !isMyTurn, () => {
        state.swapFrom = state.swapFrom === slotId ? null : slotId;
        engine.render();
      });
    }
    if (SUP_SLOTS.includes(slotId) && !card.isNormal) {
      addBtn(
        card.faceDown
          ? en
            ? "🃏 Flip Up"
            : "🃏 หงายการ์ด"
          : en
          ? "🃏 Flip Down"
          : "🃏 คว่ำการ์ด",
        "",
        !isMyTurn,
        () => engine.toggleSupportFlip(slotId)
      );
    }
    if (card.hasManualEffect || card.isNormal) {
      addBtn(en ? "✨ Use Effect" : "✨ ใช้เอฟเฟกต์", "ef", !isMyTurn, () =>
        engine.triggerManualEffect(slotId)
      );
    }
    if (!card.faceDown) {
      addBtn(en ? "🔍 Inspect" : "🔍 ดูการ์ด", "", false, () =>
        openInspect(card)
      );
    }

    const rect = slotEl.getBoundingClientRect();
    const x = Math.min(
      window.innerWidth - 85,
      Math.max(85, rect.left + rect.width / 2)
    );
    const y = Math.max(130, rect.top - 8);
    pop.style.left = `${x}px`;
    pop.style.top = `${y}px`;
    pop.classList.add("show");
  }
  /* --- [จบฟังก์ชัน: openYgoPopup] --- */

  let syncRaf = null;

  /* --- [เริ่มฟังก์ชัน: applyDeckBack] --- */
  function applyDeckBack(slotId, side) {
    const slotEl = document.getElementById(slotId);
    if (!slotEl) return;
    const count = (state.deck[side] && state.deck[side].length) || 0;
    const backUrl =
      window.FWCardDB && window.FWCardDB.BACK_IMG
        ? window.FWCardDB.BACK_IMG[side]
        : "";
    let bg = slotEl.querySelector(".fw-deck-bg");

    if (count > 0 && backUrl) {
      if (!bg) {
        bg = document.createElement("img");
        bg.className = "fw-deck-bg";
        bg.alt = "Deck";
        slotEl.prepend(bg);
      }
      bg.src = backUrl;
      slotEl.classList.add("fw-deck-has-bg");
    } else {
      if (bg) bg.remove();
      slotEl.classList.remove("fw-deck-has-bg");
    }
  }
  /* --- [จบฟังก์ชัน: applyDeckBack] --- */

  /* --- [เริ่มฟังก์ชัน: applyFullTranslations] --- */
  function applyFullTranslations() {
    if (currentLang !== "en") return;
    const oBar = document.getElementById("o-bar");
    if (oBar)
      oBar.innerHTML = oBar.innerHTML
        .replace(/โล่/g, "Shield")
        .replace(/ศัตรู/g, "Enemy");
    const pBar = document.getElementById("p-bar");
    if (pBar)
      pBar.innerHTML = pBar.innerHTML
        .replace(/โล่/g, "Shield")
        .replace(/ฝั่งเรา/g, "You");
    const mTurnNo = document.getElementById("mTurnNo");
    if (mTurnNo)
      mTurnNo.textContent = mTurnNo.textContent
        .replace("เทิร์น", "Turn")
        .replace("เรา", "You")
        .replace("ศัตรู", "Enemy");
    const endBtn = document.getElementById("btnEndTurn");
    if (endBtn && BTN_TO_EN[endBtn.textContent])
      endBtn.textContent = BTN_TO_EN[endBtn.textContent];

    const handEl = document.getElementById("hand");
    if (handEl && !state.hand.length) {
      handEl.textContent =
        state.activeSide === "p"
          ? "Hand (You): 0 cards"
          : "Enemy Turn — Hand returned to deck (0 cards)";
    }

    document.querySelectorAll("#hand .hand-card-box").forEach((box, idx) => {
      const card = state.hand[idx];
      if (!card) return;
      const nameEl = box.querySelector(".hand-card-name");
      if (nameEl && card.nameEn) nameEl.textContent = card.nameEn;
      const metaEl = box.querySelector(".hand-card-meta");
      if (metaEl && BTN_TO_EN[metaEl.textContent])
        metaEl.textContent = BTN_TO_EN[metaEl.textContent];
      box.querySelectorAll("button").forEach((b) => {
        if (BTN_TO_EN[b.textContent]) b.textContent = BTN_TO_EN[b.textContent];
      });
    });

    document.querySelectorAll(".slot").forEach((slotEl) => {
      const card = slotEl.id ? state.boardCards[slotEl.id] : null;
      const lbl = slotEl.querySelector(".fw-slot-fg > span");
      if (lbl) {
        if (card && !card.faceDown && card.nameEn)
          lbl.textContent = card.nameEn;
        else if (BTN_TO_EN[lbl.textContent])
          lbl.textContent = BTN_TO_EN[lbl.textContent];
      }
      slotEl.querySelectorAll("button").forEach((b) => {
        if (BTN_TO_EN[b.textContent]) b.textContent = BTN_TO_EN[b.textContent];
      });
    });
  }
  /* --- [จบฟังก์ชัน: applyFullTranslations] --- */

  /* --- [เริ่มฟังก์ชัน: syncVisuals] --- */
  function syncVisuals() {
    applyDeckBack("p-r3-s4", "p");
    applyDeckBack("o-r3-s0", "o");

    document.querySelectorAll("#hand .hand-card-box").forEach((box, idx) => {
      const card = state.hand[idx];
      if (!box.querySelector(".fw-dis-censor")) {
        const cen = document.createElement("div");
        cen.className = "fw-dis-censor";
        box.appendChild(cen);
      }
      const badge = box.querySelector(".fw-hand-badge");
      if (!badge) return;
      const rank = card && card.rank ? String(card.rank).toUpperCase() : "";
      if (rank) {
        badge.textContent = rank;
        badge.style.background = RANK_COLORS[rank] || "#334155";
        badge.classList.remove("fw-hide-rank");
      } else {
        badge.classList.add("fw-hide-rank");
      }
    });

    document.querySelectorAll(".slot").forEach((slotEl) => {
      slotEl.classList.toggle("fw-selecting", Boolean(state.selectionMode));
      const card = slotEl.id ? state.boardCards[slotEl.id] : null;

      const oldCen = slotEl.querySelector(".fw-dis-censor");
      if (card && !card.faceDown) {
        if (!oldCen) {
          const cen = document.createElement("div");
          cen.className = "fw-dis-censor";
          slotEl.appendChild(cen);
        }
      } else if (oldCen) {
        oldCen.remove();
      }

      const oldRank = slotEl.querySelector(".fw-slot-rank");
      const rank =
        card && !card.faceDown && card.rank
          ? String(card.rank).toUpperCase()
          : "";
      if (!rank) {
        if (oldRank) oldRank.remove();
      } else {
        const el = oldRank || document.createElement("span");
        el.className = "fw-slot-rank";
        el.textContent = rank;
        el.style.background = RANK_COLORS[rank] || "#334155";
        if (!oldRank) slotEl.appendChild(el);
      }
    });

    applyFullTranslations();
  }
  /* --- [จบฟังก์ชัน: syncVisuals] --- */

  /* --- [เริ่มฟังก์ชัน: scheduleSync] --- */
  function scheduleSync() {
    if (syncRaf) cancelAnimationFrame(syncRaf);
    syncRaf = requestAnimationFrame(() => {
      syncRaf = null;
      syncVisuals();
    });
  }
  /* --- [จบฟังก์ชัน: scheduleSync] --- */

  [
    "hand",
    "p-r1",
    "p-r2",
    "p-r3",
    "o-r1",
    "o-r2",
    "o-r3",
    "p-bar",
    "o-bar",
    "mid"
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el)
      new MutationObserver(scheduleSync).observe(el, {
        childList: true,
        subtree: true
      });
  });

  let inspectCardRef = null;
  let inspectLang = "th";

  /* --- [เริ่มฟังก์ชัน: ensureInspectModal] --- */
  function ensureInspectModal() {
    let modal = document.getElementById("fw-inspect-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "fw-inspect-modal";
    modal.innerHTML = `
      <div class="fw-inspect-card" onclick="event.stopPropagation()">
        <div class="fw-inspect-img-wrap">
          <img id="fw-ins-img" class="fw-inspect-img" src="" alt="">
          <div class="fw-dis-censor"></div>
        </div>
        <div class="fw-inspect-body">
          <div id="fw-ins-title" class="fw-inspect-title"></div>
          <div id="fw-ins-sub" class="fw-inspect-sub"></div>
          <div id="fw-ins-ef" class="fw-inspect-ef"></div>
          <div class="fw-inspect-foot">
            <button id="fw-ins-lang" type="button" class="fw-tool-pill">🌐 แปล EN/TH</button>
            <button id="fw-ins-close" type="button" class="fw-tool-pill" style="border-color:#ef4444;color:#fca5a5;">ปิด</button>
          </div>
        </div>
      </div>
    `;
    modal.onclick = () => modal.classList.remove("show");
    document.body.appendChild(modal);

    modal.querySelector("#fw-ins-close").onclick = () =>
      modal.classList.remove("show");
    modal.querySelector("#fw-ins-lang").onclick = () => {
      inspectLang = inspectLang === "th" ? "en" : "th";
      renderInspectContent();
    };
    return modal;
  }
  /* --- [จบฟังก์ชัน: ensureInspectModal] --- */

  /* --- [เริ่มฟังก์ชัน: renderInspectContent] --- */
  function renderInspectContent() {
    const modal = ensureInspectModal();
    const c = inspectCardRef;
    if (!c) return;
    const title = inspectLang === "en" && c.nameEn ? c.nameEn : c.name || "";
    const ef =
      inspectLang === "en" && c.efEn ? c.efEn : c.ef || "ไม่มีเอฟเฟกต์";

    const subParts = [];
    if (c.rank)
      subParts.push(
        inspectLang === "en" ? `Rank ${c.rank}` : `ระดับ ${c.rank}`
      );
    else if (c.category === "field")
      subParts.push(inspectLang === "en" ? "Field" : "การ์ดสนาม");
    if (c.atk !== undefined) subParts.push(`ATK ${c.atk}`);

    modal.querySelector("#fw-ins-img").src = c.img || "";
    modal.querySelector("#fw-ins-title").textContent = title;
    modal.querySelector("#fw-ins-sub").textContent = subParts.join(" • ");
    modal.querySelector("#fw-ins-ef").textContent = ef;
  }
  /* --- [จบฟังก์ชัน: renderInspectContent] --- */

  /* --- [เริ่มฟังก์ชัน: openInspect] --- */
  function openInspect(card) {
    if (!card || card.faceDown) return;
    closeYgoPopup();
    inspectCardRef = card;
    inspectLang = currentLang;
    renderInspectContent();
    ensureInspectModal().classList.add("show");
  }
  /* --- [จบฟังก์ชัน: openInspect] --- */

  let holdTimer = null;
  let didLongPress = false;

  /* --- [เริ่มฟังก์ชัน: clearHold] --- */
  function clearHold() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }
  /* --- [จบฟังก์ชัน: clearHold] --- */

  /* --- [เริ่มฟังก์ชัน: findCardFromTarget] --- */
  function findCardFromTarget(target) {
    if (!target || target.closest("button")) return null;
    const handBox = target.closest(".hand-card-box");
    if (handBox) {
      const boxes = Array.from(
        document.querySelectorAll("#hand .hand-card-box")
      );
      const idx = boxes.indexOf(handBox);
      return idx >= 0 ? state.hand[idx] : null;
    }
    const slotEl = target.closest(".slot");
    if (slotEl && slotEl.id) return state.boardCards[slotEl.id] || null;
    return null;
  }
  /* --- [จบฟังก์ชัน: findCardFromTarget] --- */

  document.addEventListener("pointerdown", (e) => {
    didLongPress = false;
    const card = findCardFromTarget(e.target);
    if (!card) return;
    clearHold();
    holdTimer = setTimeout(() => {
      didLongPress = true;
      openInspect(card);
    }, 450);
  });
  document.addEventListener("pointerup", clearHold);
  document.addEventListener("pointercancel", clearHold);
  document.addEventListener("pointermove", clearHold);

  document.addEventListener("click", (e) => {
    if (e.target.closest("#fw-ygo-popup")) return;
    if (didLongPress) {
      didLongPress = false;
      return;
    }
    const slotEl = e.target.closest(".slot");
    const sacBar = document.getElementById("fw-sac-bar");
    const inFlow = Boolean(
      state.selectionMode ||
        state.swapFrom ||
        (sacBar && sacBar.classList.contains("show"))
    );

    if (
      slotEl &&
      slotEl.id &&
      !inFlow &&
      state.boardCards[slotEl.id] &&
      slotEl.id.startsWith("p-")
    ) {
      openYgoPopup(slotEl.id, slotEl);
    } else {
      closeYgoPopup();
    }
  });

  const SLOT_LABELS = {
    th: {
      deck: "เด็ค",
      sup: "ซัพ",
      supFull: "ซัพพอร์ต",
      field: "สนาม",
      sac: "สังเวย",
      grave: "สุสาน",
      atk: "โจมตี"
    },
    en: {
      deck: "Deck",
      sup: "Sup",
      supFull: "Support",
      field: "Field",
      sac: "Sac",
      grave: "Grave",
      atk: "ATK"
    }
  };

  /* --- [เริ่มฟังก์ชัน: toggleBoardLang] --- */
  function toggleBoardLang() {
    currentLang = currentLang === "th" ? "en" : "th";
    const L = SLOT_LABELS[currentLang];
    state.slots["p-r1"] = [{ label: `${L.atk} 1` }, { label: `${L.atk} 2` }];
    state.slots["p-r2"][0].label = L.grave;
    state.slots["p-r2"][1].label = `${L.sac} 1`;
    state.slots["p-r2"][2].label = `${L.sac} 2`;
    state.slots["p-r2"][3].label = `${L.sac} 3`;
    state.slots["p-r2"][4].label = L.field;
    state.slots["p-r3"][0].label = `${L.sup} 1`;
    state.slots["p-r3"][1].label = `${L.sup} 2`;
    state.slots["p-r3"][2].label = `${L.sup} 3`;
    state.slots["p-r3"][3].label = `${L.sup} 4`;
    state.slots["p-r3"][4].label = L.deck;

    state.slots["o-r1"] = [{ label: `${L.atk} 1` }, { label: `${L.atk} 2` }];
    state.slots["o-r2"][0].label = L.field;
    state.slots["o-r2"][1].label = L.sac;
    state.slots["o-r2"][2].label = L.sac;
    state.slots["o-r2"][3].label = L.sac;
    state.slots["o-r2"][4].label = L.grave;
    state.slots["o-r3"][0].label = L.deck;
    state.slots["o-r3"][1].label = L.supFull;
    state.slots["o-r3"][2].label = L.supFull;
    state.slots["o-r3"][3].label = L.supFull;
    state.slots["o-r3"][4].label = L.supFull;

    const chatBtn = document.getElementById("fw-btn-chat");
    if (chatBtn)
      chatBtn.textContent = currentLang === "en" ? "💬 Chat" : "💬 แชท";

    engine.render();
    scheduleSync();
    engine.showToast(
      currentLang === "en" ? "🌐 Language: English" : "🌐 ภาษา: ไทย"
    );
  }
  /* --- [จบฟังก์ชัน: toggleBoardLang] --- */

  /* --- [เริ่มฟังก์ชัน: translateLive] --- */
  async function translateLive(text) {
    const isThai = /[ก-๙]/.test(text);
    const tl = isThai ? "en" : "th";
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${tl}&dt=t&q=${encodeURIComponent(
        text
      )}`;
      const res = await fetch(url);
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        return data[0].map((part) => part[0]).join("");
      }
    } catch (e) {}
    return isThai ? `[EN] ${text}` : `[TH] ${text}`;
  }
  /* --- [จบฟังก์ชัน: translateLive] --- */

  /* --- [เริ่มฟังก์ชัน: ensureTopToolsAndChat] --- */
  function ensureTopToolsAndChat() {
    if (!document.getElementById("fw-top-tools")) {
      const tools = document.createElement("div");
      tools.id = "fw-top-tools";
      tools.innerHTML = `
        <button id="fw-btn-lang" type="button" class="fw-tool-pill">🌐 TH/EN</button>
        <button id="fw-btn-chat" type="button" class="fw-tool-pill">💬 แชท</button>
      `;
      document.body.appendChild(tools);
      tools.querySelector("#fw-btn-lang").onclick = toggleBoardLang;
      tools.querySelector("#fw-btn-chat").onclick = () => {
        document.getElementById("fw-chat-panel").classList.toggle("show");
      };
    }

    if (!document.getElementById("fw-chat-panel")) {
      const panel = document.createElement("div");
      panel.id = "fw-chat-panel";
      panel.innerHTML = `
        <div class="fw-chat-head">
          <span>💬 แชทในเกม</span>
          <button id="fw-chat-close" type="button" style="background:none;border:none;color:#fca5a5;cursor:pointer;font-weight:700;">✕</button>
        </div>
        <div id="fw-chat-list" class="fw-chat-list"></div>
        <div class="fw-chat-input-row">
          <input id="fw-chat-input" type="text" placeholder="พิมพ์ข้อความ...">
          <button id="fw-chat-send" type="button" class="fw-tool-pill" style="border-radius:6px;">ส่ง</button>
        </div>
      `;
      document.body.appendChild(panel);

      panel.querySelector("#fw-chat-close").onclick = () =>
        panel.classList.remove("show");
      const input = panel.querySelector("#fw-chat-input");
      const list = panel.querySelector("#fw-chat-list");

      function sendChat() {
        const txt = input.value.trim();
        if (!txt) return;
        input.value = "";
        const item = document.createElement("div");
        item.className = "fw-chat-msg";
        const body = document.createElement("div");
        body.textContent = txt;
        const trBtn = document.createElement("button");
        trBtn.type = "button";
        trBtn.className = "fw-chat-tr-btn";
        trBtn.textContent = "🌐 แปล";
        trBtn.onclick = async () => {
          if (body.dataset.translated) {
            body.textContent = txt;
            body.dataset.translated = "";
            trBtn.textContent = "🌐 แปล";
            return;
          }
          trBtn.textContent = "กำลังแปล...";
          const translated = await translateLive(txt);
          body.textContent = translated;
          body.dataset.translated = "1";
          trBtn.textContent = "ดูต้นฉบับ";
        };
        item.append(body, trBtn);
        list.appendChild(item);
        list.scrollTop = list.scrollHeight;
      }

      panel.querySelector("#fw-chat-send").onclick = sendChat;
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") sendChat();
      });
    }
  }
  /* --- [จบฟังก์ชัน: ensureTopToolsAndChat] --- */

  removeUnusedBagUI();
  ensurePolishStyles();
  ensureYgoPopup();
  ensureInspectModal();
  ensureTopToolsAndChat();
  engine.render();
  scheduleSync();
})();
/* --- [จบส่วน: [7] FW-POLISH] --- */

/* --- [เริ่มส่วน: [8] FW-DECK-BUILDER : ระบบจัดเด็คเอง + ล็อกโควตาตามแรงค์ + แยก 2 เด็ค (อัศวินอัลบา / อัศวินเอส)] --- */
(function () {
  "use strict";

  const engine = window.FWEngine;
  const db = window.FWCardDB;
  if (!engine || !db) return;

  const STORAGE_KEY = "fw_custom_decks_v2";

  const QUOTA = {
    heroMaxTotal: 43,
    heroRank: { N: 13, R: 10, S: 8, SR: 7, SSS: 5 },
    supRank:{ N: 12, R: 9, S: 5, SR: 4, SSS: 3 },
    fieldMax: 2,
    plusMax: 10,
    deckMaxTotal: 70
  };

  // เด็คเริ่มต้น 2 สาย (แยกอัลบา กับ เอส ชัดเจน · KG7 & SD1 อยู่สายเอส)
  const DEFAULT_DECKS = {
    alba: {
      name: "เด็คอัศวินอัลบา",
      cards: [
        "KG8", "KG8", "KG8", "KG8", "KG8", "KG8",
        "KG12", "KG12", "KG12", "KG12",
        "KG9", "KG9", "KG9",
        "KG10", "KG10",
        "KG11", "KG11",
        "KG6", "KG6",
        "SD6", "SD6",
        "JK1", "JK1", "JK2", "JK3",
        "MC1", "MC2", "MC3", "MC4",
        "FM1", "FM2", "FM3", "FM4",
        "VG1", "VG2", "VG3", "VG4", "VG5", "VG6", "VG7", "VG8",
        "MCVSVG1", "MCVSVG1"
      ]
    },
    ace: {
      name: "เด็คอัศวินเอส",
      cards: [
        "KG1", "KG1", "KG1", "KG1", "KG1", "KG1",
        "KG7", "KG7", "KG7", "KG7",
        "KG3", "KG3", "KG3",
        "KG4", "KG4",
        "KG2", "KG2",
        "KG5", "KG5",
        "SD1", "SD1",
        "JK1", "JK1", "JK2", "JK3",
        "MC1", "MC2", "MC3", "MC4",
        "FM1", "FM2", "FM3", "FM4",
        "VG1", "VG2", "VG3", "VG4", "VG5", "VG6", "VG7", "VG8",
        "MCVSVG1", "MCVSVG1"
      ]
    }
  };

  let store = loadStore();
  let editingDeckId = store.activeDeckId || "alba";
  let currentFilter = "all";

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.decks && parsed.decks.alba && parsed.decks.ace) {
          return parsed;
        }
      }
    } catch (e) {}
    return {
      activeDeckId: "alba",
      decks: {
        alba: { name: DEFAULT_DECKS.alba.name, cards: DEFAULT_DECKS.alba.cards.slice() },
        ace: { name: DEFAULT_DECKS.ace.name, cards: DEFAULT_DECKS.ace.cards.slice() }
      }
    };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  }

  function isPlusCard(def) {
    if (!def) return false;
    if (window.FWComboPlus && typeof window.FWComboPlus.hasComboPlus === "function") {
      return window.FWComboPlus.hasComboPlus(def);
    }
    return String(def.tag || "").toUpperCase() === "MCVSVG";
  }

  function getDeckStats(cardIds) {
    const heroRank = { N: 0, R: 0, S: 0, SR: 0, SSS: 0 };
    const supRank = { N: 0, R: 0, S: 0, SR: 0, SSS: 0 };
    let heroTotal = 0;
    let supTotal = 0;
    let fieldTotal = 0;
    let plusTotal = 0;
    const counts = {};

    (cardIds || []).forEach((id) => {
      const def = db.DEFS[id];
      if (!def) return;
      counts[id] = (counts[id] || 0) + 1;
      const r = String(def.rank || "").toUpperCase();

      if (isPlusCard(def)) {
        plusTotal += 1;
      } else if (def.category === "hero") {
        heroTotal += 1;
        if (heroRank[r] !== undefined) heroRank[r] += 1;
      } else if (def.category === "support") {
        supTotal += 1;
        if (supRank[r] !== undefined) supRank[r] += 1;
      } else if (def.category === "field") {
        fieldTotal += 1;
      }
    });

    const total = heroTotal + supTotal + fieldTotal + plusTotal;
    return { heroTotal, supTotal, fieldTotal, plusTotal, total, heroRank, supRank, counts };
  }

  function checkCanAddCard(cardIds, def) {
    const st = getDeckStats(cardIds);
    const r = String(def.rank || "").toUpperCase();

    if (st.total >= QUOTA.deckMaxTotal) {
      return { ok: false, msg: `⚠️ เด็คเต็มแล้ว (สูงสุด ${QUOTA.deckMaxTotal} ใบ)` };
    }

    if (def.category === "field") {
      if (st.fieldTotal >= QUOTA.fieldMax) {
        return { ok: false, msg: `⚠️ การ์ดสนามใส่ได้สูงสุด ${QUOTA.fieldMax} ใบต่อเด็ค` };
      }
      return { ok: true };
    }

    if (def.category === "hero") {
      if (st.heroTotal >= QUOTA.heroMaxTotal) {
        return { ok: false, msg: `⚠️ ฮีโร่-เผ่า รวมกันใส่ได้สูงสุด ${QUOTA.heroMaxTotal} ใบ` };
      }
      const limit = QUOTA.heroRank[r];
      if (limit !== undefined && st.heroRank[r] >= limit) {
        return { ok: false, msg: `⚠️ ฮีโร่ระดับ ${r} ใส่ได้สูงสุด ${limit} ใบต่อเด็ค` };
      }
      return { ok: true };
    }

    if (def.category === "support") {
      const limit = QUOTA.supRank[r];
      if (limit !== undefined && st.supRank[r] >= limit) {
        return { ok: false, msg: `⚠️ ซัพพอร์ตระดับ ${r} ใส่ได้สูงสุด ${limit} ใบต่อเด็ค` };
      }
      return { ok: true };
    }

    return { ok: true };
  }

  function applyDeckToMatch(deckId, opts = {}) {
    const deckObj = store.decks[deckId];
    if (!deckObj) return false;

    const validCards = [];
    deckObj.cards.forEach((id) => {
      const c = db.createCard(id);
      if (c) validCards.push(c);
    });

    if (validCards.length < 5) {
      engine.showToast("⚠️ เด็คต้องมีการ์ดอย่างน้อย 5 ใบ");
      return false;
    }

    const deckStats = getDeckStats(deckObj.cards);
    if (deckStats.fieldTotal > QUOTA.fieldMax) {
      engine.showToast(
        `⚠️ การ์ดสนามใส่ได้สูงสุด ${QUOTA.fieldMax} ใบต่อเด็ค (ตอนนี้มี ${deckStats.fieldTotal} ใบ)`
      );
      return false;
    }

    store.activeDeckId = deckId;
    saveStore();

    const startSide = opts.activeSide === "o" ? "o" : "p";
    const oppCount = Math.max(0, Number(opts.opponentDeckCount) || 0);

    const st = engine.state;
    Object.keys(st.boardCards || {}).forEach((s) => {
      st.boardCards[s] = null;
    });
    st.hand = [];
    st.graveyard.p = [];
    st.graveyard.o = [];
    st.deck.o = oppCount > 0 ? Array.from({ length: oppCount }, () => ({ _dummy: true })) : [];
    st.lp.p = 30000;
    st.lp.o = 30000;
    st.shield.p = { val: 0, max: 5, reserve: 0 };
    st.shield.o = { val: 0, max: 5, reserve: 0 };
    st.turn = 1;
    st.activeSide = startSide;
    st.matchSec = 1200;
    st.turnSec = 150;
    st.manualDrawLeft = 0;
    st.isDrawingAnim = false;
    st.quotaUsed = { hero: 0, sup: 0, combo: 0 };
    st.quota = { hero: "0/4", sup: "0/4", combo: "0/6" };
    st.attackQuota = { "p-r1-s0": 1, "p-r1-s1": 1 };
    st.swapFrom = null;
    st.selectionMode = null;
    st.gameOver = false;
    st.paused = false;

    engine.setDeck(validCards, "p", true);
    engine.render();
    if (!opts.skipAutoDraw && startSide === "p") {
      engine.startPlayerTurnDraw();
    }
    engine.showToast(
      startSide === "o"
        ? `🃏 โหลด "${deckObj.name}" (${validCards.length} ใบ) • รอเทิร์นอีกฝั่ง`
        : `🃏 โหลด "${deckObj.name}" (${validCards.length} ใบ) พร้อมเล่นแล้ว!`
    );
    return true;
  }

  function ensureDeckStyles() {
    if (document.getElementById("fw-deck-builder-style")) return;
    const style = document.createElement("style");
    style.id = "fw-deck-builder-style";
    style.textContent = `
      #fw-deck-modal {
        position: fixed; inset: 0; z-index: 10080;
        background: rgba(4, 10, 20, 0.92);
        display: none; align-items: center; justify-content: center; padding: 10px;
      }
      #fw-deck-modal.show { display: flex; }
      .fw-db-box {
        width: 100%; max-width: 440px; height: 88vh;
        display: flex; flex-direction: column;
        background: #0f1b2d; border: 1.5px solid #38bdf8;
        border-radius: 12px; overflow: hidden; color: #f8fafc;
        box-shadow: 0 14px 36px rgba(0,0,0,0.8);
      }
      .fw-db-head {
        display: flex; justify-content: space-between; align-items: center;
        padding: 10px 12px; background: #13253e;
        font-size: 14px; font-weight: 700; color: #7dd3fc;
      }
      .fw-db-tabs {
        display: flex; gap: 6px; padding: 8px 10px; background: #0b1524;
        border-bottom: 1px solid rgba(56,189,248,0.2);
      }
      .fw-db-tab {
        flex: 1; padding: 7px 6px; border-radius: 8px;
        border: 1px solid #334155; background: #1e293b; color: #cbd5e1;
        font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .fw-db-tab.active {
        border-color: #38bdf8; background: #0c4a6e; color: #e0f2fe;
        box-shadow: 0 0 10px rgba(56,189,248,0.4);
      }
      .fw-db-stats {
        padding: 6px 10px; background: #112238; font-size: 10px; line-height: 1.45;
        color: #facc15; text-align: center; font-weight: 700;
      }
      .fw-db-filters {
        display: flex; gap: 4px; padding: 6px 10px; background: #0b1524;
      }
      .fw-db-flt {
        flex: 1; padding: 4px; border-radius: 6px; border: 1px solid #334155;
        background: #162438; color: #94a3b8; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .fw-db-flt.active { border-color: #38bdf8; color: #38bdf8; background: #0f2942; }
      .fw-db-grid {
        flex: 1; overflow-y: auto; padding: 10px;
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
        align-content: start;
      }
      .fw-db-card {
        background: #162a45; border: 1px solid rgba(56,189,248,0.35);
        border-radius: 8px; padding: 5px; display: flex; flex-direction: column;
        align-items: center; gap: 3px; position: relative;
      }
      .fw-db-card.in-deck { border-color: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,0.35); }
      .fw-db-img {
        width: 100%; aspect-ratio: 3/4; object-fit: cover;
        border-radius: 5px; background: #07101c;
      }
      .fw-db-name {
        font-size: 10px; font-weight: 700; text-align: center;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%;
      }
      .fw-db-meta { font-size: 9px; color: #93c5fd; }
      .fw-db-ctrl {
        display: flex; align-items: center; justify-content: space-between;
        width: 100%; gap: 4px; margin-top: 2px;
      }
      .fw-db-btn {
        width: 24px; height: 22px; border-radius: 5px; border: none;
        font-weight: 800; font-size: 13px; cursor: pointer;
      }
      .fw-db-btn.minus { background: #ef4444; color: #fff; }
      .fw-db-btn.plus { background: #22c55e; color: #052e16; }
      .fw-db-qty { font-size: 12px; font-weight: 800; color: #facc15; }
      .fw-db-foot {
        display: flex; gap: 6px; padding: 8px 10px; background: #13253e;
        border-top: 1px solid rgba(56,189,248,0.25);
      }
      .fw-db-foot button {
        padding: 8px 10px; border-radius: 8px; border: none;
        font-size: 12px; font-weight: 700; cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function renderDeckModal() {
    const modal = document.getElementById("fw-deck-modal");
    if (!modal) return;

    const deckObj = store.decks[editingDeckId];
    const st = getDeckStats(deckObj.cards);

    modal.querySelectorAll(".fw-db-tab").forEach((t) => {
      const id = t.getAttribute("data-deck");
      t.classList.toggle("active", id === editingDeckId);
      const stCount = store.decks[id].cards.length;
      const mark = store.activeDeckId === id ? " ✓" : "";
      t.textContent = `${id === "alba" ? "🛡️ อัศวินอัลบา" : "⚔️ อัศวินเอส"} (${stCount})${mark}`;
    });

    modal.querySelectorAll(".fw-db-flt").forEach((f) => {
      f.classList.toggle("active", f.getAttribute("data-flt") === currentFilter);
    });

    const statsEl = modal.querySelector("#fw-db-stats");
    if (statsEl) {
      statsEl.innerHTML =
        `รวม: ${st.total}/${QUOTA.deckMaxTotal} • เสริมศึก ➕: ${st.plusTotal}/${QUOTA.plusMax} • สนาม: ${st.fieldTotal}/${QUOTA.fieldMax}<br>` +
        `<span style="color:#7dd3fc;">ฮีโร่ (${st.heroTotal}/${QUOTA.heroMaxTotal}): N ${st.heroRank.N}/13 · R ${st.heroRank.R}/10 · S ${st.heroRank.S}/8 · SR ${st.heroRank.SR}/7 · SSS ${st.heroRank.SSS}/5</span><br>` +
        `<span style="color:#c4b5fd;">ซัพ (${st.supTotal}): N ${st.supRank.N}/12 · R ${st.supRank.R}/9 · S ${st.supRank.S}/5 · SR ${st.supRank.SR}/4 · SSS ${st.supRank.SSS}/3</span>`;
    }

    const grid = modal.querySelector("#fw-db-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const allDefs = Object.values(db.DEFS).filter((c) => c && c.id && c.category);
    const filtered = allDefs.filter((c) => {
      if (currentFilter === "all") return true;
      return c.category === currentFilter;
    });

    filtered.forEach((def) => {
      const qty = st.counts[def.id] || 0;
      const cardEl = document.createElement("div");
      cardEl.className = "fw-db-card" + (qty > 0 ? " in-deck" : "");

      const metaTxt = isPlusCard(def)
        ? "➕ เสริมศึก"
        : `${def.rank || (def.category === "field" ? "สนาม" : "")}${def.atk !== undefined ? ` • ${def.atk}` : ""}`;

      cardEl.innerHTML = `
        <img class="fw-db-img" src="${def.img || ""}" alt="${def.name || def.id}">
        <div class="fw-db-name" title="${def.name || def.id}">${def.name || def.id}</div>
        <div class="fw-db-meta">${metaTxt}</div>
        <div class="fw-db-ctrl">
          <button type="button" class="fw-db-btn minus">-</button>
          <span class="fw-db-qty">${qty}</span>
          <button type="button" class="fw-db-btn plus">+</button>
        </div>
      `;

      cardEl.querySelector(".minus").onclick = () => {
        const idx = deckObj.cards.lastIndexOf(def.id);
        if (idx >= 0) {
          deckObj.cards.splice(idx, 1);
          saveStore();
          renderDeckModal();
        }
      };

      cardEl.querySelector(".plus").onclick = () => {
        const chk = checkCanAddCard(deckObj.cards, def);
        if (!chk.ok) {
          engine.showToast(chk.msg);
          return;
        }
        deckObj.cards.push(def.id);
        saveStore();
        renderDeckModal();
      };

      grid.appendChild(cardEl);
    });
  }

  function openDeckBuilder(deckId) {
    ensureDeckStyles();
    if (deckId && store.decks[deckId]) editingDeckId = deckId;

    let modal = document.getElementById("fw-deck-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fw-deck-modal";
      modal.innerHTML = `
        <div class="fw-db-box" onclick="event.stopPropagation()">
          <div class="fw-db-head">
            <span>🃏 จัดเด็ค (อัศวินอัลบา / เอส)</span>
            <button id="fw-db-close" type="button" style="background:none;border:none;color:#fca5a5;font-size:16px;font-weight:700;cursor:pointer;">✕</button>
          </div>
          <div class="fw-db-tabs">
            <button type="button" class="fw-db-tab" data-deck="alba"></button>
            <button type="button" class="fw-db-tab" data-deck="ace"></button>
          </div>
          <div id="fw-db-stats" class="fw-db-stats"></div>
          <div class="fw-db-filters">
            <button type="button" class="fw-db-flt" data-flt="all">ทั้งหมด</button>
            <button type="button" class="fw-db-flt" data-flt="hero">ฮีโร่</button>
            <button type="button" class="fw-db-flt" data-flt="support">ซัพพอร์ต</button>
            <button type="button" class="fw-db-flt" data-flt="field">สนาม</button>
          </div>
          <div id="fw-db-grid" class="fw-db-grid"></div>
          <div class="fw-db-foot">
            <button id="fw-db-reset" type="button" style="background:#334155;color:#e2e8f0;">รีเซ็ต</button>
            <button id="fw-db-clear" type="button" style="background:#7f1d1d;color:#fecaca;">ล้าง</button>
            <button id="fw-db-apply" type="button" style="flex:1;background:#00e5ff;color:#000;">ใช้เด็คนี้เล่นเลย</button>
          </div>
        </div>
      `;
      modal.onclick = () => modal.classList.remove("show");
      document.body.appendChild(modal);

      modal.querySelector("#fw-db-close").onclick = () => modal.classList.remove("show");
      modal.querySelectorAll(".fw-db-tab").forEach((btn) => {
        btn.onclick = () => {
          editingDeckId = btn.getAttribute("data-deck");
          renderDeckModal();
        };
      });
      modal.querySelectorAll(".fw-db-flt").forEach((btn) => {
        btn.onclick = () => {
          currentFilter = btn.getAttribute("data-flt");
          renderDeckModal();
        };
      });
      modal.querySelector("#fw-db-reset").onclick = () => {
        store.decks[editingDeckId].cards = DEFAULT_DECKS[editingDeckId].cards.slice();
        saveStore();
        renderDeckModal();
        engine.showToast("🔄 รีเซ็ตเป็นเด็คเริ่มต้นแล้ว");
      };
      modal.querySelector("#fw-db-clear").onclick = () => {
        store.decks[editingDeckId].cards = [];
        saveStore();
        renderDeckModal();
      };
      modal.querySelector("#fw-db-apply").onclick = () => {
        if (applyDeckToMatch(editingDeckId)) {
          modal.classList.remove("show");
        }
      };
    }

    renderDeckModal();
    modal.classList.add("show");
  }

  function attachDeckButton() {
    if (document.getElementById("fw-btn-deck")) return;
    const tools = document.getElementById("fw-top-tools");
    const btn = document.createElement("button");
    btn.id = "fw-btn-deck";
    btn.type = "button";
    btn.className = "fw-tool-pill";
    btn.textContent = "🃏 จัดเด็ค";
    btn.onclick = () => openDeckBuilder();

    if (tools) {
      tools.prepend(btn);
    } else {
      btn.style.cssText =
        "position:fixed;top:8px;left:86px;z-index:9996;background:rgba(15,23,42,0.92);color:#7dd3fc;border:1px solid #38bdf8;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;";
      document.body.appendChild(btn);
    }
  }

  window.FWDeckBuilder = {
    open: openDeckBuilder,
    applyDeck: applyDeckToMatch,
    getActiveDeckId: () => store.activeDeckId,
    getDecks: () => store.decks
  };

  setTimeout(attachDeckButton, 150);
})();
/* --- [จบส่วน: [8] FW-DECK-BUILDER] --- */

// ==========================================
// [9] FW-DIS-LIMIT : คุมฮีโร่บนสนามใช้เอฟเฟกต์ซ้ำเลข DIS ได้ไม่เกิน 2 ใบ/เทิร์น
// ==========================================
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || engine._disLimitInstalled) return;
  engine._disLimitInstalled = true;

  const state = engine.state;

  // ------------------------------------------ 1. ฟังก์ชันกลางเช็กเลข DIS (ห้ามเกิน 2 ตัว/เทิร์น)
  function checkAndMarkDisLimit(card) {
    if (!card || !card.dis) return true;
    const isHero = String(card.category || "").toLowerCase() === "hero";
    if (!isHero) return true;

    state._disEffectUsed = state._disEffectUsed || {};
    const key = `${state.turn}_${card.dis}`;
    const usedUids = state._disEffectUsed[key] || [];

    if (usedUids.includes(card._uid)) return true;
    if (usedUids.length >= 2) {
      engine.showToast(`⚠️ ฮีโร่เลขดิสนี้ (${card.name}) ใช้เอฟเฟกต์ครบ 2 ใบแล้วในเทิร์นนี้`);
      return false;
    }

    usedUids.push(card._uid);
    state._disEffectUsed[key] = usedUids;
    return true;
  }

  // ------------------------------------------ 2. ดักตอนกดใช้เอฟเฟกต์มือ (onUse)
  const origManual = engine.triggerManualEffect;
  engine.triggerManualEffect = function (slotId) {
    const card = state.boardCards && state.boardCards[slotId];
    if (card && !card.faceDown && !checkAndMarkDisLimit(card)) return;
    return origManual.call(this, slotId);
  };

  // ------------------------------------------ 3. ดักตอนเอฟเฟกต์ออโต้ทำงาน (onAuto)
  const origAuto = engine.triggerAutoEffect;
  engine.triggerAutoEffect = function (slotId) {
    const card = state.boardCards && state.boardCards[slotId];
    if (card && !card.faceDown && !checkAndMarkDisLimit(card)) return;
    return origAuto.call(this, slotId);
  };

  // ------------------------------------------ 4. ดักตอนลงสนามแล้วเอฟเฟกต์ทำงานทันที (onPlay)
  const origPlay = engine.playCardToSlot;
  engine.playCardToSlot = function (card, targetSlotId, chosenSacrifices = null) {
    if (card && typeof card.onPlay === "function") {
      const origOnPlay = card.onPlay;
      card.onPlay = function (ctx) {
        if (!checkAndMarkDisLimit(ctx && ctx.card ? ctx.card : card)) return;
        return origOnPlay.call(this, ctx);
      };
      const res = origPlay.call(this, card, targetSlotId, chosenSacrifices);
      card.onPlay = origOnPlay;
      return res;
    }
    return origPlay.call(this, card, targetSlotId, chosenSacrifices);
  };
})();
// ==========================================
// [END [9] FW-DIS-LIMIT]
// ==========================================

/* --- [เริ่มส่วน: [10] FW-START-SCREEN : หน้าเข้าเกม + ตั้งรหัสห้องเอง + ด่านกดพร้อม 2 ฝั่ง] --- */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || window.FWStartScreen) return;

  const USER_KEY = "fw_user_profile_v1";
  let currentUser = loadUser();
  let currentRoom = null;
  let latestRoomSnap = null;

  function loadUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveUser(user) {
    currentUser = user;
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch (e) {}
  }

  function getActiveDeckCount() {
    if (window.FWDeckBuilder && typeof window.FWDeckBuilder.getActiveDeckId === "function") {
      const id = window.FWDeckBuilder.getActiveDeckId();
      const decks = window.FWDeckBuilder.getDecks();
      return decks && decks[id] ? decks[id].cards.length : 0;
    }
    return 0;
  }

  function getActiveDeckLabel() {
    if (window.FWDeckBuilder && typeof window.FWDeckBuilder.getActiveDeckId === "function") {
      const id = window.FWDeckBuilder.getActiveDeckId();
      const count = getActiveDeckCount();
      return id === "ace"
        ? `⚔️ เด็คอัศวินเอส (${count} ใบ)`
        : `🛡️ เด็คอัศวินอัลบา (${count} ใบ)`;
    }
    return "🛡️ เด็คอัศวินอัลบา";
  }

  function sanitizeRoomCode(raw) {
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, "")
      .slice(0, 12);
  }

  function ensureStartStyles() {
    if (document.getElementById("fw-start-screen-style")) return;
    const style = document.createElement("style");
    style.id = "fw-start-screen-style";
    style.textContent = `
      #fw-start-screen {
        position: fixed; inset: 0; z-index: 10040;
        background: radial-gradient(circle at 50% 20%, #122a4a 0%, #071120 70%, #040912 100%);
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: 16px; color: #f8fafc; overflow-y: auto;
      }
      #fw-start-screen.hidden { display: none; }
      .fw-ss-card {
        width: 100%; max-width: 380px;
        background: rgba(15, 27, 45, 0.94);
        border: 1.5px solid #38bdf8; border-radius: 16px;
        padding: 18px 16px; box-shadow: 0 18px 45px rgba(0, 0, 0, 0.8), 0 0 24px rgba(56, 189, 248, 0.25);
        display: flex; flex-direction: column; gap: 12px;
      }
      .fw-ss-top {
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
      }
      .fw-ss-pill {
        background: #0b1729; border: 1px solid #38bdf8; color: #7dd3fc;
        border-radius: 999px; padding: 5px 10px; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .fw-ss-title-wrap { text-align: center; padding: 4px 0; }
      .fw-ss-title {
        font-size: 24px; font-weight: 900; color: #38bdf8;
        text-shadow: 0 0 16px rgba(56, 189, 248, 0.65); line-height: 1.2;
      }
      .fw-ss-sub {
        font-size: 11px; letter-spacing: 2px; color: #94a3b8; margin-top: 2px; font-weight: 700;
      }
      .fw-ss-deck-badge {
        background: #112238; border: 1px solid rgba(250, 204, 21, 0.45);
        border-radius: 10px; padding: 8px 10px; text-align: center;
        font-size: 12px; font-weight: 700; color: #facc15;
      }
      .fw-ss-pvp-box {
        background: #0b1524; border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px;
      }
      .fw-ss-pvp-label { font-size: 12px; font-weight: 700; color: #7dd3fc; }
      .fw-ss-input {
        width: 100%; background: #0f1b2d; border: 1px solid #334155; border-radius: 8px;
        color: #fff; padding: 9px 10px; font-size: 14px; font-weight: 700; letter-spacing: 1px;
        text-transform: uppercase; outline: none; text-align: center;
      }
      .fw-ss-input:focus { border-color: #38bdf8; }
      .fw-ss-btn {
        width: 100%; padding: 10px 12px; border-radius: 10px; border: none;
        font-size: 13px; font-weight: 800; cursor: pointer;
      }
      .fw-ss-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      .fw-ss-btn.primary { background: linear-gradient(135deg, #00e5ff, #0284c7); color: #04101f; }
      .fw-ss-btn.create { background: linear-gradient(135deg, #f59e0b, #d97706); color: #1c0a00; }
      .fw-ss-btn.join { background: #22c55e; color: #052e16; }
      .fw-ss-btn.ready-on { background: #22c55e; color: #052e16; }
      .fw-ss-btn.ready-off { background: #334155; color: #f8fafc; border: 1px solid #94a3b8; }
      .fw-ss-btn.ghost { background: #162a45; border: 1px solid #38bdf8; color: #e0f2fe; }
      .fw-ss-row2 { display: flex; gap: 8px; }
      .fw-ss-submodal {
        position: fixed; inset: 0; z-index: 10045; background: rgba(4, 10, 20, 0.88);
        display: none; align-items: center; justify-content: center; padding: 16px;
      }
      .fw-ss-submodal.show { display: flex; }
      .fw-ss-subbox {
        width: 100%; max-width: 340px; background: #0f1b2d; border: 1.5px solid #38bdf8;
        border-radius: 12px; padding: 16px; color: #f8fafc; display: flex; flex-direction: column; gap: 10px;
      }
      .fw-ss-code-big {
        font-size: 24px; font-weight: 900; letter-spacing: 3px; text-align: center;
        color: #facc15; background: #071120; border: 1px dashed #facc15;
        border-radius: 10px; padding: 8px; word-break: break-all;
      }
      .fw-ss-player-row {
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
        padding: 8px 10px; border-radius: 8px; font-size: 12px; font-weight: 700;
        background: #0b1524; border: 1px solid #334155;
      }
      .fw-ss-player-row.ok { border-color: #22c55e; color: #bbf7d0; }
      .fw-ss-player-row.wait { border-color: #facc15; color: #fef08a; }
      .fw-ss-player-row.off { border-color: #ef4444; color: #fecaca; }
    `;
    document.head.appendChild(style);
  }

  function closeRoomModal() {
    currentRoom = null;
    latestRoomSnap = null;
    const modal = document.getElementById("fw-ss-room-modal");
    if (modal) modal.classList.remove("show");
  }

  function enterTestBoard() {
    closeRoomModal();
    const screen = document.getElementById("fw-start-screen");
    if (screen) screen.classList.add("hidden");
    engine.state.paused = false;

    if (window.FWDeckBuilder && typeof window.FWDeckBuilder.applyDeck === "function") {
      window.FWDeckBuilder.applyDeck(window.FWDeckBuilder.getActiveDeckId());
    } else {
      engine.render();
    }
  }

  function enterPvpBoard(opts = {}) {
    const roomModal = document.getElementById("fw-ss-room-modal");
    if (roomModal) roomModal.classList.remove("show");
    const screen = document.getElementById("fw-start-screen");
    if (screen) screen.classList.add("hidden");
    engine.state.paused = false;

    if (window.FWDeckBuilder && typeof window.FWDeckBuilder.applyDeck === "function") {
      window.FWDeckBuilder.applyDeck(window.FWDeckBuilder.getActiveDeckId(), opts);
    } else {
      engine.state.activeSide = opts.activeSide === "o" ? "o" : "p";
      engine.render();
    }
  }

  function syncStartScreenUI() {
    const deckBadge = document.getElementById("fw-ss-deck-badge");
    if (deckBadge) deckBadge.textContent = `เด็คที่เลือก: ${getActiveDeckLabel()}`;

    const authBtn = document.getElementById("fw-ss-btn-auth");
    if (authBtn) {
      authBtn.textContent = currentUser && currentUser.email
        ? `📧 ${currentUser.email}`
        : "📧 ผูกเมล / ล็อกอิน";
    }
  }

  function openAuthModal() {
    let modal = document.getElementById("fw-ss-auth-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fw-ss-auth-modal";
      modal.className = "fw-ss-submodal";
      modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("show"); };
      document.body.appendChild(modal);
    }

    if (currentUser && currentUser.email) {
      modal.innerHTML = `
        <div class="fw-ss-subbox">
          <div style="font-size:15px;font-weight:800;color:#7dd3fc;">📧 บัญชีที่ผูกไว้</div>
          <div style="font-size:13px;color:#e2e8f0;background:#0b1524;padding:10px;border-radius:8px;">
            อีเมล: <b>${currentUser.email}</b><br>
            <span style="font-size:11px;color:#86efac;">พร้อมใช้งาน</span>
          </div>
          <button id="fw-auth-logout" type="button" class="fw-ss-btn" style="background:#ef4444;color:#fff;">ออกจากระบบ</button>
          <button id="fw-auth-close" type="button" class="fw-ss-btn ghost">ปิด</button>
        </div>
      `;
      modal.querySelector("#fw-auth-logout").onclick = () => {
        saveUser(null);
        if (typeof window.FWStartScreen.onLogout === "function") window.FWStartScreen.onLogout();
        syncStartScreenUI();
        modal.classList.remove("show");
        engine.showToast("ออกจากระบบแล้ว");
      };
      modal.querySelector("#fw-auth-close").onclick = () => modal.classList.remove("show");
    } else {
      modal.innerHTML = `
        <div class="fw-ss-subbox">
          <div style="font-size:15px;font-weight:800;color:#7dd3fc;">📧 ผูกอีเมล / เซฟเด็ค</div>
          <input id="fw-auth-email" class="fw-ss-input" type="email" placeholder="กรอกอีเมลของคุณ" style="text-transform:none;letter-spacing:0;text-align:left;">
          <input id="fw-auth-pass" class="fw-ss-input" type="password" placeholder="รหัสผ่าน (6 ตัวขึ้นไป)" style="text-transform:none;letter-spacing:0;text-align:left;">
          <button id="fw-auth-submit" type="button" class="fw-ss-btn primary">ยืนยันผูกเมล / เข้าสู่ระบบ</button>
          <button id="fw-auth-close" type="button" class="fw-ss-btn ghost">ยกเลิก</button>
        </div>
      `;
      modal.querySelector("#fw-auth-close").onclick = () => modal.classList.remove("show");
      modal.querySelector("#fw-auth-submit").onclick = async () => {
        const email = (modal.querySelector("#fw-auth-email").value || "").trim();
        const pass = (modal.querySelector("#fw-auth-pass").value || "").trim();
        if (!email || !email.includes("@")) {
          engine.showToast("⚠️ กรุณากรอกอีเมลให้ถูกต้อง");
          return;
        }
        if (pass.length < 6) {
          engine.showToast("⚠️ รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
          return;
        }
        if (typeof window.FWStartScreen.onLogin === "function") {
          const ok = await window.FWStartScreen.onLogin(email, pass);
          if (!ok) return;
        }
        saveUser({ email });
        syncStartScreenUI();
        modal.classList.remove("show");
        engine.showToast(`✅ ผูกอีเมล ${email} แล้ว`);
      };
    }

    modal.classList.add("show");
  }

  function renderRoomWaitModal() {
    const modal = document.getElementById("fw-ss-room-modal");
    if (!modal || !currentRoom) return;

    const code = currentRoom.code;
    const myRole = currentRoom.role;
    const room = latestRoomSnap || {};
    const host = room.host || null;
    const guest = room.guest || null;

    const hostOnline = Boolean(host && host.online === true);
    const guestOnline = Boolean(guest && guest.online === true);
    const hostReady = Boolean(hostOnline && host.ready === true);
    const guestReady = Boolean(guestOnline && guest.ready === true);

    const bothOnline = hostOnline && guestOnline;
    const bothReady = bothOnline && hostReady && guestReady;
    const myReady = myRole === "host" ? hostReady : guestReady;

    const hostCls = !hostOnline ? "off" : hostReady ? "ok" : "wait";
    const guestCls = !guest ? "wait" : !guestOnline ? "off" : guestReady ? "ok" : "wait";

    const hostTxt = !hostOnline
      ? "หลุดการเชื่อมต่อ"
      : hostReady
      ? "✅ พร้อมแล้ว"
      : "⏳ ยังไม่กดพร้อม";

    const guestTxt = !guest
      ? "รอเพื่อนกรอกรหัสเข้าห้อง..."
      : !guestOnline
      ? "หลุดการเชื่อมต่อ"
      : guestReady
      ? "✅ พร้อมแล้ว"
      : "⏳ ยังไม่กดพร้อม";

    const hintTxt = bothReady
      ? "✅ พร้อมครบทั้ง 2 ฝั่งแล้ว! กำลังเข้าสนาม..."
      : bothOnline
      ? "ต้องกด \"พร้อม\" ให้ครบทั้ง 2 ฝั่งถึงจะเข้าสนามได้"
      : "รอให้ครบ 2 ฝั่งก่อน (ยังกดพร้อมหรือเข้าสนามไม่ได้)";

    const readyBtnText = !bothOnline
      ? "⏳ รอผู้เล่นอีกฝั่ง..."
      : myReady
      ? "✅ พร้อมแล้ว (แตะเพื่อยกเลิก)"
      : "✋ กดพร้อมเล่น";

    modal.innerHTML = `
      <div class="fw-ss-subbox">
        <div style="font-size:15px;font-weight:800;color:#7dd3fc;text-align:center;">
          ${myRole === "host" ? "🏠 ห้อง PvP (คุณเป็นเจ้าของห้อง)" : "🚪 ห้อง PvP (คุณเป็นผู้เข้าร่วม)"}
        </div>
        <div class="fw-ss-code-big">${code}</div>
        <div class="fw-ss-player-row ${hostCls}">
          <span>Host ${myRole === "host" ? "(คุณ)" : "(เพื่อน)"}</span>
          <span>${hostTxt}</span>
        </div>
        <div class="fw-ss-player-row ${guestCls}">
          <span>Guest ${myRole === "guest" ? "(คุณ)" : "(เพื่อน)"}</span>
          <span>${guestTxt}</span>
        </div>
        <div style="font-size:12px;color:#cbd5e1;text-align:center;line-height:1.4;">${hintTxt}</div>
        <button id="fw-room-ready" type="button" class="fw-ss-btn ${myReady ? "ready-off" : "ready-on"}" ${!bothOnline || bothReady ? "disabled" : ""}>${readyBtnText}</button>
        <button id="fw-room-copy" type="button" class="fw-ss-btn ghost">📋 คัดลอกรหัสห้อง</button>
        <button id="fw-room-cancel" type="button" class="fw-ss-btn" style="background:#7f1d1d;color:#fecaca;">ปิดห้อง / ยกเลิก</button>
      </div>
    `;

    const readyBtn = modal.querySelector("#fw-room-ready");
    if (readyBtn) {
      readyBtn.onclick = async () => {
        if (!bothOnline || !currentRoom) return;
        const nextReady = !myReady;
        readyBtn.disabled = true;
        if (typeof window.FWStartScreen.onToggleReady === "function") {
          await window.FWStartScreen.onToggleReady(currentRoom.code, currentRoom.role, nextReady);
        }
      };
    }

    modal.querySelector("#fw-room-copy").onclick = () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code);
        }
      } catch (e) {}
      engine.showToast(`📋 คัดลอกรหัสห้อง ${code} แล้ว`);
    };

    modal.querySelector("#fw-room-cancel").onclick = async () => {
      const closing = currentRoom;
      closeRoomModal();
      if (closing && typeof window.FWStartScreen.onCancelRoom === "function") {
        await window.FWStartScreen.onCancelRoom(closing.code, closing.role);
      }
    };
  }

  function openRoomWaitModal(code, role) {
    currentRoom = { code, role };
    let modal = document.getElementById("fw-ss-room-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fw-ss-room-modal";
      modal.className = "fw-ss-submodal";
      document.body.appendChild(modal);
    }
    renderRoomWaitModal();
    modal.classList.add("show");
  }

  function updateRoomState(roomSnap) {
    latestRoomSnap = roomSnap || null;
    const modal = document.getElementById("fw-ss-room-modal");
    if (modal && modal.classList.contains("show") && currentRoom) {
      renderRoomWaitModal();
    }
  }

  function buildStartScreen() {
    ensureStartStyles();
    if (document.getElementById("fw-start-screen")) return;

    const screen = document.createElement("div");
    screen.id = "fw-start-screen";
    screen.innerHTML = `
      <div class="fw-ss-card">
        <div class="fw-ss-top">
          <button id="fw-ss-btn-auth" type="button" class="fw-ss-pill">📧 ผูกเมล / ล็อกอิน</button>
          <button id="fw-ss-btn-rules" type="button" class="fw-ss-pill">📖 กติกา</button>
        </div>

        <div class="fw-ss-title-wrap">
          <div class="fw-ss-title">ไฟวอลการ์ดแบทเทิล</div>
          <div class="fw-ss-sub">FIREWALL CARD BATTLE</div>
        </div>

        <div id="fw-ss-deck-badge" class="fw-ss-deck-badge"></div>

        <div class="fw-ss-pvp-box">
          <div class="fw-ss-pvp-label">⚔️ ดวลออนไลน์ (ตั้งรหัสห้องเอง · ต้องกดพร้อมทั้ง 2 ฝั่ง)</div>
          <input id="fw-ss-room-input" class="fw-ss-input" type="text" maxlength="12" placeholder="ตั้ง/กรอกรหัสห้อง (4–12 ตัว)">
          <div class="fw-ss-row2">
            <button id="fw-ss-create-room" type="button" class="fw-ss-btn create">🏠 สร้างห้อง</button>
            <button id="fw-ss-join-room" type="button" class="fw-ss-btn join">เข้าห้อง</button>
          </div>
        </div>

        <div class="fw-ss-row2">
          <button id="fw-ss-deck" type="button" class="fw-ss-btn ghost">🃏 จัดเด็ค</button>
          <button id="fw-ss-play" type="button" class="fw-ss-btn primary">▶️ เข้าสนาม (เทสต์)</button>
        </div>
      </div>
    `;
    document.body.appendChild(screen);

    const roomInput = screen.querySelector("#fw-ss-room-input");
    roomInput.addEventListener("input", () => {
      const clean = sanitizeRoomCode(roomInput.value);
      if (roomInput.value !== clean) roomInput.value = clean;
    });

    screen.querySelector("#fw-ss-btn-auth").onclick = openAuthModal;
    screen.querySelector("#fw-ss-btn-rules").onclick = () => {
      if (window.FWRulesGuide) window.FWRulesGuide.open();
    };
    screen.querySelector("#fw-ss-deck").onclick = () => {
      if (window.FWDeckBuilder) {
        window.FWDeckBuilder.open();
        const closeBtn = document.getElementById("fw-db-close");
        const applyBtn = document.getElementById("fw-db-apply");
        if (closeBtn) closeBtn.addEventListener("click", syncStartScreenUI, { once: true });
        if (applyBtn) applyBtn.addEventListener("click", syncStartScreenUI, { once: true });
      }
    };
    screen.querySelector("#fw-ss-play").onclick = enterTestBoard;

    screen.querySelector("#fw-ss-create-room").onclick = async () => {
      const code = sanitizeRoomCode(roomInput.value);
      roomInput.value = code;
      if (code.length < 4) {
        engine.showToast("⚠️ กรุณาตั้งรหัสห้องเองอย่างน้อย 4 ตัว (A-Z / 0-9)");
        roomInput.focus();
        return;
      }
      if (typeof window.FWStartScreen.onCreateRoom === "function") {
        const ok = await window.FWStartScreen.onCreateRoom(code);
        if (ok === false) return;
      }
      openRoomWaitModal(code, "host");
    };

    screen.querySelector("#fw-ss-join-room").onclick = async () => {
      const code = sanitizeRoomCode(roomInput.value);
      roomInput.value = code;
      if (code.length < 4) {
        engine.showToast("⚠️ กรุณากรอกรหัสห้องให้ครบอย่างน้อย 4 ตัว");
        roomInput.focus();
        return;
      }
      if (typeof window.FWStartScreen.onJoinRoom === "function") {
        const ok = await window.FWStartScreen.onJoinRoom(code);
        if (ok === false) return;
      }
      openRoomWaitModal(code, "guest");
    };

    syncStartScreenUI();
  }

  function openStartScreen() {
    buildStartScreen();
    engine.state.paused = true;
    syncStartScreenUI();
    const screen = document.getElementById("fw-start-screen");
    if (screen) screen.classList.remove("hidden");
  }

  function attachHomeButton() {
    if (document.getElementById("fw-btn-home")) return;
    const tools = document.getElementById("fw-top-tools");
    const btn = document.createElement("button");
    btn.id = "fw-btn-home";
    btn.type = "button";
    btn.className = "fw-tool-pill";
    btn.textContent = "🏠 หน้าหลัก";
    btn.onclick = openStartScreen;
    if (tools) tools.prepend(btn);
  }

  window.FWStartScreen = {
    open: openStartScreen,
    close: enterTestBoard,
    enterBoard: enterTestBoard,
    enterPvpBoard,
    updateRoomState,
    closeRoomModal,
    getUser: () => currentUser,
    getRoom: () => currentRoom,
    getActiveDeckCount,
    syncUI: syncStartScreenUI,
    onLogin: null,
    onLogout: null,
    onCreateRoom: null,
    onJoinRoom: null,
    onToggleReady: null,
    onCancelRoom: null
  };

  setTimeout(() => {
    attachHomeButton();
    openStartScreen();
  }, 200);
})();
/* --- [จบส่วน: [10] FW-START-SCREEN] --- */

/* --- [เริ่มส่วน: [11] FW-I18N-EXT : แปลภาษา TH/EN ครบทุกหน้า (หน้าเข้าเกม / จัดเด็ค / จบเกม / เทิร์นศัตรู)] --- */
(function () {
  "use strict";

  if (window.FWI18nExt) return;

  function isEn() {
    const chatBtn = document.getElementById("fw-btn-chat");
    return Boolean(chatBtn && /chat/i.test(chatBtn.textContent || ""));
  }

  function setText(id, th, en) {
    const el = document.getElementById(id);
    if (!el) return;
    const target = isEn() ? en : th;
    if (el.textContent !== target) el.textContent = target;
  }

  function syncAllExtraTranslations() {
    const en = isEn();

    // 1) ปุ่มบนแถบเครื่องมือด้านบน
    setText("fw-ss-create-room", "🏠 สร้างห้อง", "🏠 Create Room");
    setText("fw-btn-deck", "🃏 จัดเด็ค", "🃏 Deck");

    // 2) ปุ่มเทิร์นศัตรู ([3.11])
    const endBtn = document.getElementById("btnEndTurn");
    if (endBtn && window.FWEngine && window.FWEngine.state.activeSide !== "p") {
      const lbl = en ? "Enemy Turn..." : "เทิร์นศัตรู...";
      if (endBtn.textContent !== lbl) endBtn.textContent = lbl;
    }

    // 3) หน้าเข้าเกม ([10])
    const ss = document.getElementById("fw-start-screen");
    if (ss) {
      const authBtn = ss.querySelector("#fw-ss-btn-auth");
      if (authBtn && !authBtn.textContent.includes("@")) {
        const lbl = en ? "📧 Email / Login" : "📧 ผูกเมล / ล็อกอิน";
        if (authBtn.textContent !== lbl) authBtn.textContent = lbl;
      }
      setText("fw-ss-btn-rules", "📖 กติกา", "📖 Rules");
      setText("fw-ss-create-room", "🏠 สร้างห้องรับเพื่อน", "🏠 Create Room");
      setText("fw-ss-join-room", "เข้าห้อง", "Join");
      setText("fw-ss-deck", "🃏 จัดเด็ค", "🃏 Deck Builder");
      setText("fw-ss-play", "▶️ เข้าสนาม (เทสต์)", "▶️ Enter Board (Test)");

      const pvpLbl = ss.querySelector(".fw-ss-pvp-label");
      if (pvpLbl) {
        const t = en ? "⚔️ Online PvP (Create / Join Room)" : "⚔️ ดวลออนไลน์ (สร้างห้อง / ใส่เลขห้อง)";
        if (pvpLbl.textContent !== t) pvpLbl.textContent = t;
      }

      const roomIn = ss.querySelector("#fw-ss-room-input");
      if (roomIn) {
        const ph = en ? "Room Code (4–12 chars)" : "ตั้ง/กรอกรหัสห้อง (4–12 ตัว)";
        if (roomIn.placeholder !== ph) roomIn.placeholder = ph;
      }

      const deckBadge = ss.querySelector("#fw-ss-deck-badge");
      if (deckBadge) {
        let txt = deckBadge.textContent || "";
        if (en) {
          txt = txt
            .replace("เด็คที่เลือก:", "Active Deck:")
            .replace("เด็คอัศวินอัลบา", "Alba Knight Deck")
            .replace("เด็คอัศวินเอส", "Ace Knight Deck")
            .replace("ใบ)", "cards)");
        } else {
          txt = txt
            .replace("Active Deck:", "เด็คที่เลือก:")
            .replace("Alba Knight Deck", "เด็คอัศวินอัลบา")
            .replace("Ace Knight Deck", "เด็คอัศวินเอส")
            .replace("cards)", "ใบ)");
        }
        if (deckBadge.textContent !== txt) deckBadge.textContent = txt;
      }

      // เพิ่มปุ่มสลับภาษาบนหน้าเข้าเกม
      const topRow = ss.querySelector(".fw-ss-top");
      if (topRow && !document.getElementById("fw-ss-btn-lang")) {
        const langBtn = document.createElement("button");
        langBtn.id = "fw-ss-btn-lang";
        langBtn.type = "button";
        langBtn.className = "fw-ss-pill";
        langBtn.textContent = "🌐 TH/EN";
        langBtn.onclick = () => {
          const mainLangBtn = document.getElementById("fw-btn-lang");
          if (mainLangBtn) mainLangBtn.click();
          setTimeout(syncAllExtraTranslations, 30);
        };
        topRow.appendChild(langBtn);
      }
    }

    // 4) หน้าจัดเด็ค ([8])
    const dbModal = document.getElementById("fw-deck-modal");
    if (dbModal) {
      const headSpan = dbModal.querySelector(".fw-db-head > span");
      if (headSpan) {
        const t = en ? "🃏 Deck Builder (Alba / Ace)" : "🃏 จัดเด็ค (อัศวินอัลบา / เอส)";
        if (headSpan.textContent !== t) headSpan.textContent = t;
      }

      dbModal.querySelectorAll(".fw-db-tab").forEach((tab) => {
        let t = tab.textContent || "";
        t = en
          ? t.replace("อัศวินอัลบา", "Alba").replace("อัศวินเอส", "Ace")
          : t.replace("Alba", "อัศวินอัลบา").replace("Ace", "อัศวินเอส");
        if (tab.textContent !== t) tab.textContent = t;
      });

      const fltMap = {
        all: en ? "All" : "ทั้งหมด",
        hero: en ? "Hero" : "ฮีโร่",
        support: en ? "Support" : "ซัพพอร์ต",
        field: en ? "Field" : "สนาม"
      };
      dbModal.querySelectorAll(".fw-db-flt").forEach((f) => {
        const k = f.getAttribute("data-flt");
        if (fltMap[k] && f.textContent !== fltMap[k]) f.textContent = fltMap[k];
      });

      setText("fw-db-reset", "รีเซ็ต", "Reset");
      setText("fw-db-clear", "ล้าง", "Clear");
      setText("fw-db-apply", "ใช้เด็คนี้เล่นเลย", "Use This Deck");

      // แปลชื่อการ์ดในหน้าจัดเด็ค
      if (window.FWCardDB && window.FWCardDB.DEFS) {
        const defs = Object.values(window.FWCardDB.DEFS);
        dbModal.querySelectorAll(".fw-db-name").forEach((el) => {
          const orig = el.getAttribute("title") || "";
          const found = defs.find((d) => d && (d.name === orig || d.id === orig));
          if (!found) return;
          const nextName = en && found.nameEn ? found.nameEn : found.name;
          if (el.textContent !== nextName) el.textContent = nextName;
        });
      }
    }

    // 5) หน้าต่างจบเกม ([3.10])
    const go = document.getElementById("fwGameOverOverlay");
    if (go) {
      const btn = go.querySelector("#fwBtnPlayAgain");
      if (btn) {
        const t = en ? "Play Again" : "เล่นใหม่";
        if (btn.textContent !== t) btn.textContent = t;
      }
    }
  }

  let rafId = null;
  function scheduleSync() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      syncAllExtraTranslations();
    });
  }

  new MutationObserver(scheduleSync).observe(document.body, {
    childList: true,
    subtree: true
  });

  document.addEventListener("click", (e) => {
    if (e.target && (e.target.id === "fw-btn-lang" || e.target.id === "fw-ss-btn-lang")) {
      setTimeout(syncAllExtraTranslations, 40);
    }
  });

  window.FWI18nExt = { sync: syncAllExtraTranslations };
  setTimeout(syncAllExtraTranslations, 250);
})();
/* --- [จบส่วน: [11] FW-I18N-EXT] --- */

/* --- [เริ่มส่วน: [12] FW-TOOLS-COLLAPSE : ปุ่มพับ/กางแถบเมนูด้านบนชิดขอบขวา (ไม่บัง LP ศัตรู)] --- */
(function () {
  "use strict";

  if (window.FWToolsCollapse) return;

  function ensureCollapseStyles() {
    if (document.getElementById("fw-tools-collapse-style")) return;
    const style = document.createElement("style");
    style.id = "fw-tools-collapse-style";
    style.textContent = `
      #fw-top-tools.fw-tools-drawer {
        top: 6px !important;
        right: 4px !important;
        max-width: calc(100vw - 8px);
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        gap: 5px !important;
        padding: 4px 6px;
        border-radius: 12px;
        background: rgba(7, 17, 32, 0.94);
        border: 1px solid rgba(56, 189, 248, 0.45);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.75);
        transition: all 0.2s ease;
      }
      #fw-top-tools.fw-tools-drawer.fw-tools-collapsed {
        right: 0 !important;
        padding: 0 !important;
        background: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }
      #fw-top-tools.fw-tools-collapsed .fw-tool-pill:not(#fw-btn-tools-toggle) {
        display: none !important;
      }
      #fw-btn-tools-toggle {
        background: rgba(15, 23, 42, 0.95) !important;
        color: #38bdf8 !important;
        border: 1px solid #38bdf8 !important;
        padding: 4px 8px !important;
        font-size: 12px !important;
        font-weight: 800 !important;
        min-width: 28px;
      }
      #fw-top-tools.fw-tools-collapsed #fw-btn-tools-toggle {
        border-radius: 999px 0 0 999px !important;
        border-right: none !important;
        padding: 5px 8px 5px 10px !important;
        box-shadow: -2px 2px 10px rgba(0, 0, 0, 0.6);
      }
    `;
    document.head.appendChild(style);
  }

  function installCollapse() {
    const tools = document.getElementById("fw-top-tools");
    if (!tools || document.getElementById("fw-btn-tools-toggle")) return;

    ensureCollapseStyles();
    tools.classList.add("fw-tools-drawer", "fw-tools-collapsed");

    const toggleBtn = document.createElement("button");
    toggleBtn.id = "fw-btn-tools-toggle";
    toggleBtn.type = "button";
    toggleBtn.className = "fw-tool-pill";
    toggleBtn.textContent = "◀";

    function setCollapsed(flag) {
      tools.classList.toggle("fw-tools-collapsed", flag);
      toggleBtn.textContent = flag ? "◀" : "▶";
    }

    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      setCollapsed(!tools.classList.contains("fw-tools-collapsed"));
    };

    tools.appendChild(toggleBtn);

    // แตะพื้นที่อื่นนอกแถบเมนูให้พับเก็บอัตโนมัติ
    document.addEventListener("click", (e) => {
      if (!tools.classList.contains("fw-tools-collapsed") && !tools.contains(e.target)) {
        setCollapsed(true);
      }
    });

    window.FWToolsCollapse = {
      open: () => setCollapsed(false),
      close: () => setCollapsed(true)
    };
  }

  setTimeout(installCollapse, 300);
})();
/* --- [จบส่วน: [12] FW-TOOLS-COLLAPSE] --- */


