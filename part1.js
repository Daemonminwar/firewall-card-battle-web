/* [1] FW-RULES-GUIDE */
(function () {
  "use strict";
  
  const RULE_SECTIONS = {
    th: [
      {
        title: "1. กติกาพื้นฐาน",
        items: [
          "<b>เลือด (LP) และโล่:</b> เริ่มต้นฝั่งละ 30,000 LP ใครหมดก่อนแพ้ มีโล่ป้องกันได้สูงสุด 5 อัน (ถ้าได้เพิ่มจะเก็บเป็นโล่สำรอง)",
          "<b>เวลา:</b> แข่งรวม 20 นาที มีเวลาคิดเทิร์นละ 2 นาทีครึ่ง",
          "<b>การจั่วและจบเทิร์น:</b> เด็คใส่การ์ดได้สูงสุด 70 ใบ (การ์ดหลักสูงสุด 60 ใบ + การ์ดเสริมศึก ➕ MCVSVG สูงสุด 10 ใบ) เริ่มเทิร์นเราจั่วอัตโนมัติ 5 ใบ แล้วแตะกองเด็คจั่วเพิ่มได้อีก 1 ใบ พอจบเทิร์น การ์ดบนมือที่เหลือทั้งหมดจะถูกเก็บกลับเข้าเด็คแล้วสับใหม่",
          "<b>โควตาใน 1 เทิร์น:</b> ลงฮีโร่ได้ 4 ตัว • ลงซัพพอร์ตได้ 4 ใบ • ใช้/เปิดซัพพอร์ตคอมโบได้รวม 6 ครั้ง",
          "<b>การโจมตี:</b> ตีได้เฉพาะฮีโร่ที่หงายหน้าอยู่ใน <b>ช่องโจมตี 2 ช่องหน้า</b> (ตัวละ 1 ครั้งต่อเทิร์น) ต้องตีฮีโร่ช่องโจมตีศัตรูให้หมดก่อนถึงจะตีเข้าเลือดศัตรูโดยตรงได้ (ตีข้ามไปช่องสังเวยไม่ได้)",
          "<b>กฎเทิร์นแรก:</b> เทิร์นแรกสุดห้ามโจมตี เว้นแต่จะมีการ์ดที่ความสามารถพิเศษอนุญาตให้ตีได้",
          "<b>การสลับช่อง:</b> สลับตำแหน่งฮีโร่ระหว่างช่องโจมตีกับช่องสังเวยได้ในเทิร์นเรา"
        ]
      },
      {
        title: "2. วิธีลงการ์ดและสูตรสังเวย",
        items: [
          '<b>การ์ดที่ลงฟรี:</b> กด <b>"ลงช่อง"</b> แล้วจิ้มช่องว่างบนสนามได้เลย (ถ้าลงการ์ดสนามใบใหม่ ใบเก่าจะลงสุสานอัตโนมัติ)',
          '<b>การ์ดที่ต้องสังเวย:</b> กด <b>"จิ้มสังเวย"</b> → จิ้มเลือกการ์ดบนสนามฝั่งเราให้ครบตามสูตร → กด <b>"เลือกช่องลง"</b> → จิ้มช่องที่อยากวาง (วางทับช่องที่เพิ่งสังเวยไปก็ได้ • การ์ดสนามเอามาใช้สังเวยไม่ได้)',
          "<b>ฮีโร่ระดับ N:</b> ลงฟรี",
          "<b>ฮีโร่ระดับ R:</b> สังเวยระดับ N จำนวน 2 ตัว",
          "<b>ฮีโร่ระดับ S:</b> สังเวยระดับ N จำนวน 3 ตัว <i>หรือ</i> ระดับ R จำนวน 2 ตัว",
          "<b>ฮีโร่ระดับ SR:</b> สังเวย (N 1 ตัว + R 2 ตัว) <i>หรือ</i> (R 1 ตัว + S 1 ตัว)",
          "<b>ฮีโร่ระดับ SSS:</b> สังเวย (R 1 ตัว + S 2 ตัว) <i>หรือ</i> (R 1 ตัว + S 1 ตัว + SR 1 ตัว) <i>หรือ</i> (SR 2 ตัว)",
          "<b>ซัพพอร์ต N / R / S / SR และการ์ดสนาม:</b> ลงฟรี",
          "<b>ซัพพอร์ตระดับ SSS:</b> สังเวยการ์ดระดับ SR จำนวน 1 ใบ"
        ]
      },
      {
        title: "3. สัญลักษณ์บนการ์ดและกฎซัพพอร์ต",
        items: [
          "<b>⚡ สายฟ้า & ↩️ สวนกลับ (การ์ดเคาน์เตอร์):</b> วางคว่ำบนสนามได้ และใช้เปิดเคาน์เตอร์โต้กลับกันและกันได้ทั้งคู่ — ถ้าเปิดเคาน์เตอร์ชนกัน <b>ใบที่แรงค์สูงกว่า 1 ขั้นจะชนะ</b> (ถ้าแรงค์เท่ากันหรือห่างกันเกิน 1 ขั้น ใบที่เปิดทีหลังจะชนะ)",
          "<b>∞ อินฟินิตี้:</b> วางคว่ำได้ และเมื่อเปิดใช้งานจะอยู่บนสนามได้ตลอดจนกว่าจะถูกทำลาย (ห้ามหงายการ์ดใบเดียวกันซ้ำบนสนามพร้อมกัน)",
          "<b>ซัพพอร์ตธรรมดา:</b> วางคว่ำไม่ได้ ลงปุ๊บใช้ผลปั๊บแล้วลงสุสานทันที",
          "<b>การ์ดเงื่อนไข (เช่น ชาวบ้านช่วยป้องกัน):</b> จะอยู่บนสนามจนกว่าเงื่อนไขจะทำงานครบแล้วค่อยลงสุสาน",
          "<b>จำกัดการใช้เอฟเฟกต์ซ้ำ:</b> ฮีโร่ใบเดียวกันใช้เอฟเฟกต์ได้ไม่เกิน 2 ตัวต่อเทิร์น • การ์ดอินฟินิตี้ (∞) ใบเดียวกันหงายหน้าใช้งานบนสนามได้แค่ 1 ใบเท่านั้น"
        ]
      }
    ],
    en: [
      {
        title: "1. Basic Rules",
        items: [
          "<b>LP & Shields:</b> Both players start with 30,000 LP (0 LP loses). Max 5 active Shields (extra shields are stored in reserve).",
          "<b>Timers:</b> 20-minute match timer and 2:30 per turn.",
          "<b>Draw & End Turn:</b> Max 70 cards per deck (up to 60 main cards + up to 10 MCVSVG ➕ Clash cards). At the start of your turn, auto-draw 5 cards, then tap your Deck to draw +1 more. At End Turn, all remaining cards in hand return to the deck and are shuffled.",
          "<b>Turn Quotas:</b> Play up to 4 Heroes • Play up to 4 Supports • Up to 6 Support/Combo activations per turn.",
          "<b>Attacking:</b> Only face-up Heroes in the <b>2 front Attack slots</b> can attack (once per turn each). You must clear all enemy Attack-slot Heroes before attacking LP directly (cannot attack Sacrifice slots).",
          "<b>Turn 1 Rule:</b> Attacking is forbidden on Turn 1, unless a card's special effect breaks this rule.",
          "<b>Swapping Slots:</b> You may swap your Heroes between Attack slots and Sacrifice slots during your turn."
        ]
      },
      {
        title: "2. Playing Cards & Sacrifice Recipes",
        items: [
          '<b>No Sacrifice Needed:</b> Tap <b>"Play"</b> then tap an open slot (playing a new Field card sends the old one to the Graveyard).',
          '<b>Sacrifice Required:</b> Tap <b>"Sacrifice"</b> → select required cards on your board → tap <b>"Pick Slot"</b> → tap where to summon (you can place it on a just-sacrificed slot • Field cards cannot be sacrificed).',
          "<b>Hero Rank N:</b> Free (no sacrifice)",
          "<b>Hero Rank R:</b> Sacrifice 2× Rank N",
          "<b>Hero Rank S:</b> Sacrifice 3× Rank N <i>or</i> 2× Rank R",
          "<b>Hero Rank SR:</b> Sacrifice (1× N + 2× R) <i>or</i> (1× R + 1× S)",
          "<b>Hero Rank SSS:</b> Sacrifice (1× R + 2× S) <i>or</i> (1× R + 1× S + 1× SR) <i>or</i> (2× SR)",
          "<b>Support N / R / S / SR & Field:</b> Free (no sacrifice)",
          "<b>Support Rank SSS:</b> Sacrifice 1× Rank SR"
        ]
      },
      {
        title: "3. Card Symbols & Support Rules",
        items: [
          "<b>⚡ Lightning & ↩️ Counter:</b> Can be set face-down and can counter each other. When two Counters clash, <b>the card 1 Rank higher wins</b> (if same Rank or more than 1 Rank apart, the later-activated card wins).",
          "<b>∞ Infinity:</b> Can be set face-down and stays on the board once activated until destroyed (cannot have duplicate face-up copies of the same card).",
          "<b>Normal Support:</b> Cannot be set face-down; resolves immediately and goes to the Graveyard.",
          "<b>Conditional Cards (e.g. Villager Protectors):</b> Stay on the board until their condition completes, then go to the Graveyard.",
          "<b>Duplicate Effect Limit:</b> Same Hero card can activate its effect up to 2 copies per turn • Same Infinity (∞) card is limited to 1 face-up copy on the field."
        ]
      }
    ]
  };

  let ruleLang = "th";

  function detectBoardLang() {
    const chatBtn = document.getElementById("fw-btn-chat");
    if (chatBtn && /chat/i.test(chatBtn.textContent || "")) return "en";
    return "th";
  }

  // --- 1) ฟังก์ชันเช็กกฎห้ามโจมตีเทิร์นแรก (เว้นแต่มีเอฟเฟกต์ฉีกกฎ) ---
  function isTurn1AttackBlocked(engine, slotId) {
    if (!engine || !engine.state) return false;
    const st = engine.state;
    if (st.turn !== 1 || st.activeSide !== "p") return false;
    const card = st.boardCards && st.boardCards[slotId];
    if (!card) return false;
    return !card.canAttackTurn1 && !card.bypassTurn1Attack;
  }

  function showTurn1BlockedToast(engine) {
    const isEn = detectBoardLang() === "en";
    engine.showToast(
      isEn
        ? "⛔ Cannot attack on Turn 1 (unless an effect breaks this rule)"
        : "⛔ เทิร์นแรกโจมตีไม่ได้ (เว้นแต่มีเอฟเฟกต์ฉีกกฎ)"
    );
  }

  function installTurn1AttackLock(engine) {
    if (!engine || engine._turn1LockInstalled) return;
    engine._turn1LockInstalled = true;

    const origCanAttack = engine.canCardAttack;
    if (typeof origCanAttack === "function") {
      engine.canCardAttack = function (slotId) {
        if (isTurn1AttackBlocked(engine, slotId)) return false;
        return origCanAttack.call(this, slotId);
      };
    }

    const origStartAttack = engine.startAttackSelection;
    if (typeof origStartAttack === "function") {
      engine.startAttackSelection = function (attackerSlotId) {
        if (isTurn1AttackBlocked(engine, attackerSlotId)) {
          showTurn1BlockedToast(engine);
          return false;
        }
        return origStartAttack.call(this, attackerSlotId);
      };
    }

    const origDirectLp = engine.executeAttackToLp;
    if (typeof origDirectLp === "function") {
      engine.executeAttackToLp = function (attackerSlotId) {
        if (isTurn1AttackBlocked(engine, attackerSlotId)) {
          showTurn1BlockedToast(engine);
          return false;
        }
        return origDirectLp.call(this, attackerSlotId);
      };
    }
  }

  // --- 2) หน้าต่างคู่มือกฎกติกา (TH/EN) ---
  function ensureRuleStyles() {
    if (document.getElementById("fw-rulebook-style")) return;
    const style = document.createElement("style");
    style.id = "fw-rulebook-style";
    style.textContent = `
      #fw-rulebook-modal {
        position: fixed; inset: 0; z-index: 10050;
        background: rgba(4, 10, 20, 0.88);
        display: none; align-items: center; justify-content: center; padding: 14px;
      }
      #fw-rulebook-modal.show { display: flex; }
      .fw-rulebook-box {
        width: 100%; max-width: 380px; max-height: 82vh;
        display: flex; flex-direction: column;
        background: #0f1b2d; border: 1.5px solid #38bdf8;
        border-radius: 12px; overflow: hidden; color: #f8fafc;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.75);
      }
      .fw-rulebook-head {
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
        padding: 10px 14px; background: #13253e;
        font-size: 14px; font-weight: 700; color: #7dd3fc;
        border-bottom: 1px solid rgba(56, 189, 248, 0.3);
      }
      .fw-rulebook-head-actions {
        display: flex; align-items: center; gap: 8px;
      }
      .fw-rulebook-lang-btn {
        background: rgba(15, 23, 42, 0.9); color: #7dd3fc;
        border: 1px solid #38bdf8; border-radius: 999px;
        padding: 3px 8px; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .fw-rulebook-body {
        padding: 12px 14px; overflow-y: auto;
        display: flex; flex-direction: column; gap: 12px;
        font-size: 12px; line-height: 1.5;
      }
      .fw-rule-sec-title {
        font-size: 13px; font-weight: 700; color: #facc15;
        margin-bottom: 5px; padding-bottom: 3px;
        border-bottom: 1px solid rgba(250, 204, 21, 0.3);
      }
      .fw-rule-list {
        margin: 0; padding-left: 16px;
        display: flex; flex-direction: column; gap: 5px;
        color: #e2e8f0;
      }
    `;
    document.head.appendChild(style);
  }

  function renderRulebookContent(modal) {
    const isEn = ruleLang === "en";
    const sections = RULE_SECTIONS[ruleLang] || RULE_SECTIONS.th;
    const titleEl = modal.querySelector("#fw-rulebook-title");
    const bodyEl = modal.querySelector("#fw-rulebook-body");
    const langBtn = modal.querySelector("#fw-rulebook-lang");

    if (titleEl)
      titleEl.textContent = isEn
        ? "📖 Rules & Sacrifice Guide"
        : "📖 กฎกติกา & สูตรสังเวย";
    if (langBtn) langBtn.textContent = isEn ? "🌐 ไทย" : "🌐 EN";
    if (bodyEl) {
      bodyEl.innerHTML = sections
        .map(
          (sec) => `
          <div>
            <div class="fw-rule-sec-title">${sec.title}</div>
            <ul class="fw-rule-list">
              ${sec.items.map((txt) => `<li>${txt}</li>`).join("")}
            </ul>
          </div>
        `
        )
        .join("");
    }
  }

  function openRulebook() {
    ensureRuleStyles();
    ruleLang = detectBoardLang();

    let modal = document.getElementById("fw-rulebook-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fw-rulebook-modal";
      modal.innerHTML = `
        <div class="fw-rulebook-box" onclick="event.stopPropagation()">
          <div class="fw-rulebook-head">
            <span id="fw-rulebook-title"></span>
            <div class="fw-rulebook-head-actions">
              <button id="fw-rulebook-lang" type="button" class="fw-rulebook-lang-btn"></button>
              <button id="fw-rulebook-close" type="button" style="background:none;border:none;color:#fca5a5;font-size:16px;font-weight:700;cursor:pointer;">✕</button>
            </div>
          </div>
          <div id="fw-rulebook-body" class="fw-rulebook-body"></div>
        </div>
      `;
      modal.onclick = () => modal.classList.remove("show");
      document.body.appendChild(modal);

      modal.querySelector("#fw-rulebook-close").onclick = () =>
        modal.classList.remove("show");
      modal.querySelector("#fw-rulebook-lang").onclick = () => {
        ruleLang = ruleLang === "th" ? "en" : "th";
        renderRulebookContent(modal);
      };
    }

    renderRulebookContent(modal);
    modal.classList.add("show");
  }

  function syncRuleButtonLabel() {
    const btn = document.getElementById("fw-btn-rules");
    if (!btn) return;
    btn.textContent = detectBoardLang() === "en" ? "📖 Rules" : "📖 กติกา";
  }

  function attachRuleButton() {
    if (document.getElementById("fw-btn-rules")) return;
    const tools = document.getElementById("fw-top-tools");
    const btn = document.createElement("button");
    btn.id = "fw-btn-rules";
    btn.type = "button";
    btn.className = "fw-tool-pill";
    btn.onclick = openRulebook;

    if (tools) {
      tools.prepend(btn);
      const langToggle = document.getElementById("fw-btn-lang");
      if (langToggle) {
        langToggle.addEventListener("click", () =>
          setTimeout(syncRuleButtonLabel, 0)
        );
      }
    } else {
      btn.style.cssText =
        "position:fixed;top:8px;left:8px;z-index:9996;background:rgba(15,23,42,0.92);color:#7dd3fc;border:1px solid #38bdf8;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;";
      document.body.appendChild(btn);
    }
    syncRuleButtonLabel();
  }

  // --- 3) รอให้ [3] และ [7] โหลดเสร็จแล้วติดตั้งกฎ + ปุ่มกติกา ---
  setTimeout(function () {
    if (window.FWEngine) {
      installTurn1AttackLock(window.FWEngine);
    }
    attachRuleButton();
  }, 0);

  window.FWRulesGuide = {
    open: openRulebook,
    isTurn1AttackBlocked,
    installTurn1AttackLock,
    SECTIONS: RULE_SECTIONS
  };
})();
// --- จบส่วน: [1] FW-RULES-GUIDE ---

/* [2] FW-RULES-GUIDE */
(function () {
  "use strict";

  const HERO_SACRIFICE_RECIPES = Object.freeze({
    N: [[]],
    R: [[{ rank: "N", count: 2 }]],
    S: [[{ rank: "N", count: 3 }], [{ rank: "R", count: 2 }]],
    SR: [
      [
        { rank: "N", count: 1 },
        { rank: "R", count: 2 }
      ],
      [
        { rank: "R", count: 1 },
        { rank: "S", count: 1 }
      ]
    ],
    SSS: [
      [
        { rank: "R", count: 1 },
        { rank: "S", count: 2 }
      ],
      [
        { rank: "R", count: 1 },
        { rank: "S", count: 1 },
        { rank: "SR", count: 1 }
      ],
      [{ rank: "SR", count: 2 }]
    ]
  });

  const SUPPORT_SACRIFICE_RECIPES = Object.freeze({
    SSS: [[{ rank: "SR", count: 1 }]]
  });

  function getCardCategory(card) {
    if (!card) return "unknown";
    if (card.category) return String(card.category).toLowerCase();
    if (window.FWDisMeta)
      return window.FWDisMeta.resolveCardMeta(card).category || "unknown";
    return "unknown";
  }

  function getCardRank(card) {
    if (!card || getCardCategory(card) === "field") return "";
    return String(card.rank || card.rarity || card.tier || "")
      .toUpperCase()
      .trim();
  }

  function canCardBeSacrificed(card, sourceZone = "board") {
    if (!card) return false;
    if (getCardCategory(card) === "field") return false;
    if (card.cannotSacrifice || card.unsacrificable) return false;
    if (sourceZone === "hand" && !card.allowSacrificeFromHand) return false;
    return true;
  }

  function getRecipesForCard(card) {
    if (!card) return [[]];
    if (
      Array.isArray(card.sacrificeRecipes) &&
      card.sacrificeRecipes.length > 0
    ) {
      return card.sacrificeRecipes;
    }
    const category = getCardCategory(card);
    const rank = getCardRank(card);
    if (category === "hero") return HERO_SACRIFICE_RECIPES[rank] || [[]];
    if (category === "support") return SUPPORT_SACRIFICE_RECIPES[rank] || [[]];
    return [[]];
  }

  function collectSacrificePool(state, card) {
    const category = getCardCategory(card);
    const allowedCategories =
      Array.isArray(card && card.allowSacrificeCategories) &&
      card.allowSacrificeCategories.length > 0
        ? card.allowSacrificeCategories.filter((c) => c !== "field")
        : category === "hero"
        ? ["hero"]
        : null;

    const allowHand = Boolean(card && card.allowSacrificeFromHand);
    const pool = [];
    const boardCards = (state && state.boardCards) || {};

    Object.keys(boardCards).forEach((slotId) => {
      if (!slotId.startsWith("p-")) return;
      const targetCard = boardCards[slotId];
      if (!targetCard || !canCardBeSacrificed(targetCard, "board")) return;

      const targetCat = getCardCategory(targetCard);
      if (targetCat === "field") return;
      if (allowedCategories && !allowedCategories.includes(targetCat)) return;

      pool.push({
        key: `board:${slotId}`,
        zone: "board",
        slotId,
        card: targetCard,
        category: targetCat,
        rank: getCardRank(targetCard)
      });
    });

    if (allowHand && state && Array.isArray(state.hand)) {
      state.hand.forEach((handCard, handIndex) => {
        if (!handCard || handCard === card) return;
        if (!canCardBeSacrificed(handCard, "hand")) return;

        const targetCat = getCardCategory(handCard);
        if (targetCat === "field") return;
        if (allowedCategories && !allowedCategories.includes(targetCat)) return;

        pool.push({
          key: `hand:${handIndex}`,
          zone: "hand",
          handIndex,
          slotId: null,
          card: handCard,
          category: targetCat,
          rank: getCardRank(handCard)
        });
      });
    }

    return pool;
  }

  function getEligibleRanks(recipes) {
    const set = new Set();
    recipes
      .filter((r) => Array.isArray(r) && r.length > 0)
      .forEach((r) =>
        r.forEach(
          (part) =>
            part && part.rank && set.add(String(part.rank).toUpperCase())
        )
      );
    return Array.from(set);
  }

  /* --- [เริ่มฟังก์ชัน: matchSelectedAgainstRecipes] --- */
  function matchSelectedAgainstRecipes(activeRecipes, selectedItems = []) {
    if (!Array.isArray(selectedItems) || selectedItems.length === 0) {
      return { matched: false, matchedItems: [], matchedRecipeIndex: -1 };
    }

    for (let idx = 0; idx < activeRecipes.length; idx += 1) {
      const recipe = activeRecipes[idx];
      const totalNeeded = recipe.reduce(
        (sum, req) => sum + (Number(req.count) || 0),
        0
      );
      if (selectedItems.length !== totalNeeded) continue;

      const usedIdx = new Set();
      const matchedItems = [];
      let ok = true;

      for (let i = 0; i < recipe.length; i += 1) {
        const req = recipe[i];
        const needed = Number(req.count) || 0;
        const reqRank = req.rank ? String(req.rank).toUpperCase() : "";
        let found = 0;

        for (let s = 0; s < selectedItems.length; s += 1) {
          if (usedIdx.has(s)) continue;
          const sel = selectedItems[s];
          const selCard = sel.card || sel;
          if (reqRank && getCardRank(selCard) !== reqRank) continue;
          if (req.category && getCardCategory(selCard) !== req.category)
            continue;

          usedIdx.add(s);
          matchedItems.push(sel);
          found += 1;
          if (found === needed) break;
        }

        if (found < needed) {
          ok = false;
          break;
        }
      }

      if (ok) return { matched: true, matchedItems, matchedRecipeIndex: idx };
    }

    return { matched: false, matchedItems: [], matchedRecipeIndex: -1 };
  }
  /* --- [จบฟังก์ชัน: matchSelectedAgainstRecipes] --- */

  function hasAnyPossibleBundle(activeRecipes, pool) {
    for (let idx = 0; idx < activeRecipes.length; idx += 1) {
      const recipe = activeRecipes[idx];
      const pickedKeys = new Set();
      const chosen = [];
      let ok = true;

      for (let i = 0; i < recipe.length; i += 1) {
        const req = recipe[i];
        const needed = Number(req.count) || 0;
        const reqRank = req.rank ? String(req.rank).toUpperCase() : "";
        let found = 0;

        for (let j = 0; j < pool.length; j += 1) {
          const item = pool[j];
          if (pickedKeys.has(item.key)) continue;
          if (reqRank && item.rank !== reqRank) continue;
          if (req.category && item.category !== req.category) continue;

          pickedKeys.add(item.key);
          chosen.push(item);
          found += 1;
          if (found === needed) break;
        }

        if (found < needed) {
          ok = false;
          break;
        }
      }

      if (ok)
        return { ok: true, matchedRecipeIndex: idx, matchedItems: chosen };
    }

    return { ok: false, matchedRecipeIndex: -1, matchedItems: [] };
  }

  function evaluateSacrifice(state, card, selectedItems = null) {
    const recipes = getRecipesForCard(card);
    const pool = collectSacrificePool(state, card);
    const noSacNeeded = recipes.some((r) => Array.isArray(r) && r.length === 0);

    if (noSacNeeded && (!selectedItems || selectedItems.length === 0)) {
      return {
        ok: true,
        noSacrificeRequired: true,
        matchedRecipeIndex: 0,
        matchedItems: [],
        eligiblePool: pool.map((p) => ({ ...p, isEligibleTarget: false })),
        eligibleRanks: []
      };
    }

    const activeRecipes = recipes.filter(
      (r) => Array.isArray(r) && r.length > 0
    );
    const eligibleRanks = getEligibleRanks(activeRecipes);
    const annotatedPool = pool.map((entry) => ({
      ...entry,
      isEligibleTarget: eligibleRanks.includes(entry.rank)
    }));

    if (Array.isArray(selectedItems) && selectedItems.length > 0) {
      const selCheck = matchSelectedAgainstRecipes(
        activeRecipes,
        selectedItems
      );
      return {
        ok: selCheck.matched,
        noSacrificeRequired: false,
        reason: selCheck.matched ? null : "SELECTED_NOT_ENOUGH",
        matchedRecipeIndex: selCheck.matchedRecipeIndex,
        matchedItems: selCheck.matchedItems,
        eligiblePool: annotatedPool,
        eligibleRanks
      };
    }

    const autoCheck = hasAnyPossibleBundle(activeRecipes, annotatedPool);
    return {
      ok: autoCheck.ok,
      noSacrificeRequired: false,
      reason: autoCheck.ok ? null : "NO_VALID_SACRIFICE_BUNDLE",
      matchedRecipeIndex: autoCheck.matchedRecipeIndex,
      matchedItems: autoCheck.matchedItems,
      eligiblePool: annotatedPool,
      eligibleRanks
    };
  }

  window.FWSacrificeMatcher = {
    HERO_SACRIFICE_RECIPES,
    SUPPORT_SACRIFICE_RECIPES,
    getCardCategory,
    getCardRank,
    canCardBeSacrificed,
    getRecipesForCard,
    collectSacrificePool,
    evaluateSacrifice
  };
})();

/* [3] FW-ENGINE : เอนจินหลัก + ชุดคำสั่งกลางสำหรับเอฟเฟกต์เกมการ์ดสากล */
(function () {
  "use strict";

  if (window.FWEngine && window.FWEngine._timerId) {
    clearInterval(window.FWEngine._timerId);
  }

  const matcher = window.FWSacrificeMatcher;
  const TURN_SEC_DEFAULT = 150;
  const QUOTA_LIMIT = Object.freeze({ hero: 4, sup: 4, combo: 6 });

  const ATTACK_SLOTS = ["p-r1-s0", "p-r1-s1"];
  const ENEMY_ATTACK_SLOTS = ["o-r1-s0", "o-r1-s1"];
  const SACRIFICE_SLOTS = ["p-r2-s1", "p-r2-s2", "p-r2-s3"];
  const ENEMY_SACRIFICE_SLOTS = ["o-r2-s1", "o-r2-s2", "o-r2-s3"];
  const HERO_5_SLOTS = [...ATTACK_SLOTS, ...SACRIFICE_SLOTS];
  const ENEMY_HERO_5_SLOTS = [...ENEMY_ATTACK_SLOTS, ...ENEMY_SACRIFICE_SLOTS];
  const SUPPORT_SLOTS = ["p-r3-s0", "p-r3-s1", "p-r3-s2", "p-r3-s3"];
  const ENEMY_SUPPORT_SLOTS = ["o-r3-s1", "o-r3-s2", "o-r3-s3", "o-r3-s4"];
  const FIELD_SLOTS = ["p-r2-s4", "o-r2-s0"];
  const GRAVE_SLOTS = ["p-r2-s0", "o-r2-s4"];

  const ALL_BOARD_SLOTS = [
    ...ATTACK_SLOTS,
    ...ENEMY_ATTACK_SLOTS,
    ...SACRIFICE_SLOTS,
    ...ENEMY_SACRIFICE_SLOTS,
    ...SUPPORT_SLOTS,
    ...ENEMY_SUPPORT_SLOTS,
    ...FIELD_SLOTS,
    ...GRAVE_SLOTS
  ];

  const state = {
    lp: { o: 30000, p: 30000 },
    shield: {
      o: { val: 0, max: 5, reserve: 0 },
      p: { val: 0, max: 5, reserve: 0 }
    },
    turn: 1,
    activeSide: "p",
    matchSec: 1200,
    turnSec: TURN_SEC_DEFAULT,
    paused: false,
    manualDrawLeft: 0,
    isDrawingAnim: false,
    quotaLimit: { ...QUOTA_LIMIT },
    quotaUsed: { hero: 0, sup: 0, combo: 0 },
    quota: { hero: "0/4", sup: "0/4", combo: "0/6" },
    attackQuota: { "p-r1-s0": 1, "p-r1-s1": 1 },
    swapFrom: null,
    selectionMode: null,
    slots: {
      "o-r3": [
        { label: "เด็ค", sub: "0" },
        { label: "ซัพพอร์ต" },
        { label: "ซัพพอร์ต" },
        { label: "ซัพพอร์ต" },
        { label: "ซัพพอร์ต" }
      ],
      "o-r2": [
        { label: "สนาม" },
        { label: "สังเวย" },
        { label: "สังเวย" },
        { label: "สังเวย" },
        { label: "สุสาน", sub: "0" }
      ],
      "o-r1": [{ label: "โจมตี 1" }, { label: "โจมตี 2" }],
      "p-r1": [{ label: "โจมตี 1" }, { label: "โจมตี 2" }],
      "p-r2": [
        { label: "สุสาน", sub: "0" },
        { label: "สังเวย 1" },
        { label: "สังเวย 2" },
        { label: "สังเวย 3" },
        { label: "สนาม" }
      ],
      "p-r3": [
        { label: "ซัพ 1" },
        { label: "ซัพ 2" },
        { label: "ซัพ 3" },
        { label: "ซัพ 4" },
        { label: "เด็ค", sub: "0" }
      ]
    },
    boardCards: {},
    graveyard: { p: [], o: [] },
    deck: { p: [], o: [] },
    hand: []
  };

  ALL_BOARD_SLOTS.forEach((slotId) => {
    state.boardCards[slotId] = null;
  });

  const zones = {
    getHeroCards(side = "p") {
      const ids = side === "o" ? ENEMY_HERO_5_SLOTS : HERO_5_SLOTS;
      return ids
        .map((id) => ({ slotId: id, card: state.boardCards[id] }))
        .filter((x) => x.card);
    },
    getSupportCards(side = "p") {
      const ids = side === "o" ? ENEMY_SUPPORT_SLOTS : SUPPORT_SLOTS;
      return ids
        .map((id) => ({ slotId: id, card: state.boardCards[id] }))
        .filter((x) => x.card);
    },
    getFieldCard(side = "p") {
      const slotId = side === "o" ? "o-r2-s0" : "p-r2-s4";
      return { slotId, card: state.boardCards[slotId] || null };
    }
  };

  /* --- [เริ่มฟังก์ชัน: getZoneTypeBySlot] --- */
  function getZoneTypeBySlot(slotId) {
    if (HERO_5_SLOTS.includes(slotId) || ENEMY_HERO_5_SLOTS.includes(slotId))
      return "hero";
    if (SUPPORT_SLOTS.includes(slotId) || ENEMY_SUPPORT_SLOTS.includes(slotId))
      return "support";
    if (FIELD_SLOTS.includes(slotId)) return "field";
    return "other";
  }
  /* --- [จบฟังก์ชัน: getZoneTypeBySlot] --- */

  const playFlow = {
    step: "idle",
    card: null,
    selectedMap: new Map()
  };

  const isPlayerTurn = () => state.activeSide === "p";
  const isAttackSlot = (id) => ATTACK_SLOTS.includes(id);
  const isSacrificeSlot = (id) => SACRIFICE_SLOTS.includes(id);
  const isAnySacrificeSlot = (id) =>
    SACRIFICE_SLOTS.includes(id) || ENEMY_SACRIFICE_SLOTS.includes(id);
  const isHero5Slot = (id) => HERO_5_SLOTS.includes(id);
  const isSupportSlot = (id) => SUPPORT_SLOTS.includes(id);
  const isFieldSlot = (id) => FIELD_SLOTS.includes(id);
  const isGraveSlot = (id) => GRAVE_SLOTS.includes(id);

  /* --- [เริ่มฟังก์ชัน: fmtTime] --- */
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }
  /* --- [จบฟังก์ชัน: fmtTime] --- */

  let toastTimer = null;
  /* --- [เริ่มฟังก์ชัน: showToast] --- */
  function showToast(msg) {
    let el = document.getElementById("fw-effect-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "fw-effect-toast";
      el.style.cssText = [
        "position:fixed",
        "top:14px",
        "left:50%",
        "transform:translateX(-50%)",
        "z-index:10000",
        "background:rgba(15,23,42,0.95)",
        "color:#38bdf8",
        "border:1px solid #38bdf8",
        "border-radius:8px",
        "padding:8px 14px",
        "font-size:13px",
        "font-weight:700",
        "box-shadow:0 6px 20px rgba(0,0,0,0.5)",
        "pointer-events:none",
        "white-space:nowrap"
      ].join(";");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.style.display = "none";
    }, 2400);
  }
  /* --- [จบฟังก์ชัน: showToast] --- */

  /* --- [เริ่มฟังก์ชัน: ensureLocks] --- */
  function ensureLocks(card) {
    if (!card) return {};
    if (!card._locks || typeof card._locks !== "object") card._locks = {};
    return card._locks;
  }
  /* --- [จบฟังก์ชัน: ensureLocks] --- */

  /* --- [เริ่มฟังก์ชัน: hasLock] --- */
  function hasLock(card, key) {
    return Boolean(card && card._locks && card._locks[key]);
  }
  /* --- [จบฟังก์ชัน: hasLock] --- */

  /* --- [เริ่มฟังก์ชัน: setCardLock] --- */
  function setCardLock(slotId, lockKey, flag = true) {
    const card = state.boardCards[slotId];
    if (!card || !lockKey) return false;
    const locks = ensureLocks(card);
    if (flag) locks[lockKey] = true;
    else delete locks[lockKey];
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: setCardLock] --- */

  /* --- [เริ่มฟังก์ชัน: setCardFaceDown] --- */
  function setCardFaceDown(slotId, isDown = true, opts = {}) {
    if (!ALL_BOARD_SLOTS.includes(slotId) || isGraveSlot(slotId)) return false;
    const card = state.boardCards[slotId];
    if (!card) return false;
    if (hasLock(card, "noFlip") && !opts.force) return false;

    card.faceDown = Boolean(isDown);
    if (card.faceDown) card.isSetFaceDown = true;
    else delete card.isSetFaceDown;

    if (opts.lock) setCardLock(slotId, "noFlip", true);
    else if (opts.unlock) setCardLock(slotId, "noFlip", false);

    if (typeof window.onFirewallCardFlipped === "function") {
      window.onFirewallCardFlipped({ slotId, card, faceDown: card.faceDown });
    }
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: setCardFaceDown] --- */

  /* --- [เริ่มฟังก์ชัน: flipCardAtSlot] --- */
  function flipCardAtSlot(slotId, opts = {}) {
    const card = state.boardCards[slotId];
    if (!card) return false;
    if (isSupportSlot(slotId)) return toggleSupportFlip(slotId);
    return setCardFaceDown(slotId, !card.faceDown, opts);
  }
  /* --- [จบฟังก์ชัน: flipCardAtSlot] --- */

  /* --- [เริ่มฟังก์ชัน: modifyAtk] --- */
  function modifyAtk(slotId, delta, tag = "") {
    const card = state.boardCards[slotId];
    if (!card || card.atk === undefined) return false;
    const diff = Number(delta) || 0;
    const before = Number(card.atk) || 0;
    const next = Math.max(0, before + diff);
    card.atk = next;
    if (tag) {
      card._atkMods = card._atkMods || {};
      card._atkMods[tag] = (card._atkMods[tag] || 0) + (next - before);
    }
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: modifyAtk] --- */

  /* --- [เริ่มฟังก์ชัน: resetAtkTag] --- */
  function resetAtkTag(slotId, tag) {
    const card = state.boardCards[slotId];
    if (!card || !card._atkMods || !card._atkMods[tag]) return false;
    const applied = Number(card._atkMods[tag]) || 0;
    card.atk = Math.max(0, (Number(card.atk) || 0) - applied);
    delete card._atkMods[tag];
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: resetAtkTag] --- */

  /* --- [เริ่มฟังก์ชัน: modifyLp] --- */
  function modifyLp(side = "p", delta = 0, reason = "") {
    const key = side === "o" ? "o" : "p";
    const diff = Number(delta) || 0;
    state.lp[key] = Math.max(0, (Number(state.lp[key]) || 0) + diff);
    if (typeof window.onFirewallLpChanged === "function") {
      window.onFirewallLpChanged({
        side: key,
        delta: diff,
        lp: state.lp[key],
        reason
      });
    }
    renderAll();
    return state.lp[key];
  }
  /* --- [จบฟังก์ชัน: modifyLp] --- */
  
/* --- [เริ่มฟังก์ชัน: checkGameOver] --- */
function checkGameOver(trigger = "LP") {
  if (state.gameOver) return;
  const pLp = Number(state.lp.p) || 0;
  const oLp = Number(state.lp.o) || 0;

  let result = null;
  if (trigger === "TIMEOUT") {
    if (pLp > oLp) result = "WIN";
    else if (oLp > pLp) result = "LOSE";
    else result = "DRAW";
  } else {
    if (pLp <= 0 && oLp <= 0) result = "DRAW";
    else if (oLp <= 0) result = "WIN";
    else if (pLp <= 0) result = "LOSE";
  }
  if (!result) return;

  state.gameOver = true;
  state.paused = true;

  const title = result === "WIN" ? "ชนะ!" : result === "LOSE" ? "แพ้!" : "เสมอ!";
  const color = result === "WIN" ? "#00e5ff" : result === "LOSE" ? "#ff4d6d" : "#ffd166";
  const sub = trigger === "TIMEOUT" ? "หมดเวลาการแข่งขัน" : "LP เหลือ 0";

  let overlay = document.getElementById("fwGameOverOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "fwGameOverOverlay";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.82);" +
      "display:flex;align-items:center;justify-content:center;padding:20px;";
    document.body.appendChild(overlay);
  }
  overlay.innerHTML = `
    <div style="background:#111827;border:2px solid ${color};border-radius:16px;
      padding:24px 28px;text-align:center;max-width:320px;width:100%;color:#fff;
      box-shadow:0 0 24px ${color}55;">
      <div style="font-size:32px;font-weight:800;color:${color};margin-bottom:6px;">${title}</div>
      <div style="font-size:14px;color:#cbd5e1;margin-bottom:14px;">${sub}</div>
      <div style="font-size:15px;margin-bottom:20px;">
        ฝั่งเรา: <b>${pLp.toLocaleString()} LP</b><br>
        ศัตรู: <b>${oLp.toLocaleString()} LP</b>
      </div>
      <button onclick="location.reload()" style="background:${color};color:#000;
        border:none;border-radius:10px;padding:10px 24px;font-size:16px;
        font-weight:700;cursor:pointer;width:100%;">เล่นใหม่</button>
    </div>
  `;
}
/* --- [จบฟังก์ชัน: checkGameOver] --- */
  
  /* --- [เริ่มฟังก์ชัน: modifyShield] --- */
  function modifyShield(side = "p", delta = 0) {
    const diff = Number(delta) || 0;
    if (diff > 0) addShield(side, diff);
    else if (diff < 0) useShield(side, Math.abs(diff));
    return state.shield[side === "o" ? "o" : "p"];
  }
  /* --- [จบฟังก์ชัน: modifyShield] --- */

  /* --- [เริ่มฟังก์ชัน: moveCardToSlot] --- */
  function moveCardToSlot(fromSlotId, toSlotId) {
    if (
      !ALL_BOARD_SLOTS.includes(fromSlotId) ||
      !ALL_BOARD_SLOTS.includes(toSlotId)
    )
      return false;
    if (isGraveSlot(fromSlotId) || isGraveSlot(toSlotId)) return false;
    const card = state.boardCards[fromSlotId];
    if (!card || state.boardCards[toSlotId]) return false;
    state.boardCards[toSlotId] = card;
    state.boardCards[fromSlotId] = null;
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: moveCardToSlot] --- */

  /* --- [เริ่มฟังก์ชัน: startTargetSelection] --- */
  function startTargetSelection(spec, onPick) {
    const validSlots = filterTargetSlots(spec);
    if (!validSlots.length) return false;
    state.swapFrom = null;
    resetPlayFlow();
    state.selectionMode = {
      mode: "custom",
      spec,
      validSlots,
      onPick
    };
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: startTargetSelection] --- */

  /* --- [เริ่มฟังก์ชัน: filterTargetSlots] --- */
  function filterTargetSlots(spec) {
    if (!spec || !spec.scope) return [];
    const sideFilter = spec.side || "any";
    return ALL_BOARD_SLOTS.filter((slotId) => {
      if (isGraveSlot(slotId)) return false;
      if (sideFilter === "p" && !slotId.startsWith("p-")) return false;
      if (sideFilter === "o" && !slotId.startsWith("o-")) return false;
      const card = state.boardCards[slotId];
      if (!card) return false;
      if (spec.faceUpOnly && card.faceDown) return false;
      if (spec.faceDownOnly && !card.faceDown) return false;
      if (spec.tag && card.tag !== spec.tag) return false;
      if (typeof spec.filter === "function" && !spec.filter(card, slotId))
        return false;

      if (spec.scope === "any") return true;
      if (spec.scope === "field") return isFieldSlot(slotId);
      if (spec.scope === "support") {
        if (
          !SUPPORT_SLOTS.includes(slotId) &&
          !ENEMY_SUPPORT_SLOTS.includes(slotId)
        )
          return false;
        return !spec.job || card.job === spec.job;
      }
      if (spec.scope === "attack")
        return (
          ATTACK_SLOTS.includes(slotId) || ENEMY_ATTACK_SLOTS.includes(slotId)
        );
      if (spec.scope === "hero5")
        return (
          HERO_5_SLOTS.includes(slotId) || ENEMY_HERO_5_SLOTS.includes(slotId)
        );
      if (spec.scope === "sacrifice")
        return (
          SACRIFICE_SLOTS.includes(slotId) ||
          ENEMY_SACRIFICE_SLOTS.includes(slotId)
        );
      return false;
    });
  }
  /* --- [จบฟังก์ชัน: filterTargetSlots] --- */

  /* --- [เริ่มฟังก์ชัน: ensureUIStyles] --- */
  function ensureUIStyles() {
    if (document.getElementById("fw-engine-ui-style")) return;
    const style = document.createElement("style");
    style.id = "fw-engine-ui-style";
    style.textContent = `
      .slot { position: relative; overflow: hidden; }
      .fw-slot-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 0;
        pointer-events: none;
      }
      .fw-slot-fg {
        position: relative;
        z-index: 1;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .fw-slot-label {
        background: rgba(8, 16, 28, 0.78);
        color: #e6f3fb;
        padding: 1px 3px;
        border-radius: 3px;
        font-size: 9px;
        line-height: 1.15;
        text-align: center;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hand-list-wrap {
        display: flex !important;
        gap: 8px !important;
        overflow-x: auto !important;
        padding: 6px 4px !important;
        align-items: stretch !important;
      }
      .hand-card-box {
        position: relative !important;
        width: 82px !important;
        min-width: 82px !important;
        height: 118px !important;
        padding: 4px !important;
        border-radius: 7px !important;
        overflow: hidden !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: flex-end !important;
        background: #0d1b2e !important;
        border: 1px solid rgba(94, 224, 255, 0.45);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45);
        flex-shrink: 0 !important;
      }
      .fw-hand-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 0;
        pointer-events: none;
      }
      .fw-hand-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(6, 12, 22, 0.94) 28%, rgba(6, 12, 22, 0.15) 75%, rgba(6, 12, 22, 0.45) 100%);
        z-index: 1;
        pointer-events: none;
      }
      .fw-hand-badge {
        position: absolute;
        top: 3px;
        left: 3px;
        z-index: 2;
        font-size: 9px;
        font-weight: 700;
        padding: 1px 4px;
        border-radius: 3px;
        background: rgba(15, 23, 42, 0.85);
        color: #38bdf8;
        border: 1px solid rgba(56, 189, 248, 0.4);
      }
      .fw-hand-content {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .hand-card-name {
        font-size: 10px !important;
        font-weight: 700 !important;
        color: #f8fafc !important;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.15;
      }
      .hand-card-meta {
        font-size: 9px !important;
        color: #93c5fd !important;
        line-height: 1.1;
      }
      .fw-hand-actions {
        display: flex;
        margin-top: 3px;
      }
      .fw-mini-btn {
        width: 100%;
        font-size: 10px;
        font-weight: 700;
        padding: 3px 4px;
        border-radius: 4px;
        border: 1px solid #38bdf8;
        background: rgba(15, 35, 58, 0.92);
        color: #e0f2fe;
        cursor: pointer;
      }
      .fw-mini-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      @keyframes fwDrawFlyIn {
        0% {
          opacity: 0;
          transform: translate(48px, -22px) scale(0.72) rotate(9deg);
        }
        70% {
          opacity: 1;
          transform: translate(-3px, 2px) scale(1.03) rotate(-1deg);
        }
        100% {
          opacity: 1;
          transform: translate(0, 0) scale(1) rotate(0deg);
        }
      }
      .fw-card-draw-anim {
        animation: fwDrawFlyIn 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes fwDeckPulse {
        0%, 100% { box-shadow: 0 0 8px rgba(56, 189, 248, 0.55); }
        50% { box-shadow: 0 0 18px rgba(56, 189, 248, 1); }
      }
      .fw-deck-ready {
        outline: 2px solid #38bdf8 !important;
        cursor: pointer !important;
        animation: fwDeckPulse 1.2s infinite;
      }
      .fw-sac-eligible {
        outline: 2px solid #f59e0b !important;
        box-shadow: 0 0 12px rgba(245, 158, 11, 0.75) !important;
        cursor: pointer !important;
      }
      .fw-sac-picked {
        outline: 3px solid #22c55e !important;
        box-shadow: 0 0 14px rgba(34, 197, 94, 0.9) !important;
        transform: translateY(-2px);
      }
      .fw-slot-target {
        outline: 3px solid #38bdf8 !important;
        box-shadow: 0 0 16px rgba(56, 189, 248, 0.95) !important;
        cursor: pointer !important;
        z-index: 6 !important;
      }
      #fw-sac-bar {
        position: fixed;
        left: 50%;
        bottom: 14px;
        transform: translateX(-50%);
        z-index: 9999;
        background: rgba(15, 23, 42, 0.96);
        color: #f8fafc;
        border: 1px solid #475569;
        border-radius: 10px;
        padding: 10px 14px;
        display: none;
        gap: 8px;
        align-items: center;
        font-size: 13px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
      }
      #fw-sac-bar.show { display: flex; }
      #fw-sac-bar button {
        padding: 6px 12px;
        border-radius: 6px;
        border: none;
        cursor: pointer;
        font-weight: 600;
      }
      #fw-sac-confirm { background: #22c55e; color: #052e16; }
      #fw-sac-confirm:disabled { background: #334155; color: #94a3b8; cursor: not-allowed; }
      #fw-sac-cancel { background: #ef4444; color: #fff; }
    `;
    document.head.appendChild(style);
  }
  /* --- [จบฟังก์ชัน: ensureUIStyles] --- */

  /* --- [เริ่มฟังก์ชัน: getActionBar] --- */
  function getActionBar() {
    let bar = document.getElementById("fw-sac-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "fw-sac-bar";
      bar.innerHTML = `
        <span id="fw-sac-info"></span>
        <button id="fw-sac-confirm" type="button" disabled>เลือกช่องลง →</button>
        <button id="fw-sac-cancel" type="button">ยกเลิก</button>
      `;
      document.body.appendChild(bar);
    }
    return bar;
  }
  /* --- [จบฟังก์ชัน: getActionBar] --- */

  /* --- [เริ่มฟังก์ชัน: openGraveViewer] --- */
  function openGraveViewer(side = "p") {
    const key = side === "o" ? "o" : "p";
    const list = state.graveyard[key] || [];
    let modal = document.getElementById("fw-grave-viewer");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fw-grave-viewer";
      modal.style.cssText =
        "position:fixed;inset:0;z-index:10025;background:rgba(4,10,20,0.88);display:flex;align-items:center;justify-content:center;padding:14px;";
      document.body.appendChild(modal);
    }
    modal.innerHTML = "";

    const box = document.createElement("div");
    box.style.cssText =
      "width:100%;max-width:340px;max-height:76vh;display:flex;flex-direction:column;background:#0f1b2d;border:1.5px solid #38bdf8;border-radius:12px;overflow:hidden;color:#f8fafc;";
    box.onclick = (e) => e.stopPropagation();

    const head = document.createElement("div");
    head.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:#13253e;font-size:13px;font-weight:700;color:#7dd3fc;";
    head.innerHTML = `<span>⚰️ สุสาน${key === "p" ? "ฝั่งเรา" : "ศัตรู"} (${
      list.length
    } ใบ)</span>`;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    closeBtn.style.cssText =
      "background:none;border:none;color:#fca5a5;font-size:15px;cursor:pointer;font-weight:700;";
    closeBtn.onclick = () => modal.remove();
    head.appendChild(closeBtn);

    const body = document.createElement("div");
    body.style.cssText =
      "padding:10px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;font-size:12px;";

    if (!list.length) {
      body.textContent = "ไม่มีการ์ดในสุสาน";
    } else {
      list.forEach((card, i) => {
        const row = document.createElement("div");
        row.style.cssText =
          "display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:7px;background:#162a45;border:1px solid rgba(56,189,248,0.3);";
        const info = document.createElement("div");
        info.style.cssText = "flex:1;min-width:0;";
        info.innerHTML = `
          <div style="font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${
            i + 1
          }. ${card.name || "การ์ด"}</div>
          <div style="font-size:10px;color:#93c5fd;">${
            card.rank ? `ระดับ ${card.rank}` : card.category || ""
          }${card.atk !== undefined ? ` • ATK ${card.atk}` : ""}</div>
        `;
        row.appendChild(info);
        body.appendChild(row);
      });
    }

    box.append(head, body);
    modal.appendChild(box);
    modal.onclick = () => modal.remove();
  }
  /* --- [จบฟังก์ชัน: openGraveViewer] --- */

  /* --- [เริ่มฟังก์ชัน: addShield] --- */
  function addShield(side = "p", amount = 1) {
    const s = state.shield[side === "o" ? "o" : "p"];
    const add = Math.max(0, Math.floor(Number(amount) || 0));
    if (!s || add <= 0) return;
    const space = Math.max(0, s.max - s.val);
    const toMain = Math.min(space, add);
    s.val += toMain;
    s.reserve += add - toMain;
    renderAll();
  }
  /* --- [จบฟังก์ชัน: addShield] --- */

  /* --- [เริ่มฟังก์ชัน: useShield] --- */
  function useShield(side = "p", amount = 1) {
    const s = state.shield[side === "o" ? "o" : "p"];
    let need = Math.max(0, Math.floor(Number(amount) || 0));
    if (!s || need <= 0) return 0;
    let blocked = 0;
    while (need > 0 && (s.val > 0 || s.reserve > 0)) {
      if (s.val > 0) {
        s.val -= 1;
        blocked += 1;
        need -= 1;
        if (s.val < s.max && s.reserve > 0) {
          s.val += 1;
          s.reserve -= 1;
        }
      } else {
        s.reserve -= 1;
        blocked += 1;
        need -= 1;
      }
    }
    renderAll();
    return blocked;
  }
  /* --- [จบฟังก์ชัน: useShield] --- */

  /* --- [เริ่มฟังก์ชัน: fmtShield] --- */
  function fmtShield(s) {
    return s.reserve > 0
      ? `${s.val}/${s.max}+${s.reserve}`
      : `${s.val}/${s.max}`;
  }
  /* --- [จบฟังก์ชัน: fmtShield] --- */

  /* --- [เริ่มฟังก์ชัน: syncQuotaText] --- */
  function syncQuotaText() {
    state.quota.hero = `${state.quotaUsed.hero}/${state.quotaLimit.hero}`;
    state.quota.sup = `${state.quotaUsed.sup}/${state.quotaLimit.sup}`;
    state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;
  }
  /* --- [จบฟังก์ชัน: syncQuotaText] --- */

  /* --- [เริ่มฟังก์ชัน: canPlayByQuota] --- */
  function canPlayByQuota(card) {
    if (!card) return false;
    const cat = matcher.getCardCategory(card);
    if (cat === "hero" && state.quotaUsed.hero >= state.quotaLimit.hero)
      return false;
    if (cat === "support") {
      if (state.quotaUsed.sup >= state.quotaLimit.sup) return false;
      if (state.quotaUsed.combo >= state.quotaLimit.combo) return false;
    }
    return true;
  }
  /* --- [จบฟังก์ชัน: canPlayByQuota] --- */

  /* --- [เริ่มฟังก์ชัน: syncCounters] --- */
  function syncCounters() {
    if (state.slots["p-r2"] && state.slots["p-r2"][0]) {
      state.slots["p-r2"][0].sub = String(state.graveyard.p.length);
    }
    if (state.slots["o-r2"] && state.slots["o-r2"][4]) {
      state.slots["o-r2"][4].sub = String(state.graveyard.o.length);
    }
    if (state.slots["p-r3"] && state.slots["p-r3"][4]) {
      state.slots["p-r3"][4].sub = String(state.deck.p.length);
    }
    if (state.slots["o-r3"] && state.slots["o-r3"][0]) {
      state.slots["o-r3"][0].sub = String(state.deck.o.length);
    }
  }
  /* --- [จบฟังก์ชัน: syncCounters] --- */

  /* --- [เริ่มฟังก์ชัน: sendToGraveyard] --- */
  function sendToGraveyard(card, side = "p") {
    if (!card) return;

    // 1. คืนค่า ATK เดิมจากคลังการ์ด FWCardDB (ถ้ามีการ์ดใบนั้นอยู่จริง)
    const db = window.FWCardDB && window.FWCardDB.DEFS;
    if (db && card.id && db[card.id] && db[card.id].atk !== undefined) {
      card.atk = Number(db[card.id].atk) || 0;
    } else if (card._origAtk !== undefined) {
      card.atk = Number(card._origAtk) || 0;
    }

    // 2. ล้างป้ายบัฟและสถานะตกค้างทั้งหมด
    delete card._origAtk;
    delete card._sd1Buffed;
    delete card._sd6ActiveBonus;
    delete card._mc1TempBonus;
    delete card._mc2TempBonus;
    delete card._locks;
    delete card._atkMods;
    delete card.faceDown;
    delete card.isSetFaceDown;

    state.graveyard[side === "o" ? "o" : "p"].push(card);
    syncCounters();
  }
  /* --- [จบฟังก์ชัน: sendToGraveyard] --- */

  /* --- [เริ่มฟังก์ชัน: shuffle] --- */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }
  /* --- [จบฟังก์ชัน: shuffle] --- */

  /* --- [เริ่มฟังก์ชัน: setDeck] --- */
  function setDeck(cards, side = "p", shouldShuffle = true) {
    const list = Array.isArray(cards) ? cards.slice() : [];
    const maxCap =
      window.FWDisMeta && window.FWDisMeta.DECK_QUOTA_RULES
        ? window.FWDisMeta.DECK_QUOTA_RULES.maxTotal
        : 70;
    const capped = list.slice(0, maxCap);
    state.deck[side === "o" ? "o" : "p"] = shouldShuffle
      ? shuffle(capped)
      : capped;
    syncCounters();
    renderAll();
  }
  /* --- [จบฟังก์ชัน: setDeck] --- */

  /* --- [เริ่มฟังก์ชัน: drawCards] --- */
  function drawCards(count = 1, side = "p") {
    const key = side === "o" ? "o" : "p";
    const deck = state.deck[key];
    let drawn = 0;
    for (let i = 0; i < count; i += 1) {
      if (!deck.length) break;
      const card = deck.pop();
      if (key === "p") {
        card._justDrawn = true;
        state.hand.push(card);
        setTimeout(() => {
          card._justDrawn = false;
        }, 420);
      }
      drawn += 1;
    }
    syncCounters();
    renderAll();
    return drawn;
  }
  /* --- [จบฟังก์ชัน: drawCards] --- */

  /* --- [เริ่มฟังก์ชัน: returnHandToDeck] --- */
  function returnHandToDeck() {
    if (!state.hand.length) return;
    while (state.hand.length > 0) {
      const c = state.hand.pop();
      delete c._justDrawn;
      if (c && c._sd1TempHand) {
        delete c._sd1TempHand;
        sendToGraveyard(c, "p");
      } else {
        state.deck.p.push(c);
      }
    }
    shuffle(state.deck.p);
    syncCounters();
  }
  /* --- [จบฟังก์ชัน: returnHandToDeck] --- */

  /* --- [เริ่มฟังก์ชัน: resetPlayFlow] --- */
  function resetPlayFlow() {
    playFlow.step = "idle";
    playFlow.card = null;
    playFlow.selectedMap.clear();
    getActionBar().classList.remove("show");
  }
  /* --- [จบฟังก์ชัน: resetPlayFlow] --- */

  /* --- [เริ่มฟังก์ชัน: startPlayerTurnDraw] --- */
  function startPlayerTurnDraw() {
    if (state.isDrawingAnim) return;
    resetPlayFlow();
    state.isDrawingAnim = true;
    state.manualDrawLeft = 0;
    renderAll();

    const targetCount = Math.min(5, state.deck.p.length);
    let drawn = 0;

    function step() {
      if (
        !isPlayerTurn() ||
        drawn >= targetCount ||
        state.deck.p.length === 0
      ) {
        state.isDrawingAnim = false;
        if (isPlayerTurn() && state.deck.p.length > 0) {
          state.manualDrawLeft = 1;
          showToast("🃏 จั่วครบ 5 ใบแล้ว — แตะที่ช่องเด็คเพื่อจั่วเพิ่ม +1 ใบ");
        }
        renderAll();
        return;
      }
      drawCards(1, "p");
      drawn += 1;
      setTimeout(step, 190);
    }

    setTimeout(step, 120);
  }
  /* --- [จบฟังก์ชัน: startPlayerTurnDraw] --- */

  /* --- [เริ่มฟังก์ชัน: manualDrawFromDeck] --- */
  function manualDrawFromDeck() {
    if (!isPlayerTurn() || state.isDrawingAnim) return;
    if (state.manualDrawLeft <= 0 || state.deck.p.length === 0) return;
    resetPlayFlow();
    state.manualDrawLeft -= 1;
    drawCards(1, "p");
    showToast("🃏 จั่วการ์ดเพิ่ม +1 ใบแล้ว!");
  }
  /* --- [จบฟังก์ชัน: manualDrawFromDeck] --- */

  /* --- [เริ่มฟังก์ชัน: resetTurnQuotas] --- */
  function resetTurnQuotas() {
    state.attackQuota["p-r1-s0"] = 1;
    state.attackQuota["p-r1-s1"] = 1;
    state.swapFrom = null;
    state.selectionMode = null;
    resetPlayFlow();
    if (isPlayerTurn()) {
      state.quotaUsed.hero = 0;
      state.quotaUsed.sup = 0;
      state.quotaUsed.combo = 0;
      syncQuotaText();
    }
  }
  /* --- [จบฟังก์ชัน: resetTurnQuotas] --- */

  /* --- [เริ่มฟังก์ชัน: runCardHook] --- */
  function runCardHook(hookName, card, slotId) {
    if (!card || typeof card[hookName] !== "function") return;
    const lpBefore = state.lp.p;
    const enemyLpBefore = state.lp.o;
    const shieldBefore = state.shield.p.val + (state.shield.p.reserve || 0);

    card[hookName](buildCardCtx(slotId, card));

    const diffP = state.lp.p - lpBefore;
    const diffO = enemyLpBefore - state.lp.o;
    const diffShield =
      state.shield.p.val + (state.shield.p.reserve || 0) - shieldBefore;
    const name = card.name || "การ์ด";

    if (diffP > 0) showToast(`✨ ${name}: ฟื้น LP +${diffP.toLocaleString()}`);
    else if (diffO > 0)
      showToast(`💥 ${name}: ดาเมจศัตรู -${diffO.toLocaleString()} LP`);
    else if (diffShield > 0) showToast(`🛡️ ${name}: เพิ่มโล่ +${diffShield}`);
  }
  /* --- [จบฟังก์ชัน: runCardHook] --- */

  /* --- [เริ่มฟังก์ชัน: endTurn] --- */
  function endTurn(reason = "MANUAL") {
    if (state.isDrawingAnim) return;

    Object.keys(state.boardCards).forEach((slotId) => {
      const card = state.boardCards[slotId];
      if (!card) return;
      if (card._locks && card._locks.turnOnly) {
        delete card._locks;
      }
      if (!card.faceDown && typeof card._remainingTurns === "number") {
        card._remainingTurns -= 1;
        if (card._remainingTurns <= 0) {
          destroyCardAtSlot(slotId, "DURATION_EXPIRED", true);
        }
      }
    });

    if (state.activeSide === "p") {
      returnHandToDeck();
      state.manualDrawLeft = 0;
    }

    state.activeSide = state.activeSide === "p" ? "o" : "p";
    if (state.activeSide === "p") {
      state.turn += 1;
    }
    state.turnSec = TURN_SEC_DEFAULT;
    resetTurnQuotas();
    renderAll();

    if (state.activeSide === "p" && state.deck.p.length > 0) {
      startPlayerTurnDraw();
    }

    if (typeof window.onFirewallTurnEnded === "function") {
      window.onFirewallTurnEnded({
        reason,
        turn: state.turn,
        activeSide: state.activeSide
      });
    }
  }
  /* --- [จบฟังก์ชัน: endTurn] --- */

  /* --- [เริ่มฟังก์ชัน: consumeSacrifices] --- */
  function consumeSacrifices(items = []) {
    const handIndices = [];
    const sendGrave = (card, side) =>
      window.FWEngine && typeof window.FWEngine.sendToGraveyard === "function"
        ? window.FWEngine.sendToGraveyard(card, side)
        : sendToGraveyard(card, side);

    items.forEach((item) => {
      if (!item) return;
      if (item.zone === "board" && item.slotId) {
        const c = state.boardCards[item.slotId];
        if (c) {
          state.boardCards[item.slotId] = null;
          sendGrave(c, item.slotId.startsWith("o-") ? "o" : "p");
        }
      } else if (item.zone === "hand" && typeof item.handIndex === "number") {
        const hc = state.hand[item.handIndex];
        if (hc) {
          handIndices.push(item.handIndex);
          sendGrave(hc, "p");
        }
      }
    });
    if (handIndices.length > 0) {
      const removeSet = new Set(handIndices);
      state.hand = state.hand.filter((_, i) => !removeSet.has(i));
    }
  }
  /* --- [จบฟังก์ชัน: consumeSacrifices] --- */

  /* --- [เริ่มฟังก์ชัน: playCardToSlot] --- */
  function playCardToSlot(card, targetSlotId, chosenSacrifices = null) {
    if (!isPlayerTurn() || !card || !targetSlotId) {
      resetPlayFlow();
      renderAll();
      return false;
    }
    if (!canPlayByQuota(card)) {
      showToast("⚠️ โควตาลงการ์ดในเทิร์นนี้เต็มแล้ว");
      resetPlayFlow();
      renderAll();
      return false;
    }

    const category = matcher.getCardCategory(card);
    if (isAttackSlot(targetSlotId) || isSacrificeSlot(targetSlotId)) {
      if (category !== "hero") {
        resetPlayFlow();
        renderAll();
        return false;
      }
    } else if (isSupportSlot(targetSlotId)) {
      if (category !== "support") {
        resetPlayFlow();
        renderAll();
        return false;
      }
    } else if (isFieldSlot(targetSlotId)) {
      if (category !== "field") {
        resetPlayFlow();
        renderAll();
        return false;
      }
    } else {
      resetPlayFlow();
      renderAll();
      return false;
    }

    const sacCheck = matcher.evaluateSacrifice(state, card, chosenSacrifices);
    if (!sacCheck.ok) {
      showToast("⚠️ ของสังเวยไม่ครบตามสูตร");
      resetPlayFlow();
      renderAll();
      return false;
    }

    const sacSlotSet = new Set(
      (sacCheck.matchedItems || [])
        .filter((it) => it && it.zone === "board" && it.slotId)
        .map((it) => it.slotId)
    );
    const existing = state.boardCards[targetSlotId];
    if (
      existing &&
      !isFieldSlot(targetSlotId) &&
      !sacSlotSet.has(targetSlotId)
    ) {
      showToast("⚠️ ช่องนี้มีการ์ดอยู่แล้ว");
      resetPlayFlow();
      renderAll();
      return false;
    }

    const sendGrave = (c, side) =>
      window.FWEngine && typeof window.FWEngine.sendToGraveyard === "function"
        ? window.FWEngine.sendToGraveyard(c, side)
        : sendToGraveyard(c, side);

    if (!sacCheck.noSacrificeRequired) {
      consumeSacrifices(sacCheck.matchedItems);
    }

    if (state.boardCards[targetSlotId] && isFieldSlot(targetSlotId)) {
      sendGrave(state.boardCards[targetSlotId], "p");
      state.boardCards[targetSlotId] = null;
    }

    const placedCard = {
      faceDown: false,
      autoEffect: Boolean(card.autoEffect),
      hasManualEffect: Boolean(card.hasManualEffect),
      ...card,
      category
    };
    delete placedCard._justDrawn;

    if (
      isFieldSlot(targetSlotId) ||
      (isSupportSlot(targetSlotId) && placedCard.isNormal)
    ) {
      placedCard.faceDown = false;
    }
    if (
      typeof placedCard.durationTurns === "number" &&
      placedCard.durationTurns > 0
    ) {
      placedCard._remainingTurns = placedCard.durationTurns;
    }

    state.boardCards[targetSlotId] = placedCard;

    let handIdx = state.hand.indexOf(card);
    if (handIdx < 0 && card._uid) {
      handIdx = state.hand.findIndex((c) => c && c._uid === card._uid);
    }
    if (handIdx >= 0) state.hand.splice(handIdx, 1);

    if (category === "hero") {
      state.quotaUsed.hero += 1;
    } else if (category === "support") {
      state.quotaUsed.sup += 1;
      state.quotaUsed.combo += 1;
    }
    syncQuotaText();
    resetPlayFlow();
    renderAll();

    try {
      if (isSupportSlot(targetSlotId) && placedCard.isNormal) {
        triggerManualEffect(targetSlotId);
        const stillThere = state.boardCards[targetSlotId];
        if (
          stillThere &&
          (!state.selectionMode || state.selectionMode.mode !== "effect")
        ) {
          sendGrave(stillThere, "p");
          state.boardCards[targetSlotId] = null;
        }
      } else if (placedCard.autoEffect) {
        triggerAutoEffect(targetSlotId);
      }

      runCardHook("onPlay", placedCard, targetSlotId);
      if (typeof window.onFirewallCardPlayed === "function") {
        window.onFirewallCardPlayed(placedCard, targetSlotId);
      }
    } catch (err) {
      console.error("[FWEngine] playCardToSlot hook error:", err);
      showToast(
        `⚠️ Error ตอนลง ${placedCard.name}: ${
          err && err.message ? err.message : err
        }`
      );
    } finally {
      resetPlayFlow();
      renderAll();
    }

    return true;
  }
  /* --- [จบฟังก์ชัน: playCardToSlot] --- */

  /* --- [เริ่มฟังก์ชัน: canCardAttack] --- */
  function canCardAttack(slotId) {
    if (!isAttackSlot(slotId)) return false;
    const card = state.boardCards[slotId];
    if (!card) return false;
    if (card.faceDown) return false;
    if (hasLock(card, "noAttack")) return false;
    return (state.attackQuota[slotId] || 0) > 0;
  }
  /* --- [จบฟังก์ชัน: canCardAttack] --- */

  /* --- [เริ่มฟังก์ชัน: getValidAttackTargets] --- */
  function getValidAttackTargets() {
    const enemyAtkCards = ENEMY_ATTACK_SLOTS.filter(
      (id) => Boolean(state.boardCards[id]) && !isAnySacrificeSlot(id)
    );
    return enemyAtkCards.length > 0
      ? {
          type: "ENEMY_ATTACK_SLOTS",
          slotIds: enemyAtkCards,
          canDirectLp: false
        }
      : { type: "DIRECT_LP", slotIds: [], canDirectLp: true };
  }
  /* --- [จบฟังก์ชัน: getValidAttackTargets] --- */

  /* --- [เริ่มฟังก์ชัน: startAttackSelection] --- */
  function startAttackSelection(attackerSlotId) {
    if (!isPlayerTurn() || !canCardAttack(attackerSlotId)) return;

    state.swapFrom = null;
    resetPlayFlow();
    const targetInfo = getValidAttackTargets();
    if (targetInfo.canDirectLp) {
      executeAttackToLp(attackerSlotId);
      return;
    }
    state.selectionMode = {
      mode: "attack",
      attackerSlotId,
      validSlots: targetInfo.slotIds
    };
    renderAll();
  }
  /* --- [จบฟังก์ชัน: startAttackSelection] --- */

  /* --- [เริ่มฟังก์ชัน: resolveAttackTargetSlot] --- */
  function resolveAttackTargetSlot(defenderSlotId) {
    const sel = state.selectionMode;
    if (!sel || sel.mode !== "attack" || isAnySacrificeSlot(defenderSlotId))
      return false;
    if (!sel.validSlots.includes(defenderSlotId)) return false;

    const atkSlotId = sel.attackerSlotId;
    const atkCard = state.boardCards[atkSlotId];
    const defCard = state.boardCards[defenderSlotId];
    if (!atkCard || !defCard) return false;

    state.attackQuota[atkSlotId] = Math.max(
      0,
      (state.attackQuota[atkSlotId] || 0) - 1
    );
    state.selectionMode = null;

    if (defCard.faceDown) {
      defCard.faceDown = false;
      delete defCard.isSetFaceDown;
    }

    const atkSlotEl = document.getElementById(atkSlotId);
    const defSlotEl = document.getElementById(defenderSlotId);

    fwPlayAttackAnim(atkSlotId, defenderSlotId, () => {
      if (typeof window.onFirewallBattleAttack === "function") {
        window.onFirewallBattleAttack({
          attackerSlotId: atkSlotId,
          attackerCard: atkCard,
          defenderSlotId,
          defenderCard: defCard
        });
      } else {
        const a = Number(atkCard.atk) || 0;
        const d = Number(defCard.atk) || 0;
        const diff = Math.abs(a - d);

        if (a > d) {
          fwPlaySfx("destroy");
          destroyCardAtSlot(defenderSlotId, "BATTLE", true);
          if (diff > 0) {
            if (useShield("o", 1) > 0) {
              fwPlaySfx("shield");
              fwSpawnDmgText(defSlotEl, `🛡️ กัน -${diff.toLocaleString()}`, "shield");
              showToast(
                `🛡️ ${atkCard.name} ชนะ! ทำลายศัตรู · โล่ศัตรูกันดาเมจ ${diff.toLocaleString()} แทน LP (-1 โล่)`
              );
            } else {
              modifyLp("o", -diff, "BATTLE_DIFF");
              fwSpawnDmgText(defSlotEl, `-${diff.toLocaleString()}`, "");
              showToast(
                `⚔️ ${atkCard.name} ชนะ! ทำลายศัตรู · ลด LP ศัตรู -${diff.toLocaleString()}`
              );
            }
          } else {
            fwSpawnDmgText(defSlotEl, "DESTROY!", "");
            showToast(`⚔️ ${atkCard.name} ชนะ! ทำลายศัตรู`);
          }
        } else if (a < d) {
          fwPlaySfx("destroy");
          destroyCardAtSlot(atkSlotId, "BATTLE", true);
          if (diff > 0) {
            if (useShield("p", 1) > 0) {
              fwPlaySfx("shield");
              fwSpawnDmgText(atkSlotEl, `🛡️ กัน -${diff.toLocaleString()}`, "shield");
              showToast(
                `🛡️ ${atkCard.name} แพ้! ถูกทำลาย · โล่เรากันดาเมจ ${diff.toLocaleString()} แทน LP (-1 โล่)`
              );
            } else {
              modifyLp("p", -diff, "BATTLE_DIFF");
              fwSpawnDmgText(atkSlotEl, `-${diff.toLocaleString()}`, "");
              showToast(
                `💔 ${atkCard.name} แพ้! ถูกทำลาย · เสีย LP -${diff.toLocaleString()}`
              );
            }
          } else {
            fwSpawnDmgText(atkSlotEl, "DESTROY!", "");
            showToast(`💔 ${atkCard.name} แพ้! ถูกทำลาย`);
          }
        } else {
          fwPlaySfx("destroy");
          destroyCardAtSlot(atkSlotId, "BATTLE", true);
          destroyCardAtSlot(defenderSlotId, "BATTLE", true);
          fwSpawnDmgText(defSlotEl, "เสมอ!", "draw");
          showToast("⚔️ เสมอกัน! ทำลายทั้งคู่ (ไม่เสีย LP)");
        }
      }
      renderAll();
    });

    return true;
  }
  /* --- [จบฟังก์ชัน: resolveAttackTargetSlot] --- */

  /* --- [เริ่มฟังก์ชัน: executeAttackToLp] --- */
  function executeAttackToLp(attackerSlotId) {
    if (!isPlayerTurn() || !canCardAttack(attackerSlotId)) return false;
    const atkCard = state.boardCards[attackerSlotId];
    if (!atkCard) return false;

    state.attackQuota[attackerSlotId] = Math.max(
      0,
      (state.attackQuota[attackerSlotId] || 0) - 1
    );
    state.selectionMode = null;

    const damage = Number(atkCard.atk) || 0;
    const targetBarId = "o-bar";

    const runImpact = () => {
      const targetEl = document.getElementById(targetBarId);
      if (damage > 0 && useShield("o", 1) > 0) {
        if (typeof fwPlaySfx === "function") fwPlaySfx("shield");
        if (typeof fwSpawnDmgText === "function") {
          fwSpawnDmgText(targetEl, `🛡️ กัน -${damage.toLocaleString()}`, "shield");
        }
        showToast(
          `🛡️ ${atkCard.name} โจมตีตรง! โล่ศัตรูกันดาเมจ ${damage.toLocaleString()} แทน LP (-1 โล่)`
        );
      } else {
        if (typeof fwPlaySfx === "function") fwPlaySfx("hit");
        modifyLp("o", -damage, "DIRECT_ATTACK");
        if (typeof fwSpawnDmgText === "function") {
          fwSpawnDmgText(targetEl, `-${damage.toLocaleString()}`, "");
        }
        showToast(`⚔️ ${atkCard.name} โจมตีตรง -${damage.toLocaleString()} LP`);
      }

      if (typeof window.onFirewallDirectLpAttack === "function") {
        window.onFirewallDirectLpAttack({
          attackerSlotId,
          attackerCard: atkCard,
          damage
        });
      }
      renderAll();
    };

    if (typeof fwPlayAttackAnim === "function") {
      fwPlayAttackAnim(attackerSlotId, targetBarId, runImpact);
    } else {
      runImpact();
    }
    return true;
  }
  /* --- [จบฟังก์ชัน: executeAttackToLp] --- */

  /* --- [เริ่มฟังก์ชัน: swapHeroSlots] --- */
  function swapHeroSlots(slotA, slotB) {
    if (!isPlayerTurn()) return false;
    const validPair =
      (isAttackSlot(slotA) && isSacrificeSlot(slotB)) ||
      (isSacrificeSlot(slotA) && isAttackSlot(slotB));
    if (!validPair) return false;

    const cardA = state.boardCards[slotA];
    const cardB = state.boardCards[slotB];
    if (hasLock(cardA, "noSwap") || hasLock(cardB, "noSwap")) {
      showToast("⚠️ การ์ดติดสถานะห้ามสลับช่อง");
      return false;
    }

    state.boardCards[slotA] = cardB;
    state.boardCards[slotB] = cardA;
    state.swapFrom = null;
    state.selectionMode = null;
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: swapHeroSlots] --- */

  /* --- [เริ่มฟังก์ชัน: toggleSupportFlip] --- */
  function toggleSupportFlip(slotId) {
    if (!isPlayerTurn() || !isSupportSlot(slotId)) return false;
    const card = state.boardCards[slotId];
    if (!card) return false;
    if (hasLock(card, "noFlip")) {
      showToast("⚠️ การ์ดนี้ถูกล็อกห้ามพลิกหน้า");
      return false;
    }

    if (card.isNormal) {
      card.faceDown = false;
      triggerManualEffect(slotId);
      const placed = state.boardCards[slotId];
      if (
        placed &&
        (!state.selectionMode || state.selectionMode.mode !== "effect")
      ) {
        sendToGraveyard(placed, "p");
        state.boardCards[slotId] = null;
      }
      renderAll();
      return true;
    }

    card.faceDown = !card.faceDown;
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: toggleSupportFlip] --- */

  /* --- [เริ่มฟังก์ชัน: triggerAutoEffect] --- */
  function triggerAutoEffect(slotId) {
    const card = state.boardCards[slotId];
    if (!card || !card.autoEffect || card.faceDown) return;
    runCardHook("onAuto", card, slotId);
    if (typeof window.onFirewallAutoEffect === "function") {
      window.onFirewallAutoEffect(card, slotId);
    }
  }
  /* --- [จบฟังก์ชัน: triggerAutoEffect] --- */

  /* --- [เริ่มฟังก์ชัน: triggerManualEffect] --- */
  function triggerManualEffect(slotId) {
    const card = state.boardCards[slotId];
    if (!card) return;
    if (isSupportSlot(slotId) && card.faceDown) {
      if (hasLock(card, "noFlip")) {
        showToast("⚠️ การ์ดนี้ถูกล็อกห้ามหงาย");
        return;
      }
      if (state.quotaUsed.combo >= state.quotaLimit.combo) {
        showToast("⚠️ โควตาคอมโบในเทิร์นนี้เต็มแล้ว");
        return;
      }
      state.quotaUsed.combo += 1;
      syncQuotaText();
      card.faceDown = false;
    }
    if (card.faceDown) {
      showToast("⚠️ การ์ดที่คว่ำหน้าอยู่ยังใช้เอฟเฟกต์ไม่ได้");
      return;
    }

    if (card.effectTargetSpec) {
      state.swapFrom = null;
      state.selectionMode = {
        mode: "effect",
        sourceSlotId: slotId,
        spec: card.effectTargetSpec,
        validSlots: filterDestroyTargets(card.effectTargetSpec)
      };
      renderAll();
      return;
    }

    runCardHook("onUse", card, slotId);
    if (typeof window.onFirewallManualEffect === "function") {
      window.onFirewallManualEffect(card, slotId);
    }
    renderAll();
  }
  /* --- [จบฟังก์ชัน: triggerManualEffect] --- */

  /* --- [เริ่มฟังก์ชัน: filterDestroyTargets] --- */
  function filterDestroyTargets(spec) {
    return filterTargetSlots(spec);
  }
  /* --- [จบฟังก์ชัน: filterDestroyTargets] --- */

  /* --- [เริ่มฟังก์ชัน: destroyCardAtSlot] --- */
  function destroyCardAtSlot(slotId, reason = "EFFECT", bypassLock = false) {
    if (!ALL_BOARD_SLOTS.includes(slotId)) return false;
    const card = state.boardCards[slotId];
    if (!card) return false;
    if (!bypassLock && hasLock(card, "noDestroy")) {
      showToast(`🛡️ ${card.name} ป้องกันการทำลายจากเอฟเฟกต์!`);
      return false;
    }

    const side = slotId.startsWith("o-") ? "o" : "p";
    const zoneType = getZoneTypeBySlot(slotId);
    state.boardCards[slotId] = null;
    sendToGraveyard(card, side);

    if (reason === "DURATION_EXPIRED") {
      showToast(`⏳ ${card.name} หมดเวลา → ลงสุสาน`);
    }
    if (typeof window.onFirewallCardDestroyed === "function") {
      window.onFirewallCardDestroyed({ slotId, card, reason, side, zoneType });
    }
    renderAll();
    return true;
  }
  /* --- [จบฟังก์ชัน: destroyCardAtSlot] --- */

  /* --- [เริ่มฟังก์ชัน: getValidSlotsForCard] --- */
  function getValidSlotsForCard(card) {
    const cat = matcher.getCardCategory(card);
    if (cat === "field") return ["p-r2-s4"];
    if (cat === "support") return SUPPORT_SLOTS;
    return HERO_5_SLOTS;
  }
  /* --- [จบฟังก์ชัน: getValidSlotsForCard] --- */

  /* --- [เริ่มฟังก์ชัน: startPlayFlow] --- */
  function startPlayFlow(card) {
    if (!card || !isPlayerTurn() || state.isDrawingAnim) return;
    if (!canPlayByQuota(card)) {
      showToast("⚠️ โควตาลงการ์ดในเทิร์นนี้เต็มแล้ว");
      return;
    }

    state.swapFrom = null;
    state.selectionMode = null;

    const check = matcher.evaluateSacrifice(state, card, null);
    const cat = matcher.getCardCategory(card);

    if (check.noSacrificeRequired) {
      if (cat === "field") {
        if (
          window.FWEngine &&
          typeof window.FWEngine.playCardToSlot === "function"
        ) {
          window.FWEngine.playCardToSlot(card, "p-r2-s4", []);
        } else {
          playCardToSlot(card, "p-r2-s4", []);
        }
        return;
      }
      const emptySlots = getValidSlotsForCard(card).filter(
        (s) => !state.boardCards[s]
      );
      if (emptySlots.length === 0) {
        showToast("⚠️ ช่องวางการ์ดเต็มแล้ว");
        return;
      }
      playFlow.card = card;
      playFlow.selectedMap.clear();
      playFlow.step = "pick_slot";
      renderAll();
      return;
    }

    if (!check.ok) {
      showToast("⚠️ ของสังเวยบนสนามยังไม่ครบสูตร");
      return;
    }

    playFlow.card = card;
    playFlow.selectedMap.clear();
    playFlow.step = "pick_sac";
    renderAll();
  }
  /* --- [จบฟังก์ชัน: startPlayFlow] --- */

  /* --- [เริ่มฟังก์ชัน: makeMiniBtn] --- */
  function makeMiniBtn(label, onClick, disabled = false) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.disabled = disabled;
    btn.style.cssText = [
      "font-size:9px",
      "line-height:1.1",
      "padding:1px 3px",
      "border-radius:3px",
      "border:1px solid rgba(94,224,255,0.45)",
      "background:rgba(16,37,61,0.92)",
      "color:#e6f3fb",
      `opacity:${disabled ? "0.45" : "1"}`,
      `cursor:${disabled ? "not-allowed" : "pointer"}`
    ].join(";");
    btn.onclick = (e) => {
      e.stopPropagation();
      if (!disabled) onClick();
    };
    return btn;
  }
  /* --- [จบฟังก์ชัน: makeMiniBtn] --- */

  /* --- [เริ่มฟังก์ชัน: appendEffectMiniBtns] --- */
  function appendEffectMiniBtns(container, slotId, card) {
    if (card.faceDown) return;
    if (card.autoEffect) {
      container.appendChild(
        makeMiniBtn("ออโต้", () => triggerAutoEffect(slotId), !isPlayerTurn())
      );
    }
    if (card.hasManualEffect || card.isNormal) {
      container.appendChild(
        makeMiniBtn("ใช้", () => triggerManualEffect(slotId), !isPlayerTurn())
      );
    }
  }
  /* --- [จบฟังก์ชัน: appendEffectMiniBtns] --- */

  /* --- [เริ่มฟังก์ชัน: buildCardCtx] --- */
  function buildCardCtx(slotId, card) {
    const meta = window.FWDisMeta
      ? window.FWDisMeta.resolveCardMeta(card)
      : {
          codeTag: "",
          category: (card && card.category) || "unknown",
          role: "",
          group: "unknown"
        };
    return {
      slotId,
      slotIds: ALL_BOARD_SLOTS,
      attackSlots: ATTACK_SLOTS,
      enemyAttackSlots: ENEMY_ATTACK_SLOTS,
      hero5Slots: HERO_5_SLOTS,
      enemyHero5Slots: ENEMY_HERO_5_SLOTS,
      supportSlots: SUPPORT_SLOTS,
      enemySupportSlots: ENEMY_SUPPORT_SLOTS,
      other4Slots: HERO_5_SLOTS.filter((id) => id !== slotId),
      card,
      meta,
      state,
      zones,
      engine: window.FWEngine,
      render: renderAll,
      showToast,
      setCardFaceDown,
      flipCardAtSlot,
      setCardLock,
      modifyAtk,
      resetAtkTag,
      modifyLp,
      modifyShield,
      moveCardToSlot,
      destroyCardAtSlot,
      sendToGraveyard,
      drawCards,
      swapSlots: swapHeroSlots,
      startTargetSelection,
      endTurn
    };
  }
  /* --- [จบฟังก์ชัน: buildCardCtx] --- */

  /* --- [เริ่มฟังก์ชัน: renderSlot] --- */
  function renderSlot(data, rowId, idx) {
    const slotId = `${rowId}-s${idx}`;
    const el = document.createElement("div");
    el.className = "slot";
    el.id = slotId;

    if (isGraveSlot(slotId)) {
      el.style.cursor = "pointer";
      el.onclick = (e) => {
        e.stopPropagation();
        openGraveViewer(slotId.startsWith("o-") ? "o" : "p");
      };
    }

    if (
      slotId === "p-r3-s4" &&
      isPlayerTurn() &&
      !state.isDrawingAnim &&
      state.manualDrawLeft > 0 &&
      state.deck.p.length > 0
    ) {
      el.classList.add("fw-deck-ready");
      el.onclick = (e) => {
        e.stopPropagation();
        manualDrawFromDeck();
      };
    }

    const fromAtk = state.swapFrom && isAttackSlot(state.swapFrom);
    const canPickSwap =
      state.swapFrom &&
      state.swapFrom !== slotId &&
      isPlayerTurn() &&
      (fromAtk ? isSacrificeSlot(slotId) : isAttackSlot(slotId));

    if (canPickSwap) {
      el.style.outline = "2px solid #5ee0ff";
      el.style.cursor = "pointer";
      el.onclick = (e) => {
        e.stopPropagation();
        swapHeroSlots(state.swapFrom, slotId);
      };
    }

    const card = state.boardCards[slotId];
    const ctx = card ? buildCardCtx(slotId, card) : null;
    const side = slotId.startsWith("o-") ? "o" : "p";

    if (card) {
      // ใส่สีกรอบแสงตามระดับการ์ด (หงายหน้า หรือเป็นฝั่งเราเท่านั้น)
      const r = String(card.rank || "").toUpperCase();
      if (r && (!card.faceDown || side === "p")) {
        el.classList.add(`fw-rank-${r}`);
      }

      const backUrl =
        window.FWCardDB && window.FWCardDB.BACK_IMG
          ? window.FWCardDB.BACK_IMG[side]
          : "";
      const imgUrl = card.faceDown ? backUrl : card.img;
      if (imgUrl) {
        const bgImg = document.createElement("img");
        bgImg.className = "fw-slot-bg";
        bgImg.src = imgUrl;
        bgImg.alt = card.faceDown ? "คว่ำหน้า" : card.name || "";
        el.appendChild(bgImg);
      }
    }

    const fg = document.createElement("div");
    fg.className = "fw-slot-fg";

    const lbl = document.createElement("span");
    lbl.className = card ? "fw-slot-label" : "";
    if (
      slotId === "p-r3-s4" &&
      isPlayerTurn() &&
      state.manualDrawLeft > 0 &&
      state.deck.p.length > 0
    ) {
      lbl.textContent = "จั่ว +1";
      lbl.style.color = "#38bdf8";
      lbl.style.fontWeight = "700";
    } else if (card) {
      if (card.faceDown) {
        // คว่ำหน้า: ฝั่งเราเห็นชื่อ / ฝั่งตรงข้ามเห็นแค่ "คว่ำหน้า"
        lbl.textContent = side === "p" ? card.name || "คว่ำหน้า" : "คว่ำหน้า";
      } else {
        // ลงสนามหงายหน้า: ซ่อนชื่อไม่บังหน้าการ์ด
        lbl.textContent = "";
      }
    } else {
      lbl.textContent = data.label || "";
    }
    fg.appendChild(lbl);

    if (card && !card.faceDown && card.atk !== undefined) {
      const atkEl = document.createElement("b");
      atkEl.className = "fw-slot-label";
      atkEl.textContent = `${card.atk}`;
      atkEl.style.marginTop = "1px";
      atkEl.style.fontSize = "10px";
      fg.appendChild(atkEl);
    } else if (!card && data.sub !== undefined && data.sub !== "") {
      const sub = document.createElement("b");
      sub.textContent = String(data.sub);
      sub.style.marginTop = "2px";
      sub.style.fontSize = "11px";
      fg.appendChild(sub);
    }

    const ctrl = document.createElement("div");
    ctrl.style.cssText =
      "display:flex;flex-wrap:wrap;justify-content:center;gap:1px;margin-top:2px;";

    if (state.selectionMode) {
      const isValid =
        Array.isArray(state.selectionMode.validSlots) &&
        state.selectionMode.validSlots.includes(slotId);
      const blockedBySac =
        state.selectionMode.mode === "attack" && isAnySacrificeSlot(slotId);

      if (isValid && !blockedBySac) {
        el.classList.add("fw-slot-target");
        el.onclick = (e) => {
          e.stopPropagation();
          const targetName =
            (card && !card.faceDown && card.name) || data.label || slotId;
          if (!window.confirm(`แน่ใจว่าจะเลือก "${targetName}" ใช่ไหม?`))
            return;

          if (state.selectionMode.mode === "attack") {
            resolveAttackTargetSlot(slotId);
          } else if (state.selectionMode.mode === "effect") {
            destroyCardAtSlot(slotId, "EFFECT_TARGET");
            state.selectionMode = null;
            renderAll();
          } else if (state.selectionMode.mode === "custom") {
            const cb = state.selectionMode.onPick;
            state.selectionMode = null;
            if (typeof cb === "function") cb(slotId, state.boardCards[slotId]);
            renderAll();
          }
        };
      }
      el.appendChild(fg);
      return el;
    }

    if (!card) {
      el.appendChild(fg);
      return el;
    }

    if (isAttackSlot(slotId)) {
      if (card.faceDown && !hasLock(card, "noFlip")) {
        ctrl.appendChild(
          makeMiniBtn(
            "หงาย",
            () => setCardFaceDown(slotId, false),
            !isPlayerTurn()
          )
        );
      } else {
        ctrl.appendChild(
          makeMiniBtn(
            "ตี",
            () => startAttackSelection(slotId),
            !isPlayerTurn() || !canCardAttack(slotId)
          )
        );
      }
      ctrl.appendChild(
        makeMiniBtn(
          state.swapFrom === slotId ? "ยกเลิก" : "สลับ",
          () => {
            state.swapFrom = state.swapFrom === slotId ? null : slotId;
            renderAll();
          },
          !isPlayerTurn() || hasLock(card, "noSwap")
        )
      );
      appendEffectMiniBtns(ctrl, slotId, card);
    } else if (isSacrificeSlot(slotId)) {
      if (card.faceDown && !hasLock(card, "noFlip")) {
        ctrl.appendChild(
          makeMiniBtn(
            "หงาย",
            () => setCardFaceDown(slotId, false),
            !isPlayerTurn()
          )
        );
      }
      ctrl.appendChild(
        makeMiniBtn(
          state.swapFrom === slotId ? "ยกเลิก" : "สลับ",
          () => {
            state.swapFrom = state.swapFrom === slotId ? null : slotId;
            renderAll();
          },
          !isPlayerTurn() || hasLock(card, "noSwap")
        )
      );
      appendEffectMiniBtns(ctrl, slotId, card);
    } else if (isSupportSlot(slotId)) {
      if (!card.isNormal && !hasLock(card, "noFlip")) {
        ctrl.appendChild(
          makeMiniBtn(
            card.faceDown ? "หงาย" : "คว่ำ",
            () => toggleSupportFlip(slotId),
            !isPlayerTurn()
          )
        );
      }
      appendEffectMiniBtns(ctrl, slotId, card);
    } else if (isFieldSlot(slotId)) {
      if (card.faceDown && !hasLock(card, "noFlip")) {
        ctrl.appendChild(
          makeMiniBtn(
            "หงาย",
            () => setCardFaceDown(slotId, false),
            !isPlayerTurn()
          )
        );
      }
      appendEffectMiniBtns(ctrl, slotId, card);
    }

    if (Array.isArray(card.actions) && ctx) {
      card.actions.forEach((act) => {
        if (!act || !act.label || typeof act.run !== "function") return;
        const disabled =
          typeof act.disabled === "function"
            ? Boolean(act.disabled(ctx))
            : Boolean(act.disabled);
        ctrl.appendChild(
          makeMiniBtn(
            act.label,
            () => act.run(ctx),
            disabled || !isPlayerTurn()
          )
        );
      });
    }

    if (ctrl.childNodes.length > 0) fg.appendChild(ctrl);
    el.appendChild(fg);
    return el;
  }
  /* --- [จบฟังก์ชัน: renderSlot] --- */

  /* --- [เริ่มฟังก์ชัน: renderEndTurnBtn] --- */
  function renderEndTurnBtn() {
    const midEl = document.getElementById("mid");
    if (!midEl) return;

    let btn = document.getElementById("btnEndTurn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "btnEndTurn";
      btn.type = "button";
      btn.style.cssText = [
        "font-size:9px",
        "line-height:1.1",
        "padding:3px 6px",
        "border-radius:4px",
        "border:1px solid rgba(94,224,255,0.45)",
        "background:#132338",
        "color:#5ee0ff",
        "font-weight:700",
        "cursor:pointer"
      ].join(";");
      midEl.appendChild(btn);
    }

    btn.disabled = state.isDrawingAnim;
    btn.style.opacity = state.isDrawingAnim ? "0.45" : "1";

    if (isPlayerTurn()) {
      btn.textContent = "จบเทิร์น";
      btn.onclick = () => {
        if (isPlayerTurn() && !state.isDrawingAnim && state.turnSec > 0)
          endTurn("MANUAL");
      };
    } else {
      btn.textContent = "ข้ามเทิร์นศัตรู";
      btn.onclick = () => {
        if (!isPlayerTurn() && !state.isDrawingAnim) endTurn("SKIP_ENEMY");
      };
    }
  }
  /* --- [จบฟังก์ชัน: renderEndTurnBtn] --- */

  /* --- [เริ่มฟังก์ชัน: renderBarsAndMid] --- */
  function renderBarsAndMid() {
    const oBar = document.getElementById("o-bar");
    const pBar = document.getElementById("p-bar");
    if (oBar) {
      oBar.innerHTML = `<span>LP <b>${state.lp.o.toLocaleString()}</b> • โล่ <b>${fmtShield(
        state.shield.o
      )}</b></span><span>ศัตรู</span>`;
    }
    if (pBar) {
      pBar.innerHTML = `<span>LP <b>${state.lp.p.toLocaleString()}</b> • โล่ <b>${fmtShield(
        state.shield.p
      )}</b></span><span>ฝั่งเรา</span>`;
    }

    const qHero = document.getElementById("qHero");
    const qSup = document.getElementById("qSup");
    const qCombo = document.getElementById("qCombo");
    const mTurnNo = document.getElementById("mTurnNo");
    const mMatch = document.getElementById("mMatch");
    const mTurn = document.getElementById("mTurn");

    if (qHero) qHero.textContent = state.quota.hero;
    if (qSup) qSup.textContent = state.quota.sup;
    if (qCombo) qCombo.textContent = state.quota.combo;
    if (mTurnNo)
      mTurnNo.textContent = `เทิร์น ${state.turn} • ${
        isPlayerTurn() ? "เรา" : "ศัตรู"
      }`;
    if (mMatch) mMatch.textContent = fmtTime(state.matchSec);
    if (mTurn) mTurn.textContent = fmtTime(state.turnSec);

    renderEndTurnBtn();
  }
  /* --- [จบฟังก์ชัน: renderBarsAndMid] --- */

  /* --- [เริ่มฟังก์ชัน: renderRows] --- */
  function renderRows() {
    syncCounters();
    Object.keys(state.slots).forEach((rowId) => {
      const rowEl = document.getElementById(rowId);
      if (!rowEl) return;
      const items = state.slots[rowId] || [];
      rowEl.replaceChildren(
        ...items.map((item, idx) => renderSlot(item, rowId, idx))
      );
    });
  }
  /* --- [จบฟังก์ชัน: renderRows] --- */

  /* --- [เริ่มฟังก์ชัน: renderHand] --- */
  function renderHand() {
    const handEl = document.getElementById("hand");
    if (!handEl) return;

    if (!state.hand.length) {
      handEl.textContent = isPlayerTurn()
        ? "การ์ดบนมือ (ฝั่งเรา): 0 ใบ"
        : "เทิร์นศัตรู — เก็บการ์ดบนมือกลับเข้าเด็คแล้ว (0 ใบ)";
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "hand-list-wrap";

    state.hand.forEach((card, idx) => {
      const box = document.createElement("div");
      const r = String((card && card.rank) || "").toUpperCase();
      box.className =
        "hand-card-box" +
        (r ? ` fw-rank-${r}` : "") +
        (card && card._justDrawn ? " fw-card-draw-anim" : "");

      if (card && card.img) {
        const bg = document.createElement("img");
        bg.className = "fw-hand-bg";
        bg.src = card.img;
        bg.alt = card.name || "";
        box.appendChild(bg);
      }

      const scrim = document.createElement("div");
      scrim.className = "fw-hand-scrim";
      box.appendChild(scrim);

      const badge = document.createElement("div");
      badge.className = "fw-hand-badge";
      badge.textContent =
        card && card.rank
          ? `${card.code || ""} • ${card.rank}`
          : (card && card.code) || "";
      box.appendChild(badge);

      const content = document.createElement("div");
      content.className = "fw-hand-content";

      const name = document.createElement("div");
      name.className = "hand-card-name";
      name.textContent =
        (card && (card.name || card.title)) || `การ์ด #${idx + 1}`;

      const meta = document.createElement("div");
      meta.className = "hand-card-meta";
      meta.textContent =
        card && card.atk !== undefined
          ? `ATK ${card.atk}`
          : card && card.category === "field"
          ? "สนาม"
          : "ซัพพอร์ต";

      const actions = document.createElement("div");
      actions.className = "fw-hand-actions";

      const evalInfo = matcher.evaluateSacrifice(state, card, null);
      const quotaOk = canPlayByQuota(card);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fw-mini-btn";

      if (!quotaOk) {
        btn.textContent = "โควตาเต็ม";
        btn.disabled = true;
      } else if (evalInfo.noSacrificeRequired) {
        btn.textContent = "ลงช่อง";
        btn.disabled = !isPlayerTurn() || state.isDrawingAnim;
      } else {
        btn.textContent = evalInfo.ok ? "จิ้มสังเวย" : "สังเวยไม่ครบ";
        btn.disabled = !isPlayerTurn() || state.isDrawingAnim || !evalInfo.ok;
      }

      btn.onclick = (e) => {
        e.stopPropagation();
        startPlayFlow(card);
      };

      actions.appendChild(btn);
      content.append(name, meta, actions);
      box.appendChild(content);
      wrap.appendChild(box);
    });

    handEl.replaceChildren(wrap);
  }
  /* --- [จบฟังก์ชัน: renderHand] --- */

  /* --- [เริ่มฟังก์ชัน: renderPlayFlowOverlay] --- */
  function renderPlayFlowOverlay() {
    ensureUIStyles();
    const bar = getActionBar();
    const confirmBtn = bar.querySelector("#fw-sac-confirm");
    const cancelBtn = bar.querySelector("#fw-sac-cancel");
    const infoEl = bar.querySelector("#fw-sac-info");

    cancelBtn.onclick = () => {
      resetPlayFlow();
      renderAll();
    };

    if (playFlow.step === "idle" || !playFlow.card) {
      bar.classList.remove("show");
      return;
    }

    if (playFlow.step === "pick_sac") {
      const evalNow = matcher.evaluateSacrifice(
        state,
        playFlow.card,
        Array.from(playFlow.selectedMap.values())
      );

      (evalNow.eligiblePool || []).forEach((item) => {
        if (!item.isEligibleTarget || item.zone !== "board" || !item.slotId)
          return;
        const slotEl = document.getElementById(item.slotId);
        if (!slotEl) return;
        slotEl.classList.add("fw-sac-eligible");
        if (playFlow.selectedMap.has(item.key))
          slotEl.classList.add("fw-sac-picked");
        slotEl.onclick = (ev) => {
          ev.stopPropagation();
          if (playFlow.selectedMap.has(item.key))
            playFlow.selectedMap.delete(item.key);
          else playFlow.selectedMap.set(item.key, item);
          renderAll();
        };
      });

      const ranksHint = (evalNow.eligibleRanks || []).join("/") || "-";
      infoEl.textContent = `เลือกสังเวยให้ ${playFlow.card.name} (เป้า: ${ranksHint}) — เลือกแล้ว ${playFlow.selectedMap.size} ใบ`;
      confirmBtn.style.display = "inline-block";
      confirmBtn.textContent = "เลือกช่องลง →";
      confirmBtn.disabled = !evalNow.ok;
      confirmBtn.onclick = () => {
        if (!evalNow.ok) return;
        playFlow.step = "pick_slot";
        renderAll();
      };
      bar.classList.add("show");
      return;
    }

    if (playFlow.step === "pick_slot") {
      const sacSlotIds = new Set(
        Array.from(playFlow.selectedMap.values())
          .filter((it) => it.zone === "board" && it.slotId)
          .map((it) => it.slotId)
      );

      const candidates = getValidSlotsForCard(playFlow.card).filter(
        (s) => !state.boardCards[s] || sacSlotIds.has(s)
      );

      candidates.forEach((slotId) => {
        const slotEl = document.getElementById(slotId);
        if (!slotEl) return;
        slotEl.classList.add("fw-slot-target");
        slotEl.onclick = (ev) => {
          ev.stopPropagation();
          const chosen = Array.from(playFlow.selectedMap.values());
          const cardToPlay = playFlow.card;
          resetPlayFlow();
          if (
            window.FWEngine &&
            typeof window.FWEngine.playCardToSlot === "function"
          ) {
            window.FWEngine.playCardToSlot(cardToPlay, slotId, chosen);
          } else {
            playCardToSlot(cardToPlay, slotId, chosen);
          }
        };
      });

      infoEl.textContent = candidates.length
        ? `จิ้มช่องสีฟ้าเพื่อลง "${playFlow.card.name}"`
        : `⚠️ ช่องวางการ์ดเต็มแล้ว กดยกเลิก`;
      confirmBtn.style.display = "none";
      bar.classList.add("show");
    }
  }
  /* --- [จบฟังก์ชัน: renderPlayFlowOverlay] --- */

  /* --- [เริ่มฟังก์ชัน: renderAll] --- */
  function renderAll() {
    ensureUIStyles();
    renderBarsAndMid();
    renderRows();
    renderHand();
    renderPlayFlowOverlay();
  }
  /* --- [จบฟังก์ชัน: renderAll] --- */

  const timerId = setInterval(() => {
    if (state.paused) return;
    if (state.matchSec > 0) state.matchSec -= 1;
    if (state.turnSec > 0) {
      state.turnSec -= 1;
    } else {
      endTurn("TIMEOUT");
      return;
    }
    const mMatch = document.getElementById("mMatch");
    const mTurn = document.getElementById("mTurn");
    if (mMatch) mMatch.textContent = fmtTime(state.matchSec);
    if (mTurn) mTurn.textContent = fmtTime(state.turnSec);
  }, 1000);

  renderAll();

  window.FWEngine = {
    _initialized: true,
    _timerId: timerId,
    state,
    zones,
    render: renderAll,
    showToast,
    openGraveViewer,
    addShield,
    useShield,
    modifyShield,
    modifyLp,
    modifyAtk,
    resetAtkTag,
    setCardFaceDown,
    flipCardAtSlot,
    setCardLock,
    hasLock,
    canCardAttack,
    moveCardToSlot,
    startTargetSelection,
    filterTargetSlots,
    sendToGraveyard,
    setDeck,
    drawCards,
    startPlayerTurnDraw,
    manualDrawFromDeck,
    returnHandToDeck,
    playCardToSlot,
    startAttackSelection,
    resolveAttackTargetSlot,
    executeAttackToLp,
    swapHeroSlots,
    toggleSupportFlip,
    triggerAutoEffect,
    triggerManualEffect,
    filterDestroyTargets,
    destroyCardAtSlot,
    endTurn,
    setHand(cards) {
      state.hand = Array.isArray(cards) ? cards : [];
      renderAll();
    },
    setPaused(flag) {
      state.paused = Boolean(flag);
    }
  };
})();
/* --- [จบส่วน: [3] FW-ENGINE] --- */

/* [3.5] ระบบคว่ำซัพก่อนลง + หงาย/ลงหงายแล้วรันเอฟเฟกต์ลงสุสานทันที + เคาน์เตอร์ */
(function () {
  "use strict";

  const engine = window.FWEngine;
  const matcher = window.FWSacrificeMatcher;
  if (!engine || !matcher) return;

  const state = engine.state;
  const SUPPORT_SLOTS = ["p-r3-s0", "p-r3-s1", "p-r3-s2", "p-r3-s3"];
  const RANK_LEVEL = { N: 1, R: 2, S: 3, SR: 4, SSS: 5 };

  /* --- [เริ่มฟังก์ชัน: getRankNum] --- */
  function getRankNum(card) {
    const r = String((card && (card.rank || card.rarity || card.tier)) || "")
      .trim()
      .toUpperCase();
    return RANK_LEVEL[r] || 0;
  }
  /* --- [จบฟังก์ชัน: getRankNum] --- */

  /* --- [เริ่มฟังก์ชัน: isInfiniteSupport] --- */
  function isInfiniteSupport(card) {
    return Boolean(card && (card.isInfinite || card.hasInfinity));
  }
  /* --- [จบฟังก์ชัน: isInfiniteSupport] --- */

  /* --- [เริ่มฟังก์ชัน: hasConditionalStay] --- */
  function hasConditionalStay(card) {
    return Boolean(
      card &&
        (card.isConditionalStay ||
          typeof card.isConditionComplete === "function")
    );
  }
  /* --- [จบฟังก์ชัน: hasConditionalStay] --- */

  /* --- [เริ่มฟังก์ชัน: isConditionalComplete] --- */
  function isConditionalComplete(card, slotId = null) {
    if (!card) return true;
    if (typeof card.isConditionComplete === "function") {
      try {
        return Boolean(
          card.isConditionComplete({ engine, state, card, slotId })
        );
      } catch (e) {
        return false;
      }
    }
    return Boolean(card._conditionDone || card._effectCompleted);
  }
  /* --- [จบฟังก์ชัน: isConditionalComplete] --- */

  /* --- [เริ่มฟังก์ชัน: hasDuplicateFaceUpInfiniteDis] --- */
  function hasDuplicateFaceUpInfiniteDis(card, ignoreSlotId = null) {
    if (!isInfiniteSupport(card)) return false;
    const dis = String((card && card.dis) || "").trim();
    if (!dis) return false;

    return SUPPORT_SLOTS.some((slotId) => {
      if (ignoreSlotId && slotId === ignoreSlotId) return false;
      const other = state.boardCards[slotId];
      return Boolean(
        other &&
          !other.faceDown &&
          isInfiniteSupport(other) &&
          String(other.dis || "").trim() === dis
      );
    });
  }
  /* --- [จบฟังก์ชัน: hasDuplicateFaceUpInfiniteDis] --- */

  /* --- [เริ่มฟังก์ชัน: canSetFaceDown] --- */
  function canSetFaceDown(card) {
    if (!card) return false;
    if (matcher.getCardCategory(card) !== "support") return false;
    if (hasConditionalStay(card) && !card.allowFaceDownWhenConditional) {
      return false;
    }
    if (typeof card.canSetFaceDownByEffect === "function") {
      return Boolean(card.canSetFaceDownByEffect({ state, card }));
    }
    return Boolean(
      card.canSetFaceDown ||
        card.allowFaceDown ||
        card.allowSetFaceDown ||
        card.canSetByEffect ||
        card.isCounter ||
        card.hasLightning ||
        card.hasCounterSymbol ||
        card.isInfinite ||
        card.hasInfinity
    );
  }
  /* --- [จบฟังก์ชัน: canSetFaceDown] --- */

  /* --- [เริ่มฟังก์ชัน: isStayOnBoardSupport] --- */
  function isStayOnBoardSupport(card, slotId = null) {
    if (!card) return false;
    if (hasConditionalStay(card)) {
      return !isConditionalComplete(card, slotId);
    }
    return Boolean(
      card.isInfinite ||
        card.hasInfinity ||
        (typeof card.durationTurns === "number" && card.durationTurns > 0)
    );
  }
  /* --- [จบฟังก์ชัน: isStayOnBoardSupport] --- */

  /* --- [เริ่มฟังก์ชัน: decideCounterWinner] --- */
  function decideCounterWinner(firstCard, secondCard) {
    const r1 = getRankNum(firstCard);
    const r2 = getRankNum(secondCard);
    if (r1 > 0 && r2 > 0) {
      if (r2 - r1 === 1) {
        return {
          winner: "second",
          reason: `แรงค์สูงกว่า 1 ขั้น (${secondCard.rank} > ${firstCard.rank})`
        };
      }
      if (r1 - r2 === 1) {
        return {
          winner: "first",
          reason: `แรงค์สูงกว่า 1 ขั้น (${firstCard.rank} > ${secondCard.rank})`
        };
      }
    }
    return { winner: "second", reason: "เปิดทีหลังชนะ" };
  }
  /* --- [จบฟังก์ชัน: decideCounterWinner] --- */

  /* --- [เริ่มฟังก์ชัน: clearStaleCounterRef] --- */
  function clearStaleCounterRef() {
    const prev = state._activeCounterCard;
    if (!prev) return;
    if (
      !prev.slotId ||
      state.boardCards[prev.slotId] !== prev.card ||
      prev.card.faceDown
    ) {
      state._activeCounterCard = null;
    }
  }
  /* --- [จบฟังก์ชัน: clearStaleCounterRef] --- */

  /* --- [เริ่มฟังก์ชัน: resolveSupportAndDispose] --- */
  function resolveSupportAndDispose(slotId) {
    const card = state.boardCards[slotId];
    if (!card || card._resolvingSupport) return;
    card._resolvingSupport = true;

    try {
      if (card.autoEffect) {
        engine.triggerAutoEffect(slotId);
      }
      if (
        typeof card.onUse === "function" ||
        card.hasManualEffect ||
        card.isNormal ||
        card.effectTargetSpec
      ) {
        engine.triggerManualEffect(slotId);
      }

      const current = state.boardCards[slotId];
      if (
        current &&
        !isStayOnBoardSupport(current, slotId) &&
        (!state.selectionMode ||
          (state.selectionMode.mode !== "effect" &&
            state.selectionMode.mode !== "custom"))
      ) {
        engine.sendToGraveyard(current, "p");
        state.boardCards[slotId] = null;
      }
    } finally {
      if (card) delete card._resolvingSupport;
    }
  }
  /* --- [จบฟังก์ชัน: resolveSupportAndDispose] --- */

  /* --- [เริ่มฟังก์ชัน: placeSupportFaceDown] --- */
  function placeSupportFaceDown(card, slotId) {
    if (
      state.activeSide !== "p" ||
      state.isDrawingAnim ||
      !card ||
      !SUPPORT_SLOTS.includes(slotId)
    )
      return false;
    if (!canSetFaceDown(card)) {
      engine.showToast(
        "⚠️ การ์ดธรรมดาไม่มีสัญลักษณ์หรือเอฟเฟกต์พิเศษ วางคว่ำไม่ได้"
      );
      return false;
    }
    if (state.quotaUsed.sup >= state.quotaLimit.sup) {
      engine.showToast("⚠️ โควตาคว่ำการ์ดในเทิร์นนี้เต็มแล้ว");
      return false;
    }
    if (state.quotaUsed.combo >= state.quotaLimit.combo) {
      engine.showToast("⚠️ โควตาคอมโบในเทิร์นนี้เต็มแล้ว");
      return false;
    }
    if (state.boardCards[slotId]) {
      engine.showToast("⚠️ ช่องซัพนี้มีการ์ดวางอยู่แล้ว");
      return false;
    }

    const handIdx = state.hand.indexOf(card);
    if (handIdx >= 0) state.hand.splice(handIdx, 1);

    const setCard = {
      ...card,
      category: "support",
      faceDown: true,
      isSetFaceDown: true
    };
    delete setCard._justDrawn;

    state.boardCards[slotId] = setCard;
    state.quotaUsed.sup += 1;
    state.quotaUsed.combo += 1;
    state.quota.sup = `${state.quotaUsed.sup}/${state.quotaLimit.sup}`;
    state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;

    engine.showToast(`⚡ วางคว่ำ "${setCard.name}" ลงช่องซัพแล้ว`);
    engine.render();
    return true;
  }
  /* --- [จบฟังก์ชัน: placeSupportFaceDown] --- */

  /* --- [เริ่มฟังก์ชัน: handleSupportFlip] --- */
  function handleSupportFlip(slotId) {
    if (state.activeSide !== "p" || !SUPPORT_SLOTS.includes(slotId))
      return false;
    const card = state.boardCards[slotId];
    if (!card) return false;
    if (engine.hasLock(card, "noFlip")) {
      engine.showToast("⚠️ การ์ดนี้ถูกล็อกห้ามพลิกหน้า");
      return false;
    }

    clearStaleCounterRef();

    if (card.faceDown) {
      if (hasDuplicateFaceUpInfiniteDis(card, slotId)) {
        engine.showToast("⚠️ มีการ์ดอินฟินิตี้เลขดิสนี้หงายหน้าใช้งานอยู่แล้ว");
        return false;
      }
      if (state.quotaUsed.combo >= state.quotaLimit.combo) {
        engine.showToast("⚠️ โควตาคอมโบในเทิร์นนี้เต็มแล้ว");
        return false;
      }
      state.quotaUsed.combo += 1;
      state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;

      card.faceDown = false;
      delete card.isSetFaceDown;

      if (card.isCounter) {
        const prev = state._activeCounterCard;
        if (prev && prev.card && prev.slotId !== slotId) {
          const res = decideCounterWinner(prev.card, card);
          if (res.winner === "second") {
            if (prev.slotId && state.boardCards[prev.slotId]) {
              engine.destroyCardAtSlot(prev.slotId, "COUNTER_WIN");
            }
            state._activeCounterCard = null;
            resolveSupportAndDispose(slotId);
            engine.showToast(`⚡ เคาน์เตอร์ชนะ (${res.reason})`);
          } else {
            engine.destroyCardAtSlot(slotId, "COUNTER_LOSE");
            engine.showToast(`🛡️ เคาน์เตอร์แพ้ (${res.reason})`);
          }
          engine.render();
          return true;
        }
        state._activeCounterCard = { card, slotId };
      }

      resolveSupportAndDispose(slotId);
      engine.render();
      return true;
    }

    if (!canSetFaceDown(card)) {
      engine.showToast(
        "⚠️ การ์ดธรรมดาไม่มีสัญลักษณ์หรือเอฟเฟกต์พิเศษ คว่ำไม่ได้"
      );
      return false;
    }

    card.faceDown = true;
    card.isSetFaceDown = true;
    engine.render();
    return true;
  }
  /* --- [จบฟังก์ชัน: handleSupportFlip] --- */

  engine.toggleSupportFlip = handleSupportFlip;

  /* --- [เริ่มส่วนเชื่อมเข้า: onFirewallCardPlayed] --- */
  const prevOnPlayed = window.onFirewallCardPlayed;
  window.onFirewallCardPlayed = function (card, slotId) {
    clearStaleCounterRef();

    if (card && SUPPORT_SLOTS.includes(slotId) && !card.faceDown) {
      if (hasDuplicateFaceUpInfiniteDis(card, slotId)) {
        state.boardCards[slotId] = null;
        if (!state.hand.includes(card)) state.hand.push(card);
        state.quotaUsed.sup = Math.max(
          0,
          (Number(state.quotaUsed.sup) || 0) - 1
        );
        state.quotaUsed.combo = Math.max(
          0,
          (Number(state.quotaUsed.combo) || 0) - 1
        );
        state.quota.sup = `${state.quotaUsed.sup}/${state.quotaLimit.sup}`;
        state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;
        engine.showToast("⚠️ มีการ์ดอินฟินิตี้เลขดิสนี้หงายหน้าใช้งานอยู่แล้ว");
        engine.render();
        return;
      }
    }
    if (typeof prevOnPlayed === "function") prevOnPlayed(card, slotId);
    if (
      card &&
      SUPPORT_SLOTS.includes(slotId) &&
      !card.faceDown &&
      !card.isNormal &&
      state.boardCards[slotId] === card
    ) {
      resolveSupportAndDispose(slotId);
      engine.render();
    }
  };
  /* --- [จบส่วนเชื่อมเข้า: onFirewallCardPlayed] --- */

  /* --- [เริ่มฟังก์ชัน: attachSetDownButtons] --- */
  function attachSetDownButtons() {
    const handBoxes = document.querySelectorAll("#hand .hand-card-box");
    const quotaFull =
      state.quotaUsed.sup >= state.quotaLimit.sup ||
      state.quotaUsed.combo >= state.quotaLimit.combo;

    handBoxes.forEach((box, idx) => {
      const card = state.hand[idx];
      const actions = box.querySelector(".fw-hand-actions");
      if (!card || !actions) return;

      const existing = actions.querySelector(".fw-btn-set-down");
      if (!canSetFaceDown(card)) {
        if (existing) existing.remove();
        return;
      }

      actions.classList.add("hand-overlay-bar");
      const firstBtn = actions.querySelector("button:not(.fw-btn-set-down)");
      if (firstBtn) firstBtn.classList.add("hand-act-btn", "hand-btn-up");

      const disabled =
        quotaFull || state.activeSide !== "p" || state.isDrawingAnim;
      if (!existing) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hand-act-btn hand-btn-down fw-btn-set-down";
        btn.textContent = "คว่ำ";
        btn.disabled = disabled;
        btn.onclick = (e) => {
          e.stopPropagation();
          const emptySlot = SUPPORT_SLOTS.find((s) => !state.boardCards[s]);
          if (!emptySlot) {
            engine.showToast("⚠️ ช่องซัพเต็มแล้ว");
            return;
          }
          placeSupportFaceDown(card, emptySlot);
        };
        actions.appendChild(btn);
      } else {
        existing.disabled = disabled;
      }
    });
  }
  /* --- [จบฟังก์ชัน: attachSetDownButtons] --- */

  const handEl = document.getElementById("hand");
  if (handEl && !handEl._fwSetDownObserved) {
    handEl._fwSetDownObserved = true;
    new MutationObserver(() => attachSetDownButtons()).observe(handEl, {
      childList: true,
      subtree: true
    });
  }

  window.FWSetDownSystem = {
    canSetFaceDown,
    decideCounterWinner,
    placeSupportFaceDown,
    flipOpenSupport: handleSupportFlip,
    hasConditionalStay,
    isConditionalComplete
  };

  attachSetDownButtons();
})();
/* --- [จบส่วน: [3.5]] --- */

/* [3.6] FW-GENERIC-VG : ระบบป้องกันกลางสาย VG + คืนค่าพลังตอนลงสุสาน + แถบเลือกหลายใบ + กล่อง DEF เหนือป้าย ATK */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine) return;

  const HERO_5_SLOTS = ["p-r1-s0", "p-r1-s1", "p-r2-s1", "p-r2-s2", "p-r2-s3"];
  const rules = [];

  /* --- [เริ่มฟังก์ชัน: findCardSlot] --- */
  function findCardSlot(card, slots = HERO_5_SLOTS) {
    if (!card || !engine.state || !engine.state.boardCards) return null;
    return slots.find((s) => engine.state.boardCards[s] === card) || null;
  }
  /* --- [จบฟังก์ชัน: findCardSlot] --- */

  /* --- [เริ่มฟังก์ชัน: clearRulesBySource] --- */
  function clearRulesBySource(sourceUid) {
    if (!sourceUid) return;
    for (let i = rules.length - 1; i >= 0; i -= 1) {
      if (rules[i].sourceCard && rules[i].sourceCard._uid === sourceUid) {
        rules.splice(i, 1);
      }
    }
  }
  /* --- [จบฟังก์ชัน: clearRulesBySource] --- */

  /* --- [เริ่มฟังก์ชัน: registerProtectionRule] --- */
  function registerProtectionRule(rule) {
    if (!rule || !rule.id) return false;
    const idx = rules.findIndex((r) => r.id === rule.id);
    if (idx >= 0) rules.splice(idx, 1);
    rules.push({
      charges: 1,
      side: "p",
      ...rule
    });
    return true;
  }
  /* --- [จบฟังก์ชัน: registerProtectionRule] --- */

  /* --- [เริ่มฟังก์ชัน: expireRule] --- */
  function expireRule(rule, reason = "EXPIRED") {
    const idx = rules.indexOf(rule);
    if (idx >= 0) rules.splice(idx, 1);
    if (typeof rule.onExpire === "function") {
      rule.onExpire(reason);
    }
  }
  /* --- [จบฟังก์ชัน: expireRule] --- */

  /* --- [เริ่มฟังก์ชัน: syncRules] --- */
  function syncRules() {
    const st = engine.state;
    if (!st || !st.boardCards) return;

    for (let i = rules.length - 1; i >= 0; i -= 1) {
      const rule = rules[i];
      if (!rule) continue;

      if (
        rule.sourceSlotId &&
        st.boardCards[rule.sourceSlotId] !== rule.sourceCard
      ) {
        rules.splice(i, 1);
        continue;
      }

      if (typeof rule.isValid === "function" && !rule.isValid()) {
        expireRule(rule, "TARGET_GONE");
      }
    }
  }
  /* --- [จบฟังก์ชัน: syncRules] --- */

  /* --- [เริ่มฟังก์ชัน: tryProtect] --- */
  function tryProtect(slotId, card, threatInfo = {}) {
    if (!card || !slotId) return false;
    const side = slotId.startsWith("o-") ? "o" : "p";
    const rank = String(card.rank || "").toUpperCase();

    for (let i = 0; i < rules.length; i += 1) {
      const rule = rules[i];
      if (!rule || rule.charges <= 0) continue;
      if (rule.side && rule.side !== side) continue;
      if (rule.targetCard && rule.targetCard !== card) continue;
      if (!rule.targetCard && rule.targetSlotId && rule.targetSlotId !== slotId)
        continue;
      if (
        Array.isArray(rule.allowedRanks) &&
        rule.allowedRanks.length > 0 &&
        !rule.allowedRanks.includes(rank)
      ) {
        continue;
      }
      if (
        typeof rule.targetFilter === "function" &&
        !rule.targetFilter(card, slotId)
      ) {
        continue;
      }

      const protectedOk =
        typeof rule.onProtect === "function"
          ? Boolean(rule.onProtect({ slotId, card, threatInfo }))
          : true;

      if (protectedOk) {
        rule.charges -= 1;
        if (rule.charges <= 0) {
          expireRule(rule, "USED");
        }
        return true;
      }
    }
    return false;
  }
  /* --- [จบฟังก์ชัน: tryProtect] --- */

  /* --- [เริ่มฟังก์ชัน: renderDefBadges] --- */
  function renderDefBadges() {
    document.querySelectorAll(".fw-vg-def-badge").forEach((el) => el.remove());

    rules.forEach((rule) => {
      if (
        !rule ||
        rule.charges <= 0 ||
        typeof rule.getDefDisplay !== "function" ||
        !rule.targetCard
      )
        return;
      const slotId = findCardSlot(rule.targetCard, HERO_5_SLOTS);
      if (!slotId) return;

      const slotEl =
        document.getElementById(slotId) ||
        document.querySelector(`[data-slot="${slotId}"]`);
      if (!slotEl) return;

      const defVal = rule.getDefDisplay();
      if (defVal === null || defVal === undefined) return;

      const badge = document.createElement("div");
      badge.className = "fw-vg-def-badge";
      badge.textContent = `🛡️ DEF ${defVal}`;
      badge.style.cssText = [
        "position:absolute",
        "left:50%",
        "bottom:24px",
        "transform:translateX(-50%)",
        "z-index:25",
        "pointer-events:none",
        "background:rgba(14,116,144,0.94)",
        "color:#e0f2fe",
        "border:1px solid #38bdf8",
        "border-radius:4px",
        "padding:1px 6px",
        "font-size:10px",
        "font-weight:800",
        "white-space:nowrap",
        "box-shadow:0 2px 6px rgba(0,0,0,0.6)"
      ].join(";");

      slotEl.appendChild(badge);
    });
  }
  /* --- [จบฟังก์ชัน: renderDefBadges] --- */

  /* --- [เริ่มฟังก์ชัน: hideMultiPickBar] --- */
  function hideMultiPickBar() {
    const bar = document.getElementById("fw-vg-pick-bar");
    if (bar) bar.remove();
  }
  /* --- [จบฟังก์ชัน: hideMultiPickBar] --- */

  /* --- [เริ่มฟังก์ชัน: showMultiPickBar] --- */
  function showMultiPickBar(
    count,
    maxCount,
    onConfirm,
    onCancel,
    label = "เลือกการ์ดแล้ว"
  ) {
    hideMultiPickBar();
    const bar = document.createElement("div");
    bar.id = "fw-vg-pick-bar";
    bar.style.cssText = [
      "position:fixed",
      "left:50%",
      "bottom:14px",
      "transform:translateX(-50%)",
      "z-index:10045",
      "background:rgba(15,23,42,0.96)",
      "color:#f8fafc",
      "border:1.5px solid #38bdf8",
      "border-radius:10px",
      "padding:10px 14px",
      "display:flex",
      "gap:8px",
      "align-items:center",
      "font-size:12px",
      "box-shadow:0 10px 25px rgba(0,0,0,0.6)"
    ].join(";");

    const info = document.createElement("span");
    info.textContent = `${label} ${count}/${maxCount} ใบ`;

    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.textContent = "ยืนยันเลือกเท่านี้ →";
    okBtn.disabled = count <= 0;
    okBtn.style.cssText = `padding:6px 10px;border-radius:6px;border:none;font-weight:700;cursor:${
      count > 0 ? "pointer" : "not-allowed"
    };background:${count > 0 ? "#22c55e" : "#334155"};color:${
      count > 0 ? "#052e16" : "#94a3b8"
    };`;
    okBtn.onclick = () => {
      hideMultiPickBar();
      if (typeof onConfirm === "function") onConfirm();
    };

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.textContent = "ยกเลิก";
    cancelBtn.style.cssText =
      "padding:6px 10px;border-radius:6px;border:none;font-weight:700;cursor:pointer;background:#ef4444;color:#fff;";
    cancelBtn.onclick = () => {
      hideMultiPickBar();
      engine.state.selectionMode = null;
      engine.render();
      if (typeof onCancel === "function") onCancel();
    };

    bar.append(info, okBtn, cancelBtn);
    document.body.appendChild(bar);
  }
  /* --- [จบฟังก์ชัน: showMultiPickBar] --- */

  /* --- [เริ่มส่วนเชื่อมเข้า: FWEngine] --- */
  if (!engine._vgHooked) {
    engine._vgHooked = true;

    const origRender = engine.render;
    if (typeof origRender === "function") {
      engine.render = function (...args) {
        const res = origRender.apply(this, args);
        renderDefBadges();
        return res;
      };
    }

    const origDestroy = engine.destroyCardAtSlot;
    if (typeof origDestroy === "function") {
      engine.destroyCardAtSlot = function (
        slotId,
        reason = "EFFECT",
        bypassLock = false,
        threatInfo = null
      ) {
        const card = engine.state.boardCards && engine.state.boardCards[slotId];
        if (card && tryProtect(slotId, card, threatInfo || { reason })) {
          engine.render();
          return false;
        }
        const res = origDestroy.call(this, slotId, reason, bypassLock);
        syncRules();
        return res;
      };
    }

    const origSendToGrave = engine.sendToGraveyard;
    if (typeof origSendToGrave === "function") {
      engine.sendToGraveyard = function (card, side = "p") {
        if (card && card._origAtk !== undefined && !card._permanentAtk) {
          card.atk = card._origAtk;
          delete card._origAtk;
        }
        const res = origSendToGrave.call(this, card, side);
        setTimeout(() => {
          syncRules();
          renderDefBadges();
        }, 0);
        return res;
      };
    }

    const origPlayCard = engine.playCardToSlot;
    if (typeof origPlayCard === "function") {
      engine.playCardToSlot = function (
        card,
        targetSlotId,
        chosenSacrifices = null
      ) {
        const res = origPlayCard.call(
          this,
          card,
          targetSlotId,
          chosenSacrifices
        );
        syncRules();
        renderDefBadges();
        return res;
      };
    }
  }
  /* --- [จบส่วนเชื่อมเข้า: FWEngine] --- */

  window.FWGenericVG = {
    rules,
    findCardSlot,
    registerProtectionRule,
    clearRulesBySource,
    syncRules,
    tryProtect,
    renderDefBadges,
    showMultiPickBar,
    hideMultiPickBar
  };
})();
/* --- [จบส่วน: [3.6] FW-GENERIC-VG] --- */

/* --- [เริ่มส่วน: [3.7] FW-BLOCK-SYSTEM : ระบบบล็อกรหัสการ์ด VG/FM/JK/MC + เหมาซัพพอร์ต + สัญลักษณ์ 🚫] --- */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || engine._fwBlockSystemInstalled) return;
  engine._fwBlockSystemInstalled = true;

  const state = engine.state;

  // --- 1) ตัวช่วยอ่านรหัสการ์ด (tag) ---
  function getCardTag(card) {
    if (!card) return "";
    const raw = card.tag || String(card.id || "").replace(/[0-9].*$/, "");
    return String(raw).toUpperCase().trim();
  }

  // --- 2) เช็กว่ารหัสนี้ (VG, FM, JK, MC ฯลฯ) โดนบล็อกอยู่ไหม ---
  function isTagBlocked(st, tag) {
    if (!st || !tag) return false;
    const t = String(tag).toUpperCase().trim();
    if (t === "JK" && (st._kg5BlockJoker || st._blockJoker)) return true;
    if (st._blockedTags && st._blockedTags[t]) return true;
    return false;
  }

  // --- 3) สั่งบล็อก / ปลดบล็อกรหัสการ์ด ---
  function setTagBlocked(st, tag, blocked) {
    if (!st || !tag) return;
    const t = String(tag).toUpperCase().trim();
    if (!st._blockedTags) st._blockedTags = {};
    if (blocked) st._blockedTags[t] = true;
    else delete st._blockedTags[t];
    if (t === "JK") st._kg5BlockJoker = Boolean(blocked);
    engine.render();
  }

  // --- 4) เช็กเหมาซัพพอร์ต ---
  function isSupportBlocked(st) {
    if (!st) return false;
    return Boolean(st._blockSupport || st._nullifySupport);
  }

  // --- 5) เช็กว่า "ลงการ์ดจากมือ" ได้ไหม ---
  function canPlayCardFromHand(st, card) {
    if (!st || !card) return { ok: false, reason: "" };
    const tag = getCardTag(card);

    if (card.category === "support" && isSupportBlocked(st)) {
      return { ok: false, reason: "🔒 ฝ่ายตรงข้ามสั่งไร้ผล: ห้ามลงการ์ดซัพพอร์ต!" };
    }
    if (tag && isTagBlocked(st, tag)) {
      return { ok: false, reason: `🔒 การ์ดรหัส ${tag} ถูกล็อคห้ามลงจากมือ!` };
    }
    return { ok: true };
  }

  // --- 6) เช็กว่า "เปิดใบคว่ำหรือกดใช้เอฟเฟกต์" ได้ไหม ---
  function canActivateCardEffect(st, card) {
    if (!st || !card) return { ok: false, reason: "" };
    const tag = getCardTag(card);

    if (card.category === "support" && isSupportBlocked(st)) {
      return {
        ok: false,
        reason: card.faceDown
          ? "🔒 การ์ดซัพพอร์ตที่คว่ำอยู่ถูกสั่งไร้ผล: ห้ามเปิดใช้งาน!"
          : "🔒 การ์ดซัพพอร์ตถูกสั่งไร้ผล: ห้ามใช้งานเอฟเฟกต์!"
      };
    }
    if (tag && isTagBlocked(st, tag)) {
      return {
        ok: false,
        reason: card.faceDown
          ? `🔒 การ์ดรหัส ${tag} ที่คว่ำอยู่ถูกสั่งไร้ผล: ห้ามเปิดใช้งาน!`
          : `🔒 การ์ดรหัส ${tag} ถูกล็อคห้ามใช้งานเอฟเฟกต์!`
      };
    }
    return { ok: true };
  }

  // --- 7) เช็กว่าต้องแปะสัญลักษณ์ 🚫 ทับการ์ดไหม ---
  function shouldShowBlockBadge(st, card, location) {
    if (!st || !card) return false;
    if (location === "hand") return !canPlayCardFromHand(st, card).ok;
    return !canActivateCardEffect(st, card).ok;
  }

  // --- 8) ไล่แปะ/ลบคลาส .card-blocked (🚫) ทั้งบนมือและบนสนาม ---
  function refreshBlockBadges() {
    document.querySelectorAll("#hand .hand-card-box").forEach((box, idx) => {
      const card = state.hand[idx];
      box.classList.toggle("card-blocked", shouldShowBlockBadge(state, card, "hand"));
    });

    document.querySelectorAll(".slot").forEach((slotEl) => {
      const card = slotEl.id ? state.boardCards[slotEl.id] : null;
      slotEl.classList.toggle("card-blocked", shouldShowBlockBadge(state, card, "board"));
    });
  }

  // --- 9) ดักตอนลงการ์ดจากมือ (playCardToSlot) ---
  const origPlay = engine.playCardToSlot;
  if (typeof origPlay === "function") {
    engine.playCardToSlot = function (card, targetSlotId, chosenSacrifices = null) {
      const check = canPlayCardFromHand(state, card);
      if (!check.ok) {
        engine.showToast(check.reason);
        return false;
      }
      return origPlay.call(this, card, targetSlotId, chosenSacrifices);
    };
  }

  // --- 10) ดักตอนพลิกเปิดซัพพอร์ตที่คว่ำอยู่ (toggleSupportFlip) ---
  const origFlip = engine.toggleSupportFlip;
  if (typeof origFlip === "function") {
    engine.toggleSupportFlip = function (slotId) {
      const card = state.boardCards && state.boardCards[slotId];
      if (card && card.faceDown) {
        const check = canActivateCardEffect(state, card);
        if (!check.ok) {
          engine.showToast(check.reason);
          return false;
        }
      }
      return origFlip.call(this, slotId);
    };
  }

  // --- 11) ดักตอนกดใช้เอฟเฟกต์ (triggerManualEffect) ---
  const origManual = engine.triggerManualEffect;
  if (typeof origManual === "function") {
    engine.triggerManualEffect = function (slotId) {
      const card = state.boardCards && state.boardCards[slotId];
      if (card) {
        const check = canActivateCardEffect(state, card);
        if (!check.ok) {
          engine.showToast(check.reason);
          return;
        }
      }
      return origManual.call(this, slotId);
    };
  }

  // --- 12) อัปเดต 🚫 ทุกครั้งที่ engine.render() ทำงาน ---
  const origRender = engine.render;
  if (typeof origRender === "function") {
    engine.render = function (...args) {
      const res = origRender.apply(this, args);
      refreshBlockBadges();
      return res;
    };
  }

  window.FWBlockHelper = {
    getCardTag,
    isTagBlocked,
    setTagBlocked,
    isSupportBlocked,
    canPlayCardFromHand,
    canActivateCardEffect,
    shouldShowBlockBadge,
    refreshBlockBadges
  };

  refreshBlockBadges();
})();
/* --- [จบส่วน: [3.7] FW-BLOCK-SYSTEM] --- */

/* --- [เริ่มส่วน: [3.8] FW-COMBO-PLUS : สายพิเศษ MCVSVG (ไม่มีระดับ · รันเลข DIS แยก · ไม่ลงสุสานหลัก · ใช้เฉพาะมีศึก)] --- */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || engine._fwComboPlusInstalled) return;
  engine._fwComboPlusInstalled = true;

  const state = engine.state;
  const SUPPORT_SLOTS = ["p-r3-s0", "p-r3-s1", "p-r3-s2", "p-r3-s3"];
  const HERO_5_SLOTS = ["p-r1-s0", "p-r1-s1", "p-r2-s1", "p-r2-s2", "p-r2-s3"];

  // ตัวเก็บเลข DIS แยกเฉพาะสายพิเศษ MCVSVG (ไม่ปนสุสาน/DIS หลัก)
  if (!Array.isArray(state.specialDisList)) state.specialDisList = [];
  if (typeof state.specialDisCount !== "number") state.specialDisCount = 0;

  /* --- 1) ตัวช่วยเช็กสายพิเศษ MCVSVG & สถานะ --- */
  function isSpecialMcvsvg(card) {
    if (!card) return false;
    const tag = String(card.tag || card.type || "").toUpperCase().trim();
    return tag === "MCVSVG" || Boolean(card.isMcvsvg || card.isSpecialSupport);
  }

  function hasComboPlus(card) {
    return Boolean(
      card && (card.hasComboPlus || card.comboPlus || card.isComboPlus || isSpecialMcvsvg(card))
    );
  }

  function isClashActive() {
    return Boolean(state._activeClash && state._activeClash.active);
  }

  function isMyTurn() {
    return state.activeSide === "p";
  }

  function resolveOwnerClashSide(ownerSide = "p") {
    if (!isClashActive()) return null;
    const atkSide = state._activeClash.attackerSide || "p";
    return ownerSide === atkSide ? "atk" : "def";
  }

  function getOwnerClashEffect(card, ownerSide = "p") {
    const role = resolveOwnerClashSide(ownerSide);
    if (!role || !card) return null;
    if (role === "atk" && card.atkEffect) return { side: "atk", amount: Number(card.atkEffect.value) || 0 };
    if (role === "def" && card.defEffect) return { side: "def", amount: Number(card.defEffect.value) || 0 };
    return { side: role, amount: Number(card.comboBonus) || 0 };
  }

  // ส่งการ์ดสายพิเศษ MCVSVG เข้ากอง DIS แยก (ไม่ลงสุสานหลัก)
  function sendToSpecialDis(card, side = "p") {
    state.specialDisCount += 1;
    const entry = {
      disNo: state.specialDisCount,
      side,
      tag: "MCVSVG",
      cardId: (card && card.id) || "",
      cardName: (card && card.name) || "การ์ด MCVSVG",
      card
    };
    state.specialDisList.push(entry);
    return entry;
  }

  /* --- 2) สับเด็ค & จั่วสุ่มตอนเปิดศึก & เก็บคืนตอนจบศึก --- */
  function shuffleDeck(side = "p") {
    const key = side === "o" ? "o" : "p";
    const deck = state.deck[key];
    if (!Array.isArray(deck)) return;
    for (let i = deck.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
  }

  function drawClashRandomForSide(side = "p", maxCount = 2) {
    const key = side === "o" ? "o" : "p";
    const deck = state.deck[key];
    if (!Array.isArray(deck) || !deck.length) return 0;

    let drawn = 0;
    for (let i = 0; i < maxCount && deck.length > 0; i += 1) {
      const c = deck.pop();
      c._isClashDraw = true;
      if (key === "p") {
        state.hand.push(c);
        state._activeClash.clashHandP.push(c);
      } else {
        state._activeClash.clashHandO.push(c);
        if (window.FWAiOpponent && window.FWAiOpponent.state && Array.isArray(window.FWAiOpponent.state.hand)) {
          window.FWAiOpponent.state.hand.push(c);
        }
      }
      drawn += 1;
    }
    return drawn;
  }

  function returnClashCardsToDeck(clash) {
    if (!clash) return;

    if (Array.isArray(clash.clashHandP) && clash.clashHandP.length > 0) {
      clash.clashHandP.forEach((c) => {
        const idx = state.hand.indexOf(c);
        if (idx >= 0) {
          state.hand.splice(idx, 1);
          delete c._isClashDraw;
          state.deck.p.push(c);
        }
      });
      shuffleDeck("p");
    }

    if (Array.isArray(clash.clashHandO) && clash.clashHandO.length > 0) {
      const aiHand =
        window.FWAiOpponent && window.FWAiOpponent.state && Array.isArray(window.FWAiOpponent.state.hand)
          ? window.FWAiOpponent.state.hand
          : null;
      clash.clashHandO.forEach((c) => {
        if (aiHand) {
          const idx = aiHand.indexOf(c);
          if (idx >= 0) {
            aiHand.splice(idx, 1);
            delete c._isClashDraw;
            state.deck.o.push(c);
          }
        }
      });
      shuffleDeck("o");
    }
  }

  /* --- 3) เปิดศึก / เสริมพลัง (ATK, DEF, ทั้งคู่) / ปิดศึก --- */
  function startClash(atkVal, defVal, meta = {}) {
    state._activeClash = {
      active: true,
      attackerSide: meta.attackerSide || state.activeSide || "p",
      atk: Number(atkVal) || 0,
      def: Number(defVal) || 0,
      atkBonus: 0,
      defBonus: 0,
      chain: [],
      clashHandP: [],
      clashHandO: [],
      meta
    };

    const drawCount = Number(meta.drawCount) || 2;
    drawClashRandomForSide("p", drawCount);
    drawClashRandomForSide("o", drawCount);

    engine.showToast(
      `⚔️ เปิดศึกปะทะ! ATK ${state._activeClash.atk} vs DEF ${state._activeClash.def} (ลงได้เฉพาะการ์ด MCVSVG / ➕)`
    );
    engine.render();
    return state._activeClash;
  }

  function addClashBonus(side, amount, card) {
    if (!isClashActive()) {
      engine.showToast("⚠️ การ์ดสายพิเศษ MCVSVG (➕) ใช้ตอนปกติไม่ได้ ต้องรอให้เกิดศึกปะทะก่อน!");
      return false;
    }
    if (card && !hasComboPlus(card)) {
      engine.showToast("⛔ การ์ดนี้ไม่มีเครื่องหมาย ➕ (ไม่ใช่ MCVSVG) ลงในศึกไม่ได้!");
      return false;
    }

    const clash = state._activeClash;
    const bonus = Number(amount) || 0;
    if (side === "both") {
      clash.atkBonus += bonus;
      clash.atk += bonus;
      clash.defBonus += bonus;
      clash.def += bonus;
    } else if (side === "def") {
      clash.defBonus += bonus;
      clash.def += bonus;
    } else {
      clash.atkBonus += bonus;
      clash.atk += bonus;
    }

    clash.chain.push({
      side: side === "both" ? "both" : side === "def" ? "def" : "atk",
      amount: bonus,
      cardId: (card && card.id) || "",
      cardName: (card && card.name) || "การ์ดเสริม +"
    });

    const sideLabel = side === "both" ? "ATK & DEF" : side === "def" ? "DEF" : "ATK";
    engine.showToast(
      `➕ [MCVSVG] เสริมพลัง ${sideLabel} +${bonus} (ไม่นับคอมโบ · รวม: ATK ${clash.atk} vs DEF ${clash.def})`
    );
    engine.render();
    return true;
  }

  // ใช้การ์ด MCVSVG / ➕ จากมือตรง ๆ ระหว่างศึก -> เลือกฝั่งอัตโนมัติตามเจ้าของการ์ด
  function playComboPlusFromHand(card, ownerSide = "p", amount = 0) {
    if (!isClashActive()) {
      engine.showToast("⚠️ การ์ดสายพิเศษ MCVSVG (➕) ใช้ตอนปกติไม่ได้ ต้องรอให้เกิดศึกปะทะก่อน!");
      return false;
    }
    if (!card || !hasComboPlus(card)) {
      engine.showToast("⛔ การ์ดนี้ไม่มีเครื่องหมาย ➕ (ไม่ใช่ MCVSVG) ลงในศึกไม่ได้!");
      return false;
    }

    const eff = getOwnerClashEffect(card, ownerSide);
    const finalSide = eff ? eff.side : "atk";
    const finalAmount = amount || (eff ? eff.amount : 0);

    const ok = addClashBonus(finalSide, finalAmount, card);
    if (!ok) return false;

    const handIdx = state.hand.indexOf(card);
    if (handIdx >= 0) state.hand.splice(handIdx, 1);
    delete card._isClashDraw;

    // ไม่ลงสุสานหลัก — เข้ากอง DIS แยกของ MCVSVG
    const disEntry = sendToSpecialDis(card, ownerSide);
    engine.showToast(`🗂️ MCVSVG บันทึกเข้า DIS แยก #${disEntry.disNo}`);
    engine.render();
    return true;
  }

  function resolveClash() {
    const clash = state._activeClash;
    if (!clash) return null;
    clash.active = false;
    returnClashCardsToDeck(clash);

    const diff = clash.atk - clash.def;
    const result = {
      winner: diff > 0 ? "atk" : diff < 0 ? "def" : "draw",
      atk: clash.atk,
      def: clash.def,
      diff: Math.abs(diff),
      chain: clash.chain,
      meta: clash.meta
    };
    state._activeClash = null;
    engine.showToast("🔄 จบศึกปะทะ — ปลดล็อกช่องสนาม & เก็บการ์ดที่จั่วในศึกคืนเด็คแล้ว!");
    engine.render();
    return result;
  }

  /* --- 4) ตัวดักกฎการวางคว่ำ การลงการ์ด และโควตาคอมโบ --- */
  if (window.FWSetDownSystem && typeof window.FWSetDownSystem.canSetFaceDown === "function") {
    const origCanSet = window.FWSetDownSystem.canSetFaceDown;
    window.FWSetDownSystem.canSetFaceDown = function (card) {
      if (hasComboPlus(card)) return true;
      return origCanSet.call(this, card);
    };
  }

  const origSetFaceDown = engine.setCardFaceDown;
  if (typeof origSetFaceDown === "function") {
    engine.setCardFaceDown = function (slotId, isDown = true, opts = {}) {
      if (!isDown && SUPPORT_SLOTS.includes(slotId) && !opts.force) {
        const c = state.boardCards && state.boardCards[slotId];
        if (hasComboPlus(c) && !isClashActive()) {
          engine.showToast("⚠️ การ์ดสายพิเศษ MCVSVG (➕) หงายได้เฉพาะตอนมีศึกปะทะเท่านั้น!");
          return false;
        }
      }
      if (isDown && SUPPORT_SLOTS.includes(slotId) && !opts.force) {
        if (isClashActive()) {
          engine.showToast("⛔ ระหว่างศึกปะทะ ล็อกช่องคว่ำห้ามคว่ำการ์ด!");
          return false;
        }
        if (!isMyTurn()) {
          engine.showToast("⛔ ห้ามคว่ำหน้าการ์ดซัพพอร์ตนอกเทิร์นตัวเอง!");
          return false;
        }
      }
      return origSetFaceDown.call(this, slotId, isDown, opts);
    };
  }

  const origPlay = engine.playCardToSlot;
  if (typeof origPlay === "function") {
    engine.playCardToSlot = function (card, targetSlotId, chosenSacrifices = null) {
      if (isClashActive()) {
        if (!hasComboPlus(card)) {
          engine.showToast("⛔ การ์ดนี้ไม่มีเครื่องหมาย ➕ (ไม่ใช่ MCVSVG) ลงในศึกไม่ได้!");
          return false;
        }
        if (HERO_5_SLOTS.includes(targetSlotId) || (card && card.category === "hero")) {
          engine.showToast("⛔ ระหว่างศึกปะทะ ล็อกช่องฮีโร่ทั้ง 5 ช่อง ห้ามลงเพิ่ม!");
          return false;
        }
        if (card && card.faceDown && SUPPORT_SLOTS.includes(targetSlotId)) {
          engine.showToast("⛔ ระหว่างศึกปะทะ ล็อกช่องคว่ำ ห้ามลงคว่ำ!");
          return false;
        }
        const supFull = SUPPORT_SLOTS.every((s) => Boolean(state.boardCards[s]));
        if (hasComboPlus(card) && !card.faceDown && supFull) {
          return playComboPlusFromHand(card, "p", Number(card.comboBonus) || 0);
        }
      }

      if (card && card.faceDown && SUPPORT_SLOTS.includes(targetSlotId) && !isMyTurn()) {
        engine.showToast("⛔ ห้ามคว่ำหน้าการ์ดซัพพอร์ตนอกเทิร์นตัวเอง!");
        return false;
      }

      if (hasComboPlus(card) && !card.faceDown && !isClashActive()) {
        engine.showToast("⚠️ การ์ดสายพิเศษ MCVSVG (➕) ใช้ตอนปกติไม่ได้ (ต้องรอมีศึกปะทะ หรือกดวางคว่ำรอไว้ก่อน)");
        return false;
      }

      const beforeCombo = Number(state.quotaUsed.combo) || 0;
      const res = origPlay.call(this, card, targetSlotId, chosenSacrifices);
      if (res && hasComboPlus(card) && state.quotaUsed.combo > beforeCombo) {
        state.quotaUsed.combo = beforeCombo;
        state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;
        engine.render();
      }
      return res;
    };
  }

  const origFlip = engine.toggleSupportFlip;
  if (typeof origFlip === "function") {
    engine.toggleSupportFlip = function (slotId) {
      const card = state.boardCards && state.boardCards[slotId];
      if (!card) return false;

      if (!card.faceDown && SUPPORT_SLOTS.includes(slotId)) {
        if (isClashActive()) {
          engine.showToast("⛔ ระหว่างศึกปะทะ ล็อกช่องคว่ำ ห้ามคว่ำการ์ด!");
          return false;
        }
        if (!isMyTurn()) {
          engine.showToast("⛔ ห้ามคว่ำหน้าการ์ดซัพพอร์ตนอกเทิร์นตัวเอง!");
          return false;
        }
      }

      if (card.faceDown && isClashActive() && !hasComboPlus(card)) {
        engine.showToast("⛔ การ์ดนี้ไม่มีเครื่องหมาย ➕ (ไม่ใช่ MCVSVG) เปิดใช้ในศึกไม่ได้!");
        return false;
      }

      if (card.faceDown && hasComboPlus(card) && !isClashActive()) {
        engine.showToast("⚠️ การ์ดสายพิเศษ MCVSVG (➕) เปิดใช้ได้เฉพาะตอนมีศึกปะทะเท่านั้น!");
        return false;
      }

      const beforeCombo = Number(state.quotaUsed.combo) || 0;
      const res = origFlip.call(this, slotId);
      if (res && hasComboPlus(card) && state.quotaUsed.combo > beforeCombo) {
        state.quotaUsed.combo = beforeCombo;
        state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;
        engine.render();
      }
      return res;
    };
  }

  if (window.FWSetDownSystem && typeof window.FWSetDownSystem.placeSupportFaceDown === "function") {
    const origPlaceDown = window.FWSetDownSystem.placeSupportFaceDown;
    window.FWSetDownSystem.placeSupportFaceDown = function (card, slotId) {
      if (isClashActive()) {
        engine.showToast("⛔ ระหว่างศึกปะทะ ล็อกช่องคว่ำ ห้ามคว่ำการ์ด!");
        return false;
      }
      if (!isMyTurn()) {
        engine.showToast("⛔ ห้ามคว่ำหน้าการ์ดซัพพอร์ตนอกเทิร์นตัวเอง!");
        return false;
      }
      const beforeCombo = Number(state.quotaUsed.combo) || 0;
      const res = origPlaceDown.call(this, card, slotId);
      if (res && hasComboPlus(card) && state.quotaUsed.combo > beforeCombo) {
        state.quotaUsed.combo = beforeCombo;
        state.quota.combo = `${state.quotaUsed.combo}/${state.quotaLimit.combo}`;
        engine.render();
      }
      return res;
    };
  }

  /* --- 5) แปะป้าย ➕ มุมขวาบน และซ่อนระดับ (rank) ของการ์ด MCVSVG --- */
  function renderComboPlusBadges() {
    document.querySelectorAll("#hand .hand-card-box").forEach((box, idx) => {
      const card = state.hand[idx];
      let badge = box.querySelector(".fw-combo-plus-badge");
      if (hasComboPlus(card)) {
        const rankBadge = box.querySelector(".fw-hand-badge");
        if (rankBadge) rankBadge.classList.add("fw-hide-rank");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "fw-combo-plus-badge";
          badge.textContent = "➕";
          badge.style.cssText =
            "position:absolute;top:3px;right:3px;z-index:5;background:rgba(15,23,42,0.92);border:1px solid #facc15;border-radius:4px;font-size:9px;padding:0 3px;line-height:1.3;pointer-events:none;";
          box.appendChild(badge);
        }
      } else if (badge) {
        badge.remove();
      }
    });

    document.querySelectorAll(".slot").forEach((slotEl) => {
      const card = slotEl.id ? state.boardCards[slotEl.id] : null;
      let badge = slotEl.querySelector(".fw-combo-plus-badge");
      if (card && !card.faceDown && hasComboPlus(card)) {
        const rankBadge = slotEl.querySelector(".fw-slot-rank");
        if (rankBadge) rankBadge.remove();
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "fw-combo-plus-badge";
          badge.textContent = "➕";
          badge.style.cssText =
            "position:absolute;top:2px;right:2px;z-index:5;background:rgba(15,23,42,0.92);border:1px solid #facc15;border-radius:4px;font-size:8px;padding:0 2px;line-height:1.25;pointer-events:none;";
          slotEl.appendChild(badge);
        }
      } else if (badge) {
        badge.remove();
      }
    });
  }

  const origRender = engine.render;
  if (typeof origRender === "function") {
    engine.render = function (...args) {
      SUPPORT_SLOTS.forEach((slotId) => {
        const c = state.boardCards && state.boardCards[slotId];
        if (c && !c.faceDown && hasComboPlus(c) && !isClashActive()) {
          c.faceDown = true;
        }
      });
      const res = origRender.apply(this, args);
      renderComboPlusBadges();
      return res;
    };
  }

  window.FWComboPlus = {
    isSpecialMcvsvg,
    hasComboPlus,
    isClashActive,
    resolveOwnerClashSide,
    getOwnerClashEffect,
    sendToSpecialDis,
    startClash,
    drawClashRandomForSide,
    returnClashCardsToDeck,
    addClashBonus,
    playComboPlusFromHand,
    resolveClash,
    renderComboPlusBadges
  };

  renderComboPlusBadges();
})();
/* --- [จบส่วน: [3.8] FW-COMBO-PLUS] --- */

/* [3.9] FW-RESPONSE-WINDOW : ระบบหยุดรอ + ป๊อปอัปสวนกลับสำหรับ PvP (ฉบับเต็ม) */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || !engine.state) return;
  const state = engine.state;

  const TIMERS = {
    ATTACK: 15000,   // โดนประกาศโจมตี: 15 วินาที
    EFFECT: 15000,   // โดนเอฟเฟกต์พุ่งเป้า: 15 วินาที
    CLASH: 10000     // ปะทะศึก MCVSVG / เคาน์เตอร์ชนเคาน์เตอร์: 10 วินาที
  };

  const RANK_ORDER = { N: 1, R: 2, S: 3, SR: 4, SSS: 5 };
  function getRankLevel(rank) {
    return RANK_ORDER[String(rank || "N").toUpperCase()] || 1;
  }

  const HOSTILE_TYPES = new Set([
    "ATTACK", "LP_DAMAGE", "LP_STEAL", "LP_CUT", "SHIELD_BREAK",
    "DESTROY_HERO", "DESTROY_FIELD", "DESTROY_SUPPORT",
    "ATK_DEBUFF", "ATK_STEAL", "CLASH"
  ]);

  let activeResolve = null;
  let activeTimerId = null;

  function isSd1BlockingResponse(attackerSide) {
    const fieldSlot = attackerSide === "p" ? "p-r2-s4" : "o-r2-s0";
    const fieldCard = state.boardCards && state.boardCards[fieldSlot];
    return Boolean(fieldCard && !fieldCard.faceDown && fieldCard.id === "SD1");
  }

  function findValidResponders(defenderSide, triggerInfo) {
    const list = [];
    if (!triggerInfo || !HOSTILE_TYPES.has(triggerInfo.type)) return list;

    const prefix = defenderSide === "p" ? "p-" : "o-";
    const myLp = Number((state.lp && state.lp[defenderSide]) || 0);
    const isClash = triggerInfo.type === "CLASH";
    const isAttack = triggerInfo.type === "ATTACK";
    const srcTag = triggerInfo.tag || "";
    const isMerchant = srcTag === "MC" || String(triggerInfo.sourceId || "").startsWith("MC");
    const isFarmer = srcTag === "FM" || String(triggerInfo.sourceId || "").startsWith("FM");
    const srcRankLv = getRankLevel(triggerInfo.rank);

    const srcText = `${triggerInfo.name || ""} ${triggerInfo.detail || ""}`;
    const isFarmerStealOrCut =
      isFarmer &&
      (triggerInfo.type === "LP_STEAL" ||
        triggerInfo.type === "LP_CUT" ||
        /ขโมย|ตัดเสบียง/.test(srcText));

    Object.keys(state.boardCards || {}).forEach((slotId) => {
      if (!slotId.startsWith(prefix)) return;
      const c = state.boardCards[slotId];
      if (!c || (!c.faceDown && !c.isSetFaceDown)) return;

      const cTag = c.tag || "";
      const cRankLv = getRankLevel(c.rank);

      // ชาวนา (FM) ไม่มีใบสั่งหยุด/ยกเลิกเอฟเฟกต์ใคร
      if (cTag === "FM" || String(c.id || "").startsWith("FM")) return;

      // กติกาเฉพาะเมื่อฝั่งบุกเป็นชาวนา (FM) — เน้น LP อย่างเดียว
      if (isFarmer) {
        // 1) ชาวนาที่ "ไม่มี" คำว่า ขโมย / ตัดเสบียง -> ยกเลิกไม่ได้ ต้องทำลายเท่านั้น
        if (!isFarmerStealOrCut) return;

        // 2) ชาวนาที่ "มี" คำว่า ขโมย / ตัดเสบียง -> ยกเลิกได้ (เฉพาะ MC / JK ที่แรงค์ไม่ต่ำกว่า)
        if (cRankLv < srcRankLv) return;
        if ((cTag === "MC" || cTag === "JK") && (c.canNegate || c.canNegateSteal)) {
          const matchTag = !c.negateTargets || c.negateTargets.includes("FM");
          if (matchTag) list.push({ slotId, card: c });
        }
        return;
      }

      // MC4: เจาะจงยกเลิกการ์ดพ่อค้า (MC) เมื่อจ่าย LP >= 200 ได้
      if (c.id === "MC4") {
        if (isMerchant && myLp >= 200) list.push({ slotId, card: c });
        return;
      }

      // MC3: สวนกลับตอนโดนโจมตีใส่ฮีโร่ (ขโมย 500 ATK)
      if (c.id === "MC3") {
        if (isAttack && triggerInfo.targetSlotId && myLp >= 100) list.push({ slotId, card: c });
        return;
      }

      // การ์ดสาย MC / JK ในอนาคตที่ระบุเจาะจงว่ายกเลิกได้
      if ((cTag === "MC" || cTag === "JK") && c.canNegate) {
        const matchTag = !c.negateTargets || c.negateTargets.includes(srcTag);
        if (matchTag) list.push({ slotId, card: c });
        return;
      }

      // จังหวะปะทะศึก (CLASH): 10 วินาที
      if (isClash && (c.hasPlus || c.id === "VG3" || c.id === "VG4")) {
        list.push({ slotId, card: c });
        return;
      }

      // จังหวะโดนโจมตี (ATTACK): 15 วินาที
      if (isAttack && (c.id === "VG3" || c.id === "VG4")) {
        list.push({ slotId, card: c });
      }
    });

    return list;
  }

  function closeModal(result) {
    if (activeTimerId) {
      clearInterval(activeTimerId);
      activeTimerId = null;
    }
    const old = document.getElementById("fw-response-modal");
    if (old) old.remove();

    if (typeof activeResolve === "function") {
      const done = activeResolve;
      activeResolve = null;
      done(result || { action: "PASS", responder: null });
    }
  }

  function showResponseModal(triggerInfo, responders, durationMs) {
    return new Promise((resolve) => {
      activeResolve = resolve;
      const old = document.getElementById("fw-response-modal");
      if (old) old.remove();

      let remainSec = Math.ceil(durationMs / 1000);
      const modal = document.createElement("div");
      modal.id = "fw-response-modal";
      modal.style.cssText =
        "position:fixed;inset:0;z-index:10050;background:rgba(4,10,20,0.82);display:flex;align-items:center;justify-content:center;padding:14px;";

      const cardsHtml = responders
        .map(
          (r, idx) =>
            `<button type="button" data-idx="${idx}" style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid #f59e0b;background:linear-gradient(180deg,#451a03,#271002);color:#fde68a;font-size:13px;font-weight:700;cursor:pointer;text-align:left;">
              ⚡ เปิดสวนกลับ: ${r.card.name || r.card.id}
            </button>`
        )
        .join("");

      modal.innerHTML = `
        <div style="width:100%;max-width:340px;background:#0f1b2d;border:1.5px solid #38bdf8;border-radius:12px;padding:14px;color:#f8fafc;box-shadow:0 16px 40px rgba(0,0,0,0.75);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:13px;font-weight:700;color:#7dd3fc;">
              ${triggerInfo.type === "CLASH" ? "⚔️ ปะทะศึก! เลือกเปิดสวน" : "⚠️ ฝ่ายตรงข้ามกำลังใช้การกระทำ"}
            </span>
            <span id="fw-resp-timer" style="background:#1e293b;border:1px solid #f59e0b;color:#fde68a;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:800;">
              ${remainSec} วิ
            </span>
          </div>
          <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:4px;">
            ${triggerInfo.name || "การ์ดฝ่ายตรงข้าม"}
          </div>
          <div style="font-size:12px;color:#cbd5e1;line-height:1.45;background:rgba(15,35,58,0.75);padding:8px 10px;border-radius:8px;margin-bottom:10px;">
            ${triggerInfo.detail || "คุณสามารถเปิดการ์ดคว่ำที่เข้าเงื่อนไขเพื่อสวนกลับได้"}
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
            ${cardsHtml}
          </div>
          <button id="fw-resp-pass" type="button" style="width:100%;padding:7px 10px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-size:12px;font-weight:700;cursor:pointer;">
            ปล่อยผ่าน
          </button>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelectorAll("button[data-idx]").forEach((btn) => {
        btn.onclick = () => {
          const idx = Number(btn.getAttribute("data-idx"));
          closeModal({ action: "COUNTER", responder: responders[idx] || null });
        };
      });

      modal.querySelector("#fw-resp-pass").onclick = () => {
        closeModal({ action: "PASS", responder: null });
      };

      const timerEl = modal.querySelector("#fw-resp-timer");
      activeTimerId = setInterval(() => {
        remainSec -= 1;
        if (timerEl) timerEl.textContent = `${Math.max(0, remainSec)} วิ`;
        if (remainSec <= 0) closeModal({ action: "TIMEOUT", responder: null });
      }, 1000);
    });
  }

  async function requestResponse(triggerInfo) {
    if (!triggerInfo || !HOSTILE_TYPES.has(triggerInfo.type)) {
      return { action: "SKIP", responder: null };
    }

    const attackerSide = triggerInfo.attackerSide || state.activeSide || "p";
    const defenderSide = attackerSide === "p" ? "o" : "p";

    if (isSd1BlockingResponse(attackerSide)) {
      return { action: "BLOCKED_BY_SD1", responder: null };
    }

    const responders = findValidResponders(defenderSide, triggerInfo);
    if (!responders.length) {
      return { action: "NO_RESPONDER", responder: null };
    }

    const durationMs =
      triggerInfo.type === "CLASH"
        ? TIMERS.CLASH
        : triggerInfo.type === "ATTACK"
        ? TIMERS.ATTACK
        : TIMERS.EFFECT;

    if (typeof window.FWResponseWindow.onSendRemote === "function" && defenderSide === "o") {
      return window.FWResponseWindow.onSendRemote(triggerInfo, responders, durationMs);
    }

    return showResponseModal(triggerInfo, responders, durationMs);
  }

  window.FWResponseWindow = {
    TIMERS,
    HOSTILE_TYPES,
    requestResponse,
    findValidResponders,
    closeModal,
    onSendRemote: null
  };
})();
/* --- [จบส่วน: [3.9] FW-RESPONSE-WINDOW] --- */

/* --- [เริ่มส่วน: [3.10] FW-GAME-OVER : ระบบตัดสินแพ้-ชนะ (LP เหลือ 0 / หมดเวลา 20 นาที)] --- */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || engine._fwGameOverInstalled) return;
  engine._fwGameOverInstalled = true;

  const state = engine.state;

  function resetMatchDirect() {
    const ov = document.getElementById("fwGameOverOverlay");
    if (ov) ov.remove();

    // เก็บการ์ดบนสนาม มือ และสุสานกลับเข้าเด็ค
    Object.keys(state.boardCards || {}).forEach((slotId) => {
      const c = state.boardCards[slotId];
      if (c) {
        delete c.faceDown;
        delete c.isSetFaceDown;
        delete c._locks;
        delete c._atkMods;
        if (slotId.startsWith("o-")) state.deck.o.push(c);
        else state.deck.p.push(c);
        state.boardCards[slotId] = null;
      }
    });
    while (state.hand.length > 0) state.deck.p.push(state.hand.pop());
    while (state.graveyard.p.length > 0) state.deck.p.push(state.graveyard.p.pop());
    while (state.graveyard.o.length > 0) state.deck.o.push(state.graveyard.o.pop());

    // รีเซ็ตค่าเริ่มต้นทั้งหมด
    state.lp.p = 30000;
    state.lp.o = 30000;
    state.shield.p = { val: 0, max: 5, reserve: 0 };
    state.shield.o = { val: 0, max: 5, reserve: 0 };
    state.turn = 1;
    state.activeSide = "p";
    state.matchSec = 1200;
    state.turnSec = 150;
    state.manualDrawLeft = 0;
    state.isDrawingAnim = false;
    state.quotaUsed = { hero: 0, sup: 0, combo: 0 };
    state.quota = { hero: "0/4", sup: "0/4", combo: "0/6" };
    state.attackQuota = { "p-r1-s0": 1, "p-r1-s1": 1 };
    state.swapFrom = null;
    state.selectionMode = null;
    state.gameOver = false;
    state.paused = false;

    // สับเด็คใหม่แล้วเริ่มจั่วเทิร์น 1
    engine.setDeck(state.deck.p, "p", true);
    engine.setDeck(state.deck.o, "o", true);
    engine.render();
    if (state.deck.p.length > 0) engine.startPlayerTurnDraw();
  }

  setInterval(() => {
    if (!state || state.gameOver || !state.lp) return;
    const pLp = Number(state.lp.p) || 0;
    const oLp = Number(state.lp.o) || 0;

    let result = null;
    let sub = "LP เหลือ 0";

    if (pLp <= 0 && oLp <= 0) result = "DRAW";
    else if (oLp <= 0) result = "WIN";
    else if (pLp <= 0) result = "LOSE";
    else if (Number(state.matchSec) <= 0) {
      sub = "หมดเวลาการแข่งขัน";
      result = pLp > oLp ? "WIN" : oLp > pLp ? "LOSE" : "DRAW";
    }

    if (!result) return;

    state.gameOver = true;
    state.paused = true;

    const title = result === "WIN" ? "ชนะ!" : result === "LOSE" ? "แพ้!" : "เสมอ!";
    const color = result === "WIN" ? "#00e5ff" : result === "LOSE" ? "#ff4d6d" : "#ffd166";

    let ov = document.getElementById("fwGameOverOverlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "fwGameOverOverlay";
      ov.style.cssText =
        "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.82);" +
        "display:flex;align-items:center;justify-content:center;padding:20px;";
      document.body.appendChild(ov);
    }

    ov.innerHTML = `
      <div style="background:#111827;border:2px solid ${color};border-radius:16px;padding:24px 28px;text-align:center;max-width:320px;width:100%;color:#fff;box-shadow:0 0 24px ${color}55;">
        <div style="font-size:32px;font-weight:800;color:${color};margin-bottom:6px;">${title}</div>
        <div style="font-size:14px;color:#cbd5e1;margin-bottom:14px;">${sub}</div>
        <div style="font-size:15px;margin-bottom:20px;">
          ฝั่งเรา: <b>${pLp.toLocaleString()} LP</b><br>
          ศัตรู: <b>${oLp.toLocaleString()} LP</b>
        </div>
        <button id="fwBtnPlayAgain" type="button" style="background:${color};color:#000;border:none;border-radius:10px;padding:10px 24px;font-size:16px;font-weight:700;cursor:pointer;width:100%;">เล่นใหม่</button>
      </div>
    `;

    const btn = document.getElementById("fwBtnPlayAgain");
    if (btn) btn.onclick = resetMatchDirect;
  }, 300);
})();
/* --- [จบส่วน: [3.10] FW-GAME-OVER] --- */

/* --- [เริ่มส่วน: [3.11] FW-LOCK-SKIP-TURN : ล็อกปุ่มห้ามกดข้ามเทิร์นศัตรูสำหรับ PvP] --- */
(function () {
  "use strict";

  const engine = window.FWEngine;
  if (!engine || engine._fwLockSkipInstalled) return;
  engine._fwLockSkipInstalled = true;

  function lockEnemyTurnBtn() {
    const btn = document.getElementById("btnEndTurn");
    if (!btn) return;
    if (engine.state.activeSide !== "p") {
      if (btn.textContent !== "เทิร์นศัตรู...") btn.textContent = "เทิร์นศัตรู...";
      btn.disabled = true;
      btn.style.opacity = "0.45";
      btn.style.cursor = "not-allowed";
      btn.onclick = null;
    } else {
      btn.style.cursor = "pointer";
    }
  }

  // ดักจับทุกครั้งที่แถบ #mid เปลี่ยนค่า (ไม่ว่าจะเรียกจากข้างในหรือข้างนอก)
  const midEl = document.getElementById("mid");
  if (midEl) {
    new MutationObserver(lockEnemyTurnBtn).observe(midEl, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  // กันเหนียวชั้นที่ 2: ดักคลิกปุ่มตั้งแต่ก่อนทำงานถ้าไม่ใช่เทิร์นเรา
  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "btnEndTurn" && engine.state.activeSide !== "p") {
      e.stopImmediatePropagation();
      e.preventDefault();
      lockEnemyTurnBtn();
    }
  }, true);

  setInterval(lockEnemyTurnBtn, 250);
  lockEnemyTurnBtn();
})();
/* --- [จบส่วน: [3.11] FW-LOCK-SKIP-TURN] --- */
