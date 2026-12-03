window.TWF_TRACKS = window.TWF_TRACKS || [];
window.TWF_TRACKS.push(
  {
    id: "t5",
    num: "TRACK 05",
    isWater: false,
    name: { en: "North EP Solar & Water Hub", es: "Nodo Solar y Agua Norte EP" },
    hubLink: { en: "Powered by Hub 05 (North Solar + Booster Backup)", es: "Alimentado por Nodo 05 (Solar Norte + Respaldo)" },
    telemetry: [
      { label: { en: "Water Pressure Maintained", es: "Presión de Agua Mantenida" }, value: "100%", pct: 100 },
      { label: { en: "Grid Outage Buffer", es: "Respaldo Contra Apagón" }, value: "72+ Hrs", pct: 98 },
      { label: { en: "Clean Energy Output", es: "Producción Energía Limpia" }, value: "3.5 MW", pct: 95 },
      { label: { en: "Local Tax Impact", es: "Impacto Impuesto Local" }, value: "$0.00", pct: 100 }
    ],
    how: {
      en: "Multi-megawatt solar array paired with industrial LFP battery banks providing dedicated off-grid power to northern municipal water booster stations, preventing pressure loss during freeze events.",
      es: "Parque solar de varios megavatios junto a bancos de baterías industriales LFP que suministran energía aislada a las estaciones de refuerzo de agua municipales, previniendo la pérdida de presión."
    },
    why: {
      en: "Boil-water notices occur when electrical failure stops pumps. Direct-drive solar power ensures continuous operation, qualifying for FEMA hazard mitigation grants with a BCR well above 1.0.",
      es: "Los avisos de hervir agua ocurren cuando las fallas eléctricas detienen las bombas. La energía solar garantiza operación continua, calificando para subsidios de FEMA con un BCR superior a 1.0."
    },
    helps: {
      en: "Guarantees clean drinking water access for northern neighborhoods and schools during severe weather, eliminating the need for emergency water distribution.",
      es: "Garantiza acceso a agua potable para vecindarios del norte y escuelas durante clima severo, eliminando la necesidad de distribución de agua de emergencia."
    },
    legacy: {
      en: " Secures municipal water infrastructure against climate extremes for the next three decades without increasing municipal debt.",
      es: "Asegura la infraestructura de agua municipal contra extremos climáticos por las próximas tres décadas sin incrementar la deuda municipal."
    }
  },
  {
    id: "t6",
    num: "TRACK 06",
    isWater: false,
    name: { en: "El Indio Solar Field", es: "Campo Solar El Indio" },
    hubLink: { en: "Powered by Hub 06 (Southwest Generation Array)", es: "Alimentado por Nodo 06 (Arreglo de Generación Suroeste)" },
    telemetry: [
      { label: { en: "Solar Generation Capacity", es: "Capacidad Generación Solar" }, value: "5.0 MW", pct: 96 },
      { label: { en: "Grid Injection Efficiency", es: "Eficiencia Inyección a Red" }, value: "98%", pct: 98 },
      { label: { en: "Environmental Footprint", es: "Huella Ambiental" }, value: "Minimal", pct: 100 },
      { label: { en: "Direct-Pay Funding", es: "Financiamiento Pago Directo" }, value: "Up to 50%", pct: 90 }
    ],
    how: {
      en: "Utility-scale ground-mounted solar installation utilizing high-efficiency bifacial modules to maximize energy harvest along the El Indio corridor.",
      es: "Instalación solar montada en suelo a escala de servicio público utilizando módulos bifaciales de alta eficiencia para maximizar la cosecha de energía a lo largo del corredor El Indio."
    },
    why: {
      en: "Monetizes underutilized land while capturing federal tax credits under the Inflation Reduction Act, turning sunshine into direct revenue for local infrastructure maintenance.",
      es: "Monetiza terrenos subutilizados mientras captura créditos fiscales federales bajo la Ley de Reducción de Inflación, convirtiendo la luz solar en ingresos directos para mantenimiento."
    },
    helps: {
      en: "Injects massive amounts of clean power into the local grid, stabilizing voltage for nearby agricultural and residential users.",
      es: "Inyecta grandes cantidades de energía limpia a la red local, estabilizando el voltaje para usuarios agrícolas y residenciales cercanos."
    },
    legacy: {
      en: "Establishes Eagle Pass as a regional leader in renewable energy generation, creating a permanent revenue stream for community projects.",
      es: "Establece a Eagle Pass como líder regional en generación de energía renovable, creando un flujo de ingresos permanente para proyectos comunitarios."
    }
  },
  {
    id: "t7",
    num: "TRACK 07",
    isWater: false,
    name: { en: "Quemado Solar Hub", es: "Nodo Solar Quemado" },
    hubLink: { en: "Powered by Hub 07 (Northwest Resilience Center)", es: "Alimentado por Nodo 07 (Centro de Resiliencia Noroeste)" },
    telemetry: [
      { label: { en: "Community Coverage", es: "Cobertura Comunitaria" }, value: "Regional", pct: 94 },
      { label: { en: "Battery Storage Capacity", es: "Capacidad Almacenamiento" }, value: "5.0 MWh", pct: 92 },
      { label: { en: "Storm Hardening Level", es: "Nivel Refuerzo de Tormenta" }, value: "Extreme", pct: 100 },
      { label: { en: "Local Tax Impact", es: "Impacto Impuesto Local" }, value: "$0.00", pct: 100 }
    ],
    how: {
      en: "Microgrid node combining local solar generation with robust battery storage to serve as an independent energy island for the Quemado area during transmission line failures.",
      es: "Nodo de microrred que combina generación solar local con almacenamiento robusto en baterías para servir como isla energética independiente para el área de Quemado."
    },
    why: {
      en: "Remote communities suffer longest during grid outages. On-site generation and storage eliminate reliance on vulnerable long-distance transmission lines.",
      es: "Las comunidades remotas sufren más durante apagones. La generación y almacenamiento en el sitio eliminan la dependencia de líneas de transmisión vulnerables."
    },
    helps: {
      en: "Keeps local communications, water wells, and refrigeration active for rural residents when the main grid goes down.",
      es: "Mantiene las comunicaciones locales, pozos de agua y refrigeración activos para los residentes rurales cuando la red principal falla."
    },
    legacy: {
      en: "Ensures no community in Maverick County is left in the dark, providing equitable infrastructure resilience.",
      es: "Asegura que ninguna comunidad en el Condado de Maverick se quede a oscuras, proporcionando resiliencia de infraestructura equitativa."
    }
  },
  {
    id: "t8",
    num: "TRACK 08",
    isWater: true,
    name: { en: "Rio Grande Water Works Telemetry", es: "Telemetría de la Planta de Agua del Río Grande" },
    hubLink: { en: "Powered by Hub 08 (River Water Works Microgrid)", es: "Alimentado por Nodo 08 (Microrred de Agua del Río)" },
    telemetry: [
      { label: { en: "Water Processing Rate", es: "Tasa Procesamiento Agua" }, value: "3-5 MGD", pct: 95 },
      { label: { en: "Telemetry Uptime", es: "Tiempo Activo Telemetría" }, value: "99.9%", pct: 100 },
      { label: { en: "Flood Protection", es: "Protección Contra Inundaciones" }, value: "Submersible", pct: 98 },
      { label: { en: "Energy Independence", es: "Independencia Energética" }, value: "100%", pct: 100 }
    ],
    how: {
      en: "Hardened telemetry systems and submersible pumping power backups ensuring continuous raw water intake and treatment from the Rio Grande regardless of grid status.",
      es: "Sistemas de telemetría reforzados y respaldo de energía para bombeo sumergible que aseguran la toma y tratamiento continuo de agua del Río Grande sin importar el estado de la red."
    },
    why: {
      en: "Loss of water treatment capability is an immediate public health crisis. Solar-plus-storage powering critical telemetry guarantees compliance and continuous clean water delivery.",
      es: "La pérdida de capacidad de tratamiento de agua es una crisis de salud pública inmediata. Energía solar y almacenamiento para telemetría garantizan cumplimiento y entrega de agua."
    },
    helps: {
      en: "Secures the primary water source for the entire city, preventing shutdowns of essential services and protecting public health.",
      es: "Asegura la fuente de agua primaria para toda la ciudad, previniendo paradas de servicios esenciales y protegiendo la salud pública."
    },
    legacy: {
      en: "Guarantees water security for generations, underpinning all future economic and community development.",
      es: "Garantiza la seguridad hídrica por generaciones, apuntalando todo el desarrollo económico y comunitario futuro."
    }
  }
);
