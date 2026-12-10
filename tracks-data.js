// Master Grant Tracking data and UI helper module
const grantTracks = [
  // Federal Infrastructure & Resilience
  {
    id: "fed-001",
    category: "Federal Infrastructure & Resilience",
    track: "Port of Entry & Border Continuity",
    en: {
      title: "Customs & Border Protection Infrastructure",
      compliance: "NEPA & Local Matching Mandates",
      status: "Active Tracking",
      scope: "Port terminal utility resilience"
    },
    es: {
      title: "Infraestructura de Aduanas y Protección Fronteriza",
      compliance: "Mandatos NEPA y Contrapartida Local",
      status: "Seguimiento Activo",
      scope: "Resiliencia de servicios en terminal portuaria"
    },
    source: "CBP/GSA",
    type: "Public",
    priority: "High",
    requiresAudit: true
  },
  {
    id: "fed-002",
    category: "Federal Infrastructure & Resilience",
    track: "FEMA Lifelines",
    en: {
      title: "FEMA BRIC & HMGP Utility Microgrids",
      compliance: "Audited Milestone Drawdown",
      status: "Forecasted Application",
      scope: "Hospital & essential service backup power"
    },
    es: {
      title: "Microrredes de Servicios Públicos FEMA BRIC & HMGP",
      compliance: "Desembolso Auditado por Hitos",
      status: "Solicitud Proyectada",
      scope: "Energía de respaldo para hospitales y servicios esenciales"
    },
    source: "FEMA",
    type: "Public",
    priority: "High",
    requiresAudit: true
  },
  {
    id: "fed-003",
    category: "Federal Infrastructure & Resilience",
    track: "Water Security & Aquifer Recharge",
    en: {
      title: "EPA Clean Water State Revolving Fund",
      compliance: "Davis-Bacon Wage & Engineering Review",
      status: "Pipeline Development",
      scope: "Subsurface retention and RO integration"
    },
    es: {
      title: "Fondo Rotatorio Estatal de Agua Limpia de la EPA",
      compliance: "Salarios Davis-Bacon y Revisión de Ingeniería",
      status: "Desarrollo en Proceso",
      scope: "Retención subterránea e integración de ósmosis inversa"
    },
    source: "EPA",
    type: "Public",
    priority: "Medium",
    requiresAudit: true
  },

  // Public-Private Freight Infrastructure
  {
    id: "p3-001",
    category: "Public-Private Logistics",
    track: "Rail Port Corridor",
    en: {
      title: "Union Pacific Intermodal Freight Expansion",
      compliance: "Cross-Border Environmental & Operational Compliance",
      status: "Targeted Buildout Phase",
      scope: "Ship and distribute freight processing hub"
    },
    es: {
      title: "Expansión de Carga Intermodal Union Pacific",
      compliance: "Cumplimiento Ambiental y Operativo Transfronterizo",
      status: "Fase de Construcción Objetivo",
      scope: "Centro de procesamiento de envío y distribución de carga"
    },
    source: "Union Pacific / DOT",
    type: "Public-Private",
    priority: "Critical",
    requiresAudit: true
  },
  {
    id: "p3-002",
    category: "Public-Private Logistics",
    track: "Regional Freight Grid",
    en: {
      title: "TxDOT Freight Corridor Resilience Grant",
      compliance: "State Highway Access & Utility Overlay",
      status: "Scoped for Submission",
      scope: "Grid hardening for logistics heavy corridors"
    },
    es: {
      title: "Subvención de Resiliencia de Corredores de Carga TxDOT",
      compliance: "Acceso a Carreteras Estatales y Superposición de Servicios",
      status: "Programado para Envío",
      scope: "Fortalecimiento de la red para corredores pesados de logística"
    },
    source: "TxDOT",
    type: "Public-Private",
    priority: "High",
    requiresAudit: true
  },

  // Private Foundations
  {
    id: "pvt-001",
    category: "Private Philanthropy",
    track: "Community Legacy",
    en: {
      title: "Regional Resilience & Technical Workforce Foundation",
      compliance: "Programmatic Impact Reporting",
      status: "Open for Submission",
      scope: "Local technical apprenticeships & O&M funding"
    },
    es: {
      title: "Fundación de Resiliencia Regional y Fuerza Laboral Técnica",
      compliance: "Reporte de Impacto Programático",
      status: "Abierto para Envío",
      scope: "Aprendizajes técnicos locales y financiamiento de O&M"
    },
    source: "Private Foundation",
    type: "Flexible Private",
    priority: "Medium",
    requiresAudit: false
  },
  {
    id: "pvt-002",
    category: "Private Philanthropy",
    track: "Ecological Restoration",
    en: {
      title: "Texan by Nature Conservation Acceleration",
      compliance: "Science-Based Return Metrics",
      status: "Active Review",
      scope: "Surface-level ecology & lake revitalization"
    },
    es: {
      title: "Aceleración de Conservación Texan by Nature",
      compliance: "Métricas de Retorno Basadas en Ciencia",
      status: "Revisión Activa",
      scope: "Ecología a nivel de superficie y revitalización de lagos"
    },
    source: "Texan by Nature",
    type: "Flexible Private",
    priority: "Medium",
    requiresAudit: false
  }
];

// Extended UI Helper & State Management Functions
const AppState = {
  activeLang: 'en',
  activeFilter: 'ALL',
  searchQuery: '',
  activeTab: 'mission'
};

function setLanguage(lang) {
  AppState.activeLang = lang;
  updateUI();
}

function setFilter(type) {
  AppState.activeFilter = type;
  updateUI();
}

function setSearchQuery(query) {
  AppState.searchQuery = query.toLowerCase();
  updateUI();
}

function getFilteredTracks() {
  return grantTracks.filter(grant => {
    const matchesType = AppState.activeFilter === 'ALL' || grant.type === AppState.activeFilter;
    const matchesSearch = !AppState.searchQuery || 
      grant.track.toLowerCase().includes(AppState.searchQuery) ||
      grant.source.toLowerCase().includes(AppState.searchQuery) ||
      grant[AppState.activeLang].title.toLowerCase().includes(AppState.searchQuery);
    return matchesType && matchesSearch;
  });
}

function renderGrantTable(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const data = getFilteredTracks();
  const lang = AppState.activeLang;

  const rows = data.map(grant => {
    const content = grant[lang];
    const statusColor = grant.content?.status === 'Active Tracking' 
      ? 'bg-emerald-100 text-emerald-800' 
      : 'bg-amber-100 text-amber-800';

    return `
      <tr data-id="${grant.id}" class="border-b transition-colors hover:bg-slate-50">
        <td class="p-4 font-semibold text-slate-900">${grant.track}</td>
        <td class="p-4 text-slate-600">${content.title}</td>
        <td class="p-4 text-sm font-medium text-slate-700">${content.compliance}</td>
        <td class="p-4"><span class="px-2.5 py-1 text-xs rounded-full font-medium ${statusColor}">${content.status}</span></td>
        <td class="p-4 text-xs font-mono text-slate-500">${grant.source}</td>
        <td class="p-4 text-right">
          <button onclick="inspectGrant('${grant.id}')" class="text-xs text-teal-600 hover:underline">Details</button>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <table class="w-full text-left border-collapse">
      <thead>
        <tr class="border-b bg-slate-50 text-slate-700 text-xs uppercase tracking-wider">
          <th class="p-4">Track</th>
          <th class="p-4">Focus</th>
          <th class="p-4">Compliance Mandate</th>
          <th class="p-4">Status</th>
          <th class="p-4">Source</th>
          <th class="p-4 text-right">Action</th>
        </tr>
      </thead>
      <tbody>
        ${rows || '<tr><td colspan="6" class="p-4 text-center text-slate-400">No matching tracks found.</td></tr>'}
      </tbody>
    </table>
  `;
}

function inspectGrant(id) {
  const grant = grantTracks.find(g => g.id === id);
  if (!grant) return;
  console.log('Inspecting Grant:', grant);
  // Hook for detailed modal or drawer view
}

function updateUI() {
  renderGrantTable('grant-table-container');
  // Trigger DOM text swaps for bilingual elements
  document.querySelectorAll('.lang-en').forEach(el => el.style.display = AppState.activeLang === 'en' ? 'block' : 'none');
  document.querySelectorAll('.lang-es').forEach(el => el.style.display = AppState.activeLang === 'es' ? 'block' : 'none');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  updateUI();
});
