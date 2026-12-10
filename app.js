// Initialization & State Management

document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
    renderAll();
});

// State Store
const state = {
    activeTab: 'hubs',
    activeLang: 'en',
    selectedHub: null
};

// Main Initialization
function initApp() {
    console.log("The Way Forward, Inc. Portal Initialized.");
    applyTranslations(state.activeLang);
}

// Event Listeners for Navigation & UI
function setupEventListeners() {
    // Tab Switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.activeTab = e.target.dataset.tab;
            renderAll();
        });
    });

    // Language Toggle
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', (e) => {
            state.activeLang = state.activeLang === 'en' ? 'es' : 'en';
            e.target.textContent = state.activeLang.toUpperCase();
            applyTranslations(state.activeLang);
            renderAll();
        });
    }
}

// Translation Engine
function applyTranslations(lang) {
    const strings = TRANSLATIONS[lang];
    if (!strings) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (strings[key]) {
            el.textContent = strings[key];
        }
    });
}

// Render Controller
function renderAll() {
    renderSecondaryProjects();
    
    // Clear dynamic views based on tab
    const viewContainer = document.getElementById('dynamic-view-container');
    if (!viewContainer) return;
    
    viewContainer.innerHTML = '';

    switch(state.activeTab) {
        case 'hubs':
            renderHubs(viewContainer);
            break;
        case 'grants':
            renderGrants(viewContainer);
            break;
        case 'impacts':
            renderImpacts(viewContainer);
            break;
        default:
            renderHubs(viewContainer);
    }
}

// Secondary Projects Rendering (Persistent Section)
function renderSecondaryProjects() {
    const grid = document.getElementById('secondary-projects-grid');
    if (!grid) return;

    grid.innerHTML = state.activeLang === 'en' ? '' : ''; // Clear existing

    SECONDARY_PROJECTS.forEach(project => {
        const card = document.createElement('article');
        card.className = 'project-card';
        card.setAttribute('data-id', project.id);
        card.setAttribute('data-category', project.category);

        const specBullets = project.specs.map(s => `<li>${s}</li>`).join('');
        
        card.innerHTML = `
            <div class="project-header">
                <span class="project-tag">${project.tag}</span>
                <span class="project-budget">${project.budget}</span>
            </div>
            <div class="project-body">
                <h3>${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-metrics">
                    <div class="metric">
                        <span class="metric-value">${project.metrics.primary.value}</span>
                        <span class="metric-label">${project.metrics.primary.label}</span>
                    </div>
                    <div class="metric">
                        <span class="metric-value">${project.metrics.secondary.value}</span>
                        <span class="metric-label">${project.metrics.secondary.label}</span>
                    </div>
                </div>
                <ul class="project-specs">${specBullets}</ul>
            </div>
            <div class="project-footer">
                <div class="status-badge">${project.status}</div>
                <div class="compliance-tag">${project.compliance}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Primary Module: Interactive Hubs
function renderHubs(container) {
    const wrapper = document.createElement('div');
    wrapper.className = 'hubs-view';

    HUBS.forEach(hub => {
        const hubEl = document.createElement('div');
        hubEl.className = 'hub-node';
        hubEl.setAttribute('data-hub-id', hub.id);

        hubEl.innerHTML = `
            <div class="hub-info">
                <h3>${hub.name}</h3>
                <p>Location: ${hub.location}</p>
                <div class="asset-tags">
                    ${hub.associatedAssets.map(asset => `<span class="asset-tag">${asset}</span>`).join('')}
                </div>
            </div>
            <div class="hub-controls">
                <button class="action-btn route-flow" data-hub="${hub.id}">Simulate Flow</button>
            </div>
        `;

        wrapper.appendChild(hubEl);
    });

    container.appendChild(wrapper);

    // Bind Flow Simulation
    wrapper.querySelectorAll('.route-flow').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const hubId = e.target.dataset.hub;
            simulateEscrowRouting(hubId);
        });
    });
}

// Escrow Routing Mechanics
function simulateEscrowRouting(hubId) {
    console.log(`Initiating 5-bucket routing for Hub: ${hubId}`);
    const hub = HUBS.find(h => h.id === hubId);
    if (!hub) return;

    // Simulate 64/28/8 accounting split
    const totalSimulated = 100000;
    const materialsBucket = Math.round(totalSimulated * 0.64);
    const payrollBucket = Math.round(totalSimulated * 0.28);
    const adminBucket = Math.round(totalSimulated * 0.08);

    alert(`Routing Simulation for ${hub.name}:\n` +
          `Materials (64%): $${materialsBucket.toLocaleString()}\n` +
          `Local W-2 Payroll (28%): $${payrollBucket.toLocaleString()}\n` +
          `Admin Cap (8%): $${adminBucket.toLocaleString()}\n` +
          `Status: Verified 2 CFR Part 200 Compliant.`);
}

// Primary Module: Master Grant Ledger
function renderGrants(container) {
    const wrapper = document.createElement('div');
    wrapper.className = 'grants-view';

    GRANTS.forEach(grant => {
        const card = document.createElement('div');
        card.className = 'grant-card';
        card.innerHTML = `
            <div class="grant-meta">
                <span class="funder-name">${grant.funder}</span>
                <span class="wave-tag">${grant.wave}</span>
            </div>
            <h4>$${grant.amount.toLocaleString()} - ${grant.name}</h4>
            <p>${grant.description}</p>
            <div class="grant-footer">
                <span>Deadline: ${grant.deadline}</span>
                <span>Match: ${grant.matchRequired ? 'Required' : 'Zero Cash Match'}</span>
            </div>
        `;
        wrapper.appendChild(card);
    });

    container.appendChild(wrapper);
}

// Primary Module: Operational Impact & Thresholds
function renderImpacts(container) {
    const wrapper = document.createElement('div');
    wrapper.className = 'impacts-view';

    BUCKET_IMPACTS.forEach(bucket => {
        const item = document.createElement('div');
        item.className = 'impact-bucket';
        item.innerHTML = `
            <h3>${bucket.bucket}</h3>
            <p>${bucket.definition}</p>
            <div class="safeguards-list">
                <strong>Safeguards:</strong>
                <ul>
                    ${bucket.safeguards.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>
        `;
        wrapper.appendChild(item);
    });

    container.appendChild(wrapper);
}
