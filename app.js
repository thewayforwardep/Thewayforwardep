// Master Application State
const AppState = {
    activeLang: 'en',
    activeFilter: 'ALL',
    searchQuery: '',
    currentTab: 'mission'
};

// Data Source - Centralized tracking ledger
const grantTracks = [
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
        type: "Public"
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
        type: "Public"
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
        type: "Public"
    },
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
        type: "Public-Private"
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
        type: "Public-Private"
    },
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
        type: "Flexible Private"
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
        type: "Flexible Private"
    }
];

// Core UI Control & Tab Navigation
function switchTab(tabId) {
    AppState.currentTab = tabId;
    
    // Deactivate all sections and buttons
    document.querySelectorAll('.tab-section').forEach(section => section.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    // Activate selected section and button
    const targetSection = document.getElementById(tabId);
    if (targetSection) targetSection.classList.add('active');

    const targetBtn = document.querySelector(`[onclick="switchTab('${tabId}')"]`);
    if (targetBtn) targetBtn.classList.add('active');
}

// Bilingual UI Toggle
function setLanguage(lang) {
    AppState.activeLang = lang;
    document.documentElement.lang = lang;
    updateUI();
}

function toggleLanguage() {
    setLanguage(AppState.activeLang === 'en' ? 'es' : 'en');
}

// Data Filtering Engine
function setFilter(type, btnElement) {
    AppState.activeFilter = type;
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
    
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
            grant[AppState.activeLang].title.toLowerCase().includes(AppState.searchQuery) ||
            grant[AppState.activeLang].compliance.toLowerCase().includes(AppState.searchQuery);
        
        return matchesType && matchesSearch;
    });
}

// Dynamic DOM Rendering
function renderGrantTable() {
    const container = document.getElementById('grant-table-body');
    if (!container) return; // Exit if not on ledger view

    const data = getFilteredTracks();
    const lang = AppState.activeLang;

    if (data.length === 0) {
        container.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem;">No matching grant tracks found.</td></tr>`;
        return;
    }

    container.innerHTML = data.map(grant => {
        const content = grant[lang];
        const statusClass = grant.en.status === 'Active Tracking' ? 'badge badge-active' : 'badge badge-forecast';

        return `
            <tr>
                <td><strong>${grant.track}</strong></td>
                <td>${content.title}</td>
                <td>${content.compliance}</td>
                <td><span class="${statusClass}">${content.status}</span></td>
                <td>${grant.source}</td>
                <td class="action-cell"><code>${grant.id}</code></td>
            </tr>
        `;
    }).join('');
}

// Unified UI Update Trigger
function updateUI() {
    renderGrantTable();
    
    // Toggle bilingual text visibility
    const enElements = document.querySelectorAll('.en');
    const esElements = document.querySelectorAll('.es');

    if (AppState.activeLang === 'en') {
        enElements.forEach(el => el.style.display = el.tagName === 'TR' ? 'table-row' : '');
        esElements.forEach(el => el.style.display = 'none');
    } else {
        esElements.forEach(el => el.style.display = el.tagName === 'TR' ? 'table-row' : '');
        enElements.forEach(el => el.style.display = 'none');
    }
}

// Event Listeners Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Attach search input listener safely
    const searchInput = document.getElementById('grantSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => setSearchQuery(e.target.value));
    }

    // Initial render call
    updateUI();
});
