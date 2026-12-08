(function () {
  let lang = localStorage.getItem('twf_lang') || (new URLSearchParams(window.location.search).get('lang') === 'es' ? 'es' : 'en');
  let activeTrackIdx = 0;

  const STORM_STEPS = [
    {
      h: "0h", bat: "100% (13.0 MWh)",
      en: {
        title: "Hour 0: Storm Front Hits Maverick County",
        bad: "Violent 4-second power flicker hits Eagle Pass homes as ERCOT grid frequency collapses.",
        good: "0.011-second micro-flicker (10x faster than a blink). Hospital, 911, water pumps & all EPISD school resilience hubs stay 72°F warm & powered."
      },
      es: {
        title: "Hora 0: Frente de Tormenta Golpea el Condado de Maverick",
        bad: "Violento parpadeo de 4 segundos golpea hogares en Eagle Pass al colapsar la frecuencia de ERCOT.",
        good: "Micro-cambio de 0.011 segundos (10x más rápido que un parpadeo). Hospital, 911, bombas de agua y todos los planteles de EPISD siguen a 72°F y con energía."
      }
    },
    {
      h: "12h", bat: "88% (11.4 MWh)",
      en: {
        title: "Hour 12: Sub-Freezing Night & Grid Blackout",
        bad: "Rolling blackouts turn into total darkness. Unheated pipes burst and families huddle in freezing cars.",
        good: "Sealed 24-inch flood-elevated LFP batteries carry full critical load silently at 72°F while freeze-armor heat trace protects Water Works."
      },
      es: {
        title: "Hora 12: Noche Helada y Apagón Total",
        bad: "Los apagones rotativos se vuelven oscuridad total. Tuberías se revientan y familias se refugian en autos helados.",
        good: "Baterías LFP selladas y elevadas 24 pulgadas sostienen la carga crítica a 72°F mientras el blindaje térmico protege la planta de agua."
      }
    },
    {
      h: "24h", bat: "76% -> 92% Recharge",
      en: {
        title: "Hour 24: Cloudy Daylight Solar Recharge",
        bad: "Boil-water notices hit Eagle Pass as booster pump stations lose pressure without backup power.",
        good: "21,710+ bifacial panels harvest diffused daylight through clouds—recharging LFP batteries while keeping water pressure at 100%."
      },
      es: {
        title: "Hora 24: Recarga Solar Diurna Bajo Nubes",
        bad: "Alertas de hervir agua golpean Eagle Pass al caer la presión en bombas sin respaldo.",
        good: "21,710+ paneles captan luz difusa entre nubes, recargando baterías LFP mientras mantienen la presión del agua al 100%."
      }
    },
    {
      h: "48h", bat: "20% -> Generator Assist",
      en: {
        title: "Hour 48: Fuel Shortages & Frozen Roads",
        bad: "Icy highways block diesel trucks. Standalone generators run dry and shut down across South Texas.",
        good: "At 20% battery, existing backup generators kick in cleanly to top off LFP banks—stretching local fuel reserves 5x longer."
      },
      es: {
        title: "Hora 48: Escasez de Combustible y Carreteras Congeladas",
        bad: "Carreteras heladas bloquean pipas de diésel. Generadores aislados se quedan sin combustible y se apagan.",
        good: "Al 20% de batería, los generadores existentes arrancan solo para recargar bancos LFP, multiplicando 5x la duración del diésel."
      }
    },
    {
      h: "72h", bat: "84% (Grid Restored)",
      en: {
        title: "Hour 72: Storm Clears — Zero Lives Lost to Cold",
        bad: "Days of structural damage, burst plumbing, and crippling recovery bills leave families behind for years.",
        good: "Seamless 0.011s reconnection to ERCOT. Zero pipe bursts at critical hubs, zero campus shutdowns across EPISD, and $0.00 local tax increase."
      },
      es: {
        title: "Hora 72: Pasa la Tormenta — Cero Pérdidas por el Frío",
        bad: "Días de daños, tuberías rotas y cuentas impagables dejan atrás a las familias por años.",
        good: "Reconexión perfecta de 0.011s a ERCOT. Cero tuberías rotas en nodos críticos, cero cierres en planteles de EPISD y $0.00 aumento de impuestos."
      }
    }
  ];

  function applyLanguage() {
    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = el.getAttribute('data-' + lang);
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active-lang', btn.dataset.lang === lang);
    });
    localStorage.setItem('twf_lang', lang);
    renderStormStep(document.getElementById('storm-slider')?.value || 0);
    renderTrackTabs();
    renderActiveTrack();
  }

  function renderStormStep(idx) {
    const step = STORM_STEPS[Number(idx)] || STORM_STEPS[0];
    const data = step[lang];
    const titleEl = document.getElementById('storm-title');
    const batEl = document.getElementById('storm-bat');
    const badEl = document.getElementById('storm-bad-text');
    const goodEl = document.getElementById('storm-good-text');
    if (titleEl) titleEl.textContent = data.title;
    if (batEl) batEl.textContent = (lang === 'es' ? 'Batería: ' : 'Battery: ') + step.bat + ' • 72°F';
    if (badEl) badEl.textContent = data.bad;
    if (goodEl) goodEl.textContent = data.good;
  }

  function updateBillCalc(val) {
    const bill = Number(val) || 240;
    const newBill = bill <= 80 ? 0 : Math.min(15, Math.round(bill * 0.05));
    const annualSaved = Math.max(0, (bill - newBill) * 12);
    const curEl = document.getElementById('bill-current');
    const newEl = document.getElementById('bill-new');
    const savEl = document.getElementById('bill-saved');
    if (curEl) curEl.textContent = '$' + bill + ' / mo';
    if (newEl) newEl.textContent = '$' + newBill + '/mo';
    if (savEl) savEl.textContent = '$' + annualSaved.toLocaleString() + '/yr';
  }

  function renderTrackTabs() {
    const wrap = document.getElementById('track-tabs');
    if (!wrap || !Array.isArray(window.TWF_TRACKS) || !window.TWF_TRACKS.length) {
      if (wrap) wrap.innerHTML = '<p style="padding:20px;text-align:center;color:#fff;">Loading infrastructure tracks...</p>';
      return;
    }
    wrap.innerHTML = window.TWF_TRACKS.map((t, i) => `
      <button type="button" class="track-tab ${t.isWater ? 'water-tab' : ''} ${i === activeTrackIdx ? 'active' : ''}" data-idx="${i}">
        <span class="track-num">${t.num}</span>
        <span class="track-name">${t.name[lang] || t.name.en}</span>
      </button>
    `).join('');

    wrap.querySelectorAll('.track-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTrackIdx = Number(btn.dataset.idx);
        renderTrackTabs();
        renderActiveTrack();
      });
    });
  }

  function renderActiveTrack() {
    const panel = document.getElementById('track-panel');
    if (!panel || !Array.isArray(window.TWF_TRACKS) || !window.TWF_TRACKS.length) return;
    const t = window.TWF_TRACKS[activeTrackIdx] || window.TWF_TRACKS[0];
    const labels = lang === 'es'
      ? { how: 'Cómo Funciona (Ingeniería)', why: 'Por Qué Funciona (Matemática y Subsidios)', helps: 'Cómo Ayuda Hoy a Eagle Pass', legacy: 'Para las Generaciones que Vienen' }
      : { how: 'How It Works (Engineering)', why: 'Why It Works (Grant & BCR > 1.0 Math)', helps: 'How It Helps Eagle Pass Right Now', legacy: 'For Generations to Come' };

    panel.innerHTML = `
      <span class="hub-link-badge ${t.isWater ? 'water' : ''}">${t.hubLink[lang] || t.hubLink.en}</span>
      <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:4px;">${t.num}: ${t.name[lang] || t.name.en}</h3>
      <div class="telemetry-grid">
        ${t.telemetry.map(m => `
          <div class="tele-box">
            <span class="tele-lbl">${m.label[lang] || m.label.en}</span>
            <div class="tele-val ${t.isWater ? 'water' : ''}">${m.value}</div>
            <div class="tele-bar-bg" style="margin-top:8px;">
              <div class="tele-bar-fill ${t.isWater ? 'water' : ''}" style="width:${m.pct}%"></div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="detail-blocks">
        <div class="detail-item"><h4>${labels.how}</h4><p>${t.how[lang] || t.how.en}</p></div>
        <div class="detail-item"><h4>${labels.why}</h4><p>${t.why[lang] || t.why.en}</p></div>
        <div class="detail-item"><h4>${labels.helps}</h4><p>${t.helps[lang] || t.helps.en}</p></div>
        <div class="detail-item legacy"><h4>${labels.legacy}</h4><p>${t.legacy[lang] || t.legacy.en}</p></div>
      </div>
    `;
  }

  function initSliders() {
    document.querySelectorAll('.ba-card').forEach(card => {
      const wrap = card.querySelector('.ba-wrap');
      const beforeImg = card.querySelector('.ba-before');
      const line = card.querySelector('.ba-line');
      const knob = card.querySelector('.ba-knob');
      if (!wrap || !beforeImg) return;
      const setPos = (pct) => {
        const clamped = Math.max(0, Math.min(100, pct));
        beforeImg.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
        if (line) line.style.left = clamped + '%';
        if (knob) knob.style.left = clamped + '%';
      };
      const onMove = (clientX) => {
        const rect = wrap.getBoundingClientRect();
        setPos(((clientX - rect.left) / rect.width) * 100);
      };
      let dragging = false;
      wrap.addEventListener('pointerdown', (e) => { dragging = true; onMove(e.clientX); });
      window.addEventListener('pointermove', (e) => { if (dragging) onMove(e.clientX); });
      window.addEventListener('pointerup', () => { dragging = false; });
      card.querySelectorAll('.ba-quick').forEach(btn => {
        btn.addEventListener('click', () => setPos(Number(btn.dataset.pos)));
      });
    });
  }

  function initNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-pills a.pill-btn');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
    const sections = Array.from(navLinks).map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 140;
      sections.forEach((sec, idx) => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
          navLinks.forEach(l => l.classList.remove('active'));
          if (navLinks[idx]) navLinks[idx].classList.add('active');
        }
      });
    }, { passive: true });
  }

  function initControls() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        lang = btn.dataset.lang;
        applyLanguage();
      });
    });

    const stormSlider = document.getElementById('storm-slider');
    if (stormSlider) {
      stormSlider.addEventListener('input', (e) => renderStormStep(e.target.value));
    }

    const billSlider = document.getElementById('bill-slider');
    if (billSlider) {
      billSlider.addEventListener('input', (e) => updateBillCalc(e.target.value));
      updateBillCalc(billSlider.value);
    }
  }

  function init() {
    initControls();
    applyLanguage();
    initSliders();
    initNavHighlight();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
