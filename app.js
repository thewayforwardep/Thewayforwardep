// Master Application Controller - The Way Forward, Inc.

import { tracksData } from './tracks-data.js';

class Application {
  constructor() {
    this.currentLang = 'en';
    this.activeTab = 'dashboard';
    this.activeBucket = '64';
    this.animFrame = null;
    this.animProgress = 0;
    
    this.init();
  }

  init() {
    this.bindEvents();
    this.render();
    this.startAnimationLoop();
  }

  bindEvents() {
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.addEventListener('click', (e) => this.switchLanguage(e.target.dataset.lang));
    });

    document.querySelectorAll('[data-tab]').forEach(el => {
      el.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
    });

    document.querySelectorAll('.bucket-btn').forEach(el => {
      el.addEventListener('click', (e) => this.selectBucket(e.currentTarget.dataset.bucket));
    });

    document.querySelectorAll('.secondary-node').forEach(el => {
      el.addEventListener('mouseenter', (e) => this.highlightSecondaryNode(e.currentTarget.dataset.node));
    });
  }

  switchLanguage(lang) {
    if (this.currentLang === lang) return;
    this.currentLang = lang;
    this.render();
  }

  switchTab(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll('.tab-view').forEach(view => {
      view.classList.toggle('active', view.dataset.id === tabName);
    });
    this.render();
  }

  selectBucket(bucketId) {
    this.activeBucket = bucketId;
    this.updateBucketUI();
  }

  calculateEscrow(amount) {
    const splits = tracksData.escrowSplits[this.activeBucket];
    return {
      operational: Math.round(amount * splits.operational),
      reserve: Math.round(amount * splits.reserve),
      escrow: Math.round(amount * splits.escrow),
      monitoring: Math.round(amount * splits.monitoring),
      capitalized: Math.round(amount * splits.capitalized)
    };
  }

  render() {
    this.renderHeader();
    if (this.activeTab === 'dashboard') {
      this.renderHubs();
      this.renderMasterLedger();
    }
    this.renderSecondaryRoutes();
  }

  renderHeader() {
    const strings = tracksData.translations[this.currentLang];
    document.getElementById('header-title').textContent = strings.header.title;
    document.getElementById('header-subtitle').textContent = strings.header.subtitle;
  }

  renderHubs() {
    const hubContainer = document.getElementById('hubs-container');
    hubContainer.innerHTML = tracksData.hubs.map(hub => {
      const math = this.calculateEscrow(hub.allocation);
      return `
        <div class="hub-card" data-id="${hub.id}">
          <h3>${hub.name[this.currentLang]}</h3>
          <p>${hub.location}</p>
          <div class="escrow-breakdown">
            <span>Operational: ${math.operational.toLocaleString()}</span>
            <span>Reserve: ${math.reserve.toLocaleString()}</span>
            <span>Escrow: ${math.escrow.toLocaleString()}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  renderMasterLedger() {
    const ledgerContainer = document.getElementById('ledger-body');
    const logs = this.activeBucket === '100' ? tracksData.grantLedger.master : tracksData.grantLedger.splitView;

    ledgerContainer.innerHTML = logs.map(entry => `
      <tr class="ledger-row" data-grant="${entry.grantId}">
        <td>${entry.timestamp}</td>
        <td>${entry.grantId}</td>
        <td>${entry.amount.toLocaleString()}</td>
        <td>${entry.routingTarget}</td>
        <td><span class="status-pill">${entry.state}</span></td>
      </tr>
    `).join('');
  }

  updateBucketUI() {
    document.querySelectorAll('.bucket-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.bucket === this.activeBucket);
    });

    const impactTextEl = document.getElementById('impact-analysis-text');
    impactTextEl.textContent = tracksData.impactThresholds[this.activeBucket].analysis[this.currentLang];

    this.renderMasterLedger();
  }

  renderSecondaryRoutes() {
    const vizStage = document.getElementById('visualization-stage');
    vizStage.innerHTML = tracksData.secondaryNodes.map(node => `
      <div class="secondary-node" data-node="${node.id}">
        <h4>${node.title[this.currentLang]}</h4>
        <div class="node-icon">${node.type}</div>
      </div>
    `).join('');
  }

  highlightSecondaryNode(nodeId) {
    document.querySelectorAll('.secondary-node').forEach(node => {
      node.classList.toggle('highlighted', node.dataset.node === nodeId);
    });
  }

  startAnimationLoop() {
    const animate = () => {
      this.animProgress = (this.animProgress + 0.5) % 100;
      this.updateAnimationStageCSS();
      this.animFrame = requestAnimationFrame(animate);
    };
    this.animFrame = requestAnimationFrame(animate);
  }

  updateAnimationStageCSS() {
    const root = document.documentElement;
    root.style.setProperty('--anim-progress', `${this.animProgress}%`);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.appInstance = new Application();
});
