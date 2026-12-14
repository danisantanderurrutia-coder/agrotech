import { 
  ProductLine, PitchSlide, MerchItem, SocialTemplate, TeamMember, GtmPhase, 
  ChefKit, BookItem, BlogPost, Course, CommunityPost, MembershipTier, EdulabGameProduct 
} from '../types';

export interface BomItem {
  category: string;
  component: string;
  spec: string;
  priceClp: string;
  supplier: string;
}

export const CHEF_KITS: ChefKit[] = [
  {
    id: 'kit-cultivo-protegido',
    title: 'Kit Base: Cultivo Protegido & Riego',
    useCase: 'Automatización de riego e invernaderos familiares o hidropónicos',
    sensors: ['Sensor capacitivo V1.2 anticorrosión', 'Sonda ambiental SHT31 (Temp/Hum)', 'ESP32 Dual Core'],
    actuators: ['Relé octoacoplado 2 canales', 'Electroválvula 12V 3/4"'],
    deliverables: ['Curva de secado de suelo en la web', 'Sugerencias diarias de riego por WhatsApp'],
    hwPriceClp: '$35.000 - $45.000 CLP',
    subPriceClp: '$9.900 CLP / mes',
    whatsappPreview: '🌱 *Sugerencia Riego Maule*: Humedad de suelo al 28% VWC. Apertura recomendada: Válvula 1 por 25 minutos a las 20:00 hrs.',
    badge: 'Popular',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kit-anti-heladas',
    title: 'Kit Alerta Temprana Anti-Heladas',
    useCase: 'Protección de frutales de alto valor (cerezos, arándanos, viñedos)',
    sensors: ['Sonda DS18B20 IP67 (±0.5°C)', 'Barómetro BMP280 (Presión hPa)', 'Punto de rocío Dew-point'],
    actuators: ['Buzzer local 12V 110dB', 'Relé para activación de asperjadores / molinos'],
    deliverables: ['Llamada de voz automática', 'Alerta urgente por WhatsApp previo a caídas < 0°C'],
    hwPriceClp: '$40.000 - $55.000 CLP',
    subPriceClp: '$12.900 CLP / mes',
    whatsappPreview: '🚨 *ALERTA HELADA MAULE*: Temperatura predial en 0.5°C descendiendo a -1.8°C a las 05:00 AM. Asperjadores activados.',
    badge: 'Crítico Frutícola',
    imageUrl: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kit-fungi-cultivo',
    title: 'Kit Automatizado de Cultivo de Hongos & Micelio',
    useCase: 'Control de microclima húmedo de alta precisión para cultivo de Gárgolas, Shiitake y Melena de León',
    sensors: ['Sonda digital SHT31 (0-100% HR)', 'Sensor CO2 NDIR MH-Z19B', 'Sensor de nivel de agua capacitivo'],
    actuators: ['Nebulizador ultrasonido 24V (Niebla fina)', 'Extractor ventilador con filtro HEPA'],
    deliverables: ['Monitoreo continuo de humedad saturada (85-95%)', 'Recetas de fructificación y automatización de intercambios de aire'],
    hwPriceClp: '$42.000 - $58.000 CLP',
    subPriceClp: '$11.900 CLP / mes',
    whatsappPreview: '🍄 *Fungi Monitor Maule*: Humedad en 92% HR y CO2 en 750 ppm. Ciclo de fructificación óptimo. Próxima cosecha recomendada en 48 hrs.',
    badge: 'Nuevo • Micología',
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kit-bio-vision',
    title: 'Kit Bio-Visión & Salud Vegetal (Cámara + Satélite)',
    useCase: 'Detección de plagas, clorosis por deficiencia nutricional e índice NDVI',
    sensors: ['Módulo ESP32-CAM con lente IP65', 'Integración satelital Sentinel-2 L2A'],
    actuators: ['Iluminación LED infrarroja/blanca nocturna', 'Cámara OV2640 RGB'],
    deliverables: ['Mapa NDVI satelital georeferenciado', 'Diagnóstico semanal por IA con recetas de bioinsumos'],
    hwPriceClp: '$50.000 CLP',
    subPriceClp: '$15.900 CLP / mes',
    whatsappPreview: '🔍 *Diagnóstico IA Bio-Visión*: Foto analizada. Patrón de clorosis interlineal detectado (Deficiencia de Hierro/Nitrógeno). Aplicar bio-estimulante.',
    badge: 'IA Integrada',
    imageUrl: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kit-bio-ahuyentador',
    title: 'Kit Bio-Ahuyentador de Fauna Invasora',
    useCase: 'Disuasión de conejos, roedores y perros en huertos jóvenes',
    sensors: ['Radar de microondas RCWL-0516', 'Sensor PIR HC-SR501 Infrarrojo'],
    actuators: ['Transductor piezoeléctrico ultrasonido (20-65kHz)', 'Luces LED estroboscópicas'],
    deliverables: ['Reporte nocturno de intromisión', 'Mapa de calor de presencia animal'],
    hwPriceClp: '$35.000 CLP',
    subPriceClp: '$7.900 CLP / mes',
    whatsappPreview: '🐇 *Reporte Fauna Nocturna*: 4 eventos de intromisión disuadidos por ultrasonido entre 02:00 y 04:30 AM en Cuartel Norte.',
    badge: 'Ecológico',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
  }
];

export const BOM_MATRIX: BomItem[] = [
  { category: 'Procesamiento', component: 'Microcontrolador IoT', spec: 'ESP32-WROOM-32 (Wi-Fi/Bluetooth/LoRa)', priceClp: '$4.500 - $6.500', supplier: 'MCI Electronics / Import' },
  { category: 'Visión', component: 'Módulo de Cámara', spec: 'ESP32-CAM + OV2640 IP65 Lens', priceClp: '$7.000 - $9.500', supplier: 'Prometec / AliExpress' },
  { category: 'Conectividad', component: 'Módulo Celular 4G', spec: 'SIM800L GSM / A7670C 4G LTE M2M', priceClp: '$6.000 - $12.000', supplier: 'MCI Electronics / RobotShop' },
  { category: 'Sensórica Suelo', component: 'Humedad Capacitiva', spec: 'Sensor V1.2 Análogo Anti-Corrosión', priceClp: '$1.500 - $2.500', supplier: 'Casa Electrónica Chile' },
  { category: 'Sensórica Suelo', component: 'Sonda NPK / EC Industrial', spec: 'Sensor RS485 Modbus 7 en 1', priceClp: '$35.000 - $55.000', supplier: 'Importación Directa China' },
  { category: 'Sensórica Clima', component: 'Temperatura Digital', spec: 'Sonda DS18B20 Sumergible IP67', priceClp: '$2.500 - $4.000', supplier: 'Electroventas Chile' },
  { category: 'Sensórica Clima', component: 'Temp/Hum/Presión', spec: 'Sensor BME280 / SHT31 (Precisión hPa)', priceClp: '$4.000 - $7.000', supplier: 'MCI Electronics Chile' },
  { category: 'Sensórica Hoja', component: 'Mojadura Foliar', spec: 'Sensor de Resistencia de Gotas (Botrytis)', priceClp: '$2.000 - $3.500', supplier: 'Prometec / AliExpress' },
  { category: 'Sensórica Fauna', component: 'Radar & Infrarrojo', spec: 'PIR HC-SR501 / RCWL-0516 Microondas', priceClp: '$1.500 - $3.000', supplier: 'Casa de la Electrónica' },
  { category: 'Actuador', component: 'Módulo Relé', spec: 'Relé Octoacoplado 5V 1-4 Canales', priceClp: '$2.000 - $4.500', supplier: 'Electroventas Chile' },
  { category: 'Actuador', component: 'Válvula de Agua', spec: 'Electroválvula 12V DC (3/4")', priceClp: '$6.500 - $11.000', supplier: 'MercadoLibre / Import' },
  { category: 'Actuador', component: 'Ultrasonido Fauna', spec: 'Transductor Piezoeléctrico 20-65kHz', priceClp: '$1.500 - $3.000', supplier: 'AliExpress / Local' },
  { category: 'Actuador', component: 'Bomba Nutrientes', spec: 'Mini Bomba Peristáltica 12V DC Bioinsumos', priceClp: '$8.000 - $12.000', supplier: 'Amazon Chile / Import' },
  { category: 'Alimentación', component: 'Autonomía Solar', spec: 'Panel Solar 6V 3W + Cargador TP4056', priceClp: '$6.000 - $9.000', supplier: 'MCI Electronics' },
  { category: 'Alimentación', component: 'Baterías Li-ion', spec: 'Celda 18650 3.7V (2600mAh) x2', priceClp: '$5.000 - $8.000', supplier: 'ChileBaterias' },
  { category: 'Gabinete', component: 'Carcasa IP65', spec: 'Gabinete Estanco IP65 + PETG 3D Print', priceClp: '$3.500 - $6.000', supplier: 'Prototipado Local Maule' },
];

export const PRODUCT_PORTFOLIO: ProductLine[] = [
  {
    id: 'agroalerta-pocket',
    number: 1,
    title: '1. xAgroAlerta — Gancho Gratuito WhatsApp/Móvil + Add-ons Pagos',
    tagline: 'Entrada sin fricción en 60s con alertas tempranas y monetización en 1 clic adentro (Express, EUDR, Carpeta Técnica)',
    category: 'Micro-SaaS',
    phase: 1,
    phaseLabel: 'Fase 1 · 100% Software ($0 Stock)',
    isHeroMicroSaaS: true,
    businessModel: 'Gancho Gratuito + Compras Integradas en 1 Clic',
    priceRange: '$0 entrada • Add-ons desde $133.000 CLP',
    targetAudience: ['Agricultores y fruticultores de Maule y Chile Central', 'Administradores de campo desde el celular', 'Parceleros, viñedos y exportadoras'],
    description: 'Puerta de entrada gratuita y sin fricción en 60 segundos por WhatsApp o móvil dibujando el polígono del predio. Emite alertas tempranas de heladas katabáticas, viento Puelche, estrés hídrico y ventanas de pulverización. Adentro desbloquea compras integradas en 1 clic: Informe Predial Express (24h), Pasaporte Verde EUDR y Carpeta Técnica.',
    keyFeatures: [
      'Onboarding en 60 segundos dibujando el polígono por WhatsApp o móvil',
      'Alertas tempranas: heladas katabáticas, viento Puelche, estrés hídrico y ventana de pulverización',
      'Add-on 1-clic: Informe Predial Express (diagnóstico satelital en 24h)',
      'Add-on 1-clic: Pasaporte Verde EUDR (auditoría cero deforestación con QR)',
      'Add-on 1-clic: Carpeta Técnica predial (expediente geoespacial e hidrológico)'
    ],
    specs: {
      'Canal de Entrega': 'WhatsApp Business API + Web Móvil',
      'Activación': '60 segundos ($0 inventario)',
      'Add-ons Integrados': 'Informe Express 24h, Pasaporte EUDR, Carpeta Técnica',
      'Resolución': 'Satelital 10m + microclima topográfico'
    },
    impactMetric: 'Adopción inmediata sin barrera de entrada y monetización documental en 1 clic',
    iconName: 'Activity',
    highlightColor: 'from-emerald-500 to-amber-400'
  },
  {
    id: 'visor-satelital',
    number: 2,
    title: '2. 5°E · Quinto Elemento (ex-xVisorSatelital · Logo en definición)',
    tagline: 'Inteligencia territorial multiamenaza de cuenca (122.070 ha): Agua, Fuego, Aire y Tierra + Gobernanza (5° Elemento)',
    category: 'Risk Analysis',
    phase: 1,
    phaseLabel: 'Fase 1 · 100% Software ($0 Stock)',
    businessModel: 'Suscripción SaaS Territorial Mensual / Anual',
    priceRange: '$45.000 - $120.000 CLP / mes',
    targetAudience: ['Agrícolas, viñedos y predios expuestos a riesgo climático', 'Municipios y gestores territoriales', 'Evaluadores de suelo, agua y riesgo rural'],
    description: 'Simulador satelital territorial completamente separado de la gestión predial, organizado en 4 Elementos (Modo Avatar — Migración 8.2b): Agua (precipitaciones, caudales, inundación, balance hídrico), Fuego (incendios, Piro-Vórtice WUI, propagación), Aire (viento, corrientes, Puelche, heladas katabáticas, tornados) y Tierra (deslizamientos/deslindes y modelación de suelos con MONICA + DestinE + modelos subrogados + índices satelitales).',
    keyFeatures: [
      'Agua: precipitaciones, caudales, riesgo de inundación y balance hídrico',
      'Fuego: peligro de incendios, Piro-Vórtice WUI y simulación de propagación',
      'Aire: viento, corrientes, Puelche, heladas katabáticas y riesgo de tornados',
      'Tierra: deslizamientos/deslindes y modelación de suelos (MONICA + DestinE + subrogados + índices satelitales)'
    ],
    specs: {
      'Arquitectura': 'Modo Avatar 4 Elementos (Migración 8.2b)',
      'Modelación de Suelos': 'MONICA + DestinE + Subrogados + Sentinel-2',
      'Cobertura Piloto': '122.070 ha (Cuenca Maule Sur)',
      'Separación': 'Producto independiente de xGemeloDigital'
    },
    impactMetric: 'Inteligencia territorial multiamenaza unificada sin mezclar la operación predial',
    iconName: 'Globe',
    highlightColor: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'agritwin-suite',
    number: 3,
    title: '3. xGemeloDigital (xAgriTwin) — Gestión Operativa Viva del Predio',
    tagline: 'Operación viva puertas adentro (separada del modo satelital): animales, cultivos, recursos y energía',
    category: 'Digital Twin',
    phase: 1,
    phaseLabel: 'Fase 1 · 100% Software ($0 Stock)',
    businessModel: 'Suscripción SaaS Pro / Enterprise',
    priceRange: '$85.000 - $160.000 CLP / mes',
    targetAudience: ['Administradores de fundos y predios mixtos', 'Fruticultores, ganaderos y agrónomos', 'Operaciones agrícolas multi-predio'],
    description: 'Gestión operativa viva del predio (referido también como xAgriTwin), claramente separada del simulador satelital territorial. Centraliza la operación diaria en 3D y panel de control: animales (peso, vacunas, rotación), cultivos (tratamientos, recomendaciones) y recursos y energía (paneles solares, interruptores, sensores, cámaras y flujos energéticos e hídricos).',
    keyFeatures: [
      'Animales: control de peso, calendario de vacunas y rotación de potreros',
      'Cultivos: registro de tratamientos, fenología y recomendaciones por cuartel',
      'Recursos y Energía: paneles solares, interruptores, sensores, cámaras y flujos energéticos e hídricos',
      'Conectado a la escala territorial mediante el puente ecológico xEcosystemMonitor'
    ],
    specs: {
      'Motor 3D': 'Three.js / WebGL 2.0 PBR',
      'Ámbitos Operativos': 'Animales, Cultivos, Recursos & Energía',
      'Integración': 'Recibe capas de xEcosystemMonitor y xVisionyVuelo',
      'Modo': '100% software en Fase 1 (upgrade IoT en Fase 2)'
    },
    impactMetric: 'Control operativo vivo de animales, cultivos, agua y energía desde una sola consola',
    iconName: 'Layers',
    highlightColor: 'from-emerald-500 to-cyan-400'
  },
  {
    id: 'keyline-design',
    number: 4,
    title: '4. xKeyline — Permacultura & Diseño Predial desde Cero',
    tagline: 'Adaptación de 3 + 4: edición maestra bajo Escala de Permanencia, cosecha de agua, CutSheetRX y PRV',
    category: 'Digital Twin',
    phase: 1,
    phaseLabel: 'Fase 1 · 100% Software ($0 Stock)',
    businessModel: 'SaaS de Diseño / Proyecto Predial',
    priceRange: '$350.000 CLP / proyecto predial',
    targetAudience: ['Propietarios diseñando un campo desde cero', 'Diseñadores en permacultura y agroforestería', 'Predios en transición regenerativa'],
    description: 'Edición maestra de diseño predial desde cero bajo principios de permacultura y la Escala de Permanencia de Yeomans. Permite proyectar cosecha de agua, curvas a desnivel, tranques, planos constructivos CutSheetRX, cercos y sistemas agroforestales y de Pastoreo Racional Voisin (PRV).',
    keyFeatures: [
      'Diseño predial desde cero bajo la Escala de Permanencia de Yeomans',
      'Cosecha de agua, trazado de curvas a desnivel y ubicación óptima de tranques',
      'Generación de planos constructivos CutSheetRX para maquinaria',
      'Diseño de cercos, sistemas agroforestales y rotación ganadera PRV'
    ],
    specs: {
      'Base Topográfica': 'Curvas de nivel cada 0.5m (LiDAR / Fotogrametría)',
      'Planos Maquinaria': 'Exportación CutSheetRX y CAD/GIS',
      'Zonificación': 'Zonas Permaculturales 0 a 5 + PRV',
      'Continuidad': 'Transferible directo a xGemeloDigital'
    },
    impactMetric: 'Diseño hidrológico y permacultural preciso antes de mover el primer metro cúbico de tierra',
    iconName: 'Leaf',
    highlightColor: 'from-emerald-600 to-lime-400'
  },
  {
    id: 'ecosystem-monitor',
    number: 5,
    title: '5. xEcosystemMonitor — Puente Ecológico (Ex-Wetland Monitor)',
    tagline: 'El puente entre xVisorSatelital y xGemeloDigital: capas de suelo e interacciones suelo–planta–agua–atmósfera',
    category: 'Automation & AI',
    phase: 1,
    phaseLabel: 'Fase 1 · 100% Software ($0 Stock)',
    businessModel: 'Módulo Puente SaaS / Integrado',
    priceRange: '$39.000 - $85.000 CLP / mes',
    targetAudience: ['Usuarios de xVisorSatelital que escalan a xGemeloDigital', 'Agrónomos, ecólogos e investigadores de suelo', 'Equipos ESG y manejo regenerativo'],
    description: 'El puente ecológico (evolución de Wetland Monitor) que une xVisorSatelital con xGemeloDigital. Toma la grilla gruesa de datos satelitales, la combina con modelos subrogados MONICA/DestinE y la base de suelos para describir por capas lo que ocurre en el suelo y las interacciones biogeoquímicas, biofísicas y meteorológicas suelo–planta–agua–atmósfera.',
    keyFeatures: [
      'Traduce la grilla satelital gruesa de xVisorSatelital a la escala operativa de xGemeloDigital',
      'Combina modelos subrogados MONICA/DestinE con bases edafológicas por horizontes',
      'Describe por capas humedad, carbono, nitrógeno y dinámica radicular del suelo',
      'Modela interacciones biogeoquímicas, biofísicas y meteorológicas suelo–planta–agua–atmósfera'
    ],
    specs: {
      'Rol Arquitectónico': 'Puente Ecológico (Ex-Wetland Monitor)',
      'Motor Científico': 'MONICA + DestinE + Subrogados + Base Suelos',
      'Salidas': 'Capas verticales suelo–planta–agua–atmósfera',
      'Hardware Requerido': 'Ninguno en Fase 1 (calibrable en Fase 2)'
    },
    impactMetric: 'Cierra la brecha científica entre el píxel satelital grueso y las decisiones en la raíz',
    iconName: 'FileText',
    highlightColor: 'from-teal-500 to-emerald-400'
  },
  {
    id: 'vision-vuelo',
    number: 6,
    title: '6. xVisionyVuelo — Cámaras & Drones sobre Equipos Existentes',
    tagline: 'Software que conecta cámaras IP/4G y drones propios del cliente e integra analítica a xGemeloDigital',
    category: 'Automation & AI',
    phase: 1,
    phaseLabel: 'Fase 1 · 100% Software ($0 Stock)',
    businessModel: 'SaaS por Cámara / Flujo Conectado',
    priceRange: '$25.000 CLP / mes base',
    targetAudience: ['Predios que ya poseen cámaras IP/4G o drones comerciales', 'Administradores que buscan vigilancia y vigor de cultivo', 'Operadores integrando video a xGemeloDigital'],
    description: 'Software que conecta cámaras IP/4G y drones que el cliente ya posea para monitoreo de cultivos, seguridad perimetral e índices espectrales (NDVI, NDRE, térmico y humo), integrando las vistas y alertas en tiempo real dentro de xGemeloDigital sin exigir compra de equipos en Fase 1.',
    keyFeatures: [
      'Conecta cámaras IP/4G existentes del campo con streaming rural de baja latencia (WebRTC)',
      'Analítica IA para monitoreo de cultivos, seguridad perimetral y detección temprana de humo',
      'Procesamiento de imágenes de drones propios del cliente para mapas e índices espectrales',
      'Integrado nativamente en el panel y escena 3D de xGemeloDigital'
    ],
    specs: {
      'Compatibilidad': 'Cámaras IP/RTSP/4G y drones comerciales existentes',
      'Streaming': 'WebRTC / WHEP baja latencia rural',
      'Analítica': 'YOLOv11 perimetral + ortomosaicos NDVI/NDRE',
      'Integración': 'Directa en xGemeloDigital'
    },
    impactMetric: 'Multiplica el valor de cámaras y drones ya comprados con $0 gasto en hardware adicional',
    iconName: 'Camera',
    highlightColor: 'from-purple-500 to-indigo-400'
  },
  {
    id: 'kiot-hardware',
    number: 7,
    title: 'xKitsIoT — Upgrade IoT, Agricultura de Precisión & Teledetección',
    tagline: 'Fase 2 (Solo clientes Fase 1): estaciones solares LiFePO4, sondas FDR, actuadores LoRaWAN y drones/cámaras 4G',
    category: 'Hardware IoT',
    phase: 2,
    phaseLabel: 'Fase 2 · Upgrade Físico IoT & Precisión',
    businessModel: 'Venta Just-In-Time + Instalación / Arriendo HaaS (Solo clientes Fase 1)',
    priceRange: '$185.000 - $380.000 CLP por kit • HaaS $28.000/mes',
    targetAudience: ['Clientes activos de Fase 1 que validaron el software', 'Fruticultores y viñedos buscando agricultura de precisión', 'Operaciones que requieren teledetección física en terreno'],
    description: 'Upgrade físico ofrecido únicamente a clientes que ya usan Fase 1. Estaciones solares LiFePO4, sondas FDR tri-estrato, controladores físicos de bombas y aspersores LoRaWAN para agricultura de precisión, y despliegue de drones multiespectrales y cámaras 4G solares en terreno (teledetección agrícola) conectados a xGemeloDigital.',
    keyFeatures: [
      'Agricultura de precisión: sondas FDR tri-estrato (0-20, 20-60, 60-100 cm) y actuadores físicos LoRaWAN de bombas y aspersores',
      'Teledetección agrícola en terreno: despliegue de drones multiespectrales y cámaras 4G solares',
      'Estaciones solares LiFePO4 IP65 con 15 días de autonomía sin sol, fabricadas Just-In-Time',
      'Conectado directo a xGemeloDigital y calibración empírica de xEcosystemMonitor'
    ],
    specs: {
      'Acceso': 'Exclusivo como upgrade sobre clientes de Fase 1',
      'Agricultura de Precisión': 'Sondas FDR 3-estratos + Actuadores LoRaWAN',
      'Teledetección Agrícola': 'Drones multiespectrales + Cámaras 4G solares',
      'Modalidades': 'Venta directa ($185k-$220k) o HaaS ($28k/mes)'
    },
    impactMetric: 'Precisión milimétrica en raíz, telecontrol automático y teledetección conectada al gemelo',
    iconName: 'Cpu',
    highlightColor: 'from-amber-500 to-emerald-400'
  },
  {
    id: 'ecosystem-living-lab',
    number: 8,
    title: 'xTerritorio — Servicios Territoriales, Cuencas & Living Lab',
    tagline: 'Fase 3 (B2G / Impacto): resiliencia de cuencas para municipios/APRs/JVRL y Living Lab ubicado donde Rudi (Parral)',
    category: 'BioTech & Token',
    phase: 3,
    phaseLabel: 'Fase 3 · Servicios Territoriales & Impacto',
    businessModel: 'Proyectos B2G / Convenios de Cuenca / Validación Experimental',
    priceRange: 'Proyectos Institucionales & Alianzas Territoriales',
    targetAudience: ['Municipios, APRs y Juntas de Vigilancia de Ríos', 'Comunidades agrícolas en transición agroecológica', 'Universidades y programas de impacto territorial'],
    description: 'Servicios territoriales y ecosistema B2G/impacto: proyectos de resiliencia hídrica y climática de cuencas para municipios, APRs y Juntas de Vigilancia, validación experimental en terreno en el Living Lab ubicado donde Rudi (Parral), acompañamiento en transición agroecológica y transferencia técnica.',
    keyFeatures: [
      'Proyectos de resiliencia de cuencas para municipios, Comités APR y Juntas de Vigilancia',
      'Validación experimental en el Living Lab ubicado donde Rudi (Parral)',
      'Acompañamiento en transición agroecológica, biopreparados y salud de suelos',
      'Transferencia técnica comunitaria y articulación territorial'
    ],
    specs: {
      'Despliegue': 'Fase 3 (B2G, Cuencas e Impacto Territorial)',
      'Living Lab': 'Ubicado donde Rudi (Parral, Maule Sur)',
      'Contrapartes': 'Municipios, APRs, Juntas de Vigilancia y Academia'
    },
    impactMetric: 'Resiliencia de cuencas verificada empíricamente y transferencia técnica territorial',
    iconName: 'Leaf',
    highlightColor: 'from-emerald-600 to-purple-500'
  }
];

export const PROJECT_PITCH_SLIDES: PitchSlide[] = [
  {
    id: 1,
    title: 'AgroTech Chile',
    subtitle: 'Donde la Raíz Chilena Encuentra la Alta Tecnología',
    category: 'Portada & Visión',
    image: './img-agri-hub-farm.jpg',
    badge: 'ECOSISTEMA MAULE 2026',
    content: {
      headline: 'Revolucionando el Ecosistema Agrícola y de Restauración en la Región del Maule',
      points: [
        'Ecosistema AgroTech Chile: Hardware IoT de fabricación local + Satélite Abierto + Inteligencia Ecológica.',
        'Fundados en Talca (Maule, Chile) con sinergia científica directa desde Alemania.',
        'Meta 2030: Convertir al Maule en el polo líder de agricultura de precisión y biodiversidad en Sudamérica.'
      ],
      metrics: [
        { label: 'Ubicación Base', value: 'Región del Maule', detail: 'Valle Central de Chile' },
        { label: 'Capa Tecnológica', value: '1 Plataforma', detail: '4 Capas de Solución' },
        { label: 'Líneas de Ingreso', value: '7 Productos', detail: 'Ingresos desde el Mes 1' }
      ]
    },
    speakerNotes: 'Bienvenidos a la presentación de AgroTech Chile. Unimos las raíces rurales maulinas con la máxima tecnología de frontera.'
  },
  {
    id: 2,
    title: 'El Problema en el Campo Maulino',
    subtitle: 'Heladas devastadoras, escasez hídrica y presión verde europea',
    category: 'Problema & Oportunidad',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    badge: 'CRISIS TRIPLEMENTE CRÍTICA',
    content: {
      headline: 'Los agricultores y exportadores del Maule enfrentan 3 crisis simultáneas:',
      points: [
        '1. Heladas impredecibles de primavera que destruyen hasta el 70% de brotes en arándanos, cerezos y viñedos.',
        '2. Incertidumbre hídrica y falta de datos subterráneos antes de comprar tierras o planificar riego.',
        '3. Exigencias europeas de trazabilidad ecológica (ESG / EUDR): las exportadoras necesitan demostrar captura de carbono o pierden mercado.'
      ],
      metrics: [
        { label: 'Pérdidas por Heladas', value: 'US$ 120M/año', detail: 'Impacto estimado en zona central' },
        { label: 'Déficit Hídrico', value: '10+ Años', detail: 'Mega-sequía histórica en el Maule' },
        { label: 'Barrera EU ESG', value: '2026+', detail: 'Nuevas regulaciones de la UE' }
      ],
      highlightBox: {
        title: 'El dolor del agricultor local',
        text: 'La tecnología corporativa existente es costosa, compleja de usar y no entiende la realidad del campo maulino.'
      }
    },
    speakerNotes: 'El Maule es el corazón frutícola y vitivinícola de Chile, pero sigue operando con herramientas del siglo pasado.'
  },
  {
    id: 3,
    title: 'La Solución: Ecosistema Agro-Precisión Maule',
    subtitle: 'Una sola plataforma integral organizada en 4 capas tecnológicas',
    category: 'Solución',
    image: './img-coastal-hud.jpg',
    badge: 'ARQUITECTURA INTEGRAL 4 CAPAS',
    content: {
      headline: 'Biotecnología, Sensores Edge y Satélite Abierto sin burocracia corporativa',
      points: [
        'Capa 1 (Datos Libres): Diagnóstico satelital y modelos geofísicos climáticos prediales.',
        'Capa 2 (Edge IoT): Hardware KioT IP65 autónomo con sensores de campo (DS18B20 y humedad).',
        'Capa 3 (IA Predial): Automatización inteligente de riego y alertas instantáneas por heladas.',
        'Capa 4 (Activos Verdes): Pasaporte Verde de Exportación y tokens BioToken Rewild.'
      ],
      metrics: [
        { label: 'Hardware', value: 'Plug & Play IP65', detail: 'ESP32 / LoRaWAN' },
        { label: 'Satélite', value: 'Sentinel + Landsat', detail: 'Monitoreo cada 5 días' },
        { label: 'Biotecnología', value: 'RewildMapper', detail: 'Certificación de Biodiversidad' }
      ]
    },
    speakerNotes: 'No vendemos cajas negras inaccesibles. Entregamos un ecosistema modular que acompaña al agricultor desde la pre-compra de la tierra hasta la exportación.'
  },
  {
    id: 4,
    title: 'Portafolio de 7 Productos',
    subtitle: 'Diversificación estratégica de ingresos recurrentes y puntuales',
    category: 'Productos',
    image: './rewildmapper-gis.png',
    badge: 'MONETIZACIÓN TRIPLE',
    content: {
      headline: '7 líneas de negocio diseñadas para traccionar desde el Día 1:',
      points: [
        '1. Informes Climáticos Prediales (B2C/B2B €80-200): Venta inmediata pre-compra de parcelas.',
        '2. Kit KioT Anti-Heladas & Riego ($180k-320k CLP): Hardware IoT de fabricación local.',
        '3. AgroTwin & Automatización SaaS: Control inteligente de válvulas y gemelo digital predial.',
        '4. Pasaporte Verde Exportación (€500-2000): Certificación ecológica para frutícolas y viñas.',
        '5. BioToken Rewild / RewildMapper (SaaS + Tokens): Mercado de biodiversidad nativa.',
        '6. Cursos & Seminarios Urrutia Edulab: Motor de adquisición y juego "Raíces y Chips".',
        '7. Libros & Manuales Prácticos Ilustrados: Venta digital e impresa sin jerga corporativa.'
      ]
    },
    speakerNotes: 'Cada producto alimenta al siguiente. Los informes y cursos construyen confianza inmediata para luego vender hardware y servicios de certificación.'
  },
  {
    id: 5,
    title: 'Tamaño de Mercado & Target',
    subtitle: 'Desde el agricultor maulino hasta las corporaciones compradoras en Europa',
    category: 'Mercado',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
    badge: 'MERCADO EXPANSIVO CHILE-UE',
    content: {
      headline: 'Un mercado direccionable que conecta la tierra chilena con el capital ESG global',
      points: [
        'SOM (Maule Regional): 18.000+ productores agrícolas y parceleros en búsqueda de datos e infiltración hídrica.',
        'SAM (Chile Agroexportador): 4.500 exportadoras de fruta y viñedos obligadas a certificar huella ecológica.',
        'TAM (Mercado ESG & Bio-Tokens): Mercado global de créditos de biodiversidad y carbon farming de US$ 40B+.'
      ],
      metrics: [
        { label: 'Predios Maule', value: '25.000+', detail: 'Terrenos agrícolas y forestales' },
        { label: 'Exportadoras Fruta', value: '600+', detail: 'En el Valle Central' },
        { label: 'Mercado ESG UE', value: '€18B', detail: 'Demanda de insumos certificados' }
      ]
    },
    speakerNotes: 'Comenzamos en la cuna agrícola de Chile (Maule) con expansión natural a las regiones de O\'Higgins, Ñuble y bio-créditos en Europa.'
  },
  {
    id: 6,
    title: 'Arquitectura Tecnológica & IoT',
    subtitle: 'Fabricación local en Maule + Modelos de frontera en Alemania',
    category: 'Tecnología',
    image: './kiot-hardware.png',
    badge: 'KioT EDGE HARDWARE IP65',
    content: {
      headline: 'Ingeniería de hardware robusta y geofísica abierta',
      points: [
        'Nodo Edge KioT: Microcontrolador ESP32 dual core, protocolo LoRaWAN 915MHz con alcance de 8km en valle.',
        'Sensores: Probe DS18B20 de acero inoxidable (precisión ±0.5°C) + Sensor capacitivo de suelo anticorrosión.',
        'Satelital & Clima: Integración directa con Sentinel Hub API, modelos meteorológicos GFS/ECMWF y geofísica DGA.',
        'IA Agroclimática: Modelos livianos de IA predial desplegados en la nube para detección temprana de eventos extremos.'
      ],
      metrics: [
        { label: 'Gabinete', value: 'IP65 UV Proof', detail: 'Impresión 3D + Sellado' },
        { label: 'Alcance LoRa', value: '8 - 12 km', detail: 'Línea de vista en campo' },
        { label: 'Frecuencia Datos', value: 'Cada 30 seg', detail: 'Telemetría en tiempo real' }
      ]
    },
    speakerNotes: 'Nuestra tecnología está hecha para resistir el polvo, el barro y el frío maulino, sin requerir internet de alta velocidad en el predio.'
  },
  {
    id: 7,
    title: 'Estrategia Go-To-Market (3 Fases)',
    subtitle: 'Plan acelerado de monetización de 5 meses',
    category: 'Estrategia',
    image: './img-forest-rewild.jpg',
    badge: 'HOJA DE RUTA ACELERADA',
    content: {
      headline: 'Monetización inmediata desde el Mes 1 sin depender de rondas masivas',
      points: [
        'Fase 1 (Mes 1) - Monetización Inmediata: Lanzamiento de Informes Climáticos Prediales + 5 predios piloto en RewildMapper (Beta gratis) + Educación masiva en TikTok/Instagram.',
        'Fase 2 (Meses 2-3) - Hardware & BioToken Beta: Reinversión de capital de Fase 1 para ensamblar Kits KioT + Lanzamiento oficial SaaS RewildMapper y primer piloto PBC.',
        'Fase 3 (Meses 4-5) - Validación Ecológica & Ventas ESG: Primer ciclo de monitoreo satelital de rewilding + Alianzas con exportadoras vitivinícolas y frutícolas en Maule.'
      ],
      metrics: [
        { label: 'Mes 1', value: 'Informes & TikTok', detail: 'Caja rápida B2C' },
        { label: 'Meses 2-3', value: 'KioT & RewildMapper', detail: 'Hardware + SaaS' },
        { label: 'Meses 4-5', value: 'Green Passport B2B', detail: 'Certificación ESG' }
      ]
    },
    speakerNotes: 'No necesitamos esperar 2 años para generar ventas. El modelo en 3 fases valida la tracción desde la primera semana.'
  },
  {
    id: 8,
    title: 'Equipo Fundador',
    subtitle: 'Sinergia perfecta: Ingeniería de Terreno en Maule + Ciencia Macro en Alemania',
    category: 'Equipo',
    image: './logo-peumo-quantum.jpg',
    badge: 'SINERGIA TALCA 🇨🇱 • FRIBURGO 🇩🇪',
    content: {
      headline: 'Conocimiento práctico del suelo chileno combinado con ciencia ambiental europea',
      points: [
        'Rüdiger Kaatz & Luis González (Maule Sur, Chile): Especialistas en infraestructura off-grid, bancos de baterías recicladas, cámaras 4G solares y operaciones en terreno.',
        'Daniel Santander Urrutia (Alemania): Geofísico, Permacultor y Experto en Ecología Forestal & Gases de Efecto Invernadero. Lidera procesamiento macro de datos, modelos climáticos y estrategia de contenidos.'
      ],
      metrics: [
        { label: 'Presencia Terreno', value: 'Talca & Maule', detail: 'Atención a minutos del campo' },
        { label: 'Modelos Clima', value: 'Alemania / UE', detail: 'Conexión con mercados ESG' },
        { label: 'Enfoque', value: 'Ingeniería Real', detail: 'Soluciones de precisión de alto impacto en terreno' }
      ]
    },
    speakerNotes: 'El equilibrio entre estar con las botas en el barro en el Maule y procesar modelos climáticos globales desde Alemania es nuestra mayor ventaja competitiva.'
  },
  {
    id: 9,
    title: 'Proyecciones Financieras & Unit Economics',
    subtitle: 'Crecimiento orgánico sustentable con márgenes de hardware y SaaS',
    category: 'Finanzas',
    image: './logo-terra-radar.jpg',
    badge: 'HIGH-MARGIN SAAS & HW',
    content: {
      headline: 'Modelo de negocio diversificado con alto margen operativo',
      points: [
        'Margen Informes Climáticos: 85% de margen bruto (costo computable satelital mínimo).',
        'Margen Kit KioT: 55% a 70% de margen en hardware ($60.000 CLP costo de componentes vs $200.000 CLP venta).',
        'Margen SaaS & Green Passport: 80% a 93% recurrente anual.',
        'Proyección Año 1: $140.000 EUR en ingresos totales / Proyección Año 3: $1.2M EUR con expansión regional.'
      ],
      metrics: [
        { label: 'Margen SaaS', value: '80% +', detail: 'RewildMapper & Pasaporte' },
        { label: 'Margen HW', value: '55% - 70%', detail: 'Kit KioT Anti-Heladas' },
        { label: 'Meta Año 1', value: '€ 140.000', detail: 'Bootstrapped + Capital Semilla' }
      ]
    },
    speakerNotes: 'La combinación de venta puntual de hardware y SaaS recurrente nos da estabilidad de caja en todas las temporadas agrícolas.'
  },
  {
    id: 10,
    title: 'La Propuesta & Visión 2030',
    subtitle: 'Sé parte de la innovación agrotecnológica en el Maule',
    category: 'Cierre & Ask',
    image: './logo-cyber-hexagon.jpg',
    badge: 'SEMILLA / ANGEL €75K',
    content: {
      headline: 'Buscamos socios estratégicos, fundos piloto y capital semilla',
      points: [
        'Requerimiento de Capital: €75.000 para escalar la fabricación de 200 kits KioT y acelerar el motor GIS RewildMapper.',
        'Uso de Fondos: 45% Fabricación & Componentes IoT / 35% Desarrollo SaaS & Satelital / 20% Marketing Educativo de Campo.',
        'Visión 2030: Convertir el Maule en el referente global de ecosistemas regenerativos respaldados por tecnología transparente.'
      ],
      metrics: [
        { label: 'Levantamiento', value: '€ 75.000', detail: 'Semilla / Angel' },
        { label: 'Meta Kits', value: '200 Unidades', detail: 'Despliegue Maule 2026' },
        { label: 'Contacto', value: 'contacto@urrutia.ag', detail: 'Región del Maule, Chile' }
      ],
      highlightBox: {
        title: 'Únete al movimiento Agro-Precisión',
        text: 'Transformemos juntos el campo chileno. Raíces maulinas, tecnología sin límites.'
      }
    },
    speakerNotes: 'Gracias por su atención. Estamos listos para responder sus preguntas y mostrarles una demostración en vivo de los sensores KioT.'
  }
];

export const MARKET_PITCH_SLIDES: PitchSlide[] = [
  {
    id: 1,
    title: 'AgroTech Chile & AgroTwin',
    subtitle: 'Donde la Raíz del Maule se Convierte en Inteligencia Agrícola Global',
    category: 'Portada & Tesis',
    image: './img-agri-hub-farm.jpg',
    badge: 'ECOSISTEMA MAULE 2026 • DIGITAL TWIN & ESG',
    content: {
      headline: 'Revolución Agroclimática: Gemelo Digital, Hardware Abierto de Terreno y Cumplimiento ESG',
      points: [
        'Ecosistema Integral: Plataforma Insigne AgroTwin (Digital Twin 3D) + Hardware IoT KioT + Pasaporte Verde de Exportación.',
        'Sinergia Operativa: Mecatrónica y ensamblaje local con "botas en el barro" en Talca (Chile) + Procesamiento satelital y nexo comercial en Friburgo/Berlín (Alemania).',
        'Tesis de Inversión: Resolver la vulnerabilidad climática del agricultor con hardware accesible mientras desbloqueamos el green premium de exportación en la Unión Europea.'
      ],
      metrics: [
        { label: 'Modelo de Solución', value: '1 Insigne + 2 Compl.', detail: 'AgroTwin + KioT + Pasaporte' },
        { label: 'Presencia Estratégica', value: 'Chile 🇨🇱 / Alemania 🇩🇪', detail: 'Campo Maule + Mercado UE' },
        { label: 'Tracción de Flujo', value: 'Día 1 / Mes 1', detail: 'Ventas inmediatas sin dilución' }
      ]
    },
    speakerNotes: 'Bienvenidos al Pitch Deck de Mercado de AgroTech Chile. Presentamos una solución triádica validada en el Maule con ingeniería de costos real y nexo directo al mercado de exportación europeo.'
  },
  {
    id: 2,
    title: 'El Problema Agrícola & Regulatorio Triple',
    subtitle: 'Heladas devastadoras, megasequía estructural y barreras normativas de la UE',
    category: 'Problema de Mercado',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    badge: 'TRIPLE AMENAZA PRODUCTIVA',
    content: {
      headline: 'Los agricultores y exportadores del Valle Central enfrentan 3 crisis simultáneas:',
      points: [
        '1. Heladas tardías por inversión térmica: Caídas imprevistas bajo 0°C en floración que destruyen hasta el 70% de brotes en cerezos, arándanos y viñedos (pérdidas de US.000 a US.000 por hectárea en una sola noche).',
        '2. Megasequía y desinformación hídrica: 14+ años de déficit hídrico en la cuenca del Maule; falta de datos dinámicos sobre curvas de secado del suelo y balance de acuíferos.',
        '3. Barreras ESG y Directivas de la UE (EUDR & CSRD): Exigencia ineludible de trazabilidad de no-deforestación y huella de carbono para ingresar al retail europeo; riesgo inminente de multas y bloqueo comercial.'
      ],
      metrics: [
        { label: 'Pérdidas Heladas', value: 'US$ 120M / año', detail: 'Zona central de Chile' },
        { label: 'Déficit Hídrico', value: '14+ Años', detail: 'Megasequía en el Maule' },
        { label: 'Normativa EUDR', value: 'Obligatoria UE', detail: 'Trazabilidad y cero deforestación' }
      ],
      highlightBox: {
        title: 'La falla de las soluciones actuales',
        text: 'La tecnología importada existente son "cajas negras" de US.000 inaccesibles, con repuestos lentos y sin conexión con los requerimientos de auditoría ambiental europea.'
      }
    },
    speakerNotes: 'El agricultor no puede seguir dependiendo de una estación meteorológica a 20 km de distancia ni de auditorías manuales en papel para cumplir con la Unión Europea.'
  },
  {
    id: 3,
    title: 'La Propuesta Triádica: 1 Insigne + 2 Complementarios',
    subtitle: 'Arquitectura modular que resuelve terreno, toma de decisiones y cumplimiento comercial',
    category: 'Propuesta de Valor',
    image: './img-coastal-hud.jpg',
    badge: 'PRODUCT-MARKET FIT INTEGRAL',
    content: {
      headline: 'Una cadena de valor integrada desde el sensor físico hasta el consumidor en Europa:',
      points: [
        'PRODUCTO INSIGNE • AgroTwin (Agricultural Digital Twin): Plataforma SaaS y Cloud GIS que replica en 3D el predio; integra telemetría microclimática con Sentinel-2 y genera recomendaciones predictivas de riego y heladas.',
        'COMPLEMENTARIO 1 • KioT Agro-Shield (Hardware IoT IP65): Nodos de campo autónomos con ESP32, LoRaWAN y sondas DS18B20/humedad; activación autónoma de aspersores y alertas urgentes a celular en <45 segundos.',
        'COMPLEMENTARIO 2 • Pasaporte Verde & RewildMapper (ESG Export): Certificación digital continua de no-deforestación, captura de carbono y biodiversidad nativa con código QR en pallets para obtener un sobreprecio del 12-18% en Europa.'
      ],
      metrics: [
        { label: 'AgroTwin Insigne', value: 'Gemelo Digital 3D', detail: 'Predicción y orquestación' },
        { label: 'KioT Hardware', value: 'Plug & Play IP65', detail: '1/3 del costo de importación' },
        { label: 'Pasaporte Verde', value: '+15% Green Premium', detail: 'Cumplimiento normativo UE' }
      ]
    },
    speakerNotes: 'No vendemos hardware o software por separado. KioT captura la verdad del suelo, AgroTwin orquesta la decisión agronómica y el Pasaporte Verde monetiza la sostenibilidad.'
  },
  {
    id: 4,
    title: 'Estudio de Competencias & Fosos Defensivos (Moats)',
    subtitle: 'Por qué nuestras ventajas locales y científicas superan a las multinacionales',
    category: 'Benchmarking & Moats',
    image: './rewildmapper-gis.png',
    badge: 'VENTAJA COMPETITIVA BLINDADA',
    content: {
      headline: 'Análisis comparativo frente a los actores dominantes de la industria:',
      points: [
        'vs. WiseConn / DropControl: Excelente en control hidráulico corporativo, pero con CAPEX elevado (USk-k), sistema cerrado y sin gemelo digital de bosque nativo ni certificación ESG.',
        'vs. Pessl Instruments (METOS): Marca histórica con estaciones de US.000-.000; repuestos importados que tardan semanas en llegar ante fallas críticas de campo.',
        'vs. Arable Labs: Hardware all-in-one de alto diseño pero con suscripciones de US.000/año sin sondas de profundidad de suelo y sin reparabilidad local.',
        'vs. Kilimo: Enfoque 100% satelital de bajo costo, pero ciego ante las heladas por inversión térmica microclimática que ocurren a ras de suelo.'
      ],
      metrics: [
        { label: 'Soberanía Técnica', value: 'Fabricado en Talca', detail: 'Soporte y recambio en < 2 hrs' },
        { label: 'Costo Marginal HW', value: '-65% vs Mercado', detail: 'PCB KiCad y PETG local' },
        { label: 'Eje Transcontinental', value: 'Chile 🇨🇱 + Alemania 🇩🇪', detail: 'Operación campo + Enlace ESG' }
      ],
      highlightBox: {
        title: 'Nuestros Fosos Defensivos (Moats)',
        text: 'Efecto de red microclimático por cuenca, derecho a reparar con repuestos estándar y doble presencia operativa terreno-Europa.'
      }
    },
    speakerNotes: 'Los competidores venden cajas negras cerradas o software satelital ciego. Nosotros fusionamos la cercanía física en el Maule con la ciencia de teledetección europea.'
  },
  {
    id: 5,
    title: 'Dimensionamiento de Mercado & Segmentación B2B',
    subtitle: 'Desde el corazón frutícola del Maule hacia el corredor exportador del Cono Sur y la UE',
    category: 'Mercado (TAM-SAM-SOM)',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
    badge: 'OPORTUNIDAD DE ESCALAMIENTO',
    content: {
      headline: 'Segmentación rigurosa de mercado basada en valor y riesgo agronómico:',
      points: [
        'TAM (Mercado Global AgTech & ClimaTech): US$ 22.000 Millones (crecimiento sostenido al 13,5% CAGR al 2030).',
        'SAM (Fruticultura & Viñas Exportadoras Cono Sur): US$ 350 Millones (380.000 hectáreas tecnificables de alto valor en Chile central).',
        'SOM (Años 1-3 • Maule, O\'Higgins y Ñuble): US$ 4,5 Millones anuales (1.200 fundos de cerezas, arándanos, avellanos europeos y viñedos patrimoniales).',
        'Buyer Personas Clave: 1) Fruticultor Exportador Mediano (compra seguridad anti-heladas); 2) Gerente de Sostenibilidad B2B (compra pasaporte EUDR); 3) Parcelero Neorrural (compra kits y reportes).'
      ],
      metrics: [
        { label: 'TAM Global', value: 'US$ 22.000 M', detail: 'AgTech & Smart Farming' },
        { label: 'SAM Chile/Cono Sur', value: 'US$ 350 M', detail: 'Fruticultura de exportación' },
        { label: 'SOM Años 1-3', value: 'US$ 4,5 M', detail: '1.200 fundos objetivo' }
      ]
    },
    speakerNotes: 'El mercado no es hipotético. Solo en el Maule y O\'Higgins se concentra la mayor densidad de cerezas de exportación del mundo, donde cada hectárea arriesga decenas de miles de dólares por helada.'
  },
  {
    id: 6,
    title: 'Estrategia Go-To-Market & Adquisición por Redes',
    subtitle: 'Funnel multicanal de bajo costo de adquisición (CAC) y alta conversión técnica',
    category: 'Estrategia de Adquisición',
    image: './kiot-hardware.png',
    badge: 'CAC EFICIENTE • FUNNEL MULTICANAL',
    content: {
      headline: 'Adquisición segmentada según perfil, formato de contenido y canal:',
      points: [
        'TikTok & Shorts (Viralidad Técnica): Videos de "teardown" mecatrónico, sensores congelándose a -5°C e impresión 3D de gabinetes IP65. Lead magnet: Guía Anti-Heladas en PDF (descargas masivas).',
        'Instagram (Educación de Terreno): Carruseles de imágenes satelitales Sentinel-2 comparativas ("Lo que no te dicen del agua de tu parcela"). Canal directo de venta de Informes Climáticos (€80-€200).',
        'LinkedIn B2B (Decisores Corporativos): Artículos técnicos sobre el impacto de la directiva europea EUDR y el diferencial de precio del 15% con el Pasaporte Verde para gerentes de exportación.',
        'Días de Campo (Field Days en el Maule): Demostraciones prácticas en fundos piloto; instalación en vivo con productores para cerrar ventas de hardware y suscripciones en el acto.'
      ],
      metrics: [
        { label: 'CAC Promedio', value: 'US$ 380', detail: 'Costo adquisición B2B' },
        { label: 'Lead Magnet', value: 'Guía Anti-Heladas', detail: 'Captura orgánica en TikTok/IG' },
        { label: 'Conversión Terreno', value: '> 35%', detail: 'En Días de Campo (Field Days)' }
      ]
    },
    speakerNotes: 'No gastamos presupuesto en publicidad genérica. Creamos contenido técnico que educa, demuestra la robustez del hardware y convierte orgánicamente en terreno.'
  },
  {
    id: 7,
    title: 'Tracción con Clientes & Validación Comercial',
    subtitle: 'Derribando la inercia agrícola: De pilotos "Zero-Risk" a contratos anuales de cuenca',
    category: 'Tracción & Validación',
    image: './img-agri-hub-farm.jpg',
    badge: 'TRACCIÓN DE TERRENO • VALIDACIÓN COMERCIAL 2026',
    content: {
      headline: 'Estrategia probada para generar tracción y adopción acelerada en el agro:',
      points: [
        '1. Pilotos "Zero-Risk" (Cuartel Centinela): Instalación de 1 nodo KioT en el cuartel más crítico (zona de helada o estrés hídrico) por 30 días sin costo inicial. Al demostrar un ahorro de agua del 25% o alertar con éxito una helada, el fundo convierte a compra de predio completo (>75% tasa de cierre).',
        '2. Estrategia Caballo de Troya (Diagnóstico Satelital): Entrega gratuita de un Informe de Vigor y Estrés Hídrico (Sentinel-2). Al visualizar la variabilidad oculta de su campo desde el espacio, el agricultor solicita sensórica en suelo para cerrar la brecha de decisión.',
        '3. Alianzas de Cuenca & Asociaciones de Canalistas: Convenios con Juntas de Vigilancia de Canales del Río Maule, Fedefruta y gremios viñateros. Permite acceder a grupos de 30-50 productores mediante 1 sola charla técnica con respaldo de sus pares.',
        '4. Canal Exportadoras (Tracción Top-Down): Validación directa con empresas exportadoras de cerezas y viñas que necesitan certificar cumplimiento EUDR y carbono. Las exportadoras financian o exigen la plataforma a sus productores asociados para blindar sus envíos a la UE.'
      ],
      metrics: [
        { label: 'Predios Piloto', value: '12 Fundos', detail: 'Valle del Maule y Cachapoal' },
        { label: 'Pipeline / LOIs', value: 'US$ 85.000', detail: 'Pre-acuerdos temporada 2026/27' },
        { label: 'Tasa Conversión', value: '> 75%', detail: 'De piloto centinela a contrato' }
      ],
      highlightBox: {
        title: 'La Regla de Oro en AgTech: "Ver para Creer"',
        text: 'El productor agrícola no cree en promesas de software; cree cuando ve en su WhatsApp o app una alerta nocturna de helada 40 minutos antes que su termómetro tradicional y salva brotes valorados en miles de dólares.'
      }
    },
    speakerNotes: 'La clave de la tracción en el agro es eliminar el riesgo percibido del agricultor. Con el Cuartel Centinela y las alianzas con canalistas y exportadoras, transformamos un ciclo de ventas largo en una adopción rápida y referida.'
  },
  {
    id: 8,
    title: 'Ingeniería de Costos (BOM) & Margen de Hardware KioT',
    subtitle: 'Bill of Materials optimizado para manufactura local con 70% de margen bruto',
    category: 'Estructura de Costos',
    image: './img-forest-rewild.jpg',
    badge: 'BOM AUDITADO • PRODUCCIÓN TALCA',
    content: {
      headline: 'Desglose unitario de costos de fabricación del nodo KioT Anti-Heladas & Riego IP65:',
      points: [
        'Procesamiento & RF: Microcontrolador ESP32-WROOM-32E (.200) + Módulo LoRa SX1262 915MHz y antena (.800).',
        'Sensórica Industrial: Sonda DS18B20 acero inox IP67 (.200) + Sonda humedad de suelo capacitiva v1.2 (.400) + Sensor microclima SHT31 (.900).',
        'Potencia & Control: Placa PCB KiCad industrial (.800) + Relé de potencia para electroválvula (.200).',
        'Autonomía & Estanqueidad: Caja estanca IP65 PETG UV (.500) + Batería LiFePO4 (.500) + Panel solar 6V (.500) + Mano de obra ensamble/testeo (.000).',
        'Costo Directo de Producción (COGS): .000 CLP (~€60). Precio de Venta (PVP): .000 CLP (~€200).'
      ],
      metrics: [
        { label: 'COGS Hardware', value: '.000 CLP', detail: 'Costo unitario fabricado' },
        { label: 'PVP de Venta', value: '.000 CLP', detail: 'Precio nodo industrial' },
        { label: 'Margen Bruto HW', value: '70%', detail: 'Saludable y defendible' }
      ]
    },
    speakerNotes: 'El desglose de componentes demuestra que podemos entregar hardware de nivel industrial a .000 CLP reteniendo un 70% de margen bruto, algo impensable para importadores de cajas cerradas.'
  },
  {
    id: 9,
    title: 'Unit Economics & Infraestructura Cloud',
    subtitle: 'SaaS recurrente de alto margen (93%) y ratio LTV/CAC de 12.1x',
    category: 'Unit Economics & SaaS',
    image: './logo-peumo-quantum.jpg',
    badge: 'MÉTRICAS FINANCIERAS ROBUSTAS',
    content: {
      headline: 'Economía unitaria por cuenta B2B representativa (fundo frutícola de 15 hectáreas):',
      points: [
        'Costo de Adquisición de Clientes (CAC): US$ 380 (incluye logística de visita y marketing segmentado).',
        'Ticket Inicial Hardware (4 Nodos KioT + Gateway): .000 CLP (~US$ 1.050) con margen del 70%.',
        'Ingreso Recurrente Anual (ARR SaaS AgroTwin): .000 CLP/mes (.000 CLP/año ~ US$ 960/año).',
        'Costo Cloud Unitario: Datos abiertos Sentinel de la ESA (zsh) + Servidores TimescaleDB/MQTT = ~,8 USD/predio/mes. Margen SaaS del 93%.',
        'Customer Lifetime Value (LTV): US$ 4.600 (a 5 años con churn del 8%). Ratio LTV / CAC = 12,1x. Periodo de Payback: 4,2 meses.'
      ],
      metrics: [
        { label: 'Ratio LTV / CAC', value: '12,1 x', detail: 'Referente SaaS > 3x' },
        { label: 'Payback Period', value: '4,2 Meses', detail: 'Rápida recuperación de caja' },
        { label: 'Margen Bruto SaaS', value: '93%', detail: 'Datos Sentinel sin costo API' }
      ]
    },
    speakerNotes: 'Con un payback de solo 4 meses y un LTV de más de 12 veces el costo de adquisición, cada cliente incorporado genera flujo de caja positivo inmediato para financiar el crecimiento orgánico.'
  },
  {
    id: 10,
    title: 'Las Variables Críticas del Negocio',
    subtitle: 'Gestión rigurosa de parámetros operacionales, financieros y de sostenibilidad',
    category: 'Control de Operaciones',
    image: './logo-terra-radar.jpg',
    badge: 'MATRIZ DE RIESGO & OPERACIÓN',
    content: {
      headline: 'Los indicadores no negociables que monitoreamos semanalmente:',
      points: [
        'Operacionales / Técnicas: Latencia de alerta de helada < 45 segundos (con canal dual push y llamada); Tasa de falla en terreno (RMA) < 3% con prueba de inmersión en taller; Eficiencia Deep-Sleep > 95% para autonomía infinita de batería.',
        'Financieras & Comerciales: Ciclo de Conversión de Efectivo < 30 días (cobro de hardware 50% reserva / 50% instalación); Eliminación del churn invernal mediante contratos anuales prorrateados en 12 cuotas.',
        'Sostenibilidad & ESG: Intensidad hídrica auditada (reducción del 35% de agua y 40% energía de bombas); Monitoreo y certificación de hectáreas de bosque nativo esclerófilo para respaldo EUDR.'
      ],
      metrics: [
        { label: 'Latencia Helada', value: '< 45 seg', detail: 'Respuesta crítica nocturna' },
        { label: 'RMA Terreno', value: '< 3%', detail: 'Confiabilidad mecatrónica' },
        { label: 'Ahorro Hídrico', value: '35%', detail: 'Medido en pozo y cuenca' }
      ]
    },
    speakerNotes: 'Una startup de hardware muere si no controla el RMA o si el agricultor cancela en invierno. Nosotros blindamos el negocio con contratos anuales y estándares rigurosos de control de calidad.'
  },
  {
    id: 11,
    title: 'Estrategia de Financiamiento Multinivel & El "Ask"',
    subtitle: 'Ruta de capital no dilutivo y ronda semilla de €75.000 para acelerar tracción',
    category: 'Estrategia de Capital',
    image: './logo-cyber-hexagon.jpg',
    badge: 'RONDA SEMILLA €75.000 (SAFE)',
    content: {
      headline: 'Estructura de financiamiento por etapas minimizando la dilución de los fundadores:',
      points: [
        'Nivel 1 (Bootstrapping Fundadores): €20.000 propios invertidos en I+D, PCBs y validación inicial de producto.',
        'Nivel 2 (Subvenciones Públicas No Dilutivas): Postulación a CORFO Semilla Inicia (M CLP) y FIA Innovación Agraria (M-M CLP) con 0% de dilución.',
        'Nivel 3 (Ronda Semilla Actual • El "Ask"): €75.000 vía instrumento SAFE (descuento 20% / Cap €1.2M) para fabricar el Lote 1 de 200 nodos KioT, expandir servidores AgroTwin y acelerar alianzas exportadoras en la UE.',
        'Nivel 4 (Serie A 2028): Expansión internacional a Perú (Ica) y Argentina (Mendoza) con fondos de Venture Capital ClimaTech europeos (€1.5M - €3.0M).'
      ],
      metrics: [
        { label: 'Ticket Semilla', value: '€ 75.000', detail: 'Instrumento SAFE 20% desc.' },
        { label: 'Meta de Lote', value: '200 Nodos KioT', detail: 'Despliegue Maule 2026/27' },
        { label: 'Fondos No Dilutivos', value: 'CORFO / FIA', detail: 'Apalancamiento estatal' }
      ],
      highlightBox: {
        title: 'Uso Detallado de los Fondos (€75.000)',
        text: '45% Componentes y fabricación de 200 nodos KioT • 35% Infraestructura Cloud AgroTwin y Pasaporte Verde • 20% Fuerza de ventas de terreno y Días de Campo.'
      }
    },
    speakerNotes: 'Buscamos inversores estratégicos que entiendan la oportunidad de conectar el agro chileno con los requerimientos corporativos de Europa. €75.000 nos llevan a rentabilidad operativa.'
  },
  {
    id: 12,
    title: 'Equipo Fundador & Visión 2030',
    subtitle: 'Ingeniería con "botas en el barro" en Talca y ciencia ambiental en Alemania',
    category: 'Equipo & Cierre',
    image: './rewildmapper-gis.png',
    badge: 'EQUIPO FUNDADOR COMPLEMENTARIO',
    content: {
      headline: 'La combinación exacta de capacidad operativa en terreno y visión científica global:',
      points: [
        'Rüdiger Kaatz & Luis González (Parral, Maule Sur): Especialistas en infraestructura solar off-grid, bancos de baterías LiFePO4 recicladas, videovigilancia 4G y drones de terreno.',
        'Daniel Santander Urrutia (Friburgo / Berlín, Alemania): Geofísico, permacultor y analista de ecología forestal y GEI. Lidera el pipeline satelital Sentinel-2, modelos AgroTwin y conexión comercial ESG en la Unión Europea.',
        'Manifiesto de Ingeniería: "Cero consultorías de escritorio. Mecatrónica de terreno con las botas en el barro."',
        'Visión 2030: Consolidar a la Región del Maule como el referente sudamericano de agricultura regenerativa y de precisión de código abierto y alta tecnología.'
      ],
      metrics: [
        { label: 'Rudi & Luis', value: 'Operaciones Maule Sur', detail: 'Hardware Off-Grid y Terreno' },
        { label: 'Daniel Santander', value: 'Satélites & ESG UE', detail: 'Geofísica y Mercados Europa' },
        { label: 'Contacto', value: 'contacto@urrutia.ag', detail: 'Parral, Chile • Berlín, Alemania' }
      ],
      highlightBox: {
        title: 'Únete a la Transformación Agroclimática',
        text: 'Estamos listos para desplegar la tecnología que protegerá la próxima cosecha. ¡Muchas gracias!'
      }
    },
    speakerNotes: 'Muchas gracias por su atención. Quedamos a su disposición para preguntas, revisión del código y demostración en vivo del nodo KioT y la plataforma AgroTwin.'
  }
];

export const ORGANIZATION_PITCH_SLIDES: PitchSlide[] = [
  {
    id: 1,
    title: 'Gobernanza & Modelo de Trabajo Colaborativo',
    subtitle: 'Cómo Organizamos el Esfuerzo entre Alta Tecnología y Terreno Comunitario',
    category: 'Estructura & Organización',
    image: './img-agri-hub-farm.jpg',
    badge: 'ARQUITECTURA DE TRABAJO 2026',
    content: {
      headline: 'Una estructura justa, transparente y ágil diseñada para operar sin quemar caja en nóminas fijas',
      points: [
        'El Desafío: Levantar un ecosistema ecotecnológico de frontera con presencia en Alemania y Chile sin asumir pasivos laborales tempranos que asfixien el proyecto.',
        'La Solución Híbrida: Separar la Propiedad Intelectual (SpA Tecnológica) de la Operación Territorial (Cooperativa de Servicios de Campo y Eventos).',
        'El Principio Rector: Quien aporta intelecto y software retiene el control de su creación; quien pone trabajo físico en terreno es dueño de sus excedentes con reglas claras desde el Día 1.'
      ],
      metrics: [
        { label: 'Estructura', value: 'SpA + Cooperativa', detail: 'Tecnología + Terreno' },
        { label: 'Reparto Interno', value: 'Slicing Pie Dinámico', detail: 'Mérito y horas reales' },
        { label: 'Relación Laboral', value: 'Sin Quema de Caja', detail: 'Pago por entregables' }
      ]
    },
    speakerNotes: 'Bienvenidos a la presentación de nuestro modelo de trabajo. Aquí explicamos con total transparencia cómo nos organizamos, cómo se protege el intelecto y cómo todos los colaboradores ganan de forma justa.'
  },
  {
    id: 2,
    title: 'El Dilema de las Startups en Etapa Temprana',
    subtitle: 'Por qué los contratos tradicionales matan proyectos antes de que despeguen',
    category: 'Problema Organizacional',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    badge: 'GESTIÓN DE RIESGO TEMPRANO',
    content: {
      headline: 'Los dos errores fatales que destruyen a los equipos emprendedores:',
      points: [
        'Error 1: Contratar empleados fijos antes de tener ventas recurrentes. Imponer sueldos mensuales con 20-25% de leyes sociales en Chile genera un burn rate insostenible que quiebra la startup en meses.',
        'Error 2: El reparto igualitario ingenuo ("50/50 entre amigos"). Repartir acciones a ciegas genera resentimiento cuando uno trabaja 50 horas por semana y otro se desmotiva a los tres meses pero se queda con la empresa.',
        'Nuestra Respuesta: Organización por mérito demostrable, contratos por hitos y reparto dinámico donde cada contribución queda matemáticamente registrada.'
      ],
      metrics: [
        { label: 'Costo Fijo Inicial', value: '$0 CLP Nómina', detail: 'Preserva liquidez de caja' },
        { label: 'Incentivo', value: '100% Variable', detail: 'Alineado a resultados reales' },
        { label: 'Seguridad Legal', value: 'Cero Contingencia DT', detail: 'Autonomía y cooperativismo' }
      ],
      highlightBox: {
        title: 'Nuestra Filosofía de Trabajo',
        text: 'Nadie trabaja gratis por promesas vacías, pero nadie asume el costo de mantener estructuras burocráticas antes de generar ingresos.'
      }
    },
    speakerNotes: 'No queremos jefes ni empleados explotados. Queremos un ecosistema de socios y colaboradores donde el esfuerzo de cada uno se recompense con precisión matemática.'
  },
  {
    id: 3,
    title: 'La Estructura Dual: SpA Tecnológica + Cooperativa Local',
    subtitle: 'El Modelo Híbrido Mondragón / Fairshares adaptado a la Región del Maule',
    category: 'Arquitectura Legal Dual',
    image: './rewildmapper-gis.png',
    badge: 'MODELO DUAL ESTRATÉGICO',
    content: {
      headline: 'Dos entidades jurídicas complementarias con propósitos claramente delimitados:',
      points: [
        '1. La SpA Tecnológica (AgroTech Chile / AgroTwin SpA): Dueña de la Propiedad Intelectual, código de software (AgriTwin 3D, RewildMapper), diseños de hardware KiCad, contratos SaaS internacionales y postulaciones CORFO/FIA.',
        '2. La Cooperativa de Trabajo & Servicios de Campo: Entidad chilena (Ley DFL 5) formada por técnicos locales, talleristas y colaboradores. Factura por ensamblaje de hardware, instalación física en predios, eventos Edulab y difusión comunitaria.',
        'Relación Contractual: La SpA entrega componentes y licencia el uso de marca y software a la Cooperativa. La Cooperativa ejecuta el trabajo físico y retiene la totalidad de los excedentes generados por sus servicios.'
      ],
      metrics: [
        { label: 'SpA Tecnológica', value: 'Cerebro & IP', detail: 'Software, Patentes y Capital' },
        { label: 'Cooperativa', value: 'Músculo & Campo', detail: 'Ensamble, Terreno y Eventos' },
        { label: 'Sinergia', value: 'Alianza Exclusiva', detail: 'Desarrollo territorial Maule' }
      ]
    },
    speakerNotes: 'La SpA protege la tecnología y permite levantar capital con fondos europeos o CORFO. La Cooperativa da empleo digno y formalidad comunitaria en el Maule.'
  },
  {
    id: 4,
    title: 'Blindaje de la Propiedad Intelectual & Liderazgo',
    subtitle: 'Por qué la autoría intelectual, el software y la visión tienen un rumbo firme',
    category: 'Gobernanza & Veto',
    image: './kiot-hardware.png',
    badge: 'PROTECCIÓN DE LA VISIÓN',
    content: {
      headline: 'Cómo garantizamos que el creador de la tecnología mantenga el timón sin parálisis asamblearia:',
      points: [
        'Autoría Intangible: Quien concibió el proyecto, montó la arquitectura ecotecnológica, desarrolló los softwares (AgriTwin/Rewild) y diseñó la red, retiene la titularidad y control de la SpA.',
        'Acciones Fundador Serie A (Golden Shares): Acciones con derecho de veto reservado sobre la venta o alteración del software, cesión de patentes y definición de la hoja de ruta técnica.',
        'Sin Parálisis Operativa: La Cooperativa tiene autonomía democrática para organizar sus turnos de instalación y eventos, pero no puede votar alterar el código ni vender la tecnología desarrollada por el arquitecto.',
        'Cesión de IP Obligatoria: Quien colabore en código o diseños técnicos firma acuerdos de cesión de IP y confidencialidad a favor de la SpA antes de escribir la primera línea.'
      ],
      metrics: [
        { label: 'Control de IP', value: '100% Blindado', detail: 'En la SpA Tecnológica' },
        { label: 'Derechos de Veto', value: 'Acciones Serie A', detail: 'Protección del Arquitecto' },
        { label: 'Autonomía Campo', value: 'Gestión Cooperativa', detail: 'Democracia en terreno' }
      ]
    },
    speakerNotes: 'Una cooperativa pura donde cualquiera puede votar cómo programar el software destruye la innovación. La SpA mantiene la dirección técnica y la Cooperativa gestiona el terreno.'
  },
  {
    id: 5,
    title: 'Slicing Pie en el Core Team: Reparto de Acciones Justo',
    subtitle: 'Modelo matemático dinámico para los fundadores y colaboradores clave de la SpA',
    category: 'Equity Dinámico (Slicing Pie)',
    image: './logo-peumo-quantum.jpg',
    badge: 'MÉRITO MATEMÁTICO REAL',
    content: {
      headline: 'Cómo se divide la propiedad de la empresa madre entre el equipo fundador:',
      points: [
        'Valoración de Activos Preexistentes: El software ya desarrollado, la web, los modelos matemáticos y la visión previa se valoran como una base de acciones mayoritaria para el creador principal desde el Día 1.',
        'Ponderación por Hora de Esfuerzo: Cada hora de trabajo no remunerada se tasa a valor de mercado según complejidad (arquitectura de software vs tareas administrativas) multiplicada por un factor de riesgo 2x.',
        'Ponderación por Capital Puesto: Cada euro o peso invertido de bolsillo en compras de hardware, licencias o trámites legales se multiplica por un factor de 4x.',
        'Consolidación por Hitos (Vesting): El pastel accionario se congela y formaliza al llegar a un hito mayor (ganar CORFO o cerrar la ronda semilla), reflejando con exactitud quién aportó qué.'
      ],
      metrics: [
        { label: 'IP Preexistente', value: 'Reconocida Inicial', detail: 'Ventaja para el Arquitecto' },
        { label: 'Factor Riesgo Horas', value: '2x Puntos', detail: 'Sobre valor de mercado' },
        { label: 'Factor Capital Cash', value: '4x Puntos', detail: 'Incentivo de inversión' }
      ]
    },
    speakerNotes: 'El Slicing Pie elimina las peleas entre fundadores. Si trabajas y aportas, ganas rebanadas del pastel; si no trabajas, tu participación no crece a costa de los demás.'
  },
  {
    id: 6,
    title: 'Reparto de Excedentes en la Cooperativa de Campo',
    subtitle: 'El Slicing Pie de flujo de caja: Cómo cobra cada colaborador de terreno',
    category: 'Finanzas de la Cooperativa',
    image: './img-forest-rewild.jpg',
    badge: 'DIVISIÓN JUSTA DEL DINERO',
    content: {
      headline: 'Cómo se distribuyen los ingresos de cada proyecto físico entre quienes pusieron el cuerpo:',
      points: [
        'Cobro por Proyecto / Servicio: La cooperativa factura por instalar nodos KioT en un fundo ($40.000-$60.000 CLP/nodo), dictar talleres Edulab o vender entradas a seminarios.',
        'Fondo de Costos Directos: Se descuentan los gastos operativos reales (combustible de la camioneta, filamento PETG 3D, insumos de soldadura, catering de eventos).',
        'Reparto Proporcional de Excedentes: El remanente neto se divide entre los cooperados en base a horas y complejidad del trabajo realizado en ese proyecto específico.',
        'Cero Explotación: No hay un "patrón" quedándose con la plusvalía del esfuerzo del técnico de terreno; las ganancias de la instalación van directo al bolsillo de los instaladores.'
      ],
      metrics: [
        { label: 'Margen Instalación', value: '100% Cooperativa', detail: 'Va al equipo de terreno' },
        { label: 'Excedente Neto', value: 'Reparto por Puntos', detail: 'Según horas y tareas' },
        { label: 'Frecuencia de Pago', value: 'Por Proyecto Cerrado', detail: 'Flujo rápido sin atrasos' }
      ],
      highlightBox: {
        title: 'Ejemplo Práctico de Reparto',
        text: 'Si un proyecto de instalación deja $4.000.000 CLP de excedente neto tras descontar insumos, se reparte entre el soldador de taller, el instalador de cerro y el coordinador según los puntos devengados.'
      }
    },
    speakerNotes: 'La cooperativa garantiza que quien se ensucie las botas en el barro gane el fruto directo de su trabajo físico, mientras la SpA se sostiene con el SaaS del software.'
  },
  {
    id: 7,
    title: 'Extensión Territorial: Red de Instaladores Certificados',
    subtitle: 'Modelo estilo franquicia / micro-agencias para crecer fuera del Maule',
    category: 'Escalamiento (Modelo B)',
    image: './logo-terra-radar.jpg',
    badge: 'ESCALA SIN EMPLEADOS',
    content: {
      headline: 'Cómo expandimos el servicio a O\'Higgins, Ñuble, Colchagua y más allá:',
      points: [
        'Formación y Certificación: La SpA y la Cooperativa capacitan a técnicos agrícolas y agrónomos independientes en el montaje y mantenimiento de nodos KioT IP65.',
        'Ingreso Inmediato por Instalación: El instalador certificado cobra directamente su tarifa por cada nodo que monta en un fundo de su zona ($40.000 - $60.000 CLP).',
        'Ingreso Recurrente por Mantenimiento (Revenue Share): El instalador se lleva entre el 15% y el 20% de la suscripción SaaS mensual de AgroTwin de ese cliente durante todo el tiempo que mantenga el nodo funcionando.',
        'Alineación Perfecta de Incentivos: El técnico cuida que el sensor nunca falle porque, si el cliente cancela el servicio, él pierde su renta mensual recurrente.'
      ],
      metrics: [
        { label: 'Fee Instalación', value: '$50.000 CLP / nodo', detail: 'Ingreso inmediato técnico' },
        { label: 'Revenue Share SaaS', value: '15% - 20% Mensual', detail: 'Renta pasiva recurrente' },
        { label: 'Costo para la Startup', value: '$0 Costo Fijo', detail: 'Expansión 100% a éxito' }
      ]
    },
    speakerNotes: 'Este modelo convierte a técnicos locales de otras provincias en embajadores apasionados de nuestra tecnología. Crecemos regionalmente sin contratar un solo empleado fijo.'
  },
  {
    id: 8,
    title: 'Mapeo de Roles: Dónde Encaja Cada Colaborador',
    subtitle: 'La orquestación exacta entre Europa, el Maule y el equipo de campo',
    category: 'Roles & Responsabilidades',
    image: './logo-cyber-hexagon.jpg',
    badge: 'ORGANIGRAMA MATRICIAL',
    content: {
      headline: 'Definición nítida de funciones sin solapamientos ni zonas grises:',
      points: [
        'Liderazgo Intelectual, Producto & Expansión UE (Daniel • Alemania): Dirección de software (AgriTwin/Rewild), modelos satelitales Sentinel-2, arquitectura de red, web global, relaciones ESG y levantamiento de capital.',
        'Liderazgo Técnico, Off-Grid & Operaciones Maule Sur (Rudi & Luis • Parral): Almacenamiento LiFePO4, cámaras 4G solares, ensamblaje de kits mecatrónicos y Living Lab demostrativo.',
        'Técnicos de Ensamble y Calibración (Cooperativa): Armado de placas, soldadura, pruebas de sensores DS18B20 y empaque de Chef-Kits (pago por unidad testeada).',
        'Instaladores de Fundo y Soporte de Heladas: Despliegue de antenas LoRaWAN, cableado en bombas de pozo y atención rápida de emergencia predial.',
        'Comunidad, Eventos & Edulab: Organización de talleres presenciales, venta del juego "Raíces y Chips", gestión de redes sociales y prensa rural.'
      ],
      metrics: [
        { label: 'Dirección Software', value: 'Alemania / SpA', detail: 'Producto y Ciencia Macro' },
        { label: 'Dirección Terreno', value: 'Talca / Maule', detail: 'Mecatrónica y Operación' },
        { label: 'Fuerza Colaborativa', value: 'Cooperativa Maule', detail: 'Ensamble y Ejecución' }
      ]
    },
    speakerNotes: 'Cada persona tiene un rol con límites y recompensas claras. No hay confusiones sobre quién decide qué ni sobre cómo se retribuye el esfuerzo.'
  },
  {
    id: 9,
    title: 'Las 4 Reglas de Oro de Gobernanza y Convivencia',
    subtitle: 'Principios éticos y legales para proteger la armonía del equipo desde el día 1',
    category: 'Pacto de Gobernanza',
    image: './img-coastal-hud.jpg',
    badge: 'TRANSPARENCIA & ÉTICA',
    content: {
      headline: 'Los acuerdos fundamentales que todos los participantes firman al ingresar:',
      points: [
        '1. Transparencia Contable Total (Open Books): Todos los costos de materiales, ingresos de proyectos y cálculos de puntos Slicing Pie están abiertos para consulta de los miembros.',
        '2. Blindaje de Propiedad Intelectual (IP Assignment): Toda mejora técnica o código desarrollado para el ecosistema se cede contractualmente a la SpA para garantizar la unidad del proyecto.',
        '3. Autonomía con Responsabilidad: Se evalúa por entregables cumplidos (nodo soldado, sensor instalado, evento ejecutado), no por horas sentado calentando una silla.',
        '4. Cláusula de Salida Amigable (Good Leaver / Bad Leaver): Si un colaborador decide retirarse, se le pagan sus puntos devengados de proyectos completados, pero no puede retener herramientas ni perjudicar la operación.'
      ],
      metrics: [
        { label: 'Libros Contables', value: '100% Abiertos', detail: 'Confianza mutua total' },
        { label: 'Acuerdo de IP', value: 'Firma Previa', detail: 'Seguridad jurídica SpA' },
        { label: 'Criterio de Evaluación', value: 'Por Entregables', detail: 'Cero burocracia de horario' }
      ]
    },
    speakerNotes: 'La claridad previene los conflictos. Cuando las reglas del juego están escritas y aceptadas desde el principio, el equipo trabaja con entusiasmo y sin sospechas.'
  },
  {
    id: 10,
    title: 'La Invitación: Sé Parte de un Movimiento Histórico',
    subtitle: 'Tecnología de frontera con raíces maulinas y justicia distributiva real',
    category: 'Llamado a la Acción',
    image: './rewildmapper-gis.png',
    badge: 'ÚNETE AL EQUIPO',
    content: {
      headline: 'Buscamos técnicos apasionados, agrónomos inquietos y colaboradores de terreno',
      points: [
        'Por qué sumarte: Trabajarás con tecnología de nivel internacional (ESP32, LoRaWAN, satélites de la ESA, Three.js) resolviendo el problema más urgente del campo chileno: la crisis climática y la sequía.',
        'Cómo participar: 1) Como técnico de taller o instalador en la Cooperativa del Maule; 2) Como asesor comercial certificado en tu provincia; 3) Como tallerista o divulgador de Edulab.',
        'El Compromiso: Aprenderás, ganarás en proporción directa al valor que ayudes a crear y serás protagonista de la modernización regenerativa del campo chileno.',
        'Contáctanos: Conversemos directamente con Rudi Kaatz en Parral o con Daniel vía streaming desde Alemania.'
      ],
      metrics: [
        { label: 'Sede Terreno', value: 'Talca, Chile 🇨🇱', detail: 'Taller mecatrónico operativo' },
        { label: 'Sede Producto', value: 'Berlín, Alemania 🇩🇪', detail: 'Ciencia satelital y ESG' },
        { label: 'Contacto Directo', value: 'contacto@urrutia.ag', detail: 'Inscripción de colaboradores' }
      ],
      highlightBox: {
        title: 'El Manifiesto AgroTech',
        text: 'Cero consultorías de escritorio. Mecatrónica de terreno con las botas en el barro, respaldada por ciencia de vanguardia y gobernanza justa.'
      }
    },
    speakerNotes: 'Gracias por tu tiempo. Estamos listos para construir juntos el futuro del agro chileno. ¿Preguntas o listos para comenzar?'
  }
];

export const COMMERCIAL_PITCH_SLIDES: PitchSlide[] = [
  {
    id: 1,
    title: 'Plan Comercial & Go-To-Market 2026-2027',
    subtitle: 'De la Ciencia Biofísica al Flujo de Caja Ético y Recurrente',
    category: '1. Tesis Comercial',
    badge: 'Estrategia SpA',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
    content: {
      headline: 'Cómo transformamos la ventaja tecnológica de AgroTech en contratos anuales de alta retención.',
      points: [
        'Propuesta centrada en el dolor del agricultor: No vendemos software abstracto ni features; vendemos protección contra pérdidas catastróficas de cosechas y ahorro eléctrico directo.',
        'Sinergia SpA + Cooperativa: La SpA captura ingresos recurrentes (SaaS) y contratos corporativos, mientras la Cooperativa ejecuta instalaciones en terreno con mano de obra local remunerada justamente.',
        'Múltiples vías de monetización: Suscripciones por predio, venta e instalación de hardware KioT, certificaciones de exportación UE (Pasaporte Verde) y proyectos subsidiados por CNR/CORFO.'
      ],
      metrics: [
        { label: 'Mercado Maule', value: '122.000 ha', detail: 'Cuenca Parral-Retiro foco inicial' },
        { label: 'Retorno para Cliente', value: '> 5x ROI', detail: 'Ahorro directo vs costo anual' },
        { label: 'Margen Global', value: '62% - 71%', detail: 'Modelo híbrido SaaS + Hardware' }
      ],
      highlightBox: {
        title: 'Principio Rector Comercial',
        text: 'El agricultor adopta tecnología cuando el riesgo de no tenerla supera con creces el costo de la suscripción mensual.'
      }
    },
    speakerNotes: 'Bienvenidos al deck comercial de AgroTech SpA. Hoy presentamos cómo monetizaremos cada pilar de nuestra tecnología para alcanzar la autosustentabilidad financiera y remunerar el esfuerzo del equipo.'
  },
  {
    id: 2,
    title: 'El Costo Oculto de la Inacción Agrícola',
    subtitle: 'Por Qué el Agricultor Necesita AgroTech Hoy Mismo',
    category: '2. Problema & Urgencia',
    badge: 'Dolor del Cliente',
    image: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80',
    content: {
      headline: 'Los tres eventos críticos que desangran la rentabilidad del campo maulino sin tecnología in situ.',
      points: [
        'Heladas de Radiación Imprevistas: Una caída a -2°C durante floración destruye entre $15M y $35M CLP por hectárea de cerezas o arándanos. Las estaciones meteorológicas de TV no detectan microclimas de fondo de quebrada.',
        'Despilfarro Eléctrico en Bombeo: Regar en horas punta triplica el costo de la energía. Sin sensores continuos de humedad en estratos (0-60cm), se bombea un 30% más de agua de la necesaria.',
        'Barrera Aduanera Europea (EUDR): A partir de las normas de la UE, cargamentos sin trazabilidad satelital georreferenciada son rechazados inmediatamente en destino.'
      ],
      metrics: [
        { label: 'Pérdida por Helada', value: '$25M CLP/ha', detail: 'Riesgo promedio cerezos en flor' },
        { label: 'Sobrecosto Bombeo', value: '+35% kWh', detail: 'Riego fuera de horario valle' },
        { label: 'Riesgo Aduana UE', value: '100% Rechazo', detail: 'Falta de auditoría no-deforestación' }
      ],
      highlightBox: {
        title: 'El Gancho de Venta Ineludible',
        text: 'Nuestra suscripción anual cuesta menos del 3% de lo que un agricultor pierde en una sola helada no anticipada.'
      }
    },
    speakerNotes: 'El argumento comercial más contundente es el contraste entre el precio de nuestra solución ($85.000 CLP/mes) y el costo astronómico de perder la cosecha por falta de alerta temprana.'
  },
  {
    id: 3,
    title: 'Arquitectura de Monetización en 4 Pilares',
    subtitle: 'Diversificación de Ingresos para Flujo de Caja Saludable',
    category: '3. Fuentes de Ingreso',
    badge: 'Modelo de Negocio',
    content: {
      headline: 'Cuatro motores complementarios que estabilizan la caja y aceleran la tracción.',
      points: [
        '1. Suscripción SaaS (AgriTwin): Ingresos recurrentes mensuales (MRR) con contratos anuales y cobro automatizado por predio o hectárea.',
        '2. Venta & Despliegue de Hardware (KioT): Margen de hardware superior al 55% sobre BOM, más cobro de setup e instalación profesional en campo.',
        '3. Certificación Pasaporte Verde UE: Facturación por evento/campaña (€650 a €1.800) a fundos exportadores que necesitan compliance internacional.',
        '4. Informes Express de Riesgo Agroclimático: Producto transaccional rápido (€95 - €180) para tasaciones, compraventa de parcelas y bancos.'
      ],
      metrics: [
        { label: 'Pilar 1 (SaaS)', value: 'MRR Estable', detail: '$45K - $160K CLP/mes' },
        { label: 'Pilar 2 (Kits)', value: 'Caja Inmediata', detail: '$185K - $380K CLP/kit' },
        { label: 'Pilar 3 (Export)', value: 'Ticket Alto', detail: '€650 - €1.800/dossier' }
      ],
      highlightBox: {
        title: 'Flujo de Caja Equilibrado',
        text: 'La venta de hardware y los informes express financian el costo inicial de adquisición de clientes (CAC), mientras el SaaS genera valor patrimonial acumulado.'
      }
    },
    speakerNotes: 'No dependemos únicamente del software. El hardware KioT genera ingresos inmediatos en efectivo y afianza al cliente en la plataforma digital a largo plazo.'
  },
  {
    id: 4,
    title: 'AgriTwin SaaS: Planes y Empaquetamiento',
    subtitle: 'Niveles de Servicio Diseñados para Cada Perfil de Productor',
    category: '4. Pricing SaaS',
    badge: 'Catálogo de Planes',
    content: {
      headline: 'Estructura escalonada sin barreras de entrada para productores familiares hasta grandes exportadoras.',
      points: [
        'Plan Básico ($45.000 CLP/mes): Pensado para predios familiares o parcelas de hasta 10 ha. Incluye NDVI/NDWI satelital Sentinel-2 cada 5 días y alertas de heladas por WhatsApp.',
        'Plan Pro ($85.000 CLP/mes): Para fundos comerciales frutícolas y vitivinícolas de hasta 50 ha. Suma gemelo digital 3D, balance hídrico FAO-56, simulación de drenaje de aire frío a 72h y multi-cuartel.',
        'Plan Enterprise ($160.000 CLP/mes): Para exportadoras y fundos mayores a 50 ha. Agrega auditoría continua de no-deforestación EUDR, API LoRaWAN ilimitada y reportes ejecutivos para directorio.',
        'Setup Fee Inicial: $120.000 a $250.000 CLP por levantamiento georreferenciado, calibración satelital y configuración de alertas de terreno.'
      ],
      metrics: [
        { label: 'Básico', value: '$45K/mes', detail: 'Hasta 10 hectáreas' },
        { label: 'Pro Frutícola', value: '$85K/mes', detail: 'Hasta 50 ha + 3D' },
        { label: 'Enterprise', value: '$160K/mes', detail: 'Exportadores + EUDR' }
      ],
      highlightBox: {
        title: 'Descuento por Pago Anual',
        text: 'Ofrecemos 15% de descuento por pago anticipado anual, asegurando caja líquida inmediata para la SpA durante la temporada de siembra/poda.'
      }
    },
    speakerNotes: 'El Plan Pro es nuestro producto estrella. Representa el punto óptimo de valor para fruticultores de cerezos, arándanos y viñedos de Parral, Retiro y Curicó.'
  },
  {
    id: 5,
    title: 'Hardware KioT: Márgenes y Opciones de Pago',
    subtitle: 'Mecatrónica Robusta Fabricada en Talca con Reparto Justo',
    category: '5. Hardware & Margen',
    badge: 'Producción & BOM',
    content: {
      headline: 'Diseño de bajo costo de componentes y alto margen comercial gracias al ensamblaje local y baterías de Rudi y Luis.',
      points: [
        'Kit Base Riego: Costo BOM $38.500 CLP → Precio venta $185.000 CLP (Margen SpA 58% = $107.500 CLP). Pago a cooperado instalador: $39.000 CLP.',
        'Kit Crítico Anti-Heladas: Costo BOM $44.200 CLP → Precio venta $220.000 CLP (Margen SpA 59% = $130.800 CLP). Incluye sirena 110dB y sonda industrial DS18B20.',
        'Estación Predial Completa: Costo BOM $96.000 CLP → Precio venta $380.000 CLP (Margen SpA 56% = $214.000 CLP). Incluye 3 nodos mesh y panel solar.',
        'Modalidad HaaS (Hardware as a Service): Para agricultores con restricción de liquidez, arriendo a $28.000 CLP/mes con contrato a 18 meses y mantención incluida.'
      ],
      metrics: [
        { label: 'Margen SpA', value: '56% - 59%', detail: 'Margen bruto sobre BOM' },
        { label: 'Pago a Cooperativa', value: '$39K - $70K', detail: 'Por cada instalación realizada' },
        { label: 'Living Lab & Taller', value: 'Parral 🇨🇱', detail: 'Ensamblaje liderado por Rudi Kaatz' }
      ],
      highlightBox: {
        title: 'Economía Circular Local',
        text: 'La SpA no subcontrata instalaciones a terceros lejanos; remunera a los cooperados de la zona, garantizando soporte técnico en menos de 2 horas ante cualquier falla.'
      }
    },
    speakerNotes: 'Estos márgenes de hardware son extraordinariamente atractivos. Al no importar productos terminados de marca, capturamos el margen de valor agregado del ensamblaje mecatrónico.'
  },
  {
    id: 6,
    title: 'Pasaporte Verde: Cumplimiento de Exportación UE',
    subtitle: 'La Llave para Cerezos, Vinos y Avellanas en Mercados Internacionales',
    category: '6. Trazabilidad ESG',
    badge: 'Ticket Alto',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    content: {
      headline: 'Cómo convertimos una exigencia regulatoria europea en un servicio premium de alta rentabilidad.',
      points: [
        'Regulación Antideforestación de la UE (EUDR): Exige que cada kilo de producto importado cuente con coordenadas poligonales exactas y prueba satelital de no-deforestación desde 2020.',
        'Dossier Técnico Automatizado: Generamos el informe pericial en formato compatible con aduanas europeas mediante Sentinel-2 y el algoritmo de Integridad Ecosistémica (IEI).',
        'Precios por Fundo Exportador: Entre €650 y €1.800 según la superficie y cantidad de predios asociados. Margen SpA superior al 70%.',
        'Canal de Distribución: Acuerdos con exportadoras que descuentan el costo de la liquidación de retorno a sus productores asociados.'
      ],
      metrics: [
        { label: 'Precio Promedio', value: '€1.100', detail: 'Por certificación de exportación' },
        { label: 'Margen SpA', value: '70%', detail: 'Automatización satelital' },
        { label: 'Tiempo Entrega', value: '5 días', detail: 'Dossier auditado listo' }
      ],
      highlightBox: {
        title: 'Ventaja Geográfica',
        text: 'La conexión de Daniel con clientes y contrapartes en Alemania y España nos permite certificar con el estándar exacto que exigen los importadores europeos.'
      }
    },
    speakerNotes: 'El Pasaporte Verde es nuestro producto con mayor margen porcentual y ticket promedio. Un solo contrato con una exportadora de cerezas de Curicó puede representar 15 a 20 predios certificados.'
  },
  {
    id: 7,
    title: 'Proyección Financiera SpA (24 Meses)',
    subtitle: 'Evolución de Tracción, Ingresos Recurrentes y Utilidad Neta',
    category: '7. Métricas & Finanzas',
    badge: 'Unit Economics',
    content: {
      headline: 'Trayectoria desde los primeros 8 predios piloto hasta consolidar $250M+ CLP facturados al año 1.',
      points: [
        'Q1 2027 (Fase Siembra): 8 predios AgriTwin, 12 kits KioT. Facturación trimestral: $8.9M CLP. Enfoque: Validación en Parral y Curicó.',
        'Q2 2027 (Brote): 22 predios, 35 kits, 6 Pasaportes Verdes. Facturación trimestral: $19.7M CLP. Ingreso recurrente MRR supera $1.6M CLP.',
        'Q4 2027 (Cosecha Año 1): 80 predios activos, 140 kits en campo. Facturación anualizada supera los $250.000.000 CLP con margen bruto del 68%.',
        'Año 2 (Consolidación Regional): Expansión a 240 predios en O Higgins, Maule y Ñuble. Facturación anual proyectada: $614.000.000 CLP.'
      ],
      metrics: [
        { label: 'Facturación Año 1', value: '$250M CLP', detail: 'Venta hardware + SaaS + Consultoría' },
        { label: 'MRR Mes 12', value: '$6.4M CLP', detail: 'Base recurrente predecible' },
        { label: 'Fondo Cooperativa', value: '$50M+ CLP', detail: 'Repartido a técnicos locales' }
      ],
      highlightBox: {
        title: 'Validación con Cero Deuda',
        text: 'El modelo no requiere endeudamiento bancario agresivo; el hardware se ensambla contra orden de compra y el setup fee financia la calibración.'
      }
    },
    speakerNotes: 'Wladimir Gutiérrez y Pablo Pérez pueden auditar estos números: la estructura de costos es sumamente ágil. Nuestro punto de equilibrio operativo se alcanza con solo 14 predios activos en Plan Pro.'
  },
  {
    id: 8,
    title: 'Embudo de Ventas en Terreno & Showrooms',
    subtitle: 'El Arte de Venderle al Agricultor con las Botas en el Barro',
    category: '8. Estrategia de Campo',
    badge: 'Proceso de Venta',
    content: {
      headline: 'Metodología probada para convertir desconfianza rural en contratos firmados.',
      points: [
        '1. Showrooms de Terreno: Utilizar el Predio Meniels (Parral) y Fundo El Boldo (Curicó) para "Días de Campo". El agricultor ve el gemelo 3D, toca el sensor y escucha sonar la sirena antiheladas en vivo.',
        '2. El "Gancho Gratuito" (Lead Magnet): Entregar a presidentes de canales de regadío y APRs un Informe de Riesgo Agroclimático gratuito de su zona para abrir puertas de reunión.',
        '3. Visita de Diagnóstico Técnico (30 min): Rudi Kaatz, Luis González o un técnico de campo visita el predio con medidor de terreno, identifica los 2 puntos críticos y cotiza en el acto.',
        '4. Garantía de 30 Días: Si durante el primer mes de uso el sistema no detecta anomalías o alertas útiles, se reembolsa el 100% de la suscripción.'
      ],
      metrics: [
        { label: 'Showroom 1', value: 'Predio Meniels', detail: 'Parral • 24.8 ha en operación' },
        { label: 'Showroom 2', value: 'Fundo El Boldo', detail: 'Curicó • Frutales de exportación' },
        { label: 'Tasa Conversión', value: '45%', detail: 'Visitas showroom a cierre de venta' }
      ],
      highlightBox: {
        title: 'La Venta Agrícola es de Confianza',
        text: 'Nadie le compra software a un comercial en traje de Santiago. Nos compran a nosotros porque estamos en Talca, conocemos los caminos de tierra y hablamos su mismo idioma.'
      }
    },
    speakerNotes: 'El Día de Campo en el Predio Meniels será nuestro evento de lanzamiento comercial más potente. Con un asado campestre y demostración en vivo, cerramos a los primeros 5 clientes.'
  },
  {
    id: 9,
    title: 'Apalancamiento con Fondos Públicos & Subsidios',
    subtitle: 'Cómo Lograr que el Estado Financie Hasta el 80% de Nuestras Instalaciones',
    category: '9. Subsidios & Leyes',
    badge: 'Financiamiento Público',
    content: {
      headline: 'Instrumentos estatales chilenos que subsidian la adopción de AgroTech para nuestros clientes.',
      points: [
        'Ley de Fomento al Riego CNR (Comisión Nacional de Riego): Bonifica entre el 70% y el 80% de inversiones en telemetría y telecontrol hídrico. Entregamos el proyecto técnico listo para postulación.',
        'CORFO Innova Región Maule: Subsidio no reembolsable de hasta $50M CLP para el escalamiento de manufactura de hardware KioT y calibración de modelos satelitales.',
        'Programas INDAP (SAT y Prodesal): Convenios para equipar pequeños agricultores con kits de bajo costo cofinanciados por el Ministerio de Agricultura.',
        'Alianzas con Cooperativas Locales: Emisión de facturas por la SpA con facilidades de pago diferidas al momento de la liquidación de cosecha (arroz o fruta).'
      ],
      metrics: [
        { label: 'Subsidio CNR', value: 'Hasta 80%', detail: 'Telemetría de riego para clientes' },
        { label: 'Fondo CORFO', value: '$30M - $50M', detail: 'Postulación I+D y manufactura' },
        { label: 'Copago Cliente', value: 'Solo 20-30%', detail: 'Cero barrera de entrada económica' }
      ],
      highlightBox: {
        title: 'Estrategia Ganar-Ganar',
        text: 'Le decimos al agricultor: "Te postulamos a la Ley de Riego; el Estado paga el 80% del hardware y tú solo cubres la suscripción mensual de monitoreo".'
      }
    },
    speakerNotes: 'Wladimir Gutiérrez tiene amplia experiencia en la articulación con comités y organismos públicos. Postular a los agricultores a la Ley de Riego prácticamente elimina la objeción del costo inicial.'
  },
  {
    id: 10,
    title: 'Roles Comerciales & Plan de Acción a 90 Días',
    subtitle: 'Compromisos de los Socios para Alcanzar el Primer Hito Financiero',
    category: '10. Ejecución Inmediata',
    badge: 'Hoja de Ruta',
    content: {
      headline: 'Distribución transparente de tareas y metas cuantitativas para el próximo trimestre.',
      points: [
        'Daniel Santander: Cierre de alianzas con exportadoras clave para Pasaporte Verde y dirección de la plataforma digital.',
        'Wladimir Gutiérrez: Presentación de convenios con comités de APR y asociaciones de canalistas en Parral y Linares; control de caja.',
        'Rüdiger Kaatz & Luis González: Despliegue de kits KioT, sistemas de energía solar y living lab en Parral.',
        'Francisco Ipinza: Prospección comercial B2B con viñas y convenios de loteos para venta de diagnósticos.',
        'Meta Trimestral: Alcanzar los primeros 8 contratos firmados de AgriTwin y $8.500.000 CLP de facturación acumulada antes del 31 de diciembre.'
      ],
      metrics: [
        { label: 'Meta Clientes', value: '8 Contratos', detail: 'Pilotos comerciales pagados' },
        { label: 'Meta Facturación', value: '$8.500.000 CLP', detail: 'Hardware + Suscripciones Q1' },
        { label: 'Reunión Semanal', value: 'Viernes 18:00', detail: 'Seguimiento de ventas y avances' }
      ],
      highlightBox: {
        title: 'El Compromiso de los Socios',
        text: 'Nuestra tecnología ya funciona. Ahora salimos a la cancha con precios claros, propuestas formales y la convicción de crear valor real en el Maule.'
      }
    },
    speakerNotes: 'Este es el plan. Los roles están claros, los números son realistas y la oportunidad es inmejorable. ¿Estamos todos de acuerdo para dar el vamos oficial a la etapa comercial?'
  }
];

export const UNIFIED_PITCH_SLIDES: PitchSlide[] = [
  // ==========================================
  // CAPÍTULO 1: VISIÓN, MISIÓN & DIAGNÓSTICO
  // ==========================================
  {
    id: 1,
    title: 'AgroTech Chile',
    subtitle: 'Economía Regenerativa y Alta Tecnología para la Resiliencia Climática',
    category: 'Capítulo 1 • Visión & Diagnóstico',
    image: './img-agri-hub-farm.jpg',
    badge: 'ECOSISTEMA MAULE 2026',
    content: {
      headline: 'La Fusión de la Permacultura Biofísica y la Computación Espacial en el Maule',
      points: [
        'Proponemos un modelo donde la Naturaleza y la Economía son aliadas.',
        'Microelectrónica modular fabricada en Maule calibrada con modelos biofísicos y satélite.',
        'Soberanía tecnológica para productores ante los límites planetarios y el clima extremo.'
      ],
      metrics: [
        { label: 'Enfoque', value: 'Permacultura + IA', detail: 'Sistemas regenerativos' },
        { label: 'Base Operativa', value: 'Región del Maule', detail: 'Valle Central de Chile' },
        { label: 'Alcance', value: 'Predio & Cuenca', detail: 'De 1 ha a 122.000 ha' }
      ]
    },
    speakerNotes: 'Bienvenidos a AgroTech Chile. Unimos la permacultura, la microelectrónica maulina y la computación geoespacial para transformar la crisis climática en una oportunidad económica regenerativa.'
  },
  {
    id: 2,
    title: '¿Quiénes Somos? Pasión, Ciencia y Oficio',
    subtitle: 'El equipo detrás de AgroTech: nombres, habilidades y vocación en el territorio',
    category: 'Capítulo 1 • Visión & Diagnóstico',
    image: './img-agri-hub-farm.jpg',
    badge: 'EQUIPO & PERSONAS',
    content: {
      headline: 'Ciencia rigurosa y arraigo campesino con las botas en el barro:',
      points: [
        'Daniel Santander Urrutia: Geofísico (U. de Chile), Permacultor, Doble Máster en Manejo Ambiental (Kiel, Alemania & Poznan, Polonia). Habilidades: Modelación biofísica, visión sistémica y teledetección. Hobbies: Huerto permacultural, montaña y música.',
        'Pablo Pérez: Ingeniero Informático. Habilidades: Desarrollo fullstack, arquitectura web y optimización algorítmica. Hobbies: Ciclismo de montaña y tecnología open source.',
        'Wladimir Gutiérrez: Ingeniero Civil. Habilidades: Modelación hidrológica, gestión de proyectos y vinculación comunitaria. Hobbies: Deporte al aire libre y fotografía.',
        '¿Este puedes ser tú?: Buscamos personas con pasión por el agro, desarrolladores GIS y agrónomos que compartan el amor por la tierra.'
      ],
      metrics: [
        { label: 'Formación', value: 'Geofísica + Agro', detail: 'Ciencia chilena y europea' },
        { label: 'Arraigo', value: 'Valle Central', detail: 'Compromiso con el Maule' },
        { label: 'Cultura', value: 'Botas en el Barro', detail: 'Trabajo real en terreno' }
      ]
    },
    speakerNotes: 'Nos presentamos con orgullo: un equipo con ciencia chilena y europea, ingeniería de software y compromiso humano con el campo maulino.'
  },
  {
    id: 3,
    title: 'Mapa de Navegación & Estructura Modular',
    subtitle: '5 Bloques temáticos para presentar de forma continua o saltar directamente',
    category: 'Capítulo 1 • Visión & Diagnóstico',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80',
    badge: 'ESTRUCTURA MODULAR',
    content: {
      headline: 'Haz clic en cualquier capítulo para saltar directamente según tu perfil:',
      points: [
        'Cap. 1 (Slides 1-6): Visión, Misión & Diagnóstico del Campo (Quiénes Somos, Policrisis y Principio Rector).',
        'Cap. 2 (Slides 7-15): Ecosistema de Productos & Experiencia (AgriTwin, Árbol Alquímico, Cuencas, APIS, Multi-Device y HQ).',
        'Cap. 3 (Slides 16-21): Motor de Datos, Mercado & Negocio (Data Stacking, The Flywheel, Precios USD, BOM, Moats y Hooks).',
        'Cap. 4 (Slides 22-26): Organización, Modelo Social & Era de la IA (3 Pilares, Roles Buscados, SpA + Coop, Comunidad sobre Audiencia).',
        'Cap. 5 (Slides 27-28): Escalabilidad Territorial & El Ask (Expansión Maule > Chile > LatAm > Europa y Ronda Semilla).'
      ],
      metrics: [
        { label: 'Ruta Inversor', value: 'Cap. 3 + 4 + 5', detail: 'Métricas, Moats y El Ask' },
        { label: 'Ruta Agricultor', value: 'Cap. 1 + 2 + 3', detail: 'Dolor, Solución, Precios USD' },
        { label: 'Ruta Comunitaria', value: 'Cap. 1 + 2 + 4', detail: 'El Panal, Social & Alianzas' }
      ],
      highlightBox: {
        title: 'Navegación Ágil en Vivo',
        text: 'Utiliza los botones de capítulo superiores en cualquier momento para saltar directamente a la sección deseada o volver al índice.'
      }
    },
    speakerNotes: 'Esta presentación contiene 28 diapositivas organizadas modularmente: podemos recorrer la historia completa o saltar directo a los capítulos que más interesen a esta mesa.'
  },
  {
    id: 4,
    title: 'La Policrisis Ambiental & El Dolor en el Campo',
    subtitle: 'Megadesastres climáticos y la brecha tecnológica rural en el Valle Central',
    category: 'Capítulo 1 • Visión & Diagnóstico',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    badge: 'POLICRISIS & GAP RURAL',
    content: {
      headline: 'En esta grieta ambiental y económica crece y prospera AgroTech:',
      points: [
        'Heladas Primaverales: Pérdidas de $15M a $35M CLP por hectárea en cerezas o arándanos en una sola noche (-2°C destruye el año).',
        'Megasequía Estructural: Pérdidas por US$ 1.200M y sobrecosto eléctrico del +38% por regar a ciegas en bombas de pozo.',
        'Incendios e Inundaciones: Más de 122.000 ha en riesgo extremo en la interfaz rural-forestal por falta de monitoreo hidrológico.',
        'Gap Tecnológico Rural: Pequeños y medianos productores desprovistos de herramientas modernas y dependientes de intermediarios.'
      ],
      metrics: [
        { label: 'Pérdida Helada', value: '$15M - $35M', detail: 'Por hectárea afectada' },
        { label: 'Megasequía Chile', value: 'US$ 1.200M', detail: 'Pérdidas acumuladas' },
        { label: 'Cuenca en Riesgo', value: '122.000 ha', detail: 'Interfaz vulnerable' }
      ]
    },
    speakerNotes: 'El agricultor maulino enfrenta una policrisis sin precedentes. No estamos vendiendo un gadget: estamos resolviendo pérdidas catastróficas que ponen en jaque el patrimonio familiar.'
  },
  {
    id: 5,
    title: 'Misión & Los Tres Pilares Permaculturales',
    subtitle: 'Cuidado de la Tierra, Cuidado de las Personas y Repartición Justa del Futuro',
    category: 'Capítulo 1 • Visión & Diagnóstico',
    image: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80',
    badge: 'PRINCIPIO RECTOR ÉTICO',
    content: {
      headline: 'Una base ética sólida que define nuestras relaciones comerciales:',
      points: [
        '1. Cuidado de la Tierra: Proteger y regenerar el suelo vivo, corredores biológicos y la eficiencia hídrica.',
        '2. Cuidado de las Personas: Proveer tecnología accesible para una vida rural digna, autónoma y próspera.',
        '3. Repartición Justa: Limitar el extractivismo, redistribuir excedentes y devolver recursos al ecosistema social.'
      ],
      metrics: [
        { label: 'Tierra', value: 'Regeneración', detail: 'Suelo vivo y agua' },
        { label: 'Personas', value: 'Soberanía', detail: 'Acceso tecnológico' },
        { label: 'Futuro', value: 'Reparto Justo', detail: 'Economía circular' }
      ],
      highlightBox: {
        title: 'Principio Rector Comercial',
        text: '"No vendas para cerrar un trato; vende para abrir una relación basada en la confianza."'
      }
    },
    speakerNotes: 'Nuestra ética permacultural es nuestra mayor ventaja competitiva. El campo confía en quien demuestra compromiso con la tierra y las familias, no en intermediarios fríos.'
  },
  {
    id: 6,
    title: 'Nuestra Promesa Sistémica',
    subtitle: 'La arquitectura del software inspirada en la arquitectura de la vida',
    category: 'Capítulo 1 • Visión & Diagnóstico',
    image: './img-forest-rewild.jpg',
    badge: 'MANIFIESTO',
    content: {
      headline: 'Construiremos un ecosistema de productos que represente la real arquitectura de la Naturaleza en la producción de alimentos y biomasa.',
      points: [],
      highlightBox: {
        title: 'Biomímesis Digital',
        text: 'No imponemos modelos artificiales al campo: digitalizamos las leyes biológicas y los flujos naturales que ya gobiernan el predio y la cuenca.'
      }
    },
    speakerNotes: 'Esta es nuestra promesa fundacional: construir tecnología que dialogue con las leyes de la biología, no en su contra.'
  },

  // ==========================================
  // CAPÍTULO 2: ECOSISTEMA DE PRODUCTOS & EXPERIENCIA
  // ==========================================
  {
    id: 7,
    title: 'Construir un Ecosistema de Productos',
    subtitle: 'Una arquitectura integral que entrelaza el predio, la cuenca, la comunidad y el mercado',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './agritwin_regional_landing.jpg',
    badge: 'VISIÓN SISTÉMICA',
    content: {
      headline: 'Para levantar un edificio se necesita un plano maestro: nuestro ecosistema es un engranaje completo:',
      points: [
        'Escala Predial: AgriTwin 3D interactivo para simulación microclimática, balance hídrico y monitoreo biofísico.',
        'Escala Cuenca: AgroTwin Regional (122.000 ha) para gestión de ríos, canales y mitigación de desastres climáticos.',
        'Escala Comunitaria: El Panal para intercambio de recursos y RewildMapper + Pasaporte Verde para exportación y biodiversidad.'
      ],
      metrics: [
        { label: 'Suite Integral', value: '6 Productos', detail: 'Interconectados vía API' },
        { label: 'Cobertura', value: 'Micro a Macro', detail: 'Del surco a la cuenca' },
        { label: 'Estándar', value: 'Global & Local', detail: 'FAO-56, Sentinel, EUDR' }
      ]
    },
    speakerNotes: 'Cada producto alimenta al siguiente. El sensor alimenta al gemelo predial, el predio alimenta a la cuenca regional, y la cuenca permite la exportación con pasaporte verde.'
  },
  {
    id: 8,
    title: 'La Anatomía de AgriTwin',
    subtitle: 'El corazón biofísico de nuestra plataforma espacial',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './arbol_alquimico_splash.jpg',
    badge: 'MANIFIESTO',
    content: {
      headline: 'El twin es: un árbol con raíces interconectadas, copa en la nube y 6 ramas de posibles usos o subproductos.',
      points: [],
      highlightBox: {
        title: 'Estructura Viva',
        text: 'Raíces que beben datos de sondas de suelo y satélites; copa en la nube que procesa algoritmos biofísicos; ramas que florecen en huerto, establo, cuenca y exportación.'
      }
    },
    speakerNotes: 'Así concebimos el gemelo digital: un árbol tecnológico vivo cuyas ramas dan frutos específicos para cada necesidad del productor.'
  },
  {
    id: 9,
    title: 'Producto Central: AgriTwin Predial & El Árbol Alquímico',
    subtitle: 'Simulación digital en tiempo real del predio, los sensores y los procesos biofísicos',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './arbol_alquimico_splash.jpg',
    badge: 'EL ÁRBOL DE AGRITWIN',
    content: {
      headline: 'El Árbol Alquímico representa la vida y los flujos del predio modelados en 3D:',
      points: [
        'Conexión Remota al Predio: Visualización interactiva 3D WebGL con posición solar, microclima y balance en cada cuartel.',
        'Ramas Especializadas: Módulos dedicados para el huerto, el establo de animales, el suelo vivo y la red de riego.',
        'Recomendaciones Proactivas: Alertas predictivas de heladas con 6 horas de anticipación y balance FAO-56 diario.'
      ],
      metrics: [
        { label: 'Motor 3D', value: 'WebGL / PBR', detail: 'Simulación biofísica in situ' },
        { label: 'Anticipación', value: '6 Horas', detail: 'Prevención de heladas' },
        { label: 'Monitoreo', value: 'Flora + Fauna', detail: 'Manejo holístico predial' }
      ]
    },
    speakerNotes: 'El Árbol Alquímico es el corazón visual de AgriTwin: las raíces absorben los datos del suelo y la atmósfera, y las ramas representan las distintas dimensiones productivas del predio.'
  },
  {
    id: 10,
    title: 'Escala Territorial: AgroTwin Regional (122.000 ha)',
    subtitle: 'Visor macro de cuenca para comprender flujos hídricos, masa boscosa y amenazas climáticas',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './agritwin_regional_landing.jpg',
    badge: 'GESTIÓN DE CUENCA',
    content: {
      headline: 'La resiliencia no termina en el cerco del vecino: se gestiona a escala de cuenca:',
      points: [
        'Visor Regional Parral y Retiro: Cobertura de 122.000 hectáreas integrando cuencas de los ríos Longaví y Perquilauquén.',
        'Monitoreo Multicapa: Manchas de inundación fluvial (DGA/SENAPRED), piro-riesgo de incendios y catastro comunal SII.',
        'Herramienta para Licitaciones y GORE: Soporte estratégico para Asociaciones de Canalistas, municipios y planes de cuenca.'
      ],
      metrics: [
        { label: 'Área Modelada', value: '122.070 ha', detail: 'Cuenca Longaví / Retiro' },
        { label: 'Integración', value: 'DGA + MOP', detail: 'Caudales y embalses en vivo' },
        { label: 'Prevención', value: 'Piro + Fluvial', detail: 'Mitigación de desastres' }
      ]
    },
    speakerNotes: 'A escala macro, AgroTwin Regional se transforma en un mapa maestro para los gobiernos regionales y juntas de vigilancia, anticipando desbordes y coordinando el agua de cuenca.'
  },
  {
    id: 11,
    title: 'Kits A.P.I.S. de Automatización',
    subtitle: 'Automatización, Producción e Integración de Sistemas: Los ojos del gemelo digital',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './kiot-hardware.png',
    badge: 'HARDWARE A.P.I.S. / KIOT',
    content: {
      headline: 'Mecatrónica rural robusta fabricada en Talca para resistir la intemperie maulina:',
      points: [
        'Ojos del Gemelo Digital: Sondas capacitivas de suelo a 3 profundidades (20, 40 y 60 cm) + microestación meteorológica UV.',
        'Conectividad Híbrida: Protocolos LoRaWAN de largo alcance (hasta 15 km) y respaldo celular 4G con autonomía 100% solar.',
        'Control Actuador de Riego: KioT Valve automatiza válvulas solenoides e inyección de bioinsumos según balance real.'
      ],
      metrics: [
        { label: 'Autonomía', value: '100% Solar', detail: 'Batería LiFePO4 de 5+ años' },
        { label: 'Costo BOM', value: '$90 USD', detail: '~$85.000 CLP en manufactura' },
        { label: 'Soporte', value: '< 2 Horas', detail: 'Respuesta presencial en Maule' }
      ]
    },
    speakerNotes: 'A.P.I.S. significa Automatización, Producción e Integración de Sistemas. Fabricamos en Talca con gabinetes estancos IP65, logrando un costo de manufactura 60% inferior a marcas importadas.'
  },
  {
    id: 12,
    title: 'Escala Vecinal: El Panal & Biodiversidad de Exportación',
    subtitle: 'Intercambio comunitario de excedentes + RewildMapper Tier-2 y Pasaporte Verde EUDR',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './rewildmapper-gis.png',
    badge: 'EL PANAL & BIODIVERSIDAD',
    content: {
      headline: 'Autonomía comunitaria y pasaporte a los mercados globales más exigentes:',
      points: [
        'El Panal (Escala Vecinal): Módulo participativo para modelar intercambio de agua, energía solar y trabajo en asambleas locales.',
        'RewildMapper (PWA Offline): Monitoreo de bosque nativo y humedales emitiendo certificados PBC bajo estándar IPCC Tier-2.',
        'Pasaporte Verde EUDR: Certificación satelital automatizada libre de deforestación para fruta exportada a la Unión Europea.'
      ],
      metrics: [
        { label: 'El Panal', value: 'Circuitos Cortos', detail: 'Autonomía frente a corporaciones' },
        { label: 'RewildMapper', value: 'IPCC Tier-2', detail: 'PWA 100% desconectada' },
        { label: 'EUDR UE', value: '100% Compliance', detail: 'Trazabilidad georreferenciada' }
      ]
    },
    speakerNotes: 'El Panal democratiza la economía local campesina. En paralelo, RewildMapper y Pasaporte Verde le dan al exportador la llave que exige la Unión Europea para no rechazar su fruta.'
  },
  {
    id: 13,
    title: 'Anclaje Físico y Digital',
    subtitle: 'La tecnología como puente entre el suelo y la nube',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './cerro_landing_bg.jpg',
    badge: 'MANIFIESTO',
    content: {
      headline: 'Un ecosistema de productos y una arquitectura real anclada en el territorio y a la vez en los dispositivos digitales.',
      points: [],
      highlightBox: {
        title: 'Presencia Integral',
        text: 'No vivimos en una burbuja de silicio: conectamos el barro del agricultor con la consola satelital y el teléfono en su bolsillo.'
      }
    },
    speakerNotes: 'Esta es nuestra propuesta de integración: presencia viva en la tierra del agricultor y en su bolsillo digital.'
  },
  {
    id: 14,
    title: 'Ecosistema Multi-Dispositivo & Experiencia de Usuario',
    subtitle: 'La tecnología vive en el canal correcto según el momento del día y la tarea del productor',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './cerro_landing_bg.jpg',
    badge: 'MULTI-DEVICE EXPERIENCE',
    content: {
      headline: 'Diseñado para eliminar la fricción técnica y adaptarse a la vida real del campo:',
      points: [
        '1. App Completa (Escritorio / PWA): Entorno robusto para planificación de temporada, simulación 3D y carpetas CNR Ley 18.450.',
        '2. Web Online Predial: Acceso ágil vía navegador para consultar el gemelo digital desde cualquier equipo por administradores y agrónomos.',
        '3. Celular en el Bolsillo: Notificaciones push críticas, menú interactivo de sensores y canal de WhatsApp directo 24/7.'
      ],
      metrics: [
        { label: 'Escritorio', value: 'Análisis Completo', detail: 'Simulación 3D y reportes CNR' },
        { label: 'Web Online', value: 'Acceso Ágil', detail: 'Gemelo digital 3D en cualquier browser' },
        { label: 'Celular', value: 'WhatsApp Directo', detail: 'Alertas críticas en la madrugada' }
      ]
    },
    speakerNotes: 'El agricultor no abre una laptop pesada a las 3 de la mañana en medio de una helada. Para eso está WhatsApp en el teléfono. La laptop se usa para planificar el riego de la semana.'
  },
  {
    id: 15,
    title: 'AgroTech HQ: Panel Hub Central & Red de Asesores',
    subtitle: 'El centro neurálgico que conecta los datos del predio con el criterio de agrónomos expertos',
    category: 'Capítulo 2 • Ecosistema & Experiencia',
    image: './img-coastal-hud.jpg',
    badge: 'PANEL HUB & ASESORES',
    content: {
      headline: 'La inteligencia no es solo código: es la sinergia entre modelos y especialistas de campo:',
      points: [
        'Panel Hub Maestro: Consola unificada donde convergen telemetría en vivo, balances hídricos, mapas de cuenca y gestión comercial.',
        'Red de Asesores Especializados: Asesores dedicados en Agroecología, Riego CNR, Microbiología de suelos y Teledetección.',
        'Cuaderno del Operador Integrado: Registro digital de labores prediales que alimenta el aprendizaje continuo del sistema.'
      ],
      metrics: [
        { label: 'Hub Maestro', value: 'Panel Central', detail: 'Consola integral unificada' },
        { label: 'Asesores', value: 'Red Híbrida', detail: 'IA + Agrónomos de terreno' },
        { label: 'Cuaderno', value: 'Notas de Campo', detail: 'Trazabilidad de labores' }
      ]
    },
    speakerNotes: 'AgroTech HQ es la torre de control: combina la analítica de datos con asesores expertos humanos e IA, transformando simples gráficos en decisiones agronómicas rentables.'
  },

  // ==========================================
  // CAPÍTULO 3: MOTOR DE DATOS, MERCADO & NEGOCIO
  // ==========================================
  {
    id: 16,
    title: 'Data Stacking + The Flywheel en el Agro',
    subtitle: 'Cómo el apilamiento de capas de datos acelera el valor agronómico y las barreras de entrada',
    category: 'Capítulo 3 • Motor de Datos & Mercado',
    image: './incursion_landing_bg.jpg',
    badge: 'DATA STACKING & FLYWHEEL',
    content: {
      headline: 'El motor analítico que se vuelve exponencialmente más inteligente con cada temporada:',
      points: [
        'Data Stacking: Apilamiento armónico de 4 fuentes: (1) Satélites Sentinel/Planet, (2) Sensores de suelo APIS, (3) Notas de campo del agricultor, (4) Modelos biofísicos FAO-56.',
        'Efecto Volante (The Flywheel): Más datos apilados ➔ Predicciones de helada y riego más exactas ➔ Mayor ahorro económico comprobado ➔ Mayor adopción de predios vecinos.',
        'Efecto Red de Cuenca: Cada nuevo predio suma densidad a la malla de microclima, haciendo que los pronósticos de cuenca sean insuperables.'
      ],
      metrics: [
        { label: 'Capas de Datos', value: '4 Fuentes Clave', detail: 'Satélite, IoT, Usuario, Biofísica' },
        { label: 'Precisión', value: '+40% Ajuste', detail: 'Calibración hiperlocal en cuenca' },
        { label: 'Efecto Red', value: 'Flywheel Activo', detail: 'Más predios = Mejor predicción' }
      ]
    },
    speakerNotes: 'El Data Stacking crea un foso defensivo imbatible: una empresa extranjera puede poner una estación, pero no tiene el apilamiento de datos históricos calibrados en esta cuenca.'
  },
  {
    id: 17,
    title: 'El Negocio Adaptado a Cada Perfil de Cliente',
    subtitle: 'Estructura comercial en USD segmentada para agricultores, grandes empresas y sector público',
    category: 'Capítulo 3 • Motor de Datos & Mercado',
    image: './img-agri-hub-farm.jpg',
    badge: 'PLANES EN USD',
    content: {
      headline: 'Planes comerciales transparentes y accesibles diseñados para cada escala de operación:',
      points: [
        'Plan Básico Predial: $50 USD / mes (hasta 10 ha) — Índices Sentinel-2, alertas WhatsApp de helada, 1 usuario, setup $120 USD.',
        'Plan Pro Frutícola/Viña: $92 USD / mes (hasta 50 ha) — Gemelo 3D WebGL completo, balance FAO-56 diario, telemetría APIS multi-nodo.',
        'Plan Empresa / Exportadoras: $170 USD / mes (> 50 ha) — Trazabilidad satelital EUDR, API LoRaWAN ilimitada, vuelos dron y soporte 24/7.',
        'Licitaciones Públicas & GORE: Contratos corporativos para cuencas completas, juntas de vigilancia y proyectos bonificados CNR Ley 18.450.'
      ],
      metrics: [
        { label: 'Plan Básico', value: '$50 USD / mes', detail: 'Satelital + WhatsApp' },
        { label: 'Plan Pro', value: '$92 USD / mes', detail: 'Gemelo 3D + Telemetría APIS' },
        { label: 'Plan Empresa', value: '$170 USD / mes', detail: 'EUDR + Drones + Soporte 24/7' }
      ]
    },
    speakerNotes: 'Nuestros precios en USD son altamente competitivos para el productor chileno e internacional: desde $50 USD al mes para el pequeño agricultor hasta planes corporativos con EUDR.'
  },
  {
    id: 18,
    title: 'Unit Economics, Costos BOM & Márgenes de Negocio',
    subtitle: 'Combinación óptima de margen bruto en hardware con alta recurrencia de software cloud',
    category: 'Capítulo 3 • Motor de Datos & Mercado',
    image: './kiot-hardware.png',
    badge: 'FINANZAS & UNIT ECONOMICS',
    content: {
      headline: 'Estructura financiera eficiente con márgenes atractivos y rápido retorno de inversión:',
      points: [
        'Bill of Materials (BOM) Hardware: Costo de fabricación de ~$90 USD ($85.000 CLP); precio de venta de ~$300 USD ($280.000 CLP) ➔ Margen Bruto del 70%.',
        'Margen Bruto SaaS Cloud: 93% recurrente mensual con costo de cómputo marginal por predio.',
        'Ratio LTV / CAC: 12.1x con retención proyectada mayor al 96% anual (un agricultor que salva una helada jamás cancela su suscripción).'
      ],
      metrics: [
        { label: 'Margen Hardware', value: '70% Bruto', detail: 'BOM $90 USD vs Venta $300 USD' },
        { label: 'Margen SaaS', value: '93% Recurrente', detail: 'Bajo costo de cómputo' },
        { label: 'LTV / CAC', value: '12.1x', detail: 'Alta retención en el agro' }
      ]
    },
    speakerNotes: 'El hardware genera flujo de caja inmediato con 70% de margen bruto, y abre la puerta al SaaS con 93% de margen recurrente y un ratio LTV/CAC de 12 a 1.'
  },
  {
    id: 19,
    title: 'Fosos Defensivos (Moats) & Ventaja Local',
    subtitle: 'Por qué nuestras ventajas territoriales y de costos superan a las multinacionales del agro',
    category: 'Capítulo 3 • Motor de Datos & Mercado',
    image: './img-forest-rewild.jpg',
    badge: 'VENTAJA COMPETITIVA',
    content: {
      headline: 'Construimos barreras de entrada técnicas, operacionales y comunitarias difíciles de franquear:',
      points: [
        'Manufactura Local con Soporte Inmediato: Mientras marcas importadas tardan semanas en repuestos, AgroTech asiste el predio en menos de 2 horas.',
        'Calibración Territorial de Cuenca: Modelos microclimáticos entrenados con la topografía y vientos del Maule, donde pronósticos genéricos fallan.',
        'Integración Triple Nativa: Ninguna solución competidora fusiona hardware físico + gemelo digital 3D + pasaporte regulatorio EUDR en una sola factura.'
      ],
      metrics: [
        { label: 'Costo Hardware', value: '-60% vs Importado', detail: 'Sin fletes internacionales' },
        { label: 'Soporte Terreno', value: '< 2 Horas', detail: 'Técnicos certificados locales' },
        { label: 'Cumplimiento', value: 'Llave en Mano', detail: 'Satelital + Ley CNR + EUDR' }
      ]
    },
    speakerNotes: 'Un competidor de Silicon Valley no puede enviar a un técnico a Retiro o Parral en 2 horas. Nosotros estamos ahí, con las botas en el barro y costos 60% menores.'
  },
  {
    id: 20,
    title: 'Implementación por Etapas (Roadmap Comercial)',
    subtitle: 'Estrategia de despliegue progresivo para reducir la fricción de entrada y escalar valor',
    category: 'Capítulo 3 • Motor de Datos & Mercado',
    image: './agritwin_regional_landing.jpg',
    badge: 'DESPLIEGUE POR ETAPAS',
    content: {
      headline: 'Una ruta estructurada que acompaña la madurez digital de cada productor y cuenca:',
      points: [
        'Etapa 1 • Twin (Digitalización Base): Despliegue de visores satelitales Sentinel y gemelo digital básico sin fricción de instalación física.',
        'Etapa 2 • Kits e Integración (Hardware de Suelo): Instalación de microelectrónica APIS/KioT en cuarteles críticos con calibración de riego FAO-56.',
        'Etapa 3 • Social & Asesoría (Comunidad y Mercado): Activación del módulo El Panal, consultorías de cuenca, extensión campesina y redes territoriales.'
      ],
      metrics: [
        { label: 'Etapa 1', value: 'Twin Digital', detail: 'Adopción inmediata sin hardware' },
        { label: 'Etapa 2', value: 'Kits APIS', detail: 'Telemetría y balance en suelo' },
        { label: 'Etapa 3', value: 'Social & Red', detail: 'El Panal y circuitos cortos' }
      ]
    },
    speakerNotes: 'No le pedimos al agricultor que cambie toda su operación el día uno. Entramos con el gemelo digital satelital, sumamos los kits de suelo, y culminamos en la red comunitaria.'
  },
  {
    id: 21,
    title: 'Estrategia de "Hooks" (Ganchos de Adquisición)',
    subtitle: 'Derribando la inercia del campo mediante ganchos gratuitos y pilotos de cero riesgo',
    category: 'Capítulo 3 • Motor de Datos & Mercado',
    image: './invernadero_landing_bg.jpg',
    badge: 'HOOKS DE CONVERSIÓN',
    content: {
      headline: 'La regla de oro en el agro es "Ver para Creer": entramos con valor antes de cobrar:',
      points: [
        'Hook 1 • Ramas de Twins Gratuitas: Acceso libre freemium a las ramas de Animales/Establo y Plantas/Huerto para generar hábito diario.',
        'Hook 2 • Informes Prediales Gratuitos: Entrega de diagnóstico agroclimático y NDVI express de 2 páginas en 24 horas sin costo alguno.',
        'Hook 3 • Kits Baratos & Piloto 30 Días: Instalación de 1 nodo APIS en el cuartel más helador; si no genera valor o alerta útil, se retira a costo cero.'
      ],
      highlightBox: {
        title: 'Conversión Superior al 80%',
        text: 'Cuando un agricultor recibe su primera alerta de helada a tiempo y salva su brote, el piloto gratuito se transforma orgánicamente en contrato anual.'
      },
      metrics: [
        { label: 'Twins Gratis', value: 'Ramas Básicas', detail: 'Huerto y Establo sin costo' },
        { label: 'Informes', value: 'Express 24h', detail: 'Diagnóstico satelital de entrada' },
        { label: 'Piloto', value: '30 Días Cero Riesgo', detail: 'Garantía total de valor' }
      ]
    },
    speakerNotes: 'Nuestros ganchos derriban la resistencia inicial. El informe gratuito y la rama de establo crean el vínculo; el piloto de 30 días sin riesgo cierra la venta anual.'
  },

  // ==========================================
  // CAPÍTULO 4: ORGANIZACIÓN, MODELO SOCIAL & ERA IA
  // ==========================================
  {
    id: 22,
    title: 'La Startup en Tres Pilares Organizacionales',
    subtitle: 'Estructura equilibrada entre desarrollo técnico, arquitectura digital e infraestructura social',
    category: 'Capítulo 4 • Organización & Era de la IA',
    image: './invernadero_landing_bg.jpg',
    badge: 'TRIADA ORGANIZACIONAL',
    content: {
      headline: 'Tres pilares interconectados que sostienen el crecimiento sustentable de AgroTech:',
      points: [
        '1. Pilar Técnico (Sensores & Asesores): Taller de diseño y ensamblaje PCB, banco de pruebas de sondas APIS y acompañamiento agronómico presencial.',
        '2. Pilar Digital (Twins & Arquitectura de Datos): Desarrollo de gemelos 3D WebGL, pipelines satelitales, algoritmos IA predictivos y APIs.',
        '3. Pilar Social (Comunidad & Soberanía): Infraestructura comunitaria (El Panal), liceos técnicos, talleres escolares y circuitos de economía local.'
      ],
      metrics: [
        { label: 'Pilar Técnico', value: 'Hardware & Suelo', detail: 'Manufactura y asesores de campo' },
        { label: 'Pilar Digital', value: 'Twins & Datos', detail: 'Software, APIs e IA predictiva' },
        { label: 'Pilar Social', value: 'Comunidad', detail: 'Infraestructura vecinal y extensión' }
      ]
    },
    speakerNotes: 'Nuestra organización no es solo una oficina de programadores. Tiene un pilar técnico de manufactura de hardware y un pilar social de construcción comunitaria en los valles.'
  },
  {
    id: 23,
    title: 'Dinámica de Equipo, Roles & Talento Buscado',
    subtitle: 'Sinergia de ejecución entre desarrollo y ventas, y convocatoria activa de perfiles estratégicos',
    category: 'Capítulo 4 • Organización & Era de la IA',
    image: './img-coastal-hud.jpg',
    badge: 'ROLES & TALENTO BUSCADO',
    content: {
      headline: 'El equipo digital desarrolla el producto, el equipo de ventas lo mueve, y repartimos utilidades con justicia:',
      points: [
        'Dirección Digital & Biofísica: Lidera la arquitectura de gemelos digitales, algoritmos agroclimáticos e integración satelital.',
        'Dirección Técnica de Hardware & Terreno: Lidera la manufactura de kits APIS, telemetría LoRaWAN y validación con botas en el barro.',
        'Dirección Comercial & Alianzas: Mueve el producto en predios, asociaciones de canalistas y licitaciones públicas de cuenca.',
        'Buscamos Profesionales Clave (¿Este puedes ser tú?): Desarrollador Fullstack GIS WebGL, Ingeniero Agrónomo de Cuenca y Gestor de Proyectos Ley CNR 18.450.'
      ],
      metrics: [
        { label: 'Equipo Digital', value: 'Crea & Modela', detail: 'Software, IA y arquitectura' },
        { label: 'Equipo Ventas', value: 'Mueve & Cierra', detail: 'Terreno, alianzas y cuencas' },
        { label: 'Convocatoria', value: 'Talento Estratégico', detail: 'GIS, Agronomía, Ley CNR' }
      ]
    },
    speakerNotes: 'El equipo digital crea el producto; el equipo comercial y de campo lo mueve en los fundos. Invitamos activamente a profesionales clave a sumarse a esta misión.'
  },
  {
    id: 24,
    title: 'Estructura Dual (SpA + Cooperativa) & Slicing Pie',
    subtitle: 'Custodia legal de la propiedad intelectual combinada con reparto justo de excedentes en terreno',
    category: 'Capítulo 4 • Organización & Era de la IA',
    image: './arbol_alquimico_splash.jpg',
    badge: 'GOBERNANZA DUAL',
    content: {
      headline: 'Un modelo corporativo ético adaptado al territorio que blinda la IP y retiene el talento:',
      points: [
        'AgroTech SpA (Vehículo de Capital e IP): Holding corporativa custodia de licencias, código fuente, modelos biofísicos y vehículo para inversión.',
        'Cooperativa Territorial Maule (Vehículo de Terreno): Brazo ejecutor donde los técnicos locales ensamblan, instalan y dan soporte, participando de los excedentes operacionales.',
        'Modelo Dinámico Slicing Pie: Reparto societario y de utilidades ajustado matemáticamente al aporte real de valor, horas técnicas y riesgo asumido.'
      ],
      metrics: [
        { label: 'AgroTech SpA', value: '100% Custodia IP', detail: 'Software, modelos y licencias' },
        { label: 'Cooperativa', value: 'Brazo de Terreno', detail: 'Reparto justo de excedentes' },
        { label: 'Slicing Pie', value: 'Modelo Dinámico', detail: 'Alineación total de incentivos' }
      ]
    },
    speakerNotes: 'El modelo dual SpA + Cooperativa resuelve el dilema clásico: protegemos la IP y el capital en la SpA, mientras que la Cooperativa garantiza que la gente de campo sea socia del éxito.'
  },
  {
    id: 25,
    title: 'La Máxima en la Era de la IA',
    subtitle: 'El diferencial que ninguna inteligencia artificial genérica puede copiar',
    category: 'Capítulo 4 • Organización & Era de la IA',
    image: './cerro_landing_bg.jpg',
    badge: 'MANIFIESTO',
    content: {
      headline: 'Esencial para triunfar en la era de la IA: transformar la audiencia en comunidad; Ofrecer una experiencia que sea exterior al software; Volverlo parte de la vida del usuario.',
      points: [],
      highlightBox: {
        title: 'Arraigo e Irremplazabilidad',
        text: 'Las pantallas son commodities; la confianza territorial, las manos en la tierra y el hábito cotidiano de una comunidad son irreplicables.'
      }
    },
    speakerNotes: 'Esta es nuestra filosofía de supervivencia y liderazgo en la era de la IA: comunidad real y valor físico in situ.'
  },
  {
    id: 26,
    title: 'Las Tres Claves para Triunfar en la Era de la IA',
    subtitle: 'Por qué el software agrícola del futuro no compite solo con pantallas, sino con pertenencia real',
    category: 'Capítulo 4 • Organización & Era de la IA',
    image: './cerro_landing_bg.jpg',
    badge: 'FILOSOFÍA ERA IA',
    content: {
      headline: 'En un mundo saturado de software genérico, la ventaja insustituible reside en la raíz física y social:',
      points: [
        '1. Transformar la Audiencia en Comunidad: No buscamos usuarios pasivos; construimos una red colaborativa de campesinos, técnicos y expertos que comparten saberes.',
        '2. La Experiencia Exterior al Software: El verdadero valor no está encerrado en la pantalla, sino en las botas en el barro, en la calibración física y en la relación humana de confianza.',
        '3. Volverlo Parte de la Vida Cotidiana: El sistema es el cuaderno del operador donde anota sus labores, la alerta de WhatsApp que le salva la cosecha y la tranquilidad familiar.'
      ],
      metrics: [
        { label: 'Comunidad', value: 'Pertenencia Real', detail: 'Red humana de colaboración' },
        { label: 'Exterior', value: 'Botas en el Barro', detail: 'Validación en terreno físico' },
        { label: 'Cotidiano', value: 'Hábito Diario', detail: 'Cuaderno de notas y WhatsApp' }
      ]
    },
    speakerNotes: 'La IA automatiza el código, pero no reemplaza la comunidad ni el trabajo en el suelo. Convertir la audiencia en comunidad y el software en un hábito diario es nuestra mayor barrera.'
  },

  // ==========================================
  // CAPÍTULO 5: ESCALABILIDAD, HOJA DE RUTA & ASK
  // ==========================================
  {
    id: 27,
    title: 'Escalabilidad & Proyección de Impacto 2026–2030',
    subtitle: 'Expansión geográfica multinivel, educación lúdica y proyectos de infraestructura pública',
    category: 'Capítulo 5 • Escalabilidad & El Ask',
    image: './establo_landing_bg.jpg',
    badge: 'ESCALABILIDAD 2030',
    content: {
      headline: 'Una hoja de ruta de expansión estructurada desde el Valle Central de Chile hacia el mundo:',
      points: [
        'Expansión Geográfica: Maule ➔ Chile (O’Higgins, Ñuble, Valparaíso) ➔ Latinoamérica (Cuyo/Mendoza) ➔ Europa (Cumplimiento EUDR).',
        'Nuevos Productos Digitales & Drones: Modelos especializados para invernaderos intensivos, mapeo aéreo multiespectral y salud de suelos.',
        'Educación & Juegos de Simulación: Juegos de mesa educativos y simuladores digitales para transferir la cultura agroecológica a escuelas y comunidades.',
        'Convenios con Gobiernos Regionales: Alianzas estratégicas para implementar la tecnología de cuenca en sectores rurales amplios y vulnerables.'
      ],
      metrics: [
        { label: 'Expansión', value: '4 Fases Geográficas', detail: 'Maule > Chile > LatAm > Europa' },
        { label: 'Educación', value: 'Juegos & Escuela', detail: 'Cultura agroecológica temprana' },
        { label: 'Sector Público', value: 'Convenios GORE', detail: 'Implementación a gran escala' }
      ]
    },
    speakerNotes: 'Escalamos no solo en hectáreas, sino en sociedad: llevamos la tecnología a liceos, creamos juegos de mesa educativos y cerramos convenios de gran escala con gobiernos regionales.'
  },
  {
    id: 28,
    title: 'Hoja de Ruta Operativa & El "Ask" Modular',
    subtitle: 'Metas verificables a 24 meses y llamado a la acción adaptado a cada mesa de diálogo',
    category: 'Capítulo 5 • Escalabilidad & El Ask',
    image: './img-agri-hub-farm.jpg',
    badge: 'EL ASK MODULAR',
    content: {
      headline: 'El próximo paso concreto adaptado a la mesa en la que estamos sentados:',
      points: [
        'Para Inversionistas & Ángeles: Ronda semilla de €75.000 / $80.000 USD (45% hardware y componentes, 35% software y modelos IA, 20% comercialización).',
        'Para Agricultores & Exportadoras: Piloto sin riesgo de 30 días con 1 estación APIS en el cuartel más vulnerable. Si no genera valor medible, se retira a costo cero.',
        'Para Profesionales & Aliados Estratégicos: Únete al equipo para co-construir el polo agrotecnológico y regenerativo más innovador de Sudamérica.'
      ],
      highlightBox: {
        title: 'Sé Parte de la Transformación',
        text: 'Alta tecnología nacida en Chile con estándar global y justicia distributiva. Conversemos hoy.'
      },
      metrics: [
        { label: 'Ronda Semilla', value: '$80.000 USD', detail: '€75.000 para aceleración de stock' },
        { label: 'Piloto Predial', value: '30 Días', detail: 'Cero riesgo para el agricultor' },
        { label: 'Talento', value: 'Convocatoria Abierta', detail: 'Desarrolladores y agrónomos' }
      ]
    },
    speakerNotes: 'Ya sea como inversor en nuestra ronda de $80.000 USD, como agricultor probando un piloto sin riesgo de 30 días, o como profesional sumándote a nuestro equipo: la puerta está abierta.'
  }
];

export const PITCH_SLIDES: PitchSlide[] = UNIFIED_PITCH_SLIDES;

export const SOCIAL_TEMPLATES: SocialTemplate[] = [
  {
    id: 'tiktok-frost-alert',
    platform: 'TikTok',
    title: 'TikTok: Alerta de Helada Agro-Tech',
    format: 'Video Vertical 9:16 (1080x1920)',
    headlinePrompt: '¡No quemes tu arándano con fuego! Mira cómo un ESP32 detecta la helada 2 horas antes 🌡️⚡',
    visualConcept: 'Primer plano del sensor DS18B20 congelándose en vivo con overlay de gráfico de temperatura descendiendo a -1.5°C. Música de campo agro-tech de fondo.',
    callToAction: 'Comenta "MAULE" para enviarte la guía gratuita anti-heladas en PDF.',
    captionTemplate: '¿Sabías que una helada de 30 minutos a -1°C te puede costar toda la temporada de cerezas? 🍒 Congelamos este sensor en el Maule para mostrarte cómo funciona el Kit KioT. #AgroTech #Maule #HeladasChile #ESP32 #AgroPrecision'
  },
  {
    id: 'ig-post-sat-carousel',
    platform: 'Instagram Post',
    title: 'Carrusel IG: Anatomía Satelital de tu Fundo',
    format: 'Carrusel Cuadrado 1:1 (1080x1080)',
    headlinePrompt: 'Lo que el corredor de propiedades NO te dice sobre el agua de tu parcela 🛰️💧',
    visualConcept: 'Deslizable de 5 láminas: 1) Mapa falso color Sentinel-2, 2) Histórico térmico a 10 años, 3) Mapa de acuíferos subterráneos, 4) Esquema KioT, 5) Logo AgroTech Chile.',
    callToAction: 'Pide tu Informe de Riesgo Climático Predial en el link del perfil.',
    captionTemplate: 'Antes de comprar esa parcela en el Maule, analiza el suelo. Nuestro Informe Climático analiza 10 años de agua subterránea y heladas históricas con datos abiertos de la ESA. 🚜📊 #AgroTech #ParcelasMaule #Biotecnologia #ChileRiego'
  },
  {
    id: 'ig-story-real-field',
    platform: 'Instagram Story',
    title: 'Story IG: Live Field Hardware Teardown',
    format: 'Vertical Story 9:16 (1080x1920)',
    headlinePrompt: 'Ensamblando nodos KioT IP65 en el taller de Talca 🛠️',
    visualConcept: 'Video rápido de impresión 3D de gabinetes y soldadura de placa ESP32 con sticker de la marca. Poll interactivo: "¿Tuviste helada anoche?".',
    callToAction: 'Desliza para reservar tu kit del lote 2.',
    captionTemplate: '100% fabricado y testeado en la Región del Maule. Resistente a la lluvia, la radiación UV y el barro. 🌿⚡'
  },
  {
    id: 'linkedin-green-passport',
    platform: 'LinkedIn',
    title: 'LinkedIn B2B: Pasaporte Verde para Exportadoras',
    format: 'Banner Horizontal 1.91:1 (1200x627)',
    headlinePrompt: 'Cómo las exportadoras del Maule aseguran precios premium en supermercados de Alemania y Holanda 🍷🍏',
    visualConcept: 'Infografía técnica limpia: Imagen satelital de viñedo maulino enlazada a un código QR dinámico y sello Pasaporte Verde.',
    callToAction: 'Agende una sesión técnica con nuestro equipo de ciencia ambiental.',
    captionTemplate: 'Las regulaciones de la UE (CSRD) exigen trazabilidad real de biomasa y captura de carbono. Con el Pasaporte Verde de AgroTech Chile, transformamos los parches de bosque nativo de sus fundos en una ventaja comercial auditable. #Agribusiness #ChileExporta #ESG #CarbonFarming #Maule'
  }
];

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: 'merch-tshirt',
    name: 'Polera AgroTech Chile Organic Cotton',
    tagline: 'Code Meets Roots — Algodón orgánico chileno',
    category: 'Apparel',
    price: '$22.000 CLP',
    description: 'Polera de algodón 100% orgánico pesado (220 GSM) en verde bosque profundo. Presenta el emblema de la raíz Peumo-Chip estampado en serigrafía al agua de alta durabilidad.',
    specs: ['100% Algodón Orgánico', 'Impresión Serigrafía Ecológica', 'Corte Agro-Tech Regular Fit', 'Hecho en Chile'],
    badge: 'Bestseller',
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'merch-cap',
    name: 'Jockey de Campo "Huaso-Tech"',
    tagline: 'Gorra táctica de baja perfil con bordado frontal Peumo-Chip',
    category: 'Headwear',
    price: '$18.000 CLP',
    description: 'Gorra ultra resistente con malla trasera respirable y visera curva. Bordado 3D de alta densidad con el logotipo de AgroTech Chile y pestaña de ajuste traseras.',
    specs: ['Lona de algodón & Malla respirable', 'Bordado 3D Verde & Gold', 'Resistente a radiación UV', 'Talla única ajustable'],
    badge: 'Nuevo',
    imageUrl: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'merch-tote',
    name: 'Tote Bag Heavy Canvas "Rewilding Maule"',
    tagline: 'Bolso de lona cruda pesada para planos de terreno y laptop',
    category: 'Accessories',
    price: '$14.000 CLP',
    description: 'Tote bag funcional de lona cruda reforzada (14 oz) en tono papel natural. Gráfica técnica con coordenadas del Río Maule e infografía de biodiversidad vegetal.',
    specs: ['Lona Cruda Heavy Weight', 'Asas reforzadas para 15kg', 'Bolsillo interno para sensores/herramientas', '100% Biodegradable'],
    badge: 'Edición Limitada',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'merch-stickers',
    name: 'Pack de Stickers IP65 Heavy Duty',
    tagline: 'Vinyl impermeable para gabinetes de campo, herramientas y laptops',
    category: 'Stationery',
    price: '$6.000 CLP',
    description: 'Pack de 8 stickers troquelados de vinilo laminado matte con adhesivo ultra fuerte. Diseñados para resistir sol, agua y raspaduras en el tractor o el gabinete IoT.',
    specs: ['Vinilo laminado UV-Proof', '8 Diseños exclusivos Agro-Precisión', 'Resistente a agua y barro', 'Troquelado preciso'],
    badge: 'Must Have',
    imageUrl: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=800&q=80'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Socio 1 (Maule)',
    role: 'Ingeniero en Automatización & Operaciones de Campo',
    location: 'Talca, Región del Maule, Chile',
    flag: '🇨🇱',
    avatarBg: 'bg-emerald-900/60 border-emerald-500',
    bio: 'Especialista en ingeniería mecatrónica, ensamblaje de hardware en gabinetes IP65, diseño de placas PCB en KiCad, impresión 3D local y ventas de terreno con agricultores del Maule.',
    skills: ['IoT & Microcontroladores (ESP32)', 'Mecatrónica de Riego', 'Impresión 3D & Prototipado', 'Soporte & Ventas Campo'],
    focus: 'Hardware, PCB KiCad, Ensamblaje y Atención Directa en Fundo'
  },
  {
    name: 'Socio 2 (Alemania)',
    role: 'Geofísico & Analista de Ciencias Ambientales',
    location: 'Friburgo / Berlín, Alemania',
    flag: '🇩🇪',
    avatarBg: 'bg-cyan-900/60 border-cyan-500',
    bio: 'Experto en geofísica aplicada, permacultura, dinámica de bosques nativos y balance de gases de efecto invernadero. Dirige el procesamiento satelital y la divulgación agro-geek.',
    skills: ['Geofísica & Datos Abiertos ESA/NASA', 'Ecología Forestal & Suelos', 'Modelos Climáticos & GEI', 'Divulgación Científica'],
    focus: 'Motor GIS RewildMapper, Modelos Clima & Redes'
  }
];

export const GTM_PHASES: GtmPhase[] = [
  {
    phase: 'Fase 1',
    timeframe: 'Mes 1',
    title: 'Monetización Inmediata & Tracción Inicial',
    focus: 'Informes Climáticos + Beta RewildMapper + TikTok Educativo',
    milestones: [
      'Lanzamiento comercial de Informes de Riesgo Climático Predial (€80-200) para parceleros.',
      'Activación de 5 predios piloto en RewildMapper en modalidad beta gratuita.',
      'Campaña educativa masiva en TikTok e Instagram explicando sensores y lectura satelital.'
    ],
    kpi: '50 Informes vendidos + 5 predios piloto + 10k productores conectados',
    status: 'Immediate'
  },
  {
    phase: 'Fase 2',
    timeframe: 'Meses 2-3',
    title: 'Despliegue Hardware & SaaS RewildMapper',
    focus: 'Kits KioT Anti-Heladas + Plataforma SaaS + Primer Certificado PBC',
    milestones: [
      'Reinversión de capital de Fase 1 para adquirir componentes y ensamblar Lote 1 de Kits KioT.',
      'Lanzamiento oficial de la suscripción SaaS RewildMapper para fundos maulinos.',
      'Emisión del primer Piloto de Certificado de Biodiversidad Vegetal (PBC) en el Maule.'
    ],
    kpi: '30 Kits KioT instalados + 15 fundos en SaaS + Primer token emitido',
    status: 'Upcoming'
  },
  {
    phase: 'Fase 3',
    timeframe: 'Meses 4-5',
    title: 'Validación Ecológica & Ventas ESG Exportadoras',
    focus: 'Pasaporte Verde + Alianzas con Exportadoras de Fruta & CONAF',
    milestones: [
      'Primer ciclo de monitoreo satelital de regeneración de biomasa en fundos afiliados.',
      'Presentación del Pasaporte Verde a viñas y exportadoras de manzanas/berries.',
      'Firma de alianzas estratégicas con municipios del Maule y programas de conservación.'
    ],
    kpi: '10 Exportadoras B2B cerradas + Alianza CONAF/Municipios',
    status: 'Expansion'
  }
];

export const BOOKS_DATA: BookItem[] = [
  {
    id: 'book-manual-mecatronica',
    title: 'Manual de Mecatrónica Rural & Sensores IP65',
    author: 'Rüdiger Kaatz & Equipo AgroTech Chile',
    publisher: 'Editorial AgroTech Chile • Talca',
    category: 'Mecatrónica & IoT',
    isOwnWork: true,
    price: '$18.900 CLP / €20',
    format: 'Pack Físico + Digital',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    description: 'Guía práctica para armar estaciones meteorológicas y nodos de campo resistentes a la intemperie maulina. Incluye diagramas KiCad, esquemas ESP32 y código fuente LoRaWAN.',
    pages: 184,
    badge: 'Obra Propia'
  },
  {
    id: 'book-permacultura-suelos',
    title: 'Suelos Vivos & Microclimas del Valle del Maule',
    author: 'Daniel Santander Urrutia & Geofísicos del Maule',
    publisher: 'Ediciones Agroclimáticas • Friburgo/Talca',
    category: 'Permacultura & Suelos',
    isOwnWork: true,
    price: '$14.500 CLP / €16',
    format: 'Digital PDF',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80',
    description: 'Estudio de microbiología de suelos, retención hídrica en cuencas del Maule y estrategias naturales para amortiguar heladas en huertos de pequeños productores.',
    pages: 220,
    badge: 'Obra Propia'
  },
  {
    id: 'book-satelites-abiertos',
    title: 'Teledetección Satelital para la Agricultura Familiar',
    author: 'Dra. María Elena Fuentes & Dr. H. Weber (Autores Invitados)',
    publisher: 'Copernicus Open Access & DGA Chile',
    category: 'Ciencia & Satélites',
    isOwnWork: false,
    price: '$12.000 CLP / €14',
    format: 'Digital PDF',
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    description: 'Fundamentos de índices NDVI, NDWI y firmas espectrales de Sentinel-2 explicados sin tecnicismos complejos para agrónomos y agricultores.',
    pages: 156,
    badge: 'Autor Aliado'
  },
  {
    id: 'book-raices-chips-libro',
    title: 'Raíces y Chips: Cuentos e Infografías Agroclimáticas',
    author: 'Rüdiger Kaatz & Daniel Santander',
    publisher: 'Urrutia Edulab Infantil',
    category: 'Infantil & Educación',
    isOwnWork: true,
    price: '$16.900 CLP / €18',
    format: 'Impreso Kraft',
    coverImage: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=80',
    description: 'Libro ilustrado a todo color para niños y escuelas rurales sobre el ciclo del agua, la tecnología en el campo y la protección del bosque esclerófilo.',
    pages: 96,
    badge: 'Educativo'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'heladas-maule-2026',
    title: '¿Por qué la helada de primavera es más destructiva y cómo combatirla con sensores localizados?',
    category: 'Columna de Opinión',
    author: 'Daniel Santander Urrutia',
    authorRole: 'Geofísico & Cofundador',
    date: '28 de Agosto, 2026',
    readTime: '6 min lectura',
    coverImage: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
    summary: 'Análisis microclimático de la masa de aire polar en la cuenca de Curicó y Linares. La diferencia entre una estación pública a 20km y un sensor a nivel de brote.',
    tags: ['Heladas', 'Microclima', 'Cerezos', 'Sensores'],
    content: [
      'Cuando medimos la temperatura a 1.5 metros de altura en una estación meteorológica convencional, a menudo ignoramos el gradiente térmico crítico que ocurre a solo 30 centímetros del suelo, justo donde están las yemas florales de los cerezos en septiembre.',
      'En la Región del Maule, las heladas por radiación ocurren bajo cielos despejados y viento calmo. El calor del suelo se escapa hacia el espacio y se forma una inversión térmica. Durante este fenómeno, la sonda DS18B20 sumergida en el follaje detecta temperaturas hasta 2.3°C más bajas que el termómetro de caseta pública.',
      'La alerta temprana automatizada vía LoRaWAN le da al fruticultor una ventana crítica de 45 a 60 minutos para activar el riego por microaspersión antes de que la célula vegetal se cristalice y colapse.',
      'Nuestra visión es democratizar esta tecnología mecatrónica en todo el valle central, combinando sensores locales económicos de bajo consumo con pases satelitales Sentinel-2.'
    ],
    comments: [
      {
        id: 'c1',
        author: 'Don Hugo Retamal (Agrónomo de Yerbas Buenas)',
        date: '29 de Agosto, 2026',
        text: 'Excelente columna Daniel. El año pasado perdimos el 40% de brotes en cerezos justamente por confiar en la temperatura que daba la radio local. El microclima dentro del huerto es completamente distinto.'
      },
      {
        id: 'c2',
        author: 'Valeria Morales',
        date: '30 de Agosto, 2026',
        text: 'Muy clara la explicación sobre la inversión térmica. ¿Qué frecuencia de muestreo recomiendan para las sondas DS18B20 durante las noches heladas?'
      }
    ]
  },
  {
    id: 'entrevista-paulina-talca',
    title: 'Entrevista: "Diseñar electrónica resistente en Talca para competir con marcas globales"',
    category: 'Entrevista',
    author: 'Equipo Editorial AgroTech',
    authorRole: 'Periodismo Agrícola',
    date: '20 de Agosto, 2026',
    readTime: '8 min lectura',
    coverImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    summary: 'Conversamos con Rüdiger Kaatz sobre los desafíos de la energía solar off-grid, bancos de baterías recicladas y el Living Lab en Parral.',
    tags: ['Off-Grid', 'Entrevista', 'Parral', 'Baterías'],
    content: [
      'Entrevistador: Rudi, ¿por qué insistir en almacenamiento con baterías LiFePO4 recicladas y sistemas solares autónomos en precordillera?',
      'Rüdiger Kaatz: "Porque en la precordillera maulina los cortes de luz y los incendios son una amenaza constante. Un sistema que dependa de la red eléctrica convencional falla exactamente cuando más se le necesita."',
      'Rudi agrega: "Con bancos de baterías reacondicionados y monitoreo continuo, garantizamos energía ininterrumpida para sistemas de aspersión anti-heladas, cámaras de seguridad 4G y sensores de humedad sin pagar sobrecostos innecesarios."',
      'El resultado es un Living Lab demostrativo en Parral que valida la autonomía energética y la resiliencia predial.'
    ],
    comments: [
      {
        id: 'c3',
        author: 'Carlos Sepúlveda (Prototipado Linares)',
        date: '21 de Agosto, 2026',
        text: 'Excelente iniciativa off-grid para el Maule Sur. ¡Mucho éxito Rudi y equipo!'
      }
    ]
  },
  {
    id: 'satelite-copernicus-pasaporte',
    title: 'Noticia: El Pasaporte Verde abre puertas en exportadoras hacia la Unión Europea',
    category: 'Noticias Agtech',
    author: 'Daniel Santander Urrutia',
    authorRole: 'Geofísico & Satélites',
    date: '12 de Agosto, 2026',
    readTime: '5 min lectura',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    summary: 'Las nuevas regulaciones europeas (EUDR y CSRD) exigen verificación de no-deforestación y captura de carbono. La respuesta de RewildMapper.',
    tags: ['Satélite', 'Exportación', 'ESG', 'Europa'],
    content: [
      'Los compradores de frutas y vinos en Alemania, Países Bajos y Francia están exigiendo trazabilidad ambiental verificable por terceros independientes.',
      'Mediante la ingesta automatizada de imágenes ópticas de Sentinel-2 L2A y radar Sentinel-1, AgroTech Chile genera el Pasaporte Verde Predial: un reporte digital auditable en código QR impreso directamente en los pallets de exportación.',
      'Esto permite a viñedos y fundos del Maule validar la conservación de parches de bosque esclerófilo nativo y acceder a diferenciales de precio de hasta un 18% en cadenas de supermercados boutique europeas.'
    ],
    comments: []
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'course-taller-presencial-talca',
    title: 'Taller Práctico: Instalación de Sensores & Protecciones en Campo',
    type: 'Taller Presencial',
    price: 'GRATUITO (Cupos Limitados)',
    duration: '1 Jornada (4 Horas)',
    locationOrPlatform: 'Fundo Piloto San Clemente, Talca, Región del Maule',
    coverImage: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
    description: 'Hands-on directo en terreno. Aprende a montar sondas DS18B20, configurar transmisores LoRaWAN y proteger gabinetes mecatrónicos contra intemperie.',
    instructor: 'Rüdiger Kaatz & Luis González (Especialistas Off-Grid)',
    syllabus: [
      'Fundamentos de sensórica de suelo y clima',
      'Soldadura y conexiones a prueba de humedad IP65',
      'Configuración de nodos ESP32 y pruebas de alcance LoRa 915MHz',
      'Diagnóstico en vivo de curvas de desecación hídrica'
    ],
    badge: 'Presencial • Maule',
    dateOrAccess: 'Sábado 12 de Septiembre, 2026 - 09:30 AM'
  },
  {
    id: 'course-webinar-gis-satelite',
    title: 'Webinar Abierto: Teledetección Satelital Sentinel-2 para Parcelas',
    type: 'Webinar Gratuito',
    price: 'GRATUITO (Acceso Abierto)',
    duration: '90 Minutos',
    locationOrPlatform: 'Transmisión Online HD (Zoom / YouTube Live)',
    coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    description: 'Sesión online interactiva sobre cómo interpretar imágenes satelitales gratuitas de la Agencia Espacial Europea para diagnosticar disponibilidad hídrica pre-compra.',
    instructor: 'Daniel Santander Urrutia (Geofísico)',
    syllabus: [
      'Acceso a Copernicus Data Space Ecosystem',
      'Índices de vegetación NDVI y humedad vegetativa NDWI',
      'Identificación de vertientes y zonas de escorrentía en el Maule',
      'Preguntas en vivo y análisis de parcelas de asistentes'
    ],
    badge: 'Webinar Vivo',
    dateOrAccess: 'Jueves 17 de Septiembre, 2026 - 19:00 hrs'
  },
  {
    id: 'course-mecatronica-online',
    title: 'Curso Certificado: Mecatrónica Agrícola & IoT de Campo',
    type: 'Curso Online HD',
    price: '$45.000 CLP / €50',
    duration: '12 Horas de Video + Código + Tutoría',
    locationOrPlatform: 'Plataforma Online Urrutia Edulab',
    coverImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    description: 'Curso intensivo completo de programación ESP32 en Arduino/PlatformIO, diseño de circuitos en KiCad y conexión MQTT con dashboards web agrícolas.',
    instructor: 'Rüdiger Kaatz & Daniel Santander',
    syllabus: [
      'Arquitectura de hardware de bajo consumo (Deep Sleep)',
      'Protocolo Modbus RS485 para sondas NPK de suelo',
      'Despliegue de dashboards responsivos de clima',
      'Proyecto final: Estación telemétrica lista para despliegue'
    ],
    badge: 'Certificado HD',
    dateOrAccess: 'Acceso Inmediato de por vida'
  }
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    title: 'Jornada de Campo en Colbún con la Red de Custodios de Semillas',
    author: 'Comunidad AgroTech Chile',
    date: '25 de Agosto, 2026',
    category: 'Organización Aliada',
    text: 'Compartimos una jornada increíble de intercambio de semillas nativas y medición de salud de suelo junto a la A.G. de Agricultores Ecológicos del Maule. Instalamos un nodo demostrativo de temperatura de suelo.',
    imageUrl: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80',
    likes: 42,
    partnerName: 'Red de Custodios de Semillas Nativas'
  },
  {
    id: 'post-2',
    title: 'Taller de Construcción de Trampas de Niebla y Compostaje en Yerbas Buenas',
    author: 'Rüdiger Kaatz',
    date: '18 de Agosto, 2026',
    category: 'Taller & Encuentro',
    text: '20 familias parceleras de Yerbas Buenas se reunieron en nuestro taller participativo de medición hídrica artesanal y compostaje con inoculación microbiana nativa.',
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&w=800&q=80',
    likes: 38,
    partnerName: 'Asociación de Pequeños Viñateros del Maule'
  },
  {
    id: 'post-3',
    title: 'Vendimia Tradicional & Monitoreo de Temperatura en Cauquenes',
    author: 'Daniel Santander',
    date: '10 de Agosto, 2026',
    category: 'Historia de Fundo',
    text: 'Acompañamos a productores de cepa País en Cauquenes evaluando la micro-variación térmica entre laderas expuestas al sol y quebradas con bosque nativo.',
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    likes: 56,
    partnerName: 'Viñateros Ancestrales del Maule'
  }
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'tier-simpatizante',
    name: 'Socio Simpatizante Campo',
    priceClp: '$5.000',
    priceEur: '€5',
    period: 'mensual',
    description: 'Para personas y entusiastas que desean apoyar la investigación ambiental abierta y la educación rural en el Maule.',
    benefits: [
      'Acceso al grupo privado de Telegram / Discord de la Comunidad',
      'Boletín mensual exclusivo con reportes climáticos del Maule',
      'Descuento del 10% en libros y merchandising oficial',
      'Insignia digital de Custodio del Bosque Maulino'
    ],
    paymentMethods: ['Webpay (Debito/Credito)', 'MercadoPago', 'Pint (Transferencia)'],
    badge: 'Comunitario'
  },
  {
    id: 'tier-cultivador',
    name: 'Socio Cultivador & Parcelero',
    priceClp: '$15.000',
    priceEur: '€16',
    period: 'mensual',
    description: 'Ideal para parceleros y agricultores pequeños que necesitan alertas prioritarias y asesoría técnica directa.',
    benefits: [
      'Canal de Distribución de Alertas VIP por WhatsApp',
      'Acceso a todos los Webinars y Cursos Online sin costo',
      'Asesoría técnica mensual (30 min) sobre sensores o agua',
      '1 Informe Climático Predial Gratuito al año (€80 valor)',
      'Acceso a compras colectivas de insumos mecatrónicos'
    ],
    paymentMethods: ['Webpay', 'MercadoPago', 'Stripe', 'Transferencia BancoEstado'],
    badge: 'Recomendado',
    isPopular: true
  },
  {
    id: 'tier-padrino-esg',
    name: 'Padrino de Biodiversidad & Fundo',
    priceClp: '$45.000',
    priceEur: '€50',
    period: 'mensual',
    description: 'Para empresas, exportadoras o mecenas que financian la conservación de hectáreas de bosque nativo maulino.',
    benefits: [
      'Certificado Oficial de Biodiversidad RewildMapper a su nombre',
      'Monitoreo satelital personalizado de su parcela o fundo',
      'Reconocimiento destacado en todas las publicaciones y libros',
      'Visita guiada VIP a los fundos piloto y talleres de terreno',
      'Pase directo al Consejo Asesor Agroclimático Urrutia'
    ],
    paymentMethods: ['Factura Electrónica B2B', 'Webpay', 'Stripe', 'Transferencia Bancaria'],
    badge: 'Patrocinador ESG'
  }
];

export const EDULAB_GAMES: EdulabGameProduct[] = [
  // --- LÍNEA 1: RAÍCES Y CHIPS ---
  {
    id: 'raices-chip-main',
    lineId: 'raices-chip',
    lineTitle: 'Línea 1: Raíces y Chips',
    lineBadge: 'Sensórica & Heladas IoT',
    type: 'main',
    subproductLabel: 'PRODUCTO PRINCIPAL',
    title: '1. Raíces y Chips: Juego de Cartas IoT',
    tagline: '¡Rescata las frutitas maulinas de las heladas nocturnas!',
    ageRange: '8+ años',
    players: '2 - 5 Jugadores',
    priceClp: '$16.900 CLP',
    description: 'El juego de cartas educativo definitivo sobre mecatrónica rural. Los niños aprenden a colocar sensores ESP32 y activar el riego a tiempo para salvar los cerezos del Maule.',
    kidFeatures: [
      '60 Cartas ilustradas con divertidos sensores y plantas sonrientes',
      'Reglas ágiles de 15 minutos para jugar en familia o el colegio',
      'Aprende sobre heladas por radiación y microclimas jugando'
    ],
    deliverables: [
      'Mazo de 60 cartas barnizadas',
      'Tablero de temperatura del huerto',
      'Guía visual para niños'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular • Producto Base'
  },
  {
    id: 'raices-chip-mini-kit',
    lineId: 'raices-chip',
    lineTitle: 'Línea 1: Raíces y Chips',
    lineBadge: 'Sensórica & Heladas IoT',
    type: 'subproduct',
    subproductLabel: 'ADAPTACIÓN 1 • LABORATORIO',
    title: '1.1 Kit de Mini-Experimentos IoT & Sensores Reales',
    tagline: '¡Construye tu propio sensor anti-heladas con luces y sonidos!',
    ageRange: '9+ años',
    players: '1 - 3 Peques',
    priceClp: '$24.900 CLP',
    description: 'Adaptación práctica en caja con componentes electrónicos reales seguros para niños. Incluye placa de pruebas, sensor de temperatura DS18B20 y luces LED que avisan cuando hace frío.',
    kidFeatures: [
      'Sin soldaduras ni peligros: todo se conecta con cables coloridos',
      'Luces LED que cambian de color (Verde = Bien, Rojo = Alerta Helada)',
      'Manual con cómics ilustrados paso a paso'
    ],
    deliverables: [
      'Micro-placa breadboard y sensor de temperatura real',
      'Módulo LED multicolor y buzzer de sonido',
      'Libro de experimentos impreso'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    badge: 'Adaptación 1 • Experimento'
  },
  {
    id: 'raices-chip-junior',
    lineId: 'raices-chip',
    lineTitle: 'Línea 1: Raíces y Chips',
    lineBadge: 'Sensórica & Heladas IoT',
    type: 'subproduct',
    subproductLabel: 'ADAPTACIÓN 2 • PREESCOLAR',
    title: '1.2 Raíces y Chips Junior: "Semillitas y Sensores"',
    tagline: 'Cartas gigantes ilustradas para los más pequeñitos de la casa',
    ageRange: '4 - 7 años',
    players: '2 - 4 Jugadores',
    priceClp: '$12.900 CLP',
    description: 'Versión adaptada con tarjetas gigantes de cartón grueso para niños de jardín e inicial. Conecta gotitas de agua, rayos de sol y carismáticos robots sensores.',
    kidFeatures: [
      'Cartas extragrande ultra resistentes a caídas y agua',
      'Dinámica de asociación por colores e íconos grandes',
      'Desarrolla la memoria y el cuidado por el medio ambiente'
    ],
    deliverables: [
      '30 Tarjetas gigantes laminadas',
      'Medalla de madera "Pequeño Guardián del Huerto"',
      'Manual para padres y educadoras'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=800&q=80',
    badge: 'Adaptación 2 • Preescolar'
  },

  // --- LÍNEA 2: GUARDIANES DE LA CUENCA ---
  {
    id: 'guardianes-cuenca-main',
    lineId: 'guardianes-cuenca',
    lineTitle: 'Línea 2: Guardianes de la Cuenca',
    lineBadge: 'Agua & Satélites',
    type: 'main',
    subproductLabel: 'PRODUCTO PRINCIPAL',
    title: '2. Guardianes de la Cuenca: El Río Maule',
    tagline: '¡Conviértete en el héroe del agua y salva el valle del Maule!',
    ageRange: '7+ años',
    players: '2 - 6 Jugadores',
    priceClp: '$18.500 CLP',
    description: 'Juego de tablero cooperativo muy intuitivo para niños. Los jugadores mueven sus fichas por el Río Maule juntando gotitas de agua y activando el satélite Sentinel para detener la sequía.',
    kidFeatures: [
      'Tablero colorido ilustrado del mapa del Maule',
      'Fichas de gotitas de agua de cristal y tarjetas de satélites mágicos',
      'Cooperativo: ¡todos ganan juntos cuidando el agua!'
    ],
    deliverables: [
      'Tablero de juego desplegable 50x50 cm',
      '40 Fichas de agua en acrílico azul',
      'Dado de madera y cartas de misión'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    badge: 'Nuevo • Producto Base'
  },
  {
    id: 'guardianes-cuenca-mapa',
    lineId: 'guardianes-cuenca',
    lineTitle: 'Línea 2: Guardianes de la Cuenca',
    lineBadge: 'Agua & Satélites',
    type: 'subproduct',
    subproductLabel: 'ADAPTACIÓN 1 • CIENCIA Y DIBUJO',
    title: '2.1 Kit de Explorador Hídrico: Mapa Coloreable & Pluviómetro',
    tagline: '¡Mide la lluvia en tu jardín y pinta los ríos del Maule!',
    ageRange: '6+ años',
    players: '1 - 3 Niños / Aula',
    priceClp: '$11.500 CLP',
    description: 'Adaptación científica y artística para niños que aman explorar afuera. Mide cuánta agua cae en el patio con un pluviómetro infantil y pinta el mapa de la cuenca.',
    kidFeatures: [
      'Pluviómetro de tubo irrompible con escala en mm fácil de entender',
      'Poster mapa gigante coloreable con flora y nubes maulinas',
      'Planilla de registro de lluvias diario con pegatinas'
    ],
    deliverables: [
      'Pluviómetro escolar de graduación transparente',
      'Poster mapa para colorear (A2)',
      'Set de 50 pegatinas de satélites y gotas'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    badge: 'Adaptación 1 • Explorador'
  },
  {
    id: 'guardianes-cuenca-expansion',
    lineId: 'guardianes-cuenca',
    lineTitle: 'Línea 2: Guardianes de la Cuenca',
    lineBadge: 'Agua & Satélites',
    type: 'subproduct',
    subproductLabel: 'ADAPTACIÓN 2 • EXPANSIÓN DE JUEGO',
    title: '2.2 Expansión: "Super-Acuíferos y Pozos Mágicos"',
    tagline: '¡Nuevos desafíos submarinos e infiltración de agua para tu tablero!',
    ageRange: '7+ años',
    players: 'Expansión 2 - 6 Jugadores',
    priceClp: '$9.900 CLP',
    description: 'Extensión para el juego principal "Guardianes de la Cuenca". Agrega cartas de acuíferos subterráneos, bombas solares y lluvias relámpago.',
    kidFeatures: [
      'Añade piezas transparentes para recargar napas bajo la tierra',
      'Cartas de poder: "Lluvia de Primavera" y "Bomba Solar de Riego"',
      'Más emoción y estrategia amigable para la familia'
    ],
    deliverables: [
      '25 Cartas de expansión ilustradas',
      '15 Gemas de acuífero transparente',
      'Instrucciones de reglas combinadas'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    badge: 'Adaptación 2 • Expansión'
  },

  // --- LÍNEA 3: REWILDING MAULE ---
  {
    id: 'rewilding-maule-main',
    lineId: 'rewilding-maule',
    lineTitle: 'Línea 3: Rewilding Maule',
    lineBadge: 'Bosque Nativo & Biodiversidad',
    type: 'main',
    subproductLabel: 'PRODUCTO PRINCIPAL',
    title: '3. Rewilding Maule: Código Verde',
    tagline: '¡Planta árboles nativos, cuida los animalitos y gana tu Pasaporte Verde!',
    ageRange: '6+ años',
    players: '2 - 4 Jugadores',
    priceClp: '$17.900 CLP',
    description: 'Juego de aventura natural en el que los niños se convierten en guardabosques. Siembran Boldos y Peumos, protegen al Monito del Monte y restauran la biodiversidad del Maule.',
    kidFeatures: [
      'Fichas de árboles nativos y simpáticos animales del bosque chileno',
      'Dinámica de misiones: ¡crea el corredor de árboles más largo!',
      'Gana sellos para tu Pasaporte Verde de Guardabosques Oficial'
    ],
    deliverables: [
      '40 Fichas de árboles Boldo, Peumo y Roble',
      '20 Tarjetas de fauna silvestre',
      'Pasaportes Verdes de cartón reutilizables'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    badge: 'Nuevo • Producto Base'
  },
  {
    id: 'rewilding-maule-memorice',
    lineId: 'rewilding-maule',
    lineTitle: 'Línea 3: Rewilding Maule',
    lineBadge: 'Bosque Nativo & Biodiversidad',
    type: 'subproduct',
    subproductLabel: 'ADAPTACIÓN 1 • MEMORICE Y FAUNA',
    title: '3.1 Memorice Infantil: "Amigos del Bosque Maulino"',
    tagline: '¡Encuentra las parejas de zorritos, loros y árboles del Maule!',
    ageRange: '3 - 8 años',
    players: '1 - 6 Jugadores',
    priceClp: '$10.900 CLP',
    description: 'Adaptación didáctica en formato de juego de memoria. 40 fichas redondas con ilustraciones a color del Zorro Chilla, Loro Tricahue, Monito del Monte, Boldo y Peumo.',
    kidFeatures: [
      '40 Fichas redondas de cartón ultra duro y ecológico',
      'Ilustraciones tiernas de especies autóctonas del centro de Chile',
      'Desarrolla la concentración y enseña el nombre de las plantas'
    ],
    deliverables: [
      '40 Fichas circulares en caja ilustrada',
      'Guía visual con datos divertidos de los animales'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
    badge: 'Adaptación 1 • Memorice'
  },
  {
    id: 'rewilding-maule-figuras',
    lineId: 'rewilding-maule',
    lineTitle: 'Línea 3: Rewilding Maule',
    lineBadge: 'Bosque Nativo & Biodiversidad',
    type: 'subproduct',
    subproductLabel: 'ADAPTACIÓN 2 • FIGURAS 3D Y REFUGIOS',
    title: '3.2 Expansión 3D: "Guardianes de Fauna & Casitas de Pájaro"',
    tagline: '¡Arma tus propias figuras 3D de animales y refugios ecológicos!',
    ageRange: '6+ años',
    players: 'Expansión & Manualidades',
    priceClp: '$13.500 CLP',
    description: 'Adaptación artesanal y 3D: set de piezas encajables impresas localmente en PETG vegetal ecológico. Los niños arman refugios para aves y figuras de fauna maulina.',
    kidFeatures: [
      'Se encaja sin necesidad de tijeras ni pegamento',
      'Hecho con bioplástico respetuoso con el medio ambiente',
      'Sirve como pieza de juego y para decorar el cuarto'
    ],
    deliverables: [
      '12 Piezas 3D encajables de animales y árboles',
      '1 Nido de pajarito armable para jardín',
      'Instrucciones ilustradas'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    badge: 'Adaptación 2 • Figuras 3D'
  }
];


