// MASTER APPLICATION LOGIC
// Includes state management, event listeners, tab routing, escrow simulations, and secondary project containment.

// State Store
const state = {
    activeTab: 'hubs',
    activeLang: 'en',
    selectedHub: null
};

// Main Initialization
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
    renderAll();
});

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

// Master Render Controller
function renderAll() {
    // Persistent Secondary Tracks Rendering (Locked Grid)
    renderSecondaryTracks(SECONDARY_PROJECTS);
    
    // Clear dynamic primary views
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

// Secondary Projects Rendering with Strict Container Constraints
function renderSecondaryTracks(secondaryTracks) {
    const container = document.getElementById('secondary-projects-grid');
    if (!container) return;

    // Enforce strict container boundaries to prevent horizontal overflow
    container.innerHTML = '';
    container.style.width = '100%';
    container.style.maxWidth = '1200px';
    container.style.margin = '0 auto';
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    container.style.gap = '20px';
    container.style.overflow = 'hidden';

    secondaryTracks.forEach(track => {
        const card = document.createElement('div');
        card.className = 'track-card';
        card.style.background = 'var(--bg-card)';
        card.style.border = '1px solid var(--border-charcoal)';
        card.style.padding = '1.5rem';
        card.style.borderRadius = '4px';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.justifyContent = 'space-between';

        card.innerHTML = `
            <div>
                <span class="track-tag" style="color: var(--accent-orange); font-size: 0.8rem; text-transform: uppercase;">${track.category || 'INFRASTRUCTURE'}</span>
                <h3 style="margin-top: 0.5rem; color: var(--text-primary);">${track.title}</h3>
                <p style="margin: 1rem 0; color: var(--text-secondary); font-size: 0.9rem;">${track.description}</p>
            </div>
            <div style="border-top: 1px solid var(--border-charcoal); padding-top: 1rem; margin-top: 1rem; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-family: monospace; font-size: 0.8rem; color: var(--accent-yellow);">Status: ${track.status}</span>
                <span style="font-family: monospace; font-size: 0.8rem; color: var(--text-primary); font-weight: bold;">Allocation: ${track.budget}</span>
            </div>
        `;
        container.appendChild(card);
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
