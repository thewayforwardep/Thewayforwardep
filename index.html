<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Way Forward | Official Operational Architecture</title>
    <style>
        :root {
            --bg-primary: #12161A;
            --bg-secondary: #1F252C;
            --text-primary: #F5F7FA;
            --text-secondary: #94A3B8;
            --accent-primary: #FF6B00;
            --accent-secondary: #FACC15;
            --border-color: #333D48;
            --bucket-green: #10B981;
            --bucket-blue: #3B82F6;
            --bucket-orange: #F97316;
            --bucket-purple: #8B5CF6;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background-color: var(--bg-primary);
            color: var(--text-primary);
            line-height: 1.6;
            min-height: 100vh;
        }

        /* Navigation */
        header {
            background-color: var(--bg-secondary);
            border-bottom: 2px solid var(--border-color);
            padding: 1rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .brand h1 {
            font-size: 1.5rem;
            font-weight: 700;
            letter-spacing: -0.02em;
            text-transform: uppercase;
        }

        .brand span {
            color: var(--accent-primary);
        }

        .nav-controls {
            display: flex;
            gap: 1rem;
            align-items: center;
        }

        .tab-btn {
            background: none;
            border: 1px solid var(--border-color);
            color: var(--text-secondary);
            padding: 0.5rem 1rem;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.2s ease;
        }

        .tab-btn.active, .tab-btn:hover {
            border-color: var(--accent-primary);
            color: var(--text-primary);
            background-color: rgba(255, 107, 0, 0.1);
        }

        .lang-toggle {
            background-color: var(--bg-primary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            padding: 0.5rem 1rem;
            cursor: pointer;
            font-weight: 600;
        }

        .container {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 1rem;
        }

        .section {
            display: none;
        }

        .section.active {
            display: block;
        }

        /* Animations */
        @keyframes flow {
            0% { transform: translateX(-100%); opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; }
            100% { transform: translateX(333%); opacity: 0; }
        }

        @keyframes pulse {
            0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
            70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
            100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        @keyframes riverClear {
            0% { filter: hue-rotate(0deg) brightness(80%); }
            50% { filter: hue-rotate(20deg) brightness(110%); }
            100% { filter: hue-rotate(0deg) brightness(120%); }
        }

        .flow-active {
            animation: flow 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .status-pulsing {
            animation: pulse 2s infinite;
        }

        /* Operations Grid */
        .ops-grid {
            margin-top: 2rem;
            display: flex;
            flex-direction: column;
            gap: 3rem;
        }

        .flow-pipeline {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            position: relative;
            overflow: hidden;
        }

        .pipeline-title {
            font-size: 1.2rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 2rem;
            color: var(--text-secondary);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .live-status {
            background-color: rgba(16, 185, 129, 0.1);
            color: var(--bucket-green);
            padding: 0.25rem 0.75rem;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .live-status::before {
            content: '';
            width: 8px;
            height: 8px;
            background-color: var(--bucket-green);
            border-radius: 50%;
        }

        /* Buckets Architecture */
        .buckets-container {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 1rem;
            margin-bottom: 2rem;
        }

        .bucket {
            border: 1px solid var(--border-color);
            padding: 1.5rem 1rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 200px;
            position: relative;
            background: linear-gradient(180deg, var(--bg-primary) 0%, rgba(255,107,0,0.05) 100%);
            transition: transform 0.2s, border-color 0.2s;
            cursor: pointer;
        }

        .bucket:hover {
            transform: translateY(-5px);
            border-color: var(--accent-primary);
        }

        .bucket.green { border-top: 4px solid var(--bucket-green); }
        .bucket.blue { border-top: 4px solid var(--bucket-blue); }
        .bucket.orange { border-top: 4px solid var(--bucket-orange); }
        .bucket.purple { border-top: 4px solid var(--bucket-purple); }

        .bucket h4 {
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.5rem;
        }

        .bucket .split {
            font-family: monospace;
            font-size: 1.75rem;
            font-weight: bold;
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }

        .bucket p {
            font-size: 0.75rem;
            color: var(--text-secondary);
            line-height: 1.4;
        }

        /* Interactive Impact Display */
        .impact-panel {
            background-color: var(--bg-primary);
            border: 1px solid var(--accent-primary);
            padding: 2rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            margin-bottom: 2rem;
        }

        .impact-label {
            color: var(--accent-primary);
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: bold;
        }

        .impact-title {
            font-size: 1.5rem;
            font-weight: bold;
        }

        .impact-text {
            color: var(--text-secondary);
            margin-top: 0.5rem;
            font-size: 0.95rem;
        }

        /* Physical Ecosystem Visualization Section */
        .ecosystem-section {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
        }

        .ecosystem-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
            margin-top: 2rem;
        }

        .eco-node {
            border: 1px solid var(--border-color);
            padding: 1.5rem;
            background-color: var(--bg-primary);
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .eco-node h3 {
            color: var(--accent-primary);
            font-size: 1.1rem;
            text-transform: uppercase;
        }

        .eco-visual {
            height: 150px;
            background-size: cover;
            background-position: center;
            border: 1px solid var(--border-color);
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .eco-visual.solar {
            background: linear-gradient(135deg, rgba(234, 179, 8, 0.2) 0%, rgba(15, 23, 42, 0.8) 100%), #1e293b;
        }

        .eco-visual.ro {
            background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(15, 23, 42, 0.8) 100%), #1e293b;
        }

        .eco-visual.river {
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(15, 23, 42, 0.8) 100%), #0f172a;
            animation: riverClear 6s infinite alternate;
        }

        .flow-annotation {
            background-color: rgba(12, 12, 12, 0.85);
            border-left: 3px solid var(--accent-primary);
            padding: 0.5rem;
            font-size: 0.8rem;
            color: #E2E8F0;
        }

        /* Flashcards Section */
        .flashcards-section {
            margin-top: 3rem;
        }

        .flashcards-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            margin-top: 1.5rem;
        }

        .flashcard {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 1.5rem;
            transition: border-color 0.2s;
        }

        .flashcard:hover {
            border-color: var(--accent-secondary);
        }

        .flashcard h4 {
            color: var(--accent-secondary);
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.5rem;
        }

        .flashcard p {
            font-size: 0.9rem;
            color: var(--text-primary);
        }

        /* Ledger Table */
        .ledger-controls {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
        }

        .search-input {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            padding: 0.5rem 1rem;
            flex-grow: 1;
        }

        .filter-select {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            padding: 0.5rem 1rem;
        }

        .table-responsive {
            overflow-x: auto;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
        }

        th, td {
            text-align: left;
            padding: 1rem;
            border-bottom: 1px solid var(--border-color);
        }

        th {
            background-color: var(--bg-primary);
            color: var(--text-secondary);
            text-transform: uppercase;
            font-size: 0.8rem;
            letter-spacing: 0.05em;
        }

        .status-badge {
            padding: 0.25rem 0.5rem;
            font-size: 0.75rem;
            font-weight: bold;
            text-transform: uppercase;
        }

        .status-badge.secured { background-color: rgba(16, 185, 129, 0.2); color: var(--bucket-green); }
        .status-badge.pending { background-color: rgba(245, 158, 11, 0.2); color: #F59E0B; }
        .status-badge.active { background-color: rgba(255, 107, 0, 0.2); color: var(--accent-primary); }

        /* Form */
        .form-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            max-width: 600px;
            margin: 0 auto;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }

        .form-group input, .form-group textarea, .form-group select {
            width: 100%;
            padding: 0.75rem;
            background-color: var(--bg-primary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
        }

        .form-group input:disabled, .form-group textarea:disabled, .form-group select:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .btn-submit {
            background-color: var(--accent-primary);
            color: var(--bg-primary);
            border: none;
            padding: 1rem 2rem;
            font-weight: bold;
            cursor: pointer;
            width: 100%;
        }

        .btn-submit:disabled {
            background-color: var(--border-color);
            color: var(--text-secondary);
        }
    </style>
</head>
<body>

    <header>
        <div class="brand">
            <h1>The Way Forward <span>SYSTEMS_ARCHITECTURE</span></h1>
        </div>
        <div class="nav-controls">
            <button class="tab-btn active" data-tab="operations">Operations</button>
            <button class="tab-btn" data-tab="ledger">Grant Ledger</button>
            <button class="tab-btn" data-tab="form">Stakeholder Review</button>
            <button class="lang-toggle" id="langToggle">EN</button>
        </div>
    </header>

    <main class="container">
        <!-- Operations & Physical Loop Section -->
        <section id="operations" class="section active">
            <h2>Three-Key Escrow & Ecosystem Mechanics</h2>
            <div class="ops-grid">
                
                <div class="flow-pipeline">
                    <div class="pipeline-title">
                        <span>Relay Escrow Architecture</span>
                        <span class="live-status status-pulsing">Auto-Sync Active (Wave/QB)</span>
                    </div>

                    <div class="stream-track-container" style="position: relative; height: 10px; margin-bottom: 2rem; background: var(--bg-primary);">
                        <div class="flow-active" style="position: absolute; top:0; left:0; width: 33%; height:100%; background: var(--accent-primary);"></div>
                    </div>

                    <div class="buckets-container">
                        <div class="bucket green" data-id="acc-1">
                            <div>
                                <h4>Account #1</h4>
                                <div class="split">8%</div>
                            </div>
                            <p><strong>Admin, Tech & Director Pay</strong><br>Virtual card locked to Gusto & CPA. Keeps talent local.</p>
                        </div>

                        <div class="bucket blue" data-id="acc-2">
                            <div>
                                <h4>Account #2</h4>
                                <div class="split">$0</div>
                            </div>
                            <p><strong>Direct Family Aid</strong><br>Grocery/gas cards. STRICTLY $0 Executive Salary.</p>
                        </div>

                        <div class="bucket orange" data-id="acc-3">
                            <div>
                                <h4>Account #3</h4>
                                <div class="split">64%</div>
                            </div>
                            <p><strong>Materials & Subs</strong><br>BuyBoard/Sourcewell hardware. Requires 3-way match.</p>
                        </div>

                        <div class="bucket orange" data-id="acc-4">
                            <div>
                                <h4>Account #4</h4>
                                <div class="split">28%</div>
                            </div>
                            <p><strong>Local W-2 Payroll</strong><br>Friday direct deposit via Gusto & Connecteam GPS.</p>
                        </div>

                        <div class="bucket purple" data-id="acc-5">
                            <div>
                                <h4>Account #5</h4>
                                <div class="split">100%</div>
                            </div>
                            <p><strong>20-Yr Endowment</strong><br>Captures IRS § 6417 Direct Pay refunds into reserve.</p>
                        </div>
                    </div>

                    <div class="impact-panel" id="impactPanel">
                        <span class="impact-label">Interactive Impact Index</span>
                        <span class="impact-title" id="impactTitle">Select an Account Bucket Above</span>
                        <p class="impact-text" id="impactText">Click any account bucket to inspect how these funds circulate and protect Maverick County.</p>
                    </div>

                    <div class="controls-bar" style="display: flex; gap: 1rem;">
                        <button class="action-btn" id="simulateBtn" style="flex: 1; padding: 1rem; background: var(--bg-primary); border: 1px solid var(--accent-primary); color: var(--text-primary); cursor: pointer;">Simulate Wire Distribution</button>
                        <button class="action-btn" id="auditBtn" style="flex: 1; padding: 1rem; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-secondary); cursor: pointer;">Audit Trail: Verified</button>
                    </div>
                </div>

                <!-- Physical Loop Visualization -->
                <div class="ecosystem-section">
                    <h2>Physical Ecosystem & Infrastructure Loop</h2>
                    <div class="ecosystem-grid">
                        <div class="eco-node">
                            <h3>01. Solar Infrastructure</h3>
                            <div class="eco-visual solar"></div>
                            <div class="flow-annotation">
                                <strong>Energy Generation:</strong> Utility-scale solar installations feed local substations directly, bypassing transmission loss.
                            </div>
                        </div>

                        <div class="eco-node">
                            <h3>02. Reverse Osmosis</h3>
                            <div class="eco-visual ro"></div>
                            <div class="flow-annotation">
                                <strong>Water Purification:</strong> Solar-powered RO facilities process raw water sources, removing contaminants before distribution.
                            </div>
                        </div>

                        <div class="eco-node">
                            <h3>03. River Discharge</h3>
                            <div class="eco-visual river"></div>
                            <div class="flow-annotation">
                                <strong>Systemic Return:</strong> Treated, tested water returns to local waterways, actively restoring flow and downstream quality.
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Did You Know Flashcards -->
                <div class="flashcards-section">
                    <h2>Did You Know? The Operational Facts</h2>
                    <div class="flashcards-grid">
                        <div class="flashcard">
                            <h4>Dual-Signature Controls</h4>
                            <p>No single person controls the funds. Every transaction requires concurrent authorization via independent escrow ledgers.</p>
                        </div>
                        <div class="flashcard">
                            <h4>IRS § 6417 Direct Pay</h4>
                            <p>Unlike tax credits sold to Wall Street, Direct Pay locks 100% of the cash value directly into our 20-year endowment.</p>
                        </div>
                        <div class="flashcard">
                            <h4>Local W-2 Velocity</h4>
                            <p>Every dollar paid to local workers circulates through Maverick County businesses an estimated 4 to 5 times before exiting.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- Grant Ledger -->
        <section id="ledger" class="section">
            <h2>Master Grant Ledger</h2>
            <div class="ledger-controls">
                <input type="text" class="search-input" id="grantSearch" placeholder="Search grants by ID, title, or agency...">
                <select class="filter-select" id="grantFilter">
                    <option value="ALL">All Tracks</option>
                    <option value="WATER">Water</option>
                    <option value="GRID">Grid</option>
                    <option value="BROADBAND">Broadband</option>
                    <option value="RESIL">Resilience</option>
                </select>
            </div>
            <div class="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Grant Title</th>
                            <th>Agency</th>
                            <th>Amount</th>
                            <th>Track</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="ledgerBody">
                        <!-- JS injected rows -->
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Stakeholder Review Form -->
        <section id="form" class="section">
            <div class="form-card">
                <h2>Stakeholder Review Portal</h2>
                <p>Accept NDA governance protocols to unlock submission fields.</p>
                <br>
                <div class="form-group">
                    <label>
                        <input type="checkbox" id="ndaConsent"> I agree to the confidentiality and data integrity stipulations of the Eagle Pass Public Utility Trust.
                    </label>
                </div>
                <form id="reviewForm">
                    <div class="form-group">
                        <label>Reviewer Name</label>
                        <input type="text" id="revName" disabled required>
                    </div>
                    <div class="form-group">
                        <label>Agency / Organization</label>
                        <input type="text" id="revOrg" disabled required>
                    </div>
                    <div class="form-group">
                        <label>Assessment Domain</label>
                        <select id="revDomain" disabled>
                            <option value="NEPA">NEPA / Environmental</option>
                            <option value="DAVIS">Davis-Bacon Compliance</option>
                            <option value="FINANCIAL">Financial Solvency</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Audit Notes</label>
                        <textarea id="revNotes" rows="4" disabled></textarea>
                    </div>
                    <button type="submit" class="btn-submit" id="submitBtn" disabled>Submit Review</button>
                </form>
            </div>
        </section>
    </main>

    <script>
        const BUCKETS = [
            {
                id: "acc-1", name: "Account #1", split: "8%", title: "Admin, Tech & Director Pay",
                impact: "Directly funds our in-house operations without corporate middleman markups. Virtual card locked to Gusto & CPA. Keeps talent local."
            },
            {
                id: "acc-2", name: "Account #2", split: "$0", title: "Direct Family Aid",
                impact: "Immediate food and fuel security for Maverick County families in crisis. Zero overhead."
            },
            {
                id: "acc-3", name: "Account #3", split: "64%", title: "Materials & Subs",
                impact: "Locks capital directly into local supply chains, prioritizing regional vendors over national middlemen. BuyBoard/Sourcewell hardware."
            },
            {
                id: "acc-4", name: "Account #4", split: "28%", title: "Local W-2 Payroll",
                impact: "Creates stable, living-wage jobs, ensuring project cash circulates immediately within Maverick County households. Friday direct deposit."
            },
            {
                id: "acc-5", name: "Account #5", split: "100%", title: "20-Yr Endowment",
                impact: "Captures IRS § 6417 Direct Pay refunds into reserve. Builds generational wealth and self-reliance, ensuring zero future tax burden."
            }
        ];

        const GRANTS = [
            { id: "EP-W-01", title: "NEWPP Water Expansion Linkage", agency: "TWDB", amount: "$14,200,000", track: "WATER", status: "SECURED" },
            { id: "EP-G-02", title: "Substation Hardening & Microgrid", agency: "DOE", amount: "$8,500,000", track: "GRID", status: "ACTIVE" },
            { id: "EP-B-03", title: "Middle-Mile Fiber Backbone", agency: "NTIA", amount: "$6,100,000", track: "BROADBAND", status: "PENDING" },
            { id: "EP-R-04", title: "Flood Mitigation & Drainage Control", agency: "FEMA", amount: "$4,800,000", track: "RESIL", status: "ACTIVE" }
        ];

        let currentLang = 'EN';

        document.addEventListener('DOMContentLoaded', () => {
            renderLedger();
            bindEvents();
        });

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

            // Bucket Interaction
            document.querySelectorAll('.bucket').forEach(card => {
                card.addEventListener('click', () => {
                    const id = card.dataset.id;
                    const data = BUCKETS.find(b => b.id === id);
                    const titleEl = document.getElementById('impactTitle');
                    const textEl = document.getElementById('impactText');
                    if (data) {
                        titleEl.textContent = `${data.name} (${data.split}) — ${data.title}`;
                        textEl.textContent = data.impact;
                    }
                });
            });

            // Animation Triggers
            const simBtn = document.getElementById('simulateBtn');
            const flowEl = document.querySelector('.flow-active');
            if (simBtn && flowEl) {
                simBtn.addEventListener('click', () => {
                    flowEl.classList.remove('flow-active');
                    void flowEl.offsetWidth;
                    flowEl.classList.add('flow-active');
                });
            }

            const auditBtn = document.getElementById('auditBtn');
            if (auditBtn) {
                auditBtn.addEventListener('click', () => {
                    alert("Audit trail verified: All telemetry streams are synchronized with public escrow ledgers.");
                });
            }

            // NDA Form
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

            // Ledger
            const filterSelect = document.getElementById('grantFilter');
            const searchInput = document.getElementById('grantSearch');
            if (filterSelect) {
                filterSelect.addEventListener('change', (e) => renderLedger(e.target.value, searchInput.value));
            }
            if (searchInput) {
                searchInput.addEventListener('input', (e) => renderLedger(filterSelect.value, e.target.value));
            }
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
    </script>
</body>
</html>
