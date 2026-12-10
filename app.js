
// 1. Inject Dynamic CSS Keyframesfor Animations
const styleSheet = document.createElement('style');
styleSheet.type = 'text/css';
styleSheet.innerText = `
    @keyframes flow {
        0% { transform: translateX(-100%); opacity: 0; }
        20% { opacity: 1; }
        80% { opacity: 1; }
        100% { transform: translateX(333%); opacity: 0; }
    }
    @keyframes pulse {
        0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
        70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
        100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
    @keyframes fillRise {
        0% { height: 0%; }
        100% { height: 100%; }
    }
    .flow-active {
        animation: flow 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .status-pulsing {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(styleSheet);

// Data Store
const BUCKETS = [
    { id: "acc-1", name: "Account #1", split: "8%", title: "Admin, Tech & Director Pay", desc: "Virtual card locked to Gusto & CPA.", color: "green", fill: "8%" },
    { id: "acc-2", name: "Account #2", split: "$0", title: "Direct Family Aid", desc: "Grocery/gas cards. STRICTLY $0 Executive Salary.", color: "blue", fill: "0%" },
    { id: "acc-3", name: "Account #3", split: "64%", title: "Materials & Subs", desc: "BuyBoard/Sourcewell hardware. Requires 3-way match.", color: "orange", fill: "64%" },
    { id: "acc-4", name: "Account #4", split: "28%", title: "Local W-2 Payroll", desc: "Friday direct deposit via Gusto & Connecteam GPS.", color: "orange", fill: "28%" },
    { id: "acc-5", name: "Account #5", split: "100%", title: "20-Yr Endowment", desc: "Captures IRS § 6417 Direct Pay refunds into reserve.", color: "purple", fill: "100%" }
];

const GRANTS = [
    { id: "EP-W-01", title: "NEWPP Water Expansion Linkage", agency: "TWDB", amount: "$14,200,000", track: "WATER", status: "SECURED" },
    { id: "EP-G-02", title: "Substation Hardening & Microgrid", agency: "DOE", amount: "$8,500,000", track: "GRID", status: "ACTIVE" },
    { id: "EP-B-03", title: "Middle-Mile Fiber Backbone", agency: "NTIA", amount: "$6,100,000", track: "BROADBAND", status: "PENDING" },
    { id: "EP-R-04", title: "Flood Mitigation & Drainage Control", agency: "FEMA", amount: "$4,800,000", track: "RESIL", status: "ACTIVE" }
];

const TRANSLATIONS = {
    EN: {
        tabOps: "Operations", tabLedger: "Grant Ledger", tabForm: "Stakeholder Review",
        titleOps: "Institutional Mechanics & Escrow Routing"
    },
    ES: {
        tabOps: "Operaciones", tabLedger: "Registro de Subvenciones", tabForm: "Revisión de Partes Interesadas",
        titleOps: "Mecánica Institucional y Enrutamiento de Depósitos"
    }
};

let currentLang = 'EN';

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    renderOperations();
    renderLedger();
    bindEvents();
});

// Part 2: Render Animated Operations Layout
function renderOperations() {
    const container = document.getElementById('operations');
    if (!container) return;

    container.innerHTML = `
        <h2>Institutional Mechanics & Escrow Routing</h2>
        <div class="ops-grid">
            <div class="flow-pipeline">
                <div class="pipeline-title">
                    <span>Three-Key Relay Escrow Architecture</span>
                    <span class="live-status status-pulsing" id="liveStatus">Auto-Sync Active (Wave/QB)</span>
                </div>

                <div class="stream-track-container">
                    <div class="stream-track" id="streamTrack"></div>
                </div>

                <div class="buckets-container">
                    ${BUCKETS.map(b => `
                        <div class="bucket ${b.color}">
                            <div class="bucket-header">
                                <h4>${b.name}</h4>
                                <div class="split">${b.split}</div>
                            </div>
                            <div class="bucket-body">
                                <p><strong>${b.title}</strong></p>
                                <p>${b.desc}</p>
                            </div>
                            <div class="bucket-fill-meter">
                                <div class="fill-level" style="height: ${b.fill};"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="controls-bar">
                    <button class="action-btn" id="simulateBtn">Simulate Wire Distribution</button>
                    <button class="action-btn" id="auditBtn">Audit Trail: Verified</button>
                </div>
            </div>
        </div>
    `;
}

// Part 3: Render and Filter Grant Ledger
function renderLedger(filter = 'ALL', search = '') {
    const tbody = document.getElementById('ledgerBody');
    if (!tbody) return;

    const filtered = GRANTS.filter(g => {
        const matchesFilter = filter === 'ALL' || g.track === filter;
        const matchesSearch = g.title.toLowerCase().includes(search.toLowerCase()) || 
                              g.id.toLowerCase().includes(search.toLowerCase()) ||
                              g.agency.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    tbody.innerHTML = filtered.map(g => `
        <tr>
            <td><strong>${g.id}</strong></td>
            <td>${g.title}</td>
            <td>${g.agency}</td>
            <td>${g.amount}</td>
            <td>${g.track}</td>
            <td><span class="status-badge ${g.status.toLowerCase()}">${g.status}</span></td>
        </tr>
    `).join('');
}

// Part 4: Event Bindings & Animation Triggers
function bindEvents() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            btn.classList.add('active');
            const targetSection = document.getElementById(btn.dataset.tab);
            if (targetSection) targetSection.classList.add('active');
        });
    });

    // Wire simulation handler
    const simBtn = document.getElementById('simulateBtn');
    const track = document.getElementById('streamTrack');
    if (simBtn && track) {
        simBtn.addEventListener('click', () => {
            track.classList.remove('flow-active');
            void track.offsetWidth; // Trigger reflow
            track.classList.add('flow-active');
        });
    }

    // Audit trail handler
    const auditBtn = document.getElementById('auditBtn');
    const status = document.getElementById('liveStatus');
    if (auditBtn && status) {
        auditBtn.addEventListener('click', () => {
            status.style.color = '#F59E0B';
            status.textContent = 'Syncing Dext GPS Receipts...';
            
            setTimeout(() => {
                status.style.color = '#10B981';
                status.textContent = 'Auto-Sync Active (Wave/QB)';
            }, 2000);
        });
    }

    // NDA & Intake Form Logic
    const nda = document.getElementById('ndaConsent');
    const inputs = ['revName', 'revOrg', 'revDomain', 'revNotes', 'submitBtn'];
    if (nda) {
        nda.addEventListener('change', (e) => {
            inputs.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.disabled = !e.target.checked;
            });
        });
    }

    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Stakeholder review submitted and registered in audit trail.');
            reviewForm.reset();
            if (nda) {
                nda.checked = false;
                inputs.forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.disabled = true;
                });
            }
        });
    }

    // Grant Ledger Filter & Search
    const filterSelect = document.getElementById('grantFilter');
    const searchInput = document.getElementById('grantSearch');
    
    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
            renderLedger(e.target.value, searchInput ? searchInput.value : '');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderLedger(filterSelect ? filterSelect.value : 'ALL', e.target.value);
        });
    }

    // Language Toggle
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', (e) => {
            currentLang = currentLang === 'EN' ? 'ES' : 'EN';
            e.target.textContent = currentLang;
            
            const t = TRANSLATIONS[currentLang];
            document.querySelectorAll('.tab-btn').forEach(btn => {
                const key = btn.dataset.tab;
                if(key === 'operations') btn.textContent = t.tabOps;
                if(key === 'ledger') btn.textContent = t.tabLedger;
                if(key === 'form') btn.textContent = t.tabForm;
            });
            
            const opsSection = document.getElementById('operations');
            if (opsSection) {
                const h2 = opsSection.querySelector('h2');
                if (h2) h2.textContent = t.titleOps;
            }
        });
    }
}
