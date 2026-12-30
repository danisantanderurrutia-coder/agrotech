import React, { useState } from 'react';
import { 
  Layers, Satellite, Cpu, MessageSquare, ArrowRight, CheckCircle2, 
  Building2, ShieldAlert, Sparkles, Droplets, Flame, Globe2, 
  TreePine, FileText, Check, ChevronRight, Share2, Compass, Zap
} from 'lucide-react';

interface BlackBoxAndSolutionsProps {
  onOpenPitchDeck: () => void;
  onNavigate: (viewId: string) => void;
}

export const BlackBoxAndSolutionsSection: React.FC<BlackBoxAndSolutionsProps> = ({ 
  onOpenPitchDeck, 
  onNavigate 
}) => {
  const [activeProfile, setActiveProfile] = useState<'small' | 'enterprise' | 'gov' | 'regen'>('small');

  const profiles = [
    {
      id: 'small' as const,
      label: 'Pequeños Agricultores & Huertos',
      tag: 'AGRICULTURA FAMILIAR Y PARCELEROS',
      tagColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      headline: 'Alertas en tu celular, cuidado del agua y autonomía sin gastar en equipos',
      subheadline: 'Recibe avisos claros de heladas, viento Puelche y riego directamente por WhatsApp, más guías prácticas para cuidar tu suelo y cosechar agua.',
      dashboardPreview: {
        title: 'xAgroAlerta · WhatsApp 60s',
        metric1Label: 'ALERTA DE HELADA',
        metric1Val: 'Aviso 4 horas antes',
        metric2Label: 'HUMEDAD DEL SUELO',
        metric2Val: 'Óptima (sin riego hoy)',
        metric3Label: 'VENTANA DE TRABAJO',
        metric3Val: 'Apta para aplicar',
        outputChannel: 'WhatsApp Directo + Ficha Simple del Predio'
      },
      deliverable: 'Entrada gratuita en 60 segundos para proteger tu cosecha y decidir cuándo regar sin comprar sensores.',
      ctaText: 'Activar xAgroAlerta Gratis',
      ctaAction: () => window.open('https://wa.me/56976696142?text=Hola%20AgroTech,%20quiero%20activar%20xAgroAlerta%20para%20mi%20campo', '_blank')
    },
    {
      id: 'enterprise' as const,
      label: 'Empresas Productoras (>50 ha)',
      tag: 'CAMPOS, FRUTALES Y VIÑEDOS',
      tagColor: 'bg-amber-100 text-amber-900 border-amber-300',
      headline: 'Control diario de tu campo en 3D, ahorro de riego y trazabilidad',
      subheadline: 'Ordena cultivos, ganado, energía, riego y salud del suelo (0–90 cm) en AgriTwin, y genera tu Pasaporte Verde para vender con respaldo ambiental.',
      dashboardPreview: {
        title: 'AgriTwin 3D · Gestión del Predio',
        metric1Label: 'ESTADO DEL SUELO',
        metric1Val: '3 capas (0–90 cm)',
        metric2Label: 'ENERGÍA DE BOMBEO',
        metric2Val: 'Hasta -32% consumo',
        metric3Label: 'TRAZABILIDAD',
        metric3Val: 'Pasaporte Verde EUDR',
        outputChannel: 'Panel 3D AgriTwin + Reportes en 1 clic'
      },
      deliverable: 'Una sola consola para administrar cuarteles, programar riego, conectar tus cámaras o drones y respaldar tu producción.',
      ctaText: 'Explorar AgriTwin 3D',
      ctaAction: () => onNavigate('agritwin')
    },
    {
      id: 'gov' as const,
      label: 'Municipios & Comunidades (APRs)',
      tag: 'CUENCAS Y GESTIÓN TERRITORIAL',
      tagColor: 'bg-blue-100 text-blue-900 border-blue-300',
      headline: 'Anticipa sequías, crecidas, heladas e incendios en toda la cuenca',
      subheadline: 'Con 5°E · Quinto Elemento los municipios, comités de agua potable rural (APRs) y comunidades ven el estado del agua, fuego, aire y suelo en un solo mapa.',
      dashboardPreview: {
        title: '5°E · Quinto Elemento',
        metric1Label: 'AGUA Y POZOS APR',
        metric1Val: 'Seguimiento de cuenca',
        metric2Label: 'RIESGO DE INCENDIO',
        metric2Val: 'Zonas críticas y viento',
        metric3Label: 'BOLETÍN SEMANAL',
        metric3Val: 'PDF listo en 1 clic',
        outputChannel: 'Visor 5°E + Boletín de Cuenca para Equipos'
      },
      deliverable: 'Información territorial clara para prevenir emergencias, proteger el agua rural y coordinar decisiones comunitarias.',
      ctaText: 'Explorar 5°E · Quinto Elemento',
      ctaAction: () => onNavigate('quinto-elemento')
    },
    {
      id: 'regen' as const,
      label: 'Regeneración & Cooperación',
      tag: 'DISEÑO PREDIAL Y ECOSISTEMAS',
      tagColor: 'bg-teal-100 text-teal-900 border-teal-300',
      headline: 'Diseña campos regenerativos y mide la recuperación del ecosistema',
      subheadline: 'Planifica cosecha de agua, curvas a desnivel (xKeyline) y bosques de alimentos, y documenta la recuperación de suelos y vegetación con evidencia abierta.',
      dashboardPreview: {
        title: 'xKeyline & xEcosystemMonitor',
        metric1Label: 'DISEÑO HIDROLÓGICO',
        metric1Val: 'Curvas y tranques',
        metric2Label: 'SALUD DEL SUELO',
        metric2Val: 'Humedad y carbono',
        metric3Label: 'EVIDENCIA ABIERTA',
        metric3Val: 'Mapas e informes',
        outputChannel: 'Planos Constructivos + Seguimiento Satelital'
      },
      deliverable: 'Herramientas accesibles para diseñar predios desde cero, restaurar ecosistemas y respaldar proyectos de impacto.',
      ctaText: 'Conocer Comunidad y Territorio',
      ctaAction: () => onNavigate('community')
    }
  ];

  const currentProfileData = profiles.find(p => p.id === activeProfile)!;

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-16">
      
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-amber-600 font-sans text-xs font-bold uppercase tracking-wider">
          PARA QUIÉN ES
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B2519] tracking-tight">
          Herramientas simples adaptadas a <br />
          <span className="bg-gradient-to-r from-emerald-700 via-teal-700 to-amber-600 bg-clip-text text-transparent">
            tu escala y tu realidad
          </span>
        </h2>
        <p className="text-slate-600 text-base font-serif">
          El mismo núcleo de simulación geoespacial se adapta al lenguaje de cada actor territorial, entregando exactamente las métricas que mueven su aguja económica o ambiental.
        </p>
      </div>

      {/* 4 PROFILES SELECTOR TABS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {profiles.map((p) => {
          const isActive = activeProfile === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setActiveProfile(p.id)}
              className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between space-y-2 ${
                isActive 
                  ? 'bg-[#0B2519] text-white border-emerald-500/50 shadow-lg ring-2 ring-emerald-500/30' 
                  : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
              }`}
            >
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full inline-block w-fit border ${
                isActive ? 'bg-emerald-900/80 text-emerald-300 border-emerald-500/40' : p.tagColor
              }`}>
                {p.tag}
              </span>
              <div className="font-bold text-sm sm:text-base">{p.label}</div>
            </button>
          );
        })}
      </div>

      {/* PROFILE DETAIL DISPLAY BOX */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left column: Story & Pitch */}
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${currentProfileData.tagColor}`}>
              {currentProfileData.tag}
            </span>
            
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {currentProfileData.headline}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 font-serif leading-relaxed">
              {currentProfileData.subheadline}
            </p>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1.5">
              <span className="text-xs font-mono font-bold text-emerald-900 uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Entregable Concreto de Decisión:
              </span>
              <p className="text-xs sm:text-sm text-emerald-950 font-serif">
                {currentProfileData.deliverable}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={currentProfileData.ctaAction}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-[#0B2519] font-bold text-sm shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>{currentProfileData.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right column: Simulated Dashboard Mockup */}
        <div className="lg:col-span-5 bg-[#071810] p-8 sm:p-10 text-white border-t lg:border-t-0 lg:border-l border-emerald-900/50 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-xs font-bold text-emerald-300">
                  {currentProfileData.dashboardPreview.title}
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-amber-400 border border-emerald-500/30">
                Ground-Truth Sim
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#0B2519] border border-emerald-800/60 space-y-0.5">
                <span className="text-[10px] font-mono text-emerald-300/70 block">
                  {currentProfileData.dashboardPreview.metric1Label}
                </span>
                <span className="text-sm font-bold text-white font-mono">
                  {currentProfileData.dashboardPreview.metric1Val}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#0B2519] border border-emerald-800/60 space-y-0.5">
                <span className="text-[10px] font-mono text-emerald-300/70 block">
                  {currentProfileData.dashboardPreview.metric2Label}
                </span>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  {currentProfileData.dashboardPreview.metric2Val}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#0B2519] border border-emerald-800/60 space-y-0.5">
                <span className="text-[10px] font-mono text-emerald-300/70 block">
                  {currentProfileData.dashboardPreview.metric3Label}
                </span>
                <span className="text-sm font-bold text-amber-400 font-mono">
                  {currentProfileData.dashboardPreview.metric3Val}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-emerald-900/60 text-xs font-mono text-emerald-200/80 flex items-center justify-between">
            <span>Canal:</span>
            <span className="text-white font-bold">{currentProfileData.dashboardPreview.outputChannel}</span>
          </div>
        </div>

      </div>

      {/* THE "BLACK BOX EXPLAINED" ARCHITECTURE SECTION */}
      <div className="bg-[#071810] rounded-3xl p-8 sm:p-12 border border-emerald-500/30 text-white space-y-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="text-amber-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            EL MOTOR DETRÁS DE LA CORTINA
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
            Cómo Transformamos Datos Complejos en <span className="text-amber-400">Decisiones en WhatsApp</span>
          </h3>
          <p className="text-emerald-100/80 text-sm sm:text-base font-serif leading-relaxed">
            No necesitas ser un meteorólogo ni un físico de suelos. Nuestro software absorbe terabytes de datos invisibles, ejecuta las ecuaciones biofísicas oficiales y te entrega la orden de riego o alerta en tu teléfono.
          </p>
        </div>

        {/* 3-STEP PIPELINE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          
          {/* Step 1 */}
          <div className="bg-[#0B2519] p-6 rounded-2xl border border-emerald-500/30 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>
              <h4 className="text-lg font-bold text-white">Ingesta Multi-Órbita & Microclima</h4>
              <p className="text-xs text-emerald-100/80 font-serif leading-relaxed">
                Sentinel-2 y Landsat fotografían el predio en infrarrojo cada 5 días. Acoplamos reanálisis climático horario ERA5-Land y modelos de elevación topográfica (DEM).
              </p>
            </div>
            <div className="pt-2 border-t border-emerald-900/60 font-mono text-[11px] text-amber-400">
              Datos Abiertos • 10m Resolución
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-[#0B2519] p-6 rounded-2xl border border-emerald-500/30 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>
              <h4 className="text-lg font-bold text-white">Motor Biofísico AgroTwin</h4>
              <p className="text-xs text-emerald-100/80 font-serif leading-relaxed">
                Calcula la evapotranspiración real con Penman-Monteith FAO-56 y simula el agua en 3 capas de suelo (0-20, 20-60, 60-100cm) acoplada al drenaje de aire frío.
              </p>
            </div>
            <div className="pt-2 border-t border-emerald-900/60 font-mono text-[11px] text-emerald-400">
              Ground-Truth Sim • FAO-56 ETo
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-[#0B2519] p-6 rounded-2xl border border-emerald-500/30 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>
              <h4 className="text-lg font-bold text-white">Acción Directa en WhatsApp</h4>
              <p className="text-xs text-emerald-100/80 font-serif leading-relaxed">
                El agricultor recibe un mensaje simple: "Regar 35 min hoy en Sector 2" o "Riesgo de helada de -1.5°C a las 05:30". Cuando enchufa sensores físicos, el gemelo se autocalibra a &gt;95%.
              </p>
            </div>
            <div className="pt-2 border-t border-emerald-900/60 font-mono text-[11px] text-amber-400">
              Acción Inmediata • Cero Fricción
            </div>
          </div>

        </div>

        {/* DATA FLYWHEEL FOOTNOTE */}
        <div className="pt-4 border-t border-emerald-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/80 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>El Flywheel: Simulación Satelital Hoy ➔ Calibración LoRaWAN en Terreno Mañana</span>
          </div>
          <button
            onClick={() => onNavigate('agritwin')}
            className="text-amber-400 hover:underline flex items-center gap-1 font-bold"
          >
            <span>Ver el Gemelo AgroTwin en Acción</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </section>
  );
};
