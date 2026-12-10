// Complete Application Logic — The Way Forward
// Handles state, tabs, slider mechanics, and compliance intake.

// Data Store
const HUBS = [
    {
        id: "HUB-01",
        name: "Fort Duncan Medical",
        before: "assets/hospital before.jpg",
        after: "assets/hospital after.jpg"
    },
    {
        id: "HUB-02",
        name: "Police HQ / 911",
        before: "assets/policehq before.jpg",
        after: "assets/police hq after.jpg"
    },
    {
        id: "HUB-03",
        name: "EPHS Shelter",
        before: "assets/ephs before.jpg",
        after: "assets/ephs after.jpg"
    },
    {
        id: "HUB-04",
        name: "North Eagle Pass",
        before: "assets/north ep before.jpg",
        after: "assets/north ep after.jpg"
    },
    {
        id: "HUB-05",
        name: "South Eagle Pass",
        before: "assets/south before.jpg",
        after: "assets/south after.jpg"
    },
    {
        id: "HUB-06",
        name: "El Indio",
        before: "assets/el indio before.jpg",
        after: "assets/el indio after.jpg"
    },
    {
        id: "HUB-07",
        name: "Quemado",
        before: "assets/quemado before.jpg",
        after: "assets/quemado after.jpg"
    }
];

const GRANTS = [
    { id: "EP-W-01", title: "NEWPP Water Expansion Linkage", agency: "TWDB", amount: "$14,200,000", track: "WATER", status: "SECURED" },
    { id: "EP-G-02", title: "Substation Hardening & Microgrid", agency: "DOE", amount: "$8,500,000", track: "GRID", status: "ACTIVE" },
    { id: "EP-B-03", title: "Middle-Mile Fiber Backbone", agency: "NTIA", amount: "$6,100,000", track: "BROADBAND", status: "PENDING" },
    { id: "EP-R-04", title: "Flood Mitigation & Drainage Control", agency: "FEMA", amount: "$4,800,000", track: "RESIL", status: "ACTIVE" }
];

const TRANSLATIONS = {
    EN: {
        tabInfra: "Infrastructure", tabLedger: "Grant Ledger", tabForm: "Stakeholder Review",
        titleInfra: "Mission Pillars: Infrastructure Sliders",
        titleLedger: "Master Grant Ledger",
        titleForm: "Stakeholder Review Portal"
    },
    ES: {
        tabInfra: "Infraestructura", tabLedger: "Registro de Subvenciones", tabForm: "Revisión de Partes Interesadas",
        titleInfra: "Pilares de la Misión: Deslizadores de Infraestructura",
        titleLedger: "Registro Maestro de Subvenciones",
        titleForm: "Portal de Revisión de Partes Interesadas"
    }
};

let currentLang = 'EN';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderSliders();
    renderLedger();
    bindEvents();
});

function renderSliders() {
    const grid = document.getElementById('slidersGrid');
    if (!grid) return;
    
    grid.innerHTML = HUBS.map(hub => `
        <div class="hub-card">
            <h3>${hub.id}: ${hub.name}</h3>
            <div class="slider-container" data-slider>
                <div class="slider-label before">Before</div>
                <img src="${hub.before}" class="slider-image before" alt="Before">
                <img src="${hub.after}" class="slider-image after" alt="After">
                <div class="slider-label after">After</div>
                <div class="slider-handle"></div>
            </div>
        </div>
    `).join('');

    attachSliderListeners();
}

function attachSliderListeners() {
    const containers = document.querySelectorAll('[data-slider]');
    containers.forEach(container => {
        const handle = container.querySelector('.slider-handle');
        const afterImg = container.querySelector('.slider-image.after');

        let isDragging = false;

        const move = (e) => {
            if (!isDragging) return;
            const rect = container.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const x = clientX - rect.left;
            const pos = Math.max(0, Math.min(x, rect.width));
            const percentage = (pos / rect.width) * 100;
            handle.style.left = `${percentage}%`;
            afterImg.style.clipPath = `inset(0 0 0 ${percentage}%)`;
        };

        container.addEventListener('mousedown', (e) => {
            isDragging = true;
            move(e);
        });

        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', () => isDragging = false);

        // Touch support
        container.addEventListener('touchstart', (e) => {
            isDragging = true;
            move(e);
        });
        window.addEventListener('touchmove', move);
        window.addEventListener('touchend', () => isDragging = false);
    });
}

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

    // NDA Consent Logic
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

    // Form Submit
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

    // Language Toggle
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', (e) => {
            currentLang = currentLang === 'EN' ? 'ES' : 'EN';
            e.target.textContent = currentLang;
            
            const t = TRANSLATIONS[currentLang];
            document.querySelectorAll('.tab-btn').forEach(btn => {
                const key = btn.dataset.tab;
                if(key === 'infrastructure') btn.textContent = t.tabInfra;
                if(key === 'ledger') btn.textContent = t.tabLedger;
                if(key === 'form') btn.textContent = t.tabForm;
            });
            
            const infraSection = document.getElementById('infrastructure');
            if (infraSection) {
                const h2 = infraSection.querySelector('h2');
                if (h2) h2.textContent = t.titleInfra;
            }
        });
    }
}
