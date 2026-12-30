/* [4] FW-CARD-DB : คลังการ์ดจริง */
(function () {
  "use strict";

  // ลิงก์หลักผ่าน jsDelivr CDN (ดึงจากเซิร์ฟเวอร์ใกล้ไทย โหลดไวขึ้น)
  const IMG_BASE = "https://cdn.jsdelivr.net/gh/Daemonminwar/-firewall-card-battle@main/";
  const img = (file) => IMG_BASE + file + ".webp";

  const BACK_IMG = {
    p: img("BLUECARD"), // หลังการ์ดฝั่งเรา (สีน้ำเงิน)
    o: img("REDCARD")   // หลังการ์ดฝั่งศัตรู (สีแดง)
  };

  // --- ส่วนที่เหลือของ [4] เหมือนเดิมทุกบรรทัด ---

  const HERO_5_SLOTS = ["p-r1-s0", "p-r1-s1", "p-r2-s1", "p-r2-s2", "p-r2-s3"];
  const ENEMY_HERO_SLOTS = [
    "o-r1-s0",
    "o-r1-s1",
    "o-r2-s1",
    "o-r2-s2",
    "o-r2-s3"
  ];
  
  /* --- [เริ่มฟังก์ชัน: makeCardArt] --- */
  function makeCardArt(ctx) {
    const card = ctx.card;
    const side = ctx.slotId && ctx.slotId.startsWith("o-") ? "o" : "p";
    const wrap = document.createElement("div");
    wrap.style.cssText =
      "position:relative;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;overflow:hidden;border-radius:4px;";

    // ใส่สีกรอบแสงตามระดับการ์ด (หงายหน้า หรือเป็นฝั่งเราเท่านั้น)
    const r = String(card.rank || "").toUpperCase();
    if (r && (!card.faceDown || side === "p")) {
      wrap.classList.add(`fw-rank-${r}`);
    }

    const imgUrl = card.faceDown ? BACK_IMG[side] : card.img;
    if (imgUrl) {
      const img = document.createElement("img");
      img.src = imgUrl;
      img.alt = card.faceDown ? "คว่ำหน้า" : card.name || "";
      img.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;";
      wrap.appendChild(img);
    }

    const overlay = document.createElement("div");
    overlay.style.cssText =
      "position:relative;z-index:1;width:100%;background:rgba(8,16,28,0.78);color:#e6f3fb;font-size:9px;line-height:1.15;padding:1px 2px;text-align:center;";

    if (card.faceDown) {
      // คว่ำหน้า: ฝั่งเราเห็นชื่อ / ฝั่งตรงข้ามเห็นแค่ "คว่ำหน้า"
      overlay.textContent = side === "p" ? card.name : "คว่ำหน้า";
    } else if (card.atk !== undefined) {
      // ลงสนามแล้ว: ซ่อนชื่อ เหลือแค่เลข ATK
      overlay.textContent = card.atk;
    } else {
      // ซัพพอร์ต/ฟิลด์ที่หงายอยู่: ซ่อนแถบชื่อ ไม่บังรูป
      overlay.style.display = "none";
    }

    wrap.appendChild(overlay);
    return wrap;
  }
  /* --- [จบฟังก์ชัน: makeCardArt] --- */


  const hasTag = (c, tag) =>
    Boolean(
      c &&
        (c.tag === tag ||
          (window.FWDisMeta && window.FWDisMeta.extractCodeTag(c) === tag) ||
          String(c.dis || "")
            .toUpperCase()
            .endsWith(`-${tag}`))
    );

  /* --- [เริ่มฟังก์ชัน: getMyFaceUpByTag] --- */
  function getMyFaceUpByTag(state, tag) {
    return HERO_5_SLOTS.filter((slotId) => {
      const c = state.boardCards[slotId];
      return c && !c.faceDown && hasTag(c, tag);
    });
  }
  /* --- [จบฟังก์ชัน: getMyFaceUpByTag] --- */

  /* --- [เริ่มฟังก์ชัน: getEnemySlots] --- */
  function getEnemySlots(state, predicate) {
    return Object.keys(state.boardCards).filter((slotId) => {
      if (!slotId.startsWith("o-")) return false;
      const c = state.boardCards[slotId];
      return c && predicate(c, slotId);
    });
  }
  /* --- [จบฟังก์ชัน: getEnemySlots] --- */

  /* --- [เริ่มฟังก์ชัน: canTriggerDisEffect] --- */
  function canTriggerDisEffect(state, card) {
    if (!card || !card.dis) return true;
    const isHero = card.category === "hero";
    const isInfinite = Boolean(card.isInfinite || card.hasInfinity);
    if (!isHero && !isInfinite) return true;

    const maxLimit = isInfinite ? 1 : 2;
    state._disEffectUsed = state._disEffectUsed || {};
    const key = `${state.turn}_${card.dis}`;
    const usedUids = state._disEffectUsed[key] || [];
    if (usedUids.includes(card._uid)) return true;
    if (usedUids.length >= maxLimit) return false;
    usedUids.push(card._uid);
    state._disEffectUsed[key] = usedUids;
    return true;
  }
  /* --- [จบฟังก์ชัน: canTriggerDisEffect] --- */

  /* --- [เริ่มฟังก์ชัน: openGravePicker] --- */
  function openGravePicker(title, candidates, onPick) {
    let modal = document.getElementById("fw-gy-picker");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "fw-gy-picker";
      modal.style.cssText =
        "position:fixed;inset:0;z-index:10030;background:rgba(4,10,20,0.88);display:flex;align-items:center;justify-content:center;padding:14px;";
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
    head.innerHTML = `<span>${title}</span>`;
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    closeBtn.style.cssText =
      "background:none;border:none;color:#fca5a5;font-size:15px;cursor:pointer;font-weight:700;";
    closeBtn.onclick = () => modal.remove();
    head.appendChild(closeBtn);

    const grid = document.createElement("div");
    grid.style.cssText =
      "padding:10px;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;";

    candidates.forEach(({ card, gyIndex }) => {
      const item = document.createElement("button");
      item.type = "button";
      item.style.cssText =
        "position:relative;display:flex;flex-direction:column;align-items:center;background:#162a45;border:1px solid #38bdf8;border-radius:8px;padding:4px;color:#fff;cursor:pointer;overflow:hidden;";
      item.innerHTML = `
        <div style="position:relative;width:100%;aspect-ratio:3/4;background:#07101c;border-radius:5px;overflow:hidden;">
          <img src="${
            card.img || ""
          }" style="width:100%;height:100%;object-fit:cover;display:block;">   
        </div>
        <div style="font-size:10px;font-weight:700;margin-top:4px;text-align:center;line-height:1.2;">${
          card.name
        }</div>
        <div style="font-size:9px;color:#facc15;">${card.rank || ""} • ATK ${
        card.atk || 0
      }</div>
      `;
      item.onclick = () => {
        modal.remove();
        onPick(gyIndex);
      };
      grid.appendChild(item);
    });

    box.append(head, grid);
    modal.appendChild(box);
    modal.onclick = () => modal.remove();
  }
  /* --- [จบฟังก์ชัน: openGravePicker] --- */

  const CARD_DEFINITIONS = {
    /* --- [เริ่มการ์ด: KG1] --- */
    KG1: {
      id: "KG1",
      tag: "KG",
      dis: "DIS-0000-0000000-0001-KG",
      code: "KG1",
      name: "อัศวินเอสน้อย",
      nameEn: "Young Ace Knight",
      category: "hero",
      rank: "N",
      atk: 300,
      img: img("KG1"),
      ef: "ไม่มีเอฟเฟกต์",
      efEn: "No effect."
    },
    /* --- [จบการ์ด: KG1] --- */

    /* --- [เริ่มการ์ด: KG2] --- */
    KG2: {
      id: "KG2",
      tag: "KG",
      dis: "DIS-0000-0000000-0002-KG",
      code: "KG2",
      name: "อัศวินเอสระดับสูง",
      nameEn: "High Ace Knight",
      category: "hero",
      rank: "SR",
      atk: 2500,
      img: img("KG2"),
      ef: "เมื่อช่องสังเวยเรามีอัศวิน (KG) 2 ตัวขึ้นไป ทำลายการ์ดพ่อค้า (MC) ฝั่งตรงข้ามที่หงายอยู่หรือใช้งานตอนนั้น 1 ใบอัตโนมัติ (จำกัด 1 ใบต่อเทิร์นตรงข้าม)",
      efEn: "While you have 2+ Knights (KG) in your Sacrifice zone, automatically destroy the first face-up or activated enemy Merchant (MC) card each opponent turn (limit 1 per turn).",
      autoEffect: true,
      hasManualEffect: false,
      checkSacrificeKnights(state) {
        const sacSlots = ["p-r2-s1", "p-r2-s2", "p-r2-s3"];
        const board = (state && state.boardCards) || {};
        return sacSlots.filter((s) => {
          const c = board[s];
          return c && !c.faceDown && hasTag(c, "KG");
        }).length;
      },
      tryAutoDestroyMerchant(ctx) {
        const card = ctx && ctx.card;
        const st = ctx && ctx.state;
        const eng = (ctx && ctx.engine) || window.FWEngine;
        if (!card || !st || !eng || card.faceDown) return false;

        // ทำงานเฉพาะในเทิร์นของฝ่ายตรงข้าม (ถ้าต้องการให้ทำลายได้ทั้ง 2 เทิร์น ให้ลบบรรทัดนี้)
        if (st.activeSide !== "o") return false;

        // จำกัด 1 ใบต่อเทิร์นของฝ่ายตรงข้าม
        if (card._kg2DestroyedTurn === st.turn) return false;

        // เงื่อนไข: ช่องสังเวยฝั่งเราต้องมีอัศวิน (KG) ที่หงายอยู่อย่างน้อย 2 ใบ
        if (this.checkSacrificeKnights(st) < 2) return false;

        // เป้าหมาย: การ์ดพ่อค้า (MC) ฝั่งตรงข้ามที่หงายอยู่เท่านั้น (!c.faceDown)
        const targets = getEnemySlots(
          st,
          (c) => !c.faceDown && hasTag(c, "MC")
        );
        if (!targets.length) return false;

        const targetSlot = targets[0];
        const targetCard = st.boardCards[targetSlot];
        eng.destroyCardAtSlot(targetSlot, "KG2_AUTO_MC");
        card._kg2DestroyedTurn = st.turn;

        if (typeof ctx.showToast === "function") {
          ctx.showToast(
            `⚔️ อัศวินเอสระดับสูง: ทำลาย "${
              targetCard ? targetCard.name : "การ์ดพ่อค้า"
            }" (1/1 เทิร์นนี้)`
          );
        }
        return true;
      },
      onPlay(ctx) {
        this.tryAutoDestroyMerchant(ctx);
      },
      onBoardChange(ctx) {
        this.tryAutoDestroyMerchant(ctx);
      },
      onTurnEnd() {
        // ตัวแปร _kg2DestroyedTurn เทียบกับ st.turn อยู่แล้ว พอขึ้นเทิร์นใหม่จึงรีเซ็ตอัตโนมัติ
      }
    },
    /* --- [จบการ์ด: KG2] --- */

    /* --- [เริ่มการ์ด: KG3] --- */
    KG3: {
      id: "KG3",
      tag: "KG",
      dis: "DIS-0000-0000000-0003-KG",
      code: "KG3",
      name: "อัศวินเอสระดับกลาง",
      nameEn: "Mid Ace Knight",
      category: "hero",
      rank: "R",
      atk: 900,
      img: img("KG3"),
      ef: "ไม่มีเอฟเฟกต์",
      efEn: "No effect."
    },
    /* --- [จบการ์ด: KG3] --- */

    /* --- [เริ่มการ์ด: KG4] --- */
    KG4: {
      id: "KG4",
      tag: "KG",
      dis: "DIS-0000-0000000-0004-KG",
      code: "KG4",
      name: "อัศวินเอสเลื่อนขั้นสูง",
      nameEn: "Promoted Ace Knight",
      category: "hero",
      rank: "S",
      atk: 2000,
      img: img("KG4"),
      ef: "สามารถเลือกนำอัศวิน (KG) ระดับ R ในสุสานกลับมาในสนามได้ 1 ใบ (ใช้ครั้งเดียว)",
      efEn: "Once per card: Choose and revive 1 Rank R Knight (KG) from your graveyard to the field.",
      hasManualEffect: true,
      onUse(ctx) {
        if (ctx.card._usedReviveR) {
          ctx.showToast("⚠️ ใช้เอฟเฟกต์นี้ไปแล้ว");
          return;
        }
        const emptySlot = HERO_5_SLOTS.find((s) => !ctx.state.boardCards[s]);
        if (!emptySlot) {
          ctx.showToast("⚠️ ไม่มีช่องว่างบนสนามสำหรับชุบ KG ระดับ R");
          return;
        }
        const gy = ctx.state.graveyard.p;
        const candidates = [];
        gy.forEach((c, idx) => {
          if (hasTag(c, "KG") && String(c.rank || "").toUpperCase() === "R") {
            candidates.push({ card: c, gyIndex: idx });
          }
        });
        if (!candidates.length) {
          ctx.showToast("⚠️ ไม่มีอัศวิน (KG) ระดับ R ในสุสาน");
          return;
        }
        openGravePicker(
          "✨ เลือกชุบอัศวิน (KG) ระดับ R จากสุสาน",
          candidates,
          (pickedIdx) => {
            if (!canTriggerDisEffect(ctx.state, ctx.card)) {
              ctx.showToast("⚠️ ใช้เอฟเฟกต์การ์ดรหัสนี้ครบ 2 ตัวแล้ว");
              return;
            }
            const targetSlot = HERO_5_SLOTS.find((s) => !ctx.state.boardCards[s]);
            if (!targetSlot) {
              ctx.showToast("⚠️ ไม่มีช่องว่างบนสนามสำหรับชุบ KG ระดับ R");
              return;
            }
            const revived = gy.splice(pickedIdx, 1)[0];
            if (!revived) return;
            revived.faceDown = false;
            ctx.state.boardCards[targetSlot] = revived;
            ctx.card._usedReviveR = true;
            ctx.showToast(`✨ ชุบ ${revived.name} ลงสนาม!`);
            ctx.render();
          }
        );
      }
    },
    /* --- [จบการ์ด: KG4] --- */

    /* --- [เริ่มการ์ด: SD6] --- */
    SD6: {
      id: "SD6",
      tag: "SD",
      dis: "DIS-0000-0000000-0006-SD",
      code: "SD6",
      name: "อาณาจักรอัศวินอัลบา",
      nameEn: "Alba's Knight Kingdom",
      category: "field",
      img: img("SD6"),
      ef: "เหล่านักรบ(อัศวิน)ลงสุสานจะเพิ่มพลังโจมตีให้อัลบา +50 นับในสุสานทุกครั้งที่เทิร์นเรา ทำลายโล่ LP ตรงข้าม 1 โล่ทุกเทิร์นของเรา (ถ้าไม่มีโล่ เอฟเฟกต์นี้ไม่ทำงาน)",
      efEn: "Reset previous Field buff and recount Knights (KG) in your graveyard every time during your turn, granting Alba heroes +50 ATK each. Destroy 1 enemy LP Shield every turn of yours (does nothing if opponent has no shields).",
      autoEffect: true,
      albaIds: ["KG6", "KG8", "KG9", "KG10", "KG11"],
      isAlba(card) {
        if (!card) return false;
        const codeId = card.id || card.code || "";
        if (codeId === "KG12") return false;
        return this.albaIds.includes(codeId);
      },
      resetAlbaBuffs(ctx) {
        let reverted = 0;
        const board = (ctx && ctx.state && ctx.state.boardCards) || {};
        HERO_5_SLOTS.forEach((slotId) => {
          const card = board[slotId];
          if (card && card._sd6ActiveBonus) {
            card.atk = Math.max(
              0,
              (Number(card.atk) || 0) - Number(card._sd6ActiveBonus)
            );
            delete card._sd6ActiveBonus;
            reverted += 1;
          }
        });
        return reverted;
      },
      ensureGraveWatcher() {
        if (window._sd6GraveWatcherInstalled) return;
        window._sd6GraveWatcherInstalled = true;
        const self = this;
        const checkAndRevert = () => {
          const eng = window.FWEngine;
          if (!eng || !eng.state || !eng.state.boardCards) return;
          const fieldCard = eng.state.boardCards["p-r2-s4"];
          if (!fieldCard || fieldCard.id !== "SD6" || fieldCard.faceDown) {
            const reverted = self.resetAlbaBuffs({ state: eng.state });
            if (reverted > 0) {
              eng.showToast(
                `💔 อาณาจักรอัศวินอัลบาลงสุสาน: คืนค่า ATK อัลบา (${reverted} ใบ)`
              );
              eng.render();
            }
          }
        };
        const prevPlayed = window.onFirewallCardPlayed;
        window.onFirewallCardPlayed = function (card, slotId) {
          if (typeof prevPlayed === "function") prevPlayed(card, slotId);
          checkAndRevert();
        };
      },
      recountAndApplyAlbaBuff(ctx, announce = true) {
        // รีเซ็ตบัฟเก่าออกก่อนเสมอ เพื่อไม่ให้พลังทบซ้อน
        this.resetAlbaBuffs(ctx);
        const fieldCard =
          ctx &&
          ctx.state &&
          ctx.state.boardCards &&
          ctx.state.boardCards["p-r2-s4"];
        if (!fieldCard || fieldCard.id !== "SD6" || fieldCard.faceDown) return;

        const gy =
          (ctx && ctx.state && ctx.state.graveyard && ctx.state.graveyard.p) ||
          [];
        const gyKnights = gy.filter((c) => hasTag(c, "KG")).length;
        const nextBonus = gyKnights * 50;
        let buffedCount = 0;

        if (nextBonus > 0) {
          getMyFaceUpByTag(ctx.state, "KG").forEach((slotId) => {
            const card = ctx.state.boardCards[slotId];
            if (!card || !this.isAlba(card)) return;
            card.atk = (Number(card.atk) || 0) + nextBonus;
            card._sd6ActiveBonus = nextBonus;
            buffedCount += 1;
          });
        }

        if (announce && buffedCount > 0 && typeof ctx.showToast === "function") {
          ctx.showToast(
            `🏰 อาณาจักรอัศวินอัลบา: นับสุสาน KG ${gyKnights} ใบ → บัฟอัลบา +${nextBonus} ATK (${buffedCount} ใบ)`
          );
        }
      },
      tryBreakEnemyShield(ctx) {
        const eng = (ctx && ctx.engine) || window.FWEngine;
        const st = (ctx && ctx.state) || (eng && eng.state);
        const fieldCard = st && st.boardCards && st.boardCards["p-r2-s4"];
        if (!fieldCard || fieldCard.id !== "SD6" || fieldCard.faceDown) return;
        if (!eng || !st || !st.shield || !st.shield.o) return;

        // จำกัด 1 ครั้งต่อเทิร์นของเรา
        if (fieldCard._sd6ShieldTurn === st.turn) return;

        const enemyShieldTotal =
          (Number(st.shield.o.val) || 0) + (Number(st.shield.o.reserve) || 0);
        if (enemyShieldTotal <= 0) return; // ไม่มีโล่ เอฟเฟกต์ไม่ทำงาน

        const removed =
          typeof eng.useShield === "function" ? eng.useShield("o", 1) : 0;
        if (removed > 0) {
          fieldCard._sd6ShieldTurn = st.turn;
          if (typeof ctx.showToast === "function") {
            ctx.showToast(
              `🏰 อาณาจักรอัศวินอัลบา: ทำลายโล่ LP ศัตรู -${removed} โล่!`
            );
          }
        }
      },
      onPlay(ctx) {
        this.ensureGraveWatcher();
        this.recountAndApplyAlbaBuff(ctx, true);
        if (ctx.state && ctx.state.activeSide === "p") {
          this.tryBreakEnemyShield(ctx);
        }
      },
      onBoardChange(ctx) {
        this.recountAndApplyAlbaBuff(ctx, false);
      },
      onTurnEnd(ctx) {
        if (!ctx.info || ctx.info.activeSide !== "p") return;
        this.recountAndApplyAlbaBuff(ctx, true);
        this.tryBreakEnemyShield(ctx);
      },
      onDestroy(ctx) {
        const reverted = this.resetAlbaBuffs(ctx);
        if (reverted > 0 && typeof ctx.showToast === "function") {
          ctx.showToast(
            `💔 อาณาจักรอัศวินอัลบาถูกทำลาย: คืนค่า ATK อัลบา (${reverted} ใบ)`
          );
        }
      }
    },
    /* --- [จบการ์ด: SD6] --- */

    /* --- [เริ่มการ์ด: KG5] --- */
    KG5: {
      id: "KG5",
      tag: "KG",
      dis: "DIS-0000-0000000-0005-KG",
      code: "KG5",
      name: "อัศวินวีรบุรุษเอส",
      nameEn: "Heroic Ace Knight",
      category: "hero",
      rank: "SSS",
      atk: 3400,
      img: img("KG5"),
      ef: "1) อยู่ตัวเดียวทำลาย MC หงาย 1 ใบ 2) มี KG 3 ตัวกัน JK ศัตรู 3) มี KG 2 ตัวทำลาย VG ศัตรู 1 ใบ",
      efEn: "1) Alone: Destroy 1 face-up enemy Merchant. 2) 3+ Knights: Negate enemy Joker. 3) 2 Knights: Destroy 1 enemy Villager.",
      autoEffect: true,
      syncJokerBlock(ctx, count) {
        const st = ctx && ctx.state;
        if (!st) return;
        const shouldBlock = count >= 3;
        if (window.FWBlockHelper && typeof window.FWBlockHelper.setTagBlocked === "function") {
          window.FWBlockHelper.setTagBlocked(st, "JK", shouldBlock);
        } else {
          st._kg5BlockJoker = shouldBlock;
        }
      },
      onPlay(ctx) {
        this.onBoardChange(ctx);
      },
      onBoardChange(ctx) {
        if (!canTriggerDisEffect(ctx.state, ctx.card)) return;
        const count = getMyFaceUpByTag(ctx.state, "KG").length;

        // อัปเดตสถานะล็อก JK (มี KG 3 ตัวขึ้นไป = ล็อก JK + ขึ้น 🚫)
        this.syncJokerBlock(ctx, count);

        if (count === 1 && ctx.card._kg5LastCount !== 1) {
          const mcSlots = getEnemySlots(
            ctx.state,
            (c) => !c.faceDown && hasTag(c, "MC")
          );
          if (mcSlots.length) {
            ctx.engine.destroyCardAtSlot(mcSlots[0], "KG5_SOLO_MC");
            ctx.showToast("💥 วีรบุรุษเอส (อยู่ตัวเดียว): ทำลาย MC หงาย 1 ใบ!");
          }
        } else if (count === 2 && ctx.card._kg5LastCount !== 2) {
          const vgSlots = getEnemySlots(ctx.state, (c) => hasTag(c, "VG"));
          if (vgSlots.length) {
            ctx.engine.destroyCardAtSlot(vgSlots[0], "KG5_DUO_VG");
            ctx.showToast("💥 วีรบุรุษเอส (เหลือ 2 KG): ทำลาย VG ศัตรู 1 ใบ!");
          }
        }
        ctx.card._kg5LastCount = count;
      },
      onDestroy(ctx) {
        // เมื่อ KG5 ออกจากสนาม ปลดล็อก JK คืน
        this.syncJokerBlock(ctx, 0);
      }
    },
    /* --- [จบการ์ด: KG5] --- */
    
    /* --- [เริ่มการ์ด: KG6] --- */
    KG6: {
      id: "KG6",
      tag: "KG",
      dis: "DIS-0000-0000000-0006-KG",
      code: "KG6",
      name: "อัศวินอัลบา",
      nameEn: "Alba the Knight",
      category: "hero",
      rank: "SSS",
      atk: 3600,
      img: img("KG6"),
      ef: "1) เมื่ออยู่ในสนาม (กรณีไม่มีอัศวินอื่นในสนาม) นับอัศวินในสุสาน +100 ATK ต่อใบ (1 ครั้ง) 2) มีอัศวินในสนาม 3 ใบขึ้นไป สะท้อนเอฟเฟกต์ทุกเทิร์นเมื่อฝั่งเราถูกเอฟเฟกต์กระทำ (LP / โล่ LP / โซนซัพ / โซนฮีโร่) ยกเว้นการ์ดทำลายฟิลด์และการโจมตีธรรมดา",
      efEn: "1) While on the field (if no other Knight is on your field), gain +100 ATK per Knight in your graveyard (Once). 2) While you control 3+ Knights, reflect enemy card effects targeting your side (LP, LP Shield, Support zone, or Hero zone). Does NOT reflect Field destruction or normal attacks.",
      autoEffect: true,
      reflectTargets: ["lp", "shield", "support", "hero"],
      excludedTargets: ["field"],
      checkConditionAndApply(ctx) {
        const card = ctx && ctx.card;
        if (!card || card._kg6SummonUsed) return false;

        const heroSlots = [
          "p-r1-s0",
          "p-r1-s1",
          "p-r2-s1",
          "p-r2-s2",
          "p-r2-s3"
        ];
        const board = (ctx.state && ctx.state.boardCards) || {};
        const mySlot = heroSlots.find((slotId) => board[slotId] === card);
        if (!mySlot) return false;

        const hasOtherKnight = heroSlots.some((slotId) => {
          if (slotId === mySlot) return false;
          const c = board[slotId];
          return Boolean(c && !c.faceDown && c.tag === "KG");
        });
        if (hasOtherKnight) return false;

        const gy =
          (ctx.state && ctx.state.graveyard && ctx.state.graveyard.p) || [];
        const gyKnights = gy.filter((c) => c && c.tag === "KG").length;
        const bonus = gyKnights * 100;

        card.atk = Number(card.atk || 0) + bonus;
        card._kg6SummonUsed = true;

        if (ctx.showToast) {
          ctx.showToast(
            `⚔️ อัศวินอัลบา: นับ KG ในสุสาน ${gyKnights} ใบ → +${bonus} ATK`
          );
        }
        return true;
      },
      onPlay(ctx) {
        this.checkConditionAndApply(ctx);
      },
      onBoardChange(ctx) {
        this.checkConditionAndApply(ctx);
      },
      canReflect(ctx, targetType, payload = {}) {
        const type = String(targetType || "").toLowerCase();

        // ยกเว้นการ์ดทำลายฟิลด์
        if (this.excludedTargets.includes(type)) return false;

        // ห้ามสะท้อนการโจมตีธรรมดาเด็ดขาด (ต่อให้อีกฝั่งบัฟพลังให้ตัวเองมาก็ตาม)
        if (
          payload.isNormalAttack === true ||
          String(payload.source || "").toLowerCase() === "battle" ||
          String(payload.actionType || "").toLowerCase() === "attack"
        ) {
          return false;
        }

        // ต้องเป็นเอฟเฟกต์ที่กระทำต่อฝั่งเราจริง ๆ เท่านั้น
        if (payload.targetSide && payload.targetSide !== "p") return false;
        if (payload.isEffect === false) return false;

        const heroSlots = [
          "p-r1-s0",
          "p-r1-s1",
          "p-r2-s1",
          "p-r2-s2",
          "p-r2-s3"
        ];
        const board = (ctx && ctx.state && ctx.state.boardCards) || {};
        const knightCount = heroSlots.filter((slotId) => {
          const c = board[slotId];
          return Boolean(c && !c.faceDown && c.tag === "KG");
        }).length;

        return knightCount >= 3 && this.reflectTargets.includes(type);
      },
      resolveReflect(ctx, targetType, payload = {}) {
        const type = String(targetType || "").toLowerCase();
        if (!this.canReflect(ctx, type, payload)) return false;

        const st = ctx && ctx.state;
        const eng = (ctx && ctx.engine) || window.FWEngine;
        if (!st || !eng) return false;

        const board = st.boardCards || {};
        const amount = Number(payload.amount) || 0;
        const isAll = Boolean(payload.all);
        let didReflect = false;

        if (type === "lp" && amount > 0) {
          st.lp.o = Math.max(0, (Number(st.lp.o) || 0) - amount);
          didReflect = true;
          if (typeof ctx.showToast === "function") {
            ctx.showToast(
              `🛡️ อัศวินอัลบา: สะท้อนเอฟเฟกต์ลด LP -${amount.toLocaleString()} กลับใส่ฝ่ายตรงข้าม!`
            );
          }
        } else if (type === "shield" && amount > 0) {
          const removed =
            typeof eng.useShield === "function"
              ? eng.useShield("o", amount)
              : 0;
          didReflect = true;
          if (typeof ctx.showToast === "function") {
            ctx.showToast(
              `🛡️ อัศวินอัลบา: สะท้อนเอฟเฟกต์ทำลายโล่ LP -${
                removed || amount
              } โล่กลับใส่ฝ่ายตรงข้าม!`
            );
          }
        } else if (type === "support") {
          const enemySupportSlots = Object.keys(board).filter(
            (s) => s.startsWith("o-r3-") && board[s]
          );
          if (isAll) {
            enemySupportSlots.forEach((s) =>
              eng.destroyCardAtSlot(s, "KG6_REFLECT_SUPPORT_ALL")
            );
            didReflect = true;
          } else if (enemySupportSlots.length > 0) {
            eng.destroyCardAtSlot(
              enemySupportSlots[0],
              "KG6_REFLECT_SUPPORT"
            );
            didReflect = true;
          } else {
            didReflect = true;
          }
          if (typeof ctx.showToast === "function") {
            ctx.showToast(
              "🛡️ อัศวินอัลบา: สะท้อนเอฟเฟกต์ทำลายโซนซัพกลับใส่ฝ่ายตรงข้าม!"
            );
          }
        } else if (type === "hero") {
          const enemyHeroSlots = Object.keys(board).filter(
            (s) =>
              s.startsWith("o-") &&
              (s.includes("-r1-") || s.includes("-r2-")) &&
              board[s] &&
              board[s].category === "hero"
          );
          if (isAll) {
            enemyHeroSlots.forEach((s) =>
              eng.destroyCardAtSlot(s, "KG6_REFLECT_HERO_ALL")
            );
            didReflect = true;
          } else if (enemyHeroSlots.length > 0) {
            eng.destroyCardAtSlot(enemyHeroSlots[0], "KG6_REFLECT_HERO");
            didReflect = true;
          } else {
            didReflect = true;
          }
          if (typeof ctx.showToast === "function") {
            ctx.showToast(
              "🛡️ อัศวินอัลบา: สะท้อนเอฟเฟกต์ทำลายฮีโร่กลับใส่ฝ่ายตรงข้าม!"
            );
          }
        }

        if (didReflect && typeof ctx.render === "function") ctx.render();
        return didReflect;
      }
    },
    /* --- [จบการ์ด: KG6] --- */

    /* --- [เริ่มการ์ด: KG7] --- */
    KG7: {
      id: "KG7",
      tag: "KG",
      dis: "DIS-0000-0000000-0007-KG",
      code: "KG7",
      name: "อัศวินทหารชุดเกราะ",
      nameEn: "Armored Knight Soldier",
      category: "hero",
      rank: "N",
      atk: 200,
      img: img("KG7"),
      ef: "ไม่มีเอฟเฟกต์",
      efEn: "No effect."
    },
    /* --- [จบการ์ด: KG7] --- */

    /* --- [เริ่มการ์ด: KG8] --- */
    KG8: {
      id: "KG8",
      tag: "KG",
      dis: "DIS-0000-0000000-0008-KG",
      code: "KG8",
      name: "อัศวินอัลบา",
      nameEn: "Alba Knight",
      category: "hero",
      rank: "N",
      atk: 350,
      img: img("KG8"),
      ef: "ไม่มีเอฟเฟกต์",
      efEn: "No effect."
    },
    /* --- [จบการ์ด: KG8] --- */

    /* --- [เริ่มการ์ด: KG9] --- */
    KG9: {
      id: "KG9",
      tag: "KG",
      dis: "DIS-0000-0000000-0009-KG",
      code: "KG9",
      name: "อัลบาวัยอ้วน",
      nameEn: "Chubby Alba",
      category: "hero",
      rank: "R",
      atk: 1000,
      img: img("KG9"),
      ef: "ไม่มีเอฟเฟกต์",
      efEn: "No effect."
    },
    /* --- [จบการ์ด: KG9] --- */
    
    /* --- [เริ่มการ์ด: KG10] --- */
    KG10: {
      id: "KG10",
      tag: "KG",
      dis: "DIS-0000-0000000-0010-KG",
      code: "KG10",
      name: "อัลบาออกรบ",
      nameEn: "Alba Enters Battle",
      category: "hero",
      rank: "S",
      atk: 1500,
      img: img("KG10"),
      ef: "เมื่อถูกอัญเชิญ (เฉพาะเทิร์นเรา) เลือกลดพลังโจมตีฮีโร่ฝ่ายตรงข้ามที่หงายอยู่ 1 ตัว -300 (ใช้ได้ครั้งเดียวเท่านั้น)",
      efEn: "When summoned during your turn, reduce 1 face-up enemy Hero's ATK by 300 (once per card).",
      hasManualEffect: true,
      onUse(ctx) {
        const card = ctx && ctx.card;
        const st = ctx && ctx.state;
        const eng = (ctx && ctx.engine) || window.FWEngine;
        if (!card || !st || !eng) return;

        // ใช้ได้ครั้งเดียวเท่านั้น
        if (card._usedKg10Debuff) {
          ctx.showToast("⚠️ ใช้เอฟเฟกต์อัลบาออกรบไปแล้ว");
          return;
        }

        // ใช้ได้เฉพาะเทิร์นตัวเองเท่านั้น
        if (st.activeSide !== "p") {
          ctx.showToast("⚠️ เอฟเฟกต์นี้ใช้ได้เฉพาะเทิร์นของคุณเท่านั้น");
          return;
        }

        // เช็กว่ามีฮีโร่ฝ่ายตรงข้ามที่หงายอยู่ให้เลือกไหม
        const targets = getEnemySlots(
          st,
          (c) => !c.faceDown && c.category === "hero"
        );
        if (!targets.length) {
          ctx.showToast("⚠️ ไม่มีฮีโร่ฝ่ายตรงข้ามที่หงายอยู่ให้ลดพลัง");
          return;
        }

        eng.startTargetSelection(
          {
            scope: "hero5",
            side: "o",
            faceUpOnly: true,
            filter: (c) => !c.faceDown && c.category === "hero",
            title: "⚔️ อัลบาออกรบ: เลือกฮีโร่ศัตรูที่หงายอยู่ (-300 ATK)"
          },
          (targetSlotId) => {
            const target = st.boardCards[targetSlotId];
            if (!target || target.faceDown) return;

            if (!canTriggerDisEffect(st, card)) {
              ctx.showToast("⚠️ ใช้เอฟเฟกต์การ์ดรหัสนี้ครบ 2 ตัวแล้ว");
              return;
            }

            target.atk = Math.max(0, (Number(target.atk) || 0) - 300);
            card._usedKg10Debuff = true;
            ctx.showToast(
              `⚔️ อัลบาออกรบ: ลดพลัง "${target.name}" -300 ATK (ใช้ครบแล้ว)`
            );
            ctx.render();
          }
        );
      }
    },
    /* --- [จบการ์ด: KG10] --- */

    /* --- [เริ่มการ์ด: KG11] --- */
    KG11: {
      id: "KG11",
      tag: "KG",
      dis: "DIS-0000-0000000-0011-KG",
      code: "KG11",
      name: "อัลบาโล่ทอง",
      nameEn: "Golden Shield Alba",
      category: "hero",
      rank: "SR",
      atk: 2700,
      img: img("KG11"),
      ef: "ลดพลังโจมตีฮีโร่ฝ่ายตรงข้ามที่หงายอยู่ -800 (ใช้ในเทิร์นตรงข้ามได้ · 1 ใบใช้ได้ 3 ครั้ง ครบแล้วหมดเอฟเฟกต์)",
      efEn: "Reduce 1 face-up enemy Hero's ATK by 800 (can be used during opponent's turn; 3 uses per card).",
      hasManualEffect: true,
      canUseInOpponentTurn: true,
      maxUses: 3,
      onUse(ctx) {
        const card = ctx && ctx.card;
        const st = ctx && ctx.state;
        const eng = (ctx && ctx.engine) || window.FWEngine;
        if (!card || !st || !eng) return;

        // เช็กจำนวนครั้งที่ใช้ไป (ใช้ได้ 3 ครั้งต่อใบ)
        const used = Number(card._kg11Uses) || 0;
        if (card._kg11Exhausted || used >= this.maxUses) {
          ctx.showToast("⚠️ อัลบาโล่ทองใช้เอฟเฟกต์ครบ 3/3 ครั้งแล้ว (ไม่มีเอฟเฟกต์)");
          return;
        }

        // เป้าหมาย: ฮีโร่ฝ่ายตรงข้ามที่หงายอยู่เท่านั้น (!c.faceDown)
        const targets = getEnemySlots(
          st,
          (c) => !c.faceDown && c.category === "hero"
        );
        if (!targets.length) {
          ctx.showToast("⚠️ ไม่มีฮีโร่ฝ่ายตรงข้ามที่หงายอยู่ให้ลดพลัง");
          return;
        }

        const nextUse = used + 1;
        eng.startTargetSelection(
          {
            scope: "hero5",
            side: "o",
            faceUpOnly: true,
            filter: (c) => !c.faceDown && c.category === "hero",
            title: `🛡️ อัลบาโล่ทอง (${nextUse}/3): เลือกฮีโร่ศัตรูที่หงายอยู่ (-800 ATK)`
          },
          (targetSlotId) => {
            const target = st.boardCards[targetSlotId];
            if (!target || target.faceDown) return;

            if (!canTriggerDisEffect(st, card)) {
              ctx.showToast("⚠️ ใช้เอฟเฟกต์การ์ดรหัสนี้ครบ 2 ตัวแล้ว");
              return;
            }

            target.atk = Math.max(0, (Number(target.atk) || 0) - 800);
            card._kg11Uses = nextUse;
            if (card._kg11Uses >= this.maxUses) {
              card._kg11Exhausted = true;
            }

            ctx.showToast(
              `🛡️ อัลบาโล่ทอง: ลดพลัง "${target.name}" -800 ATK (ใช้ไป ${card._kg11Uses}/3 ครั้ง${
                card._kg11Exhausted ? " · หมดเอฟเฟกต์แล้ว" : ""
              })`
            );
            ctx.render();
          }
        );
      }
    },
    /* --- [จบการ์ด: KG11] --- */

    /* --- [เริ่มการ์ด: KG12] --- */
    KG12: {
      id: "KG12",
      tag: "KG",
      dis: "DIS-0000-0000000-0012-KG",
      code: "KG12",
      name: "กองทัพของอัลบา",
      nameEn: "Alba's Army",
      category: "hero",
      rank: "N",
      atk: 150,
      img: img("KG12"),
      ef: "ไม่มีเอฟเฟกต์",
      efEn: "No effect.",
    },
    /* --- [จบการ์ด: KG12] --- */

    /* --- [เริ่มการ์ด: JK1] --- */
    JK1: {
      id: "JK1",
      tag: "JK",
      dis: "DIS-0000-0000000-0001-JK",
      code: "JK1",
      name: "โจ๊กเกอร์สีแดง",
      nameEn: "Red Joker",
      category: "support",
      rank: "N",
      isNormal: true,
      hasManualEffect: true,
      img: img("JK1"),
      ef: "จั่วการ์ด 2 ใบขึ้นมือ หากคุณมี LP 5,000 ขึ้นไป (ใช้แล้วลงสุสาน)",
      efEn: "Draw 2 cards if your LP is 5,000 or higher (send to graveyard after use).",
      onUse(ctx) {
        if (ctx.state.lp.p < 5000) {
          ctx.showToast("⚠️ LP ต่ำกว่า 5,000 ไม่สามารถจั่วได้");
          return;
        }
        const n = ctx.engine.drawCards(2, "p");
        ctx.showToast(`🃏 โจ๊กเกอร์สีแดง: จั่ว ${n} ใบ`);
      }
    },
    /* --- [จบการ์ด: JK1] --- */

    /* --- [เริ่มการ์ด: JK2] --- */
    JK2: {
      id: "JK2",
      tag: "JK",
      dis: "DIS-0000-0000000-0002-JK",
      code: "JK2",
      name: "ผู้ลบล้างเมืองออกจากแผนที่",
      nameEn: "City Eraser",
      category: "support",
      rank: "SSS",
      isNormal: true,
      img: img("JK2"),
      ef: "สังเวยการ์ดระดับ SR ในสนามฝั่งเรา 1 ใบ (ซัพหรือฮีโร่ คว่ำหรือหงายได้หมด) เพื่อลงใช้งานทันที: ทำลายการ์ดฟิลด์ฝั่งตรงข้าม ทำลายโล่ทั้งหมด และลด LP 5,000 ฝ่ายตรงข้าม แล้วลงสุสาน (ถ้าติดบล็อก JK จะถูกล็อคห้ามใช้)",
      efEn: "Sacrifice 1 Rank SR card on your field (Support or Hero, face-up or face-down) to activate immediately: Destroy enemy Field card, destroy all enemy LP Shields, and reduce enemy LP by 5,000, then send to Graveyard. Locked and unusable while JK is blocked.",
      hasManualEffect: true,
      isLocked(ctx) {
        const st = ctx && ctx.state;
        if (window.FWBlockHelper) {
          return window.FWBlockHelper.isTagBlocked(st, "JK");
        }
        return Boolean(st && st._kg5BlockJoker);
      },
      canUse(ctx) {
        return !this.isLocked(ctx);
      },
      onUse(ctx) {
        const card = ctx && ctx.card;
        const st = ctx && ctx.state;
        const eng = (ctx && ctx.engine) || window.FWEngine;
        if (!card || !st || !eng) return;

        // 1. ถูกล็อคห้ามใช้ทันทีเมื่อติดเงื่อนไขบล็อก JK
        if (this.isLocked(ctx)) {
          ctx.showToast(
            "🔒 ผู้ลบล้างเมืองออกจากแผนที่ ถูกล็อคห้ามใช้! (ติดเงื่อนไขบล็อก JK)"
          );
          return;
        }

        if (!canTriggerDisEffect(st, card)) {
          ctx.showToast("⚠️ ใช้เอฟเฟกต์การ์ดรหัสนี้ครบ 2 ตัวแล้ว");
          return;
        }

        // 2. ไม่ต้องสังเวยซ้ำแล้ว เพราะระบบ [2]+[3] สังเวย SR 1 ใบตอนลงจากมือให้แล้ว
        // ผลลัพธ์ข้อ 1: ทำลายการ์ดฟิลด์ฝั่งตรงข้าม (ช่อง o-r2-s0)
        const enemyFieldSlot = "o-r2-s0";
        let destroyedField = false;
        if (st.boardCards[enemyFieldSlot]) {
          eng.destroyCardAtSlot(enemyFieldSlot, "JK2_DESTROY_FIELD");
          destroyedField = true;
        }

        // ผลลัพธ์ข้อ 2: ทำลายโล่ LP ฝั่งตรงข้ามทั้งหมด
        let removedShield = 0;
        if (st.shield && st.shield.o) {
          const totalShield =
            (Number(st.shield.o.val) || 0) +
            (Number(st.shield.o.reserve) || 0);
          if (totalShield > 0 && typeof eng.useShield === "function") {
            removedShield = eng.useShield("o", totalShield);
          } else if (totalShield > 0) {
            st.shield.o.val = 0;
            st.shield.o.reserve = 0;
            removedShield = totalShield;
          }
        }

        // ผลลัพธ์ข้อ 3: ลด LP ฝ่ายตรงข้าม 5,000
        st.lp.o = Math.max(0, (Number(st.lp.o) || 0) - 5000);

        ctx.showToast(
          `🃏 ผู้ลบล้างเมือง: ${
            destroyedField ? "ทำลายฟิลด์ศัตรู" : "ไม่มีฟิลด์ศัตรู"
          } · ทำลายโล่ -${removedShield} · ลด LP ศัตรู -5,000!`
        );
        if (typeof ctx.render === "function") ctx.render();
      }
    },
    /* --- [จบการ์ด: JK2] --- */

    /* --- [เริ่มการ์ด: JK3] --- */
    JK3: {
      id: "JK3",
      tag: "JK",
      dis: "DIS-0000-0000000-0003-JK",
      code: "JK3",
      name: "โจ๊กเกอร์ล้างกระดาน",
      nameEn: "Board-Wiping Joker",
      category: "support",
      rank: "SSS",
      isNormal: true,
      img: img("JK3"),
      ef: "ทำลายการ์ดฮีโร่ทั้งหมดของฝ่ายตรงข้าม (ทั้ง 5 ช่อง) และลดพลัง LP 3,000 แล้วลงสุสาน (ถ้าติดบล็อก JK จะถูกล็อคห้ามใช้)",
      efEn: "Destroy all enemy Hero cards (all 5 slots) and reduce enemy LP by 3,000, then send to Graveyard. Locked and unusable while JK is blocked.",
      hasManualEffect: true,
      isLocked(ctx) {
        const st = ctx && ctx.state;
        if (window.FWBlockHelper) {
          return window.FWBlockHelper.isTagBlocked(st, "JK");
        }
        return Boolean(st && st._kg5BlockJoker);
      },
      canUse(ctx) {
        return !this.isLocked(ctx);
      },
      onUse(ctx) {
        const card = ctx && ctx.card;
        const st = ctx && ctx.state;
        const eng = (ctx && ctx.engine) || window.FWEngine;
        if (!card || !st || !eng) return;

        // 1. ถูกล็อคห้ามใช้ทันทีเมื่อติดเงื่อนไขบล็อก JK
        if (this.isLocked(ctx)) {
          ctx.showToast("🔒 โจ๊กเกอร์ล้างกระดาน ถูกล็อคห้ามใช้! (ติดเงื่อนไขบล็อก JK)");
          return;
        }

        if (!canTriggerDisEffect(st, card)) {
          ctx.showToast("⚠️ ใช้เอฟเฟกต์การ์ดรหัสนี้ครบ 2 ตัวแล้ว");
          return;
        }

        const board = st.boardCards || {};

        // 2. ทำลายการ์ดฮีโร่ทั้งหมดครบทั้ง 5 ช่องของฝ่ายตรงข้าม (โจมตี 2 + สังเวย 3)
        const ENEMY_HERO_5_SLOTS = [
          "o-r1-s0",
          "o-r1-s1",
          "o-r2-s1",
          "o-r2-s2",
          "o-r2-s3"
        ];
        const enemyHeroSlots = ENEMY_HERO_5_SLOTS.filter(
          (s) => board[s] && board[s].category === "hero"
        );

        let destroyedCount = 0;
        enemyHeroSlots.forEach((slotId) => {
          eng.destroyCardAtSlot(slotId, "JK3_DESTROY_HERO_ALL");
          destroyedCount += 1;
        });

        // 3. ลดพลัง LP ฝ่ายตรงข้าม 3,000 ผ่านระบบกลางของเอ็นจิน
        if (typeof eng.modifyLp === "function") {
          eng.modifyLp("o", -3000, "JK3_DAMAGE");
        } else {
          st.lp.o = Math.max(0, (Number(st.lp.o) || 0) - 3000);
        }

        ctx.showToast(
          `🃏 โจ๊กเกอร์ล้างกระดาน: ทำลายฮีโร่ศัตรู ${destroyedCount} ใบ · ลด LP ศัตรู -3,000!`
        );
        if (typeof ctx.render === "function") ctx.render();
      }
    },
    /* --- [จบการ์ด: JK3] --- */

    /* --- [เริ่มการ์ด: FM1] --- */
    FM1: {
      id: "FM1",
      tag: "FM",
      dis: "DIS-0000-0000000-0001-FM",
      code: "FM-0000000-0-000000 N",
      name: "ชาวนา",
      nameEn: "Farmer",
      category: "support",
      rank: "N",
      isNormal: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      img:  img("FM1"),
      ef: "เพิ่ม LP ให้ผู้เล่น 200",
      efEn: "Gain 200 LP.",
      hasManualEffect: true,
      onUse(ctx) {
        if (ctx.card?.faceDown) {
          ctx.showToast("⚠️ การ์ดคว่ำหน้าอยู่ ใช้เอฟเฟกต์ไม่ได้");
          return;
        }
        ctx.state.lp.p = (Number(ctx.state.lp.p) || 0) + 200;
        if (typeof ctx.render === "function") ctx.render();
        ctx.showToast("🌾 ชาวนา: เพิ่ม LP +200");
      }
    },
    /* --- [จบการ์ด: FM1] --- */

    /* --- [เริ่มการ์ด: FM2] --- */
    FM2: {
      id: "FM2",
      tag: "FM",
      dis: "DIS-0000-0000000-0002-FM",
      code: "FM-0000000-0-000000 SR",
      name: "ถวายเครื่องสังเวยแกะขาว",
      nameEn: "White Lamb Offering",
      category: "support",
      rank: "SR",
      isInfinite: true,
      hasInfinity: true,
      autoEffect: true,
      hasManualEffect: true,
      img: img("FM2"),
      ef: "เสกลูกแกะระดับ SR (พลัง 1) ขึ้นมาเพื่อสังเวย เสกได้ครั้งเดียวเท่านั้น ลด LP ฝ่ายตรงข้าม 1,000 ทุกจบเทิร์นเรา",
      efEn: "Summon 1 Rank SR Lamb (ATK 1) for sacrifice once only. Deal 1,000 damage to opponent's LP at the end of each of your turns.",
      summonLamb(ctx, isManual = false) {
        if (!ctx.card || ctx.card.faceDown) {
          if (isManual) ctx.showToast("⚠️ การ์ดคว่ำหน้าอยู่ ใช้เอฟเฟกต์ไม่ได้");
          return;
        }
        if (ctx.card._usedSummonLamb) {
          if (isManual) ctx.showToast("⚠️ เสกลูกแกะขาวไปแล้ว (ใช้ได้ครั้งเดียวเท่านั้น)");
          return;
        }

        const sacSlots = ["p-r2-s1", "p-r2-s2", "p-r2-s3"];
        const targetSlot = sacSlots.find((s) => !ctx.state.boardCards[s]);
        if (!targetSlot) {
          ctx.showToast("⚠️ ช่องสังเวยเต็มแล้ว — ไว้ช่องว่างค่อยกดปุ่มใช้เพื่อเสกลูกแกะได้");
          return;
        }

        ctx.state.boardCards[targetSlot] = {
          id: "FM2_LAMB",
          tag: "FM",
          code: "LAMB",
          name: "ลูกแกะขาวสังเวย",
          nameEn: "White Sacrifice Lamb",
          category: "hero",
          rank: "SR",
          atk: 1,
          cannotAttack: true,
          noAttack: true,
          faceDown: false,
          _locks: { noAttack: true },
          img: ctx.card.img,
          ef: "เสกมาเพื่อสังเวย โจมตีไม่ได้",
          efEn: "Summoned for sacrifice. Cannot attack.",
          _uid: `FM2_LAMB_${Date.now()}_${Math.random()
            .toString(36)
            .slice(2, 6)}`
        };
        ctx.card._usedSummonLamb = true;
        ctx.render();
        ctx.showToast("🐑 เสกลูกแกะ SR (ATK 1) ลงช่องสังเวยแล้ว");
      },
      onAuto(ctx) {
        this.summonLamb(ctx, false);
      },
      onUse(ctx) {
        this.summonLamb(ctx, true);
      },
      onTurnEnd(ctx) {
        if (!ctx.card || ctx.card.faceDown) return;
        if (!ctx.info || ctx.info.activeSide !== "o") return;
        if (ctx.card._lastDrainTurn === ctx.state.turn) return;

        ctx.state.lp.o = Math.max(0, (Number(ctx.state.lp.o) || 0) - 1000);
        ctx.card._lastDrainTurn = ctx.state.turn;
        ctx.render();
        ctx.showToast("🔥 จบเทิร์นเรา: ลด LP ศัตรู -1,000");
      }
    },
    /* --- [จบการ์ด: FM2] --- */

    /* --- [เริ่มการ์ด: FM3] --- */
    FM3: {
      id: "FM3",
      tag: "FM",
      dis: "DIS-0000-0000000-0003-FM",
      code: "FM-0000000-0-000000 R",
      name: "ชาวนาเกี่ยวข้าว",
      nameEn: "Harvesting Farmer",
      category: "support",
      rank: "R",
      canFaceDown: false,
      isNormal: true,
      hasManualEffect: true,
      img: img("FM3"),
      ef: "ลด LP ฝ่ายตรงข้าม 500",
      efEn: "Deal 500 damage to opponent's LP.",
      onUse(ctx) {
        if (ctx.card?.faceDown) {
          ctx.showToast("⚠️ การ์ดคว่ำหน้าอยู่ ใช้เอฟเฟกต์ไม่ได้");
          return;
        }

        ctx.state.lp.o = Math.max(0, (Number(ctx.state.lp.o) || 0) - 500);

        if (typeof ctx.render === "function") {
          ctx.render();
        }
        if (typeof ctx.showToast === "function") {
          ctx.showToast("🌾 ชาวนาเกี่ยวข้าว: ลด LP ฝ่ายตรงข้าม -500");
        }
      }
    },
    /* --- [จบการ์ด: FM3] --- */

    /* --- [เริ่มการ์ด: FM4] --- */
    FM4: {
      id: "FM4",
      tag: "FM",
      dis: "DIS-0000-0000000-0004-FM",
      code: "FM-0000000-0-000000 S",
      name: "ชาวนาจัดปาร์ตี้เลี้ยงอัศวิน",
      nameEn: "Farmer's Knight Party",
      category: "support",
      rank: "S",
      isInfinite: true,
      hasInfinity: true,
      autoEffect: true,
      img: img("FM4"),
      ef: "เพิ่ม LP 800 ทุกเทิร์นในตาของเรา",
      efEn: "Gain 800 LP every turn during your turn.",
      gainTurnLp(ctx) {
        if (!ctx || !ctx.card || ctx.card.faceDown) return;
        if (!ctx.state || ctx.state.activeSide !== "p") return;

        const turn = Number(ctx.state.turn) || 1;
        const lockKey = `${turn}_${ctx.card._uid || ctx.card.id}`;
        ctx.state._fm4PaidMap = ctx.state._fm4PaidMap || {};

        if (ctx.card._lastLpTurn === turn || ctx.state._fm4PaidMap[lockKey]) return;

        ctx.card._lastLpTurn = turn;
        ctx.state._fm4PaidMap[lockKey] = true;
        ctx.state.lp.p = (Number(ctx.state.lp.p) || 0) + 800;

        if (typeof ctx.render === "function") {
          ctx.render();
        }
        if (typeof ctx.showToast === "function") {
          ctx.showToast("🎉 ชาวนาจัดปาร์ตี้เลี้ยงอัศวิน: เพิ่ม LP +800");
        }
      },
      onAuto(ctx) {
        this.gainTurnLp(ctx);
      },
      onTurnEnd(ctx) {
        if (!ctx.info || ctx.info.activeSide !== "p") return;
        this.gainTurnLp(ctx);
      }
    },
    /* --- [จบการ์ด: FM4] --- */

    /* --- [เริ่มการ์ด: MC1] --- */
    MC1: {
      id: "MC1",
      tag: "MC",
      dis: "DIS-0000-0000000-0001-MC",
      code: "MC1",
      name: "พ่อค้าชูกำลัง",
      nameEn: "Energizing Merchant",
      category: "support",
      rank: "N",
      isNormal: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      img: img("MC1"),
      ef: "เพิ่มพลังให้กับฮีโร่-เผ่า1ใบ 300 (การ์ดธรรมดา บวกชั่วคราว จบเทิร์นคืนค่าพลังเท่าเดิม)",
      efEn: "Normal merchant card: Temporarily grant +300 ATK to 1 of your heroes until the end of the turn.",
      resetTempBuff(ctx, slotId) {
        const board = (ctx && ctx.state && ctx.state.boardCards) || {};
        const card = board[slotId];
        if (!card || !card._mc1TempBonus) return 0;
        const bonus = Number(card._mc1TempBonus) || 0;
        card.atk = Math.max(0, (Number(card.atk) || 0) - bonus);
        delete card._mc1TempBonus;
        return bonus;
      },
      bindEndTurnCleanup(ctx, targetSlotId) {
        const self = this;
        const prevTurnEnd = window.onFirewallTurnEnded;
        window.onFirewallTurnEnded = function (info) {
          const reverted = self.resetTempBuff(ctx, targetSlotId);
          if (reverted > 0 && typeof ctx.render === "function") {
            ctx.render();
          }
          window.onFirewallTurnEnded = prevTurnEnd;
          if (typeof prevTurnEnd === "function") {
            return prevTurnEnd(info);
          }
        };
      },
      onUse(ctx) {
        if (!this.isNormal) return;
        const started = ctx.engine.startTargetSelection(
          { scope: "hero5", side: "p", faceUpOnly: true },
          (targetSlotId, targetCard) => {
            if (!targetSlotId || !targetCard) return;
            const bonus = 300;
            targetCard.atk = (Number(targetCard.atk) || 0) + bonus;
            targetCard._mc1TempBonus = bonus;
            this.bindEndTurnCleanup(ctx, targetSlotId);
            ctx.showToast(
              `💪 พ่อค้าชูกำลัง: บวก +300 ATK ชั่วคราวให้ ${
                targetCard.name || "ฮีโร่"
              }`
            );
            ctx.render();
          }
        );
        if (!started) {
          ctx.showToast("⚠️ ไม่มีฮีโร่ฝั่งเราบนสนามให้เพิ่มพลัง");
        }
      }
    },
    /* --- [จบการ์ด: MC1] --- */

    /* --- [เริ่มการ์ด: MC2] --- */
    MC2: {
      id: "MC2",
      tag: "MC",
      dis: "DIS-0000-0000000-0002-MC",
      code: "MC2",
      name: "พ่อค้า:ตีอาวุธ",
      nameEn: "Weapon Smith Merchant",
      category: "support",
      rank: "N",
      isNormal: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      img: img("MC2"),
      ef: "เพิ่มพลังให้กับฮีโร่-เผ่า1ใบ 500 (การ์ดธรรมดา บวกชั่วคราว จบเทิร์นคืนค่าพลังเท่าเดิม)",
      efEn: "Normal merchant card: Temporarily grant +500 ATK to 1 of your heroes until the end of the turn.",
      resetTempBuff(ctx, slotId) {
        const board = (ctx && ctx.state && ctx.state.boardCards) || {};
        const card = board[slotId];
        if (!card || !card._mc2TempBonus) return 0;
        const bonus = Number(card._mc2TempBonus) || 0;
        card.atk = Math.max(0, (Number(card.atk) || 0) - bonus);
        delete card._mc2TempBonus;
        return bonus;
      },
      bindEndTurnCleanup(ctx, targetSlotId) {
        const self = this;
        const prevTurnEnd = window.onFirewallTurnEnded;
        window.onFirewallTurnEnded = function (info) {
          const reverted = self.resetTempBuff(ctx, targetSlotId);
          if (reverted > 0 && typeof ctx.render === "function") {
            ctx.render();
          }
          window.onFirewallTurnEnded = prevTurnEnd;
          if (typeof prevTurnEnd === "function") {
            return prevTurnEnd(info);
          }
        };
      },
      onUse(ctx) {
        if (!this.isNormal) return;
        const started = ctx.engine.startTargetSelection(
          { scope: "hero5", side: "p", faceUpOnly: true },
          (targetSlotId, targetCard) => {
            if (!targetSlotId || !targetCard) return;
            const bonus = 500;
            targetCard.atk = (Number(targetCard.atk) || 0) + bonus;
            targetCard._mc2TempBonus = bonus;
            this.bindEndTurnCleanup(ctx, targetSlotId);
            ctx.showToast(
              `⚒️ พ่อค้า:ตีอาวุธ: บวก +500 ATK ชั่วคราวให้ ${
                targetCard.name || "ฮีโร่"
              }`
            );
            ctx.render();
          }
        );
        if (!started) {
          ctx.showToast("⚠️ ไม่มีฮีโร่ฝั่งเราบนสนามให้เพิ่มพลัง");
        }
      }
    },
    /* --- [จบการ์ด: MC2] --- */

    /* --- [เริ่มการ์ด: MC3] --- */
    MC3: {
      id: "MC3",
      tag: "MC",
      dis: "DIS-0000-0000000-0003-MC",
      code: "MC3",
      name: "พ่อค้าหน้าเลือด",
      nameEn: "Bloodthirsty Merchant",
      category: "support",
      rank: "SR",
      isNormal: false,
      isCounter: true,
      hasCounterSymbol: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: true,
      allowFaceDown: true,
      img: img("MC3"),
      ef: "หัก LP 100 ลดพลังโจมตีตรงข้าม 500 เอามาบวกให้ฮีโร่ฝั่งเรา 500 ได้ 1 ตัว",
      efEn: "Pay 100 LP: Steal 500 ATK from 1 enemy hero and grant +500 ATK to 1 of your heroes. Can be set face-down.",
      openConfirmModal(message, onConfirm, onCancel) {
        const old = document.getElementById("fw-mc-confirm-modal");
        if (old) old.remove();
        const modal = document.createElement("div");
        modal.id = "fw-mc-confirm-modal";
        modal.style.cssText =
          "position:fixed;inset:0;z-index:10040;background:rgba(4,10,20,0.85);display:flex;align-items:center;justify-content:center;padding:16px;";
        modal.innerHTML = `
          <div style="width:100%;max-width:320px;background:#0f1b2d;border:1.5px solid #f59e0b;border-radius:12px;padding:14px;color:#f8fafc;box-shadow:0 10px 30px rgba(0,0,0,0.6);">
            <div style="font-size:13px;font-weight:700;color:#fbbf24;margin-bottom:8px;">⚠️ แจ้งเตือนก่อนเปิดใช้</div>
            <div style="font-size:12px;line-height:1.45;color:#e2e8f0;margin-bottom:14px;">${message}</div>
            <div style="display:flex;gap:8px;justify-content:flex-end;">
              <button id="fw-mc-cancel" type="button" style="padding:6px 12px;border-radius:6px;border:1px solid #64748b;background:#1e293b;color:#e2e8f0;font-size:12px;font-weight:700;cursor:pointer;">ยกเลิก</button>
              <button id="fw-mc-ok" type="button" style="padding:6px 12px;border-radius:6px;border:none;background:#ef4444;color:#fff;font-size:12px;font-weight:700;cursor:pointer;">ยืนยัน</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        modal.querySelector("#fw-mc-cancel").onclick = () => {
          modal.remove();
          if (typeof onCancel === "function") onCancel();
        };
        modal.querySelector("#fw-mc-ok").onclick = () => {
          modal.remove();
          if (typeof onConfirm === "function") onConfirm();
        };
      },
      onUse(ctx) {
        const board = (ctx.state && ctx.state.boardCards) || {};
        const enemyHeroSlots = ENEMY_HERO_SLOTS.filter((s) =>
          Boolean(board[s])
        );
        const myHeroSlots = HERO_5_SLOTS.filter((s) => Boolean(board[s]));

        const finishToGrave = () => {
          if (ctx.slotId && board[ctx.slotId] === ctx.card) {
            ctx.engine.sendToGraveyard(ctx.card, "p");
            board[ctx.slotId] = null;
          }
          ctx.render();
        };

        if ((Number(ctx.state.lp.p) || 0) < 100) {
          ctx.showToast("⚠️ LP ไม่พอจ่าย 100");
          return;
        }

        if (!enemyHeroSlots.length || !myHeroSlots.length) {
          ctx.card.faceDown = true;
          ctx.render();
          this.openConfirmModal(
            "ไม่มีเป้าหมายบนสนาม — ถ้าคุณหงายใช้ตอนนี้จะเสีย LP 100 และเสียการ์ดฟรี ยืนยันหรือไม่?",
            () => {
              ctx.card.faceDown = false;
              ctx.state.lp.p = Math.max(0, (Number(ctx.state.lp.p) || 0) - 100);
              ctx.showToast("💰 พ่อค้าหน้าเลือด: เสีย LP 100 (ไม่มีเป้าหมาย)");
              finishToGrave();
            },
            () => {
              ctx.card.faceDown = true;
              ctx.render();
            }
          );
          return;
        }

        const runStealFlow = () => {
          ctx.state.lp.p = Math.max(0, (Number(ctx.state.lp.p) || 0) - 100);
          ctx.render();
          ctx.showToast("🎯 จิ้มเลือกฮีโร่ฝ่ายตรงข้าม 1 ตัวเพื่อขโมย 500 ATK");
          ctx.engine.startTargetSelection(
            { scope: "hero5", side: "o" },
            (enemySlotId, enemyCard) => {
              if (!enemyCard) return;
              const beforeAtk = Number(enemyCard.atk) || 0;
              enemyCard.atk = Math.max(0, beforeAtk - 500);
              ctx.render();

              ctx.showToast(
                "🎯 จิ้มเลือกฮีโร่ฝั่งเรา 1 ตัวเพื่อรับ +500 ATK"
              );
              ctx.engine.startTargetSelection(
                { scope: "hero5", side: "p" },
                (mySlotId, myCard) => {
                  if (!myCard) return;
                  myCard.atk = (Number(myCard.atk) || 0) + 500;
                  ctx.showToast(
                    `💰 พ่อค้าหน้าเลือด: ขโมย 500 ATK จาก ${enemyCard.name} → บวกให้ ${myCard.name}!`
                  );
                  finishToGrave();
                }
              );
            }
          );
        };

        if (
          CARD_DEFINITIONS.MC4 &&
          typeof CARD_DEFINITIONS.MC4.tryCounterMerchant === "function"
        ) {
          const triggered = CARD_DEFINITIONS.MC4.tryCounterMerchant(
            ctx,
            ctx.card,
            ctx.slotId,
            (wasCountered) => {
              if (wasCountered) return;
              runStealFlow();
            }
          );
          if (triggered) return;
        }

        runStealFlow();
      }
    },
    /* --- [จบการ์ด: MC3] --- */

    /* --- [เริ่มการ์ด: MC4] --- */
    MC4: {
      id: "MC4",
      tag: "MC",
      dis: "DIS-0000-0000000-0004-MC",
      code: "MC4",
      name: "ข้าขอปฏิเสธการซื้อขาย",
      nameEn: "Refusal of Trade",
      category: "support",
      rank: "SR",
      isNormal: false,
      isCounter: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: true,
      allowFaceDown: true,
      hasLightning: true,
      img: img("MC4"),
      ef: "หัก LP 200 ทำลายการ์ดพ่อค้าที่ใช้เอฟเฟกต์ใส่การ์ดฮีโร่เรา",
      efEn: "Pay 200 LP: Destroy a face-up Merchant card targeting your Hero and negate its effect. Can be set face-down.",
      openConfirmModal(title, message, okLabel, onConfirm, onCancel) {
        const old = document.getElementById("fw-mc-confirm-modal");
        if (old) old.remove();
        const modal = document.createElement("div");
        modal.id = "fw-mc-confirm-modal";
        modal.style.cssText =
          "position:fixed;inset:0;z-index:10040;background:rgba(4,10,20,0.85);display:flex;align-items:center;justify-content:center;padding:16px;";
        modal.innerHTML = `
          <div style="width:100%;max-width:320px;background:#0f1b2d;border:1.5px solid #38bdf8;border-radius:12px;padding:14px;color:#f8fafc;box-shadow:0 10px 30px rgba(0,0,0,0.6);">
            <div style="font-size:13px;font-weight:700;color:#7dd3fc;margin-bottom:8px;">${title}</div>
            <div style="font-size:12px;line-height:1.45;color:#e2e8f0;margin-bottom:14px;">${message}</div>
            <div style="display:flex;gap:8px;justify-content:flex-end;">
              <button id="fw-mc-cancel" type="button" style="padding:6px 12px;border-radius:6px;border:1px solid #64748b;background:#1e293b;color:#e2e8f0;font-size:12px;font-weight:700;cursor:pointer;">ไม่เปิด / ยกเลิก</button>
              <button id="fw-mc-ok" type="button" style="padding:6px 12px;border-radius:6px;border:none;background:#ef4444;color:#fff;font-size:12px;font-weight:700;cursor:pointer;">${okLabel}</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        modal.querySelector("#fw-mc-cancel").onclick = () => {
          modal.remove();
          if (typeof onCancel === "function") onCancel();
        };
        modal.querySelector("#fw-mc-ok").onclick = () => {
          modal.remove();
          if (typeof onConfirm === "function") onConfirm();
        };
      },
      tryCounterMerchant(ctx, merchantCard, merchantSlotId, onResolve) {
        if (!merchantCard || !hasTag(merchantCard, "MC")) return false;
        if (!merchantSlotId || !merchantSlotId.startsWith("o-")) return false;
        if (merchantCard.faceDown) return false;
        if ((Number(ctx.state.lp.p) || 0) < 200) return false;

        const board = (ctx.state && ctx.state.boardCards) || {};
        const mySupportSlots = ["p-r3-s0", "p-r3-s1", "p-r3-s2", "p-r3-s3"];
        const counterSlot = mySupportSlots.find((s) => {
          const c = board[s];
          return c && c.id === "MC4" && c.faceDown;
        });
        if (!counterSlot) return false;

        const counterCard = board[counterSlot];
        this.openConfirmModal(
          "⚡ ตรวจพบการ์ดพ่อค้าของฝ่ายตรงข้าม!",
          `ศัตรูใช้ "${merchantCard.name}" ใส่ฮีโร่ของคุณ — ต้องการเปิดหงาย "ข้าขอปฏิเสธการซื้อขาย" (จ่าย LP 200) เพื่อทำลายและยกเลิกผลหรือไม่?`,
          "เปิดหงายโต้กลับ",
          () => {
            counterCard.faceDown = false;
            ctx.state.lp.p = Math.max(0, (Number(ctx.state.lp.p) || 0) - 200);
            ctx.engine.destroyCardAtSlot(merchantSlotId, "MC4_COUNTER_REJECT");
            ctx.engine.sendToGraveyard(counterCard, "p");
            board[counterSlot] = null;
            ctx.showToast(
              `🚫 โต้กลับสำเร็จ! หัก LP 200 · ทำลาย ${merchantCard.name} และยกเลิกผล!`
            );
            ctx.render();
            if (typeof onResolve === "function") onResolve(true);
          },
          () => {
            if (typeof onResolve === "function") onResolve(false);
          }
        );
        return true;
      },
      onUse(ctx) {
        const board = (ctx.state && ctx.state.boardCards) || {};
        const finishToGrave = () => {
          if (ctx.slotId && board[ctx.slotId] === ctx.card) {
            ctx.engine.sendToGraveyard(ctx.card, "p");
            board[ctx.slotId] = null;
          }
          ctx.render();
        };

        if ((Number(ctx.state.lp.p) || 0) < 200) {
          ctx.showToast("⚠️ LP ไม่พอจ่าย 200");
          return;
        }

        // เฉพาะการ์ดพ่อค้าที่หงายหน้าอยู่เท่านั้น (ห้ามทำลายการ์ดคว่ำ)
        const isEnemyMerchant = (c, s) =>
          Boolean(
            s &&
              s !== ctx.slotId &&
              s.startsWith("o-") &&
              c &&
              !c.faceDown &&
              hasTag(c, "MC") &&
              c.id !== "MC1" &&
              c.id !== "MC2"
          );

        const enemyMcTargets = Object.keys(board).filter((slotId) =>
          isEnemyMerchant(board[slotId], slotId)
        );

        if (!enemyMcTargets.length) {
          ctx.showToast(
            "⚠️ ไม่มีการ์ดพ่อค้าหงายหน้าที่ใช้เอฟเฟกต์ใส่ฮีโร่เรา"
          );
          return;
        }

        ctx.showToast("🎯 จิ้มเลือกการ์ดพ่อค้าหงายหน้าฝั่งตรงข้าม 1 ใบเพื่อทำลาย");
        ctx.engine.startTargetSelection(
          {
            scope: "any",
            side: "o",
            faceUpOnly: true,
            filter: (c, s) => isEnemyMerchant(c, s)
          },
          (targetSlotId, targetCard) => {
            if (!targetSlotId || !targetSlotId.startsWith("o-")) return;
            ctx.state.lp.p = Math.max(0, (Number(ctx.state.lp.p) || 0) - 200);
            ctx.engine.destroyCardAtSlot(targetSlotId, "MC4_REJECT_TRADE");
            ctx.showToast(
              `🚫 ข้าขอปฏิเสธการซื้อขาย: หัก LP 200 และทำลาย ${
                targetCard ? targetCard.name : "การ์ดพ่อค้าฝั่งตรงข้าม"
              }!`
            );
            finishToGrave();
          }
        );
      }
    },
    /* --- [จบการ์ด: MC4] --- */

    /* --- [เริ่มการ์ด: VG1] --- */
    VG1: {
      id: "VG1",
      tag: "VG",
      dis: "DIS-0000-0000000-0001-VG",
      code: "VG-0000000-0-000000 N",
      name: "ชาวบ้าน:ผู้พิทักษ์ตัวน้อย",
      nameEn: "Little Protector Villager",
      category: "support",
      rank: "N",
      isConditionalStay: true,
      autoEffect: false,
      hasManualEffect: true,
      _shieldUsed: false,
      _effectCompleted: false,
      img: img("VG1"),
      ef: "เอฟเฟก:ปกป้องฮีโร่-เผ่าได้ 1 ใบ การ์ดนี้จะเป็นโล่ให้ระดับ N เท่านั้น (หากฮีโร่ระดับ N บนสนามหายหมด การ์ดนี้จะลงสุสานทันที)",
      efEn: "Protect 1 Rank N Hero once. Goes to the graveyard once used or if no Rank N Hero remains on your field.",
      isConditionComplete(ctx) {
        return Boolean(
          ctx.card && (ctx.card._shieldUsed || ctx.card._effectCompleted)
        );
      },
      onBoardChange() {
        if (window.FWGenericVG) window.FWGenericVG.syncRules();
      },
      onUse(ctx) {
        if (!ctx.card || ctx.card._effectCompleted) return;
        const gvg = window.FWGenericVG;
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        if (!gvg || !eng || !st || !st.boardCards) return;

        const isHeroN = (c) =>
          c &&
          c.category === "hero" &&
          String(c.rank || "").toUpperCase() === "N";

        const hasRankNHero = () =>
          HERO_5_SLOTS.some((s) => isHeroN(st.boardCards[s]));

        if (!hasRankNHero()) {
          ctx.card._effectCompleted = true;
          ctx.showToast(
            "⚠️ ไม่มีฮีโร่-เผ่าระดับ N บนสนาม — ชาวบ้าน:ผู้พิทักษ์ตัวน้อย ลงสุสาน"
          );
          if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
            eng.sendToGraveyard(ctx.card, "p");
            st.boardCards[ctx.slotId] = null;
          }
          ctx.render();
          return;
        }

        gvg.clearRulesBySource(ctx.card._uid);
        gvg.registerProtectionRule({
          id: `VG1_${ctx.card._uid}`,
          sourceCard: ctx.card,
          sourceSlotId: ctx.slotId,
          side: "p",
          charges: 1,
          stayUntilDone: true,
          allowedRanks: ["N"],
          targetFilter: (card) => isHeroN(card),
          isValid: hasRankNHero,
          onProtect({ card }) {
            ctx.card._shieldUsed = true;
            ctx.card._effectCompleted = true;
            ctx.showToast(
              `🛡️ ชาวบ้าน:ผู้พิทักษ์ตัวน้อย ปกป้อง "${card.name}" (ระดับ N) สำเร็จ (ไม่เสีย LP)`
            );
            return true;
          },
          onExpire(reason) {
            ctx.card._effectCompleted = true;
            if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
              eng.sendToGraveyard(ctx.card, "p");
              st.boardCards[ctx.slotId] = null;
            }
            if (reason === "TARGET_GONE") {
              ctx.showToast(
                "⚰️ ไม่มีฮีโร่-เผ่าระดับ N บนสนามแล้ว — ผู้พิทักษ์ตัวน้อย ลงสุสาน"
              );
            }
            ctx.render();
          }
        });
        ctx.showToast(
          "🛡️ ชาวบ้าน:ผู้พิทักษ์ตัวน้อย พร้อมปกป้องฮีโร่-เผ่าระดับ N"
        );
        ctx.render();
      }
    },
    /* --- [จบการ์ด: VG1] --- */

    /* --- [เริ่มการ์ด: VG2] --- */
    VG2: {
      id: "VG2",
      tag: "VG",
      dis: "DIS-0000-0000000-0002-VG",
      code: "VG-0000000-0-000000 N",
      name: "ชาวบ้าน:นี่คือปราการสุดท้าย",
      nameEn: "Villagers: The Final Bastion",
      category: "support",
      rank: "N",
      isConditionalStay: true,
      autoEffect: false,
      hasManualEffect: true,
      _shieldUsed: false,
      _effectCompleted: false,
      img: img("VG2"),
      ef: "เอฟเฟก:ใช้การ์ดอัศวินระดับN 1-4ใบ รวมพลังโจมตีบวกเป็นพลังป้องกัน(DEF)ให้อัศวินระดับRถึงSR 1ใบในสนาม (ATKเท่าเดิม) ถ้าป้องกันสำเร็จส่วนต่างจะเข้าLPฝั่งตรงข้าม(ฮีโร่ศัตรูไม่พัง)และKGระดับNที่เลือกจะลดATKเหลือครึ่งนึงจนกว่าจะลงสุสาน ถ้าไม่สำเร็จส่วนต่างเข้าLPเรา KGระดับNที่เลือกลงสุสานทั้งหมด(ฮีโร่ที่ปกป้องรอด)",
      efEn: "Add 1-4 Rank N KG knights' ATK to 1 Rank R/S/SR KG knight as DEF (ATK unchanged). On success: reflect excess to enemy LP (enemy hero survives) and halve chosen N knights' ATK until graveyard. On fail: excess hits your LP, chosen N knights go to graveyard (protected hero survives).",
      isConditionComplete(ctx) {
        return Boolean(
          ctx.card && (ctx.card._shieldUsed || ctx.card._effectCompleted)
        );
      },
      onBoardChange() {
        if (window.FWGenericVG) window.FWGenericVG.syncRules();
      },
      onUse(ctx) {
        if (!ctx.card || ctx.card._effectCompleted) return;
        const gvg = window.FWGenericVG;
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        if (!gvg || !eng || !st || !st.boardCards) return;

        const isKnightN = (c) =>
          c &&
          c.category === "hero" &&
          c.tag === "KG" &&
          String(c.rank || "").toUpperCase() === "N";
        const isTargetRank = (c) =>
          c &&
          c.category === "hero" &&
          c.tag === "KG" &&
          ["R", "S", "SR"].includes(String(c.rank || "").toUpperCase());

        const availableKnights = HERO_5_SLOTS.filter((s) =>
          isKnightN(st.boardCards[s])
        );
        const availableTargets = HERO_5_SLOTS.filter((s) =>
          isTargetRank(st.boardCards[s])
        );

        if (!availableKnights.length || !availableTargets.length) {
          ctx.card._effectCompleted = true;
          ctx.showToast(
            "⚠️ ต้องมี KG ระดับ N 1-4 ใบ และอัศวิน KG ระดับ R/S/SR บนสนาม"
          );
          if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
            eng.sendToGraveyard(ctx.card, "p");
            st.boardCards[ctx.slotId] = null;
          }
          ctx.render();
          return;
        }

        const pickedKnightCards = [];

        const finishPickTarget = () => {
          gvg.hideMultiPickBar();
          ctx.showToast("🎯 จิ้มเลือกอัศวิน KG ระดับ R/S/SR ที่จะปกป้อง");
          eng.startTargetSelection(
            { scope: "hero5", side: "p", filter: (c) => isTargetRank(c) },
            (targetSlotId, targetCard) => {
              if (!targetCard) return;

              const getActiveKnights = () =>
                pickedKnightCards
                  .map((kCard) => ({
                    card: kCard,
                    slotId: gvg.findCardSlot(kCard, HERO_5_SLOTS)
                  }))
                  .filter((x) => Boolean(x.slotId));

              gvg.clearRulesBySource(ctx.card._uid);
              gvg.registerProtectionRule({
                id: `VG2_${ctx.card._uid}`,
                sourceCard: ctx.card,
                sourceSlotId: ctx.slotId,
                side: "p",
                charges: 1,
                stayUntilDone: true,
                allowedRanks: ["R", "S", "SR"],
                targetCard,
                getDefDisplay() {
                  const active = getActiveKnights();
                  const heroBasePower = Number(targetCard.atk) || 0;
                  const knightsSumAtk = active.reduce(
                    (sum, x) => sum + (Number(x.card.atk) || 0),
                    0
                  );
                  return heroBasePower + knightsSumAtk;
                },
                isValid() {
                  const targetStillHere = Boolean(
                    gvg.findCardSlot(targetCard, HERO_5_SLOTS)
                  );
                  const remainKnights = getActiveKnights();
                  return targetStillHere && remainKnights.length > 0;
                },
                onProtect({ card, threatInfo }) {
                  const rawDmg =
                    threatInfo &&
                    (threatInfo.attackPower ??
                      threatInfo.damage ??
                      threatInfo.lpDamage);
                  const dmg = Number(rawDmg) || 0;
                  const active = getActiveKnights();
                  const heroBasePower = Number(card.atk) || 0;
                  const knightsSumAtk = active.reduce(
                    (sum, x) => sum + (Number(x.card.atk) || 0),
                    0
                  );
                  const totalDef = heroBasePower + knightsSumAtk;

                  if (totalDef >= dmg) {
                    const reflectDmg = totalDef - dmg;
                    if (reflectDmg > 0 && typeof eng.modifyLp === "function") {
                      eng.modifyLp("o", -reflectDmg, "VG2_REFLECT_LP");
                    }
                    active.forEach((x) => {
                      if (x.card._origAtk === undefined)
                        x.card._origAtk = Number(x.card.atk) || 0;
                      x.card.atk = Math.floor((Number(x.card.atk) || 0) / 2);
                    });
                    ctx.showToast(
                      `🛡️ ปราการสุดท้ายสำเร็จ! DEF ${totalDef} vs ${dmg}` +
                        (reflectDmg > 0
                          ? ` → สะท้อน ${reflectDmg} เข้า LP ศัตรู`
                          : "") +
                        ` (KG N ${active.length} ใบ ATK ลดครึ่งนึง)`
                    );
                  } else {
                    const overflowDmg = dmg - totalDef;
                    if (overflowDmg > 0 && typeof eng.modifyLp === "function") {
                      eng.modifyLp("p", -overflowDmg, "VG2_OVERFLOW_LP");
                    }
                    active.forEach((x) => {
                      eng.sendToGraveyard(x.card, "p");
                      st.boardCards[x.slotId] = null;
                    });
                    ctx.showToast(
                      `💥 ปราการสุดท้ายแตก! DEF ${totalDef} vs ${dmg} → เข้า LP เรา -${overflowDmg} · KG N ลงสุสานทั้งหมด ("${card.name}" รอด)`
                    );
                  }
                  ctx.card._shieldUsed = true;
                  ctx.card._effectCompleted = true;
                  return true;
                },
                onExpire(reason) {
                  ctx.card._effectCompleted = true;
                  if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
                    eng.sendToGraveyard(ctx.card, "p");
                    st.boardCards[ctx.slotId] = null;
                  }
                  if (reason === "TARGET_GONE") {
                    ctx.showToast(
                      "⚰️ เป้าหมายหรือ KG N หมดสนามแล้ว — ปราการสุดท้าย ลงสุสาน"
                    );
                  }
                  ctx.render();
                }
              });

              const initDef =
                (Number(targetCard.atk) || 0) +
                pickedKnightCards.reduce(
                  (sum, c) => sum + (Number(c.atk) || 0),
                  0
                );
              ctx.showToast(
                `🛡️ ปราการสุดท้ายพร้อมปกป้อง "${
                  targetCard.name
                }" (DEF ${initDef} / ATK ${Number(targetCard.atk) || 0})`
              );
              ctx.render();
            }
          );
        };

        const pickNextKnight = () => {
          const maxPick = Math.min(4, availableKnights.length);
          const remainSlots = availableKnights.filter(
            (s) => !pickedKnightCards.includes(st.boardCards[s])
          );

          if (!remainSlots.length || pickedKnightCards.length >= 4) {
            finishPickTarget();
            return;
          }

          gvg.showMultiPickBar(
            pickedKnightCards.length,
            maxPick,
            () => finishPickTarget(),
            () => {
              ctx.showToast("ยกเลิกการเลือกเป้าหมายปราการสุดท้าย");
            },
            "เลือก KG ระดับ N แล้ว"
          );

          ctx.showToast(
            `🎯 จิ้มเลือกอัศวิน KG ระดับ N (${
              pickedKnightCards.length + 1
            }/${maxPick})`
          );
          eng.startTargetSelection(
            {
              scope: "hero5",
              side: "p",
              filter: (c) => isKnightN(c) && !pickedKnightCards.includes(c)
            },
            (slotId, pickedCard) => {
              if (pickedCard && !pickedKnightCards.includes(pickedCard)) {
                pickedKnightCards.push(pickedCard);
              }
              if (pickedKnightCards.length >= maxPick) {
                finishPickTarget();
              } else {
                pickNextKnight();
              }
            }
          );
        };

        pickNextKnight();
      }
    },
    /* --- [จบการ์ด: VG2] --- */
    
    /* --- [เริ่มการ์ด: VG3] --- */
    VG3: {
      id: "VG3",
      tag: "VG",
      dis: "DIS-0000-0000000-0003-VG",
      code: "VG-0000000-0-000000 SR",
      name: "ชาวบ้านสวนกลับ",
      nameEn: "Counterattack Villager",
      category: "support",
      rank: "SR",
      isNormal: false,
      isCounter: true,
      hasCounterSymbol: true,
      canSetFaceDown: true,
      allowFaceDown: true,
      isConditionalStay: true,
      allowFaceDownWhenConditional: true,
      autoEffect: false,
      hasManualEffect: true,
      _shieldUsed: false,
      _effectCompleted: false,
      img: img("VG3"),
      ef: "เมื่อฝ่ายตรงข้ามโจมตี หงายดึงฮีโร่ช่องสังเวย 1-2 ตัว บวกพลังกับฮีโร่ช่องโจมตีเป็นโล่ป้องกัน (DEF รวม 3 ใบ) ถ้าสำเร็จเลือกทำลายโล่ LP ศัตรู 1 โล่ หรือการ์ดเคาน์เตอร์ศัตรู 1 ใบ ถ้าไม่สำเร็จเสียฮีโร่สังเวย 1 ตัวลงสุสานพร้อมการ์ดนี้",
      efEn: "Counter: Combine 1-2 Sacrifice-slot heroes' ATK with 1 Attack-slot hero as DEF. On success, choose to destroy 1 enemy LP Shield or 1 enemy Counter card. On fail, send 1 chosen Sacrifice hero to the graveyard along with this card.",
      isConditionComplete(ctx) {
        return Boolean(
          ctx.card && (ctx.card._shieldUsed || ctx.card._effectCompleted)
        );
      },
      onBoardChange() {
        if (window.FWGenericVG) window.FWGenericVG.syncRules();
      },
      openSuccessChoiceModal(ctx, eng, st, enemySupSlots) {
        const old = document.getElementById("fw-vg3-choice-modal");
        if (old) old.remove();

        const enemyShields =
          st.shield && st.shield.o
            ? (Number(st.shield.o.val) || 0) + (Number(st.shield.o.reserve) || 0)
            : 0;
        const isEnemyCounter = (c) =>
          Boolean(
            c &&
              (c.isCounter ||
                c.hasCounterSymbol ||
                c.hasLightning ||
                c.faceDown)
          );
        const enemyCounters = enemySupSlots.filter((s) =>
          isEnemyCounter(st.boardCards[s])
        );

        if (enemyShields <= 0 && !enemyCounters.length) {
          ctx.showToast(
            "🛡️ ชาวบ้านสวนกลับสำเร็จ! (ศัตรูไม่มีโล่ LP หรือการ์ดเคาน์เตอร์ให้ทำลาย)"
          );
          return;
        }

        const modal = document.createElement("div");
        modal.id = "fw-vg3-choice-modal";
        modal.style.cssText =
          "position:fixed;inset:0;z-index:10045;background:rgba(4,10,20,0.86);display:flex;align-items:center;justify-content:center;padding:16px;";
        modal.innerHTML = `
          <div style="width:100%;max-width:320px;background:#0f1b2d;border:1.5px solid #38bdf8;border-radius:12px;padding:14px;color:#f8fafc;box-shadow:0 10px 30px rgba(0,0,0,0.7);">
            <div style="font-size:13px;font-weight:700;color:#7dd3fc;margin-bottom:6px;">🛡️ ชาวบ้านสวนกลับป้องกันสำเร็จ!</div>
            <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">เลือกรูปแบบการทำลายฝั่งตรงข้าม 1 อย่าง:</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <button id="fw-vg3-opt-shield" type="button" style="padding:8px 10px;border-radius:7px;border:1px solid #38bdf8;background:#16304f;color:#e0f2fe;font-size:12px;font-weight:700;cursor:pointer;">🛡️ ทำลายโล่ LP ศัตรู 1 โล่ (เหลือ ${enemyShields})</button>
              <button id="fw-vg3-opt-counter" type="button" style="padding:8px 10px;border-radius:7px;border:1px solid #f59e0b;background:#3b2106;color:#fde68a;font-size:12px;font-weight:700;cursor:pointer;">⚡ ทำลายการ์ดเคาน์เตอร์ศัตรู 1 ใบ (มี ${enemyCounters.length} ใบ)</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        const shieldBtn = modal.querySelector("#fw-vg3-opt-shield");
        const counterBtn = modal.querySelector("#fw-vg3-opt-counter");

        if (enemyShields <= 0) {
          shieldBtn.disabled = true;
          shieldBtn.style.opacity = "0.4";
          shieldBtn.style.cursor = "not-allowed";
        }
        if (!enemyCounters.length) {
          counterBtn.disabled = true;
          counterBtn.style.opacity = "0.4";
          counterBtn.style.cursor = "not-allowed";
        }

        shieldBtn.onclick = () => {
          modal.remove();
          const removed =
            typeof eng.useShield === "function" ? eng.useShield("o", 1) : 0;
          ctx.showToast(
            removed > 0
              ? `💥 ชาวบ้านสวนกลับ: ทำลายโล่ LP ศัตรู -${removed} โล่!`
              : "⚠️ ศัตรูไม่มีโล่ LP ให้ทำลาย"
          );
          ctx.render();
        };

        counterBtn.onclick = () => {
          modal.remove();
          ctx.showToast("🎯 จิ้มเลือกการ์ดเคาน์เตอร์ฝั่งตรงข้าม 1 ใบเพื่อทำลาย");
          eng.startTargetSelection(
            {
              scope: "support",
              side: "o",
              filter: (c) => isEnemyCounter(c)
            },
            (targetSlotId, targetCard) => {
              if (!targetSlotId) return;
              eng.destroyCardAtSlot(targetSlotId, "VG3_COUNTER_BREAK");
              ctx.showToast(
                `⚡ ชาวบ้านสวนกลับ: ทำลาย "${
                  targetCard && !targetCard.faceDown
                    ? targetCard.name
                    : "การ์ดเคาน์เตอร์ศัตรู"
                }" สำเร็จ!`
              );
              ctx.render();
            }
          );
        };
      },
      onUse(ctx) {
        if (!ctx.card || ctx.card._effectCompleted) return;
        const self = this;
        const gvg = window.FWGenericVG;
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        if (!gvg || !eng || !st || !st.boardCards) return;

        const ATK_SLOTS = ["p-r1-s0", "p-r1-s1"];
        const SAC_SLOTS = ["p-r2-s1", "p-r2-s2", "p-r2-s3"];
        const HERO_5_SLOTS = [
          "p-r1-s0",
          "p-r1-s1",
          "p-r2-s1",
          "p-r2-s2",
          "p-r2-s3"
        ];
        const ENEMY_SUP_SLOTS = ["o-r3-s1", "o-r3-s2", "o-r3-s3", "o-r3-s4"];

        const availableSac = SAC_SLOTS.filter((s) => Boolean(st.boardCards[s]));
        const availableAtk = ATK_SLOTS.filter((s) => Boolean(st.boardCards[s]));

        if (!availableSac.length || !availableAtk.length) {
          ctx.card._effectCompleted = true;
          ctx.showToast(
            "⚠️ ต้องมีฮีโร่ช่องสังเวย 1-2 ตัว และฮีโร่ช่องโจมตีอย่างน้อย 1 ตัว — ชาวบ้านสวนกลับ ลงสุสาน"
          );
          if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
            eng.sendToGraveyard(ctx.card, "p");
            st.boardCards[ctx.slotId] = null;
          }
          ctx.render();
          return;
        }

        const pickedSacCards = [];

        const finishPickTarget = () => {
          gvg.hideMultiPickBar();
          ctx.showToast("🎯 จิ้มเลือกฮีโร่ช่องโจมตี 1 ตัวที่จะปกป้อง");
          eng.startTargetSelection(
            { scope: "attack", side: "p" },
            (targetSlotId, targetCard) => {
              if (!targetCard) return;

              const getActiveSac = () =>
                pickedSacCards
                  .map((sCard) => ({
                    card: sCard,
                    slotId: gvg.findCardSlot(sCard, HERO_5_SLOTS)
                  }))
                  .filter((x) => Boolean(x.slotId));

              gvg.clearRulesBySource(ctx.card._uid);
              gvg.registerProtectionRule({
                id: `VG3_${ctx.card._uid}`,
                sourceCard: ctx.card,
                sourceSlotId: ctx.slotId,
                side: "p",
                charges: 1,
                stayUntilDone: true,
                targetCard,
                getDefDisplay() {
                  const active = getActiveSac();
                  const heroBasePower = Number(targetCard.atk) || 0;
                  const sacSumAtk = active.reduce(
                    (sum, x) => sum + (Number(x.card.atk) || 0),
                    0
                  );
                  const clashDefBonus =
                    st._activeClash && st._activeClash.active
                      ? Number(st._activeClash.defBonus) || 0
                      : 0;
                  return heroBasePower + sacSumAtk + clashDefBonus;
                },
                isValid() {
                  const targetStillHere = Boolean(
                    gvg.findCardSlot(targetCard, HERO_5_SLOTS)
                  );
                  return targetStillHere && getActiveSac().length > 0;
                },
                onProtect({ card, slotId, threatInfo }) {
                  const rawDmg =
                    threatInfo &&
                    (threatInfo.attackPower ??
                      threatInfo.damage ??
                      threatInfo.lpDamage);
                  const active = getActiveSac();
                  const heroBasePower = Number(card.atk) || 0;
                  const sacSumAtk = active.reduce(
                    (sum, x) => sum + (Number(x.card.atk) || 0),
                    0
                  );

                  // ดึงโบนัสเสริมพลังจาก FWComboPlus (MCVSVG / ➕) ถ้าระหว่างศึกมีการเสริมพลัง
                  const clash =
                    st._activeClash && st._activeClash.active
                      ? st._activeClash
                      : null;
                  const atkBonus = clash ? Number(clash.atkBonus) || 0 : 0;
                  const defBonus = clash ? Number(clash.defBonus) || 0 : 0;

                  const dmg = (Number(rawDmg) || 0) + atkBonus;
                  const totalDef = heroBasePower + sacSumAtk + defBonus;

                  const vg4Clash =
                    (threatInfo &&
                      (threatInfo.isVG4Clash || threatInfo.vg4Card) && {
                        card: threatInfo.vg4Card || null,
                        slotId: threatInfo.vg4SlotId || null,
                        side: threatInfo.vg4Side || "o"
                      }) ||
                    (st._vg4Clash && st._vg4Clash.active ? st._vg4Clash : null);

                  const cleanupVG4 = () => {
                    if (vg4Clash) {
                      const vSide = vg4Clash.side || "o";
                      if (
                        vg4Clash.slotId &&
                        st.boardCards[vg4Clash.slotId]
                      ) {
                        const vCard = st.boardCards[vg4Clash.slotId];
                        eng.sendToGraveyard(vCard, vSide);
                        st.boardCards[vg4Clash.slotId] = null;
                      } else if (vg4Clash.card) {
                        eng.sendToGraveyard(vg4Clash.card, vSide);
                      }
                      st._vg4Clash = null;
                    }
                    // ปิดศึก FWComboPlus + เก็บการ์ดที่จั่วในศึกคืนเด็ค + ปลดล็อกช่องสนาม
                    if (
                      window.FWComboPlus &&
                      typeof window.FWComboPlus.resolveClash === "function" &&
                      window.FWComboPlus.isClashActive()
                    ) {
                      window.FWComboPlus.resolveClash();
                    }
                  };

                  if (totalDef >= dmg) {
                    if (vg4Clash) {
                      cleanupVG4();
                      ctx.showToast(
                        `🛡️ ชาวบ้านสวนกลับชนะศึก! DEF ${totalDef} vs ${dmg} — ฟ้าผ่าชาวบ้าน (ชับไว) แพ้และถูกทำลายทันที!`
                      );
                    } else {
                      cleanupVG4();
                      ctx.showToast(
                        `🛡️ ชาวบ้านสวนกลับสำเร็จ! DEF ${totalDef} vs ${dmg}`
                      );
                    }
                    setTimeout(() => {
                      self.openSuccessChoiceModal(ctx, eng, st, ENEMY_SUP_SLOTS);
                    }, 0);
                  } else {
                    const overflowDmg = dmg - totalDef;
                    if (overflowDmg > 0 && typeof eng.modifyLp === "function") {
                      eng.modifyLp("p", -overflowDmg, "VG3_OVERFLOW_LP");
                    }

                    if (vg4Clash) {
                      let wipedCount = 0;
                      const atkSlot =
                        slotId || gvg.findCardSlot(card, HERO_5_SLOTS);
                      if (atkSlot && st.boardCards[atkSlot]) {
                        eng.sendToGraveyard(st.boardCards[atkSlot], "p");
                        st.boardCards[atkSlot] = null;
                        wipedCount += 1;
                      }
                      active.forEach((x) => {
                        if (x.slotId && st.boardCards[x.slotId]) {
                          eng.sendToGraveyard(st.boardCards[x.slotId], "p");
                          st.boardCards[x.slotId] = null;
                          wipedCount += 1;
                        }
                      });
                      const brokenShields =
                        typeof eng.useShield === "function"
                          ? eng.useShield("p", 2)
                          : 0;
                      cleanupVG4();
                      ctx.showToast(
                        `⚡ ฟ้าผ่าชาวบ้านเจาะแตก! DEF ${totalDef} vs ${dmg} → เหมาเข่งยกตี้ ${wipedCount} ตัวลงสุสานพร้อมชาวบ้าน + ทำลายโล่ LP -${brokenShields} โล่!`
                      );
                    } else if (active.length === 1) {
                      const lost = active[0];
                      eng.sendToGraveyard(lost.card, "p");
                      st.boardCards[lost.slotId] = null;
                      cleanupVG4();
                      ctx.showToast(
                        `💥 ชาวบ้านสวนกลับแตก! DEF ${totalDef} vs ${dmg} → เข้า LP เรา -${overflowDmg} · "${lost.card.name}" ลงสุสานพร้อมชาวบ้าน`
                      );
                    } else if (active.length >= 2) {
                      const sacList = active.map((x) => x.card);
                      cleanupVG4();
                      ctx.showToast(
                        `💥 ชาวบ้านสวนกลับแตก! DEF ${totalDef} vs ${dmg} → จิ้มเลือกฮีโร่สังเวย 1 ตัวลงสุสาน`
                      );
                      setTimeout(() => {
                        eng.startTargetSelection(
                          {
                            scope: "hero5",
                            side: "p",
                            filter: (c) => sacList.includes(c)
                          },
                          (sacSlotId, sacCard) => {
                            if (!sacSlotId || !sacCard) return;
                            eng.sendToGraveyard(sacCard, "p");
                            st.boardCards[sacSlotId] = null;
                            ctx.showToast(
                              `⚰️ ส่ง "${sacCard.name}" ลงสุสานพร้อมชาวบ้านสวนกลับ`
                            );
                            ctx.render();
                          }
                        );
                      }, 0);
                    }
                  }

                  ctx.card._shieldUsed = true;
                  ctx.card._effectCompleted = true;
                  return true;
                },
                onExpire(reason) {
                  ctx.card._effectCompleted = true;
                  if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
                    eng.sendToGraveyard(ctx.card, "p");
                    st.boardCards[ctx.slotId] = null;
                  }
                  if (reason === "TARGET_GONE") {
                    ctx.showToast(
                      "⚰️ ฮีโร่เป้าหมายหรือฮีโร่สังเวยหายจากสนาม — ชาวบ้านสวนกลับ ลงสุสาน"
                    );
                  }
                  ctx.render();
                }
              });

              const initDef =
                (Number(targetCard.atk) || 0) +
                pickedSacCards.reduce(
                  (sum, c) => sum + (Number(c.atk) || 0),
                  0
                );
              ctx.showToast(
                `🛡️ ชาวบ้านสวนกลับพร้อมปกป้อง "${targetCard.name}" (DEF ${initDef})`
              );
              ctx.render();
            }
          );
        };

        const pickNextSac = () => {
          const maxPick = Math.min(2, availableSac.length);
          const remainSlots = availableSac.filter(
            (s) => !pickedSacCards.includes(st.boardCards[s])
          );

          if (!remainSlots.length || pickedSacCards.length >= 2) {
            finishPickTarget();
            return;
          }

          gvg.showMultiPickBar(
            pickedSacCards.length,
            maxPick,
            () => finishPickTarget(),
            () => {
              ctx.showToast("ยกเลิกการเลือกเป้าหมายชาวบ้านสวนกลับ");
            },
            "เลือกฮีโร่สังเวยแล้ว"
          );

          ctx.showToast(
            `🎯 จิ้มเลือกฮีโร่ช่องสังเวย (${pickedSacCards.length + 1}/${maxPick})`
          );
          eng.startTargetSelection(
            {
              scope: "sacrifice",
              side: "p",
              filter: (c) => Boolean(c) && !pickedSacCards.includes(c)
            },
            (slotId, pickedCard) => {
              if (pickedCard && !pickedSacCards.includes(pickedCard)) {
                pickedSacCards.push(pickedCard);
              }
              if (pickedSacCards.length >= maxPick) {
                finishPickTarget();
              } else {
                pickNextSac();
              }
            }
          );
        };

        pickNextSac();
      }
    },
    /* --- [จบการ์ด: VG3] --- */

    /* --- [เริ่มการ์ด: VG4] --- */
    VG4: {
      id: "VG4",
      tag: "VG",
      dis: "DIS-0000-0000000-0004-VG",
      code: "VG-0000000-0-000000 SR",
      name: "ฟ้าผ่าชาวบ้าน",
      nameEn: "Villager Lightning",
      category: "support",
      rank: "SR",
      isNormal: false,
      isQuick: true,
      hasLightning: true,
      isCounter: true,
      canSetFaceDown: true,
      allowFaceDown: true,
      autoEffect: false,
      hasManualEffect: true,
      img: img("VG4"),
      ef: "ทำลายโล่ฝ่ายตรงข้าม 2 ใบทันที (ชับไว)",
      efEn: "Destroy 2 enemy LP Shields immediately (Quick).",
      onUse(ctx) {
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        if (!eng || !st) return;

        const ownerSide =
          ctx.side || (ctx.slotId && ctx.slotId.startsWith("o-") ? "o" : "p");
        const enemySide = ownerSide === "p" ? "o" : "p";

        // ตรวจว่าอีกฝั่งมี VG3 (ชาวบ้านสวนกลับ) หรือ VG สายฟ้าระดับ SR เปิด/คว่ำรอปะทะอยู่ไหม
        const board = st.boardCards || {};
        const enemySupSlots =
          enemySide === "o"
            ? ["o-r3-s1", "o-r3-s2", "o-r3-s3", "o-r3-s4"]
            : ["p-r3-s0", "p-r3-s1", "p-r3-s2", "p-r3-s3"];
        const hasVG3OrSameRankLightning =
          Boolean(ctx.clashWithVG3) ||
          enemySupSlots.some((s) => {
            const c = board[s];
            if (!c) return false;
            const sameRank = String(c.rank || "").toUpperCase() === "SR";
            const isVG3 = c.id === "VG3";
            const isVgLightningSR =
              c.tag === "VG" && sameRank && Boolean(c.hasLightning || c.isQuick);
            return isVG3 || isVgLightningSR;
          });

        // กรณีเปิดสู้ชนกับ VG3 หรือ VG สายฟ้าระดับ SR เดียวกัน -> เปิดศึกดวล FWComboPlus (ใช้ ➕ MCVSVG ได้)
        if (hasVG3OrSameRankLightning) {
          st._vg4Clash = {
            active: true,
            side: ownerSide,
            card: ctx.card || null,
            slotId: ctx.slotId || null
          };

          if (
            window.FWComboPlus &&
            typeof window.FWComboPlus.startClash === "function" &&
            !window.FWComboPlus.isClashActive()
          ) {
            const initAtk = Number(ctx.attackPower) || 0;
            const initDef = Number(ctx.defendPower) || 0;
            window.FWComboPlus.startClash(initAtk, initDef, {
              source: "VG4_VS_VG3",
              vg4SlotId: ctx.slotId || null,
              vg4Side: ownerSide,
              drawCount: 2
            });
          }

          ctx.showToast(
            "⚡ ฟ้าผ่าชาวบ้าน (ชับไว) เปิดศึกปะทะ VG3! เสริมพลังด้วยการ์ด ➕ (MCVSVG) ได้ — ถ้าเจาะแตกเหมาเข่งยกตี้ + ทำลาย 2 โล่"
          );
          ctx.render();
          return;
        }

        // กรณีเปิดใช้ทั่วไป: ทำลายโล่ LP ฝ่ายตรงข้าม 2 โล่ทันทีแล้วลงสุสาน
        const removed =
          typeof eng.useShield === "function"
            ? eng.useShield(enemySide, 2)
            : 0;
        if (removed > 0) {
          ctx.showToast(
            `⚡ ฟ้าผ่าชาวบ้าน (ชับไว): ทำลายโล่ฝ่ายตรงข้าม -${removed} โล่ทันที!`
          );
        } else {
          ctx.showToast(
            "⚡ ฟ้าผ่าชาวบ้าน (ชับไว): ฝ่ายตรงข้ามไม่มีโล่ให้ทำลาย (เสียการ์ดฟรี)"
          );
        }

        if (
          ctx.slotId &&
          st.boardCards &&
          st.boardCards[ctx.slotId] === ctx.card
        ) {
          eng.sendToGraveyard(ctx.card, ownerSide);
          st.boardCards[ctx.slotId] = null;
        }
        ctx.render();
      }
    },
    /* --- [จบการ์ด: VG4] --- */
    
    /* --- [เริ่มการ์ด: VG5] --- */
    VG5: {
      id: "VG5",
      tag: "VG",
      dis: "DIS-0000-0000000-0005-VG",
      code: "VG-0000000-0-0000000 N",
      name: "โล่ชาวบ้าน",
      nameEn: "Villager Shield",
      category: "support",
      rank: "N",
      isNormal: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      img: img("VG5"),
      ef: "สร้างโล่ป้องกัน LP 1 ครั้ง",
      efEn: "Gain 1 LP Shield.",
      onUse(ctx) {
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        const ownerSide =
          ctx.side || (ctx.slotId && ctx.slotId.startsWith("o-") ? "o" : "p");

        let added = 0;
        if (eng && typeof eng.addShield === "function") {
          const res = eng.addShield(ownerSide, 1);
          added = typeof res === "number" ? res : 1;
        } else if (st && st.shield && st.shield[ownerSide]) {
          const sh = st.shield[ownerSide];
          const maxVal = Number(sh.max) || 5;
          const curVal = Number(sh.val) || 0;
          if (curVal < maxVal) {
            sh.val = curVal + 1;
          } else {
            sh.reserve = (Number(sh.reserve) || 0) + 1;
          }
          added = 1;
        }

        if (added > 0) {
          const sh = st && st.shield && st.shield[ownerSide];
          const val = sh ? Number(sh.val) || 0 : "";
          const maxVal = sh ? Number(sh.max) || 5 : 5;
          const resv = sh ? Number(sh.reserve) || 0 : 0;
          const reserveText = resv > 0 ? ` (สำรอง +${resv})` : "";
          ctx.showToast(
            `🛡️ โล่ชาวบ้าน: สร้างโล่ป้องกัน LP +${added} โล่! (${val}/${maxVal}${reserveText})`
          );
        } else {
          ctx.showToast("⚠️ โล่ชาวบ้าน: ไม่สามารถเพิ่มโล่ LP ได้");
        }

        if (typeof ctx.render === "function") ctx.render();
      }
    },
    /* --- [จบการ์ด: VG5] --- */

    /* --- [เริ่มการ์ด: VG6] --- */
    VG6: {
      id: "VG6",
      tag: "VG",
      dis: "DIS-0000-0000000-0006-VG",
      code: "VG-0000000-0-000000 R",
      name: "ชาวบ้านทำลายโล่",
      nameEn: "Shield Breaker Villager",
      category: "support",
      rank: "R",
      isNormal: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      img: img("VG6"),
      ef: "ทำลายโล่ฝ่ายตรงข้าม 1 โล่",
      efEn: "Destroy 1 enemy LP Shield.",
      onUse(ctx) {
        const eng = ctx.engine || window.FWEngine;
        const removed =
          eng && typeof eng.useShield === "function"
            ? eng.useShield("o", 1)
            : 0;
        if (removed > 0) {
          ctx.showToast(
            `🔨 ชาวบ้านทำลายโล่: ทำลายโล่ฝ่ายตรงข้าม -${removed} โล่!`
          );
        } else {
          ctx.showToast(
            "🔨 ชาวบ้านทำลายโล่: ฝ่ายตรงข้ามไม่มีโล่ให้ทำลาย (เสียการ์ดฟรี)"
          );
        }
      }
    },
    /* --- [จบการ์ด: VG6] --- */
    
    /* --- [เริ่มการ์ด: VG7] --- */
    VG7: {
      id: "VG7",
      tag: "VG",
      dis: "DIS-0000-0000000-0007-VG",
      code: "VG-0000000-0-0000000 S",
      name: "ผู้พิทักษ์หมู่บ้าน",
      nameEn: "Village Guardian",
      category: "support",
      rank: "S",
      isNormal: true,
      autoEffect: false,
      hasManualEffect: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      img: img("VG7"),
      ef: "สร้างโล่ป้องกัน LP 3 ครั้ง",
      efEn: "Gain 3 LP Shields.",
      onUse(ctx) {
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        const ownerSide =
          ctx.side || (ctx.slotId && ctx.slotId.startsWith("o-") ? "o" : "p");
        const amount = 3;

        let added = 0;
        if (eng && typeof eng.addShield === "function") {
          const res = eng.addShield(ownerSide, amount);
          added = typeof res === "number" ? res : amount;
        } else if (st && st.shield && st.shield[ownerSide]) {
          const sh = st.shield[ownerSide];
          const maxVal = Number(sh.max) || 5;
          const curVal = Number(sh.val) || 0;
          const room = Math.max(0, maxVal - curVal);
          const toMain = Math.min(amount, room);
          const toReserve = amount - toMain;
          sh.val = curVal + toMain;
          if (toReserve > 0) {
            sh.reserve = (Number(sh.reserve) || 0) + toReserve;
          }
          added = amount;
        }

        if (added > 0) {
          const sh = st && st.shield && st.shield[ownerSide];
          const val = sh ? Number(sh.val) || 0 : "";
          const maxVal = sh ? Number(sh.max) || 5 : 5;
          const resv = sh ? Number(sh.reserve) || 0 : 0;
          const reserveText = resv > 0 ? ` (สำรอง +${resv})` : "";
          ctx.showToast(
            `🛡️ ผู้พิทักษ์หมู่บ้าน: สร้างโล่ป้องกัน LP +${added} โล่! (${val}/${maxVal}${reserveText})`
          );
        } else {
          ctx.showToast("⚠️ ผู้พิทักษ์หมู่บ้าน: ไม่สามารถเพิ่มโล่ LP ได้");
        }

        if (typeof ctx.render === "function") ctx.render();
      }
    },
    /* --- [จบการ์ด: VG7] --- */
    
    /* --- [เริ่มการ์ด: VG8] --- */
    VG8: {
      id: "VG8",
      tag: "VG",
      dis: "DIS-0000-0000000-0008-VG",
      code: "VG-0000000-0-0000000 SSS",
      name: "โล่ที่แข็งแกร่งที่สุด",
      nameEn: "The Strongest Shield",
      category: "support",
      rank: "SSS",
      isConditionalStay: true,
      canSetFaceDown: false,
      allowFaceDown: false,
      autoEffect: false,
      hasManualEffect: true,
      _shieldAdded: false,
      _shieldUsed: false,
      _effectCompleted: false,
      _ruleActive: false,
      _protectsLeft: 2,
      img: img("VG8"),
      ef: "เอฟเฟก: เพิ่มโล่ LP 5 ป้องกันฮีโร่-เผ่า 2 ครั้ง การ์ดใบนี้จะอยู่ในสนามจนกว่าป้องกันจะครบ 2 ครั้งและลงสุสาน 🛡️",
      efEn: "Gain 5 LP Shields. Protect your Hero cards 2 times. Stays on the field until all 2 protections are used, then goes to the graveyard.",
      isConditionComplete(ctx) {
        return Boolean(
          ctx.card && (ctx.card._shieldUsed || ctx.card._effectCompleted)
        );
      },
      onBoardChange() {
        if (window.FWGenericVG) window.FWGenericVG.syncRules();
      },
      onUse(ctx) {
        if (!ctx.card || ctx.card._effectCompleted) return;
        const gvg = window.FWGenericVG;
        const eng = ctx.engine || window.FWEngine;
        const st = ctx.state || (eng && eng.state);
        if (!gvg || !eng || !st || !st.boardCards) return;

        const ownerSide =
          ctx.side || (ctx.slotId && ctx.slotId.startsWith("o-") ? "o" : "p");

        if (ctx.card._protectsLeft === undefined) {
          ctx.card._protectsLeft = 2;
        }

        // กันกดซ้ำแล้วได้โล่ LP +5 ฟรี หรือรีเซ็ตจำนวนครั้งป้องกัน
        if (ctx.card._ruleActive) {
          ctx.showToast(
            `🛡️ โล่ที่แข็งแกร่งที่สุด ทำงานอยู่แล้ว (เหลือป้องกัน ${ctx.card._protectsLeft}/2 ครั้ง)`
          );
          return;
        }

        // 1) เพิ่มโล่ LP +5 (ทำครั้งเดียวตอนเปิดใช้)
        if (!ctx.card._shieldAdded) {
          let added = 0;
          if (typeof eng.addShield === "function") {
            const res = eng.addShield(ownerSide, 5);
            added = typeof res === "number" ? res : 5;
          } else if (st.shield && st.shield[ownerSide]) {
            const sh = st.shield[ownerSide];
            const maxVal = Number(sh.max) || 5;
            for (let i = 0; i < 5; i += 1) {
              if ((Number(sh.val) || 0) < maxVal) {
                sh.val = (Number(sh.val) || 0) + 1;
              } else {
                sh.reserve = (Number(sh.reserve) || 0) + 1;
              }
            }
            added = 5;
          }
          ctx.card._shieldAdded = true;

          const sh = st.shield && st.shield[ownerSide];
          const val = sh ? Number(sh.val) || 0 : "";
          const maxVal = sh ? Number(sh.max) || 5 : 5;
          const resv = sh ? Number(sh.reserve) || 0 : 0;
          const reserveText = resv > 0 ? ` (สำรอง +${resv})` : "";
          ctx.showToast(
            `🛡️ โล่ที่แข็งแกร่งที่สุด: เพิ่มโล่ LP +${added}! (${val}/${maxVal}${reserveText})`
          );
        }

        // 2) ป้องกันฮีโร่-เผ่า 2 ครั้ง อยู่บนสนามจนกว่าจะครบ 2 ครั้ง
        gvg.clearRulesBySource(ctx.card._uid);
        ctx.card._ruleActive = true;

        gvg.registerProtectionRule({
          id: `VG8_${ctx.card._uid}`,
          sourceCard: ctx.card,
          sourceSlotId: ctx.slotId,
          side: ownerSide,
          charges: ctx.card._protectsLeft,
          stayUntilDone: true,
          targetFilter: (card) => Boolean(card && card.category === "hero"),
          isValid: () => !ctx.card._effectCompleted,
          onProtect({ card, threatInfo }) {
            const lpDmg = Number(threatInfo && threatInfo.lpDamage) || 0;
            if (lpDmg > 0 && typeof eng.modifyLp === "function") {
              eng.modifyLp(ownerSide, -lpDmg, "VG8_LP_DAMAGE");
            }
            ctx.card._protectsLeft = Math.max(
              0,
              (Number(ctx.card._protectsLeft) || 1) - 1
            );
            if (ctx.card._protectsLeft <= 0) {
              ctx.card._shieldUsed = true;
              ctx.card._effectCompleted = true;
              ctx.card._ruleActive = false;
              ctx.showToast(
                `🛡️ โล่ที่แข็งแกร่งที่สุด ปกป้อง "${card.name}" (ครบ 2/2 ครั้ง) → ลงสุสาน`
              );
            } else {
              ctx.showToast(
                `🛡️ โล่ที่แข็งแกร่งที่สุด ปกป้อง "${card.name}" สำเร็จ (เหลือป้องกัน ${ctx.card._protectsLeft}/2 ครั้ง)`
              );
            }
            return true;
          },
          onExpire() {
            ctx.card._effectCompleted = true;
            ctx.card._ruleActive = false;
            if (ctx.slotId && st.boardCards[ctx.slotId] === ctx.card) {
              eng.sendToGraveyard(ctx.card, ownerSide);
              st.boardCards[ctx.slotId] = null;
            }
            ctx.render();
          }
        });

        ctx.render();
      }
    },
    /* --- [จบการ์ด: VG8] --- */

    /* --- [เริ่มการ์ด: MCVSVG1] --- */
    MCVSVG1: {
      id: "MCVSVG1",
      tag: "MCVSVG",
      dis: "DIS-0000-000000-0001-MCVSVG",
      code: "MCVSVG-0000000-0-0000000",
      name: "พ่อค้าปะทะชาวบ้าน",
      nameEn: "Merchant vs Villager",
      category: "support",
      isMcvsvg: true,
      hasComboPlus: true,
      isNormal: false,
      canSetFaceDown: true,
      allowFaceDown: true,
      autoEffect: false,
      hasManualEffect: true,
      atkEffect: { type: "ATK_BUFF", value: 500 },
      defEffect: { type: "DEF_BUFF", value: 500 },
      comboBonus: 500,
      img: img("MCVSVG1"),
      ef: "ฝั่งไหนโจมตีก็ใช้ได้แค่ฝั่งโจมตี ฝั่งไหนตั้งรับก็ใช้ได้ฝั่งตั้งรับ",
      efEn: "Attacker side uses ATK effect only. Defender side uses DEF effect only.",
      onUse(ctx) {
        const cp = window.FWComboPlus;
        if (!cp || !cp.isClashActive()) {
          if (ctx.card) ctx.card.faceDown = true;
          ctx.showToast("การ์ด MCVSVG ใช้ได้เฉพาะตอนเกิดศึกปะทะเท่านั้น!");
          if (typeof ctx.render === "function") ctx.render();
          return;
        }
        const ownerSide = ctx.slotId && ctx.slotId.startsWith("o-") ? "o" : "p";
        const eff = cp.getOwnerClashEffect(ctx.card, ownerSide);
        if (!eff) return;

        cp.addClashBonus(eff.side, eff.amount, ctx.card);
        cp.sendToSpecialDis(ctx.card, ownerSide);

        if (ctx.slotId && ctx.state.boardCards[ctx.slotId] === ctx.card) {
          ctx.state.boardCards[ctx.slotId] = null;
        }
        ctx.render();
      }

    },
    /* --- [จบการ์ด: MCVSVG1] --- */
    
    /* --- [เริ่มการ์ด: SD1] --- */
    SD1: {
      id: "SD1",
      tag: "SD",
      dis: "DIS-0000-0000000-0001-SD",
      code: "SD-0000000-0-0000000",
      name: "อาณาจักรของเหล่าอัศวิน",
      nameEn: "Kingdom of Knights",
      category: "field",
      img: img("SD1"),
      ef: "เพิ่มพลังโจมตีให้อัศวินทุกตัว 300 จะไม่เพิ่มให้อัศวินที่เคยได้รับพลังโจมตีไปแล้ว · เทิร์นละครั้งสามารถชุบชีวิตอัศวินระดับ N กับ R กลับขึ้นมือได้ 1 ใบเท่านั้น ถ้าใบที่ชุบมาแล้วไม่ได้ลงสนามจะกลับคืนสุสานเหมือนเดิม · เมื่ออัศวินโจมตีจะไม่ได้รับผลของการ์ด Support ทุกชนิดจนกว่าจะจบเทิร์น",
      efEn: "Your Knight (KG) heroes gain +300 ATK (does not stack on already-buffed Knights; reverted when leaving the field or when Field leaves play). Once per turn: Pick 1 Rank N/R Knight from graveyard to hand (returns to graveyard if not played). When a Knight attacks, it is unaffected by Support cards until end of turn.",
      autoEffect: true,
      hasManualEffect: true,
      isEnemySupportBlocked(state) {
        if (!state || !state.boardCards) return false;
        const fieldCard = state.boardCards["p-r2-s4"];
        if (!fieldCard || fieldCard.id !== "SD1" || fieldCard.faceDown) return false;
        if (state.activeSide !== "p") return false;

        const ATK_SLOTS = ["p-r1-s0", "p-r1-s1"];
        return ATK_SLOTS.some((slotId) => {
          const c = state.boardCards[slotId];
          return Boolean(c && !c.faceDown && hasTag(c, "KG"));
        });
      },
      stripBuffFromCard(card) {
        if (card && card._sd1Buffed) {
          card.atk = Math.max(0, (Number(card.atk) || 0) - 300);
          delete card._sd1Buffed;
          return true;
        }
        return false;
      },
      revertAllBuffs(ctx, announce = true) {
        let reverted = 0;
        const board = (ctx && ctx.state && ctx.state.boardCards) || {};
        HERO_5_SLOTS.forEach((s) => {
          if (this.stripBuffFromCard(board[s])) {
            reverted += 1;
          }
        });
        if (
          announce &&
          reverted > 0 &&
          ctx &&
          typeof ctx.showToast === "function"
        ) {
          ctx.showToast(
            `อาณาจักรอัศวินลงสุสาน: คืนค่า ATK เดิมให้ KG (${reverted} ตัว)`
          );
        }
        return reverted;
      },
      ensureGraveWatcher(ctx) {
        if (window._sd1GraveWatcherInstalled) return;
        window._sd1GraveWatcherInstalled = true;

        const self = this;
        const checkAndRevert = () => {
          const eng = window.FWEngine;
          if (!eng || !eng.state || !eng.state.boardCards) return;
          const fieldCard = eng.state.boardCards["p-r2-s4"];
          if (!fieldCard || fieldCard.id !== "SD1" || fieldCard.faceDown) {
            const reverted = self.revertAllBuffs(
              { state: eng.state, showToast: eng.showToast },
              true
            );
            if (reverted > 0) eng.render();
          }
        };

        const prevPlayed = window.onFirewallCardPlayed;
        window.onFirewallCardPlayed = function (card, slotId) {
          if (typeof prevPlayed === "function") prevPlayed(card, slotId);
          checkAndRevert();
        };

        if (
          ctx &&
          ctx.engine &&
          typeof ctx.engine.sendToGraveyard === "function"
        ) {
          const origSend = ctx.engine.sendToGraveyard;
          ctx.engine.sendToGraveyard = function (card, side) {
            self.stripBuffFromCard(card);
            const res = origSend.call(this, card, side);
            if (card && card.id === "SD1") checkAndRevert();
            return res;
          };
        }
      },
      onPlay(ctx) {
        this.ensureGraveWatcher(ctx);
        this.onBoardChange(ctx);
      },
      onBoardChange(ctx) {
        const fieldCard =
          ctx &&
          ctx.state &&
          ctx.state.boardCards &&
          ctx.state.boardCards["p-r2-s4"];
        if (!fieldCard || fieldCard.id !== "SD1" || fieldCard.faceDown) {
          this.revertAllBuffs(ctx, true);
          return;
        }
        let buffed = 0;
        getMyFaceUpByTag(ctx.state, "KG").forEach((s) => {
          const c = ctx.state.boardCards[s];
          if (c && !c._sd1Buffed) {
            c.atk = (Number(c.atk) || 0) + 300;
            c._sd1Buffed = true;
            buffed += 1;
          }
        });
        if (buffed > 0) {
          ctx.showToast(`อาณาจักรอัศวิน: บัฟ KG +300 ATK (${buffed} ตัว)`);
        }
      },
      onDestroy(ctx) {
        this.revertAllBuffs(ctx, true);
      },
      onUse(ctx) {
        if (ctx.card._lastReviveTurn === ctx.state.turn) {
          ctx.showToast("เทิร์นนี้ใช้ชุบจากสุสานไปแล้ว");
          return;
        }
        const gy = ctx.state.graveyard.p;
        const candidates = [];
        gy.forEach((c, idx) => {
          const r = String(c.rank || "").toUpperCase();
          if (hasTag(c, "KG") && (r === "N" || r === "R")) {
            candidates.push({ card: c, gyIndex: idx });
          }
        });
        if (!candidates.length) {
          ctx.showToast("ไม่มีอัศวิน (KG) ระดับ N หรือ R ในสุสาน");
          return;
        }
        openGravePicker(
          "เลือกชุบ KG (N/R) จากสุสาน",
          candidates,
          (pickedIdx) => {
            const revived = gy.splice(pickedIdx, 1)[0];
            if (!revived) return;
            this.stripBuffFromCard(revived);
            revived._sd1TempHand = true;
            ctx.state.hand.push(revived);
            ctx.card._lastReviveTurn = ctx.state.turn;
            ctx.showToast(
              `ชุบ ${revived.name} ขึ้นมือ! (ไม่ลงในเทิร์นนี้จะกลับสุสาน)`
            );
            ctx.render();
          }
        );
      },
      onTurnEnd(ctx) {
        if (ctx.info && ctx.info.activeSide !== "p") return;
        const hand = (ctx.state && ctx.state.hand) || [];
        let returned = 0;
        for (let i = hand.length - 1; i >= 0; i -= 1) {
          if (hand[i] && hand[i]._sd1TempHand) {
            const c = hand.splice(i, 1)[0];
            delete c._sd1TempHand;
            this.stripBuffFromCard(c);
            ctx.engine.sendToGraveyard(c, "p");
            returned += 1;
          }
        }
        if (returned > 0) {
          ctx.showToast(
            `การ์ดชุบจาก SD1 ไม่ได้ลงสนาม → กลับสุสาน ${returned} ใบ`
          );
          ctx.render();
        }
      }
    }
    /* --- [จบการ์ด: SD1] --- */
  };

    /* --- [เริ่มส่วนเชื่อมเข้า: FWEngine] --- */
  const engine = window.FWEngine;
  if (engine) {
    function buildCtx(card, slotId, extra) {
      return {
        engine,
        state: engine.state,
        card,
        slotId,
        hero5Slots: HERO_5_SLOTS,
        showToast: engine.showToast,
        render: engine.render,
        ...(extra || {})
      };
    }

    function broadcast(hookName, extra) {
      Object.keys(engine.state.boardCards).forEach((slotId) => {
        if (!slotId.startsWith("p-")) return;
        const c = engine.state.boardCards[slotId];
        if (c && !c.faceDown && typeof c[hookName] === "function") {
          c[hookName](buildCtx(c, slotId, extra));
        }
      });
    }

    const prevPlayed = window.onFirewallCardPlayed;
    window.onFirewallCardPlayed = function (card, slotId) {
      if (card) delete card._sd1TempHand;
      if (typeof prevPlayed === "function") prevPlayed(card, slotId);
      broadcast("onBoardChange", { playedCard: card, playedSlot: slotId });
      engine.render();
    };

    const prevDestroyed = window.onFirewallCardDestroyed;
    window.onFirewallCardDestroyed = function (info) {
      if (info && info.card && typeof info.card.onDestroy === "function") {
        info.card.onDestroy(buildCtx(info.card, info.slotId, { info }));
      }
      if (typeof prevDestroyed === "function") prevDestroyed(info);
      broadcast("onBoardChange", { destroyedInfo: info });
      engine.render();
    };

    const prevTurnEnd = window.onFirewallTurnEnded;
    window.onFirewallTurnEnded = function (info) {
      broadcast("onTurnEnd", { info });
      if (
        CARD_DEFINITIONS.SD1 &&
        typeof CARD_DEFINITIONS.SD1.onTurnEnd === "function"
      ) {
        CARD_DEFINITIONS.SD1.onTurnEnd(
          buildCtx(CARD_DEFINITIONS.SD1, "p-r2-s4", { info })
        );
      }
      if (typeof prevTurnEnd === "function") prevTurnEnd(info);
    };

    window.FWCardRules = {
      isEnemyJokerNegated() {
        const knights = getMyFaceUpByTag(engine.state, "KG");
        return (
          knights.length >= 3 &&
          knights.some((s) => engine.state.boardCards[s].id === "KG5")
        );
      },
      hasAlbaReflect() {
        const knights = getMyFaceUpByTag(engine.state, "KG");
        return (
          knights.length >= 3 &&
          knights.some((s) => engine.state.boardCards[s].id === "KG6")
        );
      },
          isImmuneToEnemySupport(slotId) {
        const fieldCard = engine.state.boardCards["p-r2-s4"];
        return Boolean(
          fieldCard &&
          fieldCard.id === "SD1" &&
          !fieldCard.faceDown &&
          engine.state.activeSide === "p"
        );
      }
    };
  }
  /* --- [จบส่วนเชื่อมเข้า: FWEngine] --- */

  /* --- [เริ่มฟังก์ชัน: registerCard / registerCards / createCard] --- */
  function registerCard(def) {
    if (!def || !def.id) return false;
    CARD_DEFINITIONS[def.id] = def;
    return true;
  }

  function registerCards(listOrMap) {
    if (Array.isArray(listOrMap)) listOrMap.forEach(registerCard);
    else if (listOrMap && typeof listOrMap === "object")
      Object.values(listOrMap).forEach(registerCard);
  }

  function createCard(cardId) {
    const tpl = CARD_DEFINITIONS[cardId];
    if (!tpl) return null;
    return {
      ...tpl,
      renderArt: tpl.renderArt || makeCardArt,
      _uid: `${cardId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    };
  }
  /* --- [จบฟังก์ชัน: registerCard / registerCards / createCard] --- */

  // พรีโหลดรูปการ์ดทั้งหมดมารอไว้ในแคชเบราว์เซอร์
  function preloadAllCardImages() {
    const urls = new Set([BACK_IMG.p, BACK_IMG.o]);
    Object.values(CARD_DEFINITIONS).forEach((card) => {
      if (card && card.img && /^https?:\/\//i.test(card.img)) {
        urls.add(card.img);
      }
    });
    urls.forEach((url) => {
      const i = new Image();
      i.src = url;
    });
  }
  preloadAllCardImages();
  
  window.FWCardDB = {
    DEFS: CARD_DEFINITIONS,
    BACK_IMG,
    registerCard,
    registerCards,
    createCard
  };
})();
/* --- [จบส่วน: [4] FW-CARD-DB] --- */

/* [5] FW-MATCH-START : จัดเด็คจากคลังการ์ดจริง + ตรวจโควตาเด็ค (≤70 ใบ: หลัก ≤60 + ➕ MCVSVG ≤10) + จั่ว 5+1 */
(function () {
  "use strict";

  const engine = window.FWEngine;
  const db = window.FWCardDB;
  if (!engine || !db) return;

  const MY_DECK_IDS = [
    "KG1",
    "KG1",
    "KG1",
    "KG1",
    "KG7",
    "KG7",
    "KG7",
    "KG8",
    "KG8",
    "KG8",
    "KG8",
    "KG8",
    "KG8",
    "KG12",
    "KG12",
    "KG3",
    "KG3",
    "KG9",
    "KG9",
    "KG4",
    "KG10",
    "KG2",
    "KG11",
    "KG5",
    "KG6",
    "JK1",
    "JK1",
    "JK2",
    "JK3",
    "SD1",
    "SD6",
    "MC1",
    "MC2",
    "MC4",
    "MC3",
    "FM1",
    "FM4",
    "FM3",
    "FM2",
    "VG1",
    "VG2",
    "VG3",
    "VG4",
    "VG5",
    "VG6",
    "VG7",
    "VG8",
    "MCVSVG1",
  ];

  const validDeckCards = [];
  let mainCount = 0;
  let plusCount = 0;

  MY_DECK_IDS.forEach((id) => {
    const card = db.createCard(id);
    if (!card) return;

    const isPlus =
      window.FWComboPlus && typeof window.FWComboPlus.hasComboPlus === "function"
        ? window.FWComboPlus.hasComboPlus(card)
        : String(card.tag || "").toUpperCase() === "MCVSVG";

    if (isPlus) {
      if (plusCount >= 10) {
        engine.showToast(
          `⚠️ ข้าม ${card.name}: การ์ดเสริมศึก (➕ MCVSVG) ใส่ได้ไม่เกิน 10 ใบ`
        );
        return;
      }
      plusCount += 1;
    } else {
      if (mainCount >= 60) {
        engine.showToast(`⚠️ ข้าม ${card.name}: การ์ดหลักใส่ได้ไม่เกิน 60 ใบ`);
        return;
      }
      mainCount += 1;
    }

    if (
      window.FWDisMeta &&
      typeof window.FWDisMeta.canAddCardToDeck === "function"
    ) {
      const check = window.FWDisMeta.canAddCardToDeck(validDeckCards, card);
      if (!check.ok) {
        engine.showToast(`⚠️ ข้าม ${card.name}: ${check.message}`);
        return;
      }
    }
    validDeckCards.push(card);
  });

  engine.setDeck(validDeckCards, "p", true);
  engine.startPlayerTurnDraw();
})();
/* --- [จบส่วน: [5] FW-MATCH-START] --- */

