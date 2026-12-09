import { RESILIENCE_HUBS } from './tracks-data.js';

function renderHubs() {
    const container = document.getElementById('hubs-container');
    if (!container) return;

    container.innerHTML = RESILIENCE_HUBS.map(hub => `
        <div class="card" data-track="${hub.track}">
            <h3>${hub.name}</h3>
            <p><strong>Track:</strong> ${hub.track}</p>
            <p><strong>Category:</strong> ${hub.category}</p>
            <p><strong>Capacity:</strong> ${hub.capacity}</p>
            <p><strong>Storage/Water:</strong> ${hub.bessCapacity || hub.brineManagement}</p>
            <p><strong>Location:</strong> ${hub.location}</p>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderHubs();
});
