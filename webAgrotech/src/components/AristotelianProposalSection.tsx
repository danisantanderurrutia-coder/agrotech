import React, { useState, useEffect } from 'react';
import {
  Flame, Wind, Droplets, Mountain, Sparkles, Compass, Layers,
  Target, Palette, HelpCircle, CheckCircle2, AlertTriangle,
  ArrowRight, Copy, Check, ShieldAlert, Cpu, Sprout, Eye,
  MessageSquare, Scale, BookOpen, Lightbulb, ChevronRight, Lock
} from 'lucide-react';

type SubTab = 'framework' | 'products' | 'branding' | 'visual' | 'clientezero' | 'decisions';
type ElementKey = 'fuego' | 'aire' | 'agua' | 'tierra' | 'eter';

interface ElementSpec {
  id: ElementKey;
  name: string;
  aristotleName: string;
  qualities: string;
  icon: React.ReactNode;
  colorClass: string;
  borderClass: string;
  bgClass: string;
  badgeClass: string;
  risksAndResources: string[];
  physicsModels: string[];
  fase1Products: string[];
  fieldQuestion: string;
}

const ELEMENTS: ElementSpec[] = [
  {
    id: 'fuego',
    name: 'Fuego',
    aristotleName: 'Caliente + Seco',
    qualities: 'Energía térmica, combustión y radiación extrema',
    icon: <Flame className="w-6 h-6 text-orange-400" />,
    colorClass: 'text-orange-400',
    borderClass: 'border-orange-500/40',
    bgClass: 'bg-orange-950/30',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    risksAndResources: [
      'Incendios forestales y de interfaz agrícola',
      'Eventos Puelche (regla 30-30-30)',
      'Estrés térmico y golpes de sol en fruta'
    ],
    physicsModels: ['Índice FWI (Fire Weather Index)', 'Simulador de propagación térmica', 'Alertas de ventana crítica 30-30-30'],
    fase1Products: ['X Incendios', 'X AgroAlerta (Módulo Fuego)'],
    fieldQuestion: '¿Dónde y cuándo puede arder mi predio o quemarse mi cosecha en las próximas 48 horas?'
  },
  {
    id: 'aire',
    name: 'Aire',
    aristotleName: 'Caliente + Húmedo (Atmósfera)',
    qualities: 'Dinámica atmosférica, microclima y masas de aire',
    icon: <Wind className="w-6 h-6 text-sky-400" />,
    colorClass: 'text-sky-400',
    borderClass: 'border-sky-500/40',
    bgClass: 'bg-sky-950/30',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    risksAndResources: [
      'Heladas katabáticas y radiación nocturna',
      'Derivas de aplicación fitosanitaria por viento',
      'Acumulación de horas-frío y grados-día'
    ],
    physicsModels: ['Perfil microclimático katabático', 'Ventanas de pulverización segura', 'Observación aérea (Vuelo & Visión)'],
    fase1Products: ['X AgroAlerta (Módulo Heladas)', 'X Visión & Vuelo'],
    fieldQuestion: '¿Se va a helar el sector bajo esta madrugada o puedo fumigar sin deriva hoy?'
  },
  {
    id: 'agua',
    name: 'Agua',
    aristotleName: 'Frío + Húmedo',
    qualities: 'Flujo hídrico, evapotranspiración y balance de cuenca',
    icon: <Droplets className="w-6 h-6 text-cyan-400" />,
    colorClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/40',
    bgClass: 'bg-cyan-950/30',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    risksAndResources: [
      'Déficit hídrico y sobre-riego energético',
      'Gestión de tranques, canales y derechos de agua',
      'Estrés hídrico controlado en frutales de exportación'
    ],
    physicsModels: ['FAO-56 Penman-Monteith', 'Balance hídrico predial y de tranques', 'Optimización tarifaria de bombeo'],
    fase1Products: ['X Agua & Riego', 'X AgroAlerta (Módulo Hídrico)'],
    fieldQuestion: '¿Cuántos milímetros exactos debo regar hoy y en qué horario eléctrico me cuesta menos?'
  },
  {
    id: 'tierra',
    name: 'Tierra',
    aristotleName: 'Frío + Seco',
    qualities: 'Sustrato físico, topografía, retención y cobertura',
    icon: <Mountain className="w-6 h-6 text-amber-400" />,
    colorClass: 'text-amber-400',
    borderClass: 'border-amber-500/40',
    bgClass: 'bg-amber-950/30',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    risksAndResources: [
      'Humedad y compactación del perfil de suelo',
      'Erosión, escorrentía en laderas y drenaje (D8)',
      'Trazabilidad territorial y cumplimiento EUDR'
    ],
    physicsModels: ['Calicata Virtual 1D (Campbell-Richards)', 'Malla adaptativa AMR N2/N3 y flujo D8', 'Gemelo Digital 3D del predio'],
    fase1Products: ['X AgriTwin Maestro', 'Pasaporte EUDR / Informes Terran'],
    fieldQuestion: '¿Cómo responde mi suelo por sector y qué riesgo real tiene cada cuartel?'
  },
  {
    id: 'eter',
    name: 'Quintaesencia (Éter)',
    aristotleName: 'El 5.º Elemento Aristotélico',
    qualities: 'La capa invisible que percibe, conecta y orquesta los 4 elementos',
    icon: <Sparkles className="w-6 h-6 text-purple-400" />,
    colorClass: 'text-purple-400',
    borderClass: 'border-purple-500/40',
    bgClass: 'bg-purple-950/30',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    risksAndResources: [
      'Resuelve la duda: "¿Dónde caben los sensores?"',
      'En Aristóteles, el Éter es la sustancia sutil que da sentido y movimiento al cosmos',
      'En AgroTech, es la red de percepción (Satélites + Algoritmos hoy ➔ Sensores KioT en Fase 2)'
    ],
    physicsModels: ['Fusión Satelital (Sentinel/MODIS)', 'Asimilación de datos y sensores virtuales', 'Nodos KioT LoRaWAN (Upgrade Fase 2)'],
    fase1Products: ['Motor de Fusión (Fase 1 Software)', 'Kits IoT KioT (Fase 2 Hardware)'],
    fieldQuestion: '¿Cómo medimos los 4 elementos sin obligar al agricultor a comprar hardware el día 1?'
  }
];

interface DecisionVote {
  namingRoute: string;
  clienteCeroHook: string;
  visualDirection: string;
  sensorConcept: string;
  keylinePlacement: string;
}

const DEFAULT_VOTES: DecisionVote = {
  namingRoute: '',
  clienteCeroHook: '',
  visualDirection: '',
  sensorConcept: '',
  keylinePlacement: ''
};

export const AristotelianProposalSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SubTab>('framework');
  const [selectedElement, setSelectedElement] = useState<ElementKey>('eter');
  const [productFilter, setProductFilter] = useState<'all' | ElementKey>('all');
  const [hasCopiedLink, setHasCopiedLink] = useState(false);
  const [hasCopiedVotes, setHasCopiedVotes] = useState(false);

  const [votes, setVotes] = useState<DecisionVote>(() => {
    try {
      const saved = localStorage.getItem('agrotech_aristotle_votes_v1');
      return saved ? JSON.parse(saved) : DEFAULT_VOTES;
    } catch {
      return DEFAULT_VOTES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('agrotech_aristotle_votes_v1', JSON.stringify(votes));
    } catch {
      // no-op
    }
  }, [votes]);

  const currentElement = ELEMENTS.find((e) => e.id === selectedElement) || ELEMENTS[0];

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}?view=internal&tab=aristoteles`;
    navigator.clipboard.writeText(url);
    setHasCopiedLink(true);
    setTimeout(() => setHasCopiedLink(false), 2500);
  };

  const handleCopyVotes = () => {
    const summary = [
      '🏛️ VOTO PROPUESTA ARISTOTÉLICA — AGROTECH HQ',
      `1. Ruta Naming: ${votes.namingRoute || 'Pendiente'}`,
      `2. Gancho Cliente Cero: ${votes.clienteCeroHook || 'Pendiente'}`,
      `3. Dirección Visual: ${votes.visualDirection || 'Pendiente'}`,
      `4. Rol Conceptual Sensores: ${votes.sensorConcept || 'Pendiente'}`,
      `5. Ubicación X Keyline: ${votes.keylinePlacement || 'Pendiente'}`
    ].join('\n');
    navigator.clipboard.writeText(summary);
    setHasCopiedVotes(true);
    setTimeout(() => setHasCopiedVotes(false), 2500);
  };

  const productsMapping = [
    {
      name: 'X AgroAlerta',
      phase: 'Fase 1 • Gancho PLG',
      element: 'fuego' as ElementKey,
      secondaryElement: 'aire' as ElementKey,
      role: 'Caballo de Troya (WhatsApp)',
      description: 'Alertas tempranas multi-elementales sin instalar apps: heladas katabáticas (Aire), ventanas 30-30-30 de incendio (Fuego) y anomalías hídricas.',
      price: '$0 Free ➔ $15–$45 USD/mes'
    },
    {
      name: 'X Incendios',
      phase: 'Fase 1 • Micro-SaaS',
      element: 'fuego' as ElementKey,
      role: 'Defensa & Simulación Térmica',
      description: 'Cálculo continuo de FWI, detección de viento Puelche, simulación de propagación y despacho preventivo para predios y forestales.',
      price: '$60–$120 USD/mes'
    },
    {
      name: 'X Agua & Riego',
      phase: 'Fase 1 • Micro-SaaS',
      element: 'agua' as ElementKey,
      role: 'Eficiencia Hídrica & Energética',
      description: 'Programación de riego con FAO-56 Penman-Monteith, control de tranques y optimización de tarifas eléctricas de bombeo.',
      price: '$45–$90 USD/mes'
    },
    {
      name: 'X Visión & Vuelo',
      phase: 'Fase 1 • Micro-SaaS',
      element: 'aire' as ElementKey,
      role: 'Observación Aérea & Microclima',
      description: 'Integración de vuelos de dron, cámaras y capas atmosféricas para detectar estrés en dosel, derivas y microclima de cuartel.',
      price: '$50–$110 USD/mes'
    },
    {
      name: 'X AgriTwin Maestro',
      phase: 'Fase 1 • Core 3D',
      element: 'tierra' as ElementKey,
      role: 'Orquestador Territorial 3D',
      description: 'Gemelo Digital predial con Calicata 1D (Campbell-Richards), flujo topográfico D8, sensores virtuales y escenarios What-If.',
      price: '$150–$350 USD/mes'
    },
    {
      name: 'Nodos KioT (Sensores)',
      phase: 'Fase 2 • Hardware JIT',
      element: 'eter' as ElementKey,
      role: 'La Quintaesencia Física',
      description: 'No compite con los 4 elementos: los percibe. Hardware LoRaWAN fabricado Just-In-Time solo para clientes ya retenidos en software.',
      price: 'Upgrade $220 USD/nodo'
    },
    {
      name: 'X Keyline & Rewild',
      phase: 'Fase 3 • Ecosistema',
      element: 'tierra' as ElementKey,
      role: 'Diseño Regenerativo Avanzado',
      description: 'El diseño permacultural y Keyline deja de ser la puerta de entrada comercial y pasa a ser un módulo premium de transformación a largo plazo.',
      price: 'Fase 3 / Proyecto'
    }
  ];

  const filteredProducts = productFilter === 'all'
    ? productsMapping
    : productsMapping.filter((p) => p.element === productFilter || p.secondaryElement === productFilter);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#091510] via-[#0B2519] to-[#1A140B] border border-amber-500/30 p-6 md:p-10 shadow-2xl overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                Propuesta Abierta • En Debate
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-xs font-mono">
                <HelpCircle className="w-3.5 h-3.5" />
                5 Preguntas Abiertas para Socios
              </span>
            </div>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-white transition-all cursor-pointer"
            >
              {hasCopiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-300" />}
              <span>{hasCopiedLink ? 'Enlace copiado' : 'Copiar enlace directo'}</span>
            </button>
          </div>

          <div className="space-y-2 max-w-4xl">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Reencuadre Aristotélico: <span className="text-amber-400">Los 4 Elementos + Quintaesencia</span>
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/80 font-serif leading-relaxed">
              Documento de trabajo para redefinir la identidad comercial de Fase 1: pasamos de posicionarnos como <em>"herramienta permacultural"</em> a un <strong>Sistema de Análisis y Respuesta del Entorno</strong> (Fuego, Aire, Agua, Tierra), integrando los sensores como la <strong>Quintaesencia (Éter)</strong> y abriendo la discusión sobre Naming, Diseño Visual y Cliente Cero.
            </p>
          </div>

          {/* Sub-navigation */}
          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
            {[
              { id: 'framework', label: '1. Marco Aristotélico', icon: <Compass className="w-3.5 h-3.5" /> },
              { id: 'products', label: '2. Productos Fase 1', icon: <Layers className="w-3.5 h-3.5" /> },
              { id: 'branding', label: '3. Rutas de Branding', icon: <BookOpen className="w-3.5 h-3.5" /> },
              { id: 'visual', label: '4. Diseño & Visual', icon: <Palette className="w-3.5 h-3.5" /> },
              { id: 'clientezero', label: '5. Ruta Cliente Cero', icon: <Target className="w-3.5 h-3.5" /> },
              { id: 'decisions', label: '6. Mesa de Decisiones', icon: <Scale className="w-3.5 h-3.5" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SubTab)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-amber-400 text-slate-950 shadow-lg'
                    : 'bg-white/5 text-emerald-100/80 hover:bg-white/15 border border-white/10'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TAB 1: MARCO ARISTOTÉLICO */}
      {activeTab === 'framework' && (
        <div className="space-y-8">
          {/* Pivot Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-slate-900/90 border border-rose-500/30 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold">Enfoque Anterior</span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30">Nicho limitado</span>
              </div>
              <h3 className="text-xl font-bold text-white">Permacultura & Diseño Keyline al frente</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Comunicar "permacultura" como puerta de entrada frena la venta en agricultura comercial convencional, exportadoras, forestales y comités APR, que lo perciben como un servicio ideológico o de nicho lento.
              </p>
              <div className="pt-2 text-xs text-rose-300/90 font-mono">
                ➔ Decisión propuesta: No eliminar Keyline, moverlo a <strong>Fase 3 (Ecosistema)</strong>.
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B2519] border border-emerald-500/40 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">Nuevo Enfoque Propuesto</span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Masivo & Urgente</span>
              </div>
              <h3 className="text-xl font-bold text-white">Análisis y Respuesta del Entorno (4 Elementos)</h3>
              <p className="text-sm text-emerald-100/80 leading-relaxed">
                Todo productor agrícola enfrenta cuatro fuerzas físicas concretas: <strong>Fuego</strong> (incendios/calor), <strong>Aire</strong> (heladas/viento), <strong>Agua</strong> (riego/escasez) y <strong>Tierra</strong> (suelo/erosión). Entendemos el entorno y gatillamos respuesta rápida.
              </p>
              <div className="pt-2 text-xs text-amber-300 font-mono">
                ➔ ¿Y los sensores? Resuelto con el 5.º elemento: <strong>La Quintaesencia (Éter)</strong>.
              </div>
            </div>
          </div>

          {/* Interactive 4 Elements + Quintessence Selector */}
          <div className="rounded-3xl bg-slate-950 border border-slate-800 p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-white">Mapa Elemental de Aristóteles aplicado a AgroTech</h3>
                <p className="text-xs text-slate-400">Haz clic en cada elemento para ver qué riesgos gestiona y qué productos de Fase 1 lo cubren.</p>
              </div>
              <span className="text-xs font-mono text-purple-300 bg-purple-950/50 border border-purple-500/30 px-3 py-1.5 rounded-lg">
                5.º Elemento = Capa de Percepción (Sensores + Satélites)
              </span>
            </div>

            {/* 5 Element Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {ELEMENTS.map((el) => {
                const isSelected = el.id === selectedElement;
                return (
                  <button
                    key={el.id}
                    onClick={() => setSelectedElement(el.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                      isSelected
                        ? `${el.bgClass} ${el.borderClass} ring-2 ring-white/20 shadow-lg`
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {el.icon}
                      {el.id === 'eter' && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">5.º</span>
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">{el.name}</div>
                      <div className="text-[11px] text-slate-400">{el.aristotleName}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Element Detail Panel */}
            <div className={`rounded-2xl border p-6 ${currentElement.bgClass} ${currentElement.borderClass} transition-all`}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {currentElement.icon}
                    <div>
                      <h4 className="text-2xl font-black text-white">{currentElement.name}</h4>
                      <span className="text-xs font-mono text-slate-300">{currentElement.aristotleName}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-200">{currentElement.qualities}</p>
                  <div className="p-3 rounded-xl bg-black/30 border border-white/10">
                    <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">Pregunta que responde en campo:</div>
                    <p className="text-xs italic text-amber-200">"{currentElement.fieldQuestion}"</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                    Riesgos & Recursos Gestionados
                  </div>
                  <ul className="space-y-2">
                    {currentElement.risksAndResources.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-2">
                      Motores Físicos
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentElement.physicsModels.map((m, idx) => (
                        <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-slate-200">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-2">
                      Productos Asociados
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentElement.fase1Products.map((p, idx) => (
                        <span key={idx} className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${currentElement.badgeClass}`}>
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTOS FASE 1 */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
            <div>
              <h3 className="text-lg font-bold text-white">Catálogo "X" bajo el Lente Elemental</h3>
              <p className="text-xs text-slate-400">Software primero (Fase 1) ➔ Sensores como Quintaesencia (Fase 2) ➔ Keyline/Permacultura (Fase 3).</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setProductFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${productFilter === 'all' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
              >
                Todos
              </button>
              {ELEMENTS.map((el) => (
                <button
                  key={el.id}
                  onClick={() => setProductFilter(el.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1.5 ${productFilter === el.id ? 'bg-white text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  <span>{el.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((prod) => {
              const elSpec = ELEMENTS.find((e) => e.id === prod.element)!;
              return (
                <div key={prod.name} className={`rounded-2xl border p-5 bg-slate-950 ${elSpec.borderClass} flex flex-col justify-between space-y-4`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                        {prod.phase}
                      </span>
                      <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${elSpec.badgeClass}`}>
                        {elSpec.name}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-white">{prod.name}</h4>
                      <div className="text-xs font-semibold text-amber-300">{prod.role}</div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{prod.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">Ticket ref:</span>
                    <span className="font-bold text-emerald-400 font-mono">{prod.price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: RUTAS DE BRANDING */}
      {activeTab === 'branding' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-amber-950/30 border border-amber-500/30 p-5 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-amber-300">Nota Legal sobre "Avatar (La Leyenda de Aang)"</h4>
              <p className="text-xs text-amber-100/80 leading-relaxed">
                La intuición conceptual es brillante: <strong>dominar y equilibrar los 4 elementos para proteger el territorio</strong> (nada que ver con los "monos azules" de Cameron). Sin embargo, la marca nominativa <em>"Avatar"</em> está fuertemente protegida en clases tecnológicas y de entretenimiento tanto por Paramount/Nickelodeon como por Disney/Lightstorm. La solución estratégica es <strong>capturar la narrativa de equilibrio elemental usando un nombre propio defendible</strong>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Ruta A: Aristotélica */}
            <div className="rounded-2xl bg-slate-950 border border-amber-500/40 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">Ruta A • Clásica</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">Recomendada B2B</span>
              </div>
              <h3 className="text-2xl font-black text-white">Aristotélica</h3>
              <p className="text-xs text-slate-300">
                Inspirada en la física y filosofía natural de Aristóteles. Posiciona el software como un instrumento de precisión científica y gobierno territorial.
              </p>
              <div className="space-y-2">
                <div className="text-xs font-bold text-white">Candidatos de Nombre:</div>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  <li>• <strong className="text-amber-300">ORGANON:</strong> Significa literalmente "Instrumento" en griego (obra lógica de Aristóteles).</li>
                  <li>• <strong className="text-amber-300">AETHER / AETHERIS:</strong> El 5.º elemento que conecta sensores, satélites y los 4 elementos.</li>
                  <li>• <strong className="text-amber-300">ARISTÓTELES:</strong> Homenaje directo (fuerte para la línea académica/B2G, algo largo para app de bolsillo).</li>
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-emerald-300">
                <strong>Pro:</strong> Alta autoridad científica, 0 conflicto legal con "Avatar", explica perfecto los sensores como Éter.
              </div>
            </div>

            {/* Ruta B: Elemental */}
            <div className="rounded-2xl bg-slate-950 border border-cyan-500/40 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Ruta B • Geométrica</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">SaaS Moderno</span>
              </div>
              <h3 className="text-2xl font-black text-white">Elemental / Cuadrante</h3>
              <p className="text-xs text-slate-300">
                Enfoque directo en la estructura de 4 dimensiones operativas. Fácil de recordar en campo y de graficar como un tablero de 4 cuadrantes.
              </p>
              <div className="space-y-2">
                <div className="text-xs font-bold text-white">Candidatos de Nombre:</div>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  <li>• <strong className="text-cyan-300">TETRA / TETRA4:</strong> Cuatro elementos en un solo núcleo operativo.</li>
                  <li>• <strong className="text-cyan-300">QUADRANT:</strong> Lectura de los 4 vectores de riesgo predial.</li>
                  <li>• <strong className="text-cyan-300">EQUILIBRIUM / NEXO:</strong> Evoca directamente el balance elemental tipo Aang sin usar la palabra Avatar.</li>
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-cyan-300">
                <strong>Pro:</strong> Muy limpio en UI, fácil de pronunciar por agricultores y técnicos agrícolas.
              </div>
            </div>

            {/* Ruta C: Descriptiva Chile */}
            <div className="rounded-2xl bg-slate-950 border border-emerald-500/40 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Ruta C • Pragmática</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Cero Fricción</span>
              </div>
              <h3 className="text-2xl font-black text-white">AgroTech "X" + Subtítulo Elemental</h3>
              <p className="text-xs text-slate-300">
                Mantener la arquitectura actual ("X AgroAlerta", "X Agua & Riego", "X Incendios", "X AgriTwin") y usar los 4 elementos como <strong>sistema visual y narrativo</strong> en la web y pitch.
              </p>
              <div className="space-y-2">
                <div className="text-xs font-bold text-white">Cómo opera:</div>
                <ul className="text-xs text-slate-300 space-y-1.5">
                  <li>• No obliga a re-bautizar toda la empresa antes de venderle al Cliente Cero.</li>
                  <li>• El concepto Aristotélico vive en el lema: <em>"Inteligencia sobre Fuego, Aire, Agua y Tierra"</em>.</li>
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-800 text-[11px] text-emerald-300">
                <strong>Pro:</strong> Velocidad de salida al mercado (0 días de retraso por registro de marca).
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DISEÑO & VISUAL */}
      {activeTab === 'visual' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 space-y-4">
              <span className="text-xs font-mono text-amber-400 uppercase font-bold">Dirección Visual A</span>
              <h3 className="text-xl font-black text-white">Instrumento Científico (Sobrio / Campo)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Alineada con el Motor Visual AgriTwin (paletas científicas de Fabio Crameri, fondos de pizarra/grafito o blanco de alto contraste 7:1). Los 4 elementos aparecen como <strong>indicadores funcionales de estado</strong>, nunca como adornos de neón.
              </p>
              <div className="flex gap-2 pt-2">
                <div className="w-10 h-10 rounded-lg bg-[#D9531E] border border-white/20" title="Fuego (Térmico)" />
                <div className="w-10 h-10 rounded-lg bg-[#38BDF8] border border-white/20" title="Aire (Atmósfera)" />
                <div className="w-10 h-10 rounded-lg bg-[#0284C7] border border-white/20" title="Agua (Hídrico)" />
                <div className="w-10 h-10 rounded-lg bg-[#92400E] border border-white/20" title="Tierra (Suelo)" />
                <div className="w-10 h-10 rounded-lg bg-[#7C3AED] border border-white/20" title="Éter (Sensores)" />
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 space-y-4">
              <span className="text-xs font-mono text-emerald-400 uppercase font-bold">Dirección Visual B</span>
              <h3 className="text-xl font-black text-white">Atlas Elemental (Editorial / Pitch)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Ideal para la web comercial y presentaciones a inversionistas: combina geometría clásica (los 4 triángulos aristotélicos + círculo central del Éter) con fotografía real de campo chileno y tarjetas de alerta WhatsApp.
              </p>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <strong>Pregunta abierta de diseño:</strong> ¿El logotipo del producto principal debe mostrar los 4 elementos unidos en un símbolo geométrico (estilo cuadrante/esfera) o mantener un isotipo minimalista técnico?
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              Espectro de Tono de Voz (Pregunta Abierta)
            </h4>
            <p className="text-xs text-slate-300">
              Un agricultor en Curicó leyendo WhatsApp a las 05:30 AM necesita lenguaje directo (<em>"Helada probable -1.8°C en sector bajo"</em>), mientras que un gerente de exportadora o CORFO valora el respaldo físico (<em>"Balance FAO-56 + Modelo Katabático"</em>). ¿Mantenemos doble capa: simple en AgroAlerta, técnico en AgriTwin?
            </p>
          </div>
        </div>
      )}

      {/* TAB 5: RUTA CLIENTE CERO */}
      {activeTab === 'clientezero' && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-slate-950 border border-emerald-500/30 p-6 md:p-8 space-y-6">
            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase font-bold">Estrategia de Adquisición Sin Hardware</span>
              <h3 className="text-2xl font-black text-white mt-1">El Camino del Cliente Cero a través de los Elementos</h3>
              <p className="text-xs text-slate-400 mt-1">Cómo cerramos el primer cliente real en 14 días sin fabricar ni instalar un solo sensor físico.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  step: 'Paso 1 • Gancho',
                  title: 'Entra por un dolor agudo (Aire o Fuego)',
                  desc: 'Productor de cerezos en Curicó o viña en Maule recibe X AgroAlerta por WhatsApp gratis: alerta de helada nocturna o ventana de incendio 30-30-30.',
                  badge: 'CAC ~$18 USD'
                },
                {
                  step: 'Paso 2 • Conversión',
                  title: 'Activa Agua & Riego (Fase 1)',
                  desc: 'Al validar que la alerta le salvó fruta o tiempo, activa la programación de riego FAO-56 y optimización eléctrica por $45 USD/mes.',
                  badge: 'Payback < 30 días'
                },
                {
                  step: 'Paso 3 • Consolidación',
                  title: 'Pasa a Tierra (AgriTwin Maestro)',
                  desc: 'Integra sus cuarteles en el Gemelo Digital 3D para trazabilidad EUDR, calicatas virtuales y control completo de los 4 elementos.',
                  badge: 'ARPU $150–$350/mes'
                },
                {
                  step: 'Paso 4 • Quintaesencia',
                  title: 'Upgrade a Hardware KioT (Fase 2)',
                  desc: 'Recién cuando el cliente ya paga software y pide mayor precisión local, instalamos nodos KioT LoRaWAN fabricados Just-In-Time.',
                  badge: 'Margen HW 58%'
                }
              ].map((item, i) => (
                <div key={i} className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono font-bold text-amber-400">{item.step}</div>
                    <h4 className="text-base font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {item.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: MESA DE DECISIONES */}
      {activeTab === 'decisions' && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-slate-950 border border-amber-500/30 p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black text-white">Mesa de Decisiones Abiertas (Votación Socios)</h3>
                <p className="text-xs text-slate-400">Selecciona tu postura en cada pregunta abierta. Se guarda localmente y puedes copiar el resumen para discutirlo.</p>
              </div>
              <button
                onClick={handleCopyVotes}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer"
              >
                {hasCopiedVotes ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{hasCopiedVotes ? 'Resumen copiado' : 'Copiar mis votos para WhatsApp'}</span>
              </button>
            </div>

            <div className="space-y-5">
              {[
                {
                  key: 'namingRoute' as keyof DecisionVote,
                  question: '1. ¿Qué ruta de Naming adoptamos para el sistema de análisis del entorno?',
                  options: [
                    'Ruta Aristotélica (Organon / Aetheris / Aristóteles)',
                    'Ruta Elemental (Tetra / Quadrant / Equilibrium)',
                    'Mantener prefijo "X" + narrativa elemental'
                  ]
                },
                {
                  key: 'clienteCeroHook' as keyof DecisionVote,
                  question: '2. ¿Cuál debe ser el elemento gancho principal para cerrar al Cliente Cero en Q4 2026–Q1 2027?',
                  options: [
                    'Fuego (Incendios / Puelche 30-30-30 en verano)',
                    'Agua (Riego FAO-56 / ahorro eléctrico)',
                    'Aire (Heladas katabáticas en frutales)'
                  ]
                },
                {
                  key: 'visualDirection' as keyof DecisionVote,
                  question: '3. ¿Qué dirección visual priorizamos para la interfaz y marca?',
                  options: [
                    'A: Instrumento Científico (Sobrio, Crameri, alto contraste)',
                    'B: Atlas Elemental (Geometría clásica de los 4 elementos)',
                    'Híbrido: Atlas en Web/Pitch + Instrumento en App'
                  ]
                },
                {
                  key: 'sensorConcept' as keyof DecisionVote,
                  question: '4. ¿Cómo encajamos conceptualmente los sensores IoT (Fase 2) dentro del modelo?',
                  options: [
                    'Como la Quintaesencia / Éter (el 5.º elemento que percibe los otros 4)',
                    'Separado como "Infraestructura KioT" sin forzar la metáfora'
                  ]
                },
                {
                  key: 'keylinePlacement' as keyof DecisionVote,
                  question: '5. ¿Confirmamos mover Permacultura / X Keyline fuera de la portada comercial?',
                  options: [
                    'Sí, mover a Fase 3 (Ecosistema) y enfocar Fase 1 en Riesgos y Recursos',
                    'Mantener mención visible en Fase 1 para proyectos regenerativos'
                  ]
                }
              ].map((item) => (
                <div key={item.key} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3">
                  <div className="text-sm font-bold text-white">{item.question}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {item.options.map((opt) => {
                      const active = votes[item.key] === opt;
                      return (
                        <button
                          key={opt}
                          onClick={() => setVotes((prev) => ({ ...prev, [item.key]: opt }))}
                          className={`p-3 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                              : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span>{opt}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
