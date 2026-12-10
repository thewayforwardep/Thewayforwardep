// Complete Data Store — The Way Forward
// Fully maps hub infrastructure, grants, escrow routing, and educational loops.

// Hubs & Before/After Asset Mapping
const HUBS = [
    {
        id: "HUB-01",
        name: "Fort Duncan Medical",
        before: "assets/hospital before.PNG",
        after: "assets/hospital after.JPG"
    },
    {
        id: "HUB-02",
        name: "Police HQ / 911",
        before: "assets/policehq before.PNG",
        after: "assets/police hq after.jpg"
    },
    {
        id: "HUB-03",
        name: "EPHS Shelter",
        before: "assets/ephs before.jpg",
        after: "assets/ephs after.JPG"
    },
    {
        id: "HUB-04",
        name: "North Eagle Pass",
        before: "assets/north ep before.jpg",
        after: "assets/north ep after.jpg"
    },
    {
        id: "HUB-05",
        name: "South Eagle Pass",
        before: "assets/south before.jpg",
        after: "assets/south after.jpg"
    },
    {
        id: "HUB-06",
        name: "El Indio",
        before: "assets/el indio before.jpg",
        after: "assets/el indio after.jpg"
    },
    {
        id: "HUB-07",
        name: "Quemado",
        before: "assets/quemado before.jpg",
        after: "assets/quemado after.jpg"
    }
];

// Master Grant Ledger & Track Routing
const GRANTS = [
    {
        id: "EP-W-01",
        title: "NEWPP Water Expansion Linkage",
        agency: "TWDB",
        amount: "$14,200,000",
        track: "WATER",
        status: "SECURED"
    },
    {
        id: "EP-G-02",
        title: "Substation Hardening & Microgrid",
        agency: "DOE",
        amount: "$8,500,000",
        track: "GRID",
        status: "ACTIVE"
    },
    {
        id: "EP-B-03",
        title: "Middle-Mile Fiber Backbone",
        agency: "NTIA",
        amount: "$6,100,000",
        track: "BROADBAND",
        status: "PENDING"
    },
    {
        id: "EP-R-04",
        title: "Flood Mitigation & Drainage Control",
        agency: "FEMA",
        amount: "$4,800,000",
        track: "RESIL",
        status: "ACTIVE"
    }
];

// Operational Impact Definitions & Community Safeguards
const BUCKET_IMPACTS = {
    "acc-1": {
        name: "Account #1",
        split: "8%",
        title: "Admin, Tech & Director Pay",
        impact: "Directly funds our in-house operations without corporate middleman markups. Virtual card locked to Gusto & CPA. Keeps talent local."
    },
    "acc-2": {
        name: "Account #2",
        split: "$0",
        title: "Direct Family Aid",
        impact: "Immediate food and fuel security for Maverick County families in crisis. Zero overhead."
    },
    "acc-3": {
        name: "Account #3",
        split: "64%",
        title: "Materials & Subs",
        impact: "Locks capital directly into local supply chains, prioritizing regional vendors over national middlemen. BuyBoard/Sourcewell hardware."
    },
    "acc-4": {
        name: "Account #4",
        split: "28%",
        title: "Local W-2 Payroll",
        impact: "Creates stable, living-wage jobs, ensuring project cash circulates immediately within Maverick County households. Friday direct deposit."
    },
    "acc-5": {
        name: "Account #5",
        split: "100%",
        title: "20-Yr Endowment",
        impact: "Captures IRS § 6417 Direct Pay refunds into reserve. Builds generational wealth and self-reliance, ensuring zero future tax burden."
    }
};

// Physical Loop Educational Content (Did You Know / Ecosystem Nodes)
const ECO_NODES = [
    {
        title: "01. Solar Infrastructure",
        annotation: "Energy Generation: Utility-scale solar installations feed local substations directly, bypassing transmission loss."
    },
    {
        title: "02. Reverse Osmosis",
        annotation: "Water Purification: Solar-powered RO facilities process raw water sources, removing contaminants before distribution."
    },
    {
        title: "03. River Discharge",
        annotation: "Systemic Return: Treated, tested water returns to local waterways, actively restoring flow and downstream quality."
    }
];

const FLASHCARDS = [
    {
        title: "Dual-Signature Controls",
        text: "No single person controls the funds. Every transaction requires concurrent authorization via independent escrow ledgers."
    },
    {
        title: "IRS § 6417 Direct Pay",
        text: "Unlike tax credits sold to Wall Street, Direct Pay locks 100% of the cash value directly into our 20-year endowment."
    },
    {
        title: "Local W-2 Velocity",
        text: "Every dollar paid to local workers circulates through Maverick County businesses an estimated 4 to 5 times before exiting."
    }
];

// Bilingual UI Strings
const TRANSLATIONS = {
    EN: {
        tabInfra: "Infrastructure & Ops",
        tabLedger: "Grant Ledger",
        tabForm: "Stakeholder Review",
        titleInfra: "Three-Key Escrow & Ecosystem Mechanics",
        titleLedger: "Master Grant Ledger",
        titleForm: "Stakeholder Review Portal"
    },
    ES: {
        tabInfra: "Infraestructura y Operaciones",
        tabLedger: "Registro de Subvenciones",
        tabForm: "Revisión de Partes Interesadas",
        titleInfra: "Mecánica Institucional y Enrutamiento de Depósitos",
        titleLedger: "Registro Maestro de Subvenciones",
        titleForm: "Portal de Revisión de Partes Interesadas"
    }
};
