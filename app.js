document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let isEs = false;
    let activeHub = 't1';

    // 1. Tab Switching (Section view toggles)
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section-content');

    const switchTab = (targetId) => {
        navButtons.forEach(b => b.classList.toggle('active', b.dataset.target === targetId));
        sections.forEach(s => s.classList.toggle('active', s.id === targetId));
    };

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.target));
    });

    // 2. Hub & Image Selector (App click interaction)
    const hubCards = document.querySelectorAll('.hub-card');
    const displayImage = document.getElementById('hubDisplayImage');

    const updateHubView = (trackId) => {
        activeHub = trackId;
        hubCards.forEach(card => {
            const isActive = card.dataset.track === trackId;
            card.classList.toggle('selected', isActive);
            if (isActive && displayImage) {
                displayImage.src = card.dataset.image;
                displayImage.alt = card.dataset.alt;
            }
        });
    };

    hubCards.forEach(card => {
        card.addEventListener('click', () => updateHubView(card.dataset.track));
    });

    // 3. Precinct Intake Form Handling
    const hazardForm = document.getElementById('hazardForm');
    if (hazardForm) {
        hazardForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                submittedAt: new Date().toISOString(),
                name: document.getElementById('name').value || 'Anonymous Community Member',
                precinct: document.getElementById('precinct').value,
                category: document.getElementById('category').value,
                description: document.getElementById('description').value
            };

            console.info("Hazard Logged for Ledger Sync:", formData);

            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = '✓ Logged to Precinct Intake';
            submitBtn.style.backgroundColor = 'var(--accent-green)';
            submitBtn.style.color = '#000';

            hazardForm.reset();

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.color = '';
            }, 3000);
        });
    }

    // 4. Bilingual Switcher (Text + Dynamic Elements)
    const langBtn = document.getElementById('langBtn');
    const updateInterfaceLanguage = (isSpanish) => {
        const title = document.getElementById('heroTitle');
        const subtitle = document.getElementById('heroSubtitle');

        if (isSpanish) {
            if (title) title.textContent = 'Convirtiendo dólares federales en acero, concreto y energía solar local.';
            if (subtitle) subtitle.textContent = 'Somos una unidad de ejecución en terreno, no una campaña política. Al conectar fondos federales de mitigación de desastres directamente con los activos de servicios públicos de la ciudad y el condado, aliviamos la carga operativa sin tocar los ingresos fiscales locales.';
        } else {
            if (title) title.textContent = 'Turning federal dollars into local steel, concrete, and solar.';
            if (subtitle) subtitle.textContent = 'We are a boots-on-the-ground execution unit—not a campaign. By matching federal disaster-mitigation grants directly to city and county utility assets, we relieve operational overhead without touching local tax revenue.';
        }

        // Re-trigger hub descriptions if they have data attributes
        hubCards.forEach(card => {
            const desc = card.querySelector('.hub-desc');
            if (desc) desc.textContent = isSpanish ? card.dataset.descEs : card.dataset.descEn;
        });
    };

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            isEs = !isEs;
            langBtn.textContent = isEs ? 'EN / ES' : 'ES / EN';
            updateInterfaceLanguage(isEs);
        });
    }
});
