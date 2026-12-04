(() => {
  'use strict';

  /* ==================== GLOBAL STATE & NAVIGATION ==================== */
  const visitedModules = new Set(['module1']);
  const navTabs = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.module-section');
  const globalProgressFill = document.getElementById('globalProgressFill');
  const globalProgressText = document.getElementById('globalProgressText');

  function updateGlobalProgress() {
    const pct = Math.round((visitedModules.size / 5) * 100);
    globalProgressFill.style.width = `${pct}%`;
    globalProgressText.textContent = `${pct}%`;
  }

  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.module;
      navTabs.forEach((t) => t.classList.remove('active'));
      sections.forEach((s) => s.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(targetId).classList.add('active');
      visitedModules.add(targetId);
      updateGlobalProgress();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* ==================== THEME TOGGLE ==================== */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('electrolysis_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('electrolysis_theme', next);
  });

  /* ==================== CHEAT SHEET MODAL ==================== */
  const cheatModal = document.getElementById('cheatSheetModal');
  document.getElementById('cheatSheetBtn').addEventListener('click', () => {
    cheatModal.classList.remove('hidden');
  });
  document.getElementById('closeCheatModal').addEventListener('click', () => {
    cheatModal.classList.add('hidden');
  });
  cheatModal.addEventListener('click', (e) => {
    if (e.target === cheatModal) cheatModal.classList.add('hidden');
  });

  /* ==================== MODULE 1: FLASHCARDS, DIAGRAM, ACCORDION ==================== */
  document.querySelectorAll('.flashcard').forEach((card) => {
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });

  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      trigger.parentElement.classList.toggle('open');
    });
  });

  const diagramState = { mode: 'molten' };
  const svgLiquid = document.getElementById('svgLiquid');
  const svgWaterGroup = document.getElementById('svgWaterGroup');
  const diagramTitle = document.getElementById('diagramInfoTitle');
  const diagramDesc = document.getElementById('diagramInfoDesc');
  const diagramFormula = document.getElementById('diagramInfoFormula');

  const partExplanations = {
    power: {
      title: 'მუდმივი დენის წყარო (DC)',
      desc: 'ქმნის ელექტრულ ველს, რომელიც აიძულებს ელექტრონებს იმოძრაონ ანოდიდან (+) კათოდისკენ (−). ცვლადი დენი (AC) ელექტროლიზისთვის არ გამოდგება!',
    },
    cathode: {
      title: 'კათოდი (−) — აღდგენის ადგილი',
      desc: 'უარყოფითად დამუხტული ელექტროდი. აქ მიემართებიან დადებითი კატიონები (+), იღებენ ელექტრონებს და აღდგებიან. ხრიკი: კათოდი — კატიონი — აღდგენა.',
    },
    anode: {
      title: 'ანოდი (+) — ჟანგვის ადგილი',
      desc: 'დადებითად დამუხტული ელექტროდი. აქ მიემართებიან უარყოფითი ანიონები (−), გასცემენ ელექტრონებს და იჟანგებიან. ხრიკი: ანოდი — ანიონი — ჟანგვა.',
    },
    cations: {
      title: 'კატიონები (Na⁺)',
      desc: 'დადებითად დამუხტული იონები მოძრაობენ კათოდისკენ (−). ნალღობში Na⁺ თვითონ აღდგება მეტალურ ნატრიუმად, ხოლო წყალხსნარში მას წყალი აჯობებს!',
    },
    anions: {
      title: 'ანიონები (Cl⁻)',
      desc: 'უარყოფითად დამუხტული იონები მიემართებიან ანოდისკენ (+), გასცემენ ელექტრონებს და გარდაიქმნებიან ქლორის აირად (Cl₂↑).',
    },
    water: {
      title: 'წყლის მოლეკულები (H₂O)',
      desc: 'წყალხსნარში წყალი კონკურენციას უწევს მარილის იონებს! Na⁺-თან შედარებით წყალი ბევრად ადვილად აღდგება და კათოდზე გამოიყოფა წყალბადი (H₂↑).',
    },
  };

  function updateDiagramMode(mode) {
    diagramState.mode = mode;
    if (mode === 'aqueous') {
      svgLiquid.classList.add('aqueous');
      svgWaterGroup.classList.remove('hidden');
      diagramFormula.innerHTML = 'წყალხსნარი: <span class="chem">2NaCl + 2H<sub>2</sub>O → H<sub>2</sub>↑ + Cl<sub>2</sub>↑ + 2NaOH</span>';
    } else {
      svgLiquid.classList.remove('aqueous');
      svgWaterGroup.classList.add('hidden');
      diagramFormula.innerHTML = 'ნალღობი: <span class="chem">2NaCl(ნალღ.) → 2Na + Cl<sub>2</sub>↑</span>';
    }
  }

  document.querySelectorAll('[data-diagram-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-diagram-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateDiagramMode(btn.dataset.diagramMode);
    });
  });

  document.querySelectorAll('.svg-hotspot').forEach((spot) => {
    const activateSpot = () => {
      const info = partExplanations[spot.dataset.part];
      if (!info) return;
      diagramTitle.textContent = info.title;
      diagramDesc.textContent = info.desc;
    };
    spot.addEventListener('click', activateSpot);
    spot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateSpot();
      }
    });
  });

  /* ==================== MODULE 2: ACTIVITY SERIES & CONSTRUCTOR ==================== */
  const zoneCards = {
    1: document.getElementById('zoneCard1'),
    2: document.getElementById('zoneCard2'),
    3: document.getElementById('zoneCard3'),
  };

  document.querySelectorAll('.metal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.metal-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      Object.values(zoneCards).forEach((c) => c.classList.remove('highlighted'));
      const z = btn.dataset.zone;
      if (zoneCards[z]) zoneCards[z].classList.add('highlighted');
    });
  });

  const cationData = {
    Na: { sym: 'Na', ion: 'Na<sup>+</sup>', val: 1, zone: 1, label: 'ზონა 1 (აქტიური)' },
    K: { sym: 'K', ion: 'K<sup>+</sup>', val: 1, zone: 1, label: 'ზონა 1 (აქტიური)' },
    Ca: { sym: 'Ca', ion: 'Ca<sup>2+</sup>', val: 2, zone: 1, label: 'ზონა 1 (აქტიური)' },
    Zn: { sym: 'Zn', ion: 'Zn<sup>2+</sup>', val: 2, zone: 2, label: 'ზონა 2 (საშუალო)' },
    Fe2: { sym: 'Fe', ion: 'Fe<sup>2+</sup>', val: 2, zone: 2, label: 'ზონა 2 (საშუალო)' },
    Cu: { sym: 'Cu', ion: 'Cu<sup>2+</sup>', val: 2, zone: 3, label: 'ზონა 3 (პასიური)' },
    Ag: { sym: 'Ag', ion: 'Ag<sup>+</sup>', val: 1, zone: 3, label: 'ზონა 3 (პასიური)' },
    H: { sym: 'H', ion: 'H<sup>+</sup>', val: 1, zone: 0, label: 'მჟავა' },
  };

  const anionData = {
    Cl: { sym: 'Cl', ion: 'Cl<sup>−</sup>', val: 1, type: 'oxyfree', elem: 'Cl<sub>2</sub>↑', acid: 'HCl' },
    Br: { sym: 'Br', ion: 'Br<sup>−</sup>', val: 1, type: 'oxyfree', elem: 'Br<sub>2</sub>', acid: 'HBr' },
    F: { sym: 'F', ion: 'F<sup>−</sup>', val: 1, type: 'oxy_or_f', elem: 'F<sub>2</sub>↑', acid: 'HF' },
    SO4: { sym: 'SO<sub>4</sub>', ion: 'SO<sub>4</sub><sup>2−</sup>', val: 2, type: 'oxy_or_f', acid: 'H<sub>2</sub>SO<sub>4</sub>' },
    NO3: { sym: 'NO<sub>3</sub>', ion: 'NO<sub>3</sub><sup>−</sup>', val: 1, type: 'oxy_or_f', acid: 'HNO<sub>3</sub>' },
    OH: { sym: 'OH', ion: 'OH<sup>−</sup>', val: 1, type: 'base', acid: 'H<sub>2</sub>O' },
  };

  let calcMedium = 'aqueous';
  const cationSelect = document.getElementById('cationSelect');
  const anionSelect = document.getElementById('anionSelect');
  const constructorResult = document.getElementById('constructorResult');

  function formatCompound(cKey, aKey) {
    if (cKey === 'H' && aKey === 'OH') return 'H<sub>2</sub>O';
    if (cKey === 'H') {
      if (aKey === 'SO4') return 'H<sub>2</sub>SO<sub>4</sub>';
      return `H${anionData[aKey].sym}`;
    }
    const c = cationData[cKey];
    const a = anionData[aKey];
    const poly = aKey === 'SO4' || aKey === 'NO3' || aKey === 'OH';
    if (c.val === a.val) {
      return `${c.sym}${a.sym}`;
    }
    if (c.val === 2 && a.val === 1) {
      return poly ? `${c.sym}(${a.sym})<sub>2</sub>` : `${c.sym}${a.sym}<sub>2</sub>`;
    }
    if (c.val === 1 && a.val === 2) {
      return `${c.sym}<sub>2</sub>${a.sym}`;
    }
    return `${c.sym}${a.sym}`;
  }

  function formatHydroxide(cKey) {
    const c = cationData[cKey];
    return c.val === 2 ? `${c.sym}(OH)<sub>2</sub>` : `${c.sym}OH`;
  }

  function checkInsoluble(cKey, aKey) {
    const pair = `${cKey}_${aKey}`;
    const map = {
      Ag_Cl: 'AgCl წყალში უხსნადი მარილია (ნალექი).',
      Ag_Br: 'AgBr წყალში უხსნადი მარილია (ნალექი).',
      Ag_SO4: 'Ag₂SO₄ ძალიან მცირედ ხსნადია.',
      Ag_OH: 'AgOH არამდგრადია და იშლება Ag₂O-ად.',
      Ca_SO4: 'CaSO₄ წყალში მცირედ ხსნადი მარილია.',
      Ca_F: 'CaF₂ წყალში უხსნადი მარილია.',
      Cu_OH: 'Cu(OH)₂ წყალში უხსნადი ფუძეა.',
      Zn_OH: 'Zn(OH)₂ წყალში უხსნადი ამფოტერული ჰიდროქსიდია.',
      Fe2_OH: 'Fe(OH)₂ წყალში უხსნადი ფუძეა.',
    };
    return map[pair] || null;
  }

  function renderConstructor() {
    const cKey = cationSelect.value;
    const aKey = anionSelect.value;
    const c = cationData[cKey];
    const a = anionData[aKey];
    const formula = formatCompound(cKey, aKey);

    if (cKey === 'H' && aKey === 'OH') {
      constructorResult.innerHTML = `
        <div class="note-tip">💧 <strong>H⁺ + OH⁻ = წყალი (H₂O):</strong> სუფთა წყალი ძალიან სუსტი ელექტროლიტია. პრაქტიკაში ელექტროგამტარობისთვის მას უმატებენ მცირე რაოდენობით Na₂SO₄-ს ან H₂SO₄-ს.</div>
      `;
      return;
    }

    if (calcMedium === 'molten') {
      if (cKey === 'H') {
        constructorResult.innerHTML = `<div class="note-tip">⚠️ მჟავებისთვის ნალღობის ელექტროლიზი არ გამოიყენება — გადართეთ <strong>წყალხსნარზე</strong>.</div>`;
        return;
      }
      if (aKey === 'SO4' || aKey === 'NO3') {
        constructorResult.innerHTML = `
          <h4>ნაერთი: <span class="chem">${formula}</span> (ნალღობი)</h4>
          <div class="note-tip">ℹ️ სულფატებისა და ნიტრატების ნალღობები გაცხელებისას თერმულად იშლება. სასკოლო კურსში ნალღობის ელექტროლიზი ისწავლება ჰალოგენიდების (მაგ. NaCl) და ტუტეების (NaOH) მაგალითზე.</div>
        `;
        return;
      }

      const cathodeEq = `${c.ion} + ${c.val === 1 ? '' : c.val}e<sup>−</sup> → ${c.sym}<sup>0</sup>`;
      let anodeEq = '';
      let totalEq = '';
      let anodeProd = '';
      if (aKey === 'OH') {
        anodeEq = `4OH<sup>−</sup> − 4e<sup>−</sup> → O<sub>2</sub>↑ + 2H<sub>2</sub>O`;
        anodeProd = 'ჟანგბადი (O₂) და წყლის ორთქლი';
        totalEq = c.val === 1
          ? `4${formula}(ნალღ.) → 4${c.sym} + O<sub>2</sub>↑ + 2H<sub>2</sub>O`
          : `2${formula}(ნალღ.) → 2${c.sym} + O<sub>2</sub>↑ + 2H<sub>2</sub>O`;
      } else {
        anodeEq = `2${a.ion} − 2e<sup>−</sup> → ${a.elem}`;
        anodeProd = `${a.elem}`;
        totalEq = c.val === 1
          ? `2${formula}(ნალღ.) → 2${c.sym} + ${a.elem}`
          : `${formula}(ნალღ.) → ${c.sym} + ${a.elem}`;
      }

      constructorResult.innerHTML = `
        <div class="card-header split">
          <h4>ნაერთი: <span class="chem">${formula}</span> (🔥 ნალღობი)</h4>
          <span class="ph-badge ph-neutral">წყალი არ არის — კონკურენცია არ ხდება</span>
        </div>
        <div class="calc-grid">
          <div class="calc-box cathode-obs">
            <strong>კათოდი (−) • აღდგენა</strong>
            <div class="chem">${cathodeEq}</div>
            <div class="small-note">პროდუქტი: სუფთა მეტალი <strong>${c.sym}</strong></div>
          </div>
          <div class="calc-box anode-obs">
            <strong>ანოდი (+) • ჟანგვა</strong>
            <div class="chem">${anodeEq}</div>
            <div class="small-note">პროდუქტი: <strong>${anodeProd}</strong></div>
          </div>
          <div class="calc-box total-obs">
            <strong>ჯამური მოლეკულური ტოლობა:</strong>
            <div class="chem">${totalEq}</div>
          </div>
        </div>
      `;
      return;
    }

    // Aqueous mode
    const insolWarning = checkInsoluble(cKey, aKey);
    let cathodeEq = '';
    let cathodeProd = '';
    if (c.zone === 1) {
      cathodeEq = `2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub>↑ + 2OH<sup>−</sup>`;
      cathodeProd = `წყალბადი (H₂↑) — ${c.sym}⁺ რჩება ხსნარში`;
    } else if (c.zone === 2) {
      cathodeEq = `${c.ion} + 2e<sup>−</sup> → ${c.sym}<sup>0</sup> <br/>და 2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub>↑ + 2OH<sup>−</sup>`;
      cathodeProd = `მეტალი (${c.sym}) და წყალბადი (H₂↑) ერთდროულად`;
    } else if (c.zone === 3) {
      cathodeEq = `${c.ion} + ${c.val === 1 ? '' : c.val}e<sup>−</sup> → ${c.sym}<sup>0</sup>`;
      cathodeProd = `სუფთა მეტალი (${c.sym}↓)`;
    } else {
      cathodeEq = `2H<sup>+</sup> + 2e<sup>−</sup> → H<sub>2</sub>↑`;
      cathodeProd = `წყალბადი (H₂↑)`;
    }

    let anodeEq = '';
    let anodeProd = '';
    if (a.type === 'oxyfree') {
      anodeEq = `2${a.ion} − 2e<sup>−</sup> → ${a.elem}`;
      anodeProd = `${a.elem}`;
    } else if (a.type === 'oxy_or_f') {
      anodeEq = `2H<sub>2</sub>O − 4e<sup>−</sup> → O<sub>2</sub>↑ + 4H<sup>+</sup>`;
      anodeProd = `ჟანგბადი (O₂↑) — ${a.ion} რჩება ხსნარში`;
    } else {
      anodeEq = `4OH<sup>−</sup> − 4e<sup>−</sup> → O<sub>2</sub>↑ + 2H<sub>2</sub>O`;
      anodeProd = `ჟანგბადი (O₂↑)`;
    }

    // Determine overall molecular equation & pH
    let totalEq = '';
    let phText = '';
    let phClass = 'ph-neutral';

    if (c.zone === 1 && a.type === 'oxyfree') {
      const hyd = formatHydroxide(cKey);
      if (c.val === 1) {
        totalEq = `2${formula} + 2H<sub>2</sub>O → H<sub>2</sub>↑ + ${a.elem} + 2${hyd}`;
      } else {
        totalEq = `${formula} + 2H<sub>2</sub>O → H<sub>2</sub>↑ + ${a.elem} + ${hyd}`;
      }
      phText = `pH იზრდება (> 7, ტუტე არე — წარმოიქმნება ${hyd})`;
      phClass = 'ph-base';
    } else if (c.zone === 1 && (a.type === 'oxy_or_f' || a.type === 'base')) {
      totalEq = `2H<sub>2</sub>O → 2H<sub>2</sub>↑ + O<sub>2</sub>↑  <span class="muted">(${formula} რჩება ხსნარში)</span>`;
      if (a.type === 'base') {
        phText = 'pH > 7 (ტუტე არე, კონცენტრაცია იზრდება)';
        phClass = 'ph-base';
      } else {
        phText = 'ჯამური pH ≈ 7 (ნეიტრალური; კათოდთან OH⁻, ანოდთან H⁺)';
        phClass = 'ph-neutral';
      }
    } else if (c.zone === 3 && a.type === 'oxyfree') {
      if (c.val === 2) {
        totalEq = `${formula} → ${c.sym}↓ + ${a.elem}`;
      } else {
        totalEq = `2${formula} → 2${c.sym}↓ + ${a.elem}`;
      }
      phText = 'მარილი იხარჯება, ხსნარში გროვდება ნეიტრალური გარემო (pH → 7)';
      phClass = 'ph-neutral';
    } else if (c.zone === 3 && a.type === 'oxy_or_f') {
      if (c.val === 2 && a.val === 2) {
        totalEq = `2${formula} + 2H<sub>2</sub>O → 2${c.sym}↓ + O<sub>2</sub>↑ + 2${a.acid}`;
      } else if (c.val === 2 && a.val === 1) {
        totalEq = `2${formula} + 2H<sub>2</sub>O → 2${c.sym}↓ + O<sub>2</sub>↑ + 4${a.acid}`;
      } else if (c.val === 1 && a.val === 1) {
        totalEq = `4${formula} + 2H<sub>2</sub>O → 4${c.sym}↓ + O<sub>2</sub>↑ + 4${a.acid}`;
      } else {
        totalEq = `2${formula} + 2H<sub>2</sub>O → 4${c.sym}↓ + O<sub>2</sub>↑ + 2${a.acid}`;
      }
      phText = `pH მცირდება (< 7, მჟავა არე — წარმოიქმნება ${a.acid})`;
      phClass = 'ph-acid';
    } else if (c.zone === 2 && a.type === 'oxyfree') {
      totalEq = `ძირითადი: ${formula} → ${c.sym}↓ + ${a.elem}<br/>პარალელური: ${formula} + 2H<sub>2</sub>O → H<sub>2</sub>↑ + ${a.elem} + ${formatHydroxide(cKey)}↓`;
      phText = 'კათოდთან მოსალოდნელია pH-ის ლოკალური ზრდა';
      phClass = 'ph-neutral';
    } else if (c.zone === 2 && a.type === 'oxy_or_f') {
      const acidCoeff = a.val === 2 ? '2' : '4';
      totalEq = `ძირითადი: 2${formula} + 2H<sub>2</sub>O → 2${c.sym}↓ + O<sub>2</sub>↑ + ${acidCoeff}${a.acid}<br/>პარალელური: 2H<sub>2</sub>O → 2H<sub>2</sub>↑ + O<sub>2</sub>↑`;
      phText = `pH მცირდება (< 7, მჟავა არე — ${a.acid})`;
      phClass = 'ph-acid';
    } else if (cKey === 'H' && a.type === 'oxyfree') {
      totalEq = `2${formula} → H<sub>2</sub>↑ + ${a.elem}`;
      phText = 'მჟავა იხარჯება, pH იზრდება 7-ისკენ';
      phClass = 'ph-acid';
    } else if (cKey === 'H' && a.type === 'oxy_or_f') {
      totalEq = `2H<sub>2</sub>O → 2H<sub>2</sub>↑ + O<sub>2</sub>↑  <span class="muted">(${formula} რჩება ხსნარში)</span>`;
      phText = 'pH < 7 (მჟავა არე, მჟავას კონცენტრაცია იზრდება)';
      phClass = 'ph-acid';
    }

    constructorResult.innerHTML = `
      <div class="card-header split">
        <h4>ნაერთი: <span class="chem">${formula}</span> (💧 წყალხსნარი)</h4>
        <span class="ph-badge ${phClass}">${phText}</span>
      </div>
      ${insolWarning ? `<div class="note-tip" style="margin-bottom:0.75rem;">⚠️ შენიშვნა ხსნადობაზე: ${insolWarning} ქვემოთ ნაჩვენებია იონების თეორიული ქცევა.</div>` : ''}
      <div class="calc-grid">
        <div class="calc-box cathode-obs">
          <strong>კათოდი (−) • ${c.label}</strong>
          <div class="chem">${cathodeEq}</div>
          <div class="small-note">პროდუქტი: <strong>${cathodeProd}</strong></div>
        </div>
        <div class="calc-box anode-obs">
          <strong>ანოდი (+)</strong>
          <div class="chem">${anodeEq}</div>
          <div class="small-note">პროდუქტი: <strong>${anodeProd}</strong></div>
        </div>
        <div class="calc-box total-obs">
          <strong>ჯამური ტოლობა:</strong>
          <div class="chem">${totalEq}</div>
        </div>
      </div>
    `;
  }

  cationSelect.addEventListener('change', renderConstructor);
  anionSelect.addEventListener('change', renderConstructor);
  document.querySelectorAll('[data-calc-medium]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-calc-medium]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      calcMedium = btn.dataset.calcMedium;
      renderConstructor();
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [cVal, aVal, med] = btn.dataset.preset.split(',');
      cationSelect.value = cVal;
      anionSelect.value = aVal;
      calcMedium = med;
      document.querySelectorAll('[data-calc-medium]').forEach((b) => {
        b.classList.toggle('active', b.dataset.calcMedium === med);
      });
      renderConstructor();
    });
  });

  renderConstructor();

  /* ==================== MODULE 3: SAFETY & VIRTUAL LAB ==================== */
  const safetyChecks = document.querySelectorAll('.safety-check');
  const safetyStatus = document.getElementById('safetyStatus');
  const powerBtn = document.getElementById('powerSwitchBtn');
  const checkAllSafetyBtn = document.getElementById('checkAllSafetyBtn');

  let safetyUnlocked = false;
  let labRunning = false;
  let currentExp = 'cucl2';
  let labSeconds = 0;
  let labInterval = null;
  let voltage = 6;

  const experiments = {
    cucl2: {
      title: 'ექსპერიმენტი 1: სპილენძის(II) ქლორიდის (CuCl₂) წყალხსნარი',
      desc: 'საწყისი ხსნარი ცისფერია ჰიდრატირებული Cu²⁺ იონების გამო. ჩართეთ დენი და დააკვირდით ორივე ელექტროდს.',
      indicator: 'არ არის (ბუნებრივი ცისფერი)',
      cathodeObs: 'გრაფიტის კათოდი იფარება მოწითალო-მოყავისფრო სუფთა სპილენძის (Cu) ფენით; ხსნარი თანდათან ღიავდება.',
      cathodeEq: 'Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu<sup>0</sup>↓',
      anodeObs: 'ანოდზე გამოიყოფა მომწვანო-მოყვითალო მძაფრი სუნის აირი — ქლორი (Cl₂↑). აუცილებელია ამწოვი კარადა!',
      anodeEq: '2Cl<sup>−</sup> − 2e<sup>−</sup> → Cl<sub>2</sub>↑',
      totalEq: 'CuCl<sub>2</sub> → Cu↓ + Cl<sub>2</sub>↑',
      conclusion: 'Cu²⁺ პასიური მეტალია (H₂-ის შემდეგ), Cl⁻ უჟანგბადო ანიონია — ორივე უშუალოდ მონაწილეობს ელექტროლიზში.',
      cathodeGas: false,
      anodeGasColor: '#bef264',
      cathodeGasColor: '#e2e8f0',
    },
    na2so4: {
      title: 'ექსპერიმენტი 2: ნატრიუმის სულფატი (Na₂SO₄) + ლაკმუსი',
      desc: 'ნეიტრალური ლაკმუსი იისფერია. ფოროვანი ტიხარი გვეხმარება კათოდური და ანოდური სივრცეების ფერის ცვლილების დანახვაში.',
      indicator: 'ლაკმუსი (იისფერი → ლურჯი / წითელი)',
      cathodeObs: 'გამოიყოფა უფერო წყალბადის (H₂) ბუშტუკები; OH⁻ იონების დაგროვების გამო ხსნარი კათოდთან ლურჯდება!',
      cathodeEq: '2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub>↑ + 2OH<sup>−</sup>',
      anodeObs: 'გამოიყოფა უფერო ჟანგბადის (O₂) ბუშტუკები; H⁺ იონების დაგროვების გამო ხსნარი ანოდთან წითლდება!',
      anodeEq: '2H<sub>2</sub>O − 4e<sup>−</sup> → O<sub>2</sub>↑ + 4H<sup>+</sup>',
      totalEq: '2H<sub>2</sub>O → 2H<sub>2</sub>↑ + O<sub>2</sub>↑',
      conclusion: 'ფაქტობრივად მიმდინარეობს წყლის ელექტროლიზი (მოცულობით H₂ ორჯერ მეტია O₂-ზე).',
      cathodeGas: true,
      anodeGasColor: '#bae6fd',
      cathodeGasColor: '#f1f5f9',
    },
    nacl: {
      title: 'ექსპერიმენტი 3: სუფრის მარილი (NaCl) + ფენოლფთალეინი',
      desc: 'სუფრის მარილის უფერო წყალხსნარში დამატებულია რამდენიმე წვეთი ფენოლფთალეინი.',
      indicator: 'ფენოლფთალეინი (უფერო → ჟოლოსფერი)',
      cathodeObs: 'გამოიყოფა წყალბადის (H₂) ბუშტუკები და კათოდის მიდამო მკვეთრად იღებება ჟოლოსფრად (NaOH-ის წარმოქმნა)!',
      cathodeEq: '2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub>↑ + 2OH<sup>−</sup>',
      anodeObs: 'გამოიყოფა მომწვანო-მოყვითალო ტოქსიკური ქლორი (Cl₂↑). მუშაობა მხოლოდ ამწოვ კარადაში!',
      anodeEq: '2Cl<sup>−</sup> − 2e<sup>−</sup> → Cl<sub>2</sub>↑',
      totalEq: '2NaCl + 2H<sub>2</sub>O → H<sub>2</sub>↑ + Cl<sub>2</sub>↑ + 2NaOH',
      conclusion: 'მრეწველობაში ამ რეაქციით ერთდროულად იღებენ სამ უმნიშვნელოვანეს ნივთიერებას: წყალბადს, ქლორს და კაუსტიკურ სოდას (NaOH).',
      cathodeGas: true,
      anodeGasColor: '#bef264',
      cathodeGasColor: '#f1f5f9',
    },
  };

  const hoodBadge = document.getElementById('hoodBadge');

  function evaluateSafety() {
    safetyUnlocked = Array.from(safetyChecks).every((cb) => cb.checked);
    if (safetyUnlocked) {
      safetyStatus.classList.add('unlocked');
      safetyStatus.textContent = '✅ უსაფრთხოების ინსტრუქტაჟი გავლილია! ამწოვი კარადა ჩართულია — შეგიძლიათ ჩართოთ დენი.';
      hoodBadge.textContent = 'ამწოვი კარადა • ჩართულია';
      powerBtn.disabled = false;
    } else {
      safetyStatus.classList.remove('unlocked');
      safetyStatus.textContent = '🔒 დენის წყარო დაბლოკილია — გთხოვთ გაიაროთ უსაფრთხოების ინსტრუქტაჟი (მონიშნეთ 4-ვე წესი).';
      hoodBadge.textContent = 'ამწოვი კარადა • დაბლოკილია';
      if (labRunning) togglePower();
      powerBtn.disabled = true;
    }
  }

  safetyChecks.forEach((cb) => cb.addEventListener('change', evaluateSafety));
  checkAllSafetyBtn.addEventListener('click', () => {
    safetyChecks.forEach((cb) => (cb.checked = true));
    evaluateSafety();
  });

  const labSolutionRect = document.getElementById('labSolutionRect');
  const membraneLine = document.getElementById('membraneLine');
  const copperDeposit = document.getElementById('copperDeposit');
  const litmusStopL = document.getElementById('litmusStopL');
  const litmusStopR = document.getElementById('litmusStopR');
  const phenStopL = document.getElementById('phenStopL');
  const bubblesLayer = document.getElementById('bubblesLayer');
  const psuLed = document.getElementById('psuLed');
  const psuLabel = document.getElementById('psuLabel');
  const ammeterReadout = document.getElementById('ammeterReadout');
  const indicatorReadout = document.getElementById('indicatorReadout');
  const labTimerReadout = document.getElementById('labTimerReadout');
  const voltageSlider = document.getElementById('voltageSlider');
  const voltageVal = document.getElementById('voltageVal');

  function updateExperimentUI() {
    const exp = experiments[currentExp];
    document.getElementById('expTitle').textContent = exp.title;
    document.getElementById('expDesc').textContent = exp.desc;
    document.getElementById('obsCathode').textContent = exp.cathodeObs;
    document.getElementById('eqCathode').innerHTML = exp.cathodeEq;
    document.getElementById('obsAnode').textContent = exp.anodeObs;
    document.getElementById('eqAnode').innerHTML = exp.anodeEq;
    document.getElementById('eqTotal').innerHTML = exp.totalEq;
    document.getElementById('obsConclusion').textContent = exp.conclusion;
    indicatorReadout.textContent = exp.indicator;

    if (currentExp === 'cucl2') {
      labSolutionRect.setAttribute('fill', 'url(#gradCuCl2)');
      membraneLine.setAttribute('opacity', '0');
    } else if (currentExp === 'na2so4') {
      labSolutionRect.setAttribute('fill', 'url(#gradLitmus)');
      membraneLine.setAttribute('opacity', '0.85');
    } else {
      labSolutionRect.setAttribute('fill', 'url(#gradPhenolph)');
      membraneLine.setAttribute('opacity', '0');
    }
  }

  function resetLabVisuals() {
    labSeconds = 0;
    labTimerReadout.textContent = '00 წმ';
    copperDeposit.setAttribute('opacity', '0');
    litmusStopL.setAttribute('stop-color', '#8b5cf6');
    litmusStopR.setAttribute('stop-color', '#8b5cf6');
    phenStopL.setAttribute('stop-color', '#e2e8f0');
    phenStopL.setAttribute('stop-opacity', '0.35');
    labSolutionRect.setAttribute('opacity', '1');
    bubblesLayer.innerHTML = '';
  }

  function spawnBubble(cx, cy, r, color) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', cx);
    c.setAttribute('cy', cy);
    c.setAttribute('r', r);
    c.setAttribute('fill', color);
    c.setAttribute('stroke', 'rgba(15,23,42,0.25)');
    c.setAttribute('stroke-width', '1');
    c.classList.add('sim-bubble');
    bubblesLayer.appendChild(c);
    setTimeout(() => c.remove(), 1750);
  }

  function tickLab() {
    labSeconds += 1;
    labTimerReadout.textContent = `${String(labSeconds).padStart(2, '0')} წმ`;
    const progress = Math.min(1, (labSeconds * (voltage / 6)) / 14);
    const exp = experiments[currentExp];

    // Bubbles count scales with voltage
    const count = Math.max(1, Math.round(voltage / 3));
    for (let i = 0; i < count; i++) {
      const rxA = 445 + Math.random() * 40;
      const ryA = 285 - Math.random() * 60;
      spawnBubble(rxA, ryA, 3 + Math.random() * 3, exp.anodeGasColor);

      if (exp.cathodeGas) {
        const rxC = 155 + Math.random() * 40;
        const ryC = 285 - Math.random() * 60;
        spawnBubble(rxC, ryC, 3 + Math.random() * 3.2, exp.cathodeGasColor);
      }
    }

    if (currentExp === 'cucl2') {
      copperDeposit.setAttribute('opacity', String(Math.min(0.95, progress)));
      labSolutionRect.setAttribute('opacity', String(Math.max(0.35, 1 - progress * 0.6)));
    } else if (currentExp === 'na2so4') {
      if (progress > 0.15) {
        litmusStopL.setAttribute('stop-color', '#2563eb'); // Blue (basic)
        litmusStopR.setAttribute('stop-color', '#dc2626'); // Red (acidic)
      }
    } else if (currentExp === 'nacl') {
      if (progress > 0.1) {
        phenStopL.setAttribute('stop-color', '#ec4899'); // Raspberry pink
        phenStopL.setAttribute('stop-opacity', String(0.3 + progress * 0.55));
      }
    }
  }

  function togglePower() {
    if (!safetyUnlocked && !labRunning) return;
    labRunning = !labRunning;
    if (labRunning) {
      powerBtn.textContent = '⏹ დენის გამორთვა';
      powerBtn.classList.add('power-on');
      psuLed.setAttribute('fill', '#22c55e');
      psuLabel.textContent = `DC ჩართულია (${voltage} V)`;
      ammeterReadout.textContent = `${(voltage * 0.28).toFixed(2)} A`;
      labInterval = setInterval(tickLab, 450);
    } else {
      powerBtn.textContent = '⚡ დენის ჩართვა';
      powerBtn.classList.remove('power-on');
      psuLed.setAttribute('fill', '#64748b');
      psuLabel.textContent = 'DC გამორთულია';
      ammeterReadout.textContent = '0.00 A';
      clearInterval(labInterval);
      labInterval = null;
    }
  }

  powerBtn.addEventListener('click', togglePower);
  document.getElementById('resetLabBtn').addEventListener('click', () => {
    if (labRunning) togglePower();
    resetLabVisuals();
  });

  voltageSlider.addEventListener('input', () => {
    voltage = Number(voltageSlider.value);
    voltageVal.textContent = `${voltage} V`;
    if (labRunning) {
      psuLabel.textContent = `DC ჩართულია (${voltage} V)`;
      ammeterReadout.textContent = `${(voltage * 0.28).toFixed(2)} A`;
    }
  });

  document.querySelectorAll('.exp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.exp-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (labRunning) togglePower();
      currentExp = btn.dataset.exp;
      resetLabVisuals();
      updateExperimentUI();
    });
  });

  updateExperimentUI();

  /* ==================== MODULE 4: 10-QUESTION QUIZ ==================== */
  const quizQuestions = [
    {
      type: 'mcq',
      question: '1. რა პროცესი მიმდინარეობს ელექტროლიზის დროს კათოდზე (−)?',
      options: [
        'ანიონების ჟანგვა (ელექტრონების გაცემა)',
        'კატიონების ან წყლის აღდგენა (ელექტრონების მიერთება)',
        'მხოლოდ მჟავების დისოციაცია',
        'სითბოს შთანთქმა ელექტრული დენის გარეშე',
      ],
      correct: 1,
      explanation: 'დაიმახსოვრეთ ხრიკი: კათოდი (−) → კატიონი (+) → აღდგენა (ელექტრონების მიერთება).',
    },
    {
      type: 'mcq',
      question: '2. რა პროდუქტები მიიღება სუფრის მარილის (NaCl) ნალღობის ელექტროლიზისას ინერტულ ელექტროდებზე?',
      options: [
        'წყალბადი (H₂) და ქლორი (Cl₂)',
        'ნატრიუმი (Na) და ჟანგბადი (O₂)',
        'ნატრიუმი (Na) და ქლორი (Cl₂)',
        'ნატრიუმის ჰიდროქსიდი (NaOH) და წყალბადი (H₂)',
      ],
      correct: 2,
      explanation: 'ნალღობში წყალი არ არის! კათოდზე აღდგება Na⁺ → Na⁰, ხოლო ანოდზე იჟანგება Cl⁻ → Cl₂↑.',
    },
    {
      type: 'mcq',
      question: '3. რა გამოიყოფა კათოდზე K₂SO₄-ის წყალხსნარის ელექტროლიზის დროს?',
      options: [
        'მეტალური კალიუმი (K)',
        'წყალბადი (H₂)',
        'ჟანგბადი (O₂)',
        'გოგირდწყალბადი (H₂S)',
      ],
      correct: 1,
      explanation: 'კალიუმი (K) აქტიური მეტალია (ზონა 1: Li–Al). წყალხსნარში K⁺ არ აღდგება — მის ნაცვლად აღდგება წყალი და გამოიყოფა H₂↑.',
    },
    {
      type: 'mcq',
      question: '4. რომელი უჟანგბადო ანიონი წარმოადგენს გამონაკლისს და წყალხსნარში ანოდზე არ იჟანგება?',
      options: ['Cl⁻', 'Br⁻', 'I⁻', 'F⁻'],
      correct: 3,
      explanation: 'ფთორიდ-იონი (F⁻) უძლიერესი ელექტროუარყოფითობის გამო წყალხსნარში არ იჟანგება — მის ნაცვლად იჟანგება წყალი და გამოიყოფა O₂.',
    },
    {
      type: 'matching',
      question: '5. შესაბამისობის კითხვა: შეუსაბამეთ მარილის წყალხსნარი კათოდზე (−) გამოყოფილ პროდუქტს:',
      pairs: [
        { left: 'NaCl (წყალხსნარი)', right: 'მხოლოდ წყალბადი (H₂↑)' },
        { left: 'CuCl₂ (წყალხსნარი)', right: 'მხოლოდ სუფთა სპილენძი (Cu↓)' },
        { left: 'ZnSO₄ (წყალხსნარი)', right: 'თუთიაც (Zn) და წყალბადიც (H₂↑)' },
      ],
      allRightOptions: [
        'მხოლოდ წყალბადი (H₂↑)',
        'მხოლოდ სუფთა სპილენძი (Cu↓)',
        'თუთიაც (Zn) და წყალბადიც (H₂↑)',
      ],
      explanation: 'Na ზონა 1-ია (მხოლოდ H₂), Cu ზონა 3-ია (მხოლოდ Cu), ხოლო Zn ზონა 2-ია (ერთდროულად Zn და H₂).',
    },
    {
      type: 'mcq',
      question: '6. AgNO₃-ის წყალხსნარის ელექტროლიზისას რა გამოიყოფა ანოდზე და როგორ იცვლება ხსნარის არე?',
      options: [
        'გამოიყოფა NO₂; არე ტუტე ხდება',
        'გამოიყოფა O₂; ხსნარში წარმოიქმნება HNO₃ (მჟავა არე)',
        'გამოიყოფა H₂; არე ნეიტრალურია',
        'გამოიყოფა O₂; ხსნარში წარმოიქმნება AgOH (ტუტე არე)',
      ],
      correct: 1,
      explanation: 'NO₃⁻ ჟანგბადიანი ანიონია, ამიტომ ანოდზე იჟანგება წყალი (2H₂O − 4e⁻ → O₂↑ + 4H⁺). ხსნარში გროვდება HNO₃.',
    },
    {
      type: 'mcq',
      question: '7. NaCl-ის წყალხსნარს დაამატეს ფენოლფთალეინი და გაატარეს დენი. რა ფერს მიიღებს ხსნარი კათოდის მიდამოში?',
      options: [
        'დარჩება უფერო',
        'გახდება ლურჯი',
        'გახდება ჟოლოსფერი',
        'გახდება ყვითელი',
      ],
      correct: 2,
      explanation: 'კათოდზე წყლის აღდგენისას გამოიყოფა OH⁻ იონები (წარმოიქმნება NaOH). ტუტე არეში ფენოლფთალეინი ჟოლოსფრად იფერება.',
    },
    {
      type: 'mcq',
      question: '8. Na₂SO₄-ის წყალხსნარში ლაკმუსის თანდასწრებით ელექტროლიზისას:',
      options: [
        'კათოდთან ლურჯდება, ანოდთან წითლდება',
        'კათოდთან წითლდება, ანოდთან ლურჯდება',
        'ორივე ელექტროდთან უფერულდება',
        'ფერი საერთოდ არ იცვლება',
      ],
      correct: 0,
      explanation: 'კათოდთან წარმოიქმნება OH⁻ (ტუტე არე → ლაკმუსი ლურჯდება), ანოდთან კი H⁺ (მჟავა არე → ლაკმუსი წითლდება).',
    },
    {
      type: 'matching',
      question: '9. შესაბამისობის კითხვა: შეუსაბამეთ წყალხსნარის ელექტროლიზს ხსნარის საბოლოო არე (pH):',
      pairs: [
        { left: 'KBr-ის წყალხსნარი', right: 'ტუტე არე (pH > 7, KOH)' },
        { left: 'CuSO₄-ის წყალხსნარი', right: 'მჟავა არე (pH < 7, H₂SO₄)' },
        { left: 'K₂SO₄-ის წყალხსნარი', right: 'ნეიტრალური ჯამური არე (იშლება მხოლოდ H₂O)' },
      ],
      allRightOptions: [
        'ტუტე არე (pH > 7, KOH)',
        'მჟავა არე (pH < 7, H₂SO₄)',
        'ნეიტრალური ჯამური არე (იშლება მხოლოდ H₂O)',
      ],
      explanation: 'KBr გვაძლევს KOH-ს (ტუტე); CuSO₄ გვაძლევს H₂SO₄-ს (მჟავა); K₂SO₄-ის დროს კი ჯამურად მხოლოდ წყალი იშლება.',
    },
    {
      type: 'mcq',
      question: '10. ლაბორატორიული უსაფრთხოება: რატომ არის აუცილებელი CuCl₂-ის ან NaCl-ის ელექტროლიზის ჩატარება ამწოვ კარადაში?',
      options: [
        'კათოდზე ფეთქებადი ნატრიუმის წარმოქმნის გამო',
        'ანოდზე მომწამლავი ქლორის (Cl₂) აირის გამოყოფის გამო',
        'სპილენძის ორთქლის მაღალი ტემპერატურის გამო',
        'მხოლოდ ელექტროდების გაგრილების მიზნით',
      ],
      correct: 1,
      explanation: 'ქლორი (Cl₂) მომწამლავი, მძაფრი სუნის აირია, რომელიც აღიზიანებს სასუნთქ გზებს, ამიტომ ექსპერიმენტი ტარდება გამართულ ამწოვ კარადაში.',
    },
  ];

  let qIndex = 0;
  let quizScore = 0;
  let qAnswered = false;
  const quizContainer = document.getElementById('quizContainer');

  function renderQuiz() {
    if (qIndex >= quizQuestions.length) {
      const pct = Math.round((quizScore / quizQuestions.length) * 100);
      let badge = 'კარგი დასაწყისია! გადაიმეორეთ მე-2 მოდული.';
      if (pct >= 80) badge = '🏆 ბრწყინვალე შედეგი! ელექტროლიზის ოსტატი ხართ!';
      else if (pct >= 60) badge = '👍 კარგი შედეგია! მცირე დეტალები დააზუსტეთ.';

      quizContainer.innerHTML = `
        <div style="text-align:center; padding: 1.5rem 0.5rem;">
          <h3>ქვიზი დასრულებულია!</h3>
          <div style="font-size: 2.5rem; font-weight: 800; color: var(--primary); margin: 0.5rem 0;">
            ${quizScore} / ${quizQuestions.length} (${pct}%)
          </div>
          <p class="lead" style="margin-bottom:1.25rem;">${badge}</p>
          <button class="btn-primary" id="retryQuizBtn" type="button">↺ თავიდან გავლა</button>
        </div>
      `;
      document.getElementById('retryQuizBtn').addEventListener('click', () => {
        qIndex = 0;
        quizScore = 0;
        qAnswered = false;
        renderQuiz();
      });
      return;
    }

    const q = quizQuestions[qIndex];
    qAnswered = false;
    const progressPct = Math.round(((qIndex + 1) / quizQuestions.length) * 100);

    let bodyHtml = '';
    if (q.type === 'mcq') {
      bodyHtml = `
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, idx) =>
                `<button class="quiz-opt-btn" data-idx="${idx}" type="button">${String.fromCharCode(65 + idx)}) ${opt}</button>`
            )
            .join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="matching-grid">
          ${q.pairs
            .map(
              (p, idx) => `
            <div class="match-row">
              <strong>${p.left}</strong>
              <select class="match-select" data-pair-idx="${idx}">
                <option value="">— აირჩიეთ შესაბამისი —</option>
                ${q.allRightOptions.map((opt) => `<option value="${opt}">${opt}</option>`).join('')}
              </select>
            </div>`
            )
            .join('')}
        </div>
        <div style="margin-top:0.85rem;">
          <button class="btn-primary" id="checkMatchBtn" type="button">✓ შემოწმება</button>
        </div>
      `;
    }

    quizContainer.innerHTML = `
      <div class="quiz-header">
        <span class="eyebrow">კითხვა ${qIndex + 1} / ${quizQuestions.length}</span>
        <span class="progress-pill">ქულა: <strong id="quizScoreText">${quizScore}</strong></span>
      </div>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${progressPct}%"></div>
      </div>
      <div class="quiz-question-title">${q.question}</div>
      ${bodyHtml}
      <div id="quizFeedbackArea"></div>
      <div class="quiz-footer">
        <span class="muted">${q.type === 'matching' ? 'აირჩიეთ სამივე შესაბამისობა და დააჭირეთ შემოწმებას' : 'აირჩიეთ ერთი სწორი პასუხი'}</span>
        <button class="btn-primary hidden" id="nextQuestionBtn" type="button">
          ${qIndex === quizQuestions.length - 1 ? 'შედეგის ნახვა →' : 'შემდეგი კითხვა →'}
        </button>
      </div>
    `;

    const feedbackArea = document.getElementById('quizFeedbackArea');
    const nextBtn = document.getElementById('nextQuestionBtn');

    if (q.type === 'mcq') {
      const optBtns = quizContainer.querySelectorAll('.quiz-opt-btn');
      optBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (qAnswered) return;
          qAnswered = true;
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === q.correct;
          if (isCorrect) quizScore += 1;

          optBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === q.correct) b.classList.add('correct');
            else if (i === chosen && !isCorrect) b.classList.add('wrong');
          });

          feedbackArea.innerHTML = `
            <div class="quiz-feedback ${isCorrect ? 'correct' : 'wrong'}">
              <strong>${isCorrect ? '✅ სწორია!' : '❌ არასწორია!'}</strong> ${q.explanation}
            </div>
          `;
          nextBtn.classList.remove('hidden');
        });
      });
    } else {
      const checkMatchBtn = document.getElementById('checkMatchBtn');
      checkMatchBtn.addEventListener('click', () => {
        if (qAnswered) return;
        const selects = quizContainer.querySelectorAll('.match-select');
        const values = Array.from(selects).map((s) => s.value);
        if (values.some((v) => !v)) {
          feedbackArea.innerHTML = `<div class="note-tip" style="margin-top:0.75rem;">⚠️ გთხოვთ შეავსოთ ყველა შესაბამისობა.</div>`;
          return;
        }
        qAnswered = true;
        checkMatchBtn.disabled = true;
        let allCorrect = true;
        selects.forEach((s, i) => {
          s.disabled = true;
          if (s.value !== q.pairs[i].right) {
            allCorrect = false;
            s.style.borderColor = 'var(--danger)';
          } else {
            s.style.borderColor = 'var(--success)';
          }
        });
        if (allCorrect) quizScore += 1;
        feedbackArea.innerHTML = `
          <div class="quiz-feedback ${allCorrect ? 'correct' : 'wrong'}">
            <strong>${allCorrect ? '✅ ყველა შესაბამისობა სწორია!' : '❌ ზოგიერთი შესაბამისობა არაზუსტია.'}</strong> ${q.explanation}
          </div>
        `;
        nextBtn.classList.remove('hidden');
      });
    }

    nextBtn.addEventListener('click', () => {
      qIndex += 1;
      renderQuiz();
    });
  }

  renderQuiz();

  /* ==================== MODULE 5: PROBLEMS & REFLECTION ==================== */
  const problems = [
    {
      level: 1,
      levelLabel: 'დონე 1 • მარტივი',
      title: 'ამოცანა 1: KBr-ის წყალხსნარის სტექიომეტრია',
      text: 'კალიუმის ბრომიდის (KBr) წყალხსნარის ელექტროლიზისას ანოდზე გამოიყო 0.5 მოლი ბრომი (Br₂). რამდენი მოლი წყალბადი (H₂) გამოიყოფა კათოდზე?',
      placeholder: 'მაგ: 0.5',
      unit: 'მოლი',
      answer: 0.5,
      hint: 'დაწერეთ KBr-ის წყალხსნარის ელექტროლიზის ტოლობა: 2KBr + 2H₂O → H₂↑ + Br₂ + 2KOH. შეადარეთ H₂-ისა და Br₂-ის კოეფიციენტები.',
      solution: 'ტოლობა: 2KBr + 2H₂O → H₂↑ + Br₂ + 2KOH.<br/>ტოლობიდან ჩანს, რომ n(H₂) : n(Br₂) = 1 : 1.<br/>ამიტომ n(H₂) = <strong>0.5 მოლი</strong>.',
    },
    {
      level: 2,
      levelLabel: 'დონე 2 • საშუალო',
      title: 'ამოცანა 2: CuSO₄-ის წყალხსნარი — მასის გამოთვლა',
      text: 'სპილენძის(II) სულფატის (CuSO₄) წყალხსნარის ელექტროლიზისას ანოდზე გამოიყო 2.24 ლ ჟანგბადი (O₂, ნ.პ.). გამოთვალეთ კათოდზე გამოყოფილი სპილენძის მასა გრამებში. (M(Cu) = 64 გ/მოლი, Vₘ = 22.4 ლ/მოლი)',
      placeholder: 'მაგ: 12.8',
      unit: 'გ',
      answer: 12.8,
      hint: 'ჯერ იპოვეთ O₂-ის მოლური რაოდენობა: n(O₂) = 2.24 / 22.4. შემდეგ ტოლობით 2CuSO₄ + 2H₂O → 2Cu↓ + O₂↑ + 2H₂SO₄ იპოვეთ n(Cu) = 2 · n(O₂).',
      solution: '1) n(O₂) = 2.24 / 22.4 = 0.1 მოლი.<br/>2) ტოლობა: 2CuSO₄ + 2H₂O → 2Cu↓ + O₂↑ + 2H₂SO₄.<br/>3) n(Cu) = 2 × 0.1 = 0.2 მოლი.<br/>4) m(Cu) = 0.2 × 64 = <strong>12.8 გ</strong>.',
    },
    {
      level: 3,
      levelLabel: 'დონე 3 • საშუალო-რთული',
      title: 'ამოცანა 3: NaCl-ის წყალხსნარი და ტუტის მასა',
      text: 'სუფრის მარილის (NaCl) წყალხსნარის ელექტროლიზისას კათოდზე გამოიყო 4.48 ლ წყალბადი (ნ.პ.). რამდენი გრამი ნატრიუმის ჰიდროქსიდი (NaOH) წარმოიქმნა ხსნარში? (M(NaOH) = 40 გ/მოლი)',
      placeholder: 'მაგ: 16',
      unit: 'გ',
      answer: 16,
      hint: 'n(H₂) = 4.48 / 22.4 = 0.2 მოლი. ტოლობაში 2NaCl + 2H₂O → H₂↑ + Cl₂↑ + 2NaOH თანაფარდობა H₂ : NaOH = 1 : 2.',
      solution: '1) n(H₂) = 4.48 / 22.4 = 0.2 მოლი.<br/>2) n(NaOH) = 2 × 0.2 = 0.4 მოლი.<br/>3) m(NaOH) = 0.4 × 40 = <strong>16 გ</strong>.',
    },
    {
      level: 4,
      levelLabel: 'დონე 4 • გამოწვევა',
      title: 'ამოცანა 4: ვერცხლის ნიტრატის (AgNO₃) ელექტროლიზი',
      text: 'AgNO₃-ის წყალხსნარის ელექტროლიზისას კათოდზე გამოილექა 43.2 გ ვერცხლი (Ag). რა მოცულობის ჟანგბადი (O₂, ლიტრებში, ნ.პ.) გამოიყოფა ამავე დროს ანოდზე? (M(Ag) = 108 გ/მოლი)',
      placeholder: 'მაგ: 2.24',
      unit: 'ლ',
      answer: 2.24,
      hint: 'დაწერეთ ტოლობა: 4AgNO₃ + 2H₂O → 4Ag↓ + O₂↑ + 4HNO₃. იპოვეთ n(Ag) = 43.2 / 108, შემდეგ გაყავით 4-ზე n(O₂)-ის მისაღებად.',
      solution: '1) n(Ag) = 43.2 / 108 = 0.4 მოლი.<br/>2) ტოლობიდან 4AgNO₃ + 2H₂O → 4Ag↓ + O₂↑ + 4HNO₃: n(O₂) = 0.4 / 4 = 0.1 მოლი.<br/>3) V(O₂) = 0.1 × 22.4 = <strong>2.24 ლ</strong>.',
    },
  ];

  const problemsList = document.getElementById('problemsList');
  problems.forEach((prob, idx) => {
    const card = document.createElement('div');
    card.className = 'problem-card';
    card.innerHTML = `
      <div class="problem-top">
        <h4>${prob.title}</h4>
        <span class="level-badge lvl-${prob.level}">${prob.levelLabel}</span>
      </div>
      <p>${prob.text}</p>
      <div class="problem-answer-row">
        <input type="text" class="problem-input" id="probInput${idx}" placeholder="${prob.placeholder}" inputmode="decimal" />
        <span class="muted">${prob.unit}</span>
        <button class="btn-primary btn-sm" data-check-prob="${idx}" type="button">შემოწმება</button>
        <button class="btn-secondary btn-sm" data-hint-prob="${idx}" type="button">💡 მინიშნება</button>
        <button class="btn-secondary btn-sm" data-sol-prob="${idx}" type="button">📖 ამოხსნა</button>
      </div>
      <div class="problem-feedback" id="probFeedback${idx}"></div>
      <div class="problem-box hidden" id="probHint${idx}"><strong>მინიშნება:</strong> ${prob.hint}</div>
      <div class="problem-box hidden" id="probSol${idx}"><strong>ამოხსნა:</strong><br/>${prob.solution}</div>
    `;
    problemsList.appendChild(card);

    card.querySelector(`[data-check-prob="${idx}"]`).addEventListener('click', () => {
      const raw = document.getElementById(`probInput${idx}`).value.trim().replace(',', '.');
      const num = parseFloat(raw);
      const fb = document.getElementById(`probFeedback${idx}`);
      if (Number.isNaN(num)) {
        fb.innerHTML = `<span style="color:var(--zone2);">⚠️ გთხოვთ შეიყვანოთ რიცხვითი მნიშვნელობა.</span>`;
        return;
      }
      if (Math.abs(num - prob.answer) <= 0.02) {
        fb.innerHTML = `<span style="color:var(--success);">✅ სწორია! პასუხი: ${prob.answer} ${prob.unit}.</span>`;
      } else {
        fb.innerHTML = `<span style="color:var(--danger);">❌ არასწორია. სცადეთ თავიდან ან გამოიყენეთ მინიშნება.</span>`;
      }
    });

    card.querySelector(`[data-hint-prob="${idx}"]`).addEventListener('click', () => {
      document.getElementById(`probHint${idx}`).classList.toggle('hidden');
    });
    card.querySelector(`[data-sol-prob="${idx}"]`).addEventListener('click', () => {
      document.getElementById(`probSol${idx}`).classList.toggle('hidden');
    });
  });

  /* ==================== REFLECTION & RUBRIC ==================== */
  const rubricItems = [
    'შემიძლია განვასხვაო კათოდი (−) და ანოდი (+), დავწერო მათზე მიმდინარე ჟანგვა-აღდგენის პროცესები.',
    'ვასხვავებ ნალღობისა და წყალხსნარის ელექტროლიზს (წყლის კონკურენციის როლი).',
    'ვიყენებ მეტალთა აქტიურობის მწკრივის 3 ზონას კათოდური პროდუქტის დასადგენად.',
    'ვადგენ ანოდურ პროცესებს ანიონის ბუნების მიხედვით (უჟანგბადო vs ჟანგბადიანი და F⁻).',
    'ვიცავ სასკოლო ლაბორატორიული უსაფრთხოების წესებს (სათვალე, ხელთათმანი, ამწოვი კარადა, ძაბვა).',
  ];

  const rubricState = JSON.parse(localStorage.getItem('electrolysis_rubric') || '{}');
  const rubricList = document.getElementById('rubricList');
  const saveIndicator = document.getElementById('saveIndicator');

  function showSaved() {
    saveIndicator.textContent = '✓ შენახულია ბრაუზერში';
  }

  rubricItems.forEach((text, i) => {
    const row = document.createElement('div');
    row.className = 'rubric-row';
    const currentVal = rubricState[i] || '';
    row.innerHTML = `
      <span>${i + 1}. ${text}</span>
      <div class="rubric-btns">
        <button class="rubric-btn ${currentVal === 'green' ? 'active' : ''}" data-ridx="${i}" data-val="green" type="button">🟢 კარგად ვიცი</button>
        <button class="rubric-btn ${currentVal === 'yellow' ? 'active' : ''}" data-ridx="${i}" data-val="yellow" type="button">🟡 მჭირდება ვარჯიში</button>
        <button class="rubric-btn ${currentVal === 'red' ? 'active' : ''}" data-ridx="${i}" data-val="red" type="button">🔴 გასამეორებელია</button>
      </div>
    `;
    rubricList.appendChild(row);
  });

  rubricList.addEventListener('click', (e) => {
    const btn = e.target.closest('.rubric-btn');
    if (!btn) return;
    const idx = btn.dataset.ridx;
    const val = btn.dataset.val;
    rubricState[idx] = val;
    localStorage.setItem('electrolysis_rubric', JSON.stringify(rubricState));
    btn.parentElement.querySelectorAll('.rubric-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    showSaved();
  });

  ['refLearned', 'refUnclear', 'refRealWorld'].forEach((id) => {
    const el = document.getElementById(id);
    el.value = localStorage.getItem(`electrolysis_${id}`) || '';
    el.addEventListener('input', () => {
      localStorage.setItem(`electrolysis_${id}`, el.value);
      showSaved();
    });
  });

  document.getElementById('printSummaryBtn').addEventListener('click', () => {
    window.print();
  });
})();
