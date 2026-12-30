/* ============================================================================
   Project Margin Fox (marginfox.co) — V3 Interactive & Scroll Logic
   Leaves scrollcraft.js completely untouched.
   ========================================================================== */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Mount unmodified ScrollCraft engine
  ScrollCraft.mount(document.body);

  // --------------------------------------------------------------------------
  // 9 COMMERCIAL GC WORKFLOWS (Rich multi-point audit scope, recessed at rest)
  // --------------------------------------------------------------------------
  const WORKFLOWS = [
    {
      phase: 'PRE-CONSTRUCTION',
      title: 'Contract Deal Sheets',
      desc: 'Executed terms, flow-downs, markups, insurance, notice windows.',
      bullets: [
        'Pulls executed retainage rules, step-down triggers, and liquidated damages clauses.',
        'Maps flow-down indemnity, notice-of-claim deadlines, and insurance limits.',
        'Locks Exhibit C labor rates, allowable equipment charges, and OH&P caps as the job baseline.',
        'Applies state prompt-pay windows, statutory lien waiver forms, and local tax rules for any job location.'
      ]
    },
    {
      phase: 'PRE-CONSTRUCTION',
      title: 'Bid Leveling',
      desc: 'Scope gaps, exclusions, alternates, unit-price outliers.',
      bullets: [
        'Catches buried trade exclusions, missing general conditions, and scope gaps between bidders.',
        'Lines up alternates, allowances, and unit-price outliers on one apples-to-apples sheet.',
        'Flags bid qualifications that conflict with your schedule, phasing, or owner flow-downs.'
      ]
    },
    {
      phase: 'PROCUREMENT',
      title: 'Submittals',
      desc: 'Spec ratings, certifications, warranties, and lead times.',
      bullets: [
        'Checks spec part numbers, electrical and mechanical ratings, and third-party certs.',
        'Catches quiet substitutions like stud gauge, damper leakage class, finish codes, and color temps.',
        'Checks manufacturer warranty start dates against Division 01 closeout rules.'
      ]
    },
    {
      phase: 'PROCUREMENT',
      title: 'Schedules & Lead Times',
      desc: 'ARO ship windows checked against Required-On-Site milestones.',
      bullets: [
        'Checks factory ARO ship windows on every submittal against Required-On-Site dates.',
        'Flags long-lead switchgear, HVAC, and elevator packages before float disappears.',
        'Tracks shop-drawing resubmittals against critical-path fabrication release dates.'
      ]
    },
    {
      phase: 'FIELD EXECUTION',
      title: 'ASIs & Bulletins',
      desc: 'Delta impacts against already-approved submittals and gear.',
      bullets: [
        'Checks every architect delta against already-approved submittals and released shop drawings.',
        'Flags invalidated equipment before fabrication (like ASI-003 moving Panel 2M1A / PBFS-262420.01).',
        'Separates real scope adds from drawing clarifications so subs cannot pad bulletin pricing.'
      ]
    },
    {
      phase: 'FIELD EXECUTION',
      title: 'Daily Field Reports',
      desc: 'Crew counts, weather delays, deliveries tied to billing claims.',
      bullets: [
        'Ties logged crew counts, trade headcount, and site deliveries straight to pending T&M and PCO claims.',
        'Checks weather-delay claims against actual daily logs and critical-path work.',
        'Flags missing inspection sign-offs, safety notes, and material delivery records.'
      ]
    },
    {
      phase: 'COST & DRAWS',
      title: 'PCOs & T&M',
      desc: 'Duplicate tickets across months, Exhibit C rates, OH&P caps.',
      bullets: [
        'Catches duplicate T&M tickets recycled across months and prior closed PCOs (#TM-4412).',
        'Enforces Exhibit C labor rates ($84/hr vs. $96/hr) and strips small tools or pickups buried in T&M.',
        'Stops compounded 15% + 10% markups where the subcontract caps simple OH&P at 10%.'
      ]
    },
    {
      phase: 'COST & DRAWS',
      title: 'AIA G702/G703 Pay Apps',
      desc: 'SOV math, retainage, statutory waivers, 2nd-tier NTO releases.',
      bullets: [
        'Checks Schedule of Values math, prior billings, stored materials, and early retainage step-downs.',
        'Catches missing statutory lien waiver wording and fine-print PCO or impact carve-outs.',
        'Checks current-period partial releases for every active 2nd-tier supplier and NTO on the job.'
      ]
    },
    {
      phase: 'CLOSEOUT',
      title: 'Closeout & TCO',
      desc: 'O&Ms, as-builts, commissioning, warranties, final waivers, punch lists.',
      bullets: [
        'Checks O&M manuals, redline as-builts, commissioning reports, and TAB sheets against Div 01 specs.',
        'Confirms warranty start dates begin at Substantial Completion, not factory shipment or startup.',
        'Checks attic stock receipts, owner training sign-offs, final unconditional waivers, and consent of surety.',
        'Tracks open life-safety punch items and fire-marshal sign-offs needed for TCO.'
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // ANONYMIZED BENCHMARK PACKETS (Word "Subject:" excluded; subject title kept)
  // --------------------------------------------------------------------------
  const PACKETS = {
    'SUB-265113-01': {
      bar: 'SUB-265113-01 · LED LIGHTING',
      status: 'REVISE & RESUBMIT · 3 CATCHES',
      isClean: false,
      title: 'SUB-265113-01 · LED Lighting',
      scope: 'Volt Electric · Section 26 51 13 / 01 81 13.14 & Div 01 Closeout',
      catches: [
        '120V-only drivers vs 480Y/277V panels (Section 26 51 13, p. 2).',
        'Excluded DLC Premium v5.1 certification (p. 4).',
        '5-year warranty starts at factory shipment instead of Substantial Completion (Div 01 Closeout, p. 12).'
      ],
      hasEmail: true,
      emailHeading: 'Ready-to-Paste Subcontractor Email',
      email: `Revise & Resubmit: Submittal 26 51 13 Interior Lighting

Hello Volt Electric Team,

We completed our review of Submittal 26 51 13 (Interior LED Lighting) and marked the package Revise & Resubmit for three items:

Driver Voltage Mismatch (Section 26 51 13, p. 2): Submitted high-bay fixtures list 120V drivers, which conflict with the 480Y/277V lighting distribution panels. Please resubmit with 277V-rated drivers.
Missing DLC Premium v5.1 Certification (Section 26 51 13 / 01 81 13.14, p. 4): Cut sheets list DLC documentation as excluded. Please include active DLC Premium listing sheets with the resubmittal.
Warranty Commencement (Division 01 Closeout, p. 12): The 5-year warranty must start at Substantial Completion rather than factory shipment.

Please return the revised package by Friday at 3:00 PM to protect the 8-week fixture procurement window.`
    },
    'SUB-262416-02': {
      bar: 'SUB-262416-02 · PANELBOARDS',
      status: 'REVISE & RESUBMIT · 2 CATCHES',
      isClean: false,
      title: 'SUB-262416-02 · Panelboards',
      scope: 'Volt Electric · Square D NF Series 480Y/277V Panelboards (LP-1A, LP-1B, LP-2A)',
      catches: [
        '11-week ARO lead time threatens the Required-On-Site window (Section 26 24 16, p. 3).',
        'Standard 18-month from-shipment / 12-month from-energization warranty conflicts with the 2-year Substantial Completion rule (Div 01).'
      ],
      hasEmail: true,
      emailHeading: 'Ready-to-Paste Subcontractor Email',
      email: `Revise & Resubmit: Submittal 26 24 16 Panelboards (LP-1A, LP-1B, LP-2A)

Hello Volt Electric Team,

We reviewed Submittal 26 24 16 (Square D NF Series 480Y/277V Panelboards). Equipment ratings match the spec, but two items need confirmation before release:

Lead Time Exposure (Section 26 24 16, p. 3): Listed 11-week ARO lead time risks missing the Required-On-Site date. Please confirm current factory ship date or expedited release options.
Warranty Term (Division 01 Closeout): Standard 18-month from-shipment / 12-month from-energization coverage falls short of the 2-year Substantial Completion requirement. Please provide written confirmation of compliant coverage.

Please send updated confirmation so we can keep switchgear release on schedule.`
    },
    'SUB-230500-02': {
      bar: 'SUB-230500-02 · HVAC PIPING',
      status: 'READY TO STAMP · 0 CATCHES',
      isClean: true,
      title: 'SUB-230500-02 · HVAC Piping',
      scope: 'Div 23 Mechanical · Clean baseline verification',
      catches: [
        '0 catches. Spec, materials, and 6-week lead time align cleanly. Ready to stamp and release.'
      ],
      hasEmail: false,
      emailHeading: 'Release Status',
      email: '0 catches. Spec, materials, and 6-week lead time align cleanly. Ready to stamp and release.\n\nNo subcontractor revision email required. Clean packets pass quietly without noise.'
    },
    'PayApp-05': {
      bar: 'PAYAPP-05 · WAIVER & NTO HOLD',
      status: 'HOLD · 2 COMPLIANCE ITEMS',
      isClean: false,
      title: 'PayApp-05 · Waiver & 2nd-Tier NTO',
      scope: 'Coastal Mechanical · $164,200.00 Net Due (G702/G703 Math Verified Clean)',
      catches: [
        'Conditional progress waiver omits mandatory statutory wording and slips in a fine-print carve-out ("excluding pending PCO #08 & impact claims").',
        'Active $24,600 2nd-tier supplier NTO (Gulf Coast Duct Supply) lacks its current-period partial release.'
      ],
      hasEmail: true,
      emailHeading: 'Ready-to-Paste Subcontractor Email',
      email: `Action Required: Pay App #05 Waiver & NTO Release

Hello Coastal Mechanical Team,

We reviewed Pay Application #05 ($164,200.00 net due). Billing math ties cleanly, but the draw is held pending two compliance items:

Statutory Progress Waiver: Please reissue the conditional waiver on the required statutory form with no PCO or impact carve-outs, matching G702 Line 8 ($164,200.00).
Sub-Tier NTO Release: Please attach Gulf Coast Duct Supply's current-period partial release covering the $24,600.00 billed through the period end.

Once uploaded, we will release Pay App #05 into Friday's draw batch.`
    },
    'PCO-008': {
      bar: 'PCO-008 · DUPLICATE #TM-4412',
      status: 'DUPLICATE & RATE CREEP',
      isClean: false,
      title: 'PCO-008 · Duplicate #TM-4412 & Exhibit C Check',
      scope: 'Perdido Electric · Subcontract SC-2600 ($739.20 duplicate ticket + rate caps)',
      catches: [
        'Clean-looking $739.20 ticket (#TM-4412, billed at exact $84.00/hr Exhibit C rates) already billed weeks earlier on a prior PCO.',
        '$12.00/hr labor rate drift ($96.00/hr vs $84.00/hr Exhibit C cap).',
        '$485.00 small tools and $650.00 foreman pickup buried in T&M (covered under OH&P).',
        'Compounded 15% + 10% OH&P instead of 10% simple OH&P cap.'
      ],
      hasEmail: true,
      emailHeading: 'Ready-to-Paste Subcontractor Email',
      email: `PCO-008 & T&M #TM-4412: Duplicate Ticket & Exhibit C Rate Check

Hello Perdido Electric Team,

We reviewed PCO-008 ($739.20) alongside the recent T&M backup against Subcontract SC-2600 and Exhibit C. Please revise and resubmit with these corrections:

Remove Ticket #TM-4412 ($739.20). Those 8 hours were already billed under an earlier PCO.
Hold labor rates to the Exhibit C cap ($84.00/hr Electrician rather than $96.00/hr).
Remove the $485.00 small tools and $650.00 foreman pickup lines (covered under OH&P), and apply the 10% simple OH&P cap instead of compounded 15% + 10%.`
    }
  };

  // --------------------------------------------------------------------------
  // ACT 1: HERO 3-ARTIFACT SCROLL PEEL + FINE-POINTER DEPTH
  // --------------------------------------------------------------------------
  const hero = document.querySelector('#hero');
  const heroStage = document.querySelector('.mf-hero__stage');
  const cardBack = document.querySelector('[data-peel="back"]');
  const cardMid = document.querySelector('[data-peel="mid"]');
  const cardFront = document.querySelector('[data-peel="front"]');

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smoothstep = (x) => { const c = clamp01(x); return c * c * (3 - 2 * c); };

  if (hero && heroStage && cardBack && cardMid && cardFront && !reduce) {
    let targetPX = 0, targetPY = 0, curPX = 0, curPY = 0;
    let lastP = -1;

    function applyHeroTransforms(p, px, py) {
      if (window.innerWidth <= 860) {
        cardBack.style.transform = '';
        cardBack.style.opacity = '';
        cardMid.style.transform = '';
        cardMid.style.opacity = '';
        cardFront.style.transform = '';
        cardFront.style.opacity = '';
        return;
      }
      const e = smoothstep(p);
      const pw = Math.max(0, 1 - p * 4);
      const bx = px * -6 * pw;
      const by = py * -4 * pw;
      const mx = px * 8 * pw;
      const my = py * 5 * pw;
      const fx = px * 16 * pw;
      const fy = py * 10 * pw;

      const opBack = 1 - smoothstep((p - 0.55) / 0.45);
      const opMid = 1 - smoothstep((p - 0.5) / 0.46);
      const opFront = 1 - smoothstep((p - 0.45) / 0.47);

      cardBack.style.transform = `translate3d(calc(${(-e * 7).toFixed(2)}vw + ${bx.toFixed(1)}px), calc(${(-e * 15).toFixed(2)}vh + ${by.toFixed(1)}px), 0) rotate(${(-2 - e * 4).toFixed(2)}deg) scale(${(0.96 - e * 0.07).toFixed(3)})`;
      cardBack.style.opacity = opBack.toFixed(3);

      cardMid.style.transform = `translate3d(calc(${(e * 14).toFixed(2)}vw + ${mx.toFixed(1)}px), calc(${(-e * 9).toFixed(2)}vh + ${my.toFixed(1)}px), 0) rotate(${(1.4 - e * 6).toFixed(2)}deg) scale(${(1 - e * 0.04).toFixed(3)})`;
      cardMid.style.opacity = opMid.toFixed(3);

      cardFront.style.transform = `translate3d(calc(${(e * 20).toFixed(2)}vw + ${fx.toFixed(1)}px), calc(${(e * 11).toFixed(2)}vh + ${fy.toFixed(1)}px), 0) rotate(${(e * 7).toFixed(2)}deg) scale(${(1 + e * 0.04).toFixed(3)})`;
      cardFront.style.opacity = opFront.toFixed(3);

      heroStage.setAttribute(
        'data-sc-verify-state',
        `peel:${Math.round(p * 100)} ptr:${Math.round(px * 100)},${Math.round(py * 100)}`
      );
    }

    if (finePointer) {
      hero.addEventListener('pointermove', (ev) => {
        const r = hero.getBoundingClientRect();
        targetPX = ((ev.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 2;
        targetPY = ((ev.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 2;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        targetPX = 0;
        targetPY = 0;
      }, { passive: true });
    }

    const heroLoop = () => {
      const pRaw = parseFloat(hero.style.getPropertyValue('--sc-p'));
      const p = Number.isNaN(pRaw) ? 0 : pRaw;
      const dx = targetPX - curPX;
      const dy = targetPY - curPY;
      if (Math.abs(p - lastP) > 0.001 || Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        curPX += dx * 0.09;
        curPY += dy * 0.09;
        lastP = p;
        applyHeroTransforms(p, curPX, curPY);
      }
      requestAnimationFrame(heroLoop);
    };
    applyHeroTransforms(0, 0, 0);
    requestAnimationFrame(heroLoop);
  }

  // --------------------------------------------------------------------------
  // ACT 2: NETFLIX-STYLE FROSTED 9-WORKFLOW SPOTLIGHT + RAIL SYNC
  // Maps all 9 workflows evenly across p=0.00..0.90 with a calm 10% hold tail
  // so Bid Leveling lingers cleanly and Pay Apps + Closeout scroll fully in.
  // --------------------------------------------------------------------------
  const wfAct = document.querySelector('#workflows');
  const wfStage = document.querySelector('.mf-workflows__stage');
  const wfBgs = Array.from(document.querySelectorAll('.mf-nf-backdrop__img'));
  const wfTiles = Array.from(document.querySelectorAll('.mf-wf-tile'));
  const wfPhaseEl = document.getElementById('wf-active-phase');
  const wfTitleEl = document.getElementById('wf-active-title');
  const wfDescEl = document.getElementById('wf-active-desc');
  const wfBulletsEl = document.getElementById('wf-active-bullets');
  const wfDetailsPanel = document.getElementById('wf-details-panel');
  const wfDetailsToggle = document.getElementById('wf-details-toggle');

  let activeWf = 0;
  let wfManualLock = false;
  let wfLastP = -1;

  function renderWorkflowBullets(bullets) {
    if (!wfBulletsEl) return;
    wfBulletsEl.innerHTML = '';
    bullets.forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      wfBulletsEl.appendChild(li);
    });
  }

  function setWorkflow(idx) {
    idx = Math.max(0, Math.min(WORKFLOWS.length - 1, idx));
    const wf = WORKFLOWS[idx];
    if (!wf) return;
    if (idx === activeWf && wfBgs[idx]?.classList.contains('is-active')) return;
    activeWf = idx;

    wfBgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
    wfTiles.forEach((tile, i) => {
      const on = i === idx;
      tile.classList.toggle('is-active', on);
      tile.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (wfPhaseEl) wfPhaseEl.textContent = wf.phase;
    if (wfTitleEl) wfTitleEl.textContent = wf.title;
    if (wfDescEl) wfDescEl.textContent = wf.desc;
    renderWorkflowBullets(wf.bullets);
    if (wfStage) wfStage.setAttribute('data-sc-verify-state', `wf-${idx}`);
  }

  wfTiles.forEach((tile, i) => {
    tile.addEventListener('click', () => {
      wfManualLock = true;
      setWorkflow(i);
    });
    tile.addEventListener('focus', () => {
      wfManualLock = true;
      setWorkflow(i);
    });
  });

  if (wfDetailsToggle && wfDetailsPanel) {
    wfDetailsToggle.addEventListener('click', () => {
      const open = wfDetailsPanel.classList.toggle('is-elevated');
      wfDetailsToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  if (wfAct && !reduce) {
    const syncWorkflows = () => {
      const pRaw = parseFloat(wfAct.style.getPropertyValue('--sc-p'));
      if (!Number.isNaN(pRaw) && Math.abs(pRaw - wfLastP) > 0.004) {
        if (wfLastP >= 0 && wfManualLock && Math.abs(pRaw - wfLastP) > 0.05) {
          wfManualLock = false;
        }
        wfLastP = pRaw;
        if (!wfManualLock) {
          // 9 workflows across p = 0..0.90 (0.10 each); p = 0.90..1.00 holds Closeout & TCO cleanly
          const scaled = Math.min(1, pRaw / 0.90);
          const idx = Math.min(WORKFLOWS.length - 1, Math.floor(scaled * WORKFLOWS.length));
          setWorkflow(idx);
        }
      }
      requestAnimationFrame(syncWorkflows);
    };
    requestAnimationFrame(syncWorkflows);
  }

  // --------------------------------------------------------------------------
  // ACT 3: 5 MATERIAL-SYMBOL CALIPER CHECKS (SINGLE ROUNDED WINDOW)
  // --------------------------------------------------------------------------
  const CHECK_BARS = [
    'SPEC SECTION 26 51 13',
    'PRIOR PCO LEDGER',
    'WORKBOOK AUDIT',
    'SC-2600 · EXHIBIT C',
    'REVISION CASCADE'
  ];

  const grindAct = document.querySelector('#grind');
  const grindStage = document.querySelector('.mf-grind__stage');
  const grindBarLabel = document.getElementById('grind-win-bar');
  const tabs = Array.from(document.querySelectorAll('.mf-pill-tab'));
  const panels = Array.from(document.querySelectorAll('.mf-check-card'));
  let manualCheckOverride = false;
  let activeCheck = 0;

  function setCheck(idx) {
    idx = Math.max(0, Math.min(4, idx));
    if (idx === activeCheck && panels[idx]?.classList.contains('is-active')) return;
    activeCheck = idx;
    tabs.forEach((tab, i) => {
      const on = i === idx;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach((panel, i) => {
      panel.classList.toggle('is-active', i === idx);
    });
    if (grindBarLabel && CHECK_BARS[idx]) {
      grindBarLabel.textContent = CHECK_BARS[idx];
    }
    if (grindStage) {
      grindStage.setAttribute('data-sc-verify-state', `check-${idx}`);
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      manualCheckOverride = true;
      setCheck(i);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const next = (i + 1) % tabs.length;
        manualCheckOverride = true;
        setCheck(next);
        tabs[next].focus();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = (i - 1 + tabs.length) % tabs.length;
        manualCheckOverride = true;
        setCheck(prev);
        tabs[prev].focus();
      }
    });
  });

  if (grindAct && !reduce) {
    let lastP = -1;
    const syncGrind = () => {
      const pRaw = parseFloat(grindAct.style.getPropertyValue('--sc-p'));
      if (!Number.isNaN(pRaw) && Math.abs(pRaw - lastP) > 0.005) {
        if (lastP >= 0 && manualCheckOverride && Math.abs(pRaw - lastP) > 0.08) {
          manualCheckOverride = false;
        }
        lastP = pRaw;
        if (!manualCheckOverride) {
          const idx = Math.min(4, Math.floor(pRaw * 5));
          setCheck(idx);
        }
      }
      requestAnimationFrame(syncGrind);
    };
    requestAnimationFrame(syncGrind);
  } else if (grindStage) {
    grindStage.setAttribute('data-sc-verify-state', 'reduced-all-5');
    grindStage.setAttribute('data-sc-verify-hold', 'true');
  }

  // --------------------------------------------------------------------------
  // ACT 4: COMPACT NATIVE <dialog> WITH MODERN WEB GUIDANCE FALLBACKS
  // --------------------------------------------------------------------------
  const dialog = document.getElementById('packet-dialog');
  const dialogBarLabel = document.getElementById('dialog-bar-label');
  const dialogStatus = document.getElementById('dialog-status');
  const dialogTitle = document.getElementById('dialog-packet-title');
  const dialogScope = document.getElementById('dialog-scope');
  const dialogCatches = document.getElementById('dialog-catches');
  const dialogEmailHeading = document.getElementById('dialog-email-heading');
  const emailBody = document.getElementById('sub-email-body');
  const copyWrap = document.getElementById('copy-control-wrap');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBtnLabel = document.getElementById('copy-btn-label');
  const emailFrame = document.getElementById('email-frame');
  const dialogCloseBtn = document.getElementById('dialog-close');
  const chips = Array.from(document.querySelectorAll('.mf-packet-chip'));

  let activeChipEl = null;

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeTopLayer(element) {
    if (!element || !element.open) return;
    if (!supportsTopLayerExit()) {
      element.setAttribute('data-closing', '');
      const animations = element.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 1200))
        ]);
      }
      if (!element.hasAttribute('data-closing')) return;
      element.removeAttribute('data-closing');
    }
    element.close();
  }

  const copyTimers = new WeakMap();
  let lastAnnouncement = '';

  function clearCopyState() {
    if (!copyBtn) return;
    clearTimeout(copyTimers.get(copyBtn));
    copyBtn.removeAttribute('data-copied');
    copyBtn.removeAttribute('data-failed');
    if (copyBtnLabel) copyBtnLabel.textContent = 'Copy Sub Email';
    const tip = copyBtn.nextElementSibling;
    if (tip) tip.textContent = '';
    if (emailFrame) emailFrame.classList.remove('is-pulsing');
  }

  function openPacketDialog(id, chipEl) {
    const data = PACKETS[id];
    if (!data || !dialog) return;

    activeChipEl = chipEl || null;
    clearCopyState();
    dialog.removeAttribute('data-closing');

    dialogBarLabel.textContent = data.bar;
    dialogStatus.textContent = data.status;
    dialogStatus.classList.toggle('is-clean', !!data.isClean);
    dialogTitle.textContent = data.title;
    dialogScope.textContent = data.scope;

    dialogCatches.innerHTML = '';
    dialogCatches.classList.toggle('is-clean', !!data.isClean);
    data.catches.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      dialogCatches.appendChild(li);
    });

    dialogEmailHeading.textContent = data.emailHeading;
    emailBody.textContent = data.email;
    copyWrap.hidden = !data.hasEmail;

    chips.forEach((c) => {
      c.setAttribute('aria-expanded', c.getAttribute('data-packet-id') === id ? 'true' : 'false');
    });

    if (!dialog.open) {
      dialog.showModal();
      const bodyPane = dialog.querySelector('.mf-dialog__body');
      if (bodyPane) bodyPane.scrollTop = 0;
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      openPacketDialog(chip.getAttribute('data-packet-id'), chip);
    });
  });

  if (dialogCloseBtn && dialog) {
    dialogCloseBtn.addEventListener('click', () => closeTopLayer(dialog));
  }

  if (dialog) {
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!inside) closeTopLayer(dialog);
      });
    }

    dialog.addEventListener('close', () => {
      clearCopyState();
      chips.forEach((c) => c.setAttribute('aria-expanded', 'false'));
      if (activeChipEl && activeChipEl.focus) {
        activeChipEl.focus({ preventScroll: true });
      }
    });
  }

  // --------------------------------------------------------------------------
  // COPY SUB EMAIL (Invoker Commands + clipboard fallback)
  // --------------------------------------------------------------------------
  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    (dialog && dialog.open ? dialog : document.body).append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      if (previousFocus && previousFocus.focus) {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    if (emailFrame) emailFrame.classList.remove('is-pulsing');

    let message = ok ? 'Copied' : 'Copy failed';
    if (message === lastAnnouncement) message += '\u00A0';
    lastAnnouncement = message;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (ok && emailFrame) emailFrame.classList.add('is-pulsing');
    if (tip) requestAnimationFrame(() => { tip.textContent = message; });

    copyTimers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (emailFrame) emailFrame.classList.remove('is-pulsing');
      if (tip) tip.textContent = '';
    }, 2200));
  }

  async function copyTarget(button, target) {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard unavailable');
      }
      reportCopy(button, true);
    } catch {
      if (legacyCopy(text)) {
        reportCopy(button, true);
      } else {
        reportCopy(button, false);
      }
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command === '--copy') {
        copyTarget(event.source, event.target);
      }
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) copyTarget(button, target);
    });
  }
})();
