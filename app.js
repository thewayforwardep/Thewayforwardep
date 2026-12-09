import { RESILIENCE_HUBS } from './tracks-data.js';

const translations = {
    en: {
        title: "The Nine Resilience Hubs",
        track1: "Track 1: Electric Microgrids & Storage",
        track2: "Track 2: Canal Solar & Water Security",
        track3: "Track 3: Closed-Loop Brackish RO Desalination",
        backup: "Backup",
        status: "Status"
    },
    es: {
        title: "Los Nueve Centros de Resiliencia",
        track1: "Eje 1: Microredes Eléctricas y Almacenamiento",
        track2: "Eje 2: Solar en Canales y Seguridad Hídrica",
        track3: "Eje 3: Desalalinización RO de Circuito Cerrado",
        backup: "Respaldo",
        status: "Estado"
    }
};

let currentLang = 'en';

function renderHubs() {
    const container = document.getElementById('hubs-container');
    if (!container) return;

    container.innerHTML = RESILIENCE_HUBS.map(hub => `
        <div class="card" data-track="${hub.track}">
            <h3>${hub.name}</h3>
            <p><strong>Track:</strong> ${hub.track}</p>
            <p><strong>Category:</strong> ${hub.category}</p>
            <p><strong>Capacity:</strong> ${hub.capacity}</p>
            <p><strong>Storage:</strong> ${hub.bessCapacity || hub.brineManagement}</p>
            <p><strong>Location:</strong> ${hub.location}</p>
        </div>
    `).join('');
}

function setupLangToggle() {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentLang = e.target.getAttribute('data-lang');
            document.documentElement.lang = currentLang;
            // Update UI text based on translations[currentLang]
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderHubs();
    setupLangToggle();
});
