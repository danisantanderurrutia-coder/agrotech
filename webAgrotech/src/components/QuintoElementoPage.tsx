import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Activity, BookOpen, Building2, Cpu,
  Droplets, ExternalLink, FileText, Flame, Globe, Mountain,
  ShieldCheck, Sliders, Sprout, Users, Waves, Wind, X, ZoomIn,
  Bell, BarChart3, Layers
} from 'lucide-react';
import { resolveAsset } from '../utils/assets';

interface QuintoElementoPageProps {
  onNavigate?: (viewId: string, subTab?: string) => void;
}

const FIVE_E_TEST_URL = 'https://danisantanderurrutia-coder.github.io/5E-Test/';

type ElementKey = 'agua' | 'fuego' | 'aire' | 'tierra';

export const QuintoElementoPage: React.FC<QuintoElementoPageProps> = ({ onNavigate }) => {
  // Default language: English ('en'), matching AgriTwinShowcasePage
  const [lang, setLang] = useState<'en' | 'es'>('en');

  useEffect(() => {
    document.title =
      lang === 'en'
        ? '5°E Quinto Elemento | Territorial & Watershed Intelligence Platform'
        : '5°E Quinto Elemento | Inteligencia Territorial y Climática de Cuenca';
  }, [lang]);

  // Lightbox for HD watershed captures
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; desc: string } | null>(null);

  // Active physical element in the 4+1 explorer
  const [activeElement, setActiveElement] = useState<ElementKey>('fuego');

  // Interactive What-If basin intervention simulator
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
        ? lang === 'en'
          ? 'HIGH TERRITORIAL RISK'
          : 'ALTO RIESGO TERRITORIAL'
        : spottingProb >= 30 || runoffBaselineM3s >= 95
        ? lang === 'en'
          ? 'OPERATIONAL WATCH'
          : 'ATENCIÓN OPERACIONAL'
        : lang === 'en'
        ? 'BUFFERED WATERSHED'
        : 'CUENCA AMORTIGUADA';

    const isHigh = spottingProb >= 60 || runoffBaselineM3s >= 165;

    return {
      spottingProb,
      runoffBaselineM3s,
      runoffMitigatedM3s,
      peakReductionPct,
      delayHours,
      status,
      isHigh,
    };
  }, [simWindKmh, simRainMmH, simFirebreakPct, simKeylineM3, lang]);

  const elementSpecs: Record<
    ElementKey,
    {
      label: string;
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
      label: lang === 'en' ? 'Water' : 'Agua',
      title:
        lang === 'en'
          ? 'Water · D8 Hydrology, Flood Routing & Keyline Retention'
          : 'Agua · Hidrología D8, Crecidas & Retención Keyline',
      badge: lang === 'en' ? 'WATERSHED HYDROLOGY' : 'HIDROLOGÍA DE CUENCA',
      accent: 'text-[#2DD4BF]',
      border: 'border-[#2DD4BF]/50',
      physics:
        lang === 'en'
          ? 'D8 runoff routing coupled to SCS-CN antecedent soil moisture (AMC I–III), Saint-Venant flood routing, IDF storm curves, and thermal 0 °C isotherm shifts across sub-basins and reservoirs.'
          : 'Tránsito de escorrentía D8 acoplado a humedad antecedente SCS-CN (AMC I–III), hidrodinámica Saint-Venant, curvas IDF y desplazamiento térmico de la isoterma 0 °C en subcuencas y tranques.',
      whatIf:
        lang === 'en'
          ? 'Quantifies peak flood attenuation and downstream warning hours gained by combining storage ponds, infiltration swales, and Keyline contour subsoiling before breaking ground.'
          : 'Cuantifica laminación de caudal pico y horas de alerta ganadas aguas abajo al combinar tranques colectores, zanjas de infiltración y subsolado Keyline antes de invertir.',
      proof:
        lang === 'en'
          ? 'Longaví River (DGA Quiriquina gauge): NSE 0.9986 · KGE 0.983 · Klemeš split-sample 2013–2020.'
          : 'Río Longaví (Estación DGA Quiriquina): NSE 0.9986 · KGE 0.983 · Test de Klemeš split-sample 2013–2020.',
      icon: Droplets,
    },
    fuego: {
      label: lang === 'en' ? 'Fire' : 'Fuego',
      title:
        lang === 'en'
          ? 'Fire · WUI Pyrodynamics & Stochastic Ember Spotting'
          : 'Fuego · Pirodinámica WUI & Salto Estocástico de Pavesas',
      badge: lang === 'en' ? 'WUI WILDFIRE DEFENSE' : 'RIESGO PIROGÉNICO WUI',
      accent: 'text-[#FF5A36]',
      border: 'border-[#FF5A36]/50',
      physics:
        lang === 'en'
          ? 'Rothermel 2D & Byram–Albini flame propagation forced by dry easterly Puelche foehn winds, fuel continuity (forestry vs. native sclerophyllous), and airborne ember spotting across rural-urban interfaces.'
          : 'Propagación frontal Rothermel 2D y Byram–Albini forzada por viento Puelche ESE, modelos de combustible (forestal vs. esclerófilo) y salto aéreo de pavesas en interfaz urbano-rural.',
      whatIf:
        lang === 'en'
          ? 'Evaluates ignition probability drop across 45 m WUI firebreaks, agroforestry discontinuities, and pre-wetted buffers under extreme 30-30-30 wind conditions.'
          : 'Evalúa la caída de probabilidad de salto sobre fajas cortafuego WUI (45 m), discontinuidades agroforestales y bordes húmedos bajo viento extremo 30-30-30.',
      proof:
        lang === 'en'
          ? 'Bullileo Wildfire Blind Hindcast (CONAF/SICOF): Jaccard IoU 0.7427 · Sørensen–Dice 0.8524.'
          : 'Hindcast Incendio Bullileo (CONAF/SICOF): Jaccard IoU 0.7427 · Sørensen–Dice 0.8524.',
      icon: Flame,
    },
    aire: {
      label: lang === 'en' ? 'Air' : 'Aire',
      title:
        lang === 'en'
          ? 'Air · Puelche Advection, Katabatic Frosts & 168h Forecasting'
          : 'Aire · Viento Puelche, Heladas Katabáticas & Pronóstico 168h',
      badge: lang === 'en' ? 'BOUNDARY LAYER & FROST' : 'MICROCLIMA & FRONTERA',
      accent: 'text-sky-300',
      border: 'border-sky-400/50',
      physics:
        lang === 'en'
          ? 'Nocturnal cold-air drainage along valley geometry (HAND), Stefan–Boltzmann longwave radiative cooling, vapor pressure deficit (VPD), and orographic Puelche wind acceleration.'
          : 'Drenaje nocturno de aire frío por geometría de vaguadas (HAND), enfriamiento radiativo Stefan–Boltzmann, déficit de presión de vapor (VPD) y aceleración orográfica del Puelche.',
      whatIf:
        lang === 'en'
          ? 'Models thermal gain (°C at sensitive buds) achieved via windbreaks, living ground covers, and cold-air drainage openings across frost-prone hollows.'
          : 'Modela ganancia térmica (°C en brote sensible) mediante cortinas rompeviento, cobertura vegetal en suelo y rediseño de drenaje de aire frío en bajos de helada.',
      proof:
        lang === 'en'
          ? 'Longaví Radiative Frost Event (Agromet/INIA): RMSE 0.197 °C · Brier Score 0.1025.'
          : 'Helada Radiativa Longaví (Agromet/INIA): RMSE 0.197 °C · Brier Score 0.1025.',
      icon: Wind,
    },
    tierra: {
      label: lang === 'en' ? 'Earth' : 'Tierra',
      title:
        lang === 'en'
          ? 'Earth · Deep Soil MONICA + Kalman & Slope Stability'
          : 'Tierra · Suelo Profundo MONICA + Kalman & Estabilidad de Laderas',
      badge: lang === 'en' ? 'SOIL & GEOTECHNICS' : 'SUELO 1D & GEOTECNIA',
      accent: 'text-emerald-300',
      border: 'border-emerald-400/50',
      physics:
        lang === 'en'
          ? '0–150 cm vertical hydro-thermal soil profile (SoilGrids + MONICA + Kalman assimilation), infinite-slope Safety Factor (FS), and Theobald ecological connectivity over Sentinel-2.'
          : 'Perfil vertical hidro-térmico 0–150 cm (SoilGrids + MONICA + asimilación Kalman), Factor de Seguridad de laderas (FS) y corredores ecológicos Theobald sobre Sentinel-2.',
      whatIf:
        lang === 'en'
          ? 'Compares root-zone water holding capacity and landslide resilience between bare soil and regenerative cover/PRV grazing management.'
          : 'Compara retención hídrica radicular y estabilidad de laderas entre suelo desnudo y manejos regenerativos con cobertura vegetal y pastoreo planificado (PRV).',
      proof:
        lang === 'en'
          ? '2-Year ERA5-Land Validation (2023–2024): r = 0.949 root moisture · r = 0.971 deep soil temperature.'
          : 'Validación ERA5-Land 2 años (2023–2024): r = 0.949 humedad radicular · r = 0.971 térmica profunda.',
      icon: Mountain,
    },
  };

  const selectedSpec = elementSpecs[activeElement];
  const SelectedIcon = selectedSpec.icon;

  return (
    <div className="min-h-screen bg-[#07111B] text-slate-100 font-sans relative selection:bg-[#2DD4BF] selection:text-slate-950">
      {/* ─── SUBTLE GRID & ATMOSPHERIC GLOW ─────────────────────────────────── */}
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

      {/* ─── 0. UNIFIED EXECUTIVE HEADER ────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#07111B]/95 backdrop-blur-md border-b border-[#1A314A] py-3 px-4 lg:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onNavigate ? (
              <button
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0E1E30] hover:bg-[#162C46] border border-[#23456B] text-slate-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
                title={lang === 'en' ? 'Back to AgroTech Portal' : 'Volver al Portal AgroTech'}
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
              <div className="w-9 h-9 rounded-xl bg-[#0A1419] border border-[#2DD4BF]/60 overflow-hidden shrink-0 shadow-[0_0_14px_rgba(45,212,191,0.2)]">
                <img
                  src={resolveAsset('./assets/5e-logos/logo-01.jpg')}
                  alt="5°E Quinto Elemento Emblem"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base tracking-wider text-white font-mono">
                    5°E<span className="text-[#2DD4BF]"> · QUINTO ELEMENTO</span>
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono hidden lg:block">
                  {lang === 'en'
                    ? 'Territorial & Watershed Climate Intelligence · 122,070 ha'
                    : 'Inteligencia Territorial y Climática de Cuenca · 122.070 ha'}
                </p>
              </div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-4 text-xs font-mono">
            <a href="#overview-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '01. Overview' : '01. Plataforma'}
            </a>
            <a href="#casos-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '02. Watershed Views' : '02. Capturas Cuenca'}
            </a>
            <a href="#simulador-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '03. 4+1 Engine' : '03. Motor 4+1'}
            </a>
            <a href="#evidencia-5e" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '04. Hindcast & Specs' : '04. Evidencia & Specs'}
            </a>
            {onNavigate && (
              <button
                onClick={() => onNavigate('vault', 'vault')}
                className="text-[#2DD4BF] hover:text-white transition-colors flex items-center gap-1 cursor-pointer font-bold px-2.5 py-1 rounded bg-[#092226] border border-[#2DD4BF]/40"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === 'en' ? '05. Vault ↗' : '05. Bóveda ↗'}</span>
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher EN / ES */}
            <div className="flex items-center bg-[#0B1726] rounded-xl border border-[#1F3A5A] p-0.5 text-xs font-mono font-bold">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#2DD4BF] text-slate-950 shadow-[0_0_10px_rgba(45,212,191,0.35)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('es')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === 'es'
                    ? 'bg-[#2DD4BF] text-slate-950 shadow-[0_0_10px_rgba(45,212,191,0.35)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ES
              </button>
            </div>

            <a
              href={FIVE_E_TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold text-xs font-mono transition-all shadow-[0_0_20px_rgba(255,90,54,0.4)] hover:shadow-[0_0_30px_rgba(255,90,54,0.65)] flex items-center gap-1.5"
            >
              <span>{lang === 'en' ? 'Open 5E Demo' : 'Abrir Demo 5E'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ─── 1. HERO: OUTSIDE THE FENCE — WATERSHED & CLIMATE INTELLIGENCE ──── */}
      <section
        id="overview-5e"
        className="relative pt-14 pb-20 border-b border-[#1A314A] bg-gradient-to-b from-[#050D15] via-[#091522] to-[#0D1E30] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#0E2034] border border-[#2DD4BF]/60 text-[#2DD4BF] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_12px_rgba(45,212,191,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
              {lang === 'en'
                ? 'OUTSIDE THE FENCE · TERRITORIAL & WATERSHED INTELLIGENCE'
                : 'DE LA REJA HACIA AFUERA · INTELIGENCIA TERRITORIAL DE CUENCA'}
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">
              {lang === 'en'
                ? 'Multi-Basin Ready · Maule South Reference (122,070 ha)'
                : 'Multi-Cuenca · Referencia Maule Sur (122.070 ha)'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.1]">
                {lang === 'en' ? (
                  <>
                    Anticipate Floods, Frosts & Wildfires{' '}
                    <span className="text-[#2DD4BF] underline decoration-[#FF5A36]/60 underline-offset-8">
                      Across Your Watershed
                    </span>
                    .
                  </>
                ) : (
                  <>
                    Anticipa Sequías, Heladas, Crecidas e Incendios{' '}
                    <span className="text-[#2DD4BF] underline decoration-[#FF5A36]/60 underline-offset-8">
                      en Toda tu Cuenca
                    </span>
                    .
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 font-serif leading-relaxed max-w-3xl">
                {lang === 'en' ? (
                  <>
                    <strong className="text-white">5°E Quinto Elemento</strong> is our territorial satellite simulator
                    for water boards, municipalities, exporters, and estates. It couples four physical elements —{' '}
                    <strong>Water, Fire, Air, and Earth</strong> — with a fifth element: <strong>human decisions</strong>{' '}
                    (firebreaks, Keyline ponds, water governance), turning complex climate physics into 7-day alerts and
                    executive PDF bulletins before you invest in civil works.
                  </>
                ) : (
                  <>
                    <strong className="text-white">5°E Quinto Elemento</strong> es nuestra plataforma satelital de
                    inteligencia territorial para juntas de vigilancia, municipios, exportadoras y agrícolas. Acopla
                    cuatro elementos físicos — <strong>Agua, Fuego, Aire y Tierra</strong> — con un quinto elemento:{' '}
                    <strong>las decisiones humanas</strong> (cortafuegos, tranques Keyline, gobernanza hídrica),
                    convirtiendo la física climática en alertas a 7 días y boletines ejecutivos antes de invertir en obras.
                  </>
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
                <a
                  href={FIVE_E_TEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold transition-all shadow-[0_4px_25px_rgba(255,90,54,0.45)]"
                >
                  <Globe className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Explore Interactive Demo (5E-Test)' : 'Explorar Demo Interactiva (5E-Test)'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="#evidencia-5e"
                  className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#092226] hover:bg-[#0E3238] border-2 border-[#2DD4BF] text-[#2DD4BF] hover:text-white font-bold transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Blind Hindcast Evidence ↓' : 'Evidencia & Hindcasts ↓'}</span>
                </a>

                {onNavigate && (
                  <button
                    onClick={() => onNavigate('agritwin')}
                    className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-[#0F1E30] hover:bg-[#162B44] border border-[#23456B] text-slate-200 font-semibold transition-all cursor-pointer"
                  >
                    <Cpu className="w-4 h-4 text-[#FF5A36]" />
                    <span>{lang === 'en' ? 'Zoom Into Your Farm: AgriTwin 3D' : 'Bajar al Predio: AgriTwin 3D'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Customer Deliverables Card (Real 2-Level 5E Platform Capabilities) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0A1624] border-2 border-[#2DD4BF]/45 p-6 shadow-[0_15px_50px_rgba(7,17,27,0.9)] space-y-4">
                <div className="flex items-center justify-between border-b border-[#1A314A] pb-3 font-mono text-[11px]">
                  <span className="text-[#2DD4BF] font-bold uppercase">
                    {lang === 'en' ? 'WHAT YOUR TEAM GETS IN 5°E' : 'QUÉ RECIBE TU EQUIPO EN 5°E'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
                    {lang === 'en' ? '100% CLOUD SAAS' : '100% SOFTWARE'}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#060E17] border border-[#1A314A] flex items-start gap-3">
                    <BarChart3 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">
                        {lang === 'en' ? '168-Hour Basin Forecast & Curves' : 'Pronóstico de Cuenca a 7 Días (168h)'}
                      </strong>
                      <span className="text-slate-400 font-serif">
                        {lang === 'en'
                          ? 'Continuous frost (T° min), root water reserve (TAW/RAW), and wildfire risk curves with instant jump to the map.'
                          : 'Curvas reales de helada (T° mín), reserva hídrica (TAW/RAW) y riesgo pirogénico con salto directo al mapa.'}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#060E17] border border-[#1A314A] flex items-start gap-3">
                    <FileText className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">
                        {lang === 'en' ? '1-Click Executive Watershed PDF Bulletin' : 'Boletín PDF de Cuenca en 1 Clic'}
                      </strong>
                      <span className="text-slate-400 font-serif">
                        {lang === 'en'
                          ? 'Board-ready technical report combining DGA river flows, hazard maps, and prioritized engineering works.'
                          : 'Informe ejecutivo listo para directorios, municipios o aseguradoras con caudales DGA, riesgos y obras priorizadas.'}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#060E17] border border-[#1A314A] flex items-start gap-3">
                    <Bell className="w-4 h-4 text-[#FF5A36] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">
                        {lang === 'en' ? 'Multi-Hazard Alerts & Basin Advisors' : 'Alertas Multiamenaza & 3 Asesores de Cuenca'}
                      </strong>
                      <span className="text-slate-400 font-serif">
                        {lang === 'en'
                          ? 'Actionable thresholds for frost (<0 °C), Puelche wind, FWI wildfire danger, and flood peaks across multiple basins.'
                          : 'Umbrales accionables de helada (<0 °C), viento Puelche, FWI extremo y crecidas, con soporte multi-cuenca.'}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#060E17] border border-[#1A314A] flex items-start gap-3">
                    <Layers className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">
                        {lang === 'en' ? 'Satellite Soil Modeling & EUDR Compliance' : 'Modelación de Suelos & Cumplimiento EUDR'}
                      </strong>
                      <span className="text-slate-400 font-serif">
                        {lang === 'en'
                          ? 'Deep soil profiles (MONICA + Kalman) and zero-deforestation traceability with zero hardware required.'
                          : 'Perfiles profundos de suelo (MONICA + Kalman) y trazabilidad libre de deforestación sin instalar hardware.'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Empirical Validation Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Watershed Domain' : 'Dominio de Cuenca'}
              </span>
              <div className="text-2xl font-bold text-white">122,070 ha</div>
              <p className="text-[11px] text-[#2DD4BF] font-sans">
                {lang === 'en' ? 'Adaptive H3 mesh · Maule South' : 'Malla adaptativa H3 · Maule Sur'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'DGA River Hydrology' : 'Hidrología DGA Longaví'}
              </span>
              <div className="text-2xl font-bold text-[#2DD4BF]">NSE 0.9986</div>
              <p className="text-[11px] text-slate-300 font-sans">
                {lang === 'en' ? 'KGE 0.983 · Klemeš split-sample' : 'KGE 0.983 · Test de Klemeš'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Wildfire Hindcast' : 'Hindcast Incendio Bullileo'}
              </span>
              <div className="text-2xl font-bold text-[#FF5A36]">IoU 74.3%</div>
              <p className="text-[11px] text-slate-300 font-sans">
                {lang === 'en' ? 'Sørensen–Dice 0.852 · CONAF/SICOF' : 'Sørensen–Dice 0.852 · CONAF/SICOF'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Radiative Frost Accuracy' : 'Precisión Helada Radiativa'}
              </span>
              <div className="text-2xl font-bold text-amber-300">RMSE 0.197°C</div>
              <p className="text-[11px] text-slate-300 font-sans">
                {lang === 'en' ? 'Brier 0.1025 · Agromet INIA verified' : 'Brier 0.1025 · Validado Agromet INIA'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. REAL WATERSHED CAPTURES ─────────────────────────────────────── */}
      <section id="casos-5e" className="py-20 border-b border-[#1A314A] bg-[#07111B] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A314A] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF5A36] uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>
                  {lang === 'en'
                    ? 'LIVE WATERSHED PLATFORM CAPTURES'
                    : 'CAPTURAS REALES DE LA PLATAFORMA DE CUENCA'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {lang === 'en'
                  ? 'Satellite Evidence, Wildfire Spread & Keyline Works'
                  : 'Evidencia Satelital, Propagación Pirogénica y Obras Keyline'}
              </h2>
              <p className="text-slate-300 text-sm font-serif">
                {lang === 'en'
                  ? 'Click any capture to inspect H3 hazard cells, DGA river network integration, Puelche wind vectors, and blind validation against Sentinel-2 and CONAF records.'
                  : 'Haz clic en cualquier captura para inspeccionar en alta resolución las celdas H3, red fluvial DGA, vectores de viento Puelche y contraste frente a Sentinel-2 y CONAF.'}
              </p>
            </div>

            <a
              href={FIVE_E_TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#0E1E30] hover:bg-[#162C46] border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono text-xs font-bold flex items-center gap-2 w-fit shrink-0"
            >
              <span>{lang === 'en' ? 'Try Live in 5E-Test' : 'Probar en Vivo en 5E-Test'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Primary Wide Capture: WUI Wildfire Spread */}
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
                {lang === 'en' ? 'LIVE WATERSHED VIEW' : 'MODO CUENCA EN VIVO'}
              </span>
            </div>

            <div
              onClick={() =>
                setLightboxImage({
                  src: resolveAsset('./assets/app_screens/cuenca_wildfire_simulation.jpg'),
                  title:
                    lang === 'en'
                      ? '5°E — WUI Wildfire Spread & Keyline Firebreaks'
                      : '5°E — Propagación Pirogénica WUI & Cortafuegos Keyline',
                  desc:
                    lang === 'en'
                      ? 'Flame front simulation under 24.5 km/h easterly Puelche winds showing ember spotting vectors and vegetative buffer slowdown.'
                      : 'Simulación de frente térmico bajo viento Puelche de 24,5 km/h con vectores de salto de pavesas y desaceleración en fajas cortafuego.',
                })
              }
              className="rounded-2xl overflow-hidden border border-[#FF5A36]/40 relative h-[320px] sm:h-[440px] bg-black cursor-pointer group"
            >
              <img
                src={resolveAsset('./assets/app_screens/cuenca_wildfire_simulation.jpg')}
                alt="5°E Wildfire Spread Simulation"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D15]/95 via-transparent to-transparent flex items-end justify-between p-4 sm:p-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#FF5A36] font-bold block">
                    {lang === 'en'
                      ? '● FIRE + AIR · WUI SPREAD & KEYLINE SLOWDOWN'
                      : '● FUEGO + AIRE · PROPAGACIÓN WUI & AMORTIGUACIÓN KEYLINE'}
                  </span>
                  <p className="text-xs text-slate-300 font-serif max-w-2xl">
                    {lang === 'en'
                      ? 'Real watershed screen modeling flame advance vectors under 24.5 km/h Puelche winds and firebreak slowdown (-58% spread rate).'
                      : 'Captura real modelando vectores de avance bajo viento Puelche de 24,5 km/h y desaceleración en cortafuegos (-58% tasa de avance).'}
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-[#07111B]/80 border border-[#FF5A36]/50 text-[#FF5A36] text-xs font-mono flex items-center gap-1.5 backdrop-blur-md shrink-0">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Enlarge' : 'Ampliar'}</span>
                </span>
              </div>
            </div>

            {/* Key Operational Metrics (moved cleanly from AgriTwin) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs pt-1">
              <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
                <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                  <Waves className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  {lang === 'en' ? 'DGA Hydrometric Coupling' : 'Acoplamiento Fluviométrico DGA'}
                </h4>
                <p className="text-slate-300 font-serif leading-relaxed">
                  {lang === 'en'
                    ? 'Continuous integration with official stream gauges on Longaví and Perquilauquén rivers for water boards and irrigation turns.'
                    : 'Integración continua de caudales oficiales DGA en ríos Longaví y Perquilauquén para juntas de vigilancia y turnos.'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
                <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  {lang === 'en' ? '32 Rural APR Wells & Reservoirs' : '32 Pozos APR & Red de 18 Tranques'}
                </h4>
                <p className="text-slate-300 font-serif leading-relaxed">
                  {lang === 'en'
                    ? 'Piezometric drawdown tracking across rural water committees and Bullileo/reservoir storage monitoring.'
                    : 'Seguimiento de abatimiento freático en 32 comités APR y reservas en Bullileo y red de tranques.'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
                <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#FF5A36]" />
                  {lang === 'en' ? 'Topographic Wind & Firebreaks' : 'Viento Topográfico & Cortafuegos'}
                </h4>
                <p className="text-slate-300 font-serif leading-relaxed">
                  {lang === 'en'
                    ? 'Down-valley Puelche foehn modeling paired with vegetative buffer slowdown (-58% spread rate) for municipal defense.'
                    : 'Modelación del Puelche acoplada a fajas cortafuego (-58% tasa de avance) para defensa municipal y predial.'}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Complementary Captures */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: './assets/app_screens/cuenca_regional_gis.jpg',
                tag: '5e://hydrology/d8-h3-maule-sur',
                title: lang === 'en' ? 'D8 Drainage Network & H3 Mesh' : 'Red D8, Cuencas & Celdas H3',
                desc:
                  lang === 'en'
                    ? 'Flow accumulation and sub-basin water balance across 122,070 ha calibrated with DGA gauges.'
                    : 'Acumulación de flujo y balance de subcuencas sobre 122.070 ha calibradas con estaciones DGA.',
                border: 'border-[#2DD4BF]/40',
                accent: 'text-[#2DD4BF]',
              },
              {
                src: './assets/app_screens/fire_keyline_simulation.png',
                tag: '5e://what-if/keyline-yeomans',
                title: lang === 'en' ? 'Keyline Works & Peak Attenuation' : 'Intervención Keyline & Retención',
                desc:
                  lang === 'en'
                    ? 'Direct baseline vs. regenerative works comparison with ponds, swales, and vegetative buffers.'
                    : 'Contraste directo Línea Base vs. manejo regenerativo con tranques, zanjas y cubiertas verdes.',
                border: 'border-amber-400/40',
                accent: 'text-amber-300',
              },
              {
                src: './assets/app_screens/cuenca_fire_wildfire_dnbr.jpg',
                tag: '5e://hindcast/sentinel2-dnbr',
                title: lang === 'en' ? 'Sentinel-2 dNBR Ground Truth' : 'Verdad de Terreno dNBR Sentinel-2',
                desc:
                  lang === 'en'
                    ? 'Blind spatial audit contrasting real satellite burn severity against simulated hazard polygons.'
                    : 'Auditoría espacial ciega contrastando severidad real satelital contra polígonos simulados.',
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

      {/* ─── 3. 4+1 ELEMENTS EXPLORER & INTERACTIVE WHAT-IF SANDBOX ─────────── */}
      <section id="simulador-5e" className="py-20 border-b border-[#1A314A] bg-[#081320] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#2DD4BF]">
                  {lang === 'en' ? '4+1 BIOPHYSICAL ARCHITECTURE' : 'ARQUITECTURA BIOFÍSICA DE 4+1 ELEMENTOS'}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  {lang === 'en'
                    ? 'Four Physical Elements + Human Governance'
                    : 'Cuatro Elementos Físicos + Gobernanza Humana'}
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
                      <span>{item.label}</span>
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
                    {lang === 'en' ? 'WHAT-IF INTERVENTIONS' : 'OPERADORES WHAT-IF (OBRAS)'}
                  </span>
                  <h4 className="font-bold text-white text-sm">
                    {lang === 'en' ? 'Test Works Before Investing' : 'Evalúa Obras Antes de Invertir'}
                  </h4>
                  <p className="text-xs text-slate-300 font-serif leading-relaxed">{selectedSpec.whatIf}</p>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#082226] to-[#0B1726] border border-[#2DD4BF]/40 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#2DD4BF] font-bold block">
                    {lang === 'en' ? 'THE 5TH ELEMENT (OSTROM)' : 'EL 5° ELEMENTO (OSTROM)'}
                  </span>
                  <h4 className="font-bold text-white text-sm">
                    {lang === 'en' ? 'Collective Basin Governance' : 'Gobernanza Colectiva de Cuenca'}
                  </h4>
                  <p className="text-xs text-slate-300 font-serif leading-relaxed">
                    {lang === 'en'
                      ? 'Translates agreements among neighboring estates and municipalities (shared firebreaks, ponds, drainage corridors) into real boundary operators inside the simulator.'
                      : 'Traduce acuerdos entre vecinos y municipios (servidumbres de cortafuegos, tranques compartidos y drenajes colectivos) en operadores reales dentro del modelo.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive What-If Sandbox */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#2DD4BF]">
                <Sliders className="w-4 h-4 text-[#FF5A36]" />
                <span>
                  {lang === 'en'
                    ? 'INTERACTIVE WHAT-IF SANDBOX (HAZARDS VS. PHYSICAL WORKS)'
                    : 'SIMULADOR INTERACTIVO WHAT-IF (AMENAZAS VS. OBRAS FÍSICAS)'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                <button
                  onClick={() => applyPreset('puelche')}
                  className="px-3 py-1.5 rounded-lg bg-[#2E120A] border border-[#FF5A36]/50 text-orange-200 hover:brightness-110 cursor-pointer"
                >
                  🔥 {lang === 'en' ? 'Puelche WUI (48 km/h)' : 'Puelche WUI (48 km/h)'}
                </button>
                <button
                  onClick={() => applyPreset('crecida')}
                  className="px-3 py-1.5 rounded-lg bg-[#092226] border border-[#2DD4BF]/50 text-teal-200 hover:brightness-110 cursor-pointer"
                >
                  🌊 {lang === 'en' ? 'Storm T=100 (78 mm/h)' : 'Tormenta T=100 (78 mm/h)'}
                </button>
                <button
                  onClick={() => applyPreset('helada')}
                  className="px-3 py-1.5 rounded-lg bg-[#0E2034] border border-sky-400/50 text-sky-200 hover:brightness-110 cursor-pointer"
                >
                  ❄️ {lang === 'en' ? 'Katabatic Calm' : 'Calma Katabática'}
                </button>
              </div>
            </div>

            <div className="bg-[#0A1624] border-2 border-[#2DD4BF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex justify-between font-sans">
                    <span className="text-slate-300">{lang === 'en' ? 'Puelche Wind (U₁₀):' : 'Viento Puelche (U₁₀):'}</span>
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
                    <span className="text-slate-300">{lang === 'en' ? 'Storm Intensity P(t):' : 'Intensidad Tormenta P(t):'}</span>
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
                    <span className="text-slate-300">{lang === 'en' ? 'WUI Firebreak Coverage (45 m):' : 'Cobertura Fajas Cortafuego WUI (45 m):'}</span>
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
                    <span className="text-slate-300">{lang === 'en' ? 'Keyline Retention Capacity:' : 'Capacidad Red Keyline (Tranques + Zanjas):'}</span>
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
                  <span className="font-bold text-[#2DD4BF] uppercase">
                    {lang === 'en' ? 'COUPLED WATERSHED RESPONSE (5°E)' : 'RESPUESTA ACOPLADA DE CUENCA (5°E)'}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                      simOutputs.isHigh
                        ? 'bg-[#2E0D18] text-[#FB7185] border border-[#FB7185]/40'
                        : 'bg-[#062424] text-[#2DD4BF] border border-[#2DD4BF]/40'
                    }`}
                  >
                    {simOutputs.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#0A1624] border border-[#FF5A36]/40 space-y-1">
                    <span className="text-[10px] text-slate-400 block">
                      {lang === 'en' ? 'WUI EMBER SPOTTING' : 'SALTO PAVESAS WUI'}
                    </span>
                    <strong className="text-2xl text-[#FF5A36]">{simOutputs.spottingProb}%</strong>
                    <span className="text-[11px] text-slate-300 font-sans block">
                      {lang === 'en' ? 'Secondary ignition prob.' : 'Prob. ignición secundaria'}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0A1624] border border-[#2DD4BF]/40 space-y-1">
                    <span className="text-[10px] text-slate-400 block">
                      {lang === 'en' ? 'ATTENUATED PEAK FLOW' : 'CAUDAL PICO ATENUADO'}
                    </span>
                    <strong className="text-2xl text-[#2DD4BF]">{simOutputs.runoffMitigatedM3s} m³/s</strong>
                    <span className="text-[11px] text-slate-300 font-sans block">
                      vs. {simOutputs.runoffBaselineM3s} m³/s {lang === 'en' ? 'baseline' : 'base'} (-{simOutputs.peakReductionPct}%)
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0A1624] border border-emerald-400/40 space-y-1">
                    <span className="text-[10px] text-slate-400 block">
                      {lang === 'en' ? 'HYDROGRAPH DELAY' : 'RETARDO HIDROGRÁFICO'}
                    </span>
                    <strong className="text-2xl text-emerald-300">+{simOutputs.delayHours} h</strong>
                    <span className="text-[11px] text-slate-300 font-sans block">
                      {lang === 'en' ? 'Downstream warning window' : 'Ventana de alerta aguas abajo'}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1A314A] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-sans">
                    {lang === 'en'
                      ? 'Run these scenarios live across all 358 H3 cells of Maule South in the interactive demo.'
                      : 'Ejecuta estos escenarios sobre las 358 celdas H3 reales de Maule Sur en la demo interactiva.'}
                  </span>
                  <a
                    href={FIVE_E_TEST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold flex items-center gap-1.5"
                  >
                    <span>{lang === 'en' ? 'Run in 5E-Test' : 'Ejecutar en 5E-Test'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. SCIENTIFIC EVIDENCE, BLIND HINDCASTS & SYSTEM SPECS ─────────── */}
      <section id="evidencia-5e" className="py-20 border-b border-[#1A314A] bg-[#07111B] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-[#2DD4BF] uppercase tracking-widest px-3 py-1 rounded-full bg-[#092226] border border-[#2DD4BF]/50">
              {lang === 'en' ? 'SCIENTIFIC VALIDATION & SPECIFICATIONS' : 'VALIDACIÓN CIENTÍFICA & ESPECIFICACIONES'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {lang === 'en'
                ? 'Audited Against Historical Megafires, Floods & Frosts'
                : 'Auditado Frente a Megaincendios, Crecidas y Heladas Reales'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-serif">
              {lang === 'en'
                ? 'Every 5°E module is backed by open-data blind hindcasts and printable IMRAD technical papers.'
                : 'Cada módulo de 5°E cuenta con auditorías retrospectivas ciegas sobre eventos históricos y monografías imprimibles.'}
            </p>
          </div>

          {/* 4 Watershed Papers & Hindcasts (canonical home for 5°E evidence) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-blue-500/35 hover:border-blue-400/70 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono font-bold text-blue-300 px-2 py-0.5 rounded bg-blue-950/80 border border-blue-500/30">
                  PAPER 1 · 5°E + MONICA
                </span>
                <h4 className="text-sm font-bold text-white pt-1">
                  {lang === 'en' ? '5°E Territorial & Biophysical Architecture' : '5°E: Arquitectura Satelital y Biofísica'}
                </h4>
                <p className="text-xs text-slate-300 font-serif leading-snug">
                  {lang === 'en'
                    ? 'Canonical IMRAD monograph: H3 adaptive grid, D8 hydrology, MONICA/Kalman soil profiles, and Sobol sensitivity.'
                    : 'Monografía IMRAD canónica: malla H3, hidrología D8, suelos MONICA/Kalman y sensibilidad global de Sobol.'}
                </p>
              </div>
              <a
                href="./docs/PAPER_1_5E_QUINTO_ELEMENTO_IMPRIMIBLE.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 rounded-xl bg-blue-600/85 hover:bg-blue-600 text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'en' ? 'Read Paper 1 ↗' : 'Leer Paper 1 ↗'}</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-[#0A1624] border border-rose-500/35 hover:border-rose-400/70 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono font-bold text-rose-300 px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/30">
                  PAPER 2 · BLIND HINDCAST
                </span>
                <h4 className="text-sm font-bold text-white pt-1">
                  {lang === 'en' ? 'Wildfires: Santa Juana, Viña & Bullileo' : 'Megaincendios: Santa Juana, Viña y Bullileo'}
                </h4>
                <p className="text-xs text-slate-300 font-serif leading-snug">
                  {lang === 'en'
                    ? 'Blind audit against CONAF perimeters & Sentinel-2 dNBR: Byram–Albini flame delay and Keyline firebreaks.'
                    : 'Auditoría ciega frente a perímetros CONAF y dNBR Sentinel-2: retardo Byram–Albini y cortafuegos Keyline.'}
                </p>
              </div>
              <a
                href="./docs/INFORME_HINDCAST_REAL_IMPRIMIBLE.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 rounded-xl bg-rose-700/85 hover:bg-rose-700 text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'en' ? 'Read Fire Report ↗' : 'Leer Informe Incendios ↗'}</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-[#0A1624] border border-cyan-500/35 hover:border-cyan-400/70 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono font-bold text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30">
                  PAPER 3 · BLIND HINDCAST
                </span>
                <h4 className="text-sm font-bold text-white pt-1">
                  {lang === 'en' ? '2023 Atmospheric River Megafloods' : 'Megainundaciones 2023 (Ríos Atmosféricos)'}
                </h4>
                <p className="text-xs text-slate-300 font-serif leading-snug">
                  {lang === 'en'
                    ? 'Licantén & Longaví 2023 storms: 2D hydrodynamics, SCS-CN routing, and +143 min flood peak attenuation.'
                    : 'Tormentas 2023 en Licantén y Longaví: hidrodinámica 2D, tránsito SCS-CN y +143 min de retardo de pico.'}
                </p>
              </div>
              <a
                href="./docs/INFORME_HINDCAST_REAL_INUNDACIONES_IMPRIMIBLE.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 rounded-xl bg-cyan-700/85 hover:bg-cyan-700 text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'en' ? 'Read Flood Report ↗' : 'Leer Informe Crecidas ↗'}</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-[#0A1624] border border-sky-500/35 hover:border-sky-400/70 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono font-bold text-sky-300 px-2 py-0.5 rounded bg-sky-950/80 border border-sky-500/30">
                  PAPER 4 · BLIND HINDCAST
                </span>
                <h4 className="text-sm font-bold text-white pt-1">
                  {lang === 'en' ? 'Radiative-Katabatic Frosts (H3)' : 'Heladas Radiativo-Catabáticas (H3)'}
                </h4>
                <p className="text-xs text-slate-300 font-serif leading-snug">
                  {lang === 'en'
                    ? 'Energy-balance hindcast over Maule orchards validated against INIA Agromet stations (RMSE 0.197 °C).'
                    : 'Hindcast de balance energético en huertos del Maule validado contra estaciones INIA Agromet (RMSE 0,197 °C).'}
                </p>
              </div>
              <a
                href="./docs/INFORME_HINDCAST_REAL_HELADAS_IMPRIMIBLE.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 rounded-xl bg-sky-700/85 hover:bg-sky-700 text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{lang === 'en' ? 'Read Frost Report ↗' : 'Leer Informe Heladas ↗'}</span>
              </a>
            </div>
          </div>

          {/* Watershed Technical Specs Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border border-[#1A314A] rounded-2xl overflow-hidden bg-[#0A1624]">
              <thead className="bg-[#0E1E30] text-[#2DD4BF] border-b border-[#1A314A]">
                <tr>
                  <th className="py-3 px-4">{lang === 'en' ? '5°E Subsystem' : 'Subsistema 5°E'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Physics / Data Ingestion' : 'Física / Ingesta de Datos'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Horizon / Cadence' : 'Horizonte / Cadencia'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Deliverable Output' : 'Entregable para el Cliente'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A314A] text-slate-300 font-sans">
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">Macro-Basin GIS</td>
                  <td className="py-3.5 px-4 font-serif">Copernicus Sentinel-2 L2A (10 m) + DGA Stream Gauges + ALOS DEM</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">5-day optical / 15-min river feed</td>
                  <td className="py-3.5 px-4 font-serif">122,070 ha adaptive H3 watershed mesh</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">Fire & Wind (WUI)</td>
                  <td className="py-3.5 px-4 font-serif">Rothermel 2D + Byram–Albini + Canadian FWI + Puelche vectors</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">Hourly 168h hazard forecast</td>
                  <td className="py-3.5 px-4 font-serif">Spread polygons, spotting risk & firebreak planning</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">Hydrology & Floods</td>
                  <td className="py-3.5 px-4 font-serif">D8 Flow Accumulation + SCS-CN + Saint-Venant DUAL-CURVE</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">Event & 168h sub-basin routing</td>
                  <td className="py-3.5 px-4 font-serif">Reservoir balance, APR watch & Keyline attenuation</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">Territorial Soil</td>
                  <td className="py-3.5 px-4 font-serif">SoilGrids 250 m + MONICA 1D (0–100 cm) + Kalman assimilation</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">Daily TAW/RAW soil water balance</td>
                  <td className="py-3.5 px-4 font-serif">1-Click Watershed PDF Bulletin + AgriTwin bridge</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── 5. TARGET CUSTOMERS & NATURAL BRIDGE TO AGRITWIN ───────────────── */}
      <section className="py-16 bg-[#07111B] relative z-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Waves className="w-5 h-5 text-[#2DD4BF]" />
              <h4 className="font-bold text-white text-sm">
                {lang === 'en' ? 'Water Boards (JVRL) & APRs' : 'Juntas de Vigilancia & APR'}
              </h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                {lang === 'en'
                  ? 'Sub-basin water balance, flood early warnings, and prioritization of groundwater recharge works.'
                  : 'Balance de subcuencas, alerta temprana de crecidas y priorización de obras de recarga hídrica.'}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Building2 className="w-5 h-5 text-[#FF5A36]" />
              <h4 className="font-bold text-white text-sm">
                {lang === 'en' ? 'Municipalities & Emergency Ops' : 'Municipios & Emergencias'}
              </h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                {lang === 'en'
                  ? 'WUI firebreak routing, landslide hazard screening, and 1-click PDF risk bulletins for councils.'
                  : 'Trazado de fajas cortafuego WUI, peligro de remoción y boletines PDF en 1 clic para concejos.'}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-white text-sm">
                {lang === 'en' ? 'Exporters & Multi-Estate Groups' : 'Agroexportadoras & EUDR'}
              </h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                {lang === 'en'
                  ? 'Valley-wide climate risk across supplier estates, EUDR zero-deforestation compliance, and water audits.'
                  : 'Riesgo climático de suministro por valle, trazabilidad cero deforestación EUDR y auditoría hídrica.'}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
              <Users className="w-5 h-5 text-sky-400" />
              <h4 className="font-bold text-white text-sm">
                {lang === 'en' ? 'Rural Investors & Cooperatives' : 'Inversionistas & Cooperativas'}
              </h4>
              <p className="text-slate-400 font-serif leading-relaxed">
                {lang === 'en'
                  ? 'Pre-acquisition climate & water due diligence plus quantitative backing for shared Keyline works.'
                  : 'Due diligence hídrico y climático pre-compra y respaldo cuantitativo para obras Keyline compartidas.'}
              </p>
            </div>
          </div>

          {/* Bridge Banner: 5°E → AgriTwin */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0B1E2E] via-[#0B2519] to-[#0A1624] border border-[#2DD4BF]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                {lang === 'en' ? 'FROM WATERSHED TO FARM OPERATIONS' : 'DE LA CUENCA A LA OPERACIÓN DEL PREDIO'}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                {lang === 'en'
                  ? 'Ready to evaluate your watershed — or zoom inside your farm?'
                  : '¿Listo para evaluar tu cuenca o bajar el zoom a tu campo?'}
              </h3>
              <p className="text-xs text-slate-300 font-serif leading-relaxed">
                {lang === 'en'
                  ? 'Request a custom 5°E watershed bulletin for your territory, or explore AgriTwin to govern crops, livestock, soil (0–90 cm), water, and energy inside your property.'
                  : 'Solicita un diagnóstico o boletín de tu cuenca en 5°E, o explora AgriTwin para operar cultivos, ganado, suelo (0–90 cm), agua y energía puertas adentro de tu predio.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs shrink-0">
              <a
                href="https://wa.me/56976696142?text=Hola%20AgroTech,%20quiero%20solicitar%20un%20diagn%C3%B3stico%20de%20cuenca%20en%205E%20Quinto%20Elemento"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold flex items-center gap-1.5"
              >
                <span>{lang === 'en' ? 'Request Basin Bulletin' : 'Solicitar Boletín de Cuenca'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              {onNavigate && (
                <button
                  onClick={() => onNavigate('agritwin')}
                  className="px-5 py-2.5 rounded-xl bg-[#092226] hover:bg-[#0E3238] border border-[#2DD4BF]/60 text-[#2DD4BF] hover:text-white font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Explore AgriTwin 3D →' : 'Explorar AgriTwin 3D →'}</span>
                </button>
              )}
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
                aria-label={lang === 'en' ? 'Close' : 'Cerrar'}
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
