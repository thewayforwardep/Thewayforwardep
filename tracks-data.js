// Master Data Store - The Way Forward, Inc.

export const tracksData = {
  escrowSplits: {
    '64': { operational: 0.64, reserve: 0.28, escrow: 0.08, monitoring: 0.00, capitalized: 1.00 },
    '28': { operational: 0.28, reserve: 0.64, escrow: 0.08, monitoring: 0.00, capitalized: 1.00 },
    '8': { operational: 0.08, reserve: 0.28, escrow: 0.64, monitoring: 0.00, capitalized: 1.00 },
    '0': { operational: 0.00, reserve: 0.00, escrow: 0.00, monitoring: 0.00, capitalized: 0.00 },
    '100': { operational: 1.00, reserve: 1.00, escrow: 1.00, monitoring: 1.00, capitalized: 1.00 }
  },

  hubs: [
    {
      id: 'hub-alpha',
      name: { en: 'Central Water Authority', es: 'Autoridad Central del Agua' },
      location: 'San Antonio, TX',
      allocation: 2500000
    },
    {
      id: 'hub-beta',
      name: { en: 'Regional Grid & Solar Interconnect', es: 'Interconexión de Red Regional y Solar' },
      location: 'South Sector, TX',
      allocation: 1800000
    }
  ],

  grantLedger: {
    master: [
      { timestamp: '2026-12-10T02:00:00Z', grantId: 'FED-2026-894', amount: 5000000, routingTarget: 'Master Escrow', state: 'VERIFIED' },
      { timestamp: '2026-12-10T02:15:00Z', grantId: 'FED-2026-902', amount: 3500000, routingTarget: 'Master Escrow', state: 'VERIFIED' }
    ],
    splitView: [
      { timestamp: '2026-12-10T02:05:00Z', grantId: 'FED-2026-894-A', amount: 3200000, routingTarget: 'Operational Reserve', state: 'ROUTED' },
      { timestamp: '2026-12-10T02:06:00Z', grantId: 'FED-2026-894-B', amount: 1400000, routingTarget: 'Capital Reserve', state: 'ROUTED' },
      { timestamp: '2026-12-10T02:07:00Z', grantId: 'FED-2026-894-C', amount: 400000, routingTarget: 'Escrow Lock', state: 'LOCKED' }
    ]
  },

  impactThresholds: {
    '64': {
      analysis: {
        en: '64% Operational Priority: Directs the majority of fluid capital into active municipal utility infrastructure, ensuring immediate operational readiness and reduced system latency.',
        es: 'Prioridad Operativa del 64%: Dirige la mayor parte del capital líquido a la infraestructura municipal activa, garantizando la preparación operativa inmediata y reduciendo la latencia del sistema.'
      }
    },
    '28': {
      analysis: {
        en: '28% Reserve Allocation: Fortifies long-term institutional resilience, securing liquidity against grid volatility and capital expenditures.',
        es: 'Asignación de Reserva del 28%: Fortalece la resiliencia institucional a largo plazo, asegurando la liquidez frente a la volatilidad de la red y los gastos de capital.'
      }
    },
    '8': {
      analysis: {
        en: '8% Escrow Lock: Provides algorithmic verification and audit security, enforcing strict compliance before tranche release.',
        es: 'Bloqueo de Depósito en Garantía del 8%: Proporciona verificación algorítmica y seguridad de auditoría, haciendo cumplir el cumplimiento estricto antes de la liberación del tramo.'
      }
    },
    '0': {
      analysis: {
        en: 'Zero Allocation Floor: Strict capital containment mode. Halts non-essential routing during audit verification cycles.',
        es: 'Piso de Asignación Cero: Modo estricto de contención de capital. Detiene el enrutamiento no esencial durante los ciclos de verificación de auditoría.'
      }
    },
    '100': {
      analysis: {
        en: '100% Consolidated View: Total institutional visibility. Displays unallocated capital paired simultaneously with routed operational assets.',
        es: 'Vista Consolidada al 100%: Visibilidad institucional total. Muestra el capital no asignado emparejado simultáneamente con activos operativos enrutados.'
      }
    }
  },

  secondaryNodes: [
    {
      id: 'solar',
      title: { en: 'Solar Microgrid Array', es: 'Matriz de Microrred Solar' },
      type: 'PV-GEN',
      metrics: '4.2 MW Peak Output'
    },
    {
      id: 'ro',
      title: { en: 'Reverse Osmosis Facility', es: 'Instalación de Ósmosis Inversa' },
      type: 'FILTRATION',
      metrics: '12M GPD Capacity'
    },
    {
      id: 'discharge',
      title: { en: 'Environmental River Discharge', es: 'Descarga Ambiental al Río' },
      type: 'ECO-FLOW',
      metrics: 'Zero-Impact Outflow'
    }
  ],

  translations: {
    en: {
      header: {
        title: 'Municipal Infrastructure & Grant Escrow Portal',
        subtitle: 'Institutional Routing, Audit Verification, and Environmental Eco-Nodes'
      }
    },
    es: {
      header: {
        title: 'Portal de Infraestructura Municipal y Depósito en Garantía',
        subtitle: 'Enrutamiento Institucional, Verificación de Auditoría y Eco-Nodos Ambientales'
      }
    }
  }
};
