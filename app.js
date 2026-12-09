// --- Application State ---
const state = {
  lang: 'en',
  activeTab: 'overview',
  safetyFilter: 'All',
  safetySearch: '',
  engineeringApproach: 'systemic',
  hubCount: 5,
  hubPriority: 'water_schools',
  escrowStep: 0,
  visionLogs: [
    {
      id: 'vl-1',
      location: 'FM 1021 / Industrial Park Corridor',
      category: 'Road & Work-Zone Safety',
      note: 'Needs clearer night lighting, turn-lane markings, and strict work-zone barrier spacing during utility work.',
      votes: 14,
      status: 'Data Audit Queued'
    },
    {
      id: 'vl-2',
      location: 'MCWCID #1 Canal Crossings & School Routes',
      category: 'Public Land & Safety',
      note: 'Coordinate canal maintenance access with safe pedestrian crossings near nearby school zones.',
      votes: 11,
      status: 'Interlocal Review'
    },
    {
      id: 'vl-3',
      location: 'Colonias & Rural County Roads',
      category: 'Grant Priority (EJScreen)',
      note: 'Include underserved rural corridors in TxDOT CRIS & EPA EJScreen grant scoring packages.',
      votes: 19,
      status: 'Grant Package Ready'
    }
  ],
  partnerSubmissions: []
};

try {
  const savedLogs = localStorage.getItem('twf_vision_logs');
  if (savedLogs) {
    const parsed = JSON.parse(savedLogs);
    if (Array.isArray(parsed) && parsed.length > 0) {
      state.visionLogs = parsed;
    }
  }
} catch (e) {
  // Ignore storage errors in restricted environments
}

let activeCharts = [];
function destroyCharts() {
  activeCharts.forEach(c => {
    try { c.destroy(); } catch (e) {}
  });
  activeCharts = [];
}

// --- Grounded Domain Datasets ---
const safetyDataSources = [
  { name: 'TxDOT CRIS (Crash Records Information System)', category: 'Crash & Enforcement', role: 'Identifies fatal and serious injury crash types (run-off-road, head-on, pedestrian) vs. statewide averages.', grantUse: 'Primary proof for state & federal road safety grants' },
  { name: 'NHTSA FARS & Traffic Violations', category: 'Crash & Enforcement', role: 'Tracks fatal crash patterns and high-risk enforcement corridors across Maverick County.', grantUse: 'Supports targeted enforcement & engineering fixes' },
  { name: '911 Dispatch & National EMS Dashboard', category: 'Emergency Response', role: 'Shows real emergency response times and high-call intersections.', grantUse: 'Validates high-priority response bottlenecks' },
  { name: 'Hospital Trauma Data', category: 'Emergency Response', role: 'Captures injury severity missed by standard roadside reports.', grantUse: 'Strengthens severity weighting in grant scoring' },
  { name: 'US Census & American Community Survey (ACS)', category: 'Community & Equity', role: 'Maps household income, commuter patterns, and population density.', grantUse: 'Demonstrates local economic need without tax hikes' },
  { name: 'EPA EJScreen Mapping Tool', category: 'Community & Equity', role: 'Documents environmental and infrastructure gaps in underserved rural and border colonias.', grantUse: 'Directly boosts federal grant scoring priority' },
  { name: 'Roadway Inventory, Maintenance Logs & Public Input', category: 'Operations', role: 'Pairs pavement/lighting condition logs with firsthand resident & driver reports.', grantUse: 'Connects engineering audits to real neighborhood needs' }
];

const publicLandPartners = [
  { entity: 'Municipal Buffer Land & Public Right-of-Ways', mechanism: 'Texas Ch. 791 Interlocal Pact', role: 'Hosts solar arrays & safety staging without buying private land', status: 'Planning Framework' },
  { entity: 'Eagle Pass Water Works', mechanism: 'Interlocal Utility Coordination', role: 'Backup battery power (BESS) keeps water pumps running during grid outages', status: 'Candidate Partner' },
  { entity: 'Eagle Pass ISD (EPISD)', mechanism: 'Public Facility Partnership', role: 'Energy cost stabilization & safer school-zone road corridors', status: 'Candidate Partner' },
  { entity: 'Maverick County WCID #1 (Canal District)', mechanism: 'Canal Infrastructure Alignment', role: 'Canal corridor mapping (Freshwater Trust) & distributed power resilience', status: 'Active Local Review' },
  { entity: 'AEP Texas', mechanism: 'Grid Interconnection Agreement', role: 'Connects local solar + battery storage safely into the regional grid', status: 'Technical Standard' }
];

const escrowSteps = [
  {
    titleEn: '1. Locked Escrow Account',
    titleEs: '1. Cuenta de Fideicomiso Bloqueada',
    descEn: 'Project funds sit in a dedicated, locked escrow waterfall—not mixed into general political slush funds. Money only releases when verified work milestones are met.',
    descEs: 'Los fondos del proyecto se mantienen en una cuenta bloqueada y dedicada. El dinero solo se libera cuando se cumplen metas de trabajo verificadas.'
  },
  {
    titleEn: '2. Independent Trustee & Citizen Oversight Board',
    titleEs: '2. Fiduciario Independiente y Junta Ciudadana',
    descEn: 'Regular local residents and an independent trustee oversee spending and compliance—matching the push for real forensic financial accountability.',
    descEs: 'Residentes locales y un fiduciario independiente supervisan los gastos y el cumplimiento para garantizar transparencia real.'
  },
  {
    titleEn: '3. Upfront Worker & Safety Milestone Pools',
    titleEs: '3. Fondos de Seguridad y Bonos para Trabajadores',
    descEn: 'PPE, work-zone barriers, and Earned Welfare & Workforce Appreciation bonuses are funded upfront in project bids—never cut to pad margins.',
    descEs: 'El equipo de protección (PPE), las barreras de obra y los bonos para trabajadores se financian desde el inicio del proyecto.'
  },
  {
    titleEn: '4. Plain-Language Bilingual Scorecards',
    titleEs: '4. Reportes Trimestrales Bilingües y Claros',
    descEn: 'Every quarter, residents receive simple English and Spanish scorecards showing safety records, grant dollars captured, and upgrades completed.',
    descEs: 'Cada trimestre, los vecinos reciben reportes sencillos en inglés y español mostrando avances de seguridad, fondos y obras.'
  }
];

const upcomingMeetings = [
  {
    date: 'Dec 8, 2026 • 5:00 PM',
    body: 'Maverick County WCID #1',
    titleEn: 'Regular Board Meeting (Canal Mapping & Audit)',
    titleEs: 'Junta Regular (Mapeo de Canales y Auditoría)',
    location: '1622 Maverick Industrial Park Rd, Eagle Pass',
    url: 'https://www.eaglepasstx.gov/',
    tag: 'Water / Canal'
  },
  {
    date: 'Dec 9, 2026 • 5:30 PM',
    body: 'City of Eagle Pass',
    titleEn: 'Regular Library Board Meeting',
    titleEs: 'Junta Regular de la Junta de Biblioteca',
    location: '100 S Monroe St, Eagle Pass, TX 78852',
    url: 'https://eaglepasstx.portal.civicclerk.com/',
    tag: 'City Board'
  },
  {
    date: 'Dec 15, 2026',
    body: 'City of Eagle Pass',
    titleEn: 'City Council Special Meeting',
    titleEs: 'Sesión Especial del Concejo Municipal',
    location: '100 S Monroe St, Eagle Pass, TX 78852',
    url: 'https://eaglepasstx.portal.civicclerk.com/',
    tag: 'City Council'
  },
  {
    date: 'Jan 5, 2027 • 5:30 PM',
    body: 'City of Eagle Pass',
    titleEn: 'City Council Regular Meeting',
    titleEs: 'Sesión Regular del Concejo Municipal',
    location: '100 S Monroe St, Eagle Pass, TX 78852',
    url: 'https://eaglepasstx.portal.civicclerk.com/',
    tag: 'City Council'
  }
];

// --- Bilingual Dictionary ---
const i18n = {
  en: {
    utilityLabel: 'EAGLE PASS & MAVERICK COUNTY, TX • CIVIC INFRASTRUCTURE & SAFETY PORTAL',
    utilityStatus: 'PUBLIC INFORMATION PORTAL',
    brandSub: 'Maverick County & Eagle Pass',
    ctaPartner: 'Submit Input / Partner',
    nav: {
      overview: 'Overview',
      safety: 'Road & Work-Zone Safety',
      hubs: 'Energy & Water Hubs',
      funding: 'Funding & Escrow',
      oversight: 'Public Oversight'
    },
    heroTag: 'LOCAL INFRASTRUCTURE & SAFETY PLAN',
    heroTitle: 'Safer Roads, Reliable Power, Zero Local Tax Hikes.',
    heroDesc: 'The Way Forward EP is a practical plan for Eagle Pass and Maverick County. By using public land we already own and federal clean-energy and safety grants, we can fix high-risk roads, protect construction crews, and build backup solar power without putting the city in debt.',
    heroBtnSafety: 'View Safety Standards',
    heroBtnFunding: 'See How It’s Paid For',
    pillarsTitle: 'Four Core Commitments',
    pillars: [
      { icon: 'shield-check', title: 'Safety Over Everything', desc: 'Data-backed road fixes plus 100% project-funded PPE, barriers, and traffic control on every work site.' },
      { icon: 'landmark', title: 'Zero Tax Increase', desc: 'Funded through federal IRA Section 48E Direct Pay and outside safety grants—not higher local property taxes.' },
      { icon: 'map-pin', title: 'Public Land Sharing', desc: 'Uses municipal, school, water, and canal land via Texas Chapter 791 interlocal agreements to skip land costs.' },
      { icon: 'eye', title: 'Citizen Oversight', desc: 'Locked escrow account, independent trustee, Citizen Oversight Board, and plain-language English/Spanish scorecards.' }
    ],
    alignmentTitle: 'Local Alignment & Reality Check',
    alignmentDesc: 'Built to work alongside real Maverick County and Eagle Pass institutions—not in a vacuum.',
    quickLinksTitle: 'Explore the Plan Details',
    footerDesc: 'A community-led civic infrastructure and safety plan for Eagle Pass and Maverick County, Texas. Built around zero local tax hikes, public land sharing, and strict work-zone safety.',
    footerLinksTitle: 'Information Pages',
    footerStandardsTitle: 'Accountability Standards',
    modalTitle: 'Submit Community Input or Partner Inquiry',
    lblName: 'Name or Organization',
    lblRole: 'Role',
    lblTopic: 'Topic',
    lblMsg: 'Details / Location / Question',
    submitBtn: 'Submit Record',
    cancelBtn: 'Cancel'
  },
  es: {
    utilityLabel: 'EAGLE PASS Y CONDADO DE MAVERICK, TX • PORTAL DE INFRAESTRUCTURA Y SEGURIDAD',
    utilityStatus: 'PORTAL DE INFORMACIÓN PÚBLICA',
    brandSub: 'Condado de Maverick y Eagle Pass',
    ctaPartner: 'Enviar Opinión / Aliarse',
    nav: {
      overview: 'Inicio',
      safety: 'Seguridad Vial y de Obra',
      hubs: 'Centros de Energía y Agua',
      funding: 'Fondos y Fideicomiso',
      oversight: 'Vigilancia Ciudadana'
    },
    heroTag: 'PLAN LOCAL DE INFRAESTRUCTURA Y SEGURIDAD',
    heroTitle: 'Calles Más Seguras, Energía Confiable, Cero Aumentos de Impuestos.',
    heroDesc: 'The Way Forward EP es un plan práctico para Eagle Pass y el Condado de Maverick. Usando terrenos públicos que ya tenemos y fondos federales de energía limpia y seguridad vial, podemos arreglar calles peligrosas, proteger a los trabajadores y generar energía solar de respaldo sin endeudar a la ciudad.',
    heroBtnSafety: 'Ver Normas de Seguridad',
    heroBtnFunding: 'Ver Cómo Se Financia',
    pillarsTitle: 'Cuatro Compromisos Clave',
    pillars: [
      { icon: 'shield-check', title: 'Seguridad Ante Todo', desc: 'Arreglos viales con datos reales más equipo de protección (PPE), barreras y control de tráfico financiados al 100%.' },
      { icon: 'landmark', title: 'Cero Aumento de Impuestos', desc: 'Financiado con créditos federales IRA Sección 48E y subvenciones externas, sin subir impuestos locales.' },
      { icon: 'map-pin', title: 'Uso de Terrenos Públicos', desc: 'Aprovecha terrenos municipales, escolares, de agua y del canal bajo acuerdos del Capítulo 791 de Texas.' },
      { icon: 'eye', title: 'Vigilancia Ciudadana', desc: 'Cuenta de fideicomiso bloqueada, fiduciario independiente, junta ciudadana y reportes claros en inglés y español.' }
    ],
    alignmentTitle: 'Alineación Local Real',
    alignmentDesc: 'Diseñado para trabajar junto a las instituciones reales de Eagle Pass y el Condado de Maverick.',
    quickLinksTitle: 'Explora los Detalles del Plan',
    footerDesc: 'Un plan comunitario de infraestructura y seguridad para Eagle Pass y el Condado de Maverick, Texas. Enfocado en cero alzas de impuestos, uso de terrenos públicos y seguridad estricta en obra.',
    footerLinksTitle: 'Páginas de Información',
    footerStandardsTitle: 'Estándares de Rendición de Cuentas',
    modalTitle: 'Enviar Comentario Comunitario o Solicitud de Alianza',
    lblName: 'Nombre u Organización',
    lblRole: 'Rol',
    lblTopic: 'Tema',
    lblMsg: 'Detalles / Ubicación / Pregunta',
    submitBtn: 'Enviar Registro',
    cancelBtn: 'Cancelar'
  }
};

// --- Helper Functions ---
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function updateNavChrome() {
  const t = i18n[state.lang];
  document.getElementById('utility-label').textContent = t.utilityLabel;
  document.getElementById('utility-status').textContent = t.utilityStatus;
  document.getElementById('brand-sub').textContent = t.brandSub;
  document.getElementById('cta-partner-label').textContent = t.ctaPartner;
  document.getElementById('mobile-partner-btn').textContent = t.ctaPartner;
  document.getElementById('footer-desc').textContent = t.footerDesc;
  document.getElementById('footer-links-title').textContent = t.footerLinksTitle;
  document.getElementById('footer-standards-title').textContent = t.footerStandardsTitle;
  document.getElementById('modal-title').textContent = t.modalTitle;
  document.getElementById('lbl-partner-name').textContent = t.lblName;
  document.getElementById('lbl-partner-role').textContent = t.lblRole;
  document.getElementById('lbl-partner-topic').textContent = t.lblTopic;
  document.getElementById('lbl-partner-msg').textContent = t.lblMsg;
  document.getElementById('submit-partner-btn').textContent = t.submitBtn;
  document.getElementById('cancel-partner-modal').textContent = t.cancelBtn;

  const enBtn = document.getElementById('btn-lang-en');
  const esBtn = document.getElementById('btn-lang-es');
  if (state.lang === 'en') {
    enBtn.className = 'px-2.5 py-1 font-semibold bg-[#D95D14] text-white transition-colors';
    esBtn.className = 'px-2.5 py-1 font-semibold bg-transparent text-slate-200 hover:bg-slate-700 transition-colors';
  } else {
    esBtn.className = 'px-2.5 py-1 font-semibold bg-[#D95D14] text-white transition-colors';
    enBtn.className = 'px-2.5 py-1 font-semibold bg-transparent text-slate-200 hover:bg-slate-700 transition-colors';
  }

  document.querySelectorAll('.nav-tab').forEach(btn => {
    const tab = btn.getAttribute('data-tab');
    btn.textContent = t.nav[tab];
    if (tab === state.activeTab) {
      btn.className = 'nav-tab px-3 py-2 rounded text-sm font-semibold bg-[#1E4976] text-white border-b-2 border-[#D95D14] transition-colors whitespace-nowrap';
    } else {
      btn.className = 'nav-tab px-3 py-2 rounded text-sm font-semibold text-slate-200 hover:bg-[#1E4976] hover:text-white transition-colors whitespace-nowrap';
    }
  });

  document.querySelectorAll('.mobile-nav-tab').forEach(btn => {
    const tab = btn.getAttribute('data-tab');
    btn.textContent = t.nav[tab];
    if (tab === state.activeTab) {
      btn.className = 'mobile-nav-tab block w-full text-left px-3 py-2 rounded text-sm font-semibold bg-[#1E4976] text-white border-l-4 border-[#D95D14]';
    } else {
      btn.className = 'mobile-nav-tab block w-full text-left px-3 py-2 rounded text-sm font-semibold text-slate-200 hover:bg-[#1E4976]';
    }
  });
}

// --- Chart Initializers ---
function initHubsChart() {
  const ctx = document.getElementById('hubs-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  const isEs = state.lang === 'es';
  const labels = Array.from({ length: state.hubCount }, (_, i) => (isEs ? `Centro ${i + 1}` : `Hub ${i + 1}`));
  const federalShare = labels.map(() => 65);
  const bridgeGrantShare = labels.map(() => 35);
  const localTaxShare = labels.map(() => 0);

  const chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: isEs ? 'Créditos Federales / Subvenciones (%)' : 'Federal Direct Pay & Grants (%)', data: federalShare, backgroundColor: '#0B2D5B' },
        { label: isEs ? 'Financiamiento Puente / Socio (%)' : 'Bridge / Partner Capital (%)', data: bridgeGrantShare, backgroundColor: '#C84B0F' },
        { label: isEs ? 'Impuesto Local (%)' : 'Local Taxpayer Burden (%)', data: localTaxShare, backgroundColor: '#94A3B8' }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true },
        y: { stacked: true, max: 100, ticks: { callback: v => v + '%' } }
      },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
      }
    }
  });
  activeCharts.push(chart);
}

function initFundingChart() {
  const ctx = document.getElementById('funding-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  const isEs = state.lang === 'es';
  const chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        isEs ? 'IRA 48E Direct Pay y Subvenciones' : 'IRA 48E Direct Pay & Safety Grants',
        isEs ? 'Terreno Público (Ahorro Ch. 791)' : 'Public Land Contribution (Ch. 791)',
        isEs ? 'Impuesto Local (0%)' : 'Local Taxpayer Hike (0%)'
      ],
      datasets: [{
        data: [70, 30, 0],
        backgroundColor: ['#0B2D5B', '#C84B0F', '#CBD5E1'],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
      }
    }
  });
  activeCharts.push(chart);
}

// --- Main Render & Event Binding ---
function renderApp() {
  destroyCharts();
  updateNavChrome();
  const container = document.getElementById('view-container');

  if (state.activeTab === 'overview') container.innerHTML = renderOverview();
  else if (state.activeTab === 'safety') container.innerHTML = renderSafety();
  else if (state.activeTab === 'hubs') container.innerHTML = renderHubs();
  else if (state.activeTab === 'funding') container.innerHTML = renderFunding();
  else if (state.activeTab === 'oversight') container.innerHTML = renderOversight();

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  bindViewEvents();

  if (state.activeTab === 'hubs') initHubsChart();
  if (state.activeTab === 'funding') initFundingChart();
}

function bindViewEvents() {
  document.querySelectorAll('.jump-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.getAttribute('data-jump');
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const searchInput = document.getElementById('safety-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.safetySearch = e.target.value;
      renderApp();
      const el = document.getElementById('safety-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
  }

  document.querySelectorAll('.safety-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.safetyFilter = btn.getAttribute('data-safety-cat');
      renderApp();
    });
  });

  document.querySelectorAll('.approach-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.engineeringApproach = btn.getAttribute('data-approach');
      renderApp();
    });
  });

  const slider = document.getElementById('hub-slider');
  if (slider) {
    slider.addEventListener('input', e => {
      state.hubCount = Number(e.target.value);
      renderApp();
    });
  }

  document.querySelectorAll('.priority-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.hubPriority = btn.getAttribute('data-priority');
      renderApp();
    });
  });

  document.querySelectorAll('.escrow-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.escrowStep = Number(btn.getAttribute('data-escrow'));
      renderApp();
    });
  });

  const visionForm = document.getElementById('vision-form');
  if (visionForm) {
    visionForm.addEventListener('submit', e => {
      e.preventDefault();
      const loc = document.getElementById('vision-loc').value.trim();
      const cat = document.getElementById('vision-cat').value;
      const note = document.getElementById('vision-note').value.trim();
      if (!loc || !note) return;

      state.visionLogs.unshift({
        id: 'vl-' + Date.now(),
        location: loc,
        category: cat,
        note: note,
        votes: 1,
        status: 'Logged for Review'
      });
      try {
        localStorage.setItem('twf_vision_logs', JSON.stringify(state.visionLogs));
      } catch (err) {}

      showToast(state.lang === 'es' ? 'Registro agregado a Open Vision.' : 'Added to Open Vision community log.');
      renderApp();
    });
  }

  document.querySelectorAll('.vote-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-vote-id');
      const target = state.visionLogs.find(item => item.id === id);
      if (target) {
        target.votes += 1;
        try {
          localStorage.setItem('twf_vision_logs', JSON.stringify(state.visionLogs));
        } catch (err) {}
        renderApp();
      }
    });
  });
}

// --- Global Chrome Events ---
document.getElementById('btn-lang-en').addEventListener('click', () => {
  state.lang = 'en';
  renderApp();
});
document.getElementById('btn-lang-es').addEventListener('click', () => {
  state.lang = 'es';
  renderApp();
});
document.getElementById('brand-home-btn').addEventListener('click', () => {
  state.activeTab = 'overview';
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.nav-tab, .mobile-nav-tab, .footer-nav-link').forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeTab = btn.getAttribute('data-tab');
    document.getElementById('mobile-menu').classList.add('hidden');
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});

const modal = document.getElementById('partner-modal');
function openModal() {
  modal.classList.remove('hidden');
  document.getElementById('mobile-menu').classList.add('hidden');
}
function closeModal() {
  modal.classList.add('hidden');
}
document.getElementById('open-partner-modal').addEventListener('click', openModal);
document.getElementById('mobile-partner-btn').addEventListener('click', openModal);
document.getElementById('close-partner-modal').addEventListener('click', closeModal);
document.getElementById('cancel-partner-modal').addEventListener('click', closeModal);

document.getElementById('partner-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('partner-name').value.trim();
  const role = document.getElementById('partner-role').value;
  const topic = document.getElementById('partner-topic').value;
  const msg = document.getElementById('partner-msg').value.trim();
  if (!name || !msg) return;

  state.partnerSubmissions.push({ name, role, topic, msg, ts: new Date().toISOString() });
  document.getElementById('partner-form').reset();
  closeModal();
  showToast(state.lang === 'es' ? `Recibido de ${name}. Gracias por participar.` : `Submission recorded for ${name}.`);
});

// Initial Boot
renderApp();
