export const RESILIENCE_HUBS = [
  {
    id: "hub-01",
    name: "Fort Duncan Medical Center",
    track: "Track 1: Electric Microgrids & Storage",
    category: "Critical Infrastructure",
    capacity: "1.0 MW AC Max",
    bessCapacity: "4.0 MWh LFP",
    antiIslanding: "UL 1741 / IEEE 1547",
    backupHours: 72,
    location: "Eagle Pass, TX",
    status: "Active Planning",
    impactFeeTier: "Tier IV (Industrial/Medical)"
  },
  {
    id: "hub-02",
    name: "Police & 911 Emergency HQ",
    track: "Track 1: Electric Microgrids & Storage",
    category: "Emergency Services",
    capacity: "500 kW AC",
    bessCapacity: "2.0 MWh LFP",
    antiIslanding: "UL 1741 Compliant",
    backupHours: 72,
    location: "Eagle Pass, TX",
    status: "Active Planning",
    impactFeeTier: "Tier II (Public Safety)"
  },
  {
    id: "hub-03",
    name: "Eagle Pass High School (EPHS)",
    track: "Track 1: Electric Microgrids & Storage",
    category: "Community Shelter / Education",
    capacity: "750 kW AC",
    bessCapacity: "3.0 MWh LFP",
    antiIslanding: "UL 1741 Compliant",
    backupHours: 48,
    location: "Maverick County, TX",
    status: "Active Planning",
    impactFeeTier: "Tier III (Institutional)"
  },
  {
    id: "hub-04",
    name: "Municipal Water Works",
    track: "Track 1: Electric Microgrids & Storage",
    category: "Water Utility",
    capacity: "600 kW AC",
    bessCapacity: "2.5 MWh LFP",
    antiIslanding: "UL 1741 Compliant",
    backupHours: 72,
    location: "Eagle Pass, TX",
    status: "Active Planning",
    impactFeeTier: "Tier III (Utility)"
  },
  {
    id: "hub-05",
    name: "Regional Battery Storage (BESS Hubs)",
    track: "Track 1: Electric Microgrids & Storage",
    category: "Grid Buffer / Peak Shaving",
    capacity: "N/A (Storage Only)",
    bessCapacity: "5.0 MWh LFP Array",
    antiIslanding: "PUCT Rule 25.211",
    backupHours: "Peak Shifting",
    location: "Municipal Buffer Land",
    status: "Active Planning",
    impactFeeTier: "Tier I (General Buffer)"
  },
  {
    id: "hub-06",
    name: "El Indio Canal Solar",
    track: "Track 2: Canal Solar & Water Security",
    category: "Agricultural Water Protection",
    capacity: "850 kW AC Sub-1MW",
    bessCapacity: "2.0 MWh LFP",
    evaporationSavings: "10M+ Gals/Year",
    location: "El Indio Corridor, Maverick County",
    status: "Active Planning",
    impactFeeTier: "Tier II (Agricultural/Irrigation)"
  },
  {
    id: "hub-07",
    name: "Quemado Canal Solar",
    track: "Track 2: Canal Solar & Water Security",
    category: "Agricultural Water Protection",
    capacity: "850 kW AC Sub-1MW",
    bessCapacity: "2.0 MWh LFP",
    evaporationSavings: "10M+ Gals/Year",
    location: "Quemado Valley, Maverick County",
    status: "Active Planning",
    impactFeeTier: "Tier II (Agricultural/Irrigation)"
  },
  {
    id: "hub-08",
    name: "Rosita Valley RO Skid",
    track: "Track 3: Closed-Loop Brackish RO Desalination",
    category: "Brackish Groundwater Desalination",
    capacity: "10,000 GPD Potable Output",
    brineManagement: "TCEQ Permitted Sewer Blending / Evaporation Pond",
    location: "Rosita Valley",
    status: "Active Planning",
    impactFeeTier: "Tier IV (Industrial/Water Expansion)"
  },
  {
    id: "hub-09",
    name: "Seco Mines RO Skid",
    track: "Track 3: Closed-Loop Brackish RO Desalination",
    category: "Closed-Loop River Baseflow Restoration",
    capacity: "10,000 GPD Potable Output",
    brineManagement: "TCEQ Permitted Sewer Blending / Effluent to Riverbed",
    location: "Seco Mines",
    status: "Active Planning",
    impactFeeTier: "Tier IV (Industrial/Water Expansion)"
  }
];

export const REGIONAL_CONDUITS = {
  city: {
    name: "City of Eagle Pass",
    framework: "Ch. 380 Economic Development & Site Lease",
    mandate: "Enforce Impact Fee Tiers I-IV for new commercial/industrial builds"
  },
  county: {
    name: "Maverick County",
    framework: "Ch. 381 Economic Development",
    mandate: "Buffer land integration & emergency management operations"
  },
  regional: {
    name: "MRGDC (Middle Rio Grande Development Council)",
    framework: "Regional Utility Framework alignment",
    mandate: "Cross-county grid synchronization & water security scaling"
  },
  state: {
    name: "State of Texas / PUCT / TWDB",
    framework: "PUCT Dist. Generation Rules / TWDB Water Plan",
    mandate: "PUCT Rule 25.211 interconnection & brackish water permitting"
  },
  federal: {
    name: "Federal Agencies (EPA, DOE, FEMA)",
    framework: "IRC Section 6417 Direct Pay (30%+)",
    mandate: "FEOC Sourcing compliance & Clean Energy fund tracking"
  }
};
