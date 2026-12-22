import React, { useState, useMemo, useEffect } from 'react';
import { 
  Cpu, Layers, Satellite, ShieldCheck, Droplets, Flame, Wind, 
  ArrowRight, ExternalLink, Calendar, Sparkles, Compass, 
  Check, X, Send, PhoneCall, FileText, Activity, AlertTriangle, 
  Sliders, Gauge, Mail, Globe, MapPin, Download, CheckCircle2,
  Maximize2, Eye, ShieldAlert, Waves, ZoomIn, Terminal, BarChart3,
  Database, Workflow, CheckCircle, Clock, Zap, Target, BookOpen,
  ChevronRight, Server, ArrowLeft
} from 'lucide-react';

interface AgriTwinShowcasePageProps {
  onNavigate?: (viewId: string) => void;
}

export const AgriTwinShowcasePage: React.FC<AgriTwinShowcasePageProps> = ({ onNavigate }) => {
  // Idioma activo: 'en' (default) | 'es'
  const [lang, setLang] = useState<'en' | 'es'>('en');

  // Actualizar el título del documento según el idioma
  useEffect(() => {
    document.title = lang === 'en'
      ? 'AgriTwin | Operational 3D Farm Digital Twin'
      : 'AgriTwin | Gemelo Digital Operativo 3D para tu Predio';
  }, [lang]);

  // Modal de demostración / contacto
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  // Modal para ver capturas en alta resolución
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; desc: string } | null>(null);

  // ─── PARÁMETROS DEL SIMULADOR BIOFÍSICO EN VIVO ──────────────────────────
  const [simTemp, setSimTemp] = useState<number>(1.2);
  const [simSoilMoisture, setSimSoilMoisture] = useState<number>(23);
  const [simWindSpeed, setSimWindSpeed] = useState<'calm' | 'breeze' | 'puelche'>('calm');
  const [simCrop, setSimCrop] = useState<'avellano' | 'vid' | 'pradera'>('avellano');
  const [simSoilType, setSimSoilType] = useState<'arcilloso' | 'limoso' | 'arenoso'>('arcilloso');

  // Presets técnicos basados en eventos de campo documentados
  const applyPreset = (preset: 'frost' | 'heatwave' | 'saturation') => {
    if (preset === 'frost') {
      setSimTemp(-1.8);
      setSimWindSpeed('calm');
      setSimCrop('avellano');
      setSimSoilType('arcilloso');
      setSimSoilMoisture(24);
    } else if (preset === 'heatwave') {
      setSimTemp(35.2);
      setSimWindSpeed('puelche');
      setSimCrop('avellano');
      setSimSoilType('arcilloso');
      setSimSoilMoisture(17);
    } else if (preset === 'saturation') {
      setSimTemp(14.5);
      setSimWindSpeed('breeze');
      setSimCrop('avellano');
      setSimSoilType('arcilloso');
      setSimSoilMoisture(44);
    }
  };

  // ─── CÁLCULO DETERMINISTA EN TIEMPO REAL (FAO-56 & VAN GENUCHTEN) ────────
  const sim = useMemo(() => {
    const kcMap = { avellano: 0.85, vid: 0.65, pradera: 0.95 };
    const kc = kcMap[simCrop];

    const windSpeedMs = simWindSpeed === 'calm' ? 0.8 : simWindSpeed === 'breeze' ? 2.4 : 6.8;

    let soilLabel = lang === 'en' ? 'Clay-Loam (Parral Series)' : 'Franco-Arcilloso (Serie Parral)';
    let cc = 36;
    let pmp = 18;
    if (simSoilType === 'limoso') {
      soilLabel = lang === 'en' ? 'Silt-Loam (Alluvial Riverbank)' : 'Franco-Limoso (Ribera Aluvial)';
      cc = 30;
      pmp = 12;
    } else if (simSoilType === 'arenoso') {
      soilLabel = lang === 'en' ? 'Sandy-Loam (Colluvial Foothill)' : 'Franco-Arenoso (Piedemonte Coluvial)';
      cc = 22;
      pmp = 8;
    }

    const cropName = simCrop === 'avellano' 
      ? (lang === 'en' ? 'European Hazelnut (Corylus avellana cv. Tonda)' : 'Avellano Europeo (Corylus avellana cv. Tonda)')
      : simCrop === 'vid' 
      ? (lang === 'en' ? 'Wine Grape (Vitis vinifera cv. Carménère)' : 'Vid Vinífera (Vitis vinifera cv. Carménère)')
      : (lang === 'en' ? 'Permanent Pasture (Lolium perenne)' : 'Pradera Permanente (Lolium perenne)');

    const tempFactor = Math.max(0.1, (simTemp + 5) / 25);
    const windFactor = 1 + (windSpeedMs * 0.12);
    const et0 = Math.max(0.4, (2.8 * tempFactor * windFactor));
    const etc = (et0 * kc).toFixed(2);

    const es = 0.6108 * Math.exp((17.27 * Math.max(0, simTemp)) / (Math.max(0, simTemp) + 237.3));
    const ea = es * (simWindSpeed === 'puelche' ? 0.32 : 0.72);
    const vpd = Math.max(0.05, es - ea).toFixed(2);

    const layer1 = simSoilMoisture;
    const layer2 = Math.min(48, Math.max(10, Math.round(simSoilMoisture * 0.92)));
    const layer3 = Math.min(45, Math.max(12, Math.round(simSoilMoisture * 0.85)));

    let frostStatus: 'none' | 'warning' | 'critical' | 'heat_stress' = 'none';
    let frostMsg = lang === 'en'
      ? `Atmospheric boundary layer stable. Vertical thermal gradient normal (+${(simTemp - 1.2).toFixed(1)}°C dew point).`
      : `Capa límite atmosférica estable. Gradiente térmico vertical normal (punto de rocío en +${(simTemp - 1.2).toFixed(1)}°C).`;

    if (simTemp <= 0 && simWindSpeed === 'calm') {
      frostStatus = 'critical';
      frostMsg = lang === 'en'
        ? `CRITICAL NOCTURNAL RADIATION FROST (-${Math.abs(simTemp)}°C). Strong ground thermal inversion. Cold air accumulation in lower swales. Immediate activation of wind machines / sprinkler towers recommended.`
        : `HELADA CATABÁTICA CRÍTICA (-${Math.abs(simTemp)}°C). Fuerte inversión térmica superficial. Acumulación de aire frío en bajos de vaguada. Activación inmediata de torres de viento o aspersión recomendada.`;
    } else if (simTemp <= 2.5 && simWindSpeed === 'calm') {
      frostStatus = 'warning';
      frostMsg = lang === 'en'
        ? `KATABATIC PRE-ALERT: Active laminar drainage (${simTemp}°C, u2 < 1 m/s). Radiative cooling advancing toward valley floor with 4-hour lead time.`
        : `PRE-ALERTA CATABÁTICA: Drenaje laminar activo (${simTemp}°C, u2 < 1 m/s). Enfriamiento radiativo avanzando hacia fondos de cuenca con 4 horas de margen.`;
    } else if (simTemp >= 32) {
      frostStatus = 'heat_stress';
      frostMsg = lang === 'en'
        ? `EXTREME FOEHN HEAT STRESS: High VPD (${vpd} kPa, ${simTemp}°C). Severe stomatal closure in progress. Transpiration halted; canopy misting or pulse irrigation advised.`
        : `ESTRÉS TÉRMICO EXTREMO (PUELCHE): VPD elevado (${vpd} kPa, ${simTemp}°C). Cierre estomático severo en curso. Transpiración bloqueada; se aconseja riego de pulso o enfriamiento de copa.`;
    }

    let waterStatus: 'deficit' | 'optimal' | 'saturation' = 'optimal';
    let waterMsg = lang === 'en'
      ? `Optimal root hydration in Horizon B (${layer2}% vol). Matric potential balanced between -33 kPa and -100 kPa.`
      : `Hidratación radicular óptima en Horizonte B (${layer2}% vol). Potencial matricial balanceado entre -33 kPa y -100 kPa.`;

    if (layer1 < pmp + 4) {
      waterStatus = 'deficit';
      waterMsg = lang === 'en'
        ? `ROOT WATER DEFICIT: Horizon A below refill point. Cumulative deficit requires immediate replenishment of 0-60 cm root zone.`
        : `DÉFICIT HÍDRICO EN RAÍZ: Horizonte A bajo umbral de recarga. El balance acumulado exige reposición de la zona radicular (0-60 cm).`;
    } else if (layer1 > cc + 4) {
      waterStatus = 'saturation';
      waterMsg = lang === 'en'
        ? `HYPOXIA RISK (ROOT ASPHYXIA): Soil moisture exceeds Field Capacity (${cc}% vol). Pumping shutdown commanded to avoid anaerobic root rot and save electricity.`
        : `RIESGO DE HIPOXIA / ASFIXIA RADICULAR: Humedad excede Capacidad de Campo (${cc}% vol). Corte de bombeo indicado para prevenir pudrición anaeróbica y ahorrar energía.`;
    }

    return {
      etc,
      et0: et0.toFixed(2),
      vpd,
      layer1,
      layer2,
      layer3,
      cc,
      pmp,
      soilLabel,
      cropName,
      windSpeedMs,
      frostStatus,
      frostMsg,
      waterStatus,
      waterMsg
    };
  }, [simTemp, simSoilMoisture, simWindSpeed, simCrop, simSoilType, lang]);

  // Formulario de contacto / Demo request
  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    email: '',
    phone: '',
    interest: 'Commercial Fruit Orchard Digital Twin'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    const msg = `AgriTwin Technical Demo Request:%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Institution/Company:* ${encodeURIComponent(formData.institution)}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*Project Scope:* ${encodeURIComponent(formData.interest)}`;
    window.open(`https://wa.me/56976696142?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#07111B] text-slate-100 font-sans relative selection:bg-[#FF5A36] selection:text-white">
      
      {/* ─── RETÍCULA DE FONDO MILIMÉTRICA TWILIGHT CON RESPLANDOR ATMOSFÉRICO ── */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #2DD4BF 1px, transparent 1px), linear-gradient(to bottom, #2DD4BF 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="fixed top-0 right-1/4 w-[750px] h-[380px] bg-[#FF5A36]/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="fixed top-1/2 left-5 w-[650px] h-[350px] bg-[#2DD4BF]/8 blur-[150px] pointer-events-none rounded-full" />
      <div className="fixed bottom-10 right-10 w-[550px] h-[300px] bg-[#FB7185]/8 blur-[130px] pointer-events-none rounded-full" />

      {/* ─── 0. CABECERA EJECUTIVA UNIFICADA EN PALETA THERMAL TWILIGHT ───────── */}
      <header className="sticky top-0 z-50 bg-[#07111B]/95 backdrop-blur-md border-b border-[#1A314A] py-3.5 px-4 lg:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo & Volver al Portal */}
          <div className="flex items-center gap-3">
            {onNavigate ? (
              <button 
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0E1E30] hover:bg-[#162C46] border border-[#23456B] text-slate-300 hover:text-white text-xs font-mono transition-all"
                title="Volver al Portal AgroTech"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span className="hidden sm:inline">AgroTech</span>
              </button>
            ) : (
              <a 
                href="https://danisantanderurrutia-coder.github.io/agrotech/"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0E1E30] hover:bg-[#162C46] border border-[#23456B] text-slate-300 hover:text-white text-xs font-mono transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span className="hidden sm:inline">AgroTech</span>
              </a>
            )}

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0E1E30] border border-[#FF5A36]/60 flex items-center justify-center p-1 shadow-[0_0_12px_rgba(255,90,54,0.3)]">
                <img src="./logo-peumo-quantum.jpg" alt="AgriTwin Emblem" className="w-full h-full object-contain rounded" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base tracking-wider text-white font-mono">
                    AGRITWIN<span className="text-[#FF5A36]"> 3D</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#092226] border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono font-bold hidden md:inline whitespace-nowrap">
                    FARM DIGITAL TWIN
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono hidden lg:block">
                  {lang === 'en'
                    ? 'Operational 3D Farm Twin · Crops, Livestock, Soil & Energy'
                    : 'Gemelo Digital Operativo 3D · Cultivos, Ganado, Suelo y Energía'}
                </p>
              </div>
            </div>
          </div>

          {/* Navegación por Secciones Técnicas */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-mono">
            <a href="#dossier" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '01. Executive Brief' : '01. Memoria Técnica'}
            </a>
            <a href="#casos" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '02. Field Cases' : '02. Casos de Campo'}
            </a>
            <a href="#sandbox" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '03. Physics Engine' : '03. Motor Físico'}
            </a>
            <a href="#especificaciones" className="text-slate-300 hover:text-[#2DD4BF] transition-colors">
              {lang === 'en' ? '04. Data Architecture' : '04. Arquitectura'}
            </a>
            <button
              onClick={() => onNavigate ? onNavigate('vault') : window.open('./docs/PAPER_1_PREDIAL_XGEMELODIGITAL_IMPRIMIBLE.html', '_blank')}
              className="text-[#2DD4BF] hover:text-white transition-colors flex items-center gap-1 cursor-pointer font-bold px-2 py-1 rounded bg-[#092226] border border-[#2DD4BF]/40"
              title="Abrir Bóveda Técnica y Papers Científicos"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>{lang === 'en' ? '05. Technical Vault ↗' : '05. Bóveda Técnica ↗'}</span>
            </button>
          </nav>

          {/* Selector de Idioma & CTA Primario */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center bg-[#0B1726] rounded-xl border border-[#1F3A5A] p-0.5 text-xs font-mono font-bold">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-[#FF5A36] text-white shadow-[0_0_10px_rgba(255,90,54,0.4)]' : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('es')}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === 'es' ? 'bg-[#FF5A36] text-white shadow-[0_0_10px_rgba(255,90,54,0.4)]' : 'text-slate-400 hover:text-white'
                }`}
              >
                ES
              </button>
            </div>

            {/* Botón Principal Coral Magma */}
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold text-xs font-mono transition-all shadow-[0_0_20px_rgba(255,90,54,0.4)] hover:shadow-[0_0_30px_rgba(255,90,54,0.65)] active:scale-[0.98] cursor-pointer"
            >
              {lang === 'en' ? 'Schedule Demo' : 'Agendar Demo'}
            </button>
          </div>

        </div>
      </header>

      {/* ─── 1. DOSSIER HERO: MEMORIA TÉCNICA EDITORIAL ──────────────────────── */}
      <section id="dossier" className="relative pt-16 pb-20 border-b border-[#1A314A] bg-gradient-to-b from-[#050D15] via-[#091522] to-[#0D1E30] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-8">
          
          {/* Eyebrow */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#0E2034] border border-[#FF5A36]/60 text-[#FF5A36] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,90,54,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#FF5A36] animate-pulse" />
              {lang === 'en' ? 'INSIDE THE FENCE · OPERATIONAL 3D FARM TWIN' : 'DE LA REJA HACIA ADENTRO · GEMELO DIGITAL OPERATIVO 3D'}
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">
              {lang === 'en' ? 'Reference Property: Parral Commercial Orchard & Mixed Farm (24.8 ha)' : 'Predio de Referencia: Huerto Comercial & Campo Mixto Parral (24,8 ha)'}
            </span>
          </div>

          {/* Gran Título Editorial */}
          <div className="space-y-6 max-w-5xl">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              {lang === 'en' ? (
                <>See, Measure & Operate Your <span className="text-[#FF5A36] underline decoration-[#FF5A36]/40 underline-offset-8">Entire Farm in 3D</span>.</>
              ) : (
                <>Ve, Mide y Opera tu <span className="text-[#FF5A36] underline decoration-[#FF5A36]/40 underline-offset-8">Campo Completo en 3D</span>.</>
              )}
            </h1>
            
            {/* Relato Comercial Cara al Cliente */}
            <p className="text-base sm:text-lg text-slate-300 font-serif leading-relaxed max-w-4xl">
              {lang === 'en' ? (
                'AgriTwin is your living operational command center inside the property gate. Manage crops, livestock rotation, solar & water flows, cameras, drones, and live 0–90 cm soil–plant anatomy (Corte Vivo) from a single 3D twin—automatically fed with watershed climate and soil intelligence from 5°E Quinto Elemento.'
              ) : (
                'AgriTwin es tu centro de operación vivo puertas adentro del predio. Gestiona cultivos, rotación ganadera, flujos de agua y energía solar, cámaras, drones y la anatomía viva suelo–planta 0–90 cm (Corte Vivo) desde un solo gemelo 3D —alimentado automáticamente con el clima y suelo territorial de 5°E Quinto Elemento.'
              )}
            </p>

            {/* 3 Pilares Operativos de AgriTwin */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-[#0A1826] border border-[#FF5A36]/45 space-y-1">
                <span className="text-[10px] text-[#FF5A36] font-bold uppercase">
                  {lang === 'en' ? '01 · Crops, Livestock & Energy' : '01 · Cultivos, Ganado & Energía'}
                </span>
                <p className="text-[11px] text-slate-300 font-sans">
                  {lang === 'en'
                    ? 'Parcel treatments & phenology, cattle weight/vaccines/paddock rotation, solar generation, switches, pumps, and operator notes.'
                    : 'Tratamientos y fenología por cuartel, peso/vacunas/rotación de ganado, energía solar, interruptores, bombas y bitácora.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0A1826] border border-[#2DD4BF]/50 space-y-1">
                <span className="text-[10px] text-[#2DD4BF] font-bold uppercase">
                  {lang === 'en' ? '02 · Corte Vivo (0–90 cm SPAC)' : '02 · Corte Vivo (SPAC 0–90 cm)'}
                </span>
                <p className="text-[11px] text-slate-300 font-sans">
                  {lang === 'en'
                    ? 'Live soil–plant–atmosphere cross-section per parcel using virtual soil stations—ready to calibrate with Phase 2 FDR probes.'
                    : 'Sección viva suelo–planta–atmósfera por cuartel con estaciones virtuales —calibrable con sondas FDR físicas en Fase 2.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0A1826] border border-amber-400/45 space-y-1">
                <span className="text-[10px] text-amber-300 font-bold uppercase">
                  {lang === 'en' ? '03 · 2D/3D Design, Keyline & Vision' : '03 · Diseño 2D/3D, Keyline & Visión'}
                </span>
                <p className="text-[11px] text-slate-300 font-sans">
                  {lang === 'en'
                    ? 'Interactive parcel & permaculture/Keyline editor plus live IP/4G cameras and drone orthomosaic missions.'
                    : 'Editor interactivo de cuarteles y diseño Keyline/permacultura, más cámaras IP/4G y misiones de dron en vivo.'}
                </p>
              </div>
            </div>
          </div>

          {/* Botones Principales */}
          <div className="flex flex-wrap items-center gap-4 pt-3 font-mono text-xs">
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold transition-all shadow-[0_4px_25px_rgba(255,90,54,0.45)] hover:shadow-[0_6px_35px_rgba(255,90,54,0.65)] active:scale-[0.98] cursor-pointer"
            >
              <span>{lang === 'en' ? 'Request 3D Pilot for Your Farm' : 'Solicitar Gemelo 3D de tu Predio'}</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <a
              href="#casos"
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#092226] hover:bg-[#0E3238] border-2 border-[#2DD4BF] text-[#2DD4BF] hover:text-white font-bold transition-all shadow-[0_0_15px_rgba(45,212,191,0.25)]"
            >
              <span>{lang === 'en' ? 'Review 3D Farm Captures ↓' : 'Ver Capturas del Predio 3D ↓'}</span>
            </a>

            {onNavigate && (
              <button
                onClick={() => onNavigate('quinto-elemento')}
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-[#0F1E30] hover:bg-[#162B44] border border-[#23456B] text-slate-200 font-semibold transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[#2DD4BF]" />
                <span>{lang === 'en' ? 'Watershed Scale? Explore 5°E' : '¿Escala Cuenca? Ver 5°E'}</span>
              </button>
            )}
          </div>

          {/* Cinta de Validación Predial Real */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Reference 3D Farm' : 'Predio Piloto 3D'}
              </span>
              <div className="text-2xl font-bold text-white">24.8 ha</div>
              <p className="text-[11px] text-[#2DD4BF] font-sans">
                {lang === 'en' ? 'Sub-meter 3D PBR farm twin (Parral)' : 'Gemelo 3D PBR submétrico (Parral)'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Corte Vivo Soil Profile' : 'Perfil Corte Vivo SPAC'}
              </span>
              <div className="text-2xl font-bold text-[#2DD4BF]">0–90 cm</div>
              <p className="text-[11px] text-slate-300 font-sans">
                {lang === 'en' ? 'R² = 0.942 vs. Shelby cores & FDR' : 'R² = 0,942 vs. muestras Shelby y FDR'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Frost Lead Time' : 'Anticipación Helada'}
              </span>
              <div className="text-2xl font-bold text-[#FB7185]">{lang === 'en' ? '4 Hours Ahead' : '4 Horas Antes'}</div>
              <p className="text-[11px] text-slate-300 font-sans">
                {lang === 'en' ? 'Parcel-level micro-depression alerts' : 'Alertas por cuartel antes de -1,8 °C'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1726] border border-[#1F3A5A] space-y-1">
              <span className="text-slate-400 text-[10px] uppercase block tracking-wider">
                {lang === 'en' ? 'Pumping Energy Saved' : 'Ahorro Eléctrico Bombeo'}
              </span>
              <div className="text-2xl font-bold text-[#FF5A36]">-32.4% kWh</div>
              <p className="text-[11px] text-slate-300 font-sans">
                {lang === 'en' ? 'Valley-tariff & anti-anoxia irrigation' : 'Riego en tarifa valle sin asfixia radicular'}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 2. CASOS DE CAMPO PREDIALES (100% PUERTAS ADENTRO) ──────────────── */}
      <section id="casos" className="py-20 border-b border-[#1A314A] bg-[#07111B] space-y-24">

        {/* Caso 1: Gemelo Operativo 3D, Microclima y Flujos de Energía */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A314A] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FB7185] uppercase tracking-wider">
                <Compass className="w-4 h-4 text-[#FB7185]" />
                <span>{lang === 'en' ? 'CASE STUDY 01 • LIVE 3D FARM OPERATIONS (24.8 HA)' : 'CASO OPERATIVO 01 • OPERACIÓN VIVA EN 3D (24,8 HA)'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {lang === 'en' ? 'AgriTwin 3D: Infrastructure, Microclimate & Energy Flows' : 'AgriTwin 3D: Infraestructura, Microclima & Flujos Energéticos'}
              </h2>
              <p className="text-slate-300 text-sm font-serif">
                {lang === 'en' 
                  ? 'Navigate your property in 3D with a live operational drawer: 7-day hourly microclimate, solar power & pump switches, water tank balances, livestock rotation, and operator field notes.'
                  : 'Recorre tu campo en 3D con un panel operativo vivo: microclima horario a 7 días, energía solar e interruptores de bombeo, balance de estanques, rotación ganadera y notas de campo.'
                }
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-[#0E1E30] border border-[#FB7185]/50 text-[#FB7185] font-bold">
                {lang === 'en' ? 'Engine: Three.js PBR' : 'Motor: Three.js PBR'}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0E1E30] border border-[#2DD4BF]/50 text-[#2DD4BF] font-bold">
                {lang === 'en' ? 'Plot: 24.8 Hectares' : 'Predio: 24.8 Hectáreas'}
              </span>
            </div>
          </div>

          {/* Screenshot de Casa Tudor + Cajón Lateral */}
          <div className="rounded-3xl bg-[#0A1624] border-2 border-[#FB7185]/40 p-4 sm:p-6 shadow-[0_15px_50px_rgba(7,17,27,0.9)] space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1A314A] pb-3 font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FB7185] inline-block shadow-[0_0_6px_rgba(251,113,133,0.8)]" />
                  <span className="w-3 h-3 rounded-full bg-[#FF5A36] inline-block shadow-[0_0_6px_rgba(255,90,54,0.8)]" />
                  <span className="w-3 h-3 rounded-full bg-[#2DD4BF] inline-block shadow-[0_0_6px_rgba(45,212,191,0.8)]" />
                </div>
                <span className="text-slate-400 ml-2">agritwin://property/fundo-meniel/house-weather-telemetry</span>
              </div>
              <span className="text-[#FB7185] font-bold flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#FB7185]" />
                {lang === 'en' ? 'LIVE APP SCREENSHOT' : 'PANTALLAZO OPERATIVO EN VIVO'}
              </span>
            </div>

            <div 
              onClick={() => setLightboxImage({
                src: './assets/app_screens/predio_house_timeline.jpg?v=clean-20261116',
                title: lang === 'en' ? 'Farmhouse Architecture & 7-Day Weather Panel' : 'Casa Principal y Panel Agrometeorológico 7 Días',
                desc: lang === 'en' ? 'Three.js 3D view of the central farmhouse on the left, with the live diagnostic drawer open on the right displaying 7-day weather forecast, wind regimes, and nocturnal frost risk.' : 'Vista Three.js 3D de la casa principal a la izquierda, con el panel de diagnóstico lateral abierto a la derecha mostrando el pronóstico meteorológico a 7 días, regímenes de viento y riesgo de heladas.'
              })}
              className="rounded-2xl overflow-hidden border border-[#FB7185]/40 relative h-[380px] sm:h-[500px] bg-black cursor-pointer group"
            >
              <img 
                src="./assets/app_screens/predio_house_timeline.jpg?v=clean-20261116" 
                alt="AgriTwin Farmhouse and Live Weather Panel" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D15]/95 via-transparent to-transparent flex items-end justify-between p-4 sm:p-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#FB7185] font-bold block">
                    {lang === 'en' ? '● Farmhouse & Lateral Agrometeorological Drawer' : '● Casa Principal & Cajón Lateral Agrometeorológico'}
                  </span>
                  <p className="text-xs text-slate-300 font-serif max-w-2xl">
                    {lang === 'en' 
                      ? 'Live screenshot of AgriTwin 3D: central farmhouse on the left, and operational weather drawer on the right showing thermal wind dynamics and 7-day projections.'
                      : 'Captura en vivo de AgriTwin 3D: casa principal a la izquierda, y el panel operativo del tiempo a la derecha mostrando vientos térmicos y proyecciones a 7 días.'
                    }
                  </p>
                </div>
                <span className="pointer-events-none px-3 py-1.5 rounded-lg bg-[#07111B]/80 border border-[#FB7185]/50 text-[#FB7185] text-xs font-mono flex items-center gap-1.5 backdrop-blur-md">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Enlarge' : 'Ampliar'}</span>
                </span>
              </div>
            </div>

            {/* Cintas de Métricas con Colores Vivos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-1">
              <div className="p-3.5 rounded-xl bg-[#0E1E30] border border-[#2DD4BF]/40">
                <span className="text-slate-400 text-[10px] block">{lang === 'en' ? 'Local Weather Station' : 'Estación Agrometeorológica Local'}</span>
                <span className="text-[#2DD4BF] font-bold text-sm">Meniel (Lat -36.14°S, Lon -71.60°W)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0E1E30] border border-[#FF5A36]/40">
                <span className="text-slate-400 text-[10px] block">{lang === 'en' ? 'Coastal Thermal Wind (SSW)' : 'Viento Térmico Costero (SSW)'}</span>
                <span className="text-orange-300 font-bold text-sm">16.5 km/h Pelluhue</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0E1E30] border border-[#FB7185]/40">
                <span className="text-slate-400 text-[10px] block">{lang === 'en' ? 'Nocturnal Thermal Inversion' : 'Inversión Térmica Nocturna'}</span>
                <span className="text-[#FB7185] font-bold text-sm">{lang === 'en' ? 'Superficial Katabatic Drain' : 'Drenaje Catabático Superficial'}</span>
              </div>
            </div>

          </div>

          {/* Notas de Ingeniería de Campo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
            <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
              <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#2DD4BF]" />
                {lang === 'en' ? 'Sub-Meter DEM Topography' : 'Topografía DEM Submétrica'}
              </h4>
              <p className="text-slate-300 font-serif leading-relaxed">
                {lang === 'en' 
                  ? 'Centimetric elevation meshes that map slope vectors where cold air drains into micro-depressions at 04:30 AM.'
                  : 'Mallas de elevación centimétricas que mapean vectores de pendiente donde drena el aire frío hacia depresiones a las 04:30 AM.'
                }
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
              <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FB7185]" />
                {lang === 'en' ? '4-Hour Lead Frost Defense' : 'Pre-Alerta de Helada con 4 Horas'}
              </h4>
              <p className="text-slate-300 font-serif leading-relaxed">
                {lang === 'en' 
                  ? 'Thermodynamic alerts triggered before temperatures cross the lethal bud threshold (-1.8°C), enabling timely wind machine ignition.'
                  : 'Alertas termodinámicas antes de que la temperatura cruce el umbral letal para yemas (-1.8°C), encendiendo torres a tiempo.'
                }
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
              <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2DD4BF]" />
                {lang === 'en' ? '7-Day Hourly Micro-Forecast' : 'Pronóstico Horario a 7 Días'}
              </h4>
              <p className="text-slate-300 font-serif leading-relaxed">
                {lang === 'en' 
                  ? 'Local downscaling of ECMWF/GFS models calibrated with the on-site weather station for precise spray windows.'
                  : 'Reducción de escala local de modelos ECMWF/GFS calibrada con la estación del fundo para ventanas de pulverización.'
                }
              </p>
            </div>
          </div>

        </div>

        {/* Caso 2: Escala Cuartel - Cultivos, Ganado, Cámaras y Sondas */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A314A] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2DD4BF] uppercase tracking-wider">
                <Layers className="w-4 h-4 text-[#2DD4BF]" />
                <span>{lang === 'en' ? 'CASE STUDY 02 • PARCEL MANAGEMENT, SENSORS & VISION' : 'CASO OPERATIVO 02 • CUARTELES, SENSORES & CÁMARAS'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {lang === 'en' ? 'In-Scene 3D HUDs, Crop Care & Tri-Horizon Probes' : 'HUDs en Escena 3D, Manejo de Cuarteles & Sondas'}
              </h2>
              <p className="text-slate-300 text-sm font-serif">
                {lang === 'en' 
                  ? 'Inspect orchards, pastures, livestock lots, and IP/4G cameras directly inside the 3D scene. Start 100% software with virtual soil stations (bridged from 5°E) and upgrade to Phase 2 tri-horizon FDR probes when ready.'
                  : 'Inspecciona huertos, praderas, lotes de ganado y cámaras IP/4G directamente en la escena 3D. Comienza 100% software con estaciones virtuales (puente desde 5°E) y escala a sondas FDR físicas en Fase 2.'
                }
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-[#0E1E30] border border-[#2DD4BF]/50 text-[#2DD4BF] font-bold">
                {lang === 'en' ? 'Mesh: LoRaWAN 915MHz' : 'Red: LoRaWAN 915MHz'}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0E1E30] border border-[#FF5A36]/50 text-[#FF5A36] font-bold">
                {lang === 'en' ? 'Probes: Sentek 90cm' : 'Sondas: Sentek 90cm'}
              </span>
            </div>
          </div>

          {/* Screenshot de Cuarteles y Sensores */}
          <div className="rounded-3xl bg-[#0A1624] border-2 border-[#2DD4BF]/40 p-4 sm:p-6 shadow-[0_15px_50px_rgba(7,17,27,0.9)] space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#1A314A] pb-3 font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FB7185] inline-block shadow-[0_0_6px_rgba(251,113,133,0.8)]" />
                  <span className="w-3 h-3 rounded-full bg-[#FF5A36] inline-block shadow-[0_0_6px_rgba(255,90,54,0.8)]" />
                  <span className="w-3 h-3 rounded-full bg-[#2DD4BF] inline-block shadow-[0_0_6px_rgba(45,212,191,0.8)]" />
                </div>
                <span className="text-slate-400 ml-2">agritwin://property/fundo-meniel/orchard-sensors-telemetry</span>
              </div>
              <span className="text-[#2DD4BF] font-bold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#2DD4BF]" />
                {lang === 'en' ? 'LIVE APP SCREENSHOT' : 'PANTALLAZO OPERATIVO EN VIVO'}
              </span>
            </div>

            <div 
              onClick={() => setLightboxImage({
                src: './assets/app_screens/predio_crops_sensors.jpg?v=clean-20261116',
                title: lang === 'en' ? 'Orchard Parcels & In-Field Sensor Network' : 'Cuarteles de Frutales y Red de Sensores en Campo',
                desc: lang === 'en' ? 'Three.js 3D view of hazelnut and cherry crop parcels with in-field 3D HUD billboard telemetry, and the live sensor drawer displaying multi-depth FDR soil moisture, temperature, and battery health.' : 'Vista Three.js 3D de cuarteles de avellanos y cerezos con tarjetas HUD flotantes en escena y panel lateral desplegando telemetría de humedad FDR a 3 profundidades, temperatura y batería.'
              })}
              className="rounded-2xl overflow-hidden border border-[#2DD4BF]/40 relative h-[380px] sm:h-[500px] bg-black cursor-pointer group"
            >
              <img 
                src="./assets/app_screens/predio_crops_sensors.jpg?v=clean-20261116" 
                alt="AgriTwin Crops and Live Sensor Telemetry" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D15]/95 via-transparent to-transparent flex items-end justify-between p-4 sm:p-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#2DD4BF] font-bold block">
                    {lang === 'en' ? '● Fruit Canopy & Multi-Horizon FDR Probes' : '● Canopia Frutal & Sondas FDR Tri-Estrato'}
                  </span>
                  <p className="text-xs text-slate-300 font-serif max-w-2xl">
                    {lang === 'en' 
                      ? 'Live screenshot of crop parcels with active in-field telemetry billboards and lateral drawer tracking continuous root zone hydration (0-20, 20-60, 60-100cm).'
                      : 'Captura en vivo de cuarteles agrícolas con tarjetas de telemetría flotantes y cajón lateral con seguimiento continuo de hidratación radicular (0-20, 20-60, 60-100cm).'
                    }
                  </p>
                </div>
                <span className="pointer-events-none px-3 py-1.5 rounded-lg bg-[#07111B]/80 border border-[#2DD4BF]/50 text-[#2DD4BF] text-xs font-mono flex items-center gap-1.5 backdrop-blur-md">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Enlarge' : 'Ampliar'}</span>
                </span>
              </div>
            </div>

            {/* Cintas de Métricas con Colores Vivos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-1">
              <div className="p-3.5 rounded-xl bg-[#0E1E30] border border-[#2DD4BF]/40">
                <span className="text-slate-400 text-[10px] block">{lang === 'en' ? 'Active Sensor Mesh' : 'Red de Sondas Activas'}</span>
                <span className="text-[#2DD4BF] font-bold text-sm">{lang === 'en' ? '19 Operational Stations' : '19 Nodos Operativos'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0E1E30] border border-[#2DD4BF]/40">
                <span className="text-slate-400 text-[10px] block">{lang === 'en' ? 'Root Zone Hydration (20-60cm)' : 'Humedad Radicular (20-60cm)'}</span>
                <span className="text-cyan-300 font-bold text-sm">36.2% vol ({lang === 'en' ? 'Target Range' : 'Rango Óptimo'})</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0E1E30] border border-[#FF5A36]/40">
                <span className="text-slate-400 text-[10px] block">{lang === 'en' ? 'Root Asphyxia Prevention' : 'Prevención de Asfixia Radicular'}</span>
                <span className="text-[#FF5A36] font-bold text-sm">{lang === 'en' ? '-32.4% Pumping Energy' : '-32.4% Gasto Eléctrico'}</span>
              </div>
            </div>

          </div>

          {/* Notas de Ingeniería de Campo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
            <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
              <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#2DD4BF]" />
                {lang === 'en' ? 'Tri-Horizon Moisture Separation' : 'Separación Edafológica en 3 Estratos'}
              </h4>
              <p className="text-slate-300 font-serif leading-relaxed">
                {lang === 'en' 
                  ? 'Horizon A (0-20cm, direct evaporation), Horizon B (20-60cm, active hazelnut root zone), and Horizon C (60-100cm, deep percolation).'
                  : 'Horizonte A (0-20cm, evaporación directa), Horizonte B (20-60cm, bulbo radicular activo de avellano) y C (60-100cm, percolación profunda).'
                }
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
              <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#FF5A36]" />
                {lang === 'en' ? 'Automated Cutoff on Saturation' : 'Corte Automático por Saturación'}
              </h4>
              <p className="text-slate-300 font-serif leading-relaxed">
                {lang === 'en' 
                  ? 'Commands irrigation valve shutdowns as soon as moisture reaches Field Capacity, stopping root hypoxia before Phytophthora outbreak.'
                  : 'Ordena el corte de turnos de riego apenas el suelo alcanza Capacidad de Campo, evitando hipoxia radicular y hongos fitopatógenos.'
                }
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0B1726] border border-[#1F3A5A] space-y-1.5">
              <h4 className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                {lang === 'en' ? 'True 3D Spatial Context' : 'Contexto Espacial 3D'}
              </h4>
              <p className="text-slate-300 font-serif leading-relaxed">
                {lang === 'en' 
                  ? 'Agronomists and farm managers inspect parcel metrics directly inside the 3D model without jumping across fragmented tabular spreadsheets.'
                  : 'Los administradores inspeccionan los cuarteles directamente en el modelo 3D sin perder tiempo en planillas Excel fragmentadas.'
                }
              </p>
            </div>
          </div>

        </div>

        {/* Caso 3: Corte Vivo (Anatomía Suelo–Planta 0–90 cm) & Diseño Predial 2D/3D */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A314A] pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{lang === 'en' ? 'CASE STUDY 03 • CORTE VIVO (0–90 CM SPAC) & 2D/3D DESIGN' : 'CASO OPERATIVO 03 • CORTE VIVO (SPAC 0–90 CM) & DISEÑO 2D/3D'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {lang === 'en' ? 'Live Root-to-Canopy Anatomy & Regenerative Editing' : 'Anatomía Viva Suelo–Planta & Edición Regenerativa'}
              </h2>
              <p className="text-slate-300 text-sm font-serif">
                {lang === 'en'
                  ? 'Open any parcel to inspect its living 0–90 cm Soil–Plant–Atmosphere cross-section (Corte Vivo), run irrigation & soil-health scenarios, or switch to 2D/3D Edit Mode to design Keyline swales, fences, solar arrays, and rotational grazing paddocks.'
                  : 'Abre cualquier cuartel para ver su sección viva Suelo–Planta–Atmósfera de 0–90 cm (Corte Vivo), simular riegos y salud radicular, o activar el Modo Edición 2D/3D para diseñar curvas Keyline, cercos, energía solar y potreros PRV.'}
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-[#0E1E30] border border-amber-400/50 text-amber-300 font-bold">
                {lang === 'en' ? 'SPAC 0–90 cm' : 'SPAC 0–90 cm'}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0E1E30] border border-[#2DD4BF]/50 text-[#2DD4BF] font-bold">
                {lang === 'en' ? '2D/3D Keyline Editor' : 'Editor Keyline 2D/3D'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              onClick={() => setLightboxImage({
                src: './assets/app_screens/twin_3d_soil_tensor.png',
                title: lang === 'en' ? 'Corte Vivo · 3D Soil–Plant Continuum (0–90 cm)' : 'Corte Vivo · Continuo Suelo–Planta 3D (0–90 cm)',
                desc: lang === 'en' ? 'Three-horizon soil water & root-uptake tensor showing Horizon A (0–20 cm), B (20–60 cm), and C (60–90 cm) coupled to canopy transpiration.' : 'Tensor hídrico y radicular de 3 horizontes (0–20, 20–60 y 60–90 cm) acoplado a la transpiración del dosel.'
              })}
              className="lg:col-span-7 rounded-3xl bg-[#0A1624] border-2 border-amber-400/40 p-4 shadow-xl cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between border-b border-[#1A314A] pb-2.5 font-mono text-[11px]">
                <span className="text-slate-400">agritwin://corte-vivo/spac-soil-plant-profile</span>
                <span className="text-amber-300 font-bold flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Enlarge' : 'Ampliar'}</span>
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden bg-black border border-[#1A314A] h-[300px] sm:h-[360px]">
                <img
                  src="./assets/app_screens/twin_3d_soil_tensor.png"
                  alt="AgriTwin Corte Vivo 3D Soil Tensor"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4 font-sans text-xs">
              <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#2DD4BF] uppercase">CORTE VIVO · SPAC 0–90 CM</span>
                <h4 className="text-sm font-bold text-white">
                  {lang === 'en' ? 'See Beneath Every Parcel Without Digging' : 'Mira Bajo Cada Cuartel Sin Excavar'}
                </h4>
                <p className="text-slate-300 font-serif leading-relaxed">
                  {lang === 'en'
                    ? 'Couples canopy transpiration, matric potential, and 3-layer moisture fluxes in real time—bridging 5°E weather/soil feeds into daily irrigation decisions.'
                    : 'Acopla transpiración del dosel, potencial mátrico y flujos de agua en 3 horizontes en tiempo real, conectando los datos de 5°E con tus decisiones diarias de riego.'}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
                <span className="text-[10px] font-mono font-bold text-amber-300 uppercase">
                  {lang === 'en' ? 'LIVESTOCK, CROPS & ENERGY LEDGER' : 'GANADO, CULTIVOS & FLUJO ENERGÉTICO'}
                </span>
                <h4 className="text-sm font-bold text-white">
                  {lang === 'en' ? 'One Operational Record for the Whole Team' : 'Una Sola Bitácora Viva para Todo el Equipo'}
                </h4>
                <p className="text-slate-300 font-serif leading-relaxed">
                  {lang === 'en'
                    ? 'Track cattle weights, vaccination calendars, rotational paddocks (PRV), crop sprays, solar panels, and camera/drone feeds without scattered spreadsheets.'
                    : 'Registra pesos de ganado, vacunas, rotación de potreros (PRV), aplicaciones en cultivos, paneles solares y cámaras/drones sin planillas sueltas.'}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0A1624] border border-[#1F3A5A] space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#FF5A36] uppercase">
                  {lang === 'en' ? '2D/3D EDIT MODE · xKEYLINE' : 'MODO EDICIÓN 2D/3D · xKEYLINE'}
                </span>
                <h4 className="text-sm font-bold text-white">
                  {lang === 'en' ? 'Design New Blocks, Ponds & Fences in 3D' : 'Diseña Nuevos Cuarteles, Tranques y Cercos'}
                </h4>
                <p className="text-slate-300 font-serif leading-relaxed">
                  {lang === 'en'
                    ? 'Sketch new orchard rows, Keyline contours, agroforestry windbreaks, and storage tanks directly on your 3D terrain before moving soil.'
                    : 'Traza hileras nuevas, curvas Keyline, cortinas agroforestales y tranques directo sobre tu topografía 3D antes de mover maquinaria.'}
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ─── 3. SIMULADOR BIOFÍSICO EN VIVO (SANDBOX PARAMÉTRICO SCADA) ──────── */}
      <section id="sandbox" className="py-20 border-b border-[#1A314A] bg-[#050D15]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-[#2DD4BF] uppercase tracking-widest px-3 py-1 rounded-full bg-[#092226] border border-[#2DD4BF]/50">
              {lang === 'en' ? 'INTERACTIVE DETERMINISTIC SCADA CONSOLE' : 'CONSOLA INTERACTIVA DETERMINISTA SCADA'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {lang === 'en' ? 'Calibrate the FAO-56 & Vadose Zone Engine' : 'Calibra el Motor FAO-56 y Zona Vadosa'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-serif">
              {lang === 'en'
                ? 'Adjust physical air temperature, root hydration, and wind regimes to test instant deterministic response of Penman-Monteith ETc and katabatic frost detection.'
                : 'Ajusta la temperatura física, humedad radicular y viento para evaluar la respuesta determinista instantánea de la ecuación Penman-Monteith y detección de heladas.'
              }
            </p>
          </div>

          {/* Presets Rápidos */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs">
            <span className="text-slate-400 text-[11px] uppercase mr-2">{lang === 'en' ? 'Load Field Scenarios:' : 'Cargar Escenarios de Campo:'}</span>
            <button
              onClick={() => applyPreset('frost')}
              className="px-3.5 py-1.5 rounded-lg bg-[#2E0D18] hover:bg-[#3E1220] border border-[#FB7185]/70 text-[#FB7185] font-bold transition-all cursor-pointer shadow-[0_0_10px_rgba(251,113,133,0.2)]"
            >
              ❄️ {lang === 'en' ? 'Radiation Frost (-1.8°C)' : 'Helada Radiativa (-1.8°C)'}
            </button>
            <button
              onClick={() => applyPreset('heatwave')}
              className="px-3.5 py-1.5 rounded-lg bg-[#2E120A] hover:bg-[#3D1A10] border border-[#FF5A36]/70 text-[#FF5A36] font-bold transition-all cursor-pointer shadow-[0_0_10px_rgba(255,90,54,0.2)]"
            >
              🔥 {lang === 'en' ? 'Puelche Foehn Wind (35.2°C)' : 'Viento Puelche (35.2°C)'}
            </button>
            <button
              onClick={() => applyPreset('saturation')}
              className="px-3.5 py-1.5 rounded-lg bg-[#062424] hover:bg-[#0A3333] border border-[#2DD4BF]/70 text-[#2DD4BF] font-bold transition-all cursor-pointer shadow-[0_0_10px_rgba(45,212,191,0.2)]"
            >
              💧 {lang === 'en' ? 'Soil Anoxia Saturation (44%)' : 'Saturación y Anoxia (44%)'}
            </button>
          </div>

          {/* Consola de Control de Parámetros */}
          <div className="bg-[#0A1624] border-2 border-[#2DD4BF]/50 rounded-3xl p-6 sm:p-8 shadow-[0_15px_60px_rgba(7,17,27,0.9)] grid grid-cols-1 lg:grid-cols-12 gap-8 font-mono text-xs">
            
            {/* Controles (Izquierda) */}
            <div className="lg:col-span-5 space-y-4">
              
              <div className="flex justify-between items-center border-b border-[#1A314A] pb-2">
                <span className="font-bold text-[#FF5A36] uppercase">{lang === 'en' ? 'Input Variables' : 'Variables Físicas'}</span>
                <span className="text-[10px] text-[#2DD4BF]">FAO-56 PM & van Genuchten</span>
              </div>

              {/* Slider Temperatura */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center font-sans">
                  <span className="text-slate-300 text-xs">{lang === 'en' ? 'Air Temperature (Ta):' : 'Temperatura del Aire (Ta):'}</span>
                  <span className="font-mono font-bold text-orange-400 text-sm">{simTemp} °C</span>
                </div>
                <input
                  type="range"
                  min="-3"
                  max="38"
                  step="0.2"
                  value={simTemp}
                  onChange={(e) => setSimTemp(parseFloat(e.target.value))}
                  className="w-full h-2 bg-black/70 rounded-lg appearance-none cursor-pointer accent-[#FF5A36]"
                />
              </div>

              {/* Slider Humedad Horizonte A */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center font-sans">
                  <span className="text-slate-300 text-xs">{lang === 'en' ? 'Horizon A Soil Moisture (0-20cm):' : 'Humedad Horizonte A (0-20cm):'}</span>
                  <span className="font-mono font-bold text-[#2DD4BF] text-sm">{simSoilMoisture}% vol</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="50"
                  step="1"
                  value={simSoilMoisture}
                  onChange={(e) => setSimSoilMoisture(parseInt(e.target.value))}
                  className="w-full h-2 bg-black/70 rounded-lg appearance-none cursor-pointer accent-[#2DD4BF]"
                />
              </div>

              {/* Régimen de Viento */}
              <div className="space-y-1.5">
                <label className="text-[11px] text-slate-300 font-sans block">{lang === 'en' ? 'Wind Regime (u2 at 2m):' : 'Régimen de Viento (u2 a 2m):'}</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setSimWindSpeed('calm')}
                    className={`py-2 px-2 rounded-lg text-center font-sans text-xs font-bold transition-all ${
                      simWindSpeed === 'calm' ? 'bg-[#FF5A36] text-white shadow-[0_0_12px_rgba(255,90,54,0.4)]' : 'bg-black/50 text-slate-400 border border-[#1A314A]'
                    }`}
                  >
                    {lang === 'en' ? 'Calm (<1m/s)' : 'Calma (<1m/s)'}
                  </button>
                  <button
                    onClick={() => setSimWindSpeed('breeze')}
                    className={`py-2 px-2 rounded-lg text-center font-sans text-xs font-bold transition-all ${
                      simWindSpeed === 'breeze' ? 'bg-[#FF5A36] text-white shadow-[0_0_12px_rgba(255,90,54,0.4)]' : 'bg-black/50 text-slate-400 border border-[#1A314A]'
                    }`}
                  >
                    {lang === 'en' ? 'Breeze (2.4m/s)' : 'Brisa (2.4m/s)'}
                  </button>
                  <button
                    onClick={() => setSimWindSpeed('puelche')}
                    className={`py-2 px-2 rounded-lg text-center font-sans text-xs font-bold transition-all ${
                      simWindSpeed === 'puelche' ? 'bg-gradient-to-r from-[#FF5A36] to-[#E11D48] text-white shadow-[0_0_15px_rgba(255,90,54,0.5)]' : 'bg-black/50 text-slate-400 border border-[#1A314A]'
                    }`}
                  >
                    {lang === 'en' ? 'Foehn (6.8m/s)' : 'Puelche (6.8m/s)'}
                  </button>
                </div>
              </div>

              {/* Selectores de Cultivo y Textura */}
              <div className="grid grid-cols-2 gap-2 pt-1 font-sans text-xs">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">{lang === 'en' ? 'Target Crop Species:' : 'Especie Cultivada:'}</label>
                  <select
                    value={simCrop}
                    onChange={(e) => setSimCrop(e.target.value as any)}
                    className="w-full p-2 rounded-lg bg-black/70 border border-[#1F3A5A] text-white font-mono text-[11px] focus:outline-none focus:border-[#FF5A36]"
                  >
                    <option value="avellano">{lang === 'en' ? 'Hazelnut (Kc 0.85)' : 'Avellano (Kc 0.85)'}</option>
                    <option value="vid">{lang === 'en' ? 'Grapevine (Kc 0.65)' : 'Vid (Kc 0.65)'}</option>
                    <option value="pradera">{lang === 'en' ? 'Pasture (Kc 0.95)' : 'Pradera (Kc 0.95)'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">{lang === 'en' ? 'Soil Texture Profile:' : 'Textura de Suelo:'}</label>
                  <select
                    value={simSoilType}
                    onChange={(e) => setSimSoilType(e.target.value as any)}
                    className="w-full p-2 rounded-lg bg-black/70 border border-[#1F3A5A] text-white font-mono text-[11px] focus:outline-none focus:border-[#FF5A36]"
                  >
                    <option value="arcilloso">{lang === 'en' ? 'Clay-Loam' : 'Franco-Arcilloso'}</option>
                    <option value="limoso">{lang === 'en' ? 'Silt-Loam' : 'Franco-Limoso'}</option>
                    <option value="arenoso">{lang === 'en' ? 'Sandy-Loam' : 'Franco-Arenoso'}</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Salida Diagnóstica (Derecha) */}
            <div className="lg:col-span-7 space-y-4 bg-[#08101C] p-5 rounded-2xl border border-[#2DD4BF]/40 flex flex-col justify-between">
              
              <div className="space-y-3.5">
                <div className="flex justify-between items-center border-b border-[#1A314A] pb-2">
                  <span className="font-bold text-[#2DD4BF] uppercase">{lang === 'en' ? 'Deterministic Diagnostic' : 'Diagnóstico Determinista en Tiempo Real'}</span>
                  <span className="text-[10px] text-slate-400">VPD: <strong className="text-orange-400">{sim.vpd} kPa</strong></span>
                </div>

                {/* Tarjeta de Estado de Heladas / Microclima */}
                <div className={`p-4 rounded-xl border ${
                  sim.frostStatus === 'critical' ? 'bg-[#2E0D18] border-[#FB7185] text-rose-200' :
                  sim.frostStatus === 'warning' ? 'bg-[#2E120A] border-[#FF5A36] text-orange-200' :
                  sim.frostStatus === 'heat_stress' ? 'bg-[#2E120A] border-[#FF5A36] text-orange-200' :
                  'bg-[#062424] border-[#2DD4BF]/60 text-teal-200'
                }`}>
                  <div className="flex justify-between items-center font-bold text-xs uppercase mb-1">
                    <span>{lang === 'en' ? 'Atmospheric Boundary Layer' : 'Capa Límite Atmosférica'}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40">{sim.frostStatus.toUpperCase()}</span>
                  </div>
                  <p className="text-xs font-serif leading-relaxed">{sim.frostMsg}</p>
                </div>

                {/* Tarjeta de Estado Hídrico FAO-56 */}
                <div className={`p-4 rounded-xl border ${
                  sim.waterStatus === 'deficit' ? 'bg-[#2E120A] border-[#FF5A36] text-orange-200' :
                  sim.waterStatus === 'saturation' ? 'bg-[#0E2034] border-[#2DD4BF] text-cyan-200' :
                  'bg-[#062424] border-[#2DD4BF]/60 text-teal-200'
                }`}>
                  <div className="flex justify-between items-center font-bold text-xs mb-1">
                    <span>{lang === 'en' ? 'FAO-56 Water Balance' : 'Balance Hídrico FAO-56'}</span>
                    <span className="text-[#FF5A36] font-mono font-bold text-sm">ETc = {sim.etc} mm/day</span>
                  </div>
                  <p className="text-xs font-serif leading-relaxed">{sim.waterMsg}</p>
                </div>

                {/* Despliegue Gráfico de los 3 Horizontes */}
                <div className="space-y-2 pt-1 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-300">{lang === 'en' ? 'Horizon A (0-20cm, direct evaporation):' : 'Horizonte A (0-20cm, evaporación directa):'}</span>
                    <span className="text-[#2DD4BF] font-bold">{sim.layer1}% vol</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/70 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#2DD4BF] to-teal-400" style={{ width: `${(sim.layer1 / 50) * 100}%` }} />
                  </div>

                  <div className="flex justify-between pt-1">
                    <span className="text-slate-300">{lang === 'en' ? 'Horizon B (20-60cm, active root zone):' : 'Horizonte B (20-60cm, bulbo radicular activo):'}</span>
                    <span className="text-[#2DD4BF] font-bold">{sim.layer2}% vol</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/70 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-500 to-[#2DD4BF]" style={{ width: `${(sim.layer2 / 50) * 100}%` }} />
                  </div>
                </div>
              </div>

              {/* Botones de Descarga de Datos y Calibración */}
              <div className="pt-4 border-t border-[#1A314A] flex flex-wrap justify-between items-center gap-3">
                <button
                  onClick={() => {
                    const data = {
                      timestamp: new Date().toISOString(),
                      crop: sim.cropName,
                      temperature_c: simTemp,
                      wind_speed_ms: sim.windSpeedMs,
                      soil_moisture_layers: [sim.layer1, sim.layer2, sim.layer3],
                      etc_mm_day: sim.etc,
                      vpd_kpa: sim.vpd,
                      frost_status: sim.frostStatus
                    };
                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `agritwin_simulation_${Date.now()}.json`;
                    a.click();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#0E1E30] hover:bg-[#162C46] border border-[#2DD4BF]/50 text-[#2DD4BF] text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-[#2DD4BF]" />
                  <span>{lang === 'en' ? 'Export Simulation JSON' : 'Exportar JSON de Simulación'}</span>
                </button>

                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold text-xs cursor-pointer shadow-[0_0_15px_rgba(255,90,54,0.35)] transition-all"
                >
                  {lang === 'en' ? 'Calibrate on Your Property' : 'Calibrar en tu Predio'}
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ─── 4. ESPECIFICACIONES TÉCNICAS & ARQUITECTURA DE DATOS FAIR ────────── */}
      <section id="especificaciones" className="py-20 border-b border-[#1A314A] bg-[#07111B]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-[#2DD4BF] uppercase tracking-widest px-3 py-1 rounded-full bg-[#092226] border border-[#2DD4BF]/50">
              {lang === 'en' ? 'ENTERPRISE SYSTEM SPECIFICATIONS' : 'ESPECIFICACIONES TÉCNICAS DEL SISTEMA'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {lang === 'en' ? 'Deterministic Architecture & Open FAIR Pipeline' : 'Arquitectura Determinista & Principios de Datos FAIR'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm font-serif">
              {lang === 'en'
                ? 'From spaceborne multispectral constellations down to sub-GHz LoRaWAN telemetry and GPU WebGL client views.'
                : 'Desde constelaciones multiespectrales orbitales hasta telemetría LoRaWAN sub-GHz y visores WebGL acelerados por GPU.'
              }
            </p>
          </div>

          {/* Tabla de Especificaciones Técnicas */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border border-[#1A314A] rounded-2xl overflow-hidden bg-[#0A1624]">
              <thead className="bg-[#0E1E30] text-[#2DD4BF] border-b border-[#1A314A]">
                <tr>
                  <th className="py-3 px-4">{lang === 'en' ? 'Subsystem' : 'Subsistema'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Physics / Ingestion Standard' : 'Estándar Físico / Ingesta'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Temporal Resolution' : 'Resolución Temporal'}</th>
                  <th className="py-3 px-4">{lang === 'en' ? 'Spatial Coverage / Output' : 'Cobertura / Salida'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A314A] text-slate-300 font-sans">
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">{lang === 'en' ? '3D Farm Twin (PBR)' : 'Gemelo 3D del Predio (PBR)'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Three.js WebGL 2.0, sub-meter DEM, botanical instancing & 2D/3D editor' : 'Three.js WebGL 2.0, DEM submétrico, instanciación botánica y editor 2D/3D'}</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{lang === 'en' ? '60 FPS interactive client rendering' : 'Renderizado interactivo 60 FPS en cliente'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Parcel-scale property twin (e.g. 24.8 ha Parral)' : 'Gemelo predial por cuartel (ej. 24,8 ha Parral)'}</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">Corte Vivo (SPAC 0–90 cm)</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? '1D Soil–Plant–Atmosphere continuum + FAO-56 dual Kc + 5°E bridge' : 'Continuo 1D Suelo–Planta–Atmósfera + FAO-56 Kc dual + puente 5°E'}</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{lang === 'en' ? 'Hourly & daily root-zone flux ledger' : 'Balance horario y diario en zona radicular'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? '3 Horizons (0–20, 20–60, 60–90 cm), ETc & kPa' : '3 Horizontes (0–20, 20–60, 60–90 cm), ETc y kPa'}</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">{lang === 'en' ? 'Crops, Livestock & Energy' : 'Cultivos, Ganado & Energía'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Parcel spray logs, herd weights/vaccines/PRV rotation, solar & pump flows' : 'Bitácora de cuarteles, peso/vacunas/rotación PRV, generación solar y bombeo'}</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{lang === 'en' ? 'Real-time operational ledger & alerts' : 'Registro operativo y alertas en tiempo real'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Unified farm command & operator field notes' : 'Consola predial unificada y notas de terreno'}</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">{lang === 'en' ? 'Vision & Drones (xVisionyVuelo)' : 'Visión & Drones (xVisionyVuelo)'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'WebRTC IP/4G cameras + client drone NDVI/RGB orthomosaics' : 'Cámaras IP/4G WebRTC + ortomosaicos NDVI/RGB de drones del cliente'}</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{lang === 'en' ? 'Sub-second live video & per-flight layers' : 'Video en vivo (<1 s) y capas por vuelo'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Perimeter watch, canal checks & canopy vigor' : 'Vigilancia perimetral, canales y vigor foliar'}</td>
                </tr>
                <tr className="hover:bg-[#0E1E30]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">{lang === 'en' ? 'Phase 2 IoT (xKitsIoT)' : 'IoT Fase 2 (xKitsIoT)'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Tri-horizon FDR probes + LoRaWAN pump/valve actuators + LiFePO4 solar' : 'Sondas FDR tri-estrato + actuadores LoRaWAN bombas/válvulas + solar LiFePO4'}</td>
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{lang === 'en' ? '15-min LoRaWAN 915 MHz telemetry' : 'Telemetría LoRaWAN 915 MHz cada 15 min'}</td>
                  <td className="py-3.5 px-4 font-serif">{lang === 'en' ? 'Physical soil calibration & automated cutoff' : 'Calibración física de suelo y corte automático'}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tarjeta de Acceso a la Bóveda Técnica & Whitepapers Canónicos */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0B1A2C] via-[#0E253D] to-[#071320] border border-[#23456B] shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1A314A] pb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 text-purple-300 flex items-center justify-center shrink-0 shadow-sm">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-mono flex items-center gap-2">
                    <span>{lang === 'en' ? 'Open Architecture Vault & Scientific Whitepapers' : 'Bóveda de Arquitectura Abierta & Papers Canónicos'}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30">
                      FAIR • OGC
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 font-serif mt-0.5">
                    {lang === 'en'
                      ? 'Detailed data ingestion pipelines, Richards 1D vadose math, Sobol sensitivity calibration, and printable peer-review reports.'
                      : 'Especificaciones de ingesta de datos, formulación matemática Richards 1D, calibración Sobol UQ e informes peer-review imprimibles.'
                    }
                  </p>
                </div>
              </div>

              {onNavigate && (
                <button
                  onClick={() => onNavigate('vault')}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-md w-fit shrink-0 cursor-pointer"
                >
                  <Database className="w-4 h-4 text-amber-300" />
                  <span>{lang === 'en' ? 'Explore Full Technical Vault (49 Notes)' : 'Explorar Bóveda Técnica (49 Notas)'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Fila de Papers Prediales de AgriTwin + Enlace a 5°E */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#091827] border border-[#FF5A36]/35 hover:border-[#FF5A36]/70 transition-all flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold text-orange-300 px-2 py-0.5 rounded bg-orange-950/80 border border-[#FF5A36]/30">
                    FARM SERIES · PAPER 1 (v2.0)
                  </span>
                  <h4 className="text-xs font-bold text-white pt-1">
                    {lang === 'en' ? 'Operational 3D Farm Twin & Soil–Plant Continuum' : 'Gemelo Operativo 3D & Continuo Planta–Suelo'}
                  </h4>
                  <p className="text-[11px] text-slate-300 font-serif leading-snug">
                    {lang === 'en'
                      ? 'Complete farm-scale technical monograph covering the 3D scene, Corte Vivo (SPAC 0–90 cm), and irrigation physics.'
                      : 'Monografía predial completa sobre la escena 3D, Corte Vivo (SPAC 0–90 cm) y balance hídrico por cuartel.'
                    }
                  </p>
                </div>
                <a
                  href="./docs/PAPER_1_PREDIAL_XGEMELODIGITAL_IMPRIMIBLE.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 rounded-xl bg-[#FF5A36]/90 hover:bg-[#FF5A36] text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'en' ? 'Read Farm Paper (v2.0) ↗' : 'Leer Paper Predial (v2.0) ↗'}</span>
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-[#091827] border border-emerald-500/35 hover:border-emerald-400/70 transition-all flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold text-emerald-300 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30">
                    FARM SERIES · PAPER 1A
                  </span>
                  <h4 className="text-xs font-bold text-white pt-1">
                    {lang === 'en' ? '3D Parcel Operations, Livestock & Energy Architecture' : 'Arquitectura Operativa 3D: Cultivos, Ganado & Energía'}
                  </h4>
                  <p className="text-[11px] text-slate-300 font-serif leading-snug">
                    {lang === 'en'
                      ? 'Modular inside-the-fence design: crops, livestock rotation, cameras/drones, and progressive IoT telemetry.'
                      : 'Arquitectura modular puertas adentro: cultivos, rotación ganadera, cámaras/drones y telemetría IoT progresiva.'
                    }
                  </p>
                </div>
                <a
                  href="./docs/PAPER_1A_XGEMELODIGITAL_IMPRIMIBLE.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 rounded-xl bg-emerald-700/85 hover:bg-emerald-600 text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'en' ? 'Read Paper 1a ↗' : 'Leer Paper 1a ↗'}</span>
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-[#091827] border border-[#2DD4BF]/35 hover:border-[#2DD4BF]/70 transition-all flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold text-[#2DD4BF] px-2 py-0.5 rounded bg-teal-950/80 border border-[#2DD4BF]/30">
                    WATERSHED BRIDGE · 5°E
                  </span>
                  <h4 className="text-xs font-bold text-white pt-1">
                    {lang === 'en' ? 'Looking for Basin Flood, Fire & Frost Hindcasts?' : '¿Buscas Hindcasts de Cuenca, Fuego y Crecidas?'}
                  </h4>
                  <p className="text-[11px] text-slate-300 font-serif leading-snug">
                    {lang === 'en'
                      ? 'Macro watershed hydrology, wildfire spread, and atmospheric river reports live in our territorial platform: 5°E Quinto Elemento.'
                      : 'La hidrología de cuenca, incendios forestales y ríos atmosféricos viven en nuestra plataforma territorial: 5°E Quinto Elemento.'
                    }
                  </p>
                </div>
                {onNavigate ? (
                  <button
                    onClick={() => onNavigate('quinto-elemento')}
                    className="w-full py-2 rounded-xl bg-[#0E2E36] hover:bg-[#13424D] border border-[#2DD4BF]/50 text-[#2DD4BF] hover:text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Open 5°E Quinto Elemento →' : 'Ir a 5°E Quinto Elemento →'}</span>
                  </button>
                ) : (
                  <a
                    href="./docs/PAPER_1_5E_QUINTO_ELEMENTO_IMPRIMIBLE.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 rounded-xl bg-[#0E2E36] hover:bg-[#13424D] border border-[#2DD4BF]/50 text-[#2DD4BF] hover:text-white font-mono text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{lang === 'en' ? 'Read 5°E Basin Paper ↗' : 'Leer Paper de Cuenca 5°E ↗'}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 5. LLAMADO FINAL A LA ACCIÓN & ONBOARDING EN 7 DÍAS ─────────────── */}
      <section id="contacto" className="py-20 bg-gradient-to-t from-[#04090F] to-[#0A1624] text-center border-t border-[#1A314A]">
        <div className="max-w-4xl mx-auto px-4 space-y-7">
          <span className="px-3 py-1 rounded-full bg-[#0E1E30] border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono text-xs font-bold uppercase tracking-wider">
            {lang === 'en' ? 'ENTERPRISE ONBOARDING IN 7 BUSINESS DAYS' : 'IMPLEMENTACIÓN LLAVE EN MANO EN 7 DÍAS'}
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {lang === 'en' 
              ? 'Deploy AgriTwin 3D on Your Property' 
              : 'Despliega AgriTwin 3D en tu Predio'
            }
          </h2>

          <p className="text-slate-300 text-sm sm:text-base font-serif max-w-2xl mx-auto leading-relaxed">
            {lang === 'en'
              ? 'We ingest your parcel boundaries, generate your 3D elevation twin, activate Corte Vivo (0–90 cm) virtual soil stations, and integrate your existing cameras, drones, or Phase 2 IoT sensors without interrupting field work.'
              : 'Cargamos tus polígonos prediales, generamos tu gemelo 3D, activamos estaciones virtuales Corte Vivo (0–90 cm) e integramos tus cámaras, drones o sensores IoT de Fase 2 sin interrumpir tus labores de campo.'
            }
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3 font-mono text-xs">
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="px-8 py-4 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold text-sm shadow-[0_4px_30px_rgba(255,90,54,0.5)] hover:shadow-[0_6px_40px_rgba(255,90,54,0.7)] active:scale-[0.98] cursor-pointer transition-all"
            >
              {lang === 'en' ? 'Schedule a 30-Minute Technical Demo' : 'Agendar Demostración Técnica (30 Min)'}
            </button>

            <a
              href="mailto:contacto@agrotechchile.cl?subject=AgriTwin%20Technical%20Consultation"
              className="px-6 py-4 rounded-xl bg-[#0E1E30] hover:bg-[#162C46] text-[#2DD4BF] border border-[#2DD4BF]/50 font-bold transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-[#FF5A36]" />
              <span>contacto@agrotechchile.cl</span>
            </a>
          </div>

          <div className="pt-4 text-[11px] font-mono text-slate-400 flex items-center justify-center gap-6">
            <span>Direct WhatsApp: +56 9 7669 6142</span>
            <span>•</span>
            <span>Maule Living Lab: Parral, Chile</span>
          </div>
        </div>
      </section>

      {/* ─── 6. PIE INSTITUCIONAL EN PALETA THERMAL TWILIGHT ──────────────────── */}
      <footer className="bg-[#050D15] border-t border-[#13283E] py-8 text-xs font-mono text-slate-400">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">AgriTwin OS</span>
            <span>•</span>
            <span>AgroTech Chile SpA & Living Lab Maule Sur</span>
          </div>
          <div>
            <span>Talca & Parral, Chile 🇨🇱 / Freiburg, Germany 🇩🇪</span>
          </div>
        </div>
      </footer>

      {/* ─── MODAL DE DEMOSTRACIÓN & CONTACTO TÉCNICO ────────────────────────── */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0A1624] border-2 border-[#FF5A36]/60 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl text-white relative max-h-[90vh] overflow-y-auto font-sans">
            
            <button
              onClick={() => { setIsDemoModalOpen(false); setIsSubmitted(false); }}
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#FF5A36] font-bold">
                    {lang === 'en' ? 'DIRECT TECHNICAL DEMO' : 'ACCESO TÉCNICO DIRECTO'}
                  </span>
                  <h3 className="text-xl font-bold text-white font-mono">
                    {lang === 'en' ? 'Schedule Guided Property Demo' : 'Agendar Demostración con tu Predio'}
                  </h3>
                  <p className="text-xs text-slate-300 font-serif">
                    {lang === 'en' 
                      ? 'We will prepare a live 3D session configured with your property cadastral coordinates.'
                      : 'Prepararemos una sesión en vivo con los polígonos satelitales y curvas de nivel de tu predio.'
                    }
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">{lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'en' ? 'Dr. Andrew Walker' : 'Dr(a). Andrés Ovalle'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[#1F3A5A] text-white focus:outline-none focus:border-[#FF5A36] font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">{lang === 'en' ? 'Company / University / Basin Authority *' : 'Empresa / Institución / Junta de Vigilancia *'}</label>
                    <input
                      type="text"
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder={lang === 'en' ? 'e.g. San Pedro Agribusiness / INIA / Water Board' : 'Ej. Agrícola San Pedro / INIA / Junta de Vigilancia'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[#1F3A5A] text-white focus:outline-none focus:border-[#FF5A36] font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">{lang === 'en' ? 'Corporate or Institutional Email *' : 'Email Corporativo o Institucional *'}</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={lang === 'en' ? 'investigator@company.com' : 'investigador@agricola.cl'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[#1F3A5A] text-white focus:outline-none focus:border-[#FF5A36] font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">{lang === 'en' ? 'Project Focus' : 'Enfoque del Proyecto'}</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-[#1F3A5A] text-white focus:outline-none focus:border-[#FF5A36] font-mono text-xs"
                    >
                      <option value="Commercial Fruit Orchard Digital Twin">{lang === 'en' ? 'Commercial Fruit Orchard 3D Twin' : 'Gemelo 3D de Huerto Frutal Comercial'}</option>
                      <option value="Mixed Farm, Livestock & Energy Operations">{lang === 'en' ? 'Mixed Farm, Livestock & Energy Operations' : 'Campo Mixto, Ganado & Flujos de Energía'}</option>
                      <option value="Corte Vivo Soil & Irrigation Optimization">{lang === 'en' ? 'Corte Vivo (0–90 cm) Soil & Irrigation' : 'Corte Vivo (0–90 cm) Suelo & Riego'}</option>
                      <option value="Regenerative Keyline & Permaculture Design">{lang === 'en' ? 'Regenerative Keyline & 2D/3D Farm Design' : 'Diseño Regenerativo Keyline & Permacultura'}</option>
                      <option value="Cameras, Drones & Phase 2 IoT Integration">{lang === 'en' ? 'Cameras, Drones & Phase 2 IoT Integration' : 'Cámaras, Drones & Integración IoT Fase 2'}</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#FF6E4A] text-white font-bold text-sm shadow-[0_0_20px_rgba(255,90,54,0.4)] flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>{lang === 'en' ? 'Submit and Connect via WhatsApp' : 'Enviar y Conectar por WhatsApp'}</span>
                  </button>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 font-mono">
                    <span>Direct: +56 9 7669 6142</span>
                    <span>contacto@agrotechchile.cl</span>
                  </div>
                </div>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#062424] border border-[#2DD4BF] text-[#2DD4BF] flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(45,212,191,0.3)]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white font-mono">
                  {lang === 'en' ? 'Request Sent Successfully!' : '¡Solicitud Enviada con Éxito!'}
                </h3>
                <p className="text-xs text-slate-300 font-serif max-w-sm mx-auto">
                  {lang === 'en'
                    ? `Thank you ${formData.name}. Our technical engineering team will contact you within 24 business hours.`
                    : `Gracias ${formData.name}. Nuestro equipo de ingeniería te contactará en menos de 24 horas hábiles.`
                  }
                </p>
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => { setIsDemoModalOpen(false); setIsSubmitted(false); }}
                    className="px-5 py-2 rounded-xl bg-[#0E1E30] hover:bg-[#162C46] border border-[#2DD4BF]/50 text-[#2DD4BF] font-mono text-xs font-bold"
                  >
                    {lang === 'en' ? 'Close' : 'Cerrar'}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ─── LIGHTBOX MODAL PARA EXPANDIR CAPTURAS ───────────────────────────── */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn cursor-pointer"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#0A1624] border-2 border-[#FF5A36]/60 rounded-2xl overflow-hidden shadow-2xl space-y-3 p-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#1A314A] font-mono text-xs">
              <span className="text-[#FF5A36] font-bold">{lightboxImage.title}</span>
              <button 
                onClick={() => setLightboxImage(null)}
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-hidden rounded-xl bg-black flex items-center justify-center">
              <img src={lightboxImage.src} alt={lightboxImage.title} className="w-full h-auto object-contain max-h-[72vh]" />
            </div>
            <p className="text-xs text-slate-300 font-serif pt-1">
              {lightboxImage.desc}
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
