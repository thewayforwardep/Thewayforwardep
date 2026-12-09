document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  setupLanguageSwitcher();
  setupTabNavigation();
  setupHubClickHandlers();
  setupFormHandlers();
  renderHubs();
}

/******************************************
 * 1. BILINGUAL LANGUAGE SWITCHER
 ******************************************/
function setupLanguageSwitcher() {
  const switchBtn = document.getElementById('lang-switch');
  if (!switchBtn) return;

  switchBtn.addEventListener('click', () => {
    const currentLang = document.documentElement.lang || 'en';
    const newLang = currentLang === 'en' ? 'es' : 'en';
    applyLanguage(newLang);
  });
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  const switchBtn = document.getElementById('lang-switch');
  if (switchBtn) {
    switchBtn.textContent = lang === 'en' ? 'ES' : 'EN';
    switchBtn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a Español' : 'Switch to English');
  }

  document.querySelectorAll('[data-i18n-en]').forEach((el) => {
    el.textContent = lang === 'en' ? el.getAttribute('data-i18n-en') : el.getAttribute('data-i18n-es');
  });

  document.querySelectorAll('[data-i18n-placeholder-en]').forEach((el) => {
    el.placeholder = lang === 'en' ? el.getAttribute('data-i18n-placeholder-en') : el.getAttribute('data-i18n-placeholder-es');
  });
}

/******************************************
 * 2. TAB NAVIGATION
 ******************************************/
function setupTabNavigation() {
  const navButtons = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.app-section');

  navButtons.forEach((button) => {
    button.addEventListener('click', () => {
      navButtons.forEach((btn) => btn.classList.remove('active'));
      sections.forEach((sec) => sec.classList.remove('active'));

      button.classList.add('active');
      const targetId = button.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });
}

/******************************************
 * 3. HUB CLICK HANDLERS & MEDIA SLIDERS
 ******************************************/
function setupHubClickHandlers() {
  const hubCards = document.querySelectorAll('.hub-card');
  const viewerModal = document.getElementById('hub-viewer-modal');
  const closeBtn = document.querySelector('.modal-close');

  hubCards.forEach((card) => {
    card.addEventListener('click', () => {
      const hubId = card.getAttribute('data-hub-id');
      populateAndOpenViewer(hubId);
    });
  });

  if (closeBtn && viewerModal) {
    closeBtn.addEventListener('click', () => {
      viewerModal.classList.remove('active');
    });

    viewerModal.addEventListener('click', (e) => {
      if (e.target === viewerModal) {
        viewerModal.classList.remove('active');
      }
    });
  }
}

function initSlider(mediaArray) {
  let currentIndex = 0;
  const stageImg = document.getElementById('modal-main-image');
  const captionEl = document.getElementById('modal-caption');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const thumbnailsContainer = document.getElementById('slider-thumbnails');

  if (!stageImg) return;

  function updateSlide(index) {
    currentIndex = index;
    const media = mediaArray[currentIndex];
    stageImg.src = media.url;
    stageImg.alt = media.caption;
    if (captionEl) captionEl.textContent = media.caption;

    const thumbButtons = thumbnailsContainer.querySelectorAll('.thumb-btn');
    thumbButtons.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === currentIndex);
    });
  }

  prevBtn.onclick = () => {
    const nextIdx = (currentIndex - 1 + mediaArray.length) % mediaArray.length;
    updateSlide(nextIdx);
  };

  nextBtn.onclick = () => {
    const nextIdx = (currentIndex + 1) % mediaArray.length;
    updateSlide(nextIdx);
  };

  thumbnailsContainer.innerHTML = '';
  mediaArray.forEach((media, idx) => {
    const thumbBtn = document.createElement('button');
    thumbBtn.className = `thumb-btn ${idx === 0 ? 'active' : ''}`;
    const img = document.createElement('img');
    img.src = media.url;
    img.alt = 'Thumbnail';
    thumbBtn.appendChild(img);
    thumbBtn.onclick = () => updateSlide(idx);
    thumbnailsContainer.appendChild(thumbBtn);
  });

  updateSlide(0);
}

/******************************************
 * 4. PRECINCT FORM SUBMISSION HANDLER
 ******************************************/
function setupFormHandlers() {
  const form = document.getElementById('precinct-form');
  const toast = document.getElementById('intake-toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const location = document.getElementById('field-location').value;
    const priority = document.getElementById('field-priority').value;
    const description = document.getElementById('field-description').value;
    const contact = document.getElementById('field-contact').value;

    const payload = {
      timestamp: new Date().toISOString(),
      location,
      priority,
      description,
      contact
    };

    console.log('Dispatching operational payload:', payload);

    if (toast) {
      toast.classList.add('visible');
      setTimeout(() => {
        toast.classList.remove('visible');
      }, 4000);
    }

    form.reset();
  });
}

/******************************************
 * 5. DYNAMIC HUBS & DATA RENDERING
 ******************************************/
function renderHubs() {
  const container = document.getElementById('hubs-grid');
  if (!container || typeof TRACK_DATA === 'undefined') return;

  container.innerHTML = '';

  TRACK_DATA.forEach((track) => {
    const card = document.createElement('div');
    card.className = 'hub-card';
    card.setAttribute('data-hub-id', track.id);
    card.innerHTML = `
      <div class="hub-thumbnail-wrap">
        <img src="${track.media[0]?.url || 'placeholder.jpg'}" alt="${track.title}" loading="lazy">
        <span class="media-count-badge">${track.media.length}</span>
      </div>
      <div class="hub-body">
        <span class="hub-tag">${track.tag}</span>
        <h3>${track.title}</h3>
        <p>${track.summary}</p>
        <span class="hub-action">Open Specs & Gallery →</span>
      </div>
    `;

    card.addEventListener('click', () => {
      populateAndOpenViewer(track.id);
    });

    container.appendChild(card);
  });
}

function populateAndOpenViewer(hubId) {
  const viewerModal = document.getElementById('hub-viewer-modal');
  const track = TRACK_DATA.find((t) => t.id === hubId);
  if (!track || !viewerModal) return;

  document.getElementById('modal-title').textContent = track.title;
  document.getElementById('modal-subtitle').textContent = track.subtitle;
  document.getElementById('modal-specs-list').innerHTML = track.specs
    .map((spec) => `<li><strong>${spec.label}:</strong> ${spec.value}</li>`)
    .join('');

  initSlider(track.media);

  viewerModal.classList.add('active');
}
