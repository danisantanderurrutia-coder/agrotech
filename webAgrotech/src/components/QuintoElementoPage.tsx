import React, { useState } from 'react';
import {
  Droplets, Flame, Wind, Mountain, ArrowLeft, ExternalLink,
  ShieldCheck, Globe, ArrowRight,
  Cpu, Sparkles, BookOpen, Users, Building2, Sprout,
  Waves, Lock
} from 'lucide-react';
import { QuintoElementoMorphIcon } from './QuintoElementoMorphIcon';

interface QuintoElementoPageProps {
  onNavigate: (viewId: string, subTab?: string) => void;
}

type ElementKey = 'agua' | 'fuego' | 'aire' | 'tierra';

const FIVE_E_TEST_URL = 'https://danisantanderurrutia-coder.github.io/5E-Test/';

const ELEMENTS_DATA: Record<
  ElementKey,
  {
    name: string;
    subtitle: string;
    color: string;
    border: string;
    bg: string;
    badge: string;
    icon: React.FC<{ className?: string }>;
    physics: string;
    whatIf: string;
    metrics: string;
  }
> = {
  agua: {
    name: 'Agua',
    subtitle: 'Escorrentía D8, Crecidas & Keyline',
    color: 'text-cyan-300',
    border: 'border-cyan-500/40',
    bg: 'bg-cyan-500/10',
    badge: 'Hidrología de Cuenca',
    icon: Droplets,
    physics:
      'Balance hídrico acoplado a curvas IDF, condición antecedente SCS-CN (AMC I–III), acumulación D8 y tránsito Saint-Venant con sumidero Keyline y gradiente Clausius-Clapeyron (+isoterma 0 °C).',
    whatIf:
      'Simula reducción de caudal pico y recarga estacional mediante tranques colectores, zanjas de infiltración y subsolado Yeomans a escala de cuenca.',
    metrics: 'Río Longaví (Quiriquina): NSE 0.9986 · KGE 0.983 · Klemeš Split-Sample DGA',
  },
  fuego: {
    name: 'Fuego',
    subtitle: 'Pirodinámica WUI & Salto de Pavesas',
    color: 'text-amber-300',
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    badge: 'Riesgo Pirogénico',
    icon: Flame,
    physics:
      'Velocidad de propagación Byram–Albini forzada por ráfagas Puelche ESE, humedad relativa, combustible forestal (pino/eucalipto vs. esclerófilo) y probabilidad estocástica de pavesas en interfaz urbano-rural (WUI).',
    whatIf:
      'Evalúa la efectividad de fajas cortafuego WUI (45 m), silvopastoreo regenerativo y discontinuidades verdes sobre la retención del frente térmico.',
    metrics: 'Hindcast Bullileo CONAF: Jaccard IoU 0.7427 · Sørensen–Dice 0.8524',
  },
  aire: {
    name: 'Aire',
    subtitle: 'Viento Sinóptico, Heladas Katabáticas & VPD',
    color: 'text-sky-300',
    border: 'border-sky-500/40',
    bg: 'bg-sky-500/10',
    badge: 'Microclima & Frontera',
    icon: Wind,
    physics:
      'Flujo katabático nocturno por drenaje de vaguadas (HAND), balance radiativo neto de onda larga Stefan–Boltzmann, déficit de presión de vapor (VPD) y advección convectiva de ráfagas Puelche.',
    whatIf:
      'Cuantifica mitigación térmica (+°C en brote crítico) mediante cortinas rompeviento, cobertura vegetal (mulch) y diseño topográfico de drenaje de aire frío.',
    metrics: 'Helada Longaví (Agromet/INIA): RMSE 0.197 °C · Brier Score 0.1025',
  },
  tierra: {
    name: 'Tierra',
    subtitle: 'Suelo Profundo MONICA + Remoción en Masa',
    color: 'text-emerald-300',
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/10',
    badge: 'Geotecnia & Suelo 1D',
    icon: Mountain,
    physics:
      'Estratificación hidro-térmica del suelo (calicata 0–150 cm Richards/MONICA), índices espectrales Sentinel-2, susceptibilidad de talud infinito (Factor de Seguridad FS) y corredores ecológicos.',
    whatIf:
      'Compara suelo desnudo compactado frente a cubiertas regenerativas PRV, retención de humedad en zona radicular y estabilización de laderas críticas.',
    metrics: 'Archivo ERA5-Land 2 años (2023–2024): r = 0.949 humedad radicular · r = 0.971 térmica profunda',
  },
};

export const QuintoElementoPage: React.FC<QuintoElementoPageProps> = ({ onNavigate }) => {
  const [activeElement, setActiveElement] = useState<ElementKey>('agua');
  const selected = ELEMENTS_DATA[activeElement];
  const SelectedIcon = selected.icon;

  return (
    <div className="min-h-screen bg-[#07111B] text-slate-100 pb-20 animate-fadeIn">
      {/* HERO PRODUCTO 5°E */}
      <section className="relative overflow-hidden border-b border-cyan-500/20 bg-gradient-to-b from-[#081A24] via-[#07131D] to-[#07111B]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-16 space-y-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => onNavigate('landing')}
              className="inline-flex items-center gap-2 font-mono font-bold text-xs text-cyan-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a AgroTech Chile</span>
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/35 text-amber-300 font-mono text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EX-xVISORSATELITAL · NAMING OFICIAL: 5°E (QUINTO ELEMENTO)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              {/* Emblema animado mostrando los candidatos de logo mientras se define */}
              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-cyan-500/30 inline-block">
                <QuintoElementoMorphIcon
                  size="lg"
                  variant="dark"
                  showWordmark
                  showStatusPill
                  interactive
                />
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Inteligencia Territorial de Cuenca{' '}
                <span className="text-cyan-400">en 4 Elementos + 1° Computacional</span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg font-serif leading-relaxed max-w-2xl">
                <strong className="text-white">5°E (Quinto Elemento)</strong> separa el análisis satelital multiamenaza
                de cuenca (<strong>122.070 ha en malla H3</strong>) de la operación diaria intrapredial
                (<strong>xGemeloDigital</strong>). Unifica física de fluidos, fuego, atmósfera y suelo con
                simulación What-If de intervenciones humanas y gobernanza de bienes comunes.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={FIVE_E_TEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs sm:text-sm font-extrabold transition-all shadow-lg shadow-cyan-500/25"
                >
                  <Globe className="w-4 h-4" />
                  <span>Probar Demo Pública (5E-Test)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={() => onNavigate('vault', 'vault')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-mono text-xs sm:text-sm font-bold transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Ver Papers & Bóveda Q1</span>
                </button>

                <button
                  onClick={() => onNavigate('agritwin')}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold transition-colors"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Ver Gemelo Predial 3D</span>
                </button>
              </div>
            </div>

            {/* Tarjeta lateral: Estado de Producto + Propiedad IP */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-[#0B1722] border border-cyan-500/30 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <QuintoElementoMorphIcon size="sm" variant="dark" />
                    <div>
                      <span className="text-xs font-mono font-bold text-white block">FICHA TÉCNICA 5°E</span>
                      <span className="text-[10px] font-mono text-amber-300">Identidad gráfica en definición (6 candidatos activos)</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold">
                    FASE 1 · SAAS
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ESCALA TERRITORIAL</span>
                    <strong className="text-cyan-300 text-sm">122.070 ha</strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">H3 N1–N4 → Submétrico</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">CASOS EMPÍRICOS</span>
                    <strong className="text-emerald-300 text-sm">Klemeš / CONAF</strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">DGA · Sentinel-1/2 · ERA5</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">PUERTO CORE PRIVADO</span>
                    <strong className="text-white text-sm">:7778 Autónomo</strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Contratos ↔ :7777</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">DEMO SEGURA WEB</span>
                    <strong className="text-amber-300 text-sm">5E-Test Pública</strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Sin exponer js/engines/</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-2.5 text-xs">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-slate-300 leading-relaxed">
                    <strong>Sandbox 5E-Test:</strong> replica la interfaz de cuenca Maule Sur con escenarios
                    precalculados, 25 figuras y 3 papers; los motores numéricos y la creación de predios residen
                    exclusivamente en la instancia privada de cliente/equipo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORADOR INTERACTIVO DE LOS 4 ELEMENTOS + EL 5° */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
              ARQUITECTURA BIOFÍSICA ACOPLADA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Los 4 Elementos Físicos + El 5° Elemento de Gobernanza
            </h2>
            <p className="text-sm text-slate-400 font-serif">
              Selecciona cada elemento para inspeccionar las ecuaciones físicas, las palancas What-If en terreno y su
              respaldo empírico.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(ELEMENTS_DATA) as ElementKey[]).map((key) => {
              const item = ELEMENTS_DATA[key];
              const Icon = item.icon;
              const active = activeElement === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveElement(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold border transition-all ${
                    active
                      ? `${item.bg} ${item.border} ${item.color} shadow-md`
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`p-6 sm:p-8 rounded-3xl bg-[#0B1722] border ${selected.border} grid grid-cols-1 lg:grid-cols-12 gap-6`}>
          <div className="lg:col-span-5 space-y-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${selected.bg} border ${selected.border} ${selected.color} text-xs font-mono font-bold`}>
              <SelectedIcon className="w-3.5 h-3.5" />
              <span>{selected.badge}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {selected.name}: <span className={selected.color}>{selected.subtitle}</span>
            </h3>
            <p className="text-sm text-slate-300 font-serif leading-relaxed">{selected.physics}</p>
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 font-mono text-xs text-slate-200 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{selected.metrics}</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
                PALANCA WHAT-IF (MANEJO HUMANO)
              </span>
              <h4 className="font-bold text-white text-base">Operadores de Intervención Agroecológica</h4>
              <p className="text-xs text-slate-300 font-serif leading-relaxed">{selected.whatIf}</p>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/60 to-cyan-950/40 border border-emerald-500/35 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                  EL 5° ELEMENTO
                </span>
                <QuintoElementoMorphIcon size="xs" variant="dark" />
              </div>
              <h4 className="font-bold text-white text-base">Síntesis Territorial + Bienes Comunes</h4>
              <p className="text-xs text-slate-300 font-serif leading-relaxed">
                Supera visores macro pasivos (tipo DestinE a 9 km) traduciendo acuerdos vecinales tipo{' '}
                <strong>Elinor Ostrom</strong> —cortafuegos compartidos, drenajes y tranques colectivos— en condiciones
                de borde matemáticas en tiempo real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ESCALAMIENTO MULTIESCALA Y SEGMENTOS B2B / B2G */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#0B1722] border border-slate-800 space-y-2">
            <span className="text-[11px] font-mono font-bold text-cyan-400">01 · MACRO CUENCA (H3)</span>
            <h3 className="text-lg font-bold text-white">Detección Satelital & Celdas H3</h3>
            <p className="text-xs text-slate-400 font-serif leading-relaxed">
              Grilla hexagonal adaptativa en 122.070 ha con forzantes ERA5, DGA, MODIS/Sentinel-2 y radar SAR para
              identificar cabeceras críticas, riesgo de crecida y corredores de viento.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#0B1722] border border-slate-800 space-y-2">
            <span className="text-[11px] font-mono font-bold text-amber-400">02 · MESO VALLE (TRANSECTOS C2)</span>
            <h3 className="text-lg font-bold text-white">Frentes de Avance & Acuerdos</h3>
            <p className="text-xs text-slate-400 font-serif leading-relaxed">
              Vectores animados de viento Puelche, olas de inundación y líneas de defensa compartidas entre predios
              colindantes, Juntas de Vigilancia y APR.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#0B1722] border border-emerald-500/35 space-y-2">
            <span className="text-[11px] font-mono font-bold text-emerald-400">03 · MICRO PREDIO (AGRI-TWIN 3D)</span>
            <h3 className="text-lg font-bold text-white">Conexión Limpia por Contratos</h3>
            <p className="text-xs text-slate-400 font-serif leading-relaxed">
              <strong className="text-white">5°E (:7778)</strong> entrega condiciones de borde auditadas al Gemelo
              Digital 3D <strong className="text-white">xGemeloDigital (:7777)</strong> sin mezclar operación de
              cultivos/ganado con inteligencia satelital territorial.
            </p>
          </div>
        </div>

        {/* Quién contrata 5°E */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B1722] border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                APLICACIÓN EN TERRENO
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-1">¿Quién utiliza 5°E Quinto Elemento?</h3>
            </div>
            <a
              href="https://wa.me/56976696142?text=Hola%20AgroTech,%20quiero%20coordinar%20una%20demo%20de%205E%20Quinto%20Elemento"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-colors"
            >
              <span>Solicitar Piloto Territorial</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <Waves className="w-5 h-5 text-cyan-400" />
              <h4 className="font-bold text-white text-sm">Juntas de Vigilancia & APR</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Balance de subcuencas, alerta temprana de crecidas y planificación de obras de recarga e infiltración.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <Building2 className="w-5 h-5 text-amber-400" />
              <h4 className="font-bold text-white text-sm">Municipios & SENAPRED</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Priorización de cortafuegos WUI, evacuación por remoción en masa y estrés térmico periurbano.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-white text-sm">Agroexportadoras & EUDR</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Riesgo climático de suministro por valle, trazabilidad cero deforestación y auditoría hídrica de proveedores.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <Users className="w-5 h-5 text-sky-400" />
              <h4 className="font-bold text-white text-sm">Cooperativas & Parral Lab</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Evaluación colectiva de obras Keyline y postulación conjunta a fondos CNR / CORFO con evidencia biofísica.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
