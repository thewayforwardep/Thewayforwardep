// Consolidated App Logic
const translations = {
  'en-US': {
    welcome: 'The Way Forward',
    subtitle: 'Energy and Water Security for Eagle Pass',
  },
  'es-MX': {
    welcome: 'El Camino Adelante',
    subtitle: 'Seguridad Energética e Hídrica para Eagle Pass',
  }
};

let currentLang = 'en-US';

// Bilingual Set Language
function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

// Web Speech Synthesis
function speakText(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang;
    window.speechSynthesis.speak(utterance);
  }
}

// Search Filter Engine
function setupSearchFilter() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.filter-item').forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

// Precinct Hazard Form Handler
function setupHazardForm() {
  const form = document.getElementById('hazard-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log('Hazard report logged:', data);
    alert('Report submitted to municipal operations.');
    form.reset();
  });
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  setupSearchFilter();
  setupHazardForm();

  // Language Toggle Listener
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'en-US' ? 'es-MX' : 'en-US';
      setLanguage(nextLang);
    });
  }

  // Audio Toggle Button
  const speakBtn = document.getElementById('speak-btn');
  if (speakBtn) {
    speakBtn.addEventListener('click', () => {
      const title = document.querySelector('[data-i18n="welcome"]').textContent;
      const subtitle = document.querySelector('[data-i18n="subtitle"]').textContent;
      speakText(`${title}. ${subtitle}`);
    });
  }
});
