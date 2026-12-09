// Bilingual Dictionary
const translations = {
    "en": {
        "nav-brand": "THE WAY FORWARD EP",
        "nav-portal": "Community Portal",
        "nav-tech": "Technical Blueprint",
        "nav-ledger": "Funding Ledger",
        "hero-title": "Regional Energy & Water Security",
        "hero-subtitle": "Solar Microgrids, LFP Storage & Water Reclamation for Eagle Pass, El Indio, and Quemado.",
        "zero-tax-title": "Zero Local Tax Burden",
        "zero-tax-desc": "100% funded through Federal EPA Grid Resilience Grants and Inflation Reduction Act Direct-Pay Credits.",
        // Add additional keys matching data-i18n attributes
    },
    "es": {
        "nav-brand": "EL CAMINO A SEGUIR EP",
        "nav-portal": "Portal Comunitario",
        "nav-tech": "Plano Técnico",
        "nav-ledger": "Libro de Finanzas",
        "hero-title": "Seguridad Energética e Hídrica Regional",
        "hero-subtitle": "Microredes Solares, Almacenamiento LFP y Recuperación de Agua para Eagle Pass, El Indio y Quemado.",
        "zero-tax-title": "Cero Carga Fiscal Local",
        "zero-tax-desc": "100% financiado a través de Subvenciones Federales de Resiliencia de la Red de la EPA y Créditos de Pago Directo de la Ley de Reducción de la Inflación.",
        // Matches matching keys
    }
};

let currentLang = 'en';

// Apply translations to DOM
function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    document.documentElement.setAttribute('lang', lang);
}

// Search Filter Engine
function setupSearch() {
    const searchInput = document.getElementById('hazard-search');
    const cards = document.querySelectorAll('.hazard-card');

    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(term) ? 'flex' : 'none';
        });
    });
}

// Precinct Form Submission
function setupForm() {
    const form = document.getElementById('hazard-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Report received. Logged for municipal operations review.");
        form.reset();
    });
}

// Toggle Switch Listener
function setupLanguageToggle() {
    const toggle = document.getElementById('lang-toggle');
    if (!toggle) return;

    toggle.addEventListener('change', (e) => {
        const newLang = e.target.checked ? 'es' : 'en';
        setLanguage(newLang);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupSearch();
    setupForm();
    setupLanguageToggle();
});
