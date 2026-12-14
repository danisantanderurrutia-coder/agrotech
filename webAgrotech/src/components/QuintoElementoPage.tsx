import React, { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Activity, BookOpen, Building2, Cpu,
  Droplets, ExternalLink, Flame, Globe, Lock, Mountain,
  ShieldCheck, Sliders, Sparkles, Sprout, Users, Waves,
  Wind, X, ZoomIn
} from 'lucide-react';
import { QuintoElementoMorphIcon } from './QuintoElementoMorphIcon';
import { QUINTO_ELEMENTO_LOGO_CANDIDATES } from '../data/quintoElementoLogos';
import { resolveAsset } from '../utils/assets';

interface QuintoElementoPageProps {
  onNavigate?: (viewId: string, subTab?: string) => void;
}

const FIVE_E_TEST_URL = 'https://danisantanderurrutia-coder.github.io/5E-Test/';

type ElementKey = 'agua' | 'fuego' | 'aire' | 'tierra';
type LogoFamilyFilter = 'Todas' | '4+1 Elementos' | 'Topografía & H3' | 'Orbital & Precisión' | 'Gemelo 3D';

export const QuintoElementoPage: React.FC<QuintoElementoPageProps> = ({ onNavigate }) => {
  // Lightbox para capturas reales de cuenca y candidatos de logo
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; desc: string } | null>(null);

  // Selector de elemento físico para desglose técnico
  const [activeElement, setActiveElement] = useState<ElementKey>('fuego');

  // Filtro de familia para los 15 logos generados con Nano Banana
  const [logoFamily, setLogoFamily] = useState<LogoFamilyFilter>('Todas');

  // Simulador interactivo de intervenciones What-If en cuenca (concepto 4 Elementos + 5°)
  const [simWindKmh, setSimWindKmh] = useState<number>(38);
  const [simRainMmH, setSimRainMmH] = useState<number>(42);
  const [simFirebreakPct, setSimFirebreakPct] = useState<number>(65);
  const [simKeylineM3, setSimKeylineM3] = useState<number>(18500);

  const applyPreset = (preset: 'puelche' | 'crecida' | 'helada') => {
    if (preset === 'puelche') {
      setSimWindKmh(48);
      setSimRainMmH(0);
      setSimFirebreakPct(80);
      setSimKeylineM3(18500);
    } else if (preset === 'crecida') {
      setSimWindKmh(22);
      setSimRainMmH(78);
      setSimFirebreakPct(50);
      setSimKeylineM3(22000);
    } else {
      setSimWindKmh(6);
      setSimRainMmH(4);
      setSimFirebreakPct(40);
      setSimKeylineM3(14000);
    }
  };

  const simOutputs = useMemo(() => {
    // Estimación paramétrica ilustrativa inspirada en los operadores Byram-Albini WUI y Keyline D8
    const windFactor = Math.pow(Math.max(simWindKmh, 4), 1.35);
    const wuiWidthEquiv = 12 + (simFirebreakPct / 100) * 45;
    const spottingProb = Math.min(
      98,
      Math.max(4, Math.round((1 - Math.exp(-0.042 * (windFactor / wuiWidthEquiv) * 0.72)) * 100))
    );

    const runoffBaselineM3s = +(18 + simRainMmH * 2.45).toFixed(1);
    const keylineRetentionRatio = Math.min(0.36, (simKeylineM3 / 25000) * 0.28 + (simFirebreakPct / 100) * 0.06);
    const peakReductionPct = Math.round(keylineRetentionRatio * 100);
    const runoffMitigatedM3s = +(runoffBaselineM3s * (1 - keylineRetentionRatio)).toFixed(1);
    const delayHours = +(1.2 + (simKeylineM3 / 25000) * 2.4).toFixed(1);

    const status =
      spottingProb >= 60 || runoffBaselineM3s >= 165
        ? 'ALTO RIESGO TERRITORIAL'
        : spottingProb >= 30 || runoffBaselineM3s >= 95
        ? 'ATENCIÓN OPERACIONAL'
        : 'CUENCA AMORTIGUADA';

    return {
      spottingProb,
      runoffBaselineM3s,
      runoffMitigatedM3s,
      peakReductionPct,
      delayHours,
      status,
    };
  }, [simWindKmh, simRainMmH, simFirebreakPct, simKeylineM3]);

  const elementSpecs: Record<
    ElementKey,
    {
      title: string;
      badge: string;
      accent: string;
      border: string;
      physics: string;
      whatIf: string;
      proof: string;
      icon: React.FC<{ className?: string }>;
    }
  > = {
    agua: {
      title: 'Agua · Hidrología D8, Crecidas & Keyline Yeomans',
      badge: 'HIDROLOGÍA DE CUENCA',
      accent: 'text-[#2DD4BF]',
      border: 'border-[#2DD4BF]/50',
      physics:
        'Tránsito de escorrentía D8 acoplado a condición antecedente SCS-CN (AMC I–III), curvas IDF, desplazamiento térmico de isoterma 0 °C (Clausius-Clapeyron) y operador sumidero Keyline.',
      whatIf:
        'Cuantifica laminación de caudal pico y horas de retardo ganadas aguas abajo al combinar tranques colectores, zanjas de infiltración y subsolado en curvas a desnivel.',
      proof: 'Río Longaví (Estación DGA Quiriquina): NSE 0.9986 · KGE 0.983 · Test de Klemeš split-sample 2013–2020.',
      icon: Droplets,
    },
    fuego: {
      title: 'Fuego · Pirodinámica WUI & Salto Estocástico de Pavesas',
      badge: 'RIESGO PIROGÉNICO WUI',
      accent: 'text-[#FF5A36]',
      border: 'border-[#FF5A36]/50',
      physics:
        'Propagación frontal Byram–Albini forzada por viento Puelche ESE, humedad relativa, modelos de combustible (pino/eucalipto vs. esclerófilo) y probabilidad de salto aéreo de pavesas en interfaz urbano-rural.',
      whatIf:
        'Evalúa reducción de probabilidad de salto sobre fajas cortafuego WUI (45 m), discontinuidades agroforestales y bordes húmedos bajo viento extremo.',
      proof: 'Hindcast Incendio Bullileo (CONAF/SICOF): Jaccard IoU 0.7427 · Sørensen–Dice 0.8524.',
      icon: Flame,
    },
    aire: {
      title: 'Aire · Advección Puelche, Heladas Katabáticas & VPD',
      badge: 'MICROCLIMA & FRONTERA',
      accent: 'text-sky-300',
      border: 'border-sky-400/50',
      physics:
        'Drenaje nocturno de aire frío por geometría de vaguadas (HAND), balance radiativo de onda larga Stefan–Boltzmann, déficit de presión de vapor (VPD) y aceleración orográfica del Puelche.',
      whatIf:
        'Modela ganancia térmica (°C en brote sensible) mediante cortinas rompeviento, cobertura vegetal en suelo (mulch) y rediseño de drenaje de aire frío.',
      proof: 'Helada Radiativa Longaví (Agromet/INIA): RMSE 0.197 °C · Brier Score 0.1025.',
      icon: Wind,
    },
    tierra: {
      title: 'Tierra · Suelo Profundo MONICA + Estabilidad de Laderas',
      badge: 'SUELO 1D & GEOTECNIA',
      accent: 'text-emerald-300',
      border: 'border-emerald-400/50',
      physics:
        'Perfil vertical hidro-térmico 0–150 cm (Richards/MONICA acoplado a Fourier térmico), Factor de Seguridad de talud infinito (FS) y conectividad ecológica sobre grilla Sentinel-2.',
      whatIf:
        'Compara retención hídrica en zona radicular y estabilidad geotécnica entre suelo desnudo y manejos regenerativos con pastoreo planificado (PRV).',
      proof: 'Validación ERA5-Land 2 años (2023–2024): r = 0.949 humedad radicular · r = 0.971 térmica profunda.',
      icon: Mountain,
    },
  };

  const selectedSpec = elementSpecs[activeElement];
  const SelectedIcon = selectedSpec.icon;

  const filteredLogos =
    logoFamily === 'Todas'
      ? QUINTO_ELEMENTO_LOGO_CANDIDATES
      : QUINTO_ELEMENTO_LOGO_CANDIDATES.filter((c) => c.family === logoFamily);

  return (
    <div className="min-h-screen bg-[#07111B] text-slate-100 font-sans relative selection:bg-[#2DD4BF] selection:text-slate-950">
      {/* ─── RETÍCULA MILIMÉTRICA + RESPLANDORES ATMOSFÉRICOS TWILIGHT ─────── */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #2DD4BF 1px, transparent 1px), linear-gradient(to bottom, #2DD4BF 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="fixed top-0 right-1/4 w-[750px] h-[380px] bg-[#2DD4BF]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="fixed top-1/2 left-5 w-[650px] h-[350px] bg-[#FF5A36]/8 blur-[150px] pointer-events-none rounded-full" />
      <div className="fixed bottom-10 right-10 w-[550px] h-[300px] bg-amber-500/8 blur-[130px] pointer-events-none rounded-full" />

      {/* ─── 0. CABECERA EJECUTIVA UNIFICADA (ESTÁNDAR AGRITWIN.OS) ─────────── */}
      <header className="sticky top-0 z-50 bg-[#07111B]/95 backdrop-blur-md border-b border-[#1A314A] py-3 px-4 lg:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onNavigate ? (
              <button
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0E1E30] hover:bg-[#162C46] border border-[#23456B] text-slate-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
                title="Volver al Portal AgroTech"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span className="hidden sm:inline">AgroTech</span>
              </button>
            ) : (
              <a
                href="https://danisantanderurrutia-coder.github.io/agrotech/"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0E1E30] hover:bg-[#162C46] border border-[#23456B] text-slate-300 hover:text-white text-xs font-mono transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span className="hidden sm:inline">AgroTech</span>
              </a>
            )}

            <div className="flex items-center gap-2.5">
              <QuintoElementoMorphIcon size="xs" variant="dark" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base tracking-wider text-white font-mono">
                    5°E<span className="text-[#2DD4BF]">.QUINTO ELEMENTO</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/40 text-amber-300 font-mono font-bold hidden md:inline whitespace-nowrap">
                    LOGO EN DEFINICIÓN (15)
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono hidden lg:block">
                  Visor Satelital de Cuenca · 122.070 ha · Puerto Core :7778
                </p>
              </div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-4 text-xs font-mono">
            <a href="#memoria-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              01. Memoria Técnica
            </a>
            <a href="#casos-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              02. Capturas Cuenca
            </a>
            <a href="#simulador-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              03. Motor 4+1
            </a>
            <a href="#logos-5e" className="text-slate-300 hover:text-amber-300 transition-colors font-bold text-amber-200">
              04. Votación Logos (15)
            </a>
            {onNavigate && (
              <button
                onClick={() => onNavigate('vault', 'vault')}
                className="text-[#2DD4BF] hover:text-white transition-colors flex items-center gap-1 cursor-pointer font-bold px-2.5 py-1 rounded bg-[#092226] border border-[#2DD4BF]/40"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>05. Bóveda Q1 ↗</span>
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={FIVE_E_TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold text-xs font-mono transition-all shadow-[0_0_20px_rgba(255,90,54,0.4)] hover:shadow-[0_0_30px_rgba(255,90,54,0.65)] flex items-center gap-1.5"
            >
              <span>Abrir Demo 5E-Test</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ─── 1. DOSIER HERO: MEMORIA TÉCNICA DE CUENCA ─────────────────────── */}
      <section
        id="memoria-5e"
        className="relative pt-14 pb-20 border-b border-[#1A314A] bg-gradient-to-b from-[#050D15] via-[#091522] to-[#0D1E30] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#0E2034] border border-[#2DD4BF]/60 text-[#2DD4BF] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_12px_rgba(45,212,191,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
              EX-xVISORSATELITAL · PRODUCTO OFICIAL 5°E
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">Cuenca Maule Sur · 122.070 ha · Resolución H3 → Submétrica</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.1]">
                Cuatro Elementos Físicos,{' '}
                <span className="text-[#2DD4BF] underline decoration-[#FF5A36]/60 underline-offset-8">
                  Un Quinto Elemento
                </span>{' '}
                Territorial.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 font-serif leading-relaxed max-w-3xl">
                <strong className="text-white">5°E (Quinto Elemento)</strong> separa el simulador satelital de cuenca
                del gemelo operativo intrapredial (<strong className="text-white">xGemeloDigital</strong>). Mientras
                los visores macro globales promedian píxeles de 9 km, 5°E acopla ecuaciones físicas de{' '}
                <strong>Agua, Fuego, Aire y Tierra</strong> sobre topografía de 10 m y traduce las decisiones humanas
                (Keyline Yeomans, cortafuegos WUI, acuerdos Ostrom) en operadores de borde en tiempo real.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
                <a
                  href={FIVE_E_TEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold transition-all shadow-[0_4px_25px_rgba(255,90,54,0.45)]"
                >
                  <Globe className="w-4 h-4" />
                  <span>Explorar Demo Pública (5E-Test)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="#logos-5e"
                  className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#092226] hover:bg-[#0E3238] border-2 border-[#2DD4BF] text-[#2DD4BF] hover:text-white font-bold transition-all"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Ver y Votar los 15 Logos ↓</span>
                </a>

                {onNavigate && (
                  <button
                    onClick={() => onNavigate('agritwin')}
                    className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-[#0F1E30] hover:bg-[#162B44] border border-[#23456B] text-slate-200 font-semibold transition-all cursor-pointer"
                  >
                    <Cpu className="w-4 h-4 text-[#FF5A36]" />
                    <span>Ir a xGemeloDigital 3D</span>
                  </button>
                )}
              </div>
            </div>

            {/* Panel Derecho: Emblema Vivo (cicla los 15 logos reales) + Deslinde IP */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0A1624] border-2 border-[#2DD4BF]/50 p-6 shadow-[0_15px_50px_rgba(7,17,27,0.9)] space-y-5">
                <div className="flex items-center justify-between border-b border-[#1A314A] pb-3 font-mono text-[11px]">
                  <span className="text-[#2DD4BF] font-bold">5e://identity/logo-vote-live</span>
                  <span className="px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/40 text-amber-300 font-bold">
                    EN VOTACIÓN
                  </span>
                </div>

                <QuintoElementoMorphIcon
                  size="lg"
                  variant="dark"
                  showWordmark
                  showStatusPill
                  interactive
                />

                <p className="text-xs text-slate-300 font-serif leading-relaxed">
                  Las 15 propuestas reales generadas para <strong>5°E</strong> rotan automáticamente arriba mientras el
                  equipo define la insignia oficial. Pasa el cursor para pausar o navega a la{' '}
                  <a href="#logos-5e" className="text-[#2DD4BF] underline font-sans font-bold">
                    Galería de 15 Conceptos
                  </a>{' '}
                  más abajo.
                </p>

                <div className="p-3.5 rounded-xl bg-[#060E17] border border-[#1A314A] flex items-start gap-2.5 text-xs">
                  <Lock className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <p className="text-slate-300 font-sans leading-relaxed">
                    <strong>Arquitectura Segura:</strong> la demo web pública (<code>5E-Test</code>) carga 16 fixtures
                    precalculados, 25 figuras y 3 papers. Los motores <code>js/engines/</code> operan exclusivamente en
                    el núcleo privado <code>:7778</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cinta de Validación Empírica Real (Estándar AgriTwinShowcasePage) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">Dominio de Cuenca</span>
              <div className="text-2xl font-bold text-white">122.070 ha</div>
              <p className="text-[11px] text-[#2DD4BF] font-sans">Malla adaptativa H3 Maule Sur</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">Hidrología DGA Longaví</span>
              <div className="text-2xl font-bold text-[#2DD4BF]">NSE 0.9986</div>
              <p className="text-[11px] text-slate-300 font-sans">KGE 0.983 · Test de Klemeš split-sample</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">Hindcast Incendio Bullileo</span>
              <div className="text-2xl font-bold text-[#FF5A36]">IoU 74.3%</div>
              <p className="text-[11px] text-slate-300 font-sans">Sørensen–Dice 0.8524 · CONAF / SICOF</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">Helada Radiativa Longaví</span>
              <div className="text-2xl font-bold text-amber-300">RMSE 0.197°C</div>
              <p className="text-[11px] text-slate-300 font-sans">Brier 0.1025 · Validado Red Agromet INIA</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. CAPTURAS REALES DEL VISOR DE CUENCA (VENTANAS TWILIGHT) ──────── */}
      <section id="casos-5e" className="py-20 border-b border-[#1A314A] bg-[#07111B] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A314A] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF5A36] uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>PANTALLAS REALES DEL MOTOR DE CUENCA (:7778 / 5E-TEST)</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Evidencia Satelital, Propagación Pirogénica y Obras Keyline
              </h2>
              <p className="text-slate-300 text-sm font-serif">
                Haz clic en cualquier visor para ampliarlo en alta resolución e inspeccionar las capas H3, vectores de
                avance y contraste frente a observaciones reales Sentinel-2 / DGA / CONAF.
              </p>
            </div>

            <a
              href={FIVE_E_TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#0E1E30] hover:bg-[#162C46] border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono text-xs font-bold flex items-center gap-2 w-fit shrink-0"
            >
              <span>Probar en Vivo en 5E-Test</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Captura Principal Grande: Piro-Vórtice WUI */}
          <div className="rounded-3xl bg-[#0A1624] border-2 border-[#FF5A36]/50 p-4 sm:p-6 shadow-[0_15px_50px_rgba(7,17,27,0.9)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#1A314A] pb-3 font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FB7185] inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#FF5A36] inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#2DD4BF] inline-block" />
                </div>
                <span className="text-slate-400 ml-2">5e://watershed/wui-pyro-vortex-spread</span>
              </div>
              <span className="text-[#FF5A36] font-bold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                MODO CUENCA EN VIVO
              </span>
            </div>

            <div
              onClick={() =>
                setLightboxImage({
                  src: resolveAsset('./assets/app_screens/cuenca_wildfire_simulation.jpg'),
                  title: '5°E — Propagación Pirogénica WUI & Cortafuegos Keyline',
                  desc: 'Simulación de frente térmico bajo viento Puelche ESE con vectores de salto de pavesas y amortiguación en fajas cortafuego.',
                })
              }
              className="rounded-2xl overflow-hidden border border-[#FF5A36]/40 relative h-[320px] sm:h-[440px] bg-black cursor-pointer group"
            >
              <img
                src={resolveAsset('./assets/app_screens/cuenca_wildfire_simulation.jpg')}
                alt="5°E Simulación de Incendio en Cuenca"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D15]/95 via-transparent to-transparent flex items-end justify-between p-4 sm:p-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#FF5A36] font-bold block">
                    ● ELEMENTO FUEGO + AIRE · HINDCAST & WHAT-IF WUI
                  </span>
                  <p className="text-xs text-slate-300 font-serif max-w-2xl">
                    Modelación de frente de llama, pluma convectiva y barreras cortafuego a resolución predial-cuenca.
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-[#07111B]/80 border border-[#FF5A36]/50 text-[#FF5A36] text-xs font-mono flex items-center gap-1.5 backdrop-blur-md shrink-0">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Ampliar</span>
                </span>
              </div>
            </div>
          </div>

          {/* Grilla de 3 Capturas Complementarias */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: './assets/app_screens/cuenca_regional_gis.jpg',
                tag: '5e://hydrology/d8-h3-maule-sur',
                title: 'Red D8, Cuencas & Celdas H3',
                desc: 'Acumulación de flujo y balance de subcuencas sobre 122.070 ha calibradas con estaciones DGA.',
                border: 'border-[#2DD4BF]/40',
                accent: 'text-[#2DD4BF]',
              },
              {
                src: './assets/app_screens/fire_keyline_simulation.png',
                tag: '5e://what-if/keyline-yeomans',
                title: 'Intervención Keyline & Retención',
                desc: 'Contraste directo Línea Base vs. manejo regenerativo con tranques, zanjas y cubiertas verdes.',
                border: 'border-amber-400/40',
                accent: 'text-amber-300',
              },
              {
                src: './assets/app_screens/cuenca_fire_wildfire_dnbr.jpg',
                tag: '5e://hindcast/sentinel2-dnbr',
                title: 'Verdad de Terreno dNBR Sentinel-2',
                desc: 'Auditoría espacial ciega contrastando severidad real satelital contra polígonos simulados.',
                border: 'border-sky-400/40',
                accent: 'text-sky-300',
              },
            ].map((screen) => (
              <div
                key={screen.tag}
                onClick={() =>
                  setLightboxImage({
                    src: resolveAsset(screen.src),
                    title: screen.title,
                    desc: screen.desc,
                  })
                }
                className={`rounded-2xl bg-[#0A1624] border ${screen.border} p-4 space-y-3 cursor-pointer group hover:-translate-y-1 transition-all shadow-xl`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 border-b border-[#1A314A] pb-2">
                  <span className="truncate">{screen.tag}</span>
                  <ZoomIn className={`w-3.5 h-3.5 ${screen.accent} shrink-0`} />
                </div>
                <div className="h-44 rounded-xl overflow-hidden bg-black border border-[#1A314A]">
                  <img
                    src={resolveAsset(screen.src)}
                    alt={screen.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white">{screen.title}</h3>
                  <p className="text-xs text-slate-400 font-serif leading-relaxed">{screen.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. EXPLORADOR + SIMULADOR INTERACTIVO DE LOS 4 ELEMENTOS + 5° ───── */}
      <section id="simulador-5e" className="py-20 border-b border-[#1A314A] bg-[#081320] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          {/* Explorador de los 4 Elementos */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#2DD4BF]">
                  ARQUITECTURA BIOFÍSICA DE 4+1 ELEMENTOS
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  Motores Desacoplados en Agua, Fuego, Aire y Tierra
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(Object.keys(elementSpecs) as ElementKey[]).map((key) => {
                  const item = elementSpecs[key];
                  const Icon = item.icon;
                  const active = activeElement === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveElement(key)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? `bg-[#0F2336] ${item.border} ${item.accent} shadow-lg`
                          : 'bg-[#0A1624] border-[#1A314A] text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="capitalize">{key}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`p-6 sm:p-8 rounded-3xl bg-[#0A1624] border-2 ${selectedSpec.border} grid grid-cols-1 lg:grid-cols-12 gap-6`}>
              <div className="lg:col-span-6 space-y-4">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border ${selectedSpec.border} ${selectedSpec.accent} text-xs font-mono font-bold`}>
                  <SelectedIcon className="w-3.5 h-3.5" />
                  <span>{selectedSpec.badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">{selectedSpec.title}</h3>
                <p className="text-sm text-slate-300 font-serif leading-relaxed">{selectedSpec.physics}</p>
                <div className="p-3.5 rounded-xl bg-[#060E17] border border-[#1A314A] font-mono text-xs text-slate-200 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                  <span>{selectedSpec.proof}</span>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#07111B] border border-[#1A314A] space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
                    OPERADORES WHAT-IF (CAMPO)
                  </span>
                  <h4 className="font-bold text-white text-sm">Intervenciones Agroecológicas</h4>
                  <p className="text-xs text-slate-300 font-serif leading-relaxed">{selectedSpec.whatIf}</p>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#082226] to-[#0B1726] border border-[#2DD4BF]/40 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#2DD4BF] font-bold block">
                    EL 5° ELEMENTO (OSTROM)
                  </span>
                  <h4 className="font-bold text-white text-sm">Gobernanza de Bienes Comunes</h4>
                  <p className="text-xs text-slate-300 font-serif leading-relaxed">
                    Traduce acuerdos entre vecinos colindantes (servidumbres de cortafuegos, tranques compartidos y
                    drenajes colectivos) en términos fuente/sumidero dentro del modelo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sandbox Interactivo What-If */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#2DD4BF]">
                <Sliders className="w-4 h-4 text-[#FF5A36]" />
                <span>SIMULADOR CONCEPTUAL WHAT-IF (FORZANTES VS. MANEJO HUMANO)</span>
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                <button
                  onClick={() => applyPreset('puelche')}
                  className="px-3 py-1.5 rounded-lg bg-[#2E120A] border border-[#FF5A36]/50 text-orange-200 hover:brightness-110 cursor-pointer"
                >
                  🔥 Puelche WUI (48 km/h)
                </button>
                <button
                  onClick={() => applyPreset('crecida')}
                  className="px-3 py-1.5 rounded-lg bg-[#092226] border border-[#2DD4BF]/50 text-teal-200 hover:brightness-110 cursor-pointer"
                >
                  🌊 Tormenta T=100 (78 mm/h)
                </button>
                <button
                  onClick={() => applyPreset('helada')}
                  className="px-3 py-1.5 rounded-lg bg-[#0E2034] border border-sky-400/50 text-sky-200 hover:brightness-110 cursor-pointer"
                >
                  ❄️ Calma Katabática
                </button>
              </div>
            </div>

            <div className="bg-[#0A1624] border-2 border-[#2DD4BF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex justify-between font-sans">
                    <span className="text-slate-300">Viento Puelche (U₁₀):</span>
                    <span className="font-mono font-bold text-[#FF5A36]">{simWindKmh} km/h</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="70"
                    value={simWindKmh}
                    onChange={(e) => setSimWindKmh(Number(e.target.value))}
                    className="w-full h-2 bg-black/70 rounded-lg appearance-none cursor-pointer accent-[#FF5A36]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-sans">
                    <span className="text-slate-300">Intensidad Tormenta P(t):</span>
                    <span className="font-mono font-bold text-[#2DD4BF]">{simRainMmH} mm/h</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="95"
                    value={simRainMmH}
                    onChange={(e) => setSimRainMmH(Number(e.target.value))}
                    className="w-full h-2 bg-black/70 rounded-lg appearance-none cursor-pointer accent-[#2DD4BF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-sans">
                    <span className="text-slate-300">Cobertura Fajas Cortafuego WUI (45 m):</span>
                    <span className="font-mono font-bold text-amber-300">{simFirebreakPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={simFirebreakPct}
                    onChange={(e) => setSimFirebreakPct(Number(e.target.value))}
                    className="w-full h-2 bg-black/70 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-sans">
                    <span className="text-slate-300">Capacidad Red Keyline (Tranques + Zanjas):</span>
                    <span className="font-mono font-bold text-emerald-300">{simKeylineM3.toLocaleString('es-CL')} m³</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="25000"
                    step="500"
                    value={simKeylineM3}
                    onChange={(e) => setSimKeylineM3(Number(e.target.value))}
                    className="w-full h-2 bg-black/70 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#08101C] p-6 rounded-2xl border border-[#2DD4BF]/35 flex flex-col justify-between space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A314A] pb-3">
                  <span className="font-bold text-[#2DD4BF] uppercase">RESPUESTA ACOPLADA DE CUENCA (5°E)</span>
                  <span
                    className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                      simOutputs.status.includes('ALTO')
                        ? 'bg-[#2E0D18] text-[#FB7185] border border-[#FB7185]/40'
                        : 'bg-[#062424] text-[#2DD4BF] border border-[#2DD4BF]/40'
                    }`}
                  >
                    {simOutputs.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#0A1624] border border-[#FF5A36]/40 space-y-1">
                    <span className="text-[10px] text-slate-400 block">SALTO PAVESAS WUI</span>
                    <strong className="text-2xl text-[#FF5A36]">{simOutputs.spottingProb}%</strong>
                    <span className="text-[11px] text-slate-300 font-sans block">Prob. ignición secundaria</span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0A1624] border border-[#2DD4BF]/40 space-y-1">
                    <span className="text-[10px] text-slate-400 block">CAUDAL PICO ATENUADO</span>
                    <strong className="text-2xl text-[#2DD4BF]">{simOutputs.runoffMitigatedM3s} m³/s</strong>
                    <span className="text-[11px] text-slate-300 font-sans block">
                      vs. {simOutputs.runoffBaselineM3s} m³/s base (-{simOutputs.peakReductionPct}%)
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0A1624] border border-emerald-400/40 space-y-1">
                    <span className="text-[10px] text-slate-400 block">RETARDO HIDROGRÁFICO</span>
                    <strong className="text-2xl text-emerald-300">+{simOutputs.delayHours} h</strong>
                    <span className="text-[11px] text-slate-300 font-sans block">Ventana de alerta aguas abajo</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1A314A] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-sans">
                    Para correr estas ecuaciones sobre las 358 celdas H3 reales de Maule Sur, abre la demo interactiva.
                  </span>
                  <a
                    href={FIVE_E_TEST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold flex items-center gap-1.5"
                  >
                    <span>Ejecutar en 5E-Test</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. GALERÍA OFICIAL DE IDENTIDAD VISUAL (15 LOGOS NANO BANANA) ───── */}
      <section id="logos-5e" className="py-20 border-b border-[#1A314A] bg-[#07111B] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#1A314A] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>DEFINICIÓN DE IDENTIDAD VISUAL · VOTACIÓN INTERNA & EQUIPO</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Las 15 Propuestas de Logo para <span className="text-[#2DD4BF]">5°E</span>
              </h2>
              <p className="text-slate-300 text-sm font-serif">
                Estos son exactamente los 15 conceptos generados con Nano Banana (también rotando en vivo en la insignia
                animada del sitio). Haz clic en cualquiera para ampliarlo y cuéntanos qué números te convencen más.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {(
                ['Todas', '4+1 Elementos', 'Topografía & H3', 'Orbital & Precisión', 'Gemelo 3D'] as LogoFamilyFilter[]
              ).map((fam) => (
                <button
                  key={fam}
                  onClick={() => setLogoFamily(fam)}
                  className={`px-3 py-1.5 rounded-xl border font-bold transition-all cursor-pointer ${
                    logoFamily === fam
                      ? 'bg-[#2DD4BF] text-slate-950 border-[#2DD4BF]'
                      : 'bg-[#0A1624] border-[#1A314A] text-slate-300 hover:border-[#2DD4BF]/50'
                  }`}
                >
                  {fam}
                </button>
              ))}
              <button
                onClick={() =>
                  setLightboxImage({
                    src: resolveAsset('./assets/5e-logos/grid-15.jpg'),
                    title: 'Lámina Comparativa Completa — 15 Opciones de Logo 5°E',
                    desc: 'Vista en grilla 5×3 generada con Nano Banana para comparar las 15 direcciones visuales lado a lado.',
                  })
                }
                className="px-3.5 py-1.5 rounded-xl bg-amber-400/15 border border-amber-400/45 text-amber-300 hover:bg-amber-400/25 font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Ver Lámina 5×3 Completa</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredLogos.map((cand) => (
              <button
                key={cand.code}
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: resolveAsset(cand.src),
                    title: `Propuesta #${cand.code} · ${cand.label}`,
                    desc: `${cand.family} — ${cand.rationale}`,
                  })
                }
                className="text-left rounded-2xl bg-[#0A1624] border border-[#1A314A] hover:border-[#2DD4BF] p-3 space-y-2.5 transition-all hover:-translate-y-1 group cursor-pointer shadow-lg"
              >
                <div className="aspect-[215/182] rounded-xl overflow-hidden bg-slate-950 border border-[#1A314A] relative">
                  <img
                    src={resolveAsset(cand.src)}
                    alt={`Logo 5°E #${cand.code}: ${cand.label}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[#2DD4BF] font-mono text-[10px] font-bold border border-[#2DD4BF]/40">
                    #{cand.code}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-white truncate">{cand.label}</div>
                  <div className="text-[10px] font-mono text-slate-400 truncate">{cand.family}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. SEGMENTOS B2G/B2B & FOOTER OPERATIVO ────────────────────────── */}
      <section className="py-16 bg-[#07111B] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Waves className="w-5 h-5 text-[#2DD4BF]" />
              <h4 className="font-bold text-white text-sm">Juntas de Vigilancia & APR</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Balance de subcuencas, alerta temprana de crecidas y priorización de obras de recarga hídrica.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Building2 className="w-5 h-5 text-[#FF5A36]" />
              <h4 className="font-bold text-white text-sm">Municipios & SENAPRED</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Trazado de fajas cortafuego WUI, evaluación de peligro de remoción y estrés térmico periurbano.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-white text-sm">Agroexportadoras & EUDR</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Riesgo climático de suministro por valle, trazabilidad cero deforestación y auditoría hídrica.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Users className="w-5 h-5 text-sky-400" />
              <h4 className="font-bold text-white text-sm">Cooperativas & Parral Lab</h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                Diseño colectivo Keyline para postulaciones conjuntas a fondos CNR / CORFO con evidencia cuantitativa.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0B1E2E] to-[#0A1624] border border-[#2DD4BF]/35 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-white">¿Quieres evaluar tu cuenca o predio en 5°E?</h3>
              <p className="text-xs text-slate-300 font-serif">
                Explora la demo pública precalculada o agenda una sesión técnica con el equipo AgroTech Chile.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs shrink-0">
              <a
                href={FIVE_E_TEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#2DD4BF] text-slate-950 font-bold hover:brightness-110 flex items-center gap-1.5"
              >
                <span>Abrir Demo 5E-Test</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://wa.me/56976696142?text=Hola%20AgroTech,%20vi%20la%20ficha%20de%205E%20Quinto%20Elemento%20y%20quiero%20una%20demo"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold flex items-center gap-1.5"
              >
                <span>Contactar por WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LIGHTBOX MODAL HD ──────────────────────────────────────────────── */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#0A1624] border border-[#2DD4BF]/50 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1A314A] font-mono text-xs">
              <span className="font-bold text-white">{lightboxImage.title}</span>
              <button
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-lg bg-[#0E1E30] text-slate-300 hover:text-white cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden p-4">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[65vh] w-auto object-contain rounded-xl"
              />
            </div>
            <div className="px-5 py-4 border-t border-[#1A314A] text-xs text-slate-300 font-serif">
              {lightboxImage.desc}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
