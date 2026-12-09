const projectMilestones = [
    {
        date: "Q4 2024",
        milestone: "Site Preparation & Environmental Review",
        source: "Federal EPA Grid Resilience Grant",
        amount: 250000,
        status: "Complete"
    },
    {
        date: "Q1 2025",
        milestone: "Bifacial Solar Array RACKing & DC Bus",
        source: "IRA Direct-Pay Credit (Sec. 48E)",
        amount: 850000,
        status: "In Progress"
    },
    {
        date: "Q2 2025",
        milestone: "Containerized LFP Battery Bank Installation",
        source: "IRA Direct-Pay Credit (Sec. 48E)",
        amount: 1400000,
        status: "Scheduled"
    },
    {
        date: "Q3 2025",
        milestone: "Reverse-Osmosis Water Reclamation Skid",
        source: "State Water Infrastructure Fund",
        amount: 600000,
        status: "Scheduled"
    }
];

// Calculation engine for dashboard counters
function updateLedgerTotals() {
    const totalAllocated = projectMilestones.reduce((sum, item) => sum + item.amount, 0);
    const totalCredits = projectMilestones
        .filter(item => item.source.includes("IRA"))
        .reduce((sum, item) => sum + item.amount, 0);

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(val);

    const allocEl = document.getElementById('total-allocated');
    const creditEl = document.getElementById('total-credits');

    if (allocEl) allocEl.textContent = formatCurrency(totalAllocated);
    if (creditEl) creditEl.textContent = formatCurrency(totalCredits);
}

// Render table rows
function renderLedger() {
    const tbody = document.getElementById('ledger-body');
    if (!tbody) return;

    tbody.innerHTML = projectMilestones.map(row => `
        <tr>
            <td>${row.date}</td>
            <td><strong>${row.milestone}</strong></td>
            <td>${row.source}</td>
            <td>$${row.amount.toLocaleString()}</td>
            <td><span class="status-pill">${row.status}</span></td>
        </tr>
    `).join('');

    updateLedgerTotals();
}

// Run on load
document.addEventListener('DOMContentLoaded', () => {
    renderLedger();
});
