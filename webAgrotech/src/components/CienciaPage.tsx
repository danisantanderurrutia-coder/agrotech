import React from 'react';
import { BookOpen, ExternalLink, ShieldCheck, Satellite, Cpu, ArrowLeft } from 'lucide-react';

interface CienciaPageProps {
  onNavigate?: (viewId: string, subTab?: string) => void;
}

const SERIE_5E_PAPERS = [
  {
    tag: 'SERIE 5E · PAPER 1',
    icon: '🌐',
    title: '5E Quinto Elemento: Arquitectura Satelital y Biofísica de Cuenca',
    summary:
      'Motor biofísico de paisaje sobre malla geodésica H3, cuantificación de incertidumbre epistémica GUM/Klemeš y validación territorial multiescala.',
    href: './docs/PAPER_1_5E_QUINTO_ELEMENTO_IMPRIMIBLE.html',
    cta: 'Leer Paper 1 (5E)',
    border: 'border-sky-500/35 hover:border-sky-400',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    btn: 'bg-sky-600 hover:bg-sky-500'
  },
  {
    tag: 'SERIE 5E · PAPER 2',
    icon: '🔥',
    title: 'Riesgo 1 · Hindcast Real de Megaincendios (Santa Juana & Viña)',
    summary:
      'Validación ciega contra dNBR Sentinel-2: propagación física Rothermel, piro-vórtice WUI y salto balístico de pavesas Albini-Byram.',
    href: './docs/INFORME_HINDCAST_REAL_IMPRIMIBLE.html',
    cta: 'Leer Paper 2 (Incendios)',
    border: 'border-rose-500/35 hover:border-rose-400',
    badge: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    btn: 'bg-rose-700 hover:bg-rose-600'
  },
  {
    tag: 'SERIE 5E · PAPER 3',
    icon: '🌊',
    title: 'Riesgo 2 · Hindcast Real de Megainundaciones (Ríos Atmosféricos)',
    summary:
      'Eventos 2023 en Licantén, Longaví y Ancoa: hidrodinámica HAND/Saint-Venant 2D, Clausius-Clapeyron y contraste Sentinel-1 SAR + DGA.',
    href: './docs/INFORME_HINDCAST_REAL_INUNDACIONES_IMPRIMIBLE.html',
    cta: 'Leer Paper 3 (Inundaciones)',
    border: 'border-cyan-500/35 hover:border-cyan-400',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    btn: 'bg-cyan-700 hover:bg-cyan-600'
  },
  {
    tag: 'SERIE 5E · PAPER 4',
    icon: '❄️',
    title: 'Riesgo 3 · Heladas Radiativo-Catabáticas & Balance Energético H3',
    summary:
      'Acoplamiento ET FAO-56/pyTSEB, inercia térmica, Stefan-Boltzmann + catabático H3 y Tw Stull. Skill +58,2 % RMSE en Maule Sur.',
    href: './docs/INFORME_HINDCAST_REAL_HELADAS_IMPRIMIBLE.html',
    cta: 'Leer Paper 4 (Heladas)',
    border: 'border-indigo-500/35 hover:border-indigo-400',
    badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
    btn: 'bg-indigo-600 hover:bg-indigo-500'
  }
];

export const CienciaPage: React.FC<CienciaPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 space-y-10 animate-fadeIn">
      {/* Cabecera limpia de Ciencia */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald-900/15 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/50 font-mono text-[11px] font-bold">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>CIENCIA ABIERTA &amp; EVIDENCIA TERRITORIAL</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-agri-text tracking-tight">
            Ciencia AgroTech
          </h1>
          <p className="text-sm sm:text-base text-agri-muted leading-relaxed">
            Monografías científicas y validaciones históricas (<em>hindcasts</em>) que respaldan nuestros modelos de cuenca y predio con física explícita y cota de incertidumbre verificable.
          </p>
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-emerald-900/15 hover:border-emerald-700/40 text-agri-text text-xs font-bold transition-all w-fit cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Inicio</span>
          </button>
        )}
      </div>

      {/* Bloque Principal: Monografías & Hindcasts */}
      <section className="space-y-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-950 via-[#0B1726] to-[#0A1624] text-white border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h2 className="font-extrabold text-lg text-white font-mono tracking-tight">
              Serie 5E Quinto Elemento · Paisaje, Cuenca &amp; Riesgos Climáticos
            </h2>
            <p className="text-xs text-slate-400">
              Validación satelital y física de eventos extremos reales en Chile Central y Sur.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 w-fit font-bold">
            Publicaciones Abiertas · PDF / Web
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERIE_5E_PAPERS.map((p) => (
            <article
              key={p.tag}
              className={`p-4 rounded-xl bg-[#0F2236] border ${p.border} transition-all flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${p.badge}`}>
                    {p.tag}
                  </span>
                  <span className="text-sm">{p.icon}</span>
                </div>
                <h3 className="font-bold text-xs text-white leading-snug">{p.title}</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed">{p.summary}</p>
              </div>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2 rounded-lg ${p.btn} text-white font-mono text-[11px] font-bold text-center transition-all flex items-center justify-center gap-1.5`}
              >
                <span>{p.cta}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </article>
          ))}
        </div>

        {/* Serie Predial: xGemeloDigital */}
        <div className="pt-2 space-y-3">
          <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block font-bold">
            SERIE PREDIAL · xGEMELODIGITAL 3D &amp; CONTINUO PLANTA–SUELO (SPAC)
          </span>
          <div className="p-5 rounded-xl bg-[#0F2236] border border-emerald-500/40 hover:border-emerald-400 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-400/35">
                  SERIE PREDIAL · PAPER 1 (v2.0)
                </span>
                <span className="text-[10px] font-mono text-amber-300 font-bold">
                  18 ESPECIES · HIDROLOGÍA 1D &amp; BALANCE ENERGÉTICO
                </span>
              </div>
              <h3 className="font-bold text-sm text-white">
                xGemeloDigital: Gemelo Digital Operativo 3D y Continuo Planta–Suelo (SPAC-Arquetipo)
              </h3>
              <p className="text-[11.5px] text-slate-300 leading-relaxed max-w-3xl">
                Formulación biofísica a escala predial: balance hídrico 0–150 cm, radiación neta, flujo de savia, asimilación de telemetría en terreno con control de deriva y métricas auditables.
              </p>
            </div>
            <a
              href="./docs/PAPER_1_PREDIAL_XGEMELODIGITAL_IMPRIMIBLE.html"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-[11px] font-bold text-center transition-all flex items-center justify-center gap-1.5"
            >
              <span>Leer Paper Predial (v2.0)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Honestidad Epistemológica Pública (3 pilares) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Sonda Física en Terreno</span>
          </div>
          <p className="text-xs text-agri-muted leading-relaxed">
            Medición directa in situ con marca de tiempo, calibración y detección automática de deriva antes de alimentar cualquier balance.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-sky-800">
            <Satellite className="w-4 h-4 text-sky-600" />
            <span>Observación Satelital</span>
          </div>
          <p className="text-xs text-agri-muted leading-relaxed">
            Escenas ópticas y radar (Sentinel-2 / Sentinel-1 / DEM) con máscara de nubes explícita y trazabilidad de fecha real de pasada.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-emerald-900/10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-800">
            <Cpu className="w-4 h-4 text-amber-600" />
            <span>Simulación Física (±error)</span>
          </div>
          <p className="text-xs text-agri-muted leading-relaxed">
            Ecuaciones deterministas declaradas siempre con su banda de incertidumbre — nunca promedios opacos disfrazados de certeza.
          </p>
        </div>
      </section>
    </div>
  );
};
