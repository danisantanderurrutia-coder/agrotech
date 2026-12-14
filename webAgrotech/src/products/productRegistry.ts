import { ProductDefinition } from './types';
import { PREDIO_MENIELS } from './prediosData';

export const PROVISIONAL_NAMING_DISCLAIMER = {
  notice: 'Nomenclatura Provisional ("xNombre") & Separación de Mundos',
  description: 'Mientras definimos el Naming definitivo de la empresa y cada línea, todos los productos llevan el prefijo provisional "x" pegado adelante (xAgroAlerta, xVisorSatelital, xGemeloDigital, etc.). Además, separamos explícitamente dos mundos que antes agrupábamos bajo un solo nombre: el simulador satelital territorial (xVisorSatelital) y el gemelo operativo vivo del predio (xGemeloDigital / xAgriTwin), unidos entre sí por el puente ecológico xEcosystemMonitor.'
};

export const PRODUCTS_REGISTRY: ProductDefinition[] = [
  // =========================================================================
  // FASE 1 — Ecosistema 100% Software & Micro-SaaS ($0 inventario propio)
  // =========================================================================

  // 1. xAgroAlerta
  {
    id: 'agroalerta',
    name: '1. xAgroAlerta',
    tagline: 'Gancho Gratuito WhatsApp/Móvil (60s) + Add-ons Pagos en 1 Clic',
    version: '2.2.0',
    status: 'operational',
    category: 'micro-saas-alert',
    phase: 1,
    phaseLabel: 'Fase 1 • 100% Software & Micro-SaaS ($0 Inventario)',
    pricingModel: 'Freemium (Gancho Gratis + Add-ons 1-clic)',
    logoUrl: './logo-peumo-quantum.jpg',
    previewImageUrl: './img-agri-hub-farm.jpg',
    architectureRole: 'Puerta de Entrada Móvil & Alertas Tempranas',
    techStack: ['WhatsApp Cloud API', 'Node.js', 'GeoJSON', 'Sentinel-2', 'Agromet DGA', 'Webpay/Stripe'],
    description: 'Entrada sin fricción en 60 segundos por WhatsApp o móvil dibujando el polígono del predio. Emite alertas tempranas de heladas katabáticas (-1.8 °C), viento Puelche, estrés hídrico y ventanas seguras de pulverización. Incluye monetización integrada adentro en 1 clic: Informe Predial Express (24h), Pasaporte Verde EUDR y Carpeta Técnica.',
    highlights: [
      'Onboarding en 60 segundos por WhatsApp o móvil dibujando el polígono predial',
      'Alertas tempranas de heladas katabáticas, viento Puelche, estrés hídrico y ventana de pulverización',
      'Monetización integrada en 1 clic: Informe Predial Express (entrega en 24h)',
      'Monetización integrada en 1 clic: Pasaporte Verde EUDR (cero deforestación con QR)',
      'Monetización integrada en 1 clic: Carpeta Técnica predial (expediente geoespacial e hidrológico)'
    ],
    dataSources: [
      {
        id: 'ds-agroalerta-weather',
        name: 'Red Agrometeorológica DMC / Agromet',
        type: 'weather-api',
        provider: 'Agromet INIA / Dirección Meteorológica de Chile',
        frequency: 'Cada 15 minutos',
        format: 'JSON',
        description: 'Temperaturas mínimas, humedad relativa y velocidad de ráfagas para alertas de heladas, Puelche y pulverización.'
      },
      {
        id: 'ds-agroalerta-sentinel',
        name: 'Vigor Vegetal Sentinel-2 (NDVI / NDRE)',
        type: 'satellite',
        provider: 'Copernicus Sentinel-2 L2A',
        frequency: 'Cada 5 días',
        format: 'GeoJSON',
        description: 'Vigor vegetal y estrés hídrico de canopia a 10m de resolución espacial.'
      }
    ],
    scripts: [
      {
        id: 'scr-agroalerta-bot',
        name: 'Bot WhatsApp xAgroAlerta',
        language: 'node',
        purpose: 'Servicio de mensajería automatizada que recibe polígonos GPS y despacha alertas preventivas.',
        command: 'node services/agroalerta-bot.js --port=3005'
      },
      {
        id: 'scr-generate-express-report',
        name: 'Generador de Informe Predial Express (24h)',
        language: 'python',
        purpose: 'Compilar en PDF el diagnóstico de suelo, NDVI, historial hídrico y riesgo de helada.',
        command: 'python scripts/generate_express_report.py --rol=123-45'
      }
    ],
    rawDatasets: [],
    graphicAssets: [
      {
        id: 'ga-agroalerta-demo',
        name: 'Flujo Móvil xAgroAlerta WhatsApp',
        type: 'ui-mockup',
        url: 'https://wa.me/56976696142?text=Hola%20AgroTech,%20quiero%20activar%20xAgroAlerta',
        description: 'Interacción directa por chat para enrolar campos y recibir alertas en 60 segundos.'
      }
    ],
    documentationNotes: []
  },

  // 2. xVisorSatelital
  {
    id: 'visor-satelital',
    name: '2. 5°E · Quinto Elemento (ex-xVisorSatelital)',
    tagline: 'Visor Satelital de Cuenca · 4 Elementos + 5° Computacional (Logo en definición)',
    version: '8.2b',
    status: 'operational',
    category: 'satellite-4elements',
    phase: 1,
    phaseLabel: 'Fase 1 • 100% Software & Micro-SaaS ($0 Inventario)',
    pricingModel: 'SaaS Territorial Mensual / Anual',
    logoUrl: './logo-terra-radar.jpg',
    previewImageUrl: './agritwin_regional_landing.jpg',
    architectureRole: 'Simulador Satelital Territorial (4 Elementos)',
    techStack: ['Leaflet / WebGL', 'MONICA + DestinE', 'Modelos Subrogados', 'Copernicus Sentinel-2', 'NASA FIRMS', 'WRF / ERA5', 'FAO-56'],
    description: 'Simulador satelital e inteligencia territorial multiamenaza completamente separado de la gestión predial, organizado en 4 Elementos (Modo Avatar — Migración 8.2b): Agua (precipitaciones, caudales, riesgo de inundación y balance hídrico), Fuego (peligro de incendios, Piro-Vórtice WUI y propagación), Aire (viento, corrientes, Puelche, heladas katabáticas y riesgo de tornados) y Tierra (riesgo de deslizamientos/deslindes y modelación de suelos sobre el stack MONICA + DestinE + modelos subrogados + índices satelitales).',
    highlights: [
      'Elemento Agua: precipitaciones, caudales DGA, riesgo de inundación y balance hídrico territorial',
      'Elemento Fuego: peligro de incendios, Piro-Vórtice WUI, focos VIIRS/MODIS y simulación de propagación',
      'Elemento Aire: vectores de viento, corrientes, Puelche, heladas katabáticas y riesgo de tornados',
      'Elemento Tierra: riesgo de deslizamientos/deslindes y modelación de suelos (MONICA + DestinE + modelos subrogados + índices satelitales)'
    ],
    dataSources: [
      {
        id: 'ds-visor-agua-aire',
        name: 'Hidrometeorología, Caudales DGA & Viento Puelche',
        type: 'weather-api',
        provider: 'ERA5-Land / WRF Mesoscale / DGA',
        frequency: 'Horario',
        format: 'JSON',
        description: 'Precipitaciones, caudales de ríos, corrientes de aire, inversiones katabáticas y celdas convectivas.'
      },
      {
        id: 'ds-visor-fuego',
        name: 'Anomalías Térmicas & FWI (NASA FIRMS)',
        type: 'satellite',
        provider: 'NASA LANCE / VIIRS-MODIS',
        frequency: 'Cada 3 horas',
        format: 'GeoJSON',
        description: 'Detección de focos activos, Piro-Vórtice WUI y carga de combustible vegetal.'
      },
      {
        id: 'ds-visor-tierra',
        name: 'Stack de Suelos MONICA + DestinE + Sentinel-2',
        type: 'soil-db',
        provider: 'MONICA / Destination Earth / Copernicus',
        frequency: 'Diaria / 5 días',
        format: 'GeoTIFF',
        description: 'Modelación territorial de suelos, deslizamientos, deslindes e índices espectrales de cobertura.'
      }
    ],
    scripts: [
      {
        id: 'scr-visor-4elements',
        name: 'Pipeline Multiamenaza 4 Elementos (8.2b)',
        language: 'python',
        purpose: 'Actualizar capas raster y vectoriales de Agua, Fuego, Aire y Tierra en la cuenca.',
        command: 'python scripts/update_4elements_pipeline.py --basin=maule-sur'
      }
    ],
    rawDatasets: [],
    graphicAssets: [
      {
        id: 'ga-visor-satelital-live',
        name: '5E-Test — Demo Pública Interactiva (GitHub Pages)',
        type: 'live-app',
        url: 'https://danisantanderurrutia-coder.github.io/5E-Test/',
        description: 'Cascarón interactivo de 5°E Quinto Elemento sobre cuenca Maule Sur (122.070 ha) con 25 figuras y 3 papers.'
      }
    ],
    documentationNotes: []
  },

  // 3. xGemeloDigital (xAgriTwin)
  {
    id: 'agritwin',
    name: '3. xGemeloDigital (xAgriTwin)',
    tagline: 'Gestión Operativa Viva del Predio: Animales, Cultivos, Recursos & Energía',
    version: '2.6.0',
    status: 'operational',
    category: 'digital-twin',
    phase: 1,
    phaseLabel: 'Fase 1 • 100% Software & Micro-SaaS ($0 Inventario)',
    pricingModel: 'SaaS Pro / Enterprise Mensual o Anual',
    logoUrl: './logo-agritwin.png',
    previewImageUrl: './img-agri-hub-farm.jpg',
    architectureRole: 'Gemelo Operativo Vivo del Predio (3D / Panel)',
    techStack: ['Three.js', 'WebGL 2.0', 'Node.js', 'WebSockets', 'PostgreSQL/PostGIS', 'AMR Mesh'],
    description: 'Gestión operativa viva del predio —separada del modo satelital territorial— referida también como xAgriTwin. Orquesta en un entorno 3D y panel de operación todo lo que ocurre puertas adentro del campo: animales (control de peso, calendario de vacunas, rotación de potreros), cultivos (bitácora de tratamientos, fenología y recomendaciones agronómicas) y recursos y energía (paneles solares, interruptores, sensores, cámaras y flujos energéticos e hídricos).',
    highlights: [
      'Gestión de Animales: registro de peso, historial y alertas de vacunas, y rotación de potreros',
      'Gestión de Cultivos: bitácora de tratamientos fitosanitarios, fenología y recomendaciones por cuartel',
      'Recursos & Energía: monitoreo y control de paneles solares, interruptores, sensores, cámaras y flujos energéticos e hídricos',
      'Separación limpia respecto a xVisorSatelital y alimentación biofísica continua desde xEcosystemMonitor',
      'Datasets operativos reales integrados del Predio Meniels (Parral, 24.8 ha)'
    ],
    dataSources: [
      {
        id: 'ds-gemelo-operacion',
        name: 'Estado Operativo Predial (Animales, Cultivos & Energía)',
        type: 'field-audit',
        provider: 'Motor Operativo xGemeloDigital',
        frequency: 'Tiempo real / Diario',
        format: 'JSON',
        description: 'Registros de pesaje y vacunación animal, órdenes de tratamiento por cuartel y flujos eléctricos/solares.',
        endpoint: '/api/predio/operacion-viva.json',
        samplePayload: {
          predio: 'Predio Meniels (Parral)',
          animals: { herdCount: 42, avgWeightKg: 418, nextVaccineDate: '2026-12-15', activePaddock: 'P-04' },
          crops: { parcel: 'Avellanos C-02', lastTreatment: 'Bioestimulante foliar', status: 'Óptimo' },
          energy: { solarGenerationKw: 6.4, batterySocPct: 88, pumpSwitch: 'OFF', waterFlowLs: 0.0 }
        }
      },
      {
        id: 'ds-agritwin-dem',
        name: 'Malla Topográfica Predial 3D (DEM)',
        type: 'gis-vector',
        provider: 'Fotogrametría / SRTM / ALOS',
        frequency: 'Estático por predio',
        format: 'GeoJSON',
        description: 'Reconstrucción 3D de cuarteles, infraestructura, casas, tranques y líneas eléctricas del campo.',
        endpoint: '/#predioapi/terrain/elevation-mesh.json'
      }
    ],
    scripts: [
      {
        id: 'scr-agritwin-run',
        name: 'Servidor Local xGemeloDigital (xAgriTwin)',
        language: 'node',
        purpose: 'Iniciar el servidor HTTP y WebSocket local del gemelo operativo predial 3D.',
        command: 'node agritwin/server.cjs',
        cwd: 'agritwin/'
      }
    ],
    rawDatasets: [
      {
        id: 'raw-parcels-geojson',
        name: 'farm_parcels.geojson (Predio Meniels, Parral)',
        format: 'GeoJSON',
        fileSize: '9.9 KB',
        associatedPredioId: 'predio-meniels',
        description: '8 polígonos georreferenciados con cuarteles agrícolas, tipos de suelo, NDVI y zonas.',
        data: PREDIO_MENIELS.rawGeoJson
      },
      {
        id: 'raw-entities-json',
        name: 'farm_entities.json (Predio Meniels & Flujos)',
        format: 'JSON',
        fileSize: '20.4 KB',
        associatedPredioId: 'predio-meniels',
        description: 'Entidades operativas del predio: casa principal, metabolismo solar, leña, agua, interruptores y sensores.',
        data: PREDIO_MENIELS.rawEntitiesJson
      }
    ],
    graphicAssets: [
      {
        id: 'ga-agritwin-live',
        name: 'xGemeloDigital (xAgriTwin) 3D WebGL Vivo',
        type: 'live-app',
        url: '/#predio?mode=3d',
        embeddable: true,
        description: 'Canvas interactivo 3D con gestión de cultivos, animales, energía solar e infraestructura.'
      }
    ],
    documentationNotes: []
  },

  // 4. xKeyline
  {
    id: 'keyline',
    name: '4. xKeyline',
    tagline: 'Adaptación de 3 + 4 — Permacultura & Diseño Predial desde Cero',
    version: '2.1.0',
    status: 'operational',
    category: 'keyline-design',
    phase: 1,
    phaseLabel: 'Fase 1 • 100% Software & Micro-SaaS ($0 Inventario)',
    pricingModel: 'SaaS de Diseño Predial / Proyecto',
    logoUrl: './logo-peumo-quantum.jpg',
    previewImageUrl: './img-forest-rewild.jpg',
    architectureRole: 'Edición Maestra de Diseño Permacultural & Hidrológico',
    techStack: ['Keyline Yeomans', 'QGIS / GDAL', 'CutSheetRX', 'GeoJSON', 'PRV Grazing Sim'],
    description: 'Edición maestra de diseño predial desde cero bajo principios de permacultura y la Escala de Permanencia de P.A. Yeomans. Integra cosecha de agua, trazado de curvas a desnivel, ubicación óptima de tranques y caminos por cresta, generación de planos constructivos CutSheetRX, diseño de cercos y sistemas agroforestales y de Pastoreo Racional Voisin (PRV).',
    highlights: [
      'Diseño predial integral desde cero bajo Escala de Permanencia de Yeomans',
      'Cosecha de agua, trazado de líneas clave (Keyline) y curvas a desnivel',
      'Ubicación y cubicación de tranques en cabecera con planos constructivos CutSheetRX',
      'Diseño de cercos móviles, sistemas agroforestales y rotación ganadera PRV',
      'Zonificación permacultural (Zonas 0 a 5) lista para operar luego en xGemeloDigital'
    ],
    dataSources: [
      {
        id: 'ds-keyline-dem',
        name: 'Curvas de Nivel Métricas de Alta Resolución',
        type: 'gis-vector',
        provider: 'DEM LIDAR / Fotogrametría Aérea',
        frequency: 'Por proyecto de diseño',
        format: 'GeoJSON',
        description: 'Curvas de nivel cada 0.5m para derivar puntos clave (Keypoints) y líneas de infiltración.'
      }
    ],
    scripts: [
      {
        id: 'scr-keyline-cutsheet',
        name: 'Generador de Planos CutSheetRX',
        language: 'python',
        purpose: 'Exportar cotas de corte y relleno para maquinaria en construcción de tranques y zanjas.',
        command: 'python scripts/generate_cutsheet_rx.py --project=boldo-keyline'
      }
    ],
    rawDatasets: [
      {
        id: 'raw-keyline-zones',
        name: 'Zonificación Permacultural (Zonas 0 a 5)',
        format: 'JSON',
        fileSize: '14.2 KB',
        associatedPredioId: 'predio-meniels',
        description: 'Matriz de zonificación permacultural con radios de desplazamiento e intensidad de manejo.',
        data: {
          zones: [
            { zone: 0, label: 'Zona 0: Núcleo Habitacional & Taller Bioclimático', radius_m: 25 },
            { zone: 1, label: 'Zona 1: Huerta Intensiva, Aromáticas y Lombricompost', radius_m: 50 },
            { zone: 2, label: 'Zona 2: Huerto Frutal Mixto, Aves y Riego por Goteo', radius_m: 120 },
            { zone: 3, label: 'Zona 3: Frutales Mayores, Cultivos Principales y Cortavientos', radius_m: 300 },
            { zone: 4, label: 'Zona 4: Sistemas Agroforestales y Pastoreo Regenerativo PRV', radius_m: 600 },
            { zone: 5, label: 'Zona 5: Reserva de Bosque Esclerófilo Nativo y Quebrada', radius_m: 1200 }
          ]
        }
      }
    ],
    graphicAssets: [
      {
        id: 'ga-keyline-blueprint',
        name: 'Plano Maestro Permacultural & xKeyline',
        type: 'diagram',
        url: '/#permaculture',
        description: 'Plano con líneas clave, tranques, cercos, sistemas agroforestales y zonificación.'
      }
    ],
    documentationNotes: []
  },

  // 5. xEcosystemMonitor (Puente Ecológico — Ex-Wetland Monitor)
  {
    id: 'ecosystem-monitor',
    name: '5. xEcosystemMonitor',
    tagline: 'Puente Ecológico (Ex-Wetland Monitor) — Capas Suelo–Planta–Agua–Atmósfera',
    version: '1.9.0',
    status: 'operational',
    category: 'ecosystem-bridge',
    phase: 1,
    phaseLabel: 'Fase 1 • 100% Software & Micro-SaaS ($0 Inventario)',
    pricingModel: 'Módulo Puente SaaS / Integrado',
    logoUrl: './logo-rewild.png',
    previewImageUrl: './rewildmapper-gis.png',
    architectureRole: 'Puente Ecológico entre xVisorSatelital y xGemeloDigital',
    techStack: ['MONICA 1D', 'DestinE Surrogates', 'SoilGrids / Base Suelos', 'Richards 1D', 'Python', 'FAO-56'],
    description: 'El puente ecológico que conecta la macro-escala de xVisorSatelital con la operación predial de xGemeloDigital (evolución de Wetland Monitor). Toma la grilla gruesa de datos satelitales, la acopla con modelos subrogados MONICA/DestinE y la base de suelos para describir por capas lo que ocurre bajo la superficie y modelar las interacciones biogeoquímicas, biofísicas y meteorológicas suelo–planta–agua–atmósfera sin necesidad de enterrar sondas.',
    highlights: [
      'Conecta directamente la grilla satelital gruesa de xVisorSatelital con los cuarteles de xGemeloDigital',
      'Stack científico: modelos subrogados MONICA + DestinE + base de datos de suelos por horizontes',
      'Descripción estratificada por capas de humedad, carbono, nitrógeno y potencial mátrico en el perfil del suelo',
      'Modela interacciones biogeoquímicas, biofísicas y meteorológicas del continuo suelo–planta–agua–atmósfera',
      'Actúa como motor de sensores virtuales previo al upgrade de sondas físicas en Fase 2'
    ],
    dataSources: [
      {
        id: 'ds-ecosystem-monica',
        name: 'Acoplamiento Suelo–Planta–Agua–Atmósfera (MONICA + DestinE)',
        type: 'soil-db',
        provider: 'Motor Puente xEcosystemMonitor',
        frequency: 'Diaria / Horaria',
        format: 'JSON',
        description: 'Perfiles de suelo por capas (0-20, 20-60, 60-100 cm), flujos de evapotranspiración, carbono y nitrógeno derivados de grilla satelital + subrogados.',
        endpoint: '/api/ecosystem-monitor/soil-layers.json',
        samplePayload: {
          bridgeId: 'ECO-BRIDGE-PARRAL-01',
          sourceGrid: 'xVisorSatelital (Sentinel-2 + DestinE)',
          targetTwin: 'xGemeloDigital (Predio Meniels)',
          layers: {
            h1_0_20cm_vwc: 31.8,
            h2_20_60cm_vwc: 35.4,
            h3_60_100cm_vwc: 39.2
          },
          biogeochem: { soilOrganicCarbonPct: 2.8, nMineralizationKgHa: 1.4, etActualMmDay: 4.1 }
        }
      }
    ],
    scripts: [
      {
        id: 'scr-ecosystem-bridge',
        name: 'Downscaling Satelital a Capas de Suelo (MONICA)',
        language: 'python',
        purpose: 'Traducir la grilla satelital gruesa y modelos subrogados DestinE/MONICA en horizontes prediales.',
        command: 'python scripts/ecosystem_monitor_bridge.py --predio=meniels --model=monica-destine'
      }
    ],
    rawDatasets: [],
    graphicAssets: [
      {
        id: 'ga-ecosystem-layers',
        name: 'Perfil Biogeoquímico Suelo–Planta–Agua–Atmósfera',
        type: 'diagram',
        url: '/#agritwin',
        description: 'Diagrama vivo del puente ecológico entre la escala satelital y el gemelo predial.'
      }
    ],
    documentationNotes: []
  },

  // 6. xVisionyVuelo
  {
    id: 'vision-vuelo',
    name: '6. xVisionyVuelo',
    tagline: 'Cámaras IP/4G & Drones Existentes — Software Integrado al Gemelo Digital',
    version: '2.0.0',
    status: 'operational',
    category: 'vision-drones',
    phase: 1,
    phaseLabel: 'Fase 1 • 100% Software & Micro-SaaS ($0 Inventario)',
    pricingModel: 'SaaS por Cámara / Flujo Conectado',
    logoUrl: './logo-agritwin.png',
    previewImageUrl: './img-coastal-hud.jpg',
    architectureRole: 'Software de Visión Artificial & Teledetección sobre Equipos Existentes',
    techStack: ['WebRTC / WHEP', 'YOLOv11 Edge AI', 'WebODM', 'MediaMTX', 'FFmpeg', 'Docker'],
    description: 'Software que conecta las cámaras IP/4G y drones que el cliente ya posea —sin comprar hardware nuevo en Fase 1— para monitoreo de cultivos, seguridad perimetral e índices espectrales (NDVI, NDRE, térmico y detección de humo), integrado directamente dentro de xGemeloDigital.',
    highlights: [
      'Conecta cámaras IP/4G y enlaces Starlink existentes del campo vía WebRTC / RTSP',
      'Analítica con IA (YOLOv11): vigilancia perimetral, aforo de compuertas y detección temprana de humo',
      'Procesamiento de vuelos de drones del propio cliente para generar ortomosaicos e índices espectrales (NDVI/NDRE)',
      'Integración directa de flujos de video y capas aéreas dentro de xGemeloDigital'
    ],
    dataSources: [
      {
        id: 'ds-vision-webrtc',
        name: 'Streaming WebRTC WHEP de Baja Latencia',
        type: 'sensor-iot',
        provider: 'MediaMTX Gateway Rural',
        frequency: 'Streaming On-Demand (<300ms)',
        format: 'Modbus/MQTT',
        description: 'Transmisión de video optimizada para cámaras IP/4G existentes en el campo.'
      },
      {
        id: 'ds-drone-ortho',
        name: 'Ortomosaico Multiespectral Aéreo',
        type: 'satellite',
        provider: 'Drones del Cliente + Pipeline WebODM',
        frequency: 'Por campaña de vuelo',
        format: 'GeoTIFF',
        description: 'Capas RGB y NDVI de alta resolución espacial integradas al gemelo operativo.'
      }
    ],
    scripts: [
      {
        id: 'scr-vision-mediamtx',
        name: 'Gateway MediaMTX WebRTC',
        language: 'bash',
        purpose: 'Iniciar el servidor de streaming rural para cámaras IP/4G existentes.',
        command: 'docker run --rm -it -p 8554:8554 -p 8889:8889 bluenviron/mediamtx'
      }
    ],
    rawDatasets: [],
    graphicAssets: [
      {
        id: 'ga-vision-demo',
        name: 'Consola xVisionyVuelo Integrada al Gemelo',
        type: 'live-app',
        url: '/#predio?mode=vision',
        description: 'Visor de cámaras en vivo y ortofotos de drones conectadas a xGemeloDigital.'
      }
    ],
    documentationNotes: []
  },

  // =========================================================================
  // FASE 2 — Upgrade Físico IoT, Agricultura de Precisión & Teledetección
  // =========================================================================

  // 7. xKitsIoT
  {
    id: 'iot-hardware',
    name: 'xKitsIoT',
    tagline: 'Upgrade Físico IoT, Agricultura de Precisión & Teledetección Agrícola (Solo Clientes Fase 1)',
    version: '2.1.0',
    status: 'operational',
    category: 'iot-hardware',
    phase: 2,
    phaseLabel: 'Fase 2 • Upgrade Físico IoT, Precisión & Teledetección',
    pricingModel: 'Venta Directa Just-In-Time / Arriendo Operativo (HaaS)',
    logoUrl: './logo-peumo-quantum.jpg',
    previewImageUrl: './kiot-hardware.png',
    architectureRole: 'Infraestructura Física IoT, Precisión & Teledetección en Terreno',
    techStack: ['ESP32-S3', 'LoRaWAN', 'Modbus RS485', 'Sondas FDR 3-Estratos', 'LiFePO4 Solar', 'Drones Multiespectrales'],
    description: 'Upgrade físico ofrecido exclusivamente a clientes que ya operan y confían en los productos de Fase 1. Fabricación Just-In-Time ($0 stock ocioso): estaciones solares LiFePO4, sondas FDR tri-estrato, controladores físicos de bombas y aspersores LoRaWAN para agricultura de precisión, y despliegue en terreno de drones multiespectrales y cámaras 4G solares (teledetección agrícola) conectados directamente a xGemeloDigital.',
    highlights: [
      'Agricultura de precisión: sondas FDR tri-estrato (0-20, 20-60, 60-100 cm) y controladores físicos LoRaWAN de bombas y aspersores',
      'Teledetección agrícola en terreno: despliegue de drones multiespectrales y cámaras 4G solares conectados a xGemeloDigital',
      'Estaciones solares autónomas LiFePO4 con 15 días de respaldo sin sol directo y gabinete IP65',
      'Calibración física in-situ que valida los modelos por capas de xEcosystemMonitor',
      'Disponible en venta directa bajo pedido o arriendo operativo (HaaS) con soporte local'
    ],
    dataSources: [
      {
        id: 'ds-kiot-raw-stream',
        name: 'Stream MQTT / LoRaWAN Nodos xKitsIoT',
        type: 'sensor-iot',
        provider: 'Telemetry Gateway Maule',
        frequency: 'Cada 60 segundos',
        format: 'JSON',
        description: 'Telemetría física de campo y telecontrol de actuadores conectados en vivo a xGemeloDigital.',
        endpoint: '/ws/kiot/telemetry'
      }
    ],
    scripts: [
      {
        id: 'scr-kiot-flash',
        name: 'Flasheo de Firmware ESP32 xKitsIoT',
        language: 'bash',
        purpose: 'Compilar y cargar firmware FreeRTOS en nodos ESP32-S3 con enlace LoRaWAN.',
        command: 'pio run --target upload --environment esp32s3_lora'
      }
    ],
    rawDatasets: [
      {
        id: 'raw-bom-matrix',
        name: 'BOM Matrix Hardware xKitsIoT (16 Componentes)',
        format: 'JSON',
        fileSize: '4.8 KB',
        associatedPredioId: 'predio-meniels',
        description: 'Lista de materiales con costo de ensamble, margen bruto y autonomía energética LiFePO4.',
        data: {
          totalCostClp: 44200,
          grossMargin: 0.59,
          assemblyHours: 1.5,
          batteryChemistry: 'LiFePO4 3.2V 6000mAh'
        }
      }
    ],
    graphicAssets: [
      {
        id: 'ga-kiot-photo',
        name: 'Hardware xKitsIoT en Terreno',
        type: 'ui-mockup',
        url: './kiot-hardware.png',
        description: 'Estación solar LiFePO4 con sonda FDR y actuador LoRaWAN en campo.'
      }
    ],
    documentationNotes: []
  },

  // =========================================================================
  // FASE 3 — Servicios Territoriales & Ecosistema (B2G / Impacto)
  // =========================================================================

  // 8. xTerritorio
  {
    id: 'territorio-ecosistema',
    name: 'xTerritorio',
    tagline: 'Servicios Territoriales B2G, Resiliencia de Cuencas & Living Lab (Parral)',
    version: '1.0.0',
    status: 'operational',
    category: 'territorial-basin',
    phase: 3,
    phaseLabel: 'Fase 3 • Servicios Territoriales & Ecosistema (B2G / Impacto)',
    pricingModel: 'Contratos B2G / Alianzas de Cuenca / Programas de Impacto',
    logoUrl: './logo-agritwin.png',
    previewImageUrl: './img-forest-rewild.jpg',
    architectureRole: 'Gobernanza de Cuencas & Validación Experimental en Terreno',
    techStack: ['QGIS Server', 'PostGIS', 'Sentinel Hub', 'Living Lab Parral', 'DGA Data Pipelines'],
    description: 'Proyectos de resiliencia de cuencas para municipios, Comités de Agua Potable Rural (APRs) y Juntas de Vigilancia, articulados con validación experimental en el Living Lab ubicado donde Rudi (Parral), acompañamiento en transición agroecológica y transferencia técnica en terreno.',
    highlights: [
      'Proyectos de resiliencia hídrica y climática de cuencas para municipios, APRs y Juntas de Vigilancia',
      'Validación experimental y demostración en vivo en el Living Lab ubicado donde Rudi (Parral)',
      'Acompañamiento en transición agroecológica, salud de suelos y biopreparados',
      'Transferencia técnica territorial y articulación con comunidades agrícolas y academia'
    ],
    dataSources: [
      {
        id: 'ds-territorio-cuenca',
        name: 'Malla Geoespacial Cuenca Maule Sur (122.070 ha)',
        type: 'gis-vector',
        provider: 'AgroTech GIS Lab + DGA + IGM',
        frequency: 'Mensual / Estacional',
        format: 'GeoJSON',
        description: 'Límites hidrográficos, subcuencas, canales matrices, napas freáticas y cobertura vegetal.'
      }
    ],
    scripts: [
      {
        id: 'scr-basin-hydrology',
        name: 'Simulador Hidrológico de Cuenca Territorial',
        language: 'python',
        purpose: 'Modelar escorrentía superficial y balance de recarga de acuíferos ante escenarios climáticos.',
        command: 'python scripts/basin_hydrology_model.py --basin=perquilauquen'
      }
    ],
    rawDatasets: [
      {
        id: 'raw-species-catalog',
        name: 'Especies Esclerófilas del Maule (Flora Nativa)',
        format: 'JSON',
        fileSize: '12.4 KB',
        associatedPredioId: 'predio-meniels',
        description: 'Catálogo de especies nativas del Maule para cortinas cortafuego y restauración de quebradas.',
        data: {
          species: ['Peumo (Cryptocarya alba)', 'Boldo (Peumus boldus)', 'Quillay (Quillaja saponaria)', 'Espino (Vachellia caven)']
        }
      }
    ],
    graphicAssets: [
      {
        id: 'ga-territorio-map',
        name: 'Cartografía Territorial xTerritorio Maule Sur',
        type: 'map-layer',
        url: '/#regional',
        description: 'Visor cartográfico de cuenca para municipios, APRs y Juntas de Vigilancia.'
      }
    ],
    documentationNotes: []
  }
];

import obsidianDocsData from '../data/obsidianDocs.json';

export const ALL_DATA_SOURCES = PRODUCTS_REGISTRY.flatMap(p => p.dataSources);
export const ALL_SCRIPTS = PRODUCTS_REGISTRY.flatMap(p => p.scripts);
export const ALL_GRAPHIC_ASSETS = PRODUCTS_REGISTRY.flatMap(p => p.graphicAssets);

// Combine static product notes with all dynamically scanned Obsidian Vault notes
const staticNotes = PRODUCTS_REGISTRY.flatMap(p => p.documentationNotes);
const scannedVaultNotes = (obsidianDocsData?.notes || []).map((n: any) => ({
  id: n.id,
  title: n.title,
  tags: n.tags,
  vaultPath: n.vaultPath,
  summary: n.summary,
  contentMarkdown: n.contentMarkdown,
  wikilinks: n.wikilinks,
  category: n.category
}));

// Eliminar duplicados priorizando notas de vault
const notesMap = new Map();
for (const note of scannedVaultNotes) {
  notesMap.set(note.vaultPath || note.id, note);
}
for (const note of staticNotes) {
  if (!notesMap.has(note.vaultPath || note.id)) {
    notesMap.set(note.vaultPath || note.id, note);
  }
}

export const ALL_DOC_NOTES = Array.from(notesMap.values());
export const VAULT_DOC_METADATA = {
  updatedAt: obsidianDocsData?.updatedAt,
  totalNotes: obsidianDocsData?.totalNotes || ALL_DOC_NOTES.length,
  categories: obsidianDocsData?.categories || {}
};
