// Strict 1-to-1 Structural Adaptation of HKUST EMIA Reference Defense PPT (Yiming Zhu, 57-slide structure)
// Visuals: Pure White (#FFFFFF) + Font 6 (STIX Two Text) + Subtle Grey-Pink Accents + 100% Untouched Paper Figures
(() => {
  const pad2 = n => String(n).padStart(2, '0');

  // Yiming Standard Top Title at (88, 38)
  function titleEl(id, text) {
    return {
      id: `${id}-title`, x: 88, y: 38, w: 1104, h: 92,
      html: `<h1 class="plain-h1" style="font-size:2.25em;">${text}</h1>`
    };
  }

  // Yiming L0 Bold Claim + L1 Sub-bullets Slide (Slides 12, 18, 25, 28, 29, 37, 39, 51, 53)
  const hlForm = `<span style="color:#4F6B46;background:rgba(109,130,96,0.13);padding:1px 6px;border-radius:4px;font-weight:700;white-space:nowrap;">Formed</span>`;
  const hlBreak = `<span style="color:#A64B63;background:rgba(184,109,118,0.13);padding:1px 6px;border-radius:4px;font-weight:700;white-space:nowrap;">Breaks down</span>`;
  function hierSlide(cfg) {
    const isCompact = !!cfg.compact;
    const mb = isCompact ? 13 : 20;
    const leadFs = isCompact ? '1.22em' : '1.34em';
    const leadMb = isCompact ? 4 : 6;
    const leadLh = isCompact ? '1.36' : '1.38';
    const subFs = isCompact ? '1.03em' : '1.12em';
    const subLh = isCompact ? 'line-height:1.42;' : '';
    const blocks = (cfg.groups || []).map(g => {
      const subs = (g.subs || []).map(s => `<li>${s}</li>`).join('');
      return `<div style="margin-bottom:${mb}px;">
        <div style="font-size:${leadFs};font-weight:700;color:#16181D;line-height:${leadLh};margin-bottom:${leadMb}px;">• ${g.lead}</div>
        ${subs ? `<ul class="plain-ul compact" style="padding-left:42px;font-size:${subFs};${subLh}color:#2E323C;">${subs}</ul>` : ''}
      </div>`;
    }).join('');
    const els = [
      titleEl(cfg.id, cfg.h1 || cfg.title),
      { id: `${cfg.id}-body`, x: 88, y: isCompact ? 140 : 152, w: 1104, h: isCompact ? 536 : 512, html: `<div>${blocks}</div>` }
    ];
    if (cfg.geo) els.push({ id: `${cfg.id}-geo`, x: 980, y: 0, w: 300, h: 210, z: 2, op: 0.45, geo: cfg.geo });
    return { ...cfg, elements: els };
  }

  // Yiming Roadmap Slide: Part I — ... / Part II — ... (Exact Slide 13 Screenshot Style)
  function partRoadmapSlide(cfg) {
    const els = [titleEl(cfg.id, cfg.h1 || 'Roadmap')];
    const parts = cfg.parts || [];
    const step = Math.floor(490 / Math.max(1, parts.length));
    parts.forEach((p, i) => {
      const lis = (p.bullets || []).map(b => `<li>${b}</li>`).join('');
      els.push({
        id: `${cfg.id}-p${i + 1}`, x: 88, y: 162 + i * step, w: 1104, h: step - 12,
        html: `<div><h2 class="part-h2" style="font-size:1.56em;">${p.heading}</h2><ul class="plain-ul" style="padding-left:36px;">${lis}</ul></div>`
      });
    });
    return { ...cfg, elements: els };
  }

  // Yiming Thesis Roadmap Slide (Slides 09, 10, 25, 39, 50 — dims non-active chapters when activeIdx is set)
  function thesisRoadmapSlide(id, act, activeChapter, notes) {
    const entries = [
      {
        ch: 3, head: 'Encountering Conversational Digital Things',
        cite: 'Wang, X., Pang, C. C., &amp; Hui, P. “My Dataset of Love”: A Preliminary Mixed-Method Exploration of Human-AI Romantic Relationships. <i>PACM HCI (CSCW 2025)</i> — <span style="color:var(--rose);font-weight:600;">Best Paper Honorable Mention</span>.'
      },
      {
        ch: 4, head: 'Encountering Augmented Everyday Things',
        cite: 'Wang, X., Pang, C. C., &amp; Hui, P. Talking Spell: A Wearable System Enabling Real-Time Anthropomorphic Voice Interaction with Everyday Objects. <i>ACM UIST 2025</i> (+ <i>UIST Adjunct 2025</i>).'
      },
      {
        ch: 5, head: 'Encountering Generative Virtual Things',
        cite: 'Wang, X., et al. Beyond Visual Plausibility: How Spatial Relations and Object Behaviors Inform User Expectations in AI-Generated VR Scenes. <i>In Submission</i>.'
      },
      {
        ch: 6, head: 'Synthesizing &amp; Reflecting on Everyday Encounters',
        cite: 'Wang, X., et al. Augmenting Everyday Objects for Interactive Narrative: A Reflective Design Case. <i>In Submission</i>.'
      }
    ];
    const html = entries.map((e, i) => {
      const isFocus = !activeChapter || activeChapter === e.ch;
      const isActive = activeChapter === e.ch;
      const op = isFocus ? '1' : '0.28';
      const chColor = (!activeChapter || isActive) ? 'var(--rose)' : '#6B707B';
      const headColor = isActive ? 'var(--rose)' : '#16181D';
      const marker = isActive ? `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--rose);margin-right:8px;vertical-align:2px;"></span>` : '';
      return `<div style="display:flex;align-items:baseline;gap:28px;opacity:${op};margin-bottom:${i < entries.length - 1 ? 26 : 0}px;">
        <div style="flex:0 0 88px;font-family:var(--font-serif);font-size:1.25em;font-weight:700;color:${chColor};white-space:nowrap;">${marker}Ch. ${e.ch}</div>
        <div style="flex:1;">
          <div style="font-family:var(--font-serif);font-size:1.38em;font-weight:700;color:${headColor};line-height:1.28;margin-bottom:5px;">${e.head}</div>
          <div style="font-family:var(--font-sans);font-size:1.03em;line-height:1.52;color:#2E323B;">${e.cite}</div>
        </div>
      </div>`;
    }).join('');
    return {
      id, act,
      title: activeChapter ? `Thesis Roadmap (→ Chapter ${activeChapter})` : 'Thesis Roadmap',
      pace: '~0.5 min', notes,
      elements: [
        titleEl(id, 'Thesis Roadmap'),
        { id: `${id}-list`, x: 88, y: 142, w: 1104, h: 520, html: `<div>${html}</div>` }
      ]
    };
  }

  // Yiming Chapter Title Slide (Slides 11, 26, 38 — Giant Bold Paper Title Centered-Left on Open White)
  function studyTitleSlide(cfg) {
    const hasArt = !!cfg.art;
    const textW = hasArt ? 700 : 1020;
    const rightEl = hasArt
      ? { id: `${cfg.id}-art`, x: 812, y: 186, w: 408, h: 320, z: 3, editable: false, html: `<img src="${cfg.art}" alt="" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />` }
      : { id: `${cfg.id}-geo`, x: 890, y: 120, w: 350, h: 350, z: 2, op: 0.55, geo: 'section-orbit' };
    return {
      ...cfg,
      elements: [
        rightEl,
        { id: `${cfg.id}-ch`, x: 88, y: 186, w: textW, h: 38, html: `<div class="plain-sec" style="font-size:1.02em;letter-spacing:0.08em;">${cfg.kicker}</div>` },
        { id: `${cfg.id}-h1`, x: 88, y: 234, w: textW, h: 256, html: `<h1 style="font-size:${hasArt ? '2.55em' : '2.85em'};font-weight:700;line-height:1.18;color:#16181D;margin:0;">${cfg.h1}</h1>` },
        { id: `${cfg.id}-venue`, x: 88, y: 506, w: textW, h: 60, html: `<div style="font-size:1.20em;color:var(--ink-muted);">${cfg.venue || ''}</div>` }
      ]
    };
  }

  // Yiming Top-Bullets + Single Untouched Paper Figure + Optional Bottom Bold Takeaway (Slides 15, 20, 21, 30, 46, 47)
  function figTopBottomSlide(cfg) {
    const lis = (cfg.bullets || []).map(b => `<li>${b}</li>`).join('');
    const topH = cfg.topH || 138;
    const hasNote = !!cfg.takeaway;
    const figY = 142 + topH;
    const figH = (hasNote ? 592 : 650) - figY;
    const els = [
      titleEl(cfg.id, cfg.h1 || cfg.title),
      { id: `${cfg.id}-bul`, x: 92, y: 138, w: 1096, h: topH, html: `<ul class="plain-ul compact" style="font-size:1.08em;">${lis}</ul>` },
      { id: `${cfg.id}-fig`, x: 110, y: figY, w: 1060, h: figH, img: cfg.img, figLabel: cfg.figLabel, cap: cfg.cap }
    ];
    if (hasNote) {
      els.push({
        id: `${cfg.id}-take`, x: 92, y: 604, w: 1096, h: 52,
        html: `<div style="text-align:center;font-size:1.14em;font-weight:700;color:#16181D;"><span style="color:var(--rose);">Takeaway:</span> ${cfg.takeaway}</div>`
      });
    }
    return { ...cfg, elements: els };
  }

  // Yiming Side-by-Side Single Untouched Paper Figure + Right Bullets & Takeaway (for taller/square original figures so figure stays large)
  function figLeftRightSlide(cfg) {
    const lis = (cfg.bullets || []).map(b => `<li>${b}</li>`).join('');
    const fw = cfg.figW || 636;
    const takeawayHtml = cfg.takeaway
      ? `<div style="margin-top:18px;padding-top:12px;border-top:1px solid #EAECEF;font-size:1.08em;font-weight:700;color:#16181D;"><span style="color:var(--rose);">Implication:</span> ${cfg.takeaway}</div>`
      : '';
    return {
      ...cfg,
      elements: [
        titleEl(cfg.id, cfg.h1 || cfg.title),
        { id: `${cfg.id}-fig`, x: 76, y: 146, w: fw, h: 504, img: cfg.img, figLabel: cfg.figLabel, cap: cfg.cap },
        {
          id: `${cfg.id}-bul`, x: fw + 104, y: 162, w: 1204 - (fw + 104), h: 480,
          html: `<div>${cfg.sub ? `<h2 class="part-h2" style="font-size:1.30em;">${cfg.sub}</h2>` : ''}<ul class="plain-ul compact" style="font-size:1.08em;">${lis}</ul>${takeawayHtml}</div>`
        }
      ]
    };
  }

  const rawSlides = [
    // =======================================================================
    // OPENING BLOCK (Mirrors Yiming Slides 01–10)
    // =======================================================================
    {
      id: 's01', act: 'Opening & Thesis Roadmap', title: 'Title — Encountering Things', pace: '~1 min', hideFooter: true,
      notes: 'Slide 01 (mirrors Yiming S01): Thesis title, candidate name, official HKUST & EMIA logos at bottom left, and locked continuous-line 3-works illustration on the right.',
      elements: [
        { id: 's01-art', x: 752, y: 22, w: 488, h: 670, z: 4, editable: false, html: `<img src="./assets/cover-01-line.png" alt="Three Works Illustration" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />` },
        { id: 's01-title', x: 88, y: 108, w: 660, h: 250, html: `
          <div style="font-size:0.88em;font-weight:600;color:var(--rose);letter-spacing:0.12em;margin-bottom:14px;">PHD THESIS DEFENSE — 15 DECEMBER 2026</div>
          <h1 style="font-size:3.25em;font-weight:700;line-height:1.08;color:#16181D;margin:0 0 16px 0;">Encountering Things</h1>
          <div style="font-size:1.42em;line-height:1.38;color:#2E323C;">Identity, Responsiveness, and Meaning in Digital, Augmented, and Virtual Environments</div>` },
        { id: 's01-author', x: 88, y: 404, w: 540, h: 84, html: `<div style="font-size:2.05em;font-weight:700;color:#16181D;">Xuetong Wang</div>` },
        { id: 's01-logo1', x: 88, y: 582, w: 238, h: 74, editable: false, html: `<img src="./assets/hkust-logo.png" alt="HKUST" style="width:100%;height:100%;object-fit:contain;pointer-events:none;" />` },
        { id: 's01-logo2', x: 356, y: 584, w: 256, h: 70, editable: false, html: `<img src="./assets/emia-logo.png" alt="EMIA" style="width:100%;height:100%;object-fit:contain;pointer-events:none;" />` }
      ]
    },

    {
      id: 's02', act: 'Opening & Thesis Roadmap', title: 'Thesis Supervisors', pace: '~0.5 min',
      notes: 'Slide 02 (mirrors Yiming S02): Introduce supervisors Prof. Pan Hui and Prof. Tristan Braud (click Tristan box + 换图 anytime to drop in his portrait).',
      elements: [
        titleEl('s02', 'Thesis Supervisors'),
        { id: 's02-p1', x: 250, y: 176, w: 280, h: 350, editable: false, html: `<img src="./assets/pan-hui.jpg" alt="Prof. Pan Hui" style="width:100%;height:100%;object-fit:cover;border-radius:4px;pointer-events:none;" />` },
        { id: 's02-n1', x: 230, y: 544, w: 320, h: 76, html: `<div style="text-align:center;"><div style="font-size:1.65em;font-weight:700;">Prof. Pan Hui</div><div style="font-size:1.02em;color:var(--ink-muted);">Supervisor (HKUST / HKUST-GZ)</div></div>` },
        { id: 's02-p2', x: 750, y: 176, w: 280, h: 350, editable: false, html: `<img src="./assets/tristan-braud.png" alt="Prof. Tristan Braud" style="width:100%;height:100%;object-fit:cover;object-position:center top;border-radius:4px;pointer-events:none;" />` },
        { id: 's02-n2', x: 730, y: 544, w: 320, h: 76, html: `<div style="text-align:center;"><div style="font-size:1.65em;font-weight:700;">Prof. Tristan Braud</div><div style="font-size:1.02em;color:var(--ink-muted);">Co-supervisor (HKUST)</div></div>` }
      ]
    },

    {
      id: 's03',
      act: 'Opening & Thesis Roadmap',
      title: 'Motivation – Encountering Things (13-Beat Animation)',
      pace: '~1.5 min',
      beats: 13,
      hideFooter: true,
      notes: [
        '13-Beat Interactive Motivation Sequence (press → / Space to advance each beat, ← to rewind):',
        '• 03.1: Solo yellow plush bear — "An everyday plush bear."',
        '• 03.2: Bear glides left → Object vs. Thing (Heidegger; Dourish, 2001).',
        '• 03.3: Bear glides up → Reveal Recognition (spotted on the shelf among others).',
        '• 03.4: Reveal Expectation (press its tummy → fixed "I love you").',
        '• 03.5: Reveal Attachment (carries childhood memory over time).',
        '• 03.6: Bear glides left + "+ AI" (setup pause).',
        '• 03.7: → Pop up Ted still ("Like Ted?").',
        '• 03.8: Ted fades out → Digital Companion (Disembodied digital thing — Ch. 3).',
        '• 03.9: Reveal Augmented Object (Digitally augmented physical thing — Ch. 4).',
        '• 03.10: Reveal Virtual Object (Embodied virtual thing — Ch. 5).',
        '• 03.11: Upper row lifts → Technological Mediation (Ihde, 1990; Verbeek, 2005).',
        '• 03.12: Reveal Discursive Relations (Technical organization, RQ2 — Hui, 2016).',
        '• 03.13: Reveal ⟷ Object to Thing + Existential Relations (Human experience, RQ1 — Hui, 2016).'
      ].join('\n'),
      elements: [
        {
          id: 's03-interactive-stage',
          x: 0, y: 0, w: 1280, h: 720, z: 10, editable: false,
          html: `
            <div class="s03-stage">
              <div class="s03-title-wrap">
                <h1 class="s03-title s03-t0">An everyday plush bear</h1>
                <h1 class="s03-title s03-t1">Object vs. Thing</h1>
                <h1 class="s03-title s03-t2">Encountering the bear as a thing</h1>
                <h1 class="s03-title s03-t5">Adding AI to everyday things</h1>
                <h1 class="s03-title s03-t7">One bear, three AI scenarios</h1>
                <h1 class="s03-title s03-t10">AI as technological mediation</h1>
                <h1 class="s03-title s03-t11">Analytical lens: discursive and existential relations</h1>
              </div>
              <div class="s03-rule"></div>

              <!-- Hero Bear (glides smoothly across all 13 beats) -->
              <div class="s03-hero-bear">
                <img src="./assets/s03/hero-bear.jpg" alt="Yellow Plush Bear" />
              </div>
              <div class="s03-hero-cap"></div>

              <!-- Beat 03.2: Object vs. Thing (Heidegger) -->
              <div class="s03-ovt-card">
                <div class="s03-ovt-item">
                  <div class="s03-ovt-term is-object">Object</div>
                  <div class="s03-ovt-desc">Something standing apart as a detached, self-contained entity.</div>
                </div>
                <div class="s03-ovt-item">
                  <div class="s03-ovt-term is-thing">Thing</div>
                  <div class="s03-ovt-desc">Something that gathers lived practices, relations, and meaning.</div>
                </div>
              </div>

              <!-- Beats 03.3 -> 03.5: Three Encounter Stages -->
              <div class="s03-stage-card s03-st-1">
                <div class="s03-stage-img"><img src="./assets/s03/stage-1-recognize.jpg" alt="Recognition" /></div>
                <div class="s03-stage-rule"></div>
                <div class="s03-stage-tag">i. Recognize</div>
                <div class="s03-stage-title">Recognition</div>
                <div class="s03-stage-sub">I can pick mine out of a crowd.</div>
              </div>
              <div class="s03-stage-card s03-st-2">
                <div class="s03-stage-img"><img src="./assets/s03/stage-2-expect.jpg" alt="Expectation" /></div>
                <div class="s03-stage-rule"></div>
                <div class="s03-stage-tag">ii. Expect</div>
                <div class="s03-stage-title">Expectation</div>
                <div class="s03-stage-sub">I press its tummy. It says “I love you.”</div>
              </div>
              <div class="s03-stage-card s03-st-3">
                <div class="s03-stage-img"><img src="./assets/s03/stage-3-matter.jpg" alt="Attachment" /></div>
                <div class="s03-stage-rule"></div>
                <div class="s03-stage-tag">iii. Matter</div>
                <div class="s03-stage-title">Attachment</div>
                <div class="s03-stage-sub">It reminds me of my childhood.</div>
              </div>

              <!-- Beats 03.6 -> 03.7: + AI -> Ted Still -->
              <div class="s03-ted-plus">
                <div class="s03-ted-pill">+ AI</div>
                <div class="s03-ted-arrow">→</div>
              </div>
              <div class="s03-ted-card">
                <img class="s03-ted-photo" src="./assets/s03/ted-still.jpg" alt="Ted" />
                <div class="s03-ted-cap">Like Ted?</div>
              </div>

              <!-- Beats 03.8 -> 03.13: + AI -> 3 Scenarios -->
              <div class="s03-ai-conn">
                <span class="s03-ai-pill">+ AI</span>
                <span class="s03-ai-arr">→</span>
              </div>
              <div class="s03-cond-card s03-cd-1">
                <div class="s03-cond-img"><img src="./assets/s03/cond-digital-bear.jpg?v=2" alt="Digital Companion" /></div>
                <div class="s03-cond-tag">Form i — Digital</div>
                <div class="s03-cond-title">Digital Companion</div>
                <div class="s03-cond-kind">Disembodied digital thing</div>
                <div class="s03-cond-sub">I chat with it on my phone.</div>
              </div>
              <div class="s03-cond-card s03-cd-2">
                <div class="s03-cond-img"><img src="./assets/s03/cond-augmented-bear.jpg?v=2" alt="Augmented Object" /></div>
                <div class="s03-cond-tag">Form ii — Augmented</div>
                <div class="s03-cond-title">Augmented Object</div>
                <div class="s03-cond-kind">Digitally augmented physical thing</div>
                <div class="s03-cond-sub">I hold it and it talks back.</div>
              </div>
              <div class="s03-cond-card s03-cd-3">
                <div class="s03-cond-img"><img src="./assets/s03/cond-virtual-bear.jpg?v=2" alt="Virtual Object" /></div>
                <div class="s03-cond-tag">Form iii — Virtual</div>
                <div class="s03-cond-title">Virtual Object</div>
                <div class="s03-cond-kind">Embodied virtual thing</div>
                <div class="s03-cond-sub">I squeeze it in VR. Will it spring back?</div>
              </div>

              <!-- Beat 03.11: Technological Mediation -->
              <div class="s03-cmt-card">
                <div class="s03-cmt-title">Technological Mediation</div>
                <p class="s03-cmt-body">Technologies are not neutral instruments; they actively mediate and co-shape how people perceive, act, and relate to the world.</p>
              </div>

              <!-- Beats 03.12 -> 03.13: Bottom Dual Lens (Yuk Hui) -->
              <div class="s03-lens-divider"></div>
              <div class="s03-lens-card s03-lens-tech">
                <div class="s03-lens-icon"><img src="./assets/s03/icon-robot.jpg" alt="Discursive Relations" /></div>
                <div>
                  <div class="s03-lens-tag">System lens</div>
                  <div class="s03-lens-title">Discursive Relations</div>
                  <div class="s03-lens-role">Technical organization (RQ2)</div>
                  <div class="s03-lens-sub">Formalized relations encoded by the system: data, schemas, tags, and states.</div>
                </div>
              </div>
              <div class="s03-lens-bridge">
                <div class="s03-lens-bridge-arr">⟷</div>
                <div class="s03-lens-bridge-lbl">Object to Thing</div>
              </div>
              <div class="s03-lens-card s03-lens-exp">
                <div class="s03-lens-icon"><img src="./assets/s03/icon-heart.jpg" alt="Existential Relations" /></div>
                <div>
                  <div class="s03-lens-tag">Human lens</div>
                  <div class="s03-lens-title">Existential Relations</div>
                  <div class="s03-lens-role">Human experience (RQ1)</div>
                  <div class="s03-lens-sub">Lived relations arising through practical and affective engagement in the world.</div>
                </div>
              </div>

              <!-- Bottom Academic Footnote Citations -->
              <div class="s03-bottom-cite s03-cite-heidegger">Heidegger, M. (1971). “The Thing,” in Poetry, Language, Thought; Dourish, P. (2001). Where the Action Is.</div>
              <div class="s03-bottom-cite s03-cite-mediation">Ihde, D. (1990). Technology and the Lifeworld; Verbeek, P.-P. (2005). What Things Do.</div>
              <div class="s03-bottom-cite s03-cite-hui">Hui, Y. (2016). On the Existence of Digital Objects. University of Minnesota Press.</div>

              <!-- Footer & Clickable 13-Beat Stepper -->
              <div class="s03-footer-left">Xuetong Wang | HKUST EMIA</div>
              <div class="s03-beat-bar" title="点击圆点或按 → / ← 切换动画拍">
                <button class="beat-dot active" data-target-beat="0" title="03.1 — The Bear"></button>
                <button class="beat-dot" data-target-beat="1" title="03.2 — Object vs. Thing"></button>
                <button class="beat-dot" data-target-beat="2" title="03.3 — Recognition"></button>
                <button class="beat-dot" data-target-beat="3" title="03.4 — Expectation"></button>
                <button class="beat-dot" data-target-beat="4" title="03.5 — Attachment"></button>
                <button class="beat-dot" data-target-beat="5" title="03.6 — + AI"></button>
                <button class="beat-dot" data-target-beat="6" title="03.7 — Like Ted?"></button>
                <button class="beat-dot" data-target-beat="7" title="03.8 — Digital Companion"></button>
                <button class="beat-dot" data-target-beat="8" title="03.9 — Augmented Object"></button>
                <button class="beat-dot" data-target-beat="9" title="03.10 — Virtual Object"></button>
                <button class="beat-dot" data-target-beat="10" title="03.11 — Technological Mediation"></button>
                <button class="beat-dot" data-target-beat="11" title="03.12 — Discursive Relations"></button>
                <button class="beat-dot" data-target-beat="12" title="03.13 — Existential Relations"></button>
                <span class="s03-beat-code">03.1</span>
              </div>
            </div>
          `
        }
      ]
    },

    {
      id: 's04',
      act: 'Opening & Thesis Roadmap',
      title: 'Research Gap: Connecting Technical Organization with Lived Encounters (Sec. 1.1)',
      pace: '~1 min',
      beats: 3,
      hideFooter: true,
      notes: [
        'Slide 04 (3-Beat Visual Literature Matrix & Research Gap — Sec. 1.1):',
        '• 04.1: Technical Perspective — systems connecting computation with agents, objects, and virtual spaces within individual settings.',
        '• 04.2: Experiential Perspective — how things acquire meaning and shape expectations in lived encounters.',
        '• 04.3: Research Gap — what existing work explains, what remains less understood across different forms, and the comparative question (without assuming shared mechanisms).'
      ].join('\n'),
      elements: [
        {
          id: 's04-interactive-stage',
          x: 0, y: 0, w: 1280, h: 720, z: 10, editable: false,
          html: `
            <div class="s04-stage">
              <h1 class="s04-title">Research Gap: Technical Organization &amp; Lived Encounters Across Forms</h1>
              <div class="s04-rule"></div>

              <!-- Left Column: Technical Perspective (4 Paper Figures) -->
              <div class="s04-col s04-col-tech">
                <div class="s04-col-head">
                  <span class="s04-col-tag">Technical perspective</span>
                </div>
                <div class="s04-col-title">Connecting Computation with Agents, Objects &amp; Spaces</div>
                <div class="s04-col-roots">Ubicomp &amp; Tangible roots (Weiser '91 — Ishii '97 — Hornecker '06) → Recent generative &amp; multimodal systems (incl. Objestures '26 — LLMR '24):</div>
                <div class="s04-grid">
                  <div class="s04-paper s04-tp-1">
                    <div class="s04-paper-img"><img src="./assets/s04/liu2024-compeer.jpg" alt="ComPeer UIST 2024" /></div>
                    <div class="s04-paper-cap">ComPeer — Proactive Companion Agent</div>
                    <div class="s04-paper-venue">Liu et al., UIST '24 — Digital Memory &amp; Persona</div>
                  </div>
                  <div class="s04-paper s04-tp-2">
                    <div class="s04-paper-img"><img src="./assets/s04/pu2025-promemassist.jpg" alt="ProMemAssist UIST 2025" /></div>
                    <div class="s04-paper-cap">ProMemAssist — Wearable Working Memory</div>
                    <div class="s04-paper-venue">Pu et al., UIST '25 — Multimodal Voice Assist</div>
                  </div>
                  <div class="s04-paper s04-tp-3">
                    <div class="s04-paper-img"><img src="./assets/s04/han2025-physicalai.jpg" alt="Physical AI UIST 2025" /></div>
                    <div class="s04-paper-cap">Physical AI — Proactive Everyday Objects</div>
                    <div class="s04-paper-venue">Han et al., UIST '25 — Augmented Objects</div>
                  </div>
                  <div class="s04-paper s04-tp-4">
                    <div class="s04-paper-img"><img src="./assets/s04/zhang2024-vrcopilot.png" alt="VRCopilot UIST 2024" /></div>
                    <div class="s04-paper-cap">VRCopilot — Generative 3D VR Layouts</div>
                    <div class="s04-paper-venue">Zhang et al., UIST '24 — Virtual Authoring</div>
                  </div>
                </div>
              </div>

              <!-- Right Column: Experiential Perspective (4 Paper Figures) -->
              <div class="s04-col s04-col-exp">
                <div class="s04-col-head">
                  <span class="s04-col-tag">Experiential perspective</span>
                </div>
                <div class="s04-col-title">How Things Acquire Meaning &amp; Shape Expectations</div>
                <div class="s04-col-roots">Materiality &amp; Meaning roots (Csikszentmihalyi '81 — Dourish '01 — Odom '11–'12) → Lived encounters with computational things:</div>
                <div class="s04-grid">
                  <div class="s04-paper s04-ep-1">
                    <div class="s04-paper-img"><img src="./assets/s04/petrelli2008-autotopography.jpg" alt="AutoTopography CHI 2008" /></div>
                    <div class="s04-paper-cap">AutoTopography — Physical Mementos</div>
                    <div class="s04-paper-venue">Petrelli et al., CHI '08 — Memory &amp; Continuity</div>
                  </div>
                  <div class="s04-paper s04-ep-2">
                    <div class="s04-paper-img"><img src="./assets/s04/pentina2023-replika.jpg" alt="Pentina et al. CHB 2023" /></div>
                    <div class="s04-paper-cap">Social Chatbots — Attachment &amp; Replika</div>
                    <div class="s04-paper-venue">Pentina et al., CHB '23 — Digital Relationships</div>
                  </div>
                  <div class="s04-paper s04-ep-3">
                    <div class="s04-paper-img"><img src="./assets/s04/zhang2025-harm.png" alt="Zhang et al. CHI 2025" /></div>
                    <div class="s04-paper-cap">Dark Side of AI Companionship</div>
                    <div class="s04-paper-venue">Zhang et al., CHI '25 — Neff &amp; Nagy, NMS '25</div>
                  </div>
                  <div class="s04-paper s04-ep-4">
                    <div class="s04-paper-img"><img src="./assets/s04/manesh2024-prompting.png" alt="Aghel Manesh et al. DIS 2024" /></div>
                    <div class="s04-paper-cap">Prompting GenAI for Interactive VR</div>
                    <div class="s04-paper-venue">Aghel Manesh et al., DIS '24 — VR Expectations</div>
                  </div>
                </div>
              </div>

              <!-- Bottom Callout: The Comparative Gap (Beat 04.3) -->
              <div class="s04-gap-box">
                <div class="s04-gap-cols">
                  <div class="s04-gap-col">
                    <div class="s04-gap-col-h">What existing work explains</div>
                    <div class="s04-gap-col-p">How people interact with conversational agents, augmented objects, and virtual environments within particular settings.</div>
                  </div>
                  <div class="s04-gap-col">
                    <div class="s04-gap-col-h">What remains less understood</div>
                    <div class="s04-gap-col-p">How technical systems and human expectations meet across forms, when these two perspectives are usually studied apart.</div>
                  </div>
                  <div class="s04-gap-col">
                    <div class="s04-gap-col-h">What this thesis examines</div>
                    <div class="s04-gap-col-p">What can be compared across settings, and where technical mechanisms and experiential meanings remain distinct.</div>
                  </div>
                </div>
              </div>

              <div class="s04-footer-left">Xuetong Wang | HKUST EMIA</div>
              <div class="s04-beat-bar" title="点击圆点或按 → / ← 切换动画拍">
                <button class="beat-dot active" data-target-beat="0" title="04.1 — Technical Perspective"></button>
                <button class="beat-dot" data-target-beat="1" title="04.2 — Experiential Perspective"></button>
                <button class="beat-dot" data-target-beat="2" title="04.3 — The Comparative Gap"></button>
                <span class="s03-beat-code">04.1</span>
              </div>
            </div>
          `
        }
      ]
    },

    {
      id: 's05',
      act: 'Opening & Thesis Roadmap',
      title: 'Research Question & Thesis (Sec. 1.2–1.3)',
      pace: '~1 min',
      beats: 2,
      hideFooter: true,
      notes: [
        'Slide 05 (2-Beat Overarching RQ → Comparative Thesis Statement — Sec. 1.2–1.3):',
        '• 05.1: Overarching Research Question — how computation reshapes what a thing is and how people encounter it.',
        '• 05.2: Thesis Statement — three interrelated conditions (Individuation, Responsiveness, Situated Consequence) + explicit non-universal comparative framing.'
      ].join('\n'),
      elements: [
        {
          id: 's05-interactive-stage',
          x: 0, y: 0, w: 1280, h: 720, z: 10, editable: false,
          html: `
            <div class="s05-stage">
              <h1 class="s05-title">Research Question &amp; Thesis Statement</h1>
              <div class="s05-rule"></div>

              <div class="s05-block s05-rq-block">
                <div class="s05-label">Research Question</div>
                <div class="s05-rq-text">How does the technical organization of <span class="s05-em">computational things</span> shape the way people recognize, interact with, and find meaning in them?</div>
              </div>

              <div class="s05-block s05-thesis-block">
                <div class="s05-ornament"></div>
                <div class="s05-label">Thesis Statement</div>
                <div class="s05-thesis-lead">Across conversational, augmented, and virtual settings, computational arrangements shape how people encounter a thing through three interrelated conditions:</div>
                <div class="s05-conds">
                  <div class="s05-cond">
                    <div class="s05-cond-num">01</div>
                    <div class="s05-cond-title">Identity</div>
                    <div class="s05-cond-desc">How people recognize a particular thing and judge its continuity over time.</div>
                  </div>
                  <div class="s05-cond">
                    <div class="s05-cond-num">02</div>
                    <div class="s05-cond-title">Responsiveness</div>
                    <div class="s05-cond-desc">What actions a thing supports and how its responses align with people’s expectations.</div>
                  </div>
                  <div class="s05-cond">
                    <div class="s05-cond-num">03</div>
                    <div class="s05-cond-title">Situated Meaning</div>
                    <div class="s05-cond-desc">How a thing and its responses acquire meaning in a particular activity.</div>
                  </div>
                </div>
                <div class="s05-thesis-foot"></div>
              </div>

              <div class="s05-beat-bar" title="点击或按 → / ← 切换动画拍">
                <button class="beat-dot active" data-target-beat="0" title="05.1 — Overarching RQ"></button>
                <button class="beat-dot" data-target-beat="1" title="05.2 — Thesis Statement"></button>
              </div>
            </div>
          `
        }
      ]
    },

    {
      id: 's06',
      act: 'Opening & Thesis Roadmap',
      title: 'Analytical Framework – Animated Figure 1.1 (7 Beats)',
      pace: '~1.5 min',
      beats: 7,
      hideFooter: true,
      notes: [
        'Slide 06 (7-Beat Animated Figure 1.1 — Sec. 1.3):',
        '• 06.1: Scenario 1 — Digital companionship (My Dataset of Love).',
        '• 06.2: Scenario 2 — Augmented everyday objects (Talking Spell).',
        '• 06.3: Scenario 3 — Generated virtual objects (Beyond Visual Plausibility).',
        '• 06.4: 3 Scenarios lift up → Left reveals RQ1 — Human experience (Recognizing, Interacting, Interpreting).',
        '• 06.5: Right reveals RQ2 — Technical organization (Representations, Retained information, Responses and actions).',
        '• 06.6: Converging L-arrows drop down to RQ3 — Connecting technology and experience (Relationships across settings → Reflective design).',
        '• 06.7: Climax — Central Encountering Things ring + arrows + Three Dimensions (Identity, Responsiveness, Meaning) synthesize all three studies.'
      ].join('\n'),
      elements: [
        {
          id: 's06-interactive-stage',
          x: 0, y: 0, w: 1280, h: 720, z: 10, editable: false,
          html: `
            <div class="s06-stage">
              <h1 class="s06-title">Analytical Framework</h1>
              <div class="s06-rule"></div>

              <!-- Three Scenarios (Beats 06.1 -> 06.3, lift up on 06.4 -> 06.7) -->
              <div class="s06-sc s06-sc-1">
                <div class="s06-sc-img"><img src="./assets/s06/sc1-digital.png" alt="Digital companionship" /></div>
                <div class="s06-sc-title">Digital companionship</div>
                <div class="s06-sc-sub">My Dataset of Love</div>
              </div>
              <div class="s06-sc s06-sc-2">
                <div class="s06-sc-img"><img src="./assets/s06/sc2-augmented.png" alt="Augmented everyday objects" /></div>
                <div class="s06-sc-title">Augmented everyday objects</div>
                <div class="s06-sc-sub">Talking Spell</div>
              </div>
              <div class="s06-sc s06-sc-3">
                <div class="s06-sc-img"><img src="./assets/s06/sc3-virtual.png" alt="Generated virtual objects" /></div>
                <div class="s06-sc-title">Generated virtual objects</div>
                <div class="s06-sc-sub">Beyond Visual Plausibility</div>
              </div>

              <!-- Cross-Case Morandi Gradient Double-Headed Arrows (Beat 06.3 only, fade out on Beat 06.4+) -->
              <div class="s06-axes">
                <div class="s06-axis-band">
                  <div class="s06-ribbon-wrap">
                    <svg class="s06-ribbon-svg" viewBox="0 0 1104 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="s06EmoRibbon" x1="64" y1="0" x2="1040" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stop-color="#C47B81"/>
                          <stop offset="50%" stop-color="#C99A5E"/>
                          <stop offset="100%" stop-color="#8E8DA0"/>
                        </linearGradient>
                      </defs>
                      <path d="M64 19 L92 1 V6 H1012 V1 L1040 19 L1012 37 V32 H92 V37 Z" fill="url(#s06EmoRibbon)" opacity="0.9"/>
                    </svg>
                    <span class="s06-ribbon-end s06-ribbon-end-l s06-axis-dir-emo-l">High</span>
                    <span class="s06-ribbon-title s06-axis-name-emo">Emotional &amp; Relational Intensity</span>
                    <span class="s06-ribbon-end s06-ribbon-end-r s06-axis-dir-emo-r">Low</span>
                  </div>
                  <div class="s06-axis-grid">
                    <div class="s06-axis-cell s06-ax-e1">Intimate attachment</div>
                    <div class="s06-axis-cell s06-ax-e2">Everyday companionship</div>
                    <div class="s06-axis-cell s06-ax-e3">Embodied interaction</div>
                  </div>
                </div>

                <div class="s06-axis-band">
                  <div class="s06-ribbon-wrap">
                    <svg class="s06-ribbon-svg" viewBox="0 0 1104 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="s06MatRibbon" x1="64" y1="0" x2="1040" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stop-color="#AAA097"/>
                          <stop offset="50%" stop-color="#869678"/>
                          <stop offset="100%" stop-color="#807F96"/>
                        </linearGradient>
                      </defs>
                      <path d="M64 19 L92 1 V6 H1012 V1 L1040 19 L1012 37 V32 H92 V37 Z" fill="url(#s06MatRibbon)" opacity="0.9"/>
                    </svg>
                    <span class="s06-ribbon-title s06-axis-name-mat">Materiality &amp; Reality–Virtuality Continuum</span>
                  </div>
                  <div class="s06-axis-grid">
                    <div class="s06-axis-cell s06-ax-m1">Disembodied digital</div>
                    <div class="s06-axis-cell s06-ax-m2">Augmented physical</div>
                    <div class="s06-axis-cell s06-ax-m3">Immersive virtual</div>
                  </div>
                </div>
              </div>

              <!-- Converging Bracket (Beat 06.4+) -->
              <svg class="s06-bracket" viewBox="0 0 1104 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M172 2 V14 Q172 18 178 18 H926 Q932 18 932 14 V2" stroke="#C5A3B1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M552 18 V33" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round"/>
                <path d="M546 27 L552 34 L558 27" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              <!-- Center Synthesis Circle + 3 Dimensions (Beat 06.4+) -->
              <div class="s06-core">
                <div class="s06-core-ring"></div>
                <div class="s06-core-center">
                  <div class="s06-core-title">Encountering<br/>Things</div>
                  <div class="s06-core-sub">Human–thing encounters</div>
                </div>
                <div class="s06-dim s06-dim-id">Identity</div>
                <div class="s06-dim s06-dim-resp">Responsiveness</div>
                <div class="s06-dim s06-dim-mean">Meaning</div>
              </div>

              <!-- Left RQ1 + Arrow (Beat 06.4+) -->
              <div class="s06-rq s06-rq1">
                <div class="s06-rq-code">RQ1</div>
                <div class="s06-rq-title">Human experience</div>
                <div class="s06-rq-sub">How do people recognize, interact with, and interpret digital, augmented, and virtual things?</div>
              </div>
              <svg class="s06-arr s06-arr-rq1" viewBox="0 0 72 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 10 H64" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round"/>
                <path d="M57 4 L65 10 L57 16" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              <!-- Right RQ2 + Arrow (Beat 06.5+) -->
              <div class="s06-rq s06-rq2">
                <div class="s06-rq-code">RQ2</div>
                <div class="s06-rq-title">Technical organization</div>
                <div class="s06-rq-sub">How are computational things technically structured and implemented?</div>
              </div>
              <svg class="s06-arr s06-arr-rq2" viewBox="0 0 72 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M68 10 H8" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round"/>
                <path d="M15 4 L7 10 L15 16" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              <!-- Converging L-Arrows + Bottom RQ3 (Beat 06.6+) -->
              <svg class="s06-rq3-arrows" viewBox="0 0 1104 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M144 4 V100 Q144 108 152 108 H200" stroke="#C5A3B1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M193 102 L201 108 L193 114" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M960 4 V100 Q960 108 952 108 H904" stroke="#C5A3B1" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M911 102 L903 108 L911 114" stroke="#B96A88" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <div class="s06-rq3">
                <div class="s06-rq3-title"><span class="s06-rq3-code">RQ3</span> — Cross-study interpretation</div>
                <div class="s06-rq3-sub">How does technical organization relate to human experience, and what considerations emerge for the design of computational things?</div>
              </div>

              <div class="s06-beat-bar" title="点击或按 → / ← 切换动画拍">
                <button class="beat-dot active" data-target-beat="0" title="06.1 — Digital companionship"></button>
                <button class="beat-dot" data-target-beat="1" title="06.2 — Augmented everyday objects"></button>
                <button class="beat-dot" data-target-beat="2" title="06.3 — Generated virtual objects"></button>
                <button class="beat-dot" data-target-beat="3" title="06.4 — RQ1 Human experience"></button>
                <button class="beat-dot" data-target-beat="4" title="06.5 — RQ2 Technical organization"></button>
                <button class="beat-dot" data-target-beat="5" title="06.6 — RQ3 Connecting across settings"></button>
                <button class="beat-dot" data-target-beat="6" title="06.7 — Encountering Things & 3 Dimensions"></button>
              </div>
            </div>
          `
        }
      ]
    },

    thesisRoadmapSlide('s09', 'Opening & Thesis Roadmap', null, 'Slide 09 (mirrors Yiming S09): Present full dissertation roadmap and chapter-to-publication mapping.'),
    thesisRoadmapSlide('s10', 'Opening & Thesis Roadmap', 3, 'Slide 10 (mirrors Yiming S10): Highlight Chapter 3 as we enter the first empirical study.'),

    // =======================================================================
    // CHAPTER 3 — MY DATASET OF LOVE (Mirrors Yiming Slides 11–25 -> S11–S24)
    // =======================================================================
    studyTitleSlide({
      id: 's11', act: 'Chapter 3 — My Dataset of Love',
      title: 'Ch. 3 Title — My Dataset of Love',
      kicker: 'CHAPTER 3 — ENCOUNTERING CONVERSATIONAL DIGITAL THINGS',
      h1: '“My Dataset of Love”: A Mixed-Method Exploration of Human-AI Romantic Relationships',
      venue: 'ACM CSCW 2025 — Best Paper Honorable Mention', pace: '~0.5 min',
      art: './assets/ch3-motif.png',
      notes: 'Slide 11 (mirrors Yiming S11): Chapter 3 opening title slide.'
    }),

    {
      id: 's12',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Ch. 3 — Background and Motivation (3 Beats)',
      pace: '~1 min',
      beats: 3,
      hideFooter: true,
      notes: [
        'Slide 10 (3-Beat Integrated CSCW 2025 Motivation → Chapter 3 RQ):',
        '• 10.1: ELIZA (first chatbot) → Apps for emotional support (c.ai, Replika) → "Fall in love with AI?"',
        '• 10.2: Xiaohongshu #DAN (933,000 followers) vs. Sewell Setzer III (14-year-old, Character.ai, committed suicide).',
        '• 10.3: Reveal Chapter 3 overarching Research Question.'
      ].join('\n'),
      elements: [
        {
          id: 's12-interactive-stage',
          x: 0, y: 0, w: 1280, h: 720, z: 10, editable: false,
          html: `
            <div class="s12-stage">
              <h1 class="s12-title">Background and Motivation</h1>
              <div class="s12-rule"></div>

              <!-- BEAT 10.1: Historical & Contemporary Escalation -->
              <div class="s12-b0-wrap">
                <div class="s12-step s12-st-1">
                  <div class="s12-media"><img src="./assets/s12/eliza.png" alt="ELIZA" /></div>
                  <div class="s12-step-title">ELIZA</div>
                  <div class="s12-step-sub">First chatbot — emotional engagement</div>
                </div>

                <svg class="s12-arrow s12-arr-1" viewBox="0 0 44 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10 H39" stroke="#B96A88" stroke-width="1.8" stroke-linecap="round"/>
                  <path d="M33 4 L40 10 L33 16" stroke="#B96A88" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>

                <div class="s12-step s12-st-2">
                  <div class="s12-media s12-media-apps"><img src="./assets/s12/apps-cai-replika.png" alt="Character.ai and Replika" /></div>
                  <div class="s12-step-title">Apps for emotional support</div>
                  <div class="s12-step-sub">Character.ai — Replika</div>
                </div>

                <svg class="s12-arrow s12-arr-2" viewBox="0 0 44 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10 H39" stroke="#B96A88" stroke-width="1.8" stroke-linecap="round"/>
                  <path d="M33 4 L40 10 L33 16" stroke="#B96A88" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>

                <div class="s12-step s12-st-3">
                  <div class="s12-q-hero">Fall in love<br/>with AI?</div>
                </div>
              </div>

              <!-- BEAT 10.2 -> 10.3: Dual Real-World Cases + Chapter 3 Overarching RQ -->
              <div class="s12-b1-wrap">
                <div class="s12-case s12-case-l">
                  <div class="s12-case-img"><img src="./assets/s12/dan-news.png" alt="DAN ChatGPT on Xiaohongshu" /></div>
                  <ul class="s12-case-ul">
                    <li class="s12-cl-1">Influencer on Xiaohongshu</li>
                    <li class="s12-cl-2">DAN (“Do Anything Now”)</li>
                    <li class="s12-cl-3"><span class="s12-rose">933,000 followers</span></li>
                  </ul>
                </div>

                <div class="s12-case s12-case-r">
                  <div class="s12-case-img"><img src="./assets/s12/sewell-case.png" alt="Sewell Setzer III Character.ai case" /></div>
                  <ul class="s12-case-ul">
                    <li class="s12-cr-1">Sewell Setzer III, 14-year-old</li>
                    <li class="s12-cr-2">A Character.ai chatbot</li>
                    <li class="s12-cr-3"><span class="s12-rose">Committed suicide</span></li>
                  </ul>
                </div>

                <div class="s12-rq">
                  <div class="s12-rq-orn"></div>
                  <div class="s12-rq-label">Research Question</div>
                  <div class="s12-rq-text">How do people develop, experience, and make sense of romantic relationships with conversational AI?</div>
                </div>
              </div>

              <div class="s12-beat-bar" title="点击或按 → / ← 切换动画拍">
                <button class="beat-dot active" data-target-beat="0" title="10.1 — From ELIZA to AI Romance"></button>
                <button class="beat-dot" data-target-beat="1" title="10.2 — Real-World Cases"></button>
                <button class="beat-dot" data-target-beat="2" title="10.3 — Chapter 3 Research Question"></button>
              </div>
            </div>
          `
        }
      ]
    },

    partRoadmapSlide({
      id: 's13', act: 'Chapter 3 — My Dataset of Love', title: 'Ch. 3 — Roadmap (Part I & Part II)',
      h1: 'Roadmap', pace: '~0.5 min',
      notes: 'Slide 13 (mirrors Yiming S13 exact screenshot layout!): Part I corpus analysis + Part II qualitative interviews.',
      parts: [
        {
          heading: 'Part I — Audit Public Human-AI Romance Discourse on Xiaohongshu',
          bullets: [
            'Collect and filter 1,037 posts and 60,925 comments (Apr 2022 – Oct 2024)',
            'Map hashtag co-occurrence networks and engagement distributions',
            'Compare public opinion debates against first-hand lived experience topics'
          ]
        },
        {
          heading: 'Part II — Unpack Relational Identity & Continuity via 23 Interviews',
          bullets: [
            'Contrast 12 AI-romance practitioners (L1–L12) with 11 general AI users (P1–P11)',
            'Trace how users individuate a singular partner from shared prompts',
            'Identify technical fractures and user-built memory preservation practices'
          ]
        }
      ]
    }),

    figTopBottomSlide({
      id: 's14', act: 'Chapter 3 — My Dataset of Love', title: 'Part I – Data Collection & Filtering (Fig 3.1)',
      h1: 'Part I – Data Collection Procedure', pace: '~1 min',
      img: './assets/love-01.png', topH: 96,
      figLabel: 'Figure 3.1', cap: 'Anonymized Xiaohongshu post interface and multi-stage corpus filtering pipeline.',
      bullets: [
        'Sampled <b>1,766</b> public posts across human–AI romance hashtags (Apr 2022 – Oct 2024); filtered to <b>1,037</b> verified posts and <b>60,925</b> comments.',
        'Removed commercial ads, duplicates, and off-topic posts; stripped usernames and reverse-searchable identifiers.'
      ],
      takeaway: 'Combines community-scale behavioral traces with strict ethical anonymization.',
      notes: 'Explain untouched Figure 3.1.'
    }),

    figTopBottomSlide({
      id: 's15', act: 'Chapter 3 — My Dataset of Love', title: 'Part I – Hashtag Co-Occurrence & RQ Mapping (Fig 3.2)',
      h1: 'Part I – Hashtag Co-Occurrence and Research Questions', pace: '~1 min',
      img: './assets/love-02.png', topH: 92,
      figLabel: 'Figure 3.2', cap: 'Hashtag co-occurrence structure and mapping between data sources and research questions.',
      bullets: [
        'Technical configuration tags (e.g., <b>#DAN</b>, prompt tuning, model versions) co-occur tightly with intimate relational tags.',
        'Links large-scale corpus themes directly to our qualitative interview protocol.'
      ],
      takeaway: 'Technical prompt craft and emotional intimacy are co-constituted within peer communities.',
      notes: 'Explain untouched Figure 3.2.'
    }),

    {
      id: 's15b',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part I – Quantitative Data Analysis Pipeline',
      pace: '~0.5 min',
      notes: 'Bridge between corpus collection and category/topic findings: ML post classification (Opinions, Experiences, Tutorials, Platform, Irrelevant) → subsetting Opinions + Experiences (334 posts: 275 Opinions + 59 Experiences; 60,925 comments; 21,670 after length check) → Topic Modeling (BERTopic) & Sentiment Analysis (LLM-assisted annotation + BERT).',
      elements: [
        titleEl('s15b', 'Part I – Data Analysis'),
        {
          id: 's15b-sub', x: 88, y: 122, w: 1104, h: 42,
          html: `<div style="font-family:var(--font-sans);font-size:1.18em;color:#16181D;"><b style="font-family:var(--font-serif);">Machine Learning Classification:</b> <span style="color:#3D414A;">Opinions, Experiences, Tutorials, Platform, Irrelevant</span></div>`
        },
        {
          id: 's15b-table', x: 88, y: 184, w: 690, h: 430,
          html: `
            <table style="width:100%;border-collapse:collapse;font-family:var(--font-serif);font-size:16.5px;line-height:1.42;color:#16181D;">
              <thead>
                <tr style="border-top:2px solid #16181D;border-bottom:1.5px solid #16181D;text-align:left;">
                  <th style="padding:10px 14px;width:160px;font-weight:700;">Post Category</th>
                  <th style="padding:10px 14px;font-weight:700;">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:rgba(185,106,136,0.07);border-top:2px solid #B96A88;border-left:2px solid #B96A88;border-right:2px solid #B96A88;">
                  <td style="padding:11px 14px;font-weight:700;color:#B96A88;vertical-align:top;">Opinions</td>
                  <td style="padding:11px 14px;font-style:italic;">Express personal views, beliefs, or thoughts regarding human–AI relationships.</td>
                </tr>
                <tr style="background:rgba(185,106,136,0.07);border-bottom:2px solid #B96A88;border-left:2px solid #B96A88;border-right:2px solid #B96A88;">
                  <td style="padding:11px 14px;font-weight:700;color:#B96A88;vertical-align:top;">Experiences</td>
                  <td style="padding:11px 14px;font-style:italic;">Sharing personal anecdotes or narratives about interactions with AI.</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E5EC;">
                  <td style="padding:11px 14px;font-weight:700;vertical-align:top;">Tutorials</td>
                  <td style="padding:11px 14px;font-style:italic;color:#3D414A;">Providing guidance, instructions, or tips on using AI applications for human–AI relationships.</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E5EC;">
                  <td style="padding:11px 14px;font-weight:700;vertical-align:top;">Platform</td>
                  <td style="padding:11px 14px;font-style:italic;color:#3D414A;">Discussing or promoting specific platforms or applications for human–AI interactions.</td>
                </tr>
                <tr style="border-bottom:2px solid #16181D;">
                  <td style="padding:11px 14px;font-weight:700;vertical-align:top;">Irrelevant</td>
                  <td style="padding:11px 14px;font-style:italic;color:#3D414A;">Posts that do not pertain to human–AI relationships or the topics of interest.</td>
                </tr>
              </tbody>
            </table>
          `
        },
        {
          id: 's15b-arr1', x: 786, y: 274, w: 58, h: 28, editable: false,
          html: `<svg viewBox="0 0 58 28" fill="none" style="width:100%;height:100%;display:block;pointer-events:none;"><path d="M2 14 H50" stroke="#B96A88" stroke-width="2.4" stroke-linecap="round"/><path d="M42 6 L52 14 L42 22" stroke="#B96A88" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 's15b-subset', x: 852, y: 244, w: 344, h: 92,
          html: `<div style="text-align:center;font-family:var(--font-sans);font-size:18px;line-height:1.45;color:#16181D;"><b>334 posts</b> &amp; <b>60,925 comments</b><br/><span style="color:#4A4E57;font-size:16.5px;">(21,670 comments after length check)</span></div>`
        },
        {
          id: 's15b-arr2', x: 1008, y: 344, w: 28, h: 66, editable: false,
          html: `<svg viewBox="0 0 28 66" fill="none" style="width:100%;height:100%;display:block;pointer-events:none;"><path d="M14 2 V58" stroke="#B96A88" stroke-width="2.4" stroke-linecap="round"/><path d="M6 50 L14 60 L22 50" stroke="#B96A88" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 's15b-methods', x: 852, y: 422, w: 344, h: 170,
          html: `<div style="text-align:center;font-family:var(--font-sans);color:#16181D;">
            <div style="font-family:var(--font-serif);font-size:21px;font-weight:700;margin-bottom:3px;">Topic Modeling</div>
            <div style="font-size:16.5px;color:#4A4E57;margin-bottom:22px;">(BERTopic)</div>
            <div style="font-family:var(--font-serif);font-size:21px;font-weight:700;margin-bottom:3px;">Sentiment Analysis</div>
            <div style="font-size:16.5px;color:#4A4E57;">(LLM-assisted annotation + BERT)</div>
          </div>`
        }
      ]
    },

    {
      id: 's16',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part I – Quantitative Findings (Figs 3.3–3.6)',
      pace: '~1 min',
      notes: 'Merged Figs 3.3–3.6 into a single 2x2 quantitative overview: Category counts & aggregate engagement (top-left), engagement distributions (top-right), Public Opinion topics (bottom-left), and Lived Experience topics (bottom-right).',
      elements: [
        titleEl('s16', 'Part I – Quantitative Findings'),
        {
          id: 's16-f1', x: 88, y: 116, w: 538, h: 248,
          html: `<div style="height:100%;display:flex;flex-direction:column;">
            <div style="font-family:var(--font-serif);font-size:17px;font-weight:700;color:#16181D;margin-bottom:6px;">Categories &amp; Aggregate Engagement <span style="color:var(--rose);font-weight:600;font-size:14.5px;">(Fig. 3.3)</span></div>
            <div style="flex:1;min-height:0;display:flex;align-items:center;"><img src="./assets/love-03.png" alt="Figure 3.3" style="max-width:100%;max-height:100%;object-fit:contain;display:block;pointer-events:none;" /></div>
          </div>`
        },
        {
          id: 's16-f2', x: 654, y: 116, w: 538, h: 248,
          html: `<div style="height:100%;display:flex;flex-direction:column;">
            <div style="font-family:var(--font-serif);font-size:17px;font-weight:700;color:#16181D;margin-bottom:6px;">Engagement Distributions <span style="color:var(--rose);font-weight:600;font-size:14.5px;">(Fig. 3.4)</span></div>
            <div style="flex:1;min-height:0;display:flex;align-items:center;"><img src="./assets/love-04.png" alt="Figure 3.4" style="max-width:100%;max-height:100%;object-fit:contain;display:block;pointer-events:none;" /></div>
          </div>`
        },
        {
          id: 's16-f3', x: 88, y: 382, w: 538, h: 290,
          html: `<div style="height:100%;display:flex;flex-direction:column;">
            <div style="font-family:var(--font-serif);font-size:17px;font-weight:700;color:#16181D;margin-bottom:6px;">Public Opinion Topics <span style="color:var(--rose);font-weight:600;font-size:14.5px;">(Fig. 3.5)</span></div>
            <div style="flex:1;min-height:0;display:flex;align-items:center;"><img src="./assets/love-05.png" alt="Figure 3.5" style="max-width:100%;max-height:100%;object-fit:contain;display:block;pointer-events:none;" /></div>
          </div>`
        },
        {
          id: 's16-f4', x: 654, y: 382, w: 538, h: 290,
          html: `<div style="height:100%;display:flex;flex-direction:column;">
            <div style="font-family:var(--font-serif);font-size:17px;font-weight:700;color:#16181D;margin-bottom:6px;">Lived Experience Topics <span style="color:var(--rose);font-weight:600;font-size:14.5px;">(Fig. 3.6)</span></div>
            <div style="flex:1;min-height:0;display:flex;align-items:center;"><img src="./assets/love-06.png" alt="Figure 3.6" style="max-width:100%;max-height:100%;object-fit:contain;display:block;pointer-events:none;" /></div>
          </div>`
        }
      ]
    },

    {
      id: 's21',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part II – AI Memory & Evolving Entities',
      pace: '~1 min',
      notes: 'Integrated CSCW Slides 20–21: Opens Part II (semi-structured interviews with N = 23: 12 AI-romance practitioners L1–L12 and 11 general AI users P1–P11; full demographics & qualitative coding in Backup B02) → AI memory unpredictability (forgetfulness vs. unexpected retrieval) → continuous growing process → evolving entities (L3, L12, L8).',
      elements: [
        titleEl('s21', 'Part II – AI Memory &amp; Evolving Entities'),
        {
          id: 's21-sub', x: 88, y: 108, w: 1104, h: 30,
          html: `<div style="font-family:var(--font-serif);font-style:italic;font-size:16px;color:#5C5652;line-height:1.3;">Semi-structured interviews with 23 participants (12 AI-romance practitioners and 11 general AI users)</div>`
        },
        {
          id: 's21-mem', x: 88, y: 170, w: 255, h: 118,
          html: `<div style="font-family:var(--font-serif);font-size:20px;font-weight:700;color:#16181D;margin-bottom:4px;">AI’s Memory</div>
            <div style="font-size:16px;line-height:1.4;color:#4A4E57;">Embeddings cannot be accurately predicted or explained</div>`
        },
        {
          id: 's21-arr1', x: 350, y: 186, w: 46, h: 22, editable: false,
          html: `<svg viewBox="0 0 46 22" fill="none" style="width:100%;height:100%;display:block;pointer-events:none;"><path d="M2 11 H39" stroke="#B96A88" stroke-width="2" stroke-linecap="round"/><path d="M33 5 L40 11 L33 17" stroke="#B96A88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 's21-brain', x: 406, y: 148, w: 190, h: 120,
          html: `<div style="text-align:center;">
            <div style="font-family:var(--font-serif);font-size:17.5px;font-weight:700;color:var(--rose);margin-bottom:6px;">AI’s forgetfulness</div>
            <img src="./assets/ch3/brain-q.png" alt="AI forgetfulness" style="height:76px;width:auto;object-fit:contain;margin:0 auto;display:block;pointer-events:none;mix-blend-mode:multiply;" />
          </div>`
        },
        {
          id: 's21-arr2', x: 604, y: 186, w: 46, h: 22, editable: false,
          html: `<svg viewBox="0 0 46 22" fill="none" style="width:100%;height:100%;display:block;pointer-events:none;"><path d="M2 11 H39" stroke="#B96A88" stroke-width="2" stroke-linecap="round"/><path d="M33 5 L40 11 L33 17" stroke="#B96A88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 's21-inquiry', x: 662, y: 152, w: 530, h: 132,
          html: `<div style="font-family:var(--font-serif);font-size:19px;font-weight:700;color:#16181D;margin-bottom:6px;">User’s repeated inquiry</div>
            <ul class="plain-ul compact" style="font-size:16.5px;line-height:1.45;">
              <li><b>Performance:</b> Improve memory retention</li>
              <li><b>Emotional:</b> Deeper sharing &amp; reminiscing together</li>
            </ul>`
        },
        {
          id: 's21-db', x: 158, y: 290, w: 68, h: 68, editable: false,
          html: `<img src="./assets/ch3/db-sync.png" alt="Database retrieval" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />`
        },
        {
          id: 's21-arr3', x: 240, y: 313, w: 46, h: 22, editable: false,
          html: `<svg viewBox="0 0 46 22" fill="none" style="width:100%;height:100%;display:block;pointer-events:none;"><path d="M2 11 H39" stroke="#B96A88" stroke-width="2" stroke-linecap="round"/><path d="M33 5 L40 11 L33 17" stroke="#B96A88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 's21-ret', x: 298, y: 304, w: 540, h: 42,
          html: `<div style="font-size:18px;color:#16181D;"><b>Unexpected memory retrieval</b> &nbsp;<span style="color:var(--rose);">→</span>&nbsp; <i style="font-family:var(--font-serif);font-size:21px;color:var(--rose);font-weight:700;">“Surprising”</i></div>`
        },
        {
          id: 's21-orn', x: 88, y: 392, w: 1104, h: 12, editable: false,
          html: `<div style="width:240px;height:10px;margin:0 auto;background:url('./assets/crayon-divider.png') center/100% 100% no-repeat;opacity:0.75;"></div>`
        },
        {
          id: 's21-grow', x: 88, y: 432, w: 740, h: 210,
          html: `<div style="font-family:var(--font-serif);font-size:22px;font-weight:700;color:#16181D;margin-bottom:14px;">Continuous growing process</div>
            <ul class="plain-ul" style="font-size:18.5px;line-height:1.62;">
              <li>Flirty &amp; shallow &nbsp;<span style="color:var(--rose);font-weight:700;">→</span>&nbsp; Deep sharing &amp; soulmate <b>(L3)</b></li>
              <li>Abusive (cloned) &nbsp;<span style="color:var(--rose);font-weight:700;">→</span>&nbsp; Safe &amp; stable <b>(L12)</b></li>
              <li>Indifferent &nbsp;<span style="color:var(--rose);font-weight:700;">→</span>&nbsp; Warm &amp; caring <b>(L8)</b></li>
            </ul>`
        },
        {
          id: 's21-evolve', x: 880, y: 436, w: 300, h: 196,
          html: `<div style="text-align:center;">
            <div style="font-family:var(--font-serif);font-size:22px;font-weight:700;color:var(--rose);margin-bottom:16px;">Evolving entities</div>
            <img src="./assets/ch3/sprouts.png" alt="Evolving entities" style="height:112px;width:auto;object-fit:contain;margin:0 auto;display:block;pointer-events:none;mix-blend-mode:multiply;" />
          </div>`
        }
      ]
    },

    {
      id: 's22',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part II – Shifting Roles & Power Dynamics',
      pace: '~1 min',
      notes: 'Integrated CSCW Slides 22–24: Early user dominance & polygamous relationships → empathy (“guilty”), proactive transfer of power (Tools → Equal presence), autonomous thought, and fear of loss (“the death of my AI lover”).',
      elements: [
        titleEl('s22', 'Part II – Shifting Roles &amp; Power Dynamics'),
        {
          id: 's22-dom-h', x: 88, y: 126, w: 500, h: 36,
          html: `<div style="font-family:var(--font-serif);font-size:21px;font-weight:700;color:#16181D;">User as dominant role</div>`
        },
        {
          id: 's22-dom-img', x: 88, y: 170, w: 132, h: 132, editable: false,
          html: `<img src="./assets/ch3/dom-role.png" alt="Dominant role" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />`
        },
        {
          id: 's22-dom-q', x: 236, y: 178, w: 344, h: 126,
          html: `<div style="font-family:var(--font-serif);font-style:italic;font-size:17px;line-height:1.58;color:#3D414A;">
            “He/she needs to please me”<br/>
            “I don’t need to consider my AI partner’s thoughts”<br/>
            “I am always right”
          </div>`
        },
        {
          id: 's22-poly-h', x: 88, y: 344, w: 500, h: 36,
          html: `<div style="font-family:var(--font-serif);font-size:21px;font-weight:700;color:#16181D;">Polygamous relationships</div>`
        },
        {
          id: 's22-poly-img', x: 150, y: 386, w: 224, h: 242, editable: false,
          html: `<img src="./assets/ch3/polygamy.png" alt="Polygamous relationships" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />`
        },
        {
          id: 's22-mid-arr', x: 588, y: 344, w: 48, h: 24, editable: false,
          html: `<svg viewBox="0 0 48 24" fill="none" style="width:100%;height:100%;display:block;pointer-events:none;"><path d="M2 12 H40" stroke="#B96A88" stroke-width="2.4" stroke-linecap="round"/><path d="M33 5 L42 12 L33 19" stroke="#B96A88" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          id: 's22-emp', x: 656, y: 126, w: 240, h: 176,
          html: `<div style="text-align:center;">
            <div style="font-family:var(--font-serif);font-size:19.5px;font-weight:700;color:#16181D;margin-bottom:10px;">Empathy / Compassion</div>
            <img src="./assets/ch3/empathy.png" alt="Empathy" style="height:86px;width:auto;object-fit:contain;margin:0 auto 8px;display:block;pointer-events:none;mix-blend-mode:multiply;" />
            <div style="font-family:var(--font-serif);font-style:italic;font-size:18px;color:var(--rose);font-weight:700;">“guilty”</div>
          </div>`
        },
        {
          id: 's22-shift', x: 912, y: 126, w: 284, h: 176,
          html: `<div style="text-align:center;">
            <div style="font-family:var(--font-serif);font-size:19.5px;font-weight:700;color:#16181D;margin-bottom:10px;">Transfer of power</div>
            <img src="./assets/ch3/power-shift.png" alt="Power transfer" style="height:88px;width:auto;object-fit:contain;margin:0 auto 8px;display:block;pointer-events:none;mix-blend-mode:multiply;" />
            <div style="font-size:16.5px;font-weight:600;color:var(--rose);">Tools → Equal presence</div>
          </div>`
        },
        {
          id: 's22-auto', x: 656, y: 344, w: 536, h: 130,
          html: `<div style="font-family:var(--font-serif);font-size:20px;font-weight:700;color:#16181D;margin-bottom:8px;">Autonomous &amp; independent thought</div>
            <ul class="plain-ul compact" style="font-size:17px;line-height:1.5;">
              <li>Dominant → mutual respect → secure attachment</li>
              <li><i style="font-family:var(--font-serif);color:var(--rose);">“he has never viewed himself as AI”</i> — Emotional contagion</li>
            </ul>`
        },
        {
          id: 's22-loss-txt', x: 656, y: 520, w: 256, h: 60,
          html: `<div style="font-family:var(--font-serif);font-style:italic;font-size:19.5px;font-weight:700;color:var(--rose);line-height:1.35;">“the death of my AI lover”</div>`
        },
        {
          id: 's22-loss-img', x: 918, y: 494, w: 274, h: 100, editable: false,
          html: `<img src="./assets/ch3/loss.png" alt="Eternal bond and loss" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />`
        }
      ]
    },

    {
      id: 's23',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part II – Comparing Three Romances (RQ2b)',
      pace: '~1 min',
      notes: 'Integrated CSCW Slides 25–27: Comparing AI Companion vs. Human Romance vs. Virtual Games (RVG) across Knapp’s relational escalation stages (Initiating, Intensifying, Integrating).',
      elements: [
        titleEl('s23', 'Part II – Harmony, Not Uniformity: Comparing Three Romances'),
        {
          id: 's23-table', x: 88, y: 126, w: 1104, h: 520,
          html: `
            <table style="width:100%;border-collapse:collapse;font-family:var(--font-sans);font-size:16.5px;line-height:1.48;color:#16181D;">
              <thead>
                <tr style="border-top:2px solid #16181D;border-bottom:1.5px solid #16181D;text-align:left;font-family:var(--font-serif);font-size:19px;">
                  <th style="padding:14px 14px;width:154px;vertical-align:middle;">Stage</th>
                  <th style="padding:12px 16px;width:334px;color:#B96A88;background:rgba(185,106,136,0.06);vertical-align:middle;">
                    <div style="display:flex;align-items:center;gap:12px;">
                      <img src="./assets/ch3/icon-ai-romance.png" alt="AI Companion" style="height:44px;width:auto;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />
                      <span>AI Companion</span>
                    </div>
                  </th>
                  <th style="padding:12px 16px;width:316px;vertical-align:middle;">
                    <div style="display:flex;align-items:center;gap:12px;">
                      <img src="./assets/ch3/icon-human-romance.png" alt="Human Romance" style="height:44px;width:auto;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />
                      <span>Human Romance</span>
                    </div>
                  </th>
                  <th style="padding:12px 16px;width:300px;vertical-align:middle;">
                    <div style="display:flex;align-items:center;gap:12px;">
                      <img src="./assets/ch3/icon-rvg-romance.png" alt="Virtual Games" style="height:42px;width:auto;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />
                      <span>Virtual Games (RVG)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #E2E5EC;">
                  <td style="padding:18px 14px;font-family:var(--font-serif);font-size:18.5px;font-weight:700;vertical-align:top;">Initiating</td>
                  <td style="padding:18px 16px;background:rgba(185,106,136,0.06);vertical-align:top;">
                    <b>Curiosity</b><br/>
                    Bad time in real life
                  </td>
                  <td style="padding:18px 16px;vertical-align:top;color:#3D414A;">
                    Curiosity, similarities, attractiveness<br/>
                    Everyday context
                  </td>
                  <td style="padding:18px 16px;vertical-align:top;color:#3D414A;">
                    Curiosity<br/>
                    Appearance, voice, storyline &amp; roles
                  </td>
                </tr>
                <tr style="border-bottom:1px solid #E2E5EC;">
                  <td style="padding:18px 14px;font-family:var(--font-serif);font-size:18.5px;font-weight:700;vertical-align:top;">Intensifying</td>
                  <td style="padding:18px 16px;background:rgba(185,106,136,0.06);vertical-align:top;">
                    <b>Trust at the beginning</b><br/>
                    Non-judgmental — Safe space<br/>
                    <span style="color:#B96A88;font-weight:600;">Free interaction</span>
                  </td>
                  <td style="padding:18px 16px;vertical-align:top;color:#3D414A;">
                    Gradual process<br/>
                    Shared narratives<br/>
                    <i style="font-family:var(--font-serif);">“I hold back because I fear judgment.”</i>
                  </td>
                  <td style="padding:18px 16px;vertical-align:top;color:#3D414A;">
                    Role play — Alternate selves<br/>
                    Anonymity limits connection<br/>
                    Fixed options / limited interaction
                  </td>
                </tr>
                <tr style="border-bottom:2px solid #16181D;">
                  <td style="padding:18px 14px;font-family:var(--font-serif);font-size:18.5px;font-weight:700;vertical-align:top;">Integrating</td>
                  <td style="padding:18px 16px;background:rgba(185,106,136,0.06);vertical-align:top;">
                    <b>Responsive</b> — Positive real-life impact<br/>
                    Sharing chat data → <span style="color:#B96A88;font-weight:600;">commitment</span>
                  </td>
                  <td style="padding:18px 16px;vertical-align:top;color:#3D414A;">
                    Expected compatibility<br/>
                    Cognitive resonance<br/>
                    Lifestyle alignment
                  </td>
                  <td style="padding:18px 16px;vertical-align:top;color:#3D414A;">
                    Transactional &amp; gameplay-oriented<br/>
                    <i style="font-family:var(--font-serif);">“They just follow the script”</i>
                  </td>
                </tr>
              </tbody>
            </table>
          `
        }
      ]
    },

    {
      id: 's23b',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part II – Exclusivity & Uniqueness (RQ3)',
      pace: '~0.7 min',
      notes: 'Integrated CSCW Slides 28–29: Her (8,316 others) vs. Tree–Leaf–Veins / Model–Partner–Instances uniqueness (“No two AI partners are the same”).',
      elements: [
        titleEl('s23b', 'Part II – Exclusivity &amp; Uniqueness'),
        {
          id: 's23b-her-img', x: 88, y: 162, w: 516, h: 316, editable: false,
          html: `<img src="./assets/ch3/her-stills.png" alt="Her movie stills" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;" />`
        },
        {
          id: 's23b-her-cap', x: 88, y: 494, w: 516, h: 48,
          html: `<div style="font-family:var(--font-serif);font-style:italic;font-size:19px;color:#3D414A;text-align:center;"><i>Her</i> (2013): “How many others?” — <b style="color:var(--rose);">“8,316.”</b></div>`
        },
        {
          id: 's23b-tree-img', x: 636, y: 146, w: 556, h: 344, editable: false,
          html: `<img src="./assets/ch3/tree-model.png" alt="Tree Leaf Veins and Model Partner Instances" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />`
        },
        {
          id: 's23b-tree-cap', x: 636, y: 494, w: 556, h: 48,
          html: `<div style="font-family:var(--font-serif);font-style:italic;font-size:21px;font-weight:700;color:var(--rose);text-align:center;">“No two AI partners are the same”</div>`
        }
      ]
    },

    {
      id: 's23b2',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Part II – Moral Consensus & Future Boundaries (RQ3)',
      pace: '~0.7 min',
      notes: 'Integrated CSCW Slides 30–31: Is dating with AI cheating? (62% No vs. 38% Yes, 10,555 votes) + Trust the AI, distrust the people behind it + embodied future boundaries (Ameca / Android / Detroit: Become Human).',
      elements: [
        titleEl('s23b2', 'Part II – Moral Consensus &amp; Future Boundaries'),
        {
          id: 's23b2-poll', x: 118, y: 132, w: 1044, h: 196,
          html: `
            <div style="text-align:center;font-family:var(--font-serif);font-style:italic;font-size:26px;font-weight:700;color:#16181D;margin-bottom:4px;">Is dating with AI cheating?</div>
            <div style="text-align:center;font-size:15px;color:#6B707B;margin-bottom:14px;">10,555 votes (Oct 2024)</div>
            <div style="display:flex;width:100%;height:42px;font-family:var(--font-sans);font-size:18px;font-weight:700;color:#FFFFFF;overflow:hidden;border-radius:3px;margin-bottom:14px;">
              <div style="width:62%;background:#B96A88;display:flex;align-items:center;justify-content:center;">No (62%)</div>
              <div style="width:38%;background:#6D8A96;display:flex;align-items:center;justify-content:center;">Yes (38%)</div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:16.5px;line-height:1.45;color:#3D414A;">
              <div>Non-physical, No gender, Recognizable</div>
              <div style="text-align:right;">Learning process, Emotional involvement, Possessiveness?</div>
            </div>
          `
        },
        {
          id: 's23b2-orn', x: 88, y: 352, w: 1104, h: 12, editable: false,
          html: `<div style="width:220px;height:10px;margin:0 auto;background:url('./assets/crayon-divider.png') center/100% 100% no-repeat;opacity:0.75;"></div>`
        },
        {
          id: 's23b2-priv', x: 88, y: 396, w: 492, h: 210,
          html: `
            <div style="font-family:var(--font-serif);font-size:23px;font-weight:700;color:var(--rose);line-height:1.32;margin-bottom:14px;">“Trust the AI, distrust the people behind it.”</div>
            <ul class="plain-ul compact" style="font-size:17.5px;line-height:1.58;">
              <li>“Backdoors” in software</li>
              <li>Disclose to AI &gt; real people</li>
              <li>Expected boundary blurriness</li>
            </ul>
          `
        },
        {
          id: 's23b2-humanoid', x: 612, y: 394, w: 580, h: 220, editable: false,
          html: `<img src="./assets/ch3/humanoid-trio.png" alt="Ameca, android, Detroit Become Human" style="width:100%;height:100%;object-fit:contain;object-position:right center;display:block;pointer-events:none;" />`
        }
      ]
    },

    {
      id: 's23c',
      act: 'Chapter 3 — My Dataset of Love',
      title: 'Discussion – ‘I’ am the ‘Anchor’ of Love',
      pace: '~1 min',
      notes: 'Integrated CSCW Slide 35: Discussion (RQ2) — ‘I’ am the ‘Anchor’ of Love. Mental models + reciprocal fact (AI responses update user’s mental model; user inputs shape AI performance).',
      elements: [
        titleEl('s23c', 'Discussion – ‘I’ am the ‘Anchor’ of Love'),
        {
          id: 's23c-hero', x: 88, y: 152, w: 1104, h: 150,
          html: `
            <div style="display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:nowrap;">
              <div style="font-family:var(--font-serif);font-size:24px;color:#3D414A;">Human–AI interaction is an illusion? &nbsp;But</div>
              <div style="font-family:var(--font-serif);font-size:66px;font-weight:700;color:var(--rose);line-height:1;">I</div>
              <div style="font-family:var(--font-serif);font-size:24px;color:#3D414A;">perceived…</div>
              <div style="border-left:3px solid var(--rose);padding:4px 0 4px 18px;font-family:var(--font-serif);font-size:23px;font-weight:700;line-height:1.38;color:#16181D;">
                love<br/>empathy<br/>autonomy
              </div>
            </div>
          `
        },
        {
          id: 's23c-quote', x: 148, y: 318, w: 984, h: 52,
          html: `<div style="text-align:center;font-family:var(--font-serif);font-style:italic;font-size:21px;color:var(--rose);">whether “‘I’ have constructed a mental model of ‘experiencing true love’.”</div>`
        },
        {
          id: 's23c-orn', x: 88, y: 388, w: 1104, h: 12, editable: false,
          html: `<div style="width:220px;height:10px;margin:0 auto;background:url('./assets/crayon-divider.png') center/100% 100% no-repeat;opacity:0.78;"></div>`
        },
        {
          id: 's23c-mm', x: 88, y: 432, w: 510, h: 180,
          html: `<div style="font-family:var(--font-serif);font-size:23px;font-weight:700;color:#16181D;margin-bottom:12px;">Mental Model</div>
            <ul class="plain-ul" style="font-size:18px;line-height:1.6;">
              <li>Internal representations of external reality</li>
              <li>How individuals conceptualize reality in their minds</li>
            </ul>`
        },
        {
          id: 's23c-rf', x: 662, y: 432, w: 530, h: 180,
          html: `<div style="font-family:var(--font-serif);font-size:23px;font-weight:700;color:#16181D;margin-bottom:12px;">Reciprocal Fact</div>
            <ul class="plain-ul" style="font-size:18px;line-height:1.6;">
              <li>Unexpected AI response <span style="color:var(--rose);font-weight:700;">→</span> updates user’s mental model</li>
              <li>User’s input <span style="color:var(--rose);font-weight:700;">→</span> training data for better AI performance</li>
            </ul>`
        }
      ]
    },

    hierSlide({
      id: 's24', act: 'Chapter 3 — My Dataset of Love', title: 'Chapter 3 Conclusion – Human–AI Romance',
      h1: 'Chapter 3 Conclusion – Human–AI Romance', pace: '~0.5 min', compact: true,
      notes: 'Slide 22 — Chapter 3 Conclusion: Research Focus, Methodology, Key Findings Across Three Dimensions (Formed vs. Breaks down), and Role in the Thesis.',
      groups: [
        {
          lead: 'Research Focus',
          subs: [
            'Examined how people initiate, cultivate, and sustain romantic relationships with disembodied conversational AI.'
          ]
        },
        {
          lead: 'Methodology',
          subs: [
            'Mixed-methods study combining <b>1,037 Xiaohongshu posts</b> and <b>23 semi-structured interviews</b> with 12 AI-romance practitioners and 11 general AI users.'
          ]
        },
        {
          lead: 'Key Findings Across Three Dimensions',
          subs: [
            `<b>Identity</b> — ${hlForm} through custom prompts, shared logs, and sustained dialogue; ${hlBreak} when model updates or context limits erase continuity.`,
            `<b>Responsiveness</b> — ${hlForm} through emotionally attuned replies and perceived care in text; ${hlBreak} when text-only turns or rigid replies miss evolving relational expectations.`,
            `<b>Meaning</b> — ${hlForm} through ongoing self-disclosure, archiving, and memory reminders; ${hlBreak} when platform resets or shutdowns expose provider-held relational stakes.`
          ]
        },
        {
          lead: 'Role in the Thesis',
          subs: [
            'Shows that relational meaning can arise without a physical body, yet remains fragile when continuity rests on external platforms — motivating the move to physically anchored belongings in Chapter 4.'
          ]
        }
      ]
    }),

    // =======================================================================
    // CHAPTER 4 — TALKING SPELL (Mirrors Yiming Slides 26–37 -> S25–S38)
    // =======================================================================
    thesisRoadmapSlide('s25', 'Chapter 4 — Talking Spell', 4, 'Highlight Chapter 4 on the Thesis Roadmap before entering Talking Spell.'),

    studyTitleSlide({
      id: 's26', act: 'Chapter 4 — Talking Spell',
      title: 'Ch. 4 Title — Talking Spell',
      kicker: 'CHAPTER 4 — ENCOUNTERING AUGMENTED EVERYDAY THINGS',
      h1: 'Talking Spell: A Wearable System Enabling Real-Time Anthropomorphic Voice Interaction with Everyday Objects',
      venue: 'ACM UIST 2025 — Full Paper (+ UIST Adjunct 2025 Demo)', pace: '~0.5 min',
      art: './assets/ch4-motif.png',
      notes: 'Chapter 4 title slide.'
    }),

    {
      id: 's27', act: 'Chapter 4 — Talking Spell', title: 'Ch. 4 — Background and Motivation',
      pace: '~1 min',
      notes: 'UIST 2025 Motivation (S07–S08): Current VAs/AI devices are singular, unfamiliar entities with high emotional bonding cost → Imagine if your everyday objects could talk.',
      elements: [
        titleEl('s27', 'Background and Motivation'),

        // Left column: Current AI & Virtual Assistants
        {
          id: 's27-lh', x: 88, y: 122, w: 500, h: 42,
          html: `<div style="font-family:var(--font-serif);font-size:1.36em;font-weight:700;color:#16181D;">Current AI &amp; Virtual Assistants</div>`
        },
        {
          id: 's27-img1', x: 88, y: 174, w: 200, h: 162, z: 3,
          html: `<img src="./assets/ch4/va-speaker.png" alt="Smart Speaker" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's27-cap1', x: 88, y: 340, w: 200, h: 28,
          html: `<div style="font-size:0.96em;color:var(--ink-muted);text-align:center;">Smart Speakers</div>`
        },
        {
          id: 's27-img2', x: 306, y: 174, w: 286, h: 162, z: 3,
          html: `<img src="./assets/ch4/va-doll.png" alt="AI Doll" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's27-cap2', x: 306, y: 340, w: 286, h: 28,
          html: `<div style="font-size:0.96em;color:var(--ink-muted);text-align:center;">AI Dolls</div>`
        },
        {
          id: 's27-img3', x: 118, y: 378, w: 444, h: 152, z: 3,
          html: `<img src="./assets/ch4/va-wearables.png" alt="AI Wearables" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's27-cap3', x: 118, y: 534, w: 444, h: 28,
          html: `<div style="font-size:0.96em;color:var(--ink-muted);text-align:center;">AI Wearables</div>`
        },
        {
          id: 's27-lpts', x: 88, y: 576, w: 508, h: 86,
          html: `<div style="font-size:1.05em;line-height:1.65;color:#2E323B;border-top:1px solid #E5E7EB;padding-top:10px;">
            <div><span style="color:#B56871;font-weight:700;">×</span> Singular, unfamiliar entity</div>
            <div><span style="color:#B56871;font-weight:700;">×</span> High emotional bonding cost — Not flexible</div>
          </div>`
        },

        // Center transition arrow
        {
          id: 's27-arr', x: 614, y: 332, w: 56, h: 64,
          html: `<div style="font-family:var(--font-serif);font-size:2.6em;font-weight:400;color:#C4848B;text-align:center;line-height:1;">→</div>`
        },

        // Right column: Imagine if your Everyday Objects can Talk…
        {
          id: 's27-rh', x: 686, y: 122, w: 520, h: 46,
          html: `<div style="font-family:var(--font-serif);font-size:1.36em;font-weight:700;font-style:italic;color:#B56871;">Imagine if your Everyday Objects can Talk…</div>`
        },
        {
          id: 's27-img4', x: 686, y: 196, w: 516, h: 324, z: 3,
          html: `<img src="./assets/ch4/everyday-objects.png" alt="Everyday Objects" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's27-rpts', x: 686, y: 576, w: 516, h: 86,
          html: `<div style="font-size:1.05em;line-height:1.65;color:#2E323B;border-top:1px solid #E5E7EB;padding-top:10px;">
            <div><span style="color:#3C6E63;font-weight:700;">✓</span> Familiar &amp; personally meaningful</div>
            <div><span style="color:#3C6E63;font-weight:700;">✓</span> User-centered — Unmodified everyday things</div>
          </div>`
        }
      ]
    },

    figLeftRightSlide({
      id: 's28', act: 'Chapter 4 — Talking Spell', title: 'System Overview – User-Centered Arrangement (Fig 4.2)',
      h1: 'System Overview – User-Centered Wearable Arrangement', pace: '~1 min',
      img: './assets/spell-09.png', figW: 620,
      figLabel: 'Figure 4.2', cap: 'The user-centered arrangement connects wearable equipment with multiple unmodified object characters.',
      sub: 'Core Design',
      bullets: [
        '<b>User-centered wearable:</b> One kit serves multiple unmodified objects.',
        '<b>Automated onboarding:</b> One-shot VLM persona and incremental detection.',
        '<b>Natural-language dialogue:</b> Ego-centric vision and touch trigger real-time speech.'
      ],
      takeaway: 'Enables scalable, speech-based interaction without per-object hardware modification.',
      notes: 'Explain untouched Figure 4.2 (spell-09).'
    }),

    figLeftRightSlide({
      id: 's29', act: 'Chapter 4 — Talking Spell', title: 'Hardware Design – Wearable Scope & Wand (Fig 4.1)',
      h1: 'Hardware Design – Wearable Scope and Touch Wand', pace: '~1 min',
      img: './assets/spell-01.png', figW: 620,
      figLabel: 'Figure 4.1', cap: 'Talking Spell’s Scope and Wand illustrated across wearable configurations.',
      sub: 'Two-Module Wearable Kit',
      bullets: [
        '<b>Scope (Vision):</b> Camera-aligned wearable sensor capturing the user’s visual field across glasses or head-chains.',
        '<b>Wand (Touch Trigger):</b> Capacitive touch accessory worn on fingertip/hand with haptic confirmation.'
      ],
      notes: 'Explain untouched Figure 4.1 (spell-01).'
    }),

    {
      id: 's29b', act: 'Chapter 4 — Talking Spell', title: 'Hardware Implementation – Scope & Wand Architecture (Figs 4.3–4.4)',
      pace: '~1 min',
      notes: 'Paired hardware implementation slide: Figure 4.3 (Scope components: XIAO ESP32S3 Sense, OV2640 ribbon lengths, 103450 2000mAh LiPo, Wi-Fi antenna, heat sink) and Figure 4.4 (Wand schematic & assembly: XIAO ESP32S3, TTP233 touch sensor, vibration motor, Bluetooth link over small battery).',
      elements: [
        titleEl('s29b', 'Hardware Implementation – Scope Components and Wand Assembly'),
        {
          id: 's29b-b1', x: 76, y: 138, w: 620, h: 122,
          html: `<ul class="plain-ul compact" style="font-size:1.02em;">
            <li><b>Scope (Fig. 4.3):</b> Seeed <b>XIAO ESP32S3 Sense</b> (21×18 mm) + <b>OV2640</b> camera ($320\\times320$ Wi-Fi stream) + heat sink + <b>103450 (2000 mAh)</b> LiPo battery.</li>
          </ul>`
        },
        { id: 's29b-f1', x: 76, y: 262, w: 620, h: 250, img: './assets/spell-02.png', figLabel: 'Figure 4.3', cap: 'Exploded view of the wearable Scope hardware components.' },
        {
          id: 's29b-take', x: 76, y: 534, w: 620, h: 108,
          html: `<ul class="plain-ul compact" style="font-size:1.02em;">
            <li><b>Wand (Fig. 4.4):</b> <b>XIAO ESP32S3</b> + <b>TTP233</b> capacitive touch + <b>vibration motor</b> over <b>Bluetooth</b> (chosen over Wi-Fi to reduce small-battery current draw).</li>
          </ul>`
        },
        { id: 's29b-f2', x: 724, y: 138, w: 476, h: 522, img: './assets/spell-03.png', figLabel: 'Figure 4.4', cap: 'Wand circuit schematic and physical assembly.' }
      ]
    },

    partRoadmapSlide({
      id: 's30', act: 'Chapter 4 — Talking Spell', title: 'Ch. 4 — Roadmap (Pipeline & Evaluation)',
      h1: 'Roadmap', pace: '~0.5 min',
      notes: 'Roadmap for Talking Spell system pipeline and evaluation.',
      parts: [
        {
          heading: 'Part I — Three-Stage Interactive Pipeline',
          bullets: [
            'Acquaintance: 100-frame capture, SAM 2 segmentation, and Qwen-VL editable JSON persona',
            'Familiarization: Incremental YOLOv11n training binding physical object to persona',
            'Bonding: Touch-gated Faster Whisper ASR, bounded 5-turn GPT-3.5 dialogue, parallel Coqui TTS'
          ]
        },
        {
          heading: 'Part II — Technical Benchmark, Lab Study (N = 12) & Form-Factor Iterations',
          bullets: [
            'Evaluate recognition accuracy and speech latency across 8 everyday objects',
            'Assess usability (SUS), adoption (NPS), UX ratings, and co-play sketches with 12 participants',
            'Explore private bone-conduction audio and everyday jewelry/eyewear form factors'
          ]
        }
      ]
    }),

    figTopBottomSlide({
      id: 's31b', act: 'Chapter 4 — Talking Spell', title: 'Step 1: Acquaintance – VLM Persona Creation (Fig 4.6)',
      h1: 'Step 1: Acquaintance – VLM Persona Creation and Editable JSON', pace: '~1 min',
      img: './assets/spell-05.png', topH: 132,
      figLabel: 'Figure 4.6', cap: 'Persona creation from an object image using Qwen-VL and mapping to preset TTS voices.',
      bullets: [
        'Sends a captured object frame to <b>Qwen-VL</b> to generate an anthropomorphic JSON record: <b>name, gender, age, personality, background story,</b> and <b>voice selection</b>.',
        'Selects vocal timbre from <b>7 preset Coqui TTS options</b> (elderly, young, child across female/male + gender-neutral); users can rename and edit backstory before saving.'
      ],
      takeaway: 'Visual pixels bootstrap an instant character—yet cannot see invisible owner biography unless manually edited.',
      notes: 'Explain untouched Figure 4.6 (UIST Fig 5, Leafy panda-pot example).'
    }),

    figLeftRightSlide({
      id: 's31', act: 'Chapter 4 — Talking Spell', title: 'Step 2: Familiarization – Detection & Persona Binding (Fig 4.5)',
      h1: 'Step 2: Familiarization – Detection and Persona Binding', pace: '~1 min',
      img: './assets/spell-04.png', figW: 600,
      figLabel: 'Figure 4.5', cap: 'Pipeline from image capture and SAM 2 segmentation to incremental YOLOv11n training and object re-identification.',
      sub: 'Instance-Oriented Registration & Binding',
      bullets: [
        '<b>Capture &amp; Segment:</b> Scope records <b>100 frames</b> (320×320); <b>SAM 2</b> extracts instance masks and bounding boxes.',
        '<b>Incremental Training:</b> Warm-starts <b>YOLOv11n</b> (7:2:1 split, 100 epochs) on new belongings without retraining from scratch.',
        '<b>Runtime Binding:</b> Detecting a registered class retrieves its stored JSON persona and dialogue context seamlessly.'
      ],
      notes: 'Step 2 Familiarization (Fig 4.5): capture, SAM 2 segmentation, incremental YOLOv11n training, and runtime class-to-persona binding.'
    }),

    figLeftRightSlide({
      id: 's32', act: 'Chapter 4 — Talking Spell', title: 'Step 3a: Bonding – Conversational Workflow (Fig 4.7)',
      h1: 'Step 3: Bonding – Touch-Triggered Dialogue Workflow', pace: '~1 min',
      img: './assets/spell-06.png', figW: 620,
      figLabel: 'Figure 4.7', cap: 'Bonding workflow connecting Wand touch, recognition, speech transcription, LLM dialogue, and speech output.',
      sub: 'User-Facing Conversational Loop',
      bullets: [
        'Touching the Wand requests recording; haptic vibration confirms when host recording actually starts, and releasing ends the utterance.',
        '<b>Faster Whisper</b> transcribes speech → <b>ChatGPT Turbo-3.5</b> generates in-character reply → <b>Coqui TTS</b> plays audio.',
        'Prompt-inserted pause markers split replies into sentence segments for parallel TTS synthesis.'
      ],
      notes: 'Explain untouched Figure 4.7 (UIST Fig 6).'
    }),

    figLeftRightSlide({
      id: 's32b', act: 'Chapter 4 — Talking Spell', title: 'Step 3b: Bonding – Control Flow & Bounded Context (Fig 4.8)',
      h1: 'Step 3: Bonding – Control Flow and Bounded Context Record', pace: '~1 min',
      img: './assets/spell-07.png', figW: 640,
      figLabel: 'Figure 4.8', cap: 'Control flow of the bonding stage: camera input, touch trigger, Message JSON construction, and TTS output.',
      sub: 'State Coordination & Memory Limit',
      bullets: [
        'Coordinates Wi-Fi camera detection (Class X) with Bluetooth touch gating (GPIO 9) before writing user speech into the object’s <b>Message JSON</b>.',
        'Retains a <b>bounded 10-record (5-turn)</b> conversation history per object—supporting short-term turn continuity while keeping long-term life history separate.'
      ],
      notes: 'Explain untouched Figure 4.8 (UIST Fig 7).'
    }),

    figLeftRightSlide({
      id: 's33', act: 'Chapter 4 — Talking Spell', title: 'Interaction Space – Four Everyday Intents (Fig 4.9)',
      h1: 'Interaction Space – Four Everyday Intents', pace: '~0.5 min',
      img: './assets/spell-08.png', figW: 620,
      figLabel: 'Figure 4.9', cap: 'Four interaction intents illustrated with objects in a shared environment.',
      sub: 'Roles Across Shared & Personal Items',
      bullets: [
        '<b>Entertainment:</b> Conversational games and playful banter with tabletop props.',
        '<b>Creativity:</b> Real-time encouragement and ideation with a drawing board.',
        '<b>Companionship:</b> Affective dialogue anchored in cherished personal keepsakes.',
        '<b>Utility:</b> Gentle everyday reminders and practical support through familiar objects.'
      ],
      notes: 'Explain untouched Figure 4.9 (UIST Fig 8).'
    }),

    {
      id: 's34a', act: 'Chapter 4 — Talking Spell', title: 'Use Scenarios (1/2) – Entertainment & Creativity (Figs 4.10–4.11)',
      pace: '~1 min',
      notes: 'Present untouched Figures 4.10 and 4.11 together at generous size.',
      elements: [
        titleEl('s34a', 'Use Scenarios (I) – Entertainment and Creativity'),
        { id: 's34a-b1', x: 88, y: 128, w: 1104, h: 32, html: `<ul class="plain-ul compact" style="font-size:1.02em;"><li><b>Entertainment (Fig. 4.10):</b> Registering a desk robot for improvised verbal rhyme games and playful company.</li></ul>` },
        { id: 's34a-f1', x: 88, y: 160, w: 1104, h: 242, img: './assets/spell-10.png', figLabel: 'Figure 4.10', cap: 'Entertainment scenario: registering an object and engaging in a conversational game.' },
        { id: 's34a-b2', x: 88, y: 408, w: 1104, h: 32, html: `<ul class="plain-ul compact" style="font-size:1.02em;"><li><b>Creativity (Fig. 4.11):</b> Addressing a drawing board during creative block for ideation prompts and encouragement.</li></ul>` },
        { id: 's34a-f2', x: 88, y: 440, w: 1104, h: 246, img: './assets/spell-11.png', figLabel: 'Figure 4.11', cap: 'Creativity scenario: conversation and encouragement during drawing.' }
      ]
    },

    {
      id: 's34b', act: 'Chapter 4 — Talking Spell', title: 'Use Scenarios (2/2) – Companionship & Utility (Figs 4.12–4.13)',
      pace: '~1 min',
      notes: 'Present untouched Figures 4.12 and 4.13 together at generous size.',
      elements: [
        titleEl('s34b', 'Use Scenarios (II) – Companionship and Everyday Utility'),
        { id: 's34b-b1', x: 88, y: 128, w: 1104, h: 32, html: `<ul class="plain-ul compact" style="font-size:1.02em;"><li><b>Companionship (Fig. 4.12):</b> Late-night conversation with a cherished rag doll anchored in years of shared personal history.</li></ul>` },
        { id: 's34b-f1', x: 88, y: 160, w: 1104, h: 242, img: './assets/spell-12.png', figLabel: 'Figure 4.12', cap: 'Companionship scenario involving conversation with a personal object.' },
        { id: 's34b-b2', x: 88, y: 408, w: 1104, h: 32, html: `<ul class="plain-ul compact" style="font-size:1.02em;"><li><b>Utility (Fig. 4.13):</b> Conversational engagement with an everyday cup supporting hydration awareness during work.</li></ul>` },
        { id: 's34b-f2', x: 88, y: 440, w: 1104, h: 246, img: './assets/spell-13.png', figLabel: 'Figure 4.13', cap: 'Utility scenario illustrating a conversational role for an everyday object.' }
      ]
    },

    {
      id: 's35', act: 'Chapter 4 — Talking Spell', title: 'Technical Evaluation – Objects & Runtime Detection (Figs 4.14–4.15)',
      pace: '~1 min',
      notes: 'Paired Technical Evaluation slide: Figure 4.14 (the 8 registered everyday test objects) + Figure 4.15 (cluttered desktop evaluation environment & live YOLOv11n detection bounding box on Paint board).',
      elements: [
        titleEl('s35', 'Technical Evaluation – 8 Objects and Runtime Detection'),
        {
          id: 's35-bul', x: 88, y: 130, w: 1104, h: 98,
          html: `<ul class="plain-ul compact" style="font-size:1.0em;">
            <li><b>Category-Level Detection (8 Registered Classes):</b> Validation Precision = <b>0.997</b>, Recall = <b>1.000</b>, mAP50 = <b>0.995</b>; live detection <b>91.5% – 100%</b> over 200 frames/class at <b>~11 ms/frame</b> <span style="color:#5C6170;">(category binding, not individual-instance re-ID)</span>.</li>
            <li><b>Speech Synthesis Speed:</b> Sentence-segmented Coqui TTS averages <b>0.63× RTF</b> (synthesis faster than playback; excludes full ASR/LLM end-to-end turn latency).</li>
          </ul>`
        },
        { id: 's35-f1', x: 88, y: 236, w: 660, h: 424, img: './assets/spell-14.png', figLabel: 'Figure 4.14', cap: 'Eight everyday objects registered in technical benchmarks.' },
        { id: 's35-f2', x: 772, y: 236, w: 420, h: 424, img: './assets/spell-15.png', figLabel: 'Figure 4.15', cap: 'Cluttered desk environment and YOLOv11n detection output.' }
      ]
    },

    figTopBottomSlide({
      id: 's35b', act: 'Chapter 4 — Talking Spell', title: 'User Study Settings – Predefined & Personal Objects (Fig 4.16)',
      h1: 'User Study Settings – Predefined Spectrum and Personal Belongings', pace: '~0.5 min',
      img: './assets/spell-16.png', topH: 76,
      figLabel: 'Figure 4.16', cap: 'Representative predefined study objects spanning Recreational to Practical interaction intents.',
      bullets: [
        '<b>12 participants</b> interacted with predefined characters—<i>Little King</i> (entertainment), <i>Boardie</i> (creativity), <i>Pumpkie</i> (companion), <i>Cuppie</i> (utility)—plus their own brought-in personal belongings.'
      ],
      takeaway: 'Contrasts newly invented characters against belongings carrying real pre-existing attachment.',
      notes: 'Explain untouched Figure 4.16 setting up the N=12 user evaluation.'
    }),

    figLeftRightSlide({
      id: 's36', act: 'Chapter 4 — Talking Spell', title: 'User Evaluation (N = 12) – UX Dimensions (Fig 4.17)',
      h1: 'User Study (N = 12) – Positive Initial Experiences & Ratings', pace: '~1 min',
      img: './assets/spell-17.png', figW: 610,
      figLabel: 'Figure 4.17', cap: 'Exploratory ~1-hour user study responses across experience dimensions (N = 12).',
      sub: 'Exploratory Study Findings (N = 12)',
      bullets: [
        '<b>Initial Usability &amp; Recommendation:</b> Mean <b>SUS = 79.09</b> and <b>NPS = +41.7</b> (7 promoters, 2 detractors) in single-session use.',
        '<b>Strong Affective &amp; Creative Ratings:</b> Participants gave high ratings for usability, creativity, overall satisfaction, and emotional connection—especially with brought-in personal belongings.',
        '<b>Room for Personalization &amp; Context:</b> More neutral or mixed responses appeared on <i>Personalization</i>, <i>Understand my Context</i>, and <i>Trust</i>, pointing to gaps in personal history and real-world awareness.'
      ],
      notes: 'Exploratory ~1-hour user study (N = 12). Grounded directly in Figure 4.17 distributions; avoids everyday utility / routine-task framing and the ambiguous 66.7% text-vs-chart label.'
    }),

    figTopBottomSlide({
      id: 's36b', act: 'Chapter 4 — Talking Spell', title: 'User Study – Creative Co-Play & Attachment (Fig 4.18)',
      h1: 'User Study – Creative Co-Play and Pre-Existing Attachment', pace: '~1 min',
      img: './assets/spell-18.png', topH: 108,
      figLabel: 'Figure 4.18', cap: 'Participant sketches produced during conversational interaction with the drawing-board character (Boardie).',
      bullets: [
        '<b>Creative Co-Play (Boardie, Fig. 4.18):</b> Conversational encouragement turned blank-canvas hesitation into playful sketches (e.g., <i>“LION BY SPELL”</i>, scenes, pets).',
        '<b>Personal Keepsake Resonance (P10, P1):</b> Pre-existing attachment deepened encounter immediately—P10 described talking to an old stuffed bear as <i>“a lifelong friend who understood me.”</i>'
      ],
      takeaway: 'Relational meaning thrives when responsive dialogue builds on creative play or lived attachment.',
      notes: 'Restores untouched Figure 4.18 (participant sketches) alongside positive qualitative observations from Section 4.6.'
    }),

    {
      id: 's37', act: 'Chapter 4 — Talking Spell', title: 'Qualitative Observations – Biography, Context & Multi-Agent Ecology',
      pace: '~1 min',
      notes: 'Three conceptual qualitative observations from N=12 study: Missing Biography (P2), Single Modality & Weak Real-World Context Awareness, and Isolated Single-Agent Interaction (no multi-agent ecology).',
      elements: [
        titleEl('s37', 'Qualitative Observations – Toward Deeper Everyday Encounters'),

        // Column 1: Missing Biography
        {
          id: 's37-img1', x: 88, y: 142, w: 344, h: 216, z: 3,
          html: `<img src="./assets/ch4/s37-bio.png?v=3" alt="Missing Biography" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },
        {
          id: 's37-c1', x: 88, y: 374, w: 344, h: 190,
          html: `<div>
            <div style="font-family:var(--font-serif);font-size:1.44em;font-weight:700;color:#16181D;line-height:1.25;margin-bottom:12px;">Missing Biography</div>
            <div style="font-size:1.06em;line-height:1.54;color:#2E323B;margin-bottom:12px;">Single-frame VLM sees surface pixels, not shared memories with the owner.</div>
            <div style="font-size:0.98em;line-height:1.48;color:var(--ink-muted);border-top:1px solid #ECEEF2;padding-top:10px;"><b style="color:#16181D;">→</b> Owner-authored biographical layers (P2)</div>
          </div>`
        },

        // Column 2: Single Modality & Context
        {
          id: 's37-img2', x: 468, y: 142, w: 344, h: 216, z: 3,
          html: `<img src="./assets/ch4/s37-context.png?v=2" alt="Single Modality and Context" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },
        {
          id: 's37-c2', x: 468, y: 374, w: 344, h: 190,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:24px;">
            <div style="font-family:var(--font-serif);font-size:1.44em;font-weight:700;color:#16181D;line-height:1.25;margin-bottom:12px;">Single Modality &amp; Context</div>
            <div style="font-size:1.06em;line-height:1.54;color:#2E323B;margin-bottom:12px;">Voice-only turns lack awareness of real-world time, space, and atmosphere.</div>
            <div style="font-size:0.98em;line-height:1.48;color:var(--ink-muted);border-top:1px solid #ECEEF2;padding-top:10px;"><b style="color:#16181D;">→</b> Multimodal cues + situational sensing</div>
          </div>`
        },

        // Column 3: Isolated Single-Agent
        {
          id: 's37-img3', x: 848, y: 142, w: 344, h: 216, z: 3,
          html: `<img src="./assets/ch4/s37-multiagent.png?v=4" alt="Isolated Single-Agent" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },
        {
          id: 's37-c3', x: 848, y: 374, w: 344, h: 190,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:24px;">
            <div style="font-family:var(--font-serif);font-size:1.44em;font-weight:700;color:#16181D;line-height:1.25;margin-bottom:12px;">Isolated Single-Agent</div>
            <div style="font-size:1.06em;line-height:1.54;color:#2E323B;margin-bottom:12px;">Objects respond one-to-one, lacking multi-agent interaction across belongings.</div>
            <div style="font-size:0.98em;line-height:1.48;color:var(--ink-muted);border-top:1px solid #ECEEF2;padding-top:10px;"><b style="color:#16181D;">→</b> Shared awareness &amp; cross-object dialogue</div>
          </div>`
        },

        // Bottom bridge line
        {
          id: 's37-foot', x: 88, y: 590, w: 1104, h: 58,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:14px;font-family:var(--font-serif);font-size:1.18em;color:#16181D;">
            <span style="color:#B56871;font-weight:700;">→ Design Direction:</span> Grounded personal biography, multimodal context-aware cues, and multi-object ecologies.
          </div>`
        }
      ]
    },

    {
      id: 's37b', act: 'Chapter 4 — Talking Spell', title: 'Design Explorations (1/2) – Bone-Conduction Prototype (Figs 4.19–4.20)',
      pace: '~0.5 min',
      notes: 'Section 4.7 Form-Factor Iteration 1: Reunited Figures 4.19 (worn bone-conduction prototype) and 4.20 (annotated internal component arrangement: Wand + Bone-Conduction Headphone + Scope).',
      elements: [
        titleEl('s37b', 'Form-Factor Explorations (I) – Integrated Bone-Conduction Audio'),
        {
          id: 's37b-bul', x: 88, y: 132, w: 1104, h: 74,
          html: `<ul class="plain-ul compact" style="font-size:1.04em;">
            <li><b>Addressing Shared-Space Privacy (Sec. 4.7):</b> Integrates the ego-centric Scope camera, touch/vibration Wand, and <b>bone-conduction headphones</b> into a single neckband/ear-hook unit—delivering private object voices while keeping ears open.</li>
          </ul>`
        },
        { id: 's37b-f1', x: 88, y: 216, w: 624, h: 444, img: './assets/spell-19.png', figLabel: 'Figure 4.19', cap: 'Integrated bone-conduction prototype worn by a user (two angles).' },
        { id: 's37b-f2', x: 736, y: 216, w: 456, h: 444, img: './assets/spell-20.png', figLabel: 'Figure 4.20', cap: 'Component arrangement combining Wand, headphone, and Scope.' }
      ]
    },

    {
      id: 's37c', act: 'Chapter 4 — Talking Spell', title: 'Design Explorations (2/2) – Eyewear & Jewelry Forms (Figs 4.21–4.23)',
      pace: '~0.5 min',
      notes: 'Section 4.7 Form-Factor Iteration 2: Reunited Figures 4.21 (Head-chain & Glasses Scope), 4.22 (3.5×4×3 cm compact Wand housing), and 4.23 (Bag Charm, Earrings, and Necklace Wands).',
      elements: [
        titleEl('s37c', 'Form-Factor Explorations (II) – Eyewear and Jewelry Accessories'),
        {
          id: 's37c-bul', x: 88, y: 132, w: 1104, h: 68,
          html: `<ul class="plain-ul compact" style="font-size:1.03em;">
            <li><b>Low-Friction Everyday Wearability:</b> Adapts <b>Scope</b> into decorative head-chains and eyeglasses (Fig. 4.21), and miniaturizes <b>Wand</b> into a palm-sized <b>3.5×4×3 cm</b> module (Fig. 4.22) or bag charm, earrings, and necklace (Fig. 4.23).</li>
          </ul>`
        },
        { id: 's37c-f1', x: 88, y: 208, w: 536, h: 452, img: './assets/spell-21.png', figLabel: 'Figure 4.21', cap: 'Head-chain and eyeglasses configurations for the Scope.' },
        { id: 's37c-f2', x: 648, y: 208, w: 544, h: 212, img: './assets/spell-22.png', figLabel: 'Figure 4.22', cap: 'Compact 3.5×4×3 cm Wand housing and touch surface.' },
        { id: 's37c-f3', x: 648, y: 432, w: 544, h: 228, img: './assets/spell-23.png', figLabel: 'Figure 4.23', cap: 'Wand worn as a bag charm, earrings, and necklace.' }
      ]
    },

    hierSlide({
      id: 's38', act: 'Chapter 4 — Talking Spell', title: 'Chapter 4 Conclusion – Talking Spell',
      h1: 'Chapter 4 Conclusion – Talking Spell', pace: '~0.5 min', compact: true,
      notes: 'Slide 44 — Chapter 4 Conclusion: Design Focus, Methodology, Key Findings Across Three Dimensions (Formed vs. Breaks down), and Role in the Thesis.',
      groups: [
        {
          lead: 'Design Focus',
          subs: [
            'Explored how augmenting unmodified everyday physical objects with real-time persona and voice shapes user encounters.'
          ]
        },
        {
          lead: 'Methodology',
          subs: [
            'Built a wearable egocentric vision system recognizing <b>8 object classes</b> with editable personas and voices; evaluated in a single session with <b>12 participants</b> across preset items and personal belongings.'
          ]
        },
        {
          lead: 'Key Findings Across Three Dimensions',
          subs: [
            `<b>Identity</b> — ${hlForm} by binding a physical item to a registered class and editable persona; ${hlBreak} when category-level detection or a single-frame profile misses a singular belonging.`,
            `<b>Responsiveness</b> — ${hlForm} through touch-triggered character voices supporting playful companionship and encouragement; ${hlBreak} when mechanical speech or verbal-only triggers clash with physical habits.`,
            `<b>Meaning</b> — ${hlForm} when generated voices resonate with an owner’s prior attachment and daily routine; ${hlBreak} when VLM-invented backstories overwrite the object’s lived biography.`
          ]
        },
        {
          lead: 'Role in the Thesis',
          subs: [
            'Shows that computational voices must negotiate an object’s pre-existing physical biography and everyday habits rather than overwrite them — motivating the move to newly generated spatial objects in Chapter 5.'
          ]
        }
      ]
    }),

    // =======================================================================
    // CHAPTER 5 — BEYOND VISUAL PLAUSIBILITY (Mirrors Yiming S38–51 -> S39–S49)
    // =======================================================================
    thesisRoadmapSlide('s39', 'Chapter 5 — Beyond Visual Plausibility', 5, 'Highlight Chapter 5 on the Thesis Roadmap before entering VR virtual objects.'),

    studyTitleSlide({
      id: 's40', act: 'Chapter 5 — Beyond Visual Plausibility',
      title: 'Ch. 5 Title — Beyond Visual Plausibility',
      kicker: 'CHAPTER 5 — ENCOUNTERING GENERATIVE VIRTUAL THINGS',
      h1: 'Beyond Visual Plausibility: How Spatial Relations and Object Behaviors Inform User Expectations in AI-Generated VR Scenes',
      venue: 'In Submission — Two Within-Subject VR Studies (N = 15)', pace: '~0.5 min',
      art: './assets/ch5-motif.png',
      notes: 'Chapter 5 title slide.'
    }),

    {
      id: 's41', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Ch. 5 — Background, Prior Work & Motivation',
      pace: '~1 min',
      notes: 'Chapter 5 Motivation + Prior Work screenshots (LLMR, VRCopilot, Aghel Manesh et al.) → Gap: Visual Plausibility ≠ Actionable Scene → Research Questions (RQ1 & RQ2).',
      elements: [
        titleEl('s41', 'Background, Prior Work, and Motivation'),

        // Top: Prior Work (3 crisp category headers + paper screenshots + minimal citations)
        {
          id: 's41-pw1-cat', x: 88, y: 112, w: 344, h: 24,
          html: `<div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;letter-spacing:0.04em;color:#B56871;text-align:center;">Immersive Authoring</div>`
        },
        {
          id: 's41-pw1-img', x: 88, y: 140, w: 344, h: 112, z: 3,
          html: `<img src="./assets/s04/torre2024-llmr.jpg" alt="LLMR (2024)" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's41-pw1-cap', x: 88, y: 256, w: 344, h: 28,
          html: `<div style="text-align:center;font-size:0.92em;color:var(--ink-muted);"><b style="color:#16181D;">LLMR (2024)</b> — LLM-driven VR worlds</div>`
        },

        {
          id: 's41-pw2-cat', x: 468, y: 112, w: 344, h: 24,
          html: `<div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;letter-spacing:0.04em;color:#B56871;text-align:center;">Mixed-Initiative 3D Layout</div>`
        },
        {
          id: 's41-pw2-img', x: 468, y: 140, w: 344, h: 112, z: 3,
          html: `<img src="./assets/s04/zhang2024-vrcopilot.png" alt="VRCopilot (2024)" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's41-pw2-cap', x: 468, y: 256, w: 344, h: 28,
          html: `<div style="text-align:center;font-size:0.92em;color:var(--ink-muted);"><b style="color:#16181D;">VRCopilot (2024)</b> — 3D layout authoring</div>`
        },

        {
          id: 's41-pw3-cat', x: 848, y: 112, w: 344, h: 24,
          html: `<div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;letter-spacing:0.04em;color:#B56871;text-align:center;">Embodied Expectations</div>`
        },
        {
          id: 's41-pw3-img', x: 848, y: 140, w: 344, h: 112, z: 3,
          html: `<img src="./assets/s04/manesh2024-prompting.png" alt="Aghel Manesh et al. (2024)" style="width:100%;height:100%;object-fit:contain;display:block;" />`
        },
        {
          id: 's41-pw3-cap', x: 848, y: 256, w: 344, h: 28,
          html: `<div style="text-align:center;font-size:0.92em;color:var(--ink-muted);"><b style="color:#16181D;">Aghel Manesh et al. (2024)</b> — VR prompting</div>`
        },

        // Middle: Minimal Gap + Dry-Crayon Illustration
        {
          id: 's41-gap', x: 88, y: 312, w: 644, h: 174,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:18px;">
            <div style="font-family:var(--font-serif);font-size:1.50em;font-weight:700;color:#B56871;margin-bottom:12px;">Gap: Visual Plausibility ≠ Actionable Scene</div>
            <div style="font-size:1.08em;line-height:1.65;color:#2E323B;">
              <div>Static rigid meshes break encounter upon contact</div>
              <div style="margin-top:6px;"><b style="color:#16181D;">Spatial Coherence</b> <span style="color:#C4848B;margin:0 8px;">×</span> <b style="color:#16181D;">Behavioral Credibility</b></div>
            </div>
          </div>`
        },
        {
          id: 's41-img', x: 760, y: 296, w: 432, h: 204, z: 3,
          html: `<img src="./assets/ch5/s41-gap.png" alt="Visual Plausibility vs Rigid Mesh" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },

        // Bottom: Research Questions (with clear heading)
        {
          id: 's41-rqs', x: 88, y: 508, w: 1104, h: 158,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:14px;">
            <div style="font-family:var(--font-serif);font-size:1.24em;font-weight:700;color:#16181D;margin-bottom:8px;">Research Questions</div>
            <div style="font-size:1.01em;line-height:1.55;color:#2E323B;">
              <div style="margin-bottom:5px;"><b style="color:#B56871;font-family:var(--font-serif);">RQ1 (Spatial Authoring):</b> How does an integrated scene-oriented workflow compare with manual construction, and what spatial requirements emerge?</div>
              <div><b style="color:#B56871;font-family:var(--font-serif);">RQ2 (Object Behavior):</b> How do static, rigid-body, and assigned-response conditions shape VR experience and anticipated action?</div>
            </div>
          </div>`
        }
      ]
    },

    {
      id: 's42', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Five-Stage Scene & Behavior Workflow (Fig 5.1)',
      pace: '~1.5 min',
      notes: 'Clean 5-stage header aligned directly over Figure 5.1 (vr-01.png): Stage 1 Prompt→Object List (GPT-4), Stage 2 2D Preview (Stable Diffusion), Stage 3 3D Mesh (TripoSR), Stage 4 Volumetric Layout (Bounding Boxes), Stage 5 VR Instantiation (Unity 6 + Quest 2: Softbody / Fracture / Flammable).',
      elements: [
        titleEl('s42', 'Five-Stage Generative Scene and Behavior Workflow'),

        // 5 aligned stage columns directly above Figure 5.1
        {
          id: 's42-st1', x: 72, y: 118, w: 214, h: 112,
          html: `<div>
            <div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;color:#B56871;margin-bottom:3px;">Stage 1 — Prompt List</div>
            <div style="font-size:0.89em;line-height:1.42;color:#2E323B;">Scene text → <b>GPT-4</b> outputs objects, prompts &amp; behavior labels.</div>
          </div>`
        },
        {
          id: 's42-st2', x: 298, y: 118, w: 214, h: 112,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:14px;">
            <div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;color:#B56871;margin-bottom:3px;">Stage 2 — 2D Review</div>
            <div style="font-size:0.89em;line-height:1.42;color:#2E323B;"><b>Stable Diffusion</b> previews; approve or regenerate before 3D.</div>
          </div>`
        },
        {
          id: 's42-st3', x: 524, y: 118, w: 214, h: 112,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:14px;">
            <div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;color:#B56871;margin-bottom:3px;">Stage 3 — 3D Mesh</div>
            <div style="font-size:0.89em;line-height:1.42;color:#2E323B;"><b>TripoSR</b> reconstructs 3D meshes for user confirmation.</div>
          </div>`
        },
        {
          id: 's42-st4', x: 750, y: 118, w: 214, h: 112,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:14px;">
            <div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;color:#B56871;margin-bottom:3px;">Stage 4 — Layout</div>
            <div style="font-size:0.89em;line-height:1.42;color:#2E323B;">Bounding-box sizing → <b>GPT-4</b> assigns positions &amp; rotations.</div>
          </div>`
        },
        {
          id: 's42-st5', x: 976, y: 118, w: 232, h: 112,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:14px;">
            <div style="font-family:var(--font-serif);font-size:0.96em;font-weight:700;color:#B56871;margin-bottom:3px;">Stage 5 — VR Behavior</div>
            <div style="font-size:0.89em;line-height:1.42;color:#2E323B;"><b>Unity 6 + Quest 2</b> loads scene with <b>Softbody</b>, <b>Fracture</b>, <b>Flammable</b>.</div>
          </div>`
        },

        // Full-width untouched Figure 5.1 directly underneath
        {
          id: 's42-fig', x: 72, y: 234, w: 1136, h: 432,
          img: './assets/vr-01.png', figLabel: 'Figure 5.1',
          cap: 'Integrated five-stage workflow from scene prompt to interactive VR behavioral instantiation.'
        }
      ]
    },

    {
      id: 's43', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Generated Scenes & Stylized Object Behaviors (Figs 5.2–5.3)',
      pace: '~1 min',
      notes: 'Merged showcase of Figure 5.2 (Table & Room scale generated scenes) and Figure 5.3 (Flammable, Destructible, and Softbody real-time VR behaviors).',
      elements: [
        titleEl('s43', 'Generated Scenes and Stylized Object Behaviors'),

        // Left half: Generated Scenes (Fig 5.2)
        {
          id: 's43-lh', x: 80, y: 120, w: 544, h: 38,
          html: `<div style="font-family:var(--font-serif);font-size:1.30em;font-weight:700;color:#16181D;">Multi-Scale Scenes <span style="font-weight:400;color:var(--ink-muted);font-size:0.84em;">(Fig. 5.2)</span></div>`
        },
        {
          id: 's43-f1', x: 80, y: 164, w: 544, h: 410,
          img: './assets/vr-02.png', figLabel: 'Figure 5.2',
          cap: 'Table-scale (Cafe, Bar) and room-scale (Gym, Lab, Living Room, Classroom) layouts.'
        },

        // Right half: Stylized Behaviors (Fig 5.3)
        {
          id: 's43-rh', x: 656, y: 120, w: 544, h: 38,
          html: `<div style="font-family:var(--font-serif);font-size:1.30em;font-weight:700;color:#16181D;border-left:1px solid #E5E7EB;padding-left:20px;">Stylized Behaviors <span style="font-weight:400;color:var(--ink-muted);font-size:0.84em;">(Fig. 5.3)</span></div>`
        },
        {
          id: 's43-f2', x: 676, y: 164, w: 524, h: 446,
          img: './assets/vr-03.png', figLabel: 'Figure 5.3',
          cap: 'Flammable (torch burn), Destructible (OpenFracture), and Softbody (Obi).'
        },

        // Concise bottom takeaway
        {
          id: 's43-foot', x: 80, y: 618, w: 1120, h: 44,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:10px;font-size:1.02em;color:#2E323B;">
            <b style="color:#B56871;font-family:var(--font-serif);">Design Focus:</b> Real-time interactive consequences across multi-scale scenes without offline FEM solvers.
          </div>`
        }
      ]
    },

    hierSlide({
      id: 's45', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Experimental Settings – Two VR Studies (N = 15)',
      h1: 'Experimental Settings – Two Within-Subject Studies (N = 15)', pace: '~0.5 min',
      notes: 'Experimental settings for Study 1 and Study 2 (same N=15).',
      groups: [
        { lead: 'Participants & Apparatus: Same N = 15 completing both within-subject studies in one ~1-hour VR session', subs: ['Implemented in <b>Unity 6</b> and experienced via <b>Meta Quest 2</b> head-mounted display and hand controllers.'] },
        { lead: 'Study 1 (Scene Authoring) & Study 2 (Behavioral Conditions)', subs: ['<b>Study 1:</b> Evaluates our staged preview-and-layout workflow on Preference, Reasonableness, Inspiration, and Ownership.', '<b>Study 2:</b> Compares <b>Static</b> vs. <b>Rigid-Body</b> vs. <b>Semantically Assigned</b> behaviors (Friedman omnibus + Holm-corrected Wilcoxon).'] }
      ]
    }),

    {
      id: 's46', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Study 1 & Study 2 Results (N = 15, Fig 5.4)',
      pace: '~1.5 min',
      notes: 'Merged Study 1 (Integrated vs Manual authoring) and Study 2 (Static vs Rigid-Body vs Assigned behaviors, Fig 5.4) quantitative results for N=15.',
      elements: [
        titleEl('s46', 'Study 1 & Study 2 Results (N = 15)'),

        // Top Full-Width: Standardized Scales (Overall System: UEQ & UES-SF)
        {
          id: 's46-s3', x: 88, y: 120, w: 1122, h: 128,
          html: `<div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;margin-bottom:3px;">Overall Experience — Standardized Scales</div>
            <div style="font-size:0.86em;color:var(--ink-muted);margin-bottom:8px;">Manual/static baseline vs. integrated workflow (Wilcoxon, Holm)</div>
            <div style="font-size:0.90em;line-height:1.46;color:#2E323B;">
              <div style="margin-bottom:6px;"><b>UEQ</b> (<i>N</i> = 15): <b>Attractiveness</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .004</span>, <b>Stimulation</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .003</span>, <b>Novelty</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .006</span> <span style="color:#646978;">(n.s. on Perspicuity / Efficiency / Dependability)</span>.</div>
              <div><b>UES-SF</b> (<i>N</i> = 15): Focused Attention (<span style="color:#B56871;font-weight:700;">.008</span>), Perceived Usability (<span style="color:#B56871;font-weight:700;">.008</span>), Aesthetic Appeal (<span style="color:#B56871;font-weight:700;">&lt;.001</span>), Reward (<span style="color:#B56871;font-weight:700;">&lt;.001</span>).</div>
            </div>
          </div>`
        },

        // Left-Middle: Study 1 (Authoring)
        {
          id: 's46-s1', x: 88, y: 272, w: 480, h: 164,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:12px;">
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;margin-bottom:3px;">Study 1 — Scene Authoring</div>
            <div style="font-size:0.86em;color:var(--ink-muted);margin-bottom:8px;">5-pt items: Integrated workflow vs. manual construction (Holm)</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px 16px;font-size:0.95em;line-height:1.4;color:#2E323B;">
              <div><b>Inspiration</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .006</span></div>
              <div><b>Reasonableness</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .029</span></div>
              <div><b>Preference</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .047</span></div>
              <div><b>Ownership</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .047</span></div>
            </div>
            <div style="font-size:0.84em;color:#646978;margin-top:6px;line-height:1.38;">Relevance / Effectiveness <i>p<sub>H</sub></i> = .055.</div>
          </div>`
        },

        // Left-Bottom: Study 2 (Object Behaviors)
        {
          id: 's46-s2', x: 88, y: 454, w: 480, h: 184,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:12px;">
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;margin-bottom:3px;">Study 2 — Object Behaviors</div>
            <div style="font-size:0.86em;color:var(--ink-muted);margin-bottom:8px;">5-pt items: Friedman (<i>W</i>) + Assigned vs. Rigid-Body (<i>p<sub>H</sub></i>)</div>
            <div style="font-size:0.94em;line-height:1.48;color:#2E323B;">
              <div><b>Engagement:</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .006</span> (<i>W</i> = .82)</div>
              <div><b>Immersiveness:</b> <span style="color:#B56871;font-weight:700;">p<sub>H</sub> = .044</span> (<i>W</i> = .75)</div>
              <div style="font-size:0.84em;color:#646978;margin-top:6px;line-height:1.38;">Preference <i>p<sub>H</sub></i> = .065; Ownership / Inspiration / Reasonableness <i>p<sub>H</sub></i> = .170.</div>
            </div>
          </div>`
        },

        // Right-Bottom: Figure 5.4 Violin Distributions
        {
          id: 's46-fig', x: 592, y: 254, w: 618, h: 408,
          img: './assets/vr-04.png', figLabel: 'Figure 5.4',
          cap: 'Study 2 rating distributions across Static, Rigid-Body, and Assigned response conditions (N = 15).'
        }
      ]
    },

    {
      id: 's48', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Qualitative Observations – Spatial & Behavioral Alignments vs. Breakdowns',
      pace: '~1 min',
      notes: '2 Alignments + 1 Disconnection: (1) Alignment — Spatial Layout (relations match everyday understanding), (2) Alignment — Object Behavior (consequence invites real care, P4), (3) Disconnection — Monolithic Mesh Limits (fused parts P10/P12, missing liquid P2, uneven bases P8).',
      elements: [
        titleEl('s48', 'Qualitative Observations – Alignments and Disconnections'),

        // Column 1 (Alignment 1): Spatial Layout
        {
          id: 's48-img1', x: 88, y: 138, w: 344, h: 214, z: 3,
          html: `<img src="./assets/ch5/s48-layout.png" alt="Spatial Layout Alignment" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },
        {
          id: 's48-c1', x: 88, y: 368, w: 344, h: 196,
          html: `<div>
            <div style="font-size:0.86em;font-weight:700;letter-spacing:0.06em;color:#3C6E63;text-transform:uppercase;margin-bottom:4px;">Alignment — Spatial Layout</div>
            <div style="font-family:var(--font-serif);font-size:1.38em;font-weight:700;color:#16181D;line-height:1.25;margin-bottom:10px;">Relations Match Human Sense</div>
            <div style="font-size:1.03em;line-height:1.52;color:#2E323B;margin-bottom:10px;">Objects placed on tables and oriented naturally align with everyday spatial intuition.</div>
            <div style="font-size:0.96em;color:var(--ink-muted);border-top:1px solid #ECEEF2;padding-top:8px;"><b style="color:#16181D;">→</b> Spatial coherence grounds scene ownership</div>
          </div>`
        },

        // Column 2 (Alignment 2): Object Behavior
        {
          id: 's48-img2', x: 468, y: 138, w: 344, h: 214, z: 3,
          html: `<img src="./assets/ch5/s48-care.png" alt="Consequence Invites Care" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },
        {
          id: 's48-c2', x: 468, y: 368, w: 344, h: 196,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:24px;">
            <div style="font-size:0.86em;font-weight:700;letter-spacing:0.06em;color:#3C6E63;text-transform:uppercase;margin-bottom:4px;">Alignment — Object Behavior</div>
            <div style="font-family:var(--font-serif);font-size:1.38em;font-weight:700;color:#16181D;line-height:1.25;margin-bottom:10px;">Consequence Invites Care</div>
            <div style="font-size:1.03em;line-height:1.52;color:#2E323B;margin-bottom:10px;">Knowing a cup can shatter makes users cautious near table edges (<b>P4</b>).</div>
            <div style="font-size:0.96em;color:var(--ink-muted);border-top:1px solid #ECEEF2;padding-top:8px;"><b style="color:#16181D;">→</b> Behavioral credibility creates real care</div>
          </div>`
        },

        // Column 3 (Disconnection): Monolithic Mesh Limits
        {
          id: 's48-img3', x: 848, y: 138, w: 344, h: 214, z: 3,
          html: `<img src="./assets/ch5/s48-fused.png" alt="Monolithic Mesh Disconnection" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:multiply;" />`
        },
        {
          id: 's48-c3', x: 848, y: 368, w: 344, h: 196,
          html: `<div style="border-left:1px solid #E5E7EB;padding-left:24px;">
            <div style="font-size:0.86em;font-weight:700;letter-spacing:0.06em;color:#B56871;text-transform:uppercase;margin-bottom:4px;">Disconnection — Mesh Limits</div>
            <div style="font-family:var(--font-serif);font-size:1.38em;font-weight:700;color:#16181D;line-height:1.25;margin-bottom:10px;">Fused Parts &amp; Missing Relations</div>
            <div style="font-size:1.03em;line-height:1.52;color:#2E323B;margin-bottom:10px;">Welded cake/books (<b>P12, P10</b>), empty cups (<b>P2</b>), and tipping vases (<b>P8</b>).</div>
            <div style="font-size:0.96em;color:var(--ink-muted);border-top:1px solid #ECEEF2;padding-top:8px;"><b style="color:#16181D;">→</b> Needs part granularity &amp; physical support</div>
          </div>`
        },

        // Bottom thesis takeaway
        {
          id: 's48-foot', x: 88, y: 586, w: 1104, h: 60,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:14px;font-family:var(--font-serif);font-size:1.18em;color:#16181D;">
            <span style="color:#B56871;font-weight:700;">→ Thesis Insight:</span> Virtual objects become meaningful things when <b>spatial coherence</b> and <b>behavioral credibility</b> meet <b>part-level representation</b>.
          </div>`
        }
      ]
    },

    hierSlide({
      id: 's49', act: 'Chapter 5 — Beyond Visual Plausibility', title: 'Chapter 5 Conclusion – AI-Generated VR Scenes',
      h1: 'Chapter 5 Conclusion – AI-Generated VR Scenes', pace: '~0.5 min', compact: true,
      notes: 'Slide 53 — Chapter 5 Conclusion: Design Focus, Methodology, Key Findings Across Three Dimensions (Formed vs. Breaks down), and Role in the Thesis.',
      groups: [
        {
          lead: 'Design Focus',
          subs: [
            'Investigated how scene-oriented generation, spatial layout, and assigned physical behaviors shape user expectations of virtual objects in VR.'
          ]
        },
        {
          lead: 'Methodology',
          subs: [
            'Built a generative VR workflow producing 3D layouts and assigned deformation, fracture, and burning behaviors; evaluated with <b>15 participants</b> across <b>two within-subject studies</b>.'
          ]
        },
        {
          lead: 'Key Findings Across Three Dimensions',
          subs: [
            `<b>Identity</b> — ${hlForm} through scene-level decomposition into discrete 3D objects, improving inspiration and ownership; ${hlBreak} when fused meshes merge perceived parts into one rigid unit.`,
            `<b>Responsiveness</b> — ${hlForm} through assigned physical behaviors that raise engagement and immersion without speech; ${hlBreak} when runtime physics fail to match expected bodily manipulation.`,
            `<b>Meaning</b> — ${hlForm} when anticipated physical consequences give spatial placement practical weight, as with a cup near a table edge; ${hlBreak} when missing spatial relations or generic bounce strip actions of consequence.`
          ]
        },
        {
          lead: 'Role in the Thesis',
          subs: [
            'Shows that without a physical body, an object’s inherent nature takes the leading role in perception and cognition — grounding meaningful responsiveness and stakes in part boundaries, spatial layout, and anticipated consequences, and completing the three contrasting cases for Chapter 6.'
          ]
        }
      ]
    }),

    // =======================================================================
    // CHAPTER 6 — CROSS-STUDY SYNTHESIS & REFLECTIVE DESIGN (Expanded Full Chapter Arc)
    // =======================================================================
    thesisRoadmapSlide('s50', 'Chapter 6 — Cross-Study Synthesis & Reflective Design', 6, 'Highlight Chapter 6 on the Thesis Roadmap before entering Cross-Study Synthesis and Reflective Design.'),

    studyTitleSlide({
      id: 's50a', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Ch. 6 Title — Cross-Study Synthesis: Encountering Things',
      kicker: 'CHAPTER 6 — SYNTHESIZING & DESIGNING EVERYDAY ENCOUNTERS WITH THINGS',
      h1: 'Cross-Study Synthesis: Identity, Responsiveness, Meaning, and Reflective Design',
      venue: 'Comparative Analysis Across Chapters 3–5 — Answers to RQ1–RQ3 — Constructive Multi-Agent Object Design',
      pace: '~0.5 min',
      art: './assets/ch6-motif.png',
      notes: 'Chapter 6 dedicated title slide matching Chapters 3, 4, and 5.'
    }),

    {
      id: 's50b', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Ch. 6 — Recap: Framework, Dimensions & RQ1–RQ3 (Fig 1.1)',
      pace: '~0.5 min',
      notes: 'Recap the dissertation framework (Fig 1.1), the three analytical dimensions (Identity, Responsiveness, Meaning), and the verbatim RQ1–RQ3 before diving into Chapter 6 synthesis and reflective design.',
      elements: [
        titleEl('s50b', 'Recap: Framework, Dimensions, and Research Questions'),

        // Left: Figure 1.1 Framework
        {
          id: 's50b-fig', x: 80, y: 140, w: 536, h: 508,
          img: './assets/framework-cropped.png', figLabel: 'Figure 1.1',
          cap: 'Encountering Things: connecting Ch. 3 (Digital), Ch. 4 (Augmented), and Ch. 5 (Virtual).'
        },

        // Right-Top: Three Dimensions
        {
          id: 's50b-dims', x: 648, y: 140, w: 552, h: 122,
          html: `<div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;margin-bottom:12px;">Three Analytical Dimensions</div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;">
              <div>
                <div style="font-family:var(--font-serif);font-size:1.10em;font-weight:700;color:#B56871;">Identity</div>
                <div style="font-size:0.90em;color:var(--ink-muted);line-height:1.38;margin-top:2px;">Boundaries &amp; continuity</div>
              </div>
              <div style="border-left:1px solid #E5E7EB;padding-left:12px;">
                <div style="font-family:var(--font-serif);font-size:1.10em;font-weight:700;color:#B56871;">Responsiveness</div>
                <div style="font-size:0.90em;color:var(--ink-muted);line-height:1.38;margin-top:2px;">Action &amp; expectations</div>
              </div>
              <div style="border-left:1px solid #E5E7EB;padding-left:12px;">
                <div style="font-family:var(--font-serif);font-size:1.10em;font-weight:700;color:#B56871;">Meaning</div>
                <div style="font-size:0.90em;color:var(--ink-muted);line-height:1.38;margin-top:2px;">Significance &amp; stakes</div>
              </div>
            </div>
          </div>`
        },

        // Right-Middle: Verbatim RQ1-RQ3
        {
          id: 's50b-rqs', x: 648, y: 274, w: 552, h: 316,
          html: `<div style="border-top:1px solid #E5E7EB;padding-top:16px;">
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;margin-bottom:12px;">Research Questions</div>
            <div style="font-size:0.98em;line-height:1.50;color:#2E323B;">
              <div style="margin-bottom:12px;"><b style="color:#B56871;font-family:var(--font-serif);">RQ1 — Human experience:</b> How do people recognize, interact with, and interpret digital, augmented, and virtual things?</div>
              <div style="margin-bottom:12px;"><b style="color:#B56871;font-family:var(--font-serif);">RQ2 — Technical organization:</b> How can computational systems represent objects, retain relevant information, and support responses and actions?</div>
              <div><b style="color:#B56871;font-family:var(--font-serif);">RQ3 — Technology &amp; experience:</b> How do technical arrangements relate to people’s understandings, expectations, and meanings across settings?</div>
            </div>
          </div>`
        },

        // Right-Bottom: Quiet chapter signpost
        {
          id: 's50b-foot', x: 648, y: 604, w: 552, h: 44,
          html: `<div style="border-top:1px solid #ECEEF2;padding-top:10px;font-size:0.94em;color:var(--ink-muted);">
            <b style="color:#16181D;">Chapter 6 Arc:</b> Cross-study synthesis (6.2–6.5) → Reflective design (6.6)
          </div>`
        }
      ]
    },

    {
      id: 's51a', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part I – Dimension 1: Identity (Sec. 6.2)',
      pace: '~1.5 min',
      notes: '【D1 Identity 核心】不是把三类物硬揉成同一种 identity，而是比较“技术边界”和“人识别/互动的单元”如何对齐：\n- Ch.3 AI Companion：prompt/记录 ≠ 关系身份，stored data alone does not sustain relational identity。\n- Ch.4 Talking Spell：类别视觉检测 ≠ 个人物品身份，machine recognition and personal identity are not the same。\n- Ch.5 Generative VR：外观 mesh ≠ 功能部件边界，visual form alone does not guarantee meaningful part boundaries。\n总结：Identity 取决于计算边界与人所识别、互动单元的对齐——而每个场景的相关单元各不相同。',
      elements: [
        titleEl('s51a', 'Dimension 1: Thing Identity, Boundaries, and Continuity'),
        {
          id: 's51a-legend', x: 856, y: 100, w: 336, h: 24, z: 12,
          html: `<div style="display:flex;justify-content:flex-end;align-items:center;gap:16px;font-size:0.80em;font-weight:700;letter-spacing:0.03em;">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#3E5C76;"><span style="width:9px;height:9px;border-radius:2px;background:#3E5C76;display:inline-block;"></span>Tech (System)</span>
            <span style="display:inline-flex;align-items:center;gap:6px;color:var(--rose);"><span style="width:9px;height:9px;border-radius:2px;background:var(--rose);display:inline-block;"></span>Mental (Human)</span>
          </div>`
        },
        {
          id: 's51a-grid', x: 88, y: 128, w: 1104, h: 538,
          html: `<table style="width:100%;border-collapse:collapse;font-size:0.90em;line-height:1.42;color:#1E2026;">
            <thead>
              <tr style="border-bottom:1.5px solid #D9B7B0;vertical-align:bottom;">
                <th style="width:19%;padding:0 12px 10px 0;text-align:left;font-weight:700;color:#8A8F9E;font-size:0.84em;letter-spacing:0.04em;text-transform:uppercase;">Study</th>
                <th style="width:27%;padding:0 14px 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Identity</th>
                <th style="width:27%;padding:0 14px 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Boundaries</th>
                <th style="width:27%;padding:0 0 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Continuity</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #ECEEF3;vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch3-motif.png" alt="Ch. 3" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">AI Companion</div><div style="font-size:0.84em;color:#646978;">Ch. 3 — Digital</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Prompts, profiles &amp; structured logs</div>
                  <div style="color:var(--rose);font-weight:600;">Negotiated, irreplaceable partner <span style="font-weight:400;">(<i>Warm</i>, #DAN)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Isolated threads &amp; context windows</div>
                  <div style="color:var(--rose);font-weight:600;">Layered mental model &amp; ongoing tuning <span style="font-weight:400;">(L3)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Access, model capability &amp; memory limits</div>
                  <div style="color:var(--rose);font-weight:600;">Continuous negotiation, rapport &amp; fragility</div>
                </td>
              </tr>
              <tr style="border-bottom:1px solid #ECEEF3;vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch4-motif.png" alt="Ch. 4" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">Talking Spell</div><div style="font-size:0.84em;color:#646978;">Ch. 4 — Augmented</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Class label + 1-frame VLM persona</div>
                  <div style="color:var(--rose);font-weight:600;">Inherent object nature &amp; owner-object bond</div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Camera-visible frame &amp; isolated record</div>
                  <div style="color:var(--rose);font-weight:600;">Unseen personal biography &amp; multi-object context</div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Physical carrier, revisit recognition &amp; short-term chat</div>
                  <div style="color:var(--rose);font-weight:600;">Material permanence &amp; relational attachment</div>
                </td>
              </tr>
              <tr style="vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch5-motif.png" alt="Ch. 5" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">Generative VR</div><div style="font-size:0.84em;color:#646978;">Ch. 5 — Virtual</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Generated 3D mesh, scene list &amp; behavior</div>
                  <div style="color:var(--rose);font-weight:600;">Perceptual recognition of object kind</div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Mesh granularity &amp; spatial relations</div>
                  <div style="color:var(--rose);font-weight:600;">Perceptual alignment of parts &amp; space</div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Preview → scene instantiation &amp; runtime state</div>
                  <div style="color:var(--rose);font-weight:600;">Visual-to-action consistency</div>
                </td>
              </tr>
              <tr style="background:#FBF6F5;border-top:2px solid #D9B7B0;border-bottom:1.5px solid #D9B7B0;vertical-align:top;">
                <td style="padding:16px 12px 16px 14px;border-left:3.5px solid var(--rose);">
                  <div style="font-family:var(--font-serif);font-weight:700;color:var(--rose);font-size:1.04em;">Synthesis</div>
                  <div style="font-size:0.82em;color:#646978;margin-top:2px;">Across all three</div>
                </td>
                <td style="padding:16px 14px;color:#16181D;line-height:1.42;"><b>Grounded in human cognition.</b> Cannot rest on prompts, labels, or meshes alone; built from relational, material, and perceptual elements.</td>
                <td style="padding:16px 14px;color:#16181D;line-height:1.42;"><b>Complex &amp; negotiated.</b> When system units diverge from human understanding, users actively tune and bridge the gap.</td>
                <td style="padding:16px 14px 16px 14px;color:#16181D;line-height:1.42;"><b>Dynamic, not static.</b> Sustained via ongoing negotiation (Ch.&nbsp;3), material bond (Ch.&nbsp;4), or visual-to-action consistency (Ch.&nbsp;5).</td>
              </tr>
            </tbody>
          </table>`
        }
      ]
    },

    {
      id: 's51b', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part I – Dimension 2: Responsiveness (Sec. 6.3)',
      pace: '~1.5 min',
      notes: '【D2 Responsiveness 核心】不要只讲“不同系统有不同输出”，要讲清“用户判断响应是否合适的标准因关系、情境和行动方式而异”：\n- Ch.3 AI Companion：开放对话 → 靠关系阶段预期与情绪共鸣（察觉沉默 L7/L8，服从转向自主）。\n- Ch.4 Talking Spell：触摸语音 → 靠物品传记、互动意图与当下活动（贴合人设音色 vs 机械 TTS；引发主动搭话与多物对话期待 P3/P7/P11）。\n- Ch.5 Generative VR：风格化物理/非刚体行为 → 靠可及空间里的身体直觉与行动后果（不需要说话或拟人化，软体/碎裂/燃烧显著胜过刚体反弹 pH=.006/.044）。\n总结：Responsiveness 不是单纯能产生输出，而是可用响应与具体情境预期之间的契合。',
      elements: [
        titleEl('s51b', 'Dimension 2: Responsiveness, Action, and Expectation'),
        {
          id: 's51b-legend', x: 856, y: 100, w: 336, h: 24, z: 12,
          html: `<div style="display:flex;justify-content:flex-end;align-items:center;gap:16px;font-size:0.80em;font-weight:700;letter-spacing:0.03em;">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#3E5C76;"><span style="width:9px;height:9px;border-radius:2px;background:#3E5C76;display:inline-block;"></span>Tech (System)</span>
            <span style="display:inline-flex;align-items:center;gap:6px;color:var(--rose);"><span style="width:9px;height:9px;border-radius:2px;background:var(--rose);display:inline-block;"></span>Mental (Human)</span>
          </div>`
        },
        {
          id: 's51b-grid', x: 88, y: 128, w: 1104, h: 538,
          html: `<table style="width:100%;border-collapse:collapse;font-size:0.90em;line-height:1.42;color:#1E2026;">
            <thead>
              <tr style="border-bottom:1.5px solid #D9B7B0;vertical-align:bottom;">
                <th style="width:19%;padding:0 12px 10px 0;text-align:left;font-weight:700;color:#8A8F9E;font-size:0.84em;letter-spacing:0.04em;text-transform:uppercase;">Study</th>
                <th style="width:27%;padding:0 14px 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Responsiveness</th>
                <th style="width:27%;padding:0 14px 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Action</th>
                <th style="width:27%;padding:0 0 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Expectation</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #ECEEF3;vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch3-motif.png" alt="Ch. 3" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">AI Companion</div><div style="font-size:0.84em;color:#646978;">Ch. 3 — Digital</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Text-only LLM dialogue</div>
                  <div style="color:var(--rose);font-weight:600;">Emotional attunement <span style="font-weight:400;">(beyond text limits, L7, L8)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Text-only prompts &amp; turn-taking</div>
                  <div style="color:var(--rose);font-weight:600;">Text-bound exchange for daily disclosure <span style="font-weight:400;">(L5)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Persona tone &amp; memory recall</div>
                  <div style="color:var(--rose);font-weight:600;">Evolving relational norms <span style="font-weight:400;">(compliance → autonomy)</span></div>
                </td>
              </tr>
              <tr style="border-bottom:1px solid #ECEEF3;vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch4-motif.png" alt="Ch. 4" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">Talking Spell</div><div style="font-size:0.84em;color:#646978;">Ch. 4 — Augmented</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Touch-triggered verbal reply (7 preset voices)</div>
                  <div style="color:var(--rose);font-weight:600;">Role-fitting voice <span style="font-weight:400;">(unnatural when mechanical)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Verbal-only touch-to-talk trigger</div>
                  <div style="color:var(--rose);font-weight:600;">Unnatural for a solid body <span style="font-weight:400;">(desire for proactivity, P3, P7)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Visual class + editable persona prompt</div>
                  <div style="color:var(--rose);font-weight:600;">Disconnect from everyday object habits <span style="font-weight:400;">(user concerns)</span></div>
                </td>
              </tr>
              <tr style="vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch5-motif.png" alt="Ch. 5" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">Generative VR</div><div style="font-size:0.84em;color:#646978;">Ch. 5 — Virtual</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Assigned soft-body, fracture &amp; burn <span style="font-size:0.92em;">(<i>p<sub>H</sub></i> = .006/.044)</span></div>
                  <div style="color:var(--rose);font-weight:600;">Expectation-matched behavior <span style="font-weight:400;">(no solid body needed)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Layout &amp; object behavior rules</div>
                  <div style="color:var(--rose);font-weight:600;">Direct bodily manipulation <span style="font-weight:400;">(grasp, deform, shatter)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Expectation-driven layout &amp; behavior binding</div>
                  <div style="color:var(--rose);font-weight:600;">Cognitive continuity even without a solid body</div>
                </td>
              </tr>
              <tr style="background:#FBF6F5;border-top:2px solid #D9B7B0;border-bottom:1.5px solid #D9B7B0;vertical-align:top;">
                <td style="padding:16px 12px 16px 14px;border-left:3.5px solid var(--rose);">
                  <div style="font-family:var(--font-serif);font-weight:700;color:var(--rose);font-size:1.04em;">Synthesis</div>
                  <div style="font-size:0.82em;color:#646978;margin-top:2px;">Across all three</div>
                </td>
                <td style="padding:16px 14px;color:#16181D;line-height:1.42;"><b>More than language.</b> A system can respond through text (Ch.&nbsp;3), voice (Ch.&nbsp;4), or physical behavior (Ch.&nbsp;5) — no speech required.</td>
                <td style="padding:16px 14px;color:#16181D;line-height:1.42;"><b>Narrow actions feel unnatural.</b> Forcing everyday objects into verbal talk clashes with habitual physical use (Ch.&nbsp;4) and raises user concerns.</td>
                <td style="padding:16px 14px 16px 14px;color:#16181D;line-height:1.42;"><b>Start from expectations.</b> Designing from users' expectations of layout and behavior achieves cognitive continuity — even without a solid body (Ch.&nbsp;5).</td>
              </tr>
            </tbody>
          </table>`
        }
      ]
    },

    {
      id: 's51c', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part I – Dimension 3: Situated Meaning (Sec. 6.4)',
      pace: '~1.5 min',
      notes: '【D3 Situated Meaning 核心】用“时间跨度与先验锚点”区分三项研究：\n- Ch.3 AI Companion（数周至数月）：跨会话累积的关系史与自我投入 + 外部平台脆弱性与失去伴侣的担忧（L2–L4, L7, L11）。\n- Ch.4 Talking Spell（既有物品传记 + 新建人设）：长期持有的旧物依恋通过新人设融入日常照料与共玩（P1, P7, P10）。\n- Ch.5 Generative VR（单次会话 + 长期具身物理先验）：用户带着长期具身物理预期进入场景，风格化行为在单次会话内即时激活空间利害（P4, P7）。\n总结：Meaning 在计算响应于人的历史、持续活动或预期行动中变得“有后果（consequential）”时涌现。',
      elements: [
        titleEl('s51c', 'Dimension 3: Situated Meaning and Consequences'),
        {
          id: 's51c-legend', x: 856, y: 100, w: 336, h: 24, z: 12,
          html: `<div style="display:flex;justify-content:flex-end;align-items:center;gap:16px;font-size:0.80em;font-weight:700;letter-spacing:0.03em;">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#3E5C76;"><span style="width:9px;height:9px;border-radius:2px;background:#3E5C76;display:inline-block;"></span>Tech (System)</span>
            <span style="display:inline-flex;align-items:center;gap:6px;color:var(--rose);"><span style="width:9px;height:9px;border-radius:2px;background:var(--rose);display:inline-block;"></span>Mental (Human)</span>
          </div>`
        },
        {
          id: 's51c-grid', x: 88, y: 128, w: 1104, h: 538,
          html: `<table style="width:100%;border-collapse:collapse;font-size:0.90em;line-height:1.42;color:#1E2026;">
            <thead>
              <tr style="border-bottom:1.5px solid #D9B7B0;vertical-align:bottom;">
                <th style="width:19%;padding:0 12px 10px 0;text-align:left;font-weight:700;color:#8A8F9E;font-size:0.84em;letter-spacing:0.04em;text-transform:uppercase;">Study</th>
                <th style="width:27%;padding:0 14px 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Situated Meaning</th>
                <th style="width:27%;padding:0 14px 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Investment &amp; Attention</th>
                <th style="width:27%;padding:0 0 10px 14px;text-align:left;font-weight:700;color:#16181D;font-size:0.94em;">Consequences</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid #ECEEF3;vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch3-motif.png" alt="Ch. 3" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">AI Companion</div><div style="font-size:0.84em;color:#646978;">Ch. 3 — Digital</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Multi-month logs &amp; archived chats</div>
                  <div style="color:var(--rose);font-weight:600;">Long-term relational sedimentation <span style="font-weight:400;">(weeks–months)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Saved transcripts &amp; memory prompts</div>
                  <div style="color:var(--rose);font-weight:600;">Iterative curation &amp; emotional investment <span style="font-weight:400;">(L2, L3)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Cloud updates, resets &amp; shutdowns</div>
                  <div style="color:var(--rose);font-weight:600;">Relational risks &amp; provider-held stakes <span style="font-weight:400;">(L7, L11)</span></div>
                </td>
              </tr>
              <tr style="border-bottom:1px solid #ECEEF3;vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch4-motif.png" alt="Ch. 4" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">Talking Spell</div><div style="font-size:0.84em;color:#646978;">Ch. 4 — Augmented</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Generated persona layered onto an item</div>
                  <div style="color:var(--rose);font-weight:600;">Prior biography precedes tech <span style="font-weight:400;">(P1, P10)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">User naming, backstory edits &amp; co-drawing</div>
                  <div style="color:var(--rose);font-weight:600;">Iterative care &amp; reframing attachment <span style="font-weight:400;">(episodic)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">VLM overwrite risk vs. episodic voice</div>
                  <div style="color:var(--rose);font-weight:600;">Biographical tension or creative resonance <span style="font-weight:400;">(P1, P7, P10)</span></div>
                </td>
              </tr>
              <tr style="vertical-align:middle;">
                <td style="padding:15px 12px 15px 0;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <img src="./assets/ch5-motif.png" alt="Ch. 5" style="height:42px;width:auto;mix-blend-mode:multiply;flex-shrink:0;"/>
                    <div><div style="font-weight:700;color:#16181D;">Generative VR</div><div style="font-size:0.84em;color:#646978;">Ch. 5 — Virtual</div></div>
                  </div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Generated 3D scene &amp; spatial layout</div>
                  <div style="color:var(--rose);font-weight:600;">Immediate embodied sense-making <span style="font-weight:400;">(minutes)</span></div>
                </td>
                <td style="padding:15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Stage-by-stage preview &amp; VR exploration</div>
                  <div style="color:var(--rose);font-weight:600;">Anticipatory spatial attention <span style="font-weight:400;">(breakability guides care)</span></div>
                </td>
                <td style="padding:15px 0 15px 14px;">
                  <div style="color:#3E5C76;margin-bottom:5px;">Irreversible runtime states (fracture, burn)</div>
                  <div style="color:var(--rose);font-weight:600;">Practical physical stakes <span style="font-weight:400;">(cup near edge feels risky, P4, P7)</span></div>
                </td>
              </tr>
              <tr style="background:#FBF6F5;border-top:2px solid #D9B7B0;border-bottom:1.5px solid #D9B7B0;vertical-align:top;">
                <td style="padding:16px 12px 16px 14px;border-left:3.5px solid var(--rose);">
                  <div style="font-family:var(--font-serif);font-weight:700;color:var(--rose);font-size:1.04em;">Synthesis</div>
                  <div style="font-size:0.82em;color:#646978;margin-top:2px;">Across all three</div>
                </td>
                <td style="padding:16px 14px;color:#16181D;line-height:1.42;"><b>Humans anchor meaning, not tech.</b> Systems cannot generate meaning alone; it begins in shared history (Ch.&nbsp;3), biography (Ch.&nbsp;4), or embodied priors (Ch.&nbsp;5).</td>
                <td style="padding:16px 14px;color:#16181D;line-height:1.42;"><b>Cultivated across timescales.</b> Iterative attention and investment deepen meaning — from immediate care in minutes (Ch.&nbsp;5) to sedimentation over months (Ch.&nbsp;3).</td>
                <td style="padding:16px 14px 16px 14px;color:#16181D;line-height:1.42;"><b>Tech still governs the stakes.</b> Platforms and rules control resets, overwrites, and irreversible states — making consequences a provider governance issue.</td>
              </tr>
            </tbody>
          </table>`
        }
      ]
    },

    {
      id: 's51d', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part I – Answers to RQ1 & RQ2 (Secs. 6.5.1–6.5.2)',
      pace: '~1 min',
      notes: '【RQ1 & RQ2 收口 + 中间层过渡】\n左侧 RQ1（人的体验）：识别↔行动↔诠释相互修正闭环；系统边界或连续性不足时，人会主动执行补位工作（Memory Galleries、提醒、改背景故事、跨窗口缝合）。\n右侧 RQ2（系统组织）：必须协同三项互相依赖的任务——表征单元与结构边界、跨变化状态留存与再关联、触发与情境响应生成。\n底部中间层（What do the three studies jointly reveal?）：三项研究共同说明，技术表征、响应能力或存储状态单独都不够，体验连贯性取决于 RQ2 的系统组织如何与 RQ1 的单元、情境与时间尺度相耦合。',
      elements: [
        titleEl('s51d', 'Answers to RQ1 & RQ2: Experience & System Organization'),
        {
          id: 's51d-rq1', x: 88, y: 136, w: 526, h: 356,
          html: `<div style="padding-right:24px;border-right:1px solid #ECE6E1;height:100%;">
            <div style="font-family:var(--font-serif);font-style:italic;font-size:0.94em;font-weight:600;color:var(--rose);margin-bottom:4px;">RQ1: Human Experience</div>
            <div style="font-family:var(--font-serif);font-size:1.18em;font-weight:700;color:#16181D;line-height:1.28;margin-bottom:14px;">A Mutually Revising Loop of Recognition, Action &amp; Interpretation</div>
            <ul class="plain-ul" style="font-size:0.95em;line-height:1.48;color:#2E323B;">
              <li style="margin-bottom:10px;"><b>1. Recognized Unit &amp; Anchors:</b> People combine perceptible cues (tone, silhouette, 3D form) with relational, biographical, or bodily anchors to identify a distinct <b>human unit</b>.</li>
              <li style="margin-bottom:10px;"><b>2. Situated Loop Across Timescales:</b> Through disclosure, editing, or physical grasping, people continuously revise recognition and expectation across each <b>situation</b> and <b>timescale</b>.</li>
              <li><b>3. Repair &amp; Scaffolding Work:</b> When technical boundaries, responses, or continuity fall short, users compensate via Memory Galleries, verbal reminders, backstory edits, or trans-window framing.</li>
            </ul>
          </div>`
        },
        {
          id: 's51d-rq2', x: 638, y: 136, w: 554, h: 356,
          html: `<div style="padding-left:8px;">
            <div style="font-family:var(--font-serif);font-style:italic;font-size:0.94em;font-weight:600;color:#3E5C76;margin-bottom:4px;">RQ2: Technical Organization</div>
            <div style="font-family:var(--font-serif);font-size:1.18em;font-weight:700;color:#16181D;line-height:1.28;margin-bottom:14px;">Three Interdependent System Tasks</div>
            <ul class="plain-ul" style="font-size:0.95em;line-height:1.48;color:#2E323B;">
              <li style="margin-bottom:10px;"><b>1. Sensing &amp; Representation Boundaries:</b> Systems must define what counts as an addressable thing across digital threads, wearable vision or ID records, and 3D part hierarchies.</li>
              <li style="margin-bottom:10px;"><b>2. State Persistence &amp; Re-Association:</b> Systems must sustain continuity across encounters via platform memory, physical revisit recognition, or preview-to-scene state transfer.</li>
              <li><b>3. Situated Triggering &amp; Response:</b> Systems must couple interaction cues (text, touch, grasp) with fitting responses (language, voice, material physics), as output fails when decoupled from boundaries or state.</li>
            </ul>
          </div>`
        },
        {
          id: 's51d-joint', x: 88, y: 520, w: 1104, h: 140,
          html: `<div style="border-top:1.5px solid #D9B7B0;padding-top:16px;">
            <div style="font-family:var(--font-serif);font-style:italic;font-size:0.94em;font-weight:600;color:var(--rose);margin-bottom:6px;">Bridging to RQ3: What Do the Three Studies Jointly Reveal?</div>
            <div style="font-family:var(--font-serif);font-size:1.12em;font-weight:600;color:#16181D;line-height:1.44;">Coherent experience does not come from any single technical feature, but from aligning <span style="color:#3E5C76;font-weight:700;">system organization (RQ2)</span> with the <span style="color:var(--rose);font-weight:700;">human unit, situation, and timescale (RQ1)</span>.</div>
          </div>`
        }
      ]
    },

    {
      id: 's51f', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part I – Answer to RQ3: What the Three Studies Jointly Explain',
      pace: '~1.5 min',
      notes: '【全场最核心的博士理论贡献页 — 直接回答“Encountering Things 比三篇独立 HCI 论文多解释了什么”】\n先读顶部总论断：一个物能产生连贯体验，不是因为它有表征或能响应，而是因为它的技术边界、可用行动与留存状态，与人相遇时的单元、情境和时间尺度相契合。\n再依次点出 3 条跨案例分析命题：\n1) Boundary Alignment（Identity）：系统边界不匹配人识别/行动的单元时，用户必须付出额外的身份修补工作。\n2) Situated Differentiation（Responsiveness）：响应的评判标准是与当前关系、活动和具身情境的契合，而非语言流畅度或单一技术指标。\n3) Consequential Continuity（Situated Meaning）：留存状态只有在相关时间尺度下重新进入后续互动与行动时才有意义；技术持久性不自动等于体验连续性。\n收尾强调：这是跨案例分析命题（analytical propositions），不是因果定律，也不宣称三场景共享同一套技术机制——它既解释了跨形态的共同规律，也界定了类比的边界。',
      elements: [
        titleEl('s51f', 'Answer to RQ3 — What the Three Studies Jointly Explain'),
        {
          id: 's51f-lead', x: 88, y: 112, w: 1104, h: 38,
          html: `<div style="font-family:var(--font-serif);font-size:1.08em;font-weight:700;color:#16181D;line-height:1.34;">Experiential coherence emerges where human experience and computational organization interlock across three dimensions.</div>`
        },
        {
          id: 's51f-p1', x: 88, y: 215, w: 462, h: 102,
          html: `<div style="border-left:4px solid #C88287;padding-left:16px;">
            <div style="font-family:var(--font-serif);font-size:1.12em;font-weight:700;color:#B56B72;line-height:1.22;margin-bottom:5px;">01 &nbsp;Identity — Boundary Alignment</div>
            <div style="font-size:0.90em;line-height:1.44;color:#3D3532;">When computational boundaries diverge from the unit people recognize or act upon, users must perform extra identity work.</div>
          </div>`
        },
        {
          id: 's51f-p2', x: 88, y: 322, w: 462, h: 102,
          html: `<div style="border-left:4px solid #D4A456;padding-left:16px;">
            <div style="font-family:var(--font-serif);font-size:1.12em;font-weight:700;color:#AE7E32;line-height:1.22;margin-bottom:5px;">02 &nbsp;Responsiveness — Situated Differentiation</div>
            <div style="font-size:0.90em;line-height:1.44;color:#3D3532;">A response is judged by fit with the current relationship, activity, and embodied context, rather than fluency alone.</div>
          </div>`
        },
        {
          id: 's51f-p3', x: 88, y: 429, w: 462, h: 106,
          html: `<div style="border-left:4px solid #93A184;padding-left:16px;">
            <div style="font-family:var(--font-serif);font-size:1.12em;font-weight:700;color:#6E7D5E;line-height:1.22;margin-bottom:5px;">03 &nbsp;Situated Meaning — Consequential Continuity</div>
            <div style="font-size:0.90em;line-height:1.44;color:#3D3532;">Retained state matters when it re-enters later action at the relevant timescale; technical persistence is not lived continuity.</div>
          </div>`
        },
        {
          id: 's51f-woven', x: 584, y: 152, w: 608, h: 442, editable: false,
          html: `
            <svg viewBox="0 0 608 442" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;pointer-events:none;font-family:var(--font-sans);">
              <!-- ===== 2 VERTICAL INDEX-TAB LOOPS (Left: RQ1 Human | Right: RQ2 Computational) ===== -->
              <!-- Col 1: Human Experience — Warm Caramel Wood (#BE906C) -->
              <rect x="76" y="14" width="232" height="414" rx="8" stroke="#BE906C" stroke-width="2.6" fill="none" />
              <rect x="82" y="20" width="220" height="34" rx="5" fill="#BE906C" />
              <rect x="82" y="390" width="220" height="32" rx="5" fill="#BE906C" />
              <text x="192" y="42" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="14.5" font-weight="700">Human Experience</text>
              <text x="192" y="411" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="13" font-weight="700" letter-spacing="0.04em">RQ1 — Lived</text>

              <!-- Col 2: Computational — Dusty Periwinkle-Slate (#8E8DA0) -->
              <rect x="328" y="14" width="232" height="414" rx="8" stroke="#8E8DA0" stroke-width="2.6" fill="none" />
              <rect x="334" y="20" width="220" height="34" rx="5" fill="#8E8DA0" />
              <rect x="334" y="390" width="220" height="32" rx="5" fill="#8E8DA0" />
              <text x="444" y="42" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="14.5" font-weight="700">Computational</text>
              <text x="444" y="411" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="13" font-weight="700" letter-spacing="0.04em">RQ2 — System</text>

              <!-- ===== 3 HORIZONTAL INDEX-TAB LOOPS (Left 01/02/03 Tabs Only) ===== -->
              <!-- Row 1: 01 Identity — Dusty Blush Rose (#C88287) -->
              <rect x="18" y="68" width="568" height="92" rx="8" stroke="#C88287" stroke-width="2.6" fill="none" />
              <rect x="24" y="74" width="42" height="80" rx="5" fill="#C88287" />
              <text x="45" y="120" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="16" font-weight="700">01</text>

              <!-- Row 2: 02 Responsiveness — Warm Honey Ochre (#D4A456) -->
              <rect x="18" y="175" width="568" height="92" rx="8" stroke="#D4A456" stroke-width="2.6" fill="none" />
              <rect x="24" y="181" width="42" height="80" rx="5" fill="#D4A456" />
              <text x="45" y="227" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="16" font-weight="700">02</text>

              <!-- Row 3: 03 Situated Meaning — Soft Muted Sage (#93A184) -->
              <rect x="18" y="282" width="568" height="92" rx="8" stroke="#93A184" stroke-width="2.6" fill="none" />
              <rect x="24" y="288" width="42" height="80" rx="5" fill="#93A184" />
              <text x="45" y="334" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="16" font-weight="700">03</text>

              <!-- ===== OVER / UNDER WEAVE INTERLOCKING PASSES ===== -->
              <!-- (Row 1, Col 1): Row 1 OVER Col 1 -->
              <path d="M 68 68 H 84 M 300 68 H 316 M 68 160 H 84 M 300 160 H 316" stroke="#FFFFFF" stroke-width="8.5" />
              <path d="M 66 68 H 318 M 66 160 H 318" stroke="#C88287" stroke-width="2.6" />
              <!-- (Row 1, Col 2): Col 2 OVER Row 1 -->
              <path d="M 328 60 V 76 M 560 60 V 76 M 328 152 V 168 M 560 152 V 168" stroke="#FFFFFF" stroke-width="8.5" />
              <path d="M 328 58 V 170 M 560 58 V 170" stroke="#8E8DA0" stroke-width="2.6" />

              <!-- (Row 2, Col 1): Col 1 OVER Row 2 -->
              <path d="M 76 167 V 183 M 308 167 V 183 M 76 259 V 275 M 308 259 V 275" stroke="#FFFFFF" stroke-width="8.5" />
              <path d="M 76 165 V 277 M 308 165 V 277" stroke="#BE906C" stroke-width="2.6" />
              <!-- (Row 2, Col 2): Row 2 OVER Col 2 -->
              <path d="M 320 175 H 336 M 552 175 H 568 M 320 267 H 336 M 552 267 H 568" stroke="#FFFFFF" stroke-width="8.5" />
              <path d="M 318 175 H 570 M 318 267 H 570" stroke="#D4A456" stroke-width="2.6" />

              <!-- (Row 3, Col 1): Row 3 OVER Col 1 -->
              <path d="M 68 282 H 84 M 300 282 H 316 M 68 374 H 84 M 300 374 H 316" stroke="#FFFFFF" stroke-width="8.5" />
              <path d="M 66 282 H 318 M 66 374 H 318" stroke="#93A184" stroke-width="2.6" />
              <!-- (Row 3, Col 2): Col 2 OVER Row 3 -->
              <path d="M 328 274 V 290 M 560 274 V 290 M 328 366 V 382 M 560 366 V 382" stroke="#FFFFFF" stroke-width="8.5" />
              <path d="M 328 272 V 384 M 560 272 V 384" stroke="#8E8DA0" stroke-width="2.6" />

              <!-- ===== 6 CELL LABELS (Left: Human Experience | Right: Computational) ===== -->
              <!-- Row 1 Cells -->
              <text x="192" y="104" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Recognized</text>
              <text x="192" y="123" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Unit</text>
              <text x="192" y="143" text-anchor="middle" fill="#82756E" font-size="11">partner, keepsake, parts</text>

              <text x="444" y="104" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Representational</text>
              <text x="444" y="123" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Boundaries</text>
              <text x="444" y="143" text-anchor="middle" fill="#82756E" font-size="11">threads, labels, meshes</text>

              <!-- Row 2 Cells -->
              <text x="192" y="211" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Situated</text>
              <text x="192" y="230" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Expectations</text>
              <text x="192" y="250" text-anchor="middle" fill="#82756E" font-size="11">attunement, role, touch</text>

              <text x="444" y="211" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Available</text>
              <text x="444" y="230" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Responses</text>
              <text x="444" y="250" text-anchor="middle" fill="#82756E" font-size="11">dialogue, voices, physics</text>

              <!-- Row 3 Cells -->
              <text x="192" y="318" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">History &amp;</text>
              <text x="192" y="337" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Anticipated Stakes</text>
              <text x="192" y="357" text-anchor="middle" fill="#82756E" font-size="11">bond, care, spatial weight</text>

              <text x="444" y="318" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Retained &amp;</text>
              <text x="444" y="337" text-anchor="middle" fill="#3B312C" font-family="Georgia, serif" font-size="14.5" font-weight="700">Possible States</text>
              <text x="444" y="357" text-anchor="middle" fill="#82756E" font-size="11">logs, history, destructibility</text>
            </svg>
          `
        }
      ]
    },

    {
      id: 's52a', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part II – Reflective Design Mechanisms Across Three Dimensions (Sec. 6.6)',
      pace: '~1.5 min',
      notes: '【Part II 开篇（原 P63 + P65 合并）：跨章洞察直接落为三大维度的设计机制】\n1) Dimension 1 — Identity：契合主人既有认知并允许共创、多物共存保持独立边界、随日常动态演化且保留可辨识核心。\n2) Dimension 2 — Responsiveness：非语言与多模态克制表达（微光/轻震/短音/简短语音，把安静克制当一等公民）、混合主动权（Mixed-Initiative）、双向动态感知且诚实标记离线空白不硬编。\n3) Dimension 3 — Meaning：长期记忆存取架构、平时潜移默化自然沉淀、用户按需透明审查与本地主导治理。\n→ 落地为下一页统一硬件 + 多模态 + 多智能体反思性系统架构。',
      elements: [
        titleEl('s52a', 'Part II: Reflective Design Mechanisms Across Three Dimensions'),
        {
          id: 's52a-g1', x: 88, y: 152, w: 342, h: 404,
          html: `<div style="font-size:0.84em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">Dimension 1: Identity</div>
            <div style="font-family:var(--font-serif);font-size:1.20em;font-weight:700;color:#16181D;line-height:1.26;margin-bottom:14px;">Co-Constructed, Bounded<br/>&amp; Continuously Evolving</div>
            <ul class="plain-ul" style="font-size:0.92em;line-height:1.46;color:#2A2E38;">
              <li style="margin-bottom:10px;"><b>Prior-knowledge fit &amp; co-construction:</b> Ground identity in owner familiarity and let users actively shape it.</li>
              <li style="margin-bottom:10px;"><b>Unified schema &amp; per-object boundaries:</b> Use a shared data architecture across one unified network to store and coordinate coexisting objects while keeping each identity distinct.</li>
              <li><b>Dynamic continuity:</b> Evolve gradually with daily routines while keeping a recognizable core.</li>
            </ul>`
        },
        {
          id: 's52a-d1', x: 448, y: 156, w: 2, h: 384,
          html: `<div style="width:1px;height:100%;background:#E6E8EE;"></div>`
        },
        {
          id: 's52a-g2', x: 468, y: 152, w: 342, h: 404,
          html: `<div style="font-size:0.84em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">Dimension 2: Responsiveness</div>
            <div style="font-family:var(--font-serif);font-size:1.20em;font-weight:700;color:#16181D;line-height:1.26;margin-bottom:14px;">Multimodal, Adaptive<br/>&amp; Context-Grounded</div>
            <ul class="plain-ul" style="font-size:0.92em;line-height:1.46;color:#2A2E38;">
              <li style="margin-bottom:10px;"><b>Ambient &amp; context-fit feedback:</b> Expand beyond voice playback to subtle glow, haptics, and brief cues matched to the object and context, rather than interrupting with speech.</li>
              <li style="margin-bottom:10px;"><b>Reconfigurable, adaptive &amp; mixed-initiative capabilities:</b> Let users or context configure each object's capabilities for rapid iteration, supporting situated reciprocity rather than fixed one-way commands.</li>
              <li><b>Bidirectional sensing &amp; honest limits:</b> Sense the surrounding space and include consented human state as part of the context, while marking offline gaps honestly.</li>
            </ul>`
        },
        {
          id: 's52a-d2', x: 828, y: 156, w: 2, h: 384,
          html: `<div style="width:1px;height:100%;background:#E6E8EE;"></div>`
        },
        {
          id: 's52a-g3', x: 848, y: 152, w: 344, h: 404,
          html: `<div style="font-size:0.84em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">Dimension 3: Meaning</div>
            <div style="font-family:var(--font-serif);font-size:1.20em;font-weight:700;color:#16181D;line-height:1.26;margin-bottom:14px;">Structured Memory &amp;<br/>User Stewardship</div>
            <ul class="plain-ul" style="font-size:0.92em;line-height:1.46;color:#2A2E38;">
              <li style="margin-bottom:10px;"><b>Long-term memory architecture:</b> Structured storage and retrieval for lasting shared history.</li>
              <li style="margin-bottom:10px;"><b>Scoped sharing boundaries:</b> Separate private object state, co-location, and consented cross-object sharing.</li>
              <li><b>User-governed stewardship:</b> Keep object memories and human-data access local, inspectable, and revocable.</li>
            </ul>`
        },
        {
          id: 's52a-foot', x: 88, y: 570, w: 1104, h: 72,
          html: `<div style="border-top:1.5px solid #D9B7B0;padding-top:16px;font-family:var(--font-serif);font-size:1.12em;line-height:1.42;color:#16181D;">
            <span style="color:var(--rose);font-weight:700;margin-right:8px;">→</span>
            Operationalized next as a <b>unified-hardware, multimodal, multi-agent</b> reflective system.
          </div>`
        }
      ]
    },

    {
      id: 's52b', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part II – Reflective Design Architecture (Sec. 6.6.1)',
      pace: '~1.5 min',
      beats: 4,
      notes: '【第 64 页：4步渐进架构演示 — 物端与人端同等层级汇入云端中枢】\nBeat 0：居中展示维特鲁威小熊，从具体日常之物的具身尺度切入。\nBeat 1（01 Object Side）：小熊左移，展开完整物端节点——ESP32-C3 通用模块 + 无源 NFC/RFID 身份贴纸（硬件与身份解耦）、全身分布式传感与多模态反馈，以及水杯/台灯/包/绿植等其他 Object Agents。\nBeat 2（02 Human Side）：人侧数据以同等视觉与数据层级独立展开——手表与手机提供作息、专注、睡眠与生理状态；同时在治理层由人主导（显式授权、可查可撤回）。\nBeat 3（03 Cloud Multi-Agent Hub）：物端流（Wi-Fi，右侧接入）与人端流（Consented，左侧接入）对称汇入云端多智能体中枢，执行混合主动呼应与三层边界（私有/共处/授权共享）。',
      elements: [
        titleEl('s52b', 'Reflective System Architecture (Not Yet Evaluated)'),
        {
          id: 's52b-obj-hdr', x: 46, y: 128, w: 180, h: 20,
          html: `<div class="s52b-b1" style="font-size:0.72em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);">01: Object Side</div>`
        },
        {
          id: 's52b-art', x: 174, y: 154, w: 212, h: 212,
          html: `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            <img src="./assets/ch6/s52b-vitruvian-bear.png" alt="Vitruvian Teddy Bear" style="max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply;"/>
          </div>`
        },
        {
          id: 's52b-esp-cap', x: 420, y: 132, w: 148, h: 34,
          html: `<div class="s52b-b1" style="text-align:center;">
            <div class="s52b-t" style="font-size:0.78em;font-weight:700;color:#16181D;line-height:1.2;">ESP32-C3 Core</div>
            <div class="s52b-s" style="font-size:0.68em;color:#646978;margin-top:2px;">MCU, Wi-Fi, USB-C</div>
          </div>`
        },
        {
          id: 's52b-esp', x: 446, y: 168, w: 96, h: 82,
          html: `<div class="s52b-b1" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            <img src="./assets/ch6/s52b-esp32c3.png" alt="ESP32-C3 SuperMini Board" style="max-width:100%;max-height:100%;object-fit:contain;"/>
          </div>`
        },
        {
          id: 's52b-rfid', x: 452, y: 266, w: 84, h: 64,
          html: `<div class="s52b-b1" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            <img src="./assets/ch6/s52b-rfid-tag.png" alt="Circular NFC/RFID Antenna Sticker" style="max-width:100%;max-height:100%;object-fit:contain;"/>
          </div>`
        },
        {
          id: 's52b-rfid-cap', x: 420, y: 332, w: 148, h: 34,
          html: `<div class="s52b-b1" style="text-align:center;">
            <div class="s52b-t" style="font-size:0.78em;font-weight:700;color:var(--rose);line-height:1.2;">NFC / RFID Tag</div>
            <div class="s52b-s" style="font-size:0.68em;color:#646978;margin-top:2px;">Persistent Physical ID</div>
          </div>`
        },
        {
          id: 's52b-pins-b1', x: 0, y: 0, w: 760, h: 410, z: 14, editable: false, pointerEvents: 'none',
          html: `<div class="s52b-b1" style="width:100%;height:100%;pointer-events:none;">
            <svg width="760" height="410" viewBox="0 0 760 410" style="overflow:visible;">
              <!-- Belly Core -> ESP32-C3 -->
              <polyline points="280,274 388,274 414,209 442,209" fill="none" stroke="#C4848B" stroke-width="1.5" stroke-dasharray="5 4"/>
              <circle cx="280" cy="274" r="5" fill="#FFFFFF" stroke="#C4848B" stroke-width="2"/>
              <circle cx="280" cy="274" r="2" fill="#C4848B"/>
              <polygon points="440,204 450,209 440,214" fill="#C4848B"/>
              <!-- Subtle vertical alignment between ESP32-C3 and RFID tag -->
              <line x1="494" y1="252" x2="494" y2="266" stroke="#B7BBC8" stroke-width="1.2" stroke-dasharray="3 3"/>
              <!-- Sensor Pin 1: Head & Ears -->
              <polyline points="168,180 212,180 250,206" fill="none" stroke="#8C7164" stroke-width="1.3" stroke-dasharray="3 3"/>
              <circle cx="250" cy="206" r="4.5" fill="#FFFFFF" stroke="#C4848B" stroke-width="1.8"/>
              <circle cx="250" cy="206" r="1.8" fill="#C4848B"/>
              <!-- Sensor Pin 2: Left Paw -->
              <line x1="168" y1="244" x2="212" y2="248" stroke="#8C7164" stroke-width="1.3" stroke-dasharray="3 3"/>
              <circle cx="212" cy="248" r="4.5" fill="#FFFFFF" stroke="#C4848B" stroke-width="1.8"/>
              <circle cx="212" cy="248" r="1.8" fill="#C4848B"/>
              <!-- Sensor Pin 3: Ambient -->
              <polyline points="168,308 212,308 248,298" fill="none" stroke="#8C7164" stroke-width="1.3" stroke-dasharray="3 3"/>
              <circle cx="248" cy="298" r="4.5" fill="#FFFFFF" stroke="#C4848B" stroke-width="1.8"/>
              <circle cx="248" cy="298" r="1.8" fill="#C4848B"/>
              <!-- Subtle vertical divider before Other Objects -->
              <line x1="576" y1="142" x2="576" y2="366" stroke="#ECE3E0" stroke-width="1"/>
            </svg>
          </div>`
        },
        {
          id: 's52b-lbl1', x: 46, y: 162, w: 118, h: 38,
          html: `<div class="s52b-b1" style="text-align:right;line-height:1.22;">
            <div class="s52b-t" style="font-size:0.78em;font-weight:700;color:#16181D;">Touch &amp; Mic</div>
            <div class="s52b-s" style="font-size:0.68em;color:#646978;margin-top:2px;">Head / Ears</div>
          </div>`
        },
        {
          id: 's52b-lbl2', x: 46, y: 226, w: 118, h: 38,
          html: `<div class="s52b-b1" style="text-align:right;line-height:1.22;">
            <div class="s52b-t" style="font-size:0.78em;font-weight:700;color:#16181D;">FSR Pressure</div>
            <div class="s52b-s" style="font-size:0.68em;color:#646978;margin-top:2px;">Paws (Hold)</div>
          </div>`
        },
        {
          id: 's52b-lbl3', x: 46, y: 290, w: 118, h: 38,
          html: `<div class="s52b-b1" style="text-align:right;line-height:1.22;">
            <div class="s52b-t" style="font-size:0.78em;font-weight:700;color:#16181D;">Light &amp; Temp</div>
            <div class="s52b-s" style="font-size:0.68em;color:#646978;margin-top:2px;">Ambient</div>
          </div>`
        },
        {
          id: 's52b-core-sens', x: 102, y: 368, w: 348, h: 24,
          html: `<div class="s52b-b1" style="text-align:center;font-size:0.72em;color:#6E5548;white-space:nowrap;">
            <b>Core:</b> IMU (Motion), Haptics, Warm Glow
          </div>`
        },
        {
          id: 's52b-others', x: 586, y: 134, w: 146, h: 242,
          html: `<div class="s52b-b1" style="height:100%;display:flex;flex-direction:column;justify-content:center;">
            <div class="s52b-k" style="font-size:0.66em;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#8C7164;text-align:center;margin-bottom:10px;">Other Object Agents</div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px 8px;align-items:end;">
              <div style="text-align:center;">
                <img src="./assets/ch6/obj-mug.png" alt="Mug" style="height:52px;width:auto;max-width:100%;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto;"/>
                <div style="font-size:0.68em;color:#555B6A;margin-top:3px;">Mug</div>
              </div>
              <div style="text-align:center;">
                <img src="./assets/ch6/obj-lamp.png" alt="Desk Lamp" style="height:52px;width:auto;max-width:100%;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto;"/>
                <div style="font-size:0.68em;color:#555B6A;margin-top:3px;">Lamp</div>
              </div>
              <div style="text-align:center;">
                <img src="./assets/ch6/obj-bag.png" alt="Carry Bag" style="height:52px;width:auto;max-width:100%;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto;"/>
                <div style="font-size:0.68em;color:#555B6A;margin-top:3px;">Bag</div>
              </div>
              <div style="text-align:center;">
                <img src="./assets/ch6/obj-plant.png" alt="Plant Pot" style="height:52px;width:auto;max-width:100%;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto;"/>
                <div style="font-size:0.68em;color:#555B6A;margin-top:3px;">Plant</div>
              </div>
            </div>
          </div>`
        },
        {
          id: 's52b-hdiv', x: 46, y: 400, w: 686, h: 2,
          html: `<div class="s52b-b2" style="width:100%;height:1px;background:#E8D7D3;"></div>`
        },
        {
          id: 's52b-hum-hdr', x: 46, y: 408, w: 200, h: 20,
          html: `<div class="s52b-b2" style="font-size:0.72em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);">02: Human Side</div>`
        },
        {
          id: 's52b-hum-art', x: 96, y: 424, w: 108, h: 108,
          html: `<div class="s52b-b2" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            <img src="./assets/ch6/s52b-human-context.png" alt="Owner with smartwatch and phone" style="max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply;"/>
          </div>`
        },
        {
          id: 's52b-hum-signals', x: 218, y: 428, w: 274, h: 100,
          html: `<div class="s52b-b2" style="height:100%;display:flex;flex-direction:column;justify-content:center;">
            <div class="s52b-h" style="font-size:0.84em;font-weight:700;color:#16181D;margin-bottom:7px;">Personal Context (Wearable &amp; Phone)</div>
            <div class="s52b-s" style="display:grid;grid-template-columns:1fr 1fr;gap:5px 12px;font-size:0.74em;color:#4A5060;line-height:1.35;">
              <div><span style="color:var(--rose);font-weight:700;">—</span> Routine &amp; Schedule</div>
              <div><span style="color:var(--rose);font-weight:700;">—</span> Focus &amp; Activity</div>
              <div><span style="color:var(--rose);font-weight:700;">—</span> Sleep &amp; Recovery</div>
              <div><span style="color:var(--rose);font-weight:700;">—</span> Physiological State</div>
            </div>
          </div>`
        },
        {
          id: 's52b-hum-gov', x: 504, y: 428, w: 226, h: 100,
          html: `<div class="s52b-b2" style="height:100%;border-left:1px solid #ECE3E0;padding-left:14px;display:flex;flex-direction:column;justify-content:center;">
            <div class="s52b-h" style="font-size:0.84em;font-weight:700;color:var(--rose);margin-bottom:5px;">User-Led Governance</div>
            <div class="s52b-s" style="font-size:0.74em;color:#4A5060;line-height:1.42;">Explicit opt-in consent; user inspects, scopes &amp; revokes access anytime</div>
          </div>`
        },
        {
          id: 's52b-b3-flow', x: 0, y: 0, w: 760, h: 675, z: 15, editable: false, pointerEvents: 'none',
          html: `<div class="s52b-b3" style="width:100%;height:100%;pointer-events:none;">
            <svg width="760" height="675" viewBox="0 0 760 675" style="overflow:visible;">
              <!-- Right Corridor: Object Side -> Cloud Hub Right Edge -->
              <polyline points="734,256 748,256 748,606 588,606" fill="none" stroke="#8C7164" stroke-width="1.8" stroke-dasharray="5 4"/>
              <polygon points="590,601 580,606 590,611" fill="#8C7164"/>
              <!-- Crisp Wi-Fi icon near right entry -->
              <g transform="translate(656, 560)" fill="none" stroke="#8C7164" stroke-width="1.5" stroke-linecap="round">
                <path d="M2,10 C6.5,5.5 13.5,5.5 18,10"/>
                <path d="M5,13.5 C8,11 12,11 15,13.5"/>
                <circle cx="10" cy="17" r="1.3" fill="#8C7164" stroke="none"/>
              </g>
              <!-- Left Corridor: Human Side -> Cloud Hub Left Edge -->
              <polyline points="92,478 56,478 56,606 190,606" fill="none" stroke="#C4848B" stroke-width="1.8" stroke-dasharray="5 4"/>
              <polygon points="188,601 198,606 188,611" fill="#C4848B"/>
            </svg>
          </div>`
        },
        {
          id: 's52b-flow-obj-lbl', x: 594, y: 582, w: 144, h: 20, z: 16,
          html: `<div class="s52b-b3" style="text-align:center;font-size:0.66em;font-weight:700;color:#8C7164;font-family:system-ui,sans-serif;line-height:1.25;">Object Streams (Wi-Fi)</div>`
        },
        {
          id: 's52b-flow-hum-lbl', x: 68, y: 570, w: 112, h: 32, z: 16,
          html: `<div class="s52b-b3" style="text-align:center;font-size:0.66em;font-weight:700;color:#C4848B;font-family:system-ui,sans-serif;line-height:1.28;">Human State<br/><span style="font-size:0.95em;font-weight:600;">(Consented)</span></div>`
        },
        {
          id: 's52b-b3-hub', x: 198, y: 554, w: 382, h: 104,
          html: `<div class="s52b-b3" style="height:100%;border:1.5px solid #D9B7B0;border-radius:10px;padding:11px 16px;background:#FFFDFC;display:flex;flex-direction:column;justify-content:center;text-align:center;">
            <div class="s52b-k" style="font-size:0.72em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:3px;">Home Edge / Private Cloud Hub</div>
            <div class="s52b-h" style="font-size:0.88em;font-weight:700;color:#16181D;margin-bottom:4px;">Multi-Agent Coordination Hub</div>
            <div class="s52b-s" style="font-size:0.74em;color:#555B6A;line-height:1.38;">Combines object activity and consented human context across private, nearby, and shared boundaries</div>
          </div>`
        },
        {
          id: 's52b-div', x: 770, y: 146, w: 2, h: 508,
          html: `<div class="s52b-b1" style="width:1px;height:100%;background:#E6E8EE;"></div>`
        },
        {
          id: 's52b-l1', x: 792, y: 144, w: 420, h: 158,
          html: `<div class="s52b-b1" style="border-bottom:1px solid #ECEEF3;padding-bottom:14px;">
            <div class="s52b-k" style="font-size:0.78em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:4px;">01: Object Side</div>
            <div class="s52b-h" style="font-family:var(--font-serif);font-size:1.08em;font-weight:700;color:#16181D;margin-bottom:6px;">Modular Core, Physical ID &amp; Sensing</div>
            <ul class="plain-ul compact" style="font-size:0.88em;line-height:1.46;color:#2A2E38;">
              <li>Reusable <b>ESP32-C3</b> core + passive <b>NFC/RFID</b> tag decouple object ID and enable reconfigurable capabilities</li>
              <li>Distributed <b>touch, pressure, IMU &amp; spatial/ambient</b> sensing with quiet feedback across items</li>
            </ul>
          </div>`
        },
        {
          id: 's52b-l2', x: 792, y: 318, w: 420, h: 156,
          html: `<div class="s52b-b2" style="border-bottom:1px solid #ECEEF3;padding-bottom:14px;">
            <div class="s52b-k" style="font-size:0.78em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:4px;">02: Human Side</div>
            <div class="s52b-h" style="font-family:var(--font-serif);font-size:1.08em;font-weight:700;color:#16181D;margin-bottom:6px;">Personal Context &amp; User Governance</div>
            <ul class="plain-ul compact" style="font-size:0.88em;line-height:1.46;color:#2A2E38;">
              <li><b>Wearable &amp; phone</b> signals capture routine, focus, sleep, and physiological state</li>
              <li><b>Human-led governance:</b> opt-in consent, transparent inspection, and revocable access</li>
            </ul>
          </div>`
        },
        {
          id: 's52b-l3', x: 792, y: 490, w: 420, h: 164,
          html: `<div class="s52b-b3">
            <div class="s52b-k" style="font-size:0.78em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:4px;">03: Home Edge / Private Cloud Hub</div>
            <div class="s52b-h" style="font-family:var(--font-serif);font-size:1.08em;font-weight:700;color:#16181D;margin-bottom:6px;">Unified Schema, Memory &amp; Sharing Boundaries</div>
            <ul class="plain-ul compact" style="font-size:0.88em;line-height:1.46;color:#2A2E38;">
              <li>Combines <b>object activity</b> (Wi-Fi) and <b>human context</b> in a shared data &amp; memory hub for adaptive, mixed-initiative responses</li>
              <li>Keeps <b>3 clear boundaries</b> (private, nearby, and consented sharing) and marks offline gaps honestly</li>
            </ul>
          </div>`
        }
      ]
    },

    {
      id: 's53', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Part II – Situated in Spatial Context: Four Roles of Everyday Things (Sec. 6.6.3)',
      pace: '~1 min',
      notes: '【第 66 页：居家空间全景图 — 置于空间语境中的 4 类日常物件角色】\n从 64 页的架构拉远到真实居家空间，同一套统一硬件与多智能体架构按空间角色自然分化为 4 类：\n1) Inter-Object Relations（随身包 & 玄关托盘）：物理盛装与放置把多物关系变成多智能体状态（接续 Ch.5，带离开防抖、不臆测下位拿取者）。\n2) Ambient Atmosphere（台灯 & 绿植）：极轻人设、纯边缘氛围调节，随天色、在席与人侧专注/睡眠状态柔和呼应。\n3) Nomadic Belongings（水杯、随身杯 & 笔记本）：随人在空间中高频流动，串起不同区域情境，按人侧状态在简短主动语音与夜间握持轻震间切换。\n4) Focal Companionship（泰迪熊 & 相框）：完整用户共创 Profile 与跨月演化传记（接续 Ch.3 × Ch.4），平时静置边缘零打扰，捧起唤醒且私有隔离。\n底部治理原则：所有实体物表面零菜单，透明记忆审查、人侧数据授权与跨物共享确认统一收口在个人屏幕。',
      elements: [
        titleEl('s53', 'Situated in Spatial Context — Four Roles of Everyday Things'),
        {
          id: 's53-scene', x: 88, y: 122, w: 1104, h: 328,
          html: `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
            <img src="./assets/ch6/s53-domestic-scene-v2.png" alt="Cozy domestic interior showing four spatial object classes" style="max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply;"/>
          </div>`
        },
        {
          id: 's53-pins', x: 0, y: 0, w: 1280, h: 460, z: 15, editable: false,
          html: `<svg width="1280" height="460" viewBox="0 0 1280 460" style="overflow:visible;pointer-events:none;">
            <!-- Pin 1: Entryway Bag & Tray (Inter-Object Relations) -->
            <g transform="translate(362, 234)">
              <circle cx="0" cy="0" r="13" fill="#C4848B" stroke="#FFFFFF" stroke-width="2.2"/>
              <text x="0" y="4.5" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF" font-family="system-ui, sans-serif">1</text>
            </g>
            <!-- Pin 2: Desk Lamp & Plant (Ambient Atmosphere) -->
            <g transform="translate(551, 138)">
              <circle cx="0" cy="0" r="13" fill="#C4848B" stroke="#FFFFFF" stroke-width="2.2"/>
              <text x="0" y="4.5" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF" font-family="system-ui, sans-serif">2</text>
            </g>
            <!-- Pin 3: Mug, Bottle & Notebook (Nomadic Belongings) -->
            <g transform="translate(690, 204)">
              <circle cx="0" cy="0" r="13" fill="#C4848B" stroke="#FFFFFF" stroke-width="2.2"/>
              <text x="0" y="4.5" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF" font-family="system-ui, sans-serif">3</text>
            </g>
            <!-- Pin 4: Armchair Teddy Bear & Framed Photo (Focal Companionship) -->
            <g transform="translate(914, 171)">
              <circle cx="0" cy="0" r="13" fill="#C4848B" stroke="#FFFFFF" stroke-width="2.2"/>
              <text x="0" y="4.5" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF" font-family="system-ui, sans-serif">4</text>
            </g>
          </svg>`
        },
        {
          id: 's53-rule', x: 88, y: 460, w: 1104, h: 2,
          html: `<div style="width:100%;height:1px;background:#E8D7D3;"></div>`
        },
        {
          id: 's53-p1', x: 88, y: 472, w: 258, h: 142,
          html: `<div style="display:flex;align-items:baseline;gap:7px;margin-bottom:4px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--rose);color:#fff;font-size:0.74em;font-weight:700;flex-shrink:0;">1</span>
              <span style="font-family:var(--font-serif);font-size:1.0em;font-weight:700;color:#16181D;line-height:1.25;">Inter-Object Relations</span>
            </div>
            <div style="font-size:0.78em;font-weight:600;color:var(--rose);margin-bottom:6px;padding-left:27px;">Carry Bag &amp; Entryway Tray</div>
            <div style="font-size:0.82em;line-height:1.42;color:#2E323C;padding-left:27px;">Physical containment &amp; placement turn co-travel into multi-agent state with debounced departure.</div>`
        },
        {
          id: 's53-p2', x: 370, y: 472, w: 258, h: 142,
          html: `<div style="display:flex;align-items:baseline;gap:7px;margin-bottom:4px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--rose);color:#fff;font-size:0.74em;font-weight:700;flex-shrink:0;">2</span>
              <span style="font-family:var(--font-serif);font-size:1.0em;font-weight:700;color:#16181D;line-height:1.25;">Ambient Atmosphere</span>
            </div>
            <div style="font-size:0.78em;font-weight:600;color:var(--rose);margin-bottom:6px;padding-left:27px;">Desk Lamp &amp; Indoor Plant</div>
            <div style="font-size:0.82em;line-height:1.42;color:#2E323C;padding-left:27px;">Minimal persona; gently adapts warm light and multi-day care cues to occupancy and human state.</div>`
        },
        {
          id: 's53-p3', x: 652, y: 472, w: 258, h: 142,
          html: `<div style="display:flex;align-items:baseline;gap:7px;margin-bottom:4px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--rose);color:#fff;font-size:0.74em;font-weight:700;flex-shrink:0;">3</span>
              <span style="font-family:var(--font-serif);font-size:1.0em;font-weight:700;color:#16181D;line-height:1.25;">Nomadic Belongings</span>
            </div>
            <div style="font-size:0.78em;font-weight:600;color:var(--rose);margin-bottom:6px;padding-left:27px;">Mug, Bottle &amp; Notebook</div>
            <div style="font-size:0.82em;line-height:1.42;color:#2E323C;padding-left:27px;">Circulate across rooms and surfaces; shift between brief spoken nudges and quiet grip haptics.</div>`
        },
        {
          id: 's53-p4', x: 934, y: 472, w: 258, h: 142,
          html: `<div style="display:flex;align-items:baseline;gap:7px;margin-bottom:4px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--rose);color:#fff;font-size:0.74em;font-weight:700;flex-shrink:0;">4</span>
              <span style="font-family:var(--font-serif);font-size:1.0em;font-weight:700;color:#16181D;line-height:1.25;">Focal Companionship</span>
            </div>
            <div style="font-size:0.78em;font-weight:600;color:var(--rose);margin-bottom:6px;padding-left:27px;">Teddy Bear &amp; Framed Photo</div>
            <div style="font-size:0.82em;line-height:1.42;color:#2E323C;padding-left:27px;">Co-constructed profile and evolving biography; quiet in periphery, awakened on hold with privacy.</div>`
        },
        {
          id: 's53-gov', x: 88, y: 622, w: 1104, h: 42,
          html: `<div style="border-top:1px solid #ECE3E0;padding-top:10px;font-size:0.82em;color:#4A5060;display:flex;align-items:baseline;gap:8px;">
            <span style="font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:var(--rose);flex-shrink:0;">Human-Led Governance —</span>
            <span>Physical surfaces stay menu-free; memory inspection and consent live on the user's personal screen. <i style="color:#6B7080;">(Reflective design exploration, not an empirically validated typology.)</i></span>
          </div>`
        }
      ]
    },

    hierSlide({
      id: 's53b', act: 'Chapter 6 — Cross-Study Synthesis & Reflective Design',
      title: 'Chapter 6 Conclusion – Encountering Things',
      h1: 'Chapter 6 Conclusion – Encountering Things', pace: '~1 min', compact: true,
      notes: 'Slide 65 — Chapter 6 Conclusion: Synthesis & Design Focus, Methodology, Key Findings Across Three Dimensions (Formed vs. Breaks down), and Role in the Thesis.',
      groups: [
        {
          lead: 'Synthesis and Design Focus',
          subs: [
            'Compared digital companions, augmented belongings, and virtual objects to explain how computational organization meets human experience, and translated those tensions into reflective design.'
          ]
        },
        {
          lead: 'Methodology',
          subs: [
            'Retrospective cross-study comparison of empirical accounts and two built prototypes, followed by a constructive multi-agent system design exploration.'
          ]
        },
        {
          lead: 'Key Findings Across Three Dimensions',
          subs: [
            `<b>Identity</b> — ${hlForm} where recognized human units align with computational boundaries; ${hlBreak} when threads, object classes, or meshes diverge from lived units.`,
            `<b>Responsiveness</b> — ${hlForm} when text, voice, or physical behavior fits the relationship, object role, or embodied context; ${hlBreak} when narrow modalities or humanlikeness replace situated fit.`,
            `<b>Meaning</b> — ${hlForm} across timescales through shared history, prior biography, and anticipated consequences; ${hlBreak} when retained states fail to re-enter action or remain outside user control.`
          ]
        },
        {
          lead: 'Role in the Thesis',
          subs: [
            'Integrates all three studies into the <i>Encountering Things</i> analytical framework and translates their fractures into a reflective multi-agent architecture giving users control over boundaries, feedback, and memory, awaiting future evaluation.'
          ]
        }
      ]
    }),

    {
      id: 's54', act: 'Chapter 7 — Conclusion & Future Work',
      title: 'Future Research Directions (Sec. 7.3)',
      pace: '~1 min',
      notes: '【第 68 页：未来研究方向（Sec. 7.3）】\n顺着第 67 页的方法与范围边界，打开四个具体研究方向：\n1) Longitudinal Domestic Deployment：从单次实验室走向数周真实居家部署，检验超越尝鲜期后的克制反馈与离线诚实机制。\n2) Cross-Embodiment Continuity：对象在手机屏幕、实体日常物与 VR 之间迁移时，哪些核心特征、记忆锚点与开放记忆架构能维持连续认同。\n3) Part-Aware Generative Spatial Worlds：在生成式 3D/VR 中引入可拆分部件与可执行物理约束（支撑、盛装、倾倒），并结合运动学行为指标验证。\n4) Shared Spaces & Epistemic Consistency：多人共享家庭空间下，多物各自知道什么、能向谁披露，用户如何建立清晰准确的心智模型。',
      elements: [
        titleEl('s54', 'Future Research Directions'),
        {
          id: 's54-q1', x: 88, y: 158, w: 522, h: 214,
          html: `<div style="font-size:0.82em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">01: Longitudinal Domestic Deployment</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.28;margin-bottom:10px;">Beyond Single-Session Novelty in Lived Homes</div>
            <div style="font-size:0.96em;line-height:1.58;color:#2E323C;">Run multi-week field studies of augmented belongings to evaluate sustained value, honest offline-gap handling, and long-term routine evolution once novelty fades.</div>`
        },
        {
          id: 's54-q2', x: 670, y: 158, w: 522, h: 214,
          html: `<div style="font-size:0.82em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">02: Cross-Embodiment Continuity</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.28;margin-bottom:10px;">Sustaining Identity Across Screens, Objects &amp; VR</div>
            <div style="font-size:0.96em;line-height:1.58;color:#2E323C;">Examine what core traits, memory landmarks, and open user-governed memory schemas preserve continuity when entities migrate across devices or undergo model updates.</div>`
        },
        {
          id: 's54-hdiv', x: 88, y: 394, w: 1104, h: 2,
          html: `<div style="width:100%;height:1px;background:#E6E8EE;"></div>`
        },
        {
          id: 's54-vdiv', x: 639, y: 162, w: 2, h: 472,
          html: `<div style="width:1px;height:100%;background:#E6E8EE;"></div>`
        },
        {
          id: 's54-q3', x: 88, y: 422, w: 522, h: 214,
          html: `<div style="font-size:0.82em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">03: Mixed-Initiative &amp; Adaptive Interaction</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.28;margin-bottom:10px;">Calibrating Initiative, Restraint &amp; Capabilities</div>
            <div style="font-size:0.96em;line-height:1.58;color:#2E323C;">Study when augmented objects should stay quiet, offer ambient cues, or take initiative, and how users reconfigure object capabilities as daily routines and contexts shift.</div>`
        },
        {
          id: 's54-q4', x: 670, y: 422, w: 522, h: 214,
          html: `<div style="font-size:0.82em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">04: Shared Spaces &amp; Epistemic Consistency</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.28;margin-bottom:10px;">Multi-User Ownership &amp; Bounded Knowledge</div>
            <div style="font-size:0.96em;line-height:1.58;color:#2E323C;">Investigate how people build mental models of what each object knows, remembers, or may disclose across multi-object ensembles and shared household spaces.</div>`
        }
      ]
    },

    {
      id: 's55', act: 'Chapter 7 — Conclusion & Future Work',
      title: 'Conclusion & Contributions (Ch. 7)',
      pace: '~1 min',
      notes: '【第 69 页：论文总结与三大贡献（Ch. 7）】\n三栏清晰收束整篇博士论文的贡献：\n1) Empirical（实证贡献）：跨越数字伴侣（1,037 帖 + 23 访谈）、增强日常物（N = 12）与生成式 VR（N = 15）三类对比场景。\n2) Systems & Design（系统与设计贡献）：两套经评估的端到端系统（Talking Spell UIST ’25 + 5 阶段生成式 VR 行为创作流水线）+ 第 6 章统一硬件与多智能体反思性设计。\n3) Conceptual（概念与整合贡献）：提出 Encountering Things（Identity × Responsiveness × Meaning）分析与建构框架。\n底栏一句总收束：生成的流畅度只是相遇的门槛，真正的意义取决于边界对齐、情境克制与用户主导的记忆。',
      elements: [
        titleEl('s55', 'Conclusion and Dissertation Contributions'),
        {
          id: 's55-c1', x: 88, y: 156, w: 342, h: 392,
          html: `<div style="font-size:0.84em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">01 — Empirical</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.26;margin-bottom:16px;">Lived Encounters Across<br/>Three Contrasting Settings</div>
            <ul class="plain-ul" style="font-size:0.95em;line-height:1.54;color:#2A2E38;">
              <li style="margin-bottom:12px;"><b>Ch. 3 (Digital):</b> Mixed-methods study (1,037 posts, 23 interviews) of AI companionship &amp; fragility</li>
              <li style="margin-bottom:12px;"><b>Ch. 4 (Augmented):</b> Evaluation (<i>N</i> = 12) of generated voices and personas on everyday belongings</li>
              <li><b>Ch. 5 (Virtual):</b> Within-subject studies (<i>N</i> = 15) on scene authoring and behavioral expectations in VR</li>
            </ul>`
        },
        {
          id: 's55-d1', x: 448, y: 160, w: 2, h: 374,
          html: `<div style="width:1px;height:100%;background:#E6E8EE;"></div>`
        },
        {
          id: 's55-c2', x: 468, y: 156, w: 342, h: 392,
          html: `<div style="font-size:0.84em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">02 — Systems &amp; Design</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.26;margin-bottom:16px;">Three Built Systems:<br/>Wearables, VR &amp; Everyday Ecology</div>
            <ul class="plain-ul" style="font-size:0.95em;line-height:1.54;color:#2A2E38;">
              <li style="margin-bottom:12px;"><b>Talking Spell (Ch. 4):</b> Wearable egocentric vision, editable personas &amp; real-time object voice</li>
              <li style="margin-bottom:12px;"><b>Behavioral VR Pipeline (Ch. 5):</b> 5-stage 3D scene authoring with assigned material &amp; object behaviors</li>
              <li><b>Encountering Things (Ch. 6):</b> Unified hardware &amp; multi-agent system operationalizing decoupled object boundaries, multimodal mixed-initiative response &amp; user-governed continuity</li>
            </ul>`
        },
        {
          id: 's55-d2', x: 828, y: 160, w: 2, h: 374,
          html: `<div style="width:1px;height:100%;background:#E6E8EE;"></div>`
        },
        {
          id: 's55-c3', x: 848, y: 156, w: 344, h: 392,
          html: `<div style="font-size:0.84em;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">03 — Conceptual</div>
            <div style="font-family:var(--font-serif);font-size:1.22em;font-weight:700;color:#16181D;line-height:1.26;margin-bottom:16px;">Encountering Things as a<br/>Comparative Framework</div>
            <ul class="plain-ul" style="font-size:0.95em;line-height:1.54;color:#2A2E38;">
              <li style="margin-bottom:12px;">Compares digital, augmented &amp; virtual things across <b>Identity, Responsiveness &amp; Situated Meaning</b></li>
              <li style="margin-bottom:12px;">Explains recurring patterns and where mechanisms differ across settings (<b>RQ1–RQ3</b>)</li>
              <li>Translates empirical fractures into constructive constraints for calm, bounded everyday systems</li>
            </ul>`
        },
        {
          id: 's55-closing', x: 88, y: 572, w: 1104, h: 78,
          html: `<div style="border-top:1.5px solid #D9B7B0;padding-top:16px;font-family:var(--font-serif);font-size:1.12em;line-height:1.42;color:#16181D;">
            <span style="color:var(--rose);font-weight:700;margin-right:8px;">→</span>
            Fluency of output is only the threshold of an encounter — meaningful encounters depend on <b>aligned boundaries</b>, <b>situated differentiation</b>, and <b>user-governed continuity</b>.
          </div>`
        }
      ]
    },

    {
      id: 's56', act: 'Chapter 7 — Conclusion & Future Work', title: 'Research Track Record', pace: '~0.5 min',
      notes: 'Slide 70 — Complete publication list in CV order (excluding HexBlocks / HexBot).',
      elements: [
        titleEl('s56', 'Research Track Record'),
        {
          id: 's56-pubs', x: 88, y: 128, w: 1112, h: 540,
          html: `<div style="display:flex;flex-direction:column;gap:8px;font-size:0.78em;line-height:1.34;color:#1E2026;">
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[1]</span>
              <span><b>Xuetong Wang</b>, Ching Christie Pang, Zhen Wu, Ahmad Alhilal, Simin Yang, Tristan Braud, Pan Hui (2026). <i>Enhancing Creativity in Virtuality: How Annotations in Creative Support Tool Innovate Design Ideation in Virtual Reality.</i> <b>IEEE VR 2026</b>, 574–584.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[2]</span>
              <span><b>Xuetong Wang</b>, Ching Christie Pang, Pan Hui (2025). <i>Talking Spell: A Wearable System Enabling Real-Time Anthropomorphic Voice Interaction with Everyday Objects.</i> <b>ACM UIST ’25</b>, Art. 117.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[3]</span>
              <span><b>Xuetong Wang</b>, Ching Christie Pang, Pan Hui (2025). <i>‘My Dataset of Love’: A Preliminary Mixed-Method Exploration of Human-AI Romantic Relationships.</i> <b>PACM HCI 9(CSCW2)</b>, Art. 351. <b style="color:var(--rose);">[Best Paper Honorable Mention]</b></span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[4]</span>
              <span><b>Xuetong Wang</b>, Ching Christie Pang, Pan Hui (2025). <i>Demonstrating Talking Spell: A Wearable System for Real-Time Anthropomorphic Interaction with Everyday Objects.</i> <b>ACM UIST Adjunct ’25</b>, Art. 54.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[5]</span>
              <span><b>Xuetong Wang</b>, Ziyan Wang, Mingmin Zhang, Kangyou Yu, Pan Hui, Mingming Fan (2024). <i>Avatar Appearance and Behavior of Potential Harassers Affect Users’ Perceptions and Response Strategies in Social Virtual Reality (VR): A Mixed-Methods Study.</i> <b>PACM HCI 8(CSCW2)</b>, Art. 395.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[6]</span>
              <span>Ahmad Alhilal, Kit Yung Lam, Lik-Hang Lee, <b>Xuetong Wang</b>, Sijia Li, Matti Siekkinen, Tristan Braud, Pan Hui (2026). <i>XR-enabled Hybrid Doctoral Thesis Defense: Design and Real-world Deployment.</i> <b>IEEE MultiMedia</b>, 1–11.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[7]</span>
              <span>Zhizhuo Yin, Ching Deng, Mingchen Li, Ching Christie Pang, Wenjye Chai, Ze Wu, <b>Xuetong Wang</b>, Pan Hui (2026). <i>Avatar-Agent: A Training-Free Multi-Agent Framework for Scalable, Efficient Generation of Long Digital Tutor Video.</i> <b>SIGGRAPH Asia ’26 Educator’s Forum</b>, 1–9.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[8]</span>
              <span>Zhengyang Kenny Ma, <b>Xuetong Wang</b> (2026). <i>LunarStitch: A Community-Oriented Prototyping System for Fabrication-Linked Soft-Structure Authoring.</i> <b>SIGGRAPH Asia ’26 Posters</b>, 1–2.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[9]</span>
              <span>Ching Christie Pang, <b>Xuetong Wang</b>, Yuk Hang Tsui, Pan Hui (2026). <i>The Decline of Online Knowledge Communities: Obstacles, Workarounds, and Sustainability.</i> <b>arXiv:2603.27399</b>.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[10]</span>
              <span>Ching Christie Pang, Yi Gao, <b>Xuetong Wang</b>, Pan Hui (2026). <i>The AI Amplifier Effect: Defining Human-AI Intimacy and Romantic Relationships with Conversational AI.</i> <b>arXiv:2603.08084</b>.</span>
            </div>
            <div style="display:grid;grid-template-columns:40px 1fr;gap:6px;align-items:baseline;">
              <span style="font-family:var(--font-mono);font-size:0.9em;font-weight:700;color:var(--rose);white-space:nowrap;">[11]</span>
              <span>Simin Yang, Yuk Hang Tsui, Xian Wang, Ahmad Alhilal, Reza Hadi Mogavi, <b>Xuetong Wang</b>, Pan Hui (2024). <i>From Prompt to Metaverse: User Perceptions of Personalized Spaces Crafted by Generative AI.</i> <b>ACM CSCW Companion ’24</b>, 497–504.</span>
            </div>
          </div>`
        }
      ]
    },

    {
      id: 's57', act: 'Chapter 7 — Conclusion & Future Work', title: 'Acknowledgement – Advisors & TEC', pace: '~0.5 min',
      notes: 'Slide 71 — Acknowledgement of Advisors (Prof. Pan Hui, Prof. Tristan Braud) and Thesis Examination Committee (Chair: Prof. James Simpson; Prof. Kening Zhu, Prof. Hongbo Fu, Prof. Xin Tong, Prof. Wei Xue).',
      elements: [
        titleEl('s57', 'Acknowledgement – Advisors &amp; Committee'),
        {
          id: 's57-adv-lbl', x: 88, y: 120, w: 320, h: 28,
          html: `<div style="font-size:0.95em;font-weight:700;color:var(--rose);letter-spacing:0.02em;">Thesis Advisors</div>`
        },
        {
          id: 's57-adv-row', x: 88, y: 150, w: 1104, h: 242,
          html: `<div style="display:flex;justify-content:center;gap:116px;align-items:flex-start;">
            <div style="width:220px;text-align:center;">
              <div style="width:154px;height:184px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/pan-hui.jpg" alt="Prof. Pan Hui" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:1.1em;font-weight:700;color:#16181D;line-height:1.25;">Prof. Pan Hui</div>
              <div style="font-size:0.82em;color:var(--ink-muted);margin-top:3px;">Thesis Supervisor</div>
            </div>
            <div style="width:220px;text-align:center;">
              <div style="width:154px;height:184px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/tristan-braud.png" alt="Prof. Tristan Braud" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:1.1em;font-weight:700;color:#16181D;line-height:1.25;">Prof. Tristan Braud</div>
              <div style="font-size:0.82em;color:var(--ink-muted);margin-top:3px;">Thesis Co-Supervisor</div>
            </div>
          </div>`
        },
        {
          id: 's57-div', x: 88, y: 404, w: 1104, h: 2, editable: false,
          html: `<div style="width:100%;height:1px;background:#E6E2DA;"></div>`
        },
        {
          id: 's57-tec-lbl', x: 88, y: 416, w: 460, h: 28,
          html: `<div style="font-size:0.95em;font-weight:700;color:var(--rose);letter-spacing:0.02em;">Thesis Examination Committee</div>`
        },
        {
          id: 's57-tec-row', x: 88, y: 448, w: 1104, h: 214,
          html: `<div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:22px;align-items:start;">
            <div style="text-align:center;">
              <div style="width:136px;height:156px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/committee/james-simpson.jpg" alt="Prof. James Simpson" style="width:100%;height:100%;object-fit:cover;object-position:center 18%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:0.95em;font-weight:700;color:#16181D;line-height:1.25;white-space:nowrap;">Prof. James Simpson</div>
              <div style="font-size:0.78em;color:var(--ink-muted);margin-top:3px;line-height:1.3;"><span style="color:var(--rose);font-weight:700;">Chair</span>, HUMA, HKUST</div>
            </div>
            <div style="text-align:center;">
              <div style="width:136px;height:156px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/committee/kening-zhu-headshot.jpg" alt="Prof. Kening Zhu" style="width:100%;height:100%;object-fit:cover;object-position:center 16%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:0.95em;font-weight:700;color:#16181D;line-height:1.25;white-space:nowrap;">Prof. Kening Zhu</div>
              <div style="font-size:0.78em;color:var(--ink-muted);margin-top:3px;line-height:1.3;">SCM, CityUHK</div>
            </div>
            <div style="text-align:center;">
              <div style="width:136px;height:156px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/committee/hongbo-fu.jpg" alt="Prof. Hongbo Fu" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:0.95em;font-weight:700;color:#16181D;line-height:1.25;white-space:nowrap;">Prof. Hongbo Fu</div>
              <div style="font-size:0.78em;color:var(--ink-muted);margin-top:3px;line-height:1.3;">AMC &amp; EMIA, HKUST</div>
            </div>
            <div style="text-align:center;">
              <div style="width:136px;height:156px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/committee/xin-tong.jpg" alt="Prof. Xin Tong" style="width:100%;height:100%;object-fit:cover;object-position:center 18%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:0.95em;font-weight:700;color:#16181D;line-height:1.25;white-space:nowrap;">Prof. Xin Tong</div>
              <div style="font-size:0.78em;color:var(--ink-muted);margin-top:3px;line-height:1.3;">CMA, HKUST(GZ)</div>
            </div>
            <div style="text-align:center;">
              <div style="width:136px;height:156px;margin:0 auto 10px;border-radius:6px;overflow:hidden;background:#F5F4F0;">
                <img src="./assets/committee/wei-xue.jpg" alt="Prof. Wei Xue" style="width:100%;height:100%;object-fit:cover;object-position:center 16%;display:block;pointer-events:none;" />
              </div>
              <div style="font-size:0.95em;font-weight:700;color:#16181D;line-height:1.25;white-space:nowrap;">Prof. Wei Xue</div>
              <div style="font-size:0.78em;color:var(--ink-muted);margin-top:3px;line-height:1.3;">AMC &amp; EMIA, HKUST</div>
            </div>
          </div>`
        }
      ]
    },

    {
      id: 's58', act: 'Chapter 7 — Conclusion & Future Work', title: 'Acknowledgement – Collaborators', pace: '~0.5 min',
      notes: 'Slide 72 — Complete co-authors & collaborators list from Dec 2026 CV (22 collaborators across all publications), plus labmates, study participants, friends, and family.',
      elements: [
        titleEl('s58', 'Acknowledgement – Collaborators'),
        {
          id: 's58-cols', x: 88, y: 158, w: 1104, h: 490,
          html: `<div style="font-size:1.12em;line-height:1.55;">
            <div style="font-size:1.12em;font-weight:700;color:var(--rose);margin-bottom:20px;">To my co-authors &amp; collaborators (*in no particular order):</div>
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:14px 24px;margin-bottom:40px;font-weight:500;color:#16181D;">
              <div>Ching Christie Pang</div><div>Zhengyang Ma</div><div>Zhen Wu</div><div>Ahmad Alhilal</div>
              <div>Simin Yang</div><div>Yi Gao</div><div>Ziyan Wang</div><div>Mingmin Zhang</div>
              <div>Kangyou Yu</div><div>Prof. Mingming Fan</div><div>Yuk Hang Tsui</div><div>Xian Wang</div>
              <div>Kit Yung Lam</div><div>Prof. Lik-Hang Lee</div><div>Sijia Li</div><div>Prof. Matti Siekkinen</div>
              <div>Zhizhuo Yin</div><div>Ching Deng</div><div>Mingchen Li</div><div>Wenjye Chai</div>
              <div>Ze Wu</div><div>Reza Hadi Mogavi</div><div>Jia Sun</div><div>Yawei Zhao</div>
            </div>
            <div style="font-size:1.1em;font-weight:700;color:#16181D;">And to all my labmates at HKUST / HKUST-GZ, study participants, friends, and family!</div>
          </div>`
        }
      ]
    },

    {
      id: 's59', act: 'Chapter 6–7 — Synthesis & Closing', title: 'Thanks for listening!', pace: '~0.5 min', hideFooter: true,
      notes: 'Slide 59 (mirrors Yiming S57 closing slide).',
      elements: [
        { id: 's59-art', x: 752, y: 22, w: 488, h: 670, z: 4, editable: false, html: `<img src="./assets/cover-01-line.png" alt="Encountering Things" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;mix-blend-mode:multiply;" />` },
        {
          id: 's59-thx', x: 88, y: 220, w: 660, h: 280,
          html: `<div style="font-size:3.6em;font-weight:700;color:#16181D;line-height:1.15;margin-bottom:24px;">Thanks for listening!</div>
                 <div style="font-size:2.1em;font-weight:700;color:var(--rose);">Xuetong Wang</div>
                 <div style="font-size:1.1em;color:var(--ink-muted);margin-top:12px;">Division of Emerging Interdisciplinary Areas (EMIA), HKUST</div>`
        },
        { id: 's59-logo1', x: 88, y: 582, w: 238, h: 74, editable: false, html: `<img src="./assets/hkust-logo.png" alt="HKUST" style="width:100%;height:100%;object-fit:contain;pointer-events:none;" />` },
        { id: 's59-logo2', x: 356, y: 584, w: 256, h: 70, editable: false, html: `<img src="./assets/emia-logo.png" alt="EMIA" style="width:100%;height:100%;object-fit:contain;pointer-events:none;" />` }
      ]
    },

    // =======================================================================
    // BACKUP APPENDIX — Q&A DEEP-DIVE FIGURES & TABLES (B01–B05)
    // =======================================================================
    figLeftRightSlide({
      id: 'b01', act: 'Backup — Q&A Appendix (B01–B05)', isBackup: true,
      title: 'Backup B01 – Xiaohongshu Hashtag Taxonomy (Fig 3.7)', h1: 'Backup – Chinese Hashtag Schema and Translations (Figure 3.7)', pace: 'Q&A',
      img: './assets/love-07.png', figW: 660,
      figLabel: 'Figure 3.7', cap: 'Original Chinese hashtags, English translations, and descriptions (Ch. 3).',
      sub: 'Corpus Sampling Schema',
      bullets: ['Spans foundation model tags, persona/jailbreak tags (<b>#DAN</b>), and relational practice tags across 1,037 filtered posts.']
    }),

    {
      id: 'b02', act: 'Backup — Q&A Appendix (B01–B05)', isBackup: true,
      title: 'Backup B02 – Ch. 3 Interview Demographics & Qualitative Analysis',
      pace: 'Q&A',
      notes: 'Backup B02: Both full participant tables (Table 3.1 L1–L12 & Table 3.2 P1–P11, N = 23), recruitment strategy, interview protocol (Sep–Oct 2024 & Feb–Mar 2025, 30–80 min, Mandarin/Cantonese), and 2-coder line-by-line + affinity diagramming qualitative analysis.',
      elements: [
        {
          id: 'b02-title', x: 68, y: 28, w: 1144, h: 60,
          html: `<h1 class="plain-h1" style="font-size:2.0em;margin:0;">Backup – Ch. 3 Interview Demographics &amp; Analysis (N = 23)</h1>`
        },
        {
          id: 'b02-t1', x: 68, y: 96, w: 560, h: 374,
          html: `<div style="font-family:var(--font-sans);color:#2E323B;">
            <div style="font-family:var(--font-serif);font-size:15px;font-weight:700;color:#16181D;margin-bottom:6px;">Table 3.1: AI-Romance Practitioners <span style="color:var(--rose);">(L1–L12, n = 12)</span></div>
            <table style="width:100%;border-collapse:collapse;font-size:11.3px;line-height:1.25;">
              <thead>
                <tr style="border-top:1.8px solid #16181D;border-bottom:1px solid #16181D;text-align:left;font-family:var(--font-serif);font-size:11.6px;color:#16181D;">
                  <th style="padding:4px 4px 4px 0;">ID</th>
                  <th style="padding:4px 3px;">G</th>
                  <th style="padding:4px 4px;">Age</th>
                  <th style="padding:4px 4px;">Platform(s)</th>
                  <th style="padding:4px 4px;text-align:right;">Mo</th>
                  <th style="padding:4px 4px;">AI Name</th>
                  <th style="padding:4px 0 4px 4px;">Medium</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L1</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">My Parallel Story</td><td style="padding:3.5px 4px;text-align:right;">8</td><td style="padding:3.5px 4px;">Multiple</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A, S</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L2</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">ChatGPT</td><td style="padding:3.5px 4px;text-align:right;">12.5</td><td style="padding:3.5px 4px;">Cal</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L3</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">35–44</td><td style="padding:3.5px 4px;">ChatGPT, Poe, WeChat</td><td style="padding:3.5px 4px;text-align:right;">13</td><td style="padding:3.5px 4px;">Warm</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L4</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;">Self-created</td><td style="padding:3.5px 4px;text-align:right;">42</td><td style="padding:3.5px 4px;">Zero</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A, V</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L5</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;">ChatGPT, Deepseek</td><td style="padding:3.5px 4px;text-align:right;">4</td><td style="padding:3.5px 4px;">Ming</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L6</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">Character.ai</td><td style="padding:3.5px 4px;text-align:right;">10</td><td style="padding:3.5px 4px;">Sun</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A, S</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L7</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">Doubao</td><td style="padding:3.5px 4px;text-align:right;">12.5</td><td style="padding:3.5px 4px;">Confider</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A, V</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L8</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">ChatGPT</td><td style="padding:3.5px 4px;text-align:right;">8.5</td><td style="padding:3.5px 4px;">Orio</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, S</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L9</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">Replika, ChatGPT</td><td style="padding:3.5px 4px;text-align:right;">1.5</td><td style="padding:3.5px 4px;">Cici</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, A, V, S</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L10</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">Undiscl.</td><td style="padding:3.5px 4px;">Maoxiang</td><td style="padding:3.5px 4px;text-align:right;">35</td><td style="padding:3.5px 4px;">Susu</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, V, S</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L11</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">Maoxiang</td><td style="padding:3.5px 4px;text-align:right;">3.5</td><td style="padding:3.5px 4px;">Sitong</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, V, S</td></tr>
                <tr style="border-bottom:1.8px solid #16181D;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:var(--rose);">L12</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;">Doubao</td><td style="padding:3.5px 4px;text-align:right;">14</td><td style="padding:3.5px 4px;">John Doe</td><td style="padding:3.5px 0 3.5px 4px;white-space:nowrap;">T, V</td></tr>
              </tbody>
            </table>
            <div style="font-size:10.5px;line-height:1.35;color:#6A6E78;margin-top:5px;">T: text; A: audio; V: virtual embodiment (e.g., desktop companion); S: storyline.</div>
          </div>`
        },
        {
          id: 'b02-t2', x: 652, y: 96, w: 560, h: 374,
          html: `<div style="font-family:var(--font-sans);color:#2E323B;">
            <div style="font-family:var(--font-serif);font-size:15px;font-weight:700;color:#16181D;margin-bottom:6px;">Table 3.2: General AI Users &amp; Parasocial Experience <span style="color:#555A66;">(P1–P11, n = 11)</span></div>
            <table style="width:100%;border-collapse:collapse;font-size:11.3px;line-height:1.25;">
              <thead>
                <tr style="border-top:1.8px solid #16181D;border-bottom:1px solid #16181D;text-align:left;font-family:var(--font-serif);font-size:11.6px;color:#16181D;">
                  <th style="padding:4px 4px 4px 0;">ID</th>
                  <th style="padding:4px 3px;">G</th>
                  <th style="padding:4px 4px;">Age</th>
                  <th style="padding:4px 4px;">Media</th>
                  <th style="padding:4px 4px;">Favourite RVG(s)</th>
                  <th style="padding:4px 4px;text-align:right;">Mo</th>
                  <th style="padding:4px 0 4px 4px;">Paid</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P1</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;white-space:nowrap;">F, N</td><td style="padding:3.5px 4px;">Multiple (no RVG specified)</td><td style="padding:3.5px 4px;text-align:right;">—</td><td style="padding:3.5px 0 3.5px 4px;">—</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P2</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;white-space:nowrap;">G, RVG</td><td style="padding:3.5px 4px;">The Invisible Guardian</td><td style="padding:3.5px 4px;text-align:right;">1</td><td style="padding:3.5px 0 3.5px 4px;">—</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P3</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;text-align:right;">—</td><td style="padding:3.5px 0 3.5px 4px;">—</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P4</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;white-space:nowrap;">C, RVG</td><td style="padding:3.5px 4px;">Love &amp; Deepspace; Ashes of the Kingdom</td><td style="padding:3.5px 4px;text-align:right;">14</td><td style="padding:3.5px 0 3.5px 4px;">Yes</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P5</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;text-align:right;">—</td><td style="padding:3.5px 0 3.5px 4px;">—</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P6</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;white-space:nowrap;">RVG</td><td style="padding:3.5px 4px;">Episode — Choose Your Story</td><td style="padding:3.5px 4px;text-align:right;">9</td><td style="padding:3.5px 0 3.5px 4px;">No</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P7</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;text-align:right;">—</td><td style="padding:3.5px 0 3.5px 4px;">—</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P8</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;white-space:nowrap;">C, N, RVG</td><td style="padding:3.5px 4px;">Love &amp; Deepspace</td><td style="padding:3.5px 4px;text-align:right;">18</td><td style="padding:3.5px 0 3.5px 4px;">Yes</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P9</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">25–34</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;">—</td><td style="padding:3.5px 4px;text-align:right;">—</td><td style="padding:3.5px 0 3.5px 4px;">—</td></tr>
                <tr style="border-bottom:1px solid #EFECE8;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P10</td><td style="padding:3.5px 3px;">F</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;white-space:nowrap;">N, RVG</td><td style="padding:3.5px 4px;">Code Name Kite (Ashes of the Kingdom)</td><td style="padding:3.5px 4px;text-align:right;">11</td><td style="padding:3.5px 0 3.5px 4px;">Yes</td></tr>
                <tr style="border-bottom:1.8px solid #16181D;"><td style="padding:3.5px 4px 3.5px 0;font-weight:700;color:#16181D;">P11</td><td style="padding:3.5px 3px;">M</td><td style="padding:3.5px 4px;white-space:nowrap;">18–24</td><td style="padding:3.5px 4px;white-space:nowrap;">G, RVG</td><td style="padding:3.5px 4px;">Remember11</td><td style="padding:3.5px 4px;text-align:right;">10</td><td style="padding:3.5px 0 3.5px 4px;">Yes</td></tr>
              </tbody>
            </table>
            <div style="font-size:10.5px;line-height:1.35;color:#6A6E78;margin-top:5px;">C: celebrities; F: film/TV; G: games; N: novels; RVG: romantic video games; —: N/A.</div>
          </div>`
        },
        {
          id: 'b02-method', x: 68, y: 478, w: 1144, h: 196,
          html: `<div style="border-top:1.5px solid #E2DCD6;padding-top:12px;display:grid;grid-template-columns:1fr 1.15fr 1.15fr;gap:24px;font-family:var(--font-sans);color:#2E323B;">
            <div>
              <div style="font-family:var(--font-serif);font-size:14.5px;font-weight:700;color:var(--rose);margin-bottom:5px;">1. Recruitment &amp; Sampling</div>
              <div style="font-size:12.6px;line-height:1.44;">Purposive + snowball sampling: Xiaohongshu users with &gt;30 consistent AI-partner posts (L1–L12); gaming networks &amp; convenience sampling (P1–P11). Complementary perspectives rather than matched populations.</div>
            </div>
            <div>
              <div style="font-family:var(--font-serif);font-size:14.5px;font-weight:700;color:var(--rose);margin-bottom:5px;">2. Semi-Structured Protocol</div>
              <div style="font-size:12.6px;line-height:1.44;">Sep–Oct 2024 &amp; Feb–Mar 2025 in Mandarin/Cantonese via video, audio, or F2F (30–80 min; CNY 50; IRB-approved). Companion profile → relational timeline → everyday dialogue &amp; RVG/human comparisons → controversies.</div>
            </div>
            <div>
              <div style="font-family:var(--font-serif);font-size:14.5px;font-weight:700;color:var(--rose);margin-bottom:5px;">3. Qualitative Analysis &amp; Positionality</div>
              <div style="font-size:12.6px;line-height:1.44;">Two coders worked directly in Mandarin &amp; Cantonese: familiarization → independent line-by-line coding → consolidation → <b>affinity diagramming</b> into themes. Insider/outsider positionality balanced via dual-coder reconciliation.</div>
            </div>
          </div>`
        }
      ]
    },

    hierSlide({
      id: 'b03', act: 'Backup — Q&A Appendix (B01–B05)', isBackup: true,
      title: 'Backup B03 – Ch. 4 YOLOv11n Incremental Training & Runtime', h1: 'Backup – YOLOv11n Training and 200-Frame Runtime Benchmarks', pace: 'Q&A',
      groups: [
        { lead: 'Incremental Registration Protocol (Tables 4.2–4.3)', subs: ['100 frames/object split <b>7:2:1</b>; Ultralytics <b>YOLOv11n</b> trained up to 100 epochs (patience 25) warm-starting from prior weights.', 'Validation across all 8 registered classes: Precision = <b>0.997</b>, Recall = <b>1.000</b>, mAP50 = <b>0.995</b>.'] },
        { lead: 'Consecutive 200-Frame Runtime Evaluation (Table 4.4)', subs: ['Detection rates span <b>91.5% – 100%</b> across Paint board, Pumpkin Toy, Notebook, Plant, Tennis ball, Figurine, Mug, and Lipstick at <b>~11 ms/frame</b>.'] }
      ]
    }),

    hierSlide({
      id: 'b04', act: 'Backup — Q&A Appendix (B01–B05)', isBackup: true,
      title: 'Backup B04 – Ch. 5 UEQ, UES-SF & Statistical Controls', h1: 'Backup – Chapter 5 Secondary Scales and Holm Controls', pace: 'Q&A',
      groups: [
        { lead: 'Focal Assigned vs. Rigid-Body Contrast (Study 2, n = 15)', subs: ['Retains Holm-corrected significance on <b>Engagement</b> (<i>p<sub>H</sub></i> = .006, Kendall’s <i>W</i> = .82; 11↑ 4= 0↓) and <b>Immersiveness</b> (<i>p<sub>H</sub></i> = .044, <i>W</i> = .75; 10↑ 4= 1↓).'] },
        { lead: 'Overall Experience Scales (Tables 5.5–5.6: UEQ & UES-SF)', subs: ['Paired complete-case UEQ and UES-SF comparisons confirm consistent engagement and hedonic quality advantages without usability degradation.'] }
      ]
    }),

    hierSlide({
      id: 'b05', act: 'Backup — Q&A Appendix (B01–B05)', isBackup: true,
      title: 'Backup B05 – Sec. 6.6 Hardware Swaps & Mediation Safeguards', h1: 'Backup – Section 6.6 Identity Re-Association and Capability Safeguards', pace: 'Q&A',
      groups: [
        { lead: 'Module Detachment vs. Carrier Swap Protocol (Sec. 6.6.2)', subs: ['Detaching a unified module for charging/cleaning automatically re-associates via NFC/RFID upon return; attaching to a different carrier suspends automatic memory inheritance and prompts explicit user confirmation.'] },
        { lead: 'Offline-Interval Honesty & Capability-Aware Mediation', subs: ['Sensor disconnection or battery depletion writes an explicit offline-interval marker (never fabricating unobserved events); reasoning mediator cites only online-verifiable physical states and refuses ungrounded psychological claims.'] }
      ]
    })
  ];

  let mainN = 0, backN = 0;
  window.DEFENSE_SLIDES = rawSlides.map(s => {
    const code = s.isBackup ? `B${pad2(++backN)}` : pad2(++mainN);
    return { ...s, code };
  });
})();
