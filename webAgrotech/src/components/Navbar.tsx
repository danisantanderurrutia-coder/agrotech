import React, { useState, useRef, useEffect } from 'react';
import { 
  Presentation, Layers, Map, ShoppingBag, Share2, Menu, X, Globe, Sparkles, Wrench, 
  GraduationCap, Cpu, ChevronDown, ChevronRight, Leaf, ArrowRight, Shield, Activity, FileText,
  Users, Newspaper, Lock, BookOpen, Heart, Trees, QrCode, MonitorPlay, Database, MapPin,
  Smartphone, Zap, CheckCircle2, Compass, ExternalLink
} from 'lucide-react';
import { resolveAsset, handleImageFallback } from '../utils/assets';

interface NavbarProps {
  currentView: string;
  onNavigate: (viewId: string, subTab?: string) => void;
  onOpenPitchDeck: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, onOpenPitchDeck }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [communityDropdownOpen, setCommunityDropdownOpen] = useState(false);
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false);

  const productsRef = useRef<HTMLDivElement>(null);
  const communityRef = useRef<HTMLDivElement>(null);
  const storeRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(event.target as Node)) {
        setProductsDropdownOpen(false);
      }
      if (communityRef.current && !communityRef.current.contains(event.target as Node)) {
        setCommunityDropdownOpen(false);
      }
      if (storeRef.current && !storeRef.current.contains(event.target as Node)) {
        setStoreDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (viewId: string, subTab?: string) => {
    onNavigate(viewId, subTab);
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setCommunityDropdownOpen(false);
    setStoreDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B2519] border-b border-[#1E3A2B] px-4 lg:px-8 py-3 transition-all shadow-md text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('landing')} 
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#071810] border border-emerald-500/40 flex items-center justify-center p-1 group-hover:border-amber-400 transition-all shadow-sm relative overflow-hidden">
            <img 
              src={resolveAsset('./logo-peumo-quantum.jpg')} 
              alt="AgroTech Chile Peumo Quantum Logo" 
              onError={(e) => handleImageFallback(e, './logo-peumo-quantum.jpg')}
              className="w-full h-full object-contain rounded-lg" 
            />
            <div className="img-error-fallback hidden absolute inset-0 items-center justify-center bg-emerald-950 text-emerald-400 text-xs font-bold">AT</div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-wider text-white group-hover:text-amber-400 transition-colors font-sans">
                AGROTECH
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 font-sans font-bold">
                CHILE
              </span>
            </div>
            <p className="text-[10px] text-emerald-200/70 font-sans font-medium hidden sm:block">
              Maule, Chile 🇨🇱 / Friburgo, Alemania 🇩🇪
            </p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[#071A11] p-1.5 rounded-xl border border-[#1E3A2B] font-sans text-xs">

          {/* Productos & Soluciones (Dropdown) */}
          <div className="relative" ref={productsRef}>
            <button
              onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold transition-all ${
                ['hardware', 'satellites', 'apps', 'agritwin', 'quinto-elemento', 'rewild-hub', 'satellites-visor', 'satellites-rewild', 'satellites-pasaporte', 'store', 'roadmap', 'roadmap-productos'].includes(currentView) || productsDropdownOpen
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-emerald-100/80 hover:text-white hover:bg-emerald-900/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>Productos</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${productsDropdownOpen ? 'rotate-180 text-amber-400' : 'text-emerald-400'}`} />
            </button>

            {productsDropdownOpen && (
              <div className="absolute top-full left-0 mt-2.5 w-[680px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-5.5rem)] overflow-y-auto bg-[#081C13] rounded-2xl border border-emerald-500/40 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-fadeIn z-50">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  
                  {/* COLUMNA IZQUIERDA: FASE 1 (100% Software & Micro-SaaS) */}
                  <div className="md:col-span-7 space-y-2">
                    <div className="px-1 pb-1 flex items-center justify-between border-b border-emerald-800/60">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                        Fase 1 · 100% Software & Micro-SaaS
                      </span>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        $0 Inventario
                      </span>
                    </div>

                    {/* 1. xAgroAlerta */}
                    <div className={`rounded-xl border transition-all duration-150 ${
                      currentView === 'landing'
                        ? 'bg-[#123524] border-emerald-400/70 shadow-sm'
                        : 'bg-[#0F2C1E] border-emerald-500/30 hover:border-emerald-400/70 hover:bg-[#143927]'
                    }`}>
                      <button
                        type="button"
                        onClick={() => handleNavClick('landing')}
                        className="w-full flex items-start gap-3 p-2.5 text-left cursor-pointer group"
                      >
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0 text-emerald-300">
                          <Smartphone className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-xs text-white group-hover:text-emerald-200 transition-colors">
                              1. xAgroAlerta (WhatsApp 60s)
                            </span>
                            <ChevronRight className="w-4 h-4 text-emerald-400/70 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                          </div>
                          <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug mt-0.5">
                            Alertas tempranas + Add-ons: Express 24h, EUDR, Carpeta Técnica.
                          </span>
                        </div>
                      </button>
                      <div className="px-2.5 pb-2.5 pt-1.5 border-t border-emerald-800/50 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleNavClick('landing')}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#092015] hover:bg-emerald-800/80 border border-emerald-500/40 text-emerald-200 hover:text-white text-[10px] font-mono font-bold transition-colors cursor-pointer"
                        >
                          <span>Ver Catálogo</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <a
                          href="https://wa.me/56976696142?text=Hola%20AgroTech,%20quiero%20activar%20xAgroAlerta%20para%20mi%20predio"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/60 text-white text-[10px] font-mono font-bold transition-colors shadow-sm"
                        >
                          <span>Activar WhatsApp</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* 2. 5°E · Quinto Elemento */}
                    <div className={`rounded-xl border transition-all duration-150 ${
                      currentView === 'quinto-elemento'
                        ? 'bg-[#103028] border-cyan-400/70 shadow-sm'
                        : 'bg-[#0F2C1E] border-emerald-500/25 hover:border-cyan-400/60 hover:bg-[#143927]'
                    }`}>
                      <button
                        type="button"
                        onClick={() => handleNavClick('quinto-elemento')}
                        className="w-full flex items-start gap-3 p-2.5 text-left cursor-pointer group"
                      >
                        <div className="w-9 h-9 rounded-xl overflow-hidden border border-cyan-400/50 bg-[#05111B] mt-0.5 shrink-0">
                          <img
                            src={resolveAsset('./assets/5e-logos/logo-01.jpg')}
                            alt="5°E Quinto Elemento"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-bold text-xs text-white group-hover:text-cyan-200 transition-colors truncate">
                              2. 5°E · Quinto Elemento
                            </span>
                            <ChevronRight className="w-4 h-4 text-cyan-400/70 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                          </div>
                          <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug mt-0.5">
                            Visor satelital de cuenca: Agua, Fuego, Aire, Tierra y Gobernanza.
                          </span>
                        </div>
                      </button>
                      <div className="px-2.5 pb-2.5 pt-1.5 border-t border-emerald-800/50 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleNavClick('satellites')}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#092015] hover:bg-emerald-800/80 border border-emerald-500/40 text-emerald-200 hover:text-white text-[10px] font-mono font-bold transition-colors cursor-pointer"
                        >
                          <span>Pasaporte EUDR / Rewild</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <a
                          href="https://danisantanderurrutia-coder.github.io/5E-Test/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/90 hover:bg-cyan-800 border border-cyan-400/50 text-cyan-200 hover:text-white text-[10px] font-mono font-bold transition-colors"
                        >
                          <span>Demo 5E-Test</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* 3. AgriTwin (Gemelo Digital 3D) */}
                    <button
                      type="button"
                      onClick={() => handleNavClick('agritwin')}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                        currentView === 'agritwin'
                          ? 'bg-[#123524] border-amber-400/70 shadow-sm'
                          : 'bg-[#0F2C1E] border-emerald-500/25 hover:border-emerald-400/70 hover:bg-[#143927]'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/50 flex items-center justify-center shrink-0 text-amber-300">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-xs text-white group-hover:text-amber-200 transition-colors block">
                          3. AgriTwin (Gemelo Digital 3D)
                        </span>
                        <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug mt-0.5">
                          Operación predial 3D: cultivos, ganado, energía y Corte Vivo 0–90 cm.
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-emerald-400/70 group-hover:text-amber-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>

                    {/* 4, 5, 6: Suite Modular */}
                    <button
                      type="button"
                      onClick={() => handleNavClick('vault', 'products')}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                        currentView === 'vault'
                          ? 'bg-[#123524] border-purple-400/70 shadow-sm'
                          : 'bg-[#0F2C1E] border-emerald-500/25 hover:border-emerald-400/70 hover:bg-[#143927]'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/50 flex items-center justify-center shrink-0 text-purple-300">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-xs text-white group-hover:text-purple-200 transition-colors block">
                          4. xKeyline · 5. xEcosystemMonitor · 6. xVisionyVuelo
                        </span>
                        <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug mt-0.5">
                          Permacultura, puente suelo–planta–atmósfera y cámaras/drones.
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-emerald-400/70 group-hover:text-purple-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  </div>

                  {/* COLUMNA DERECHA: FASES 2 & 3 + TIENDA */}
                  <div className="md:col-span-5 flex flex-col justify-between space-y-3">
                    <div className="space-y-3">
                      
                      {/* FASE 2 */}
                      <div className="space-y-1.5">
                        <div className="px-1 pb-1 border-b border-amber-500/30">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
                            Fase 2 · Upgrade IoT & Precisión
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleNavClick('hardware')}
                          className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                            currentView === 'hardware'
                              ? 'bg-[#1C2C18] border-amber-400/70 shadow-sm'
                              : 'bg-[#0F2C1E] border-amber-500/25 hover:border-amber-400/70 hover:bg-[#143927]'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shrink-0 text-amber-300 mt-0.5">
                            <Activity className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-xs text-white group-hover:text-amber-200 transition-colors">
                                xKitsIoT
                              </span>
                              <ChevronRight className="w-4 h-4 text-amber-400/70 group-hover:translate-x-0.5 transition-all shrink-0" />
                            </div>
                            <span className="text-[10px] font-mono text-amber-300/90 block">Solo Clientes Fase 1</span>
                            <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug mt-0.5">
                              Sondas FDR, LoRaWAN, LiFePO4 y drones/cámaras 4G.
                            </span>
                          </div>
                        </button>
                      </div>

                      {/* FASE 3 */}
                      <div className="space-y-1.5">
                        <div className="px-1 pb-1 border-b border-teal-500/30">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-400">
                            Fase 3 · Territorio & Impacto
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleNavClick('rewild-hub')}
                          className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                            currentView === 'rewild-hub'
                              ? 'bg-[#0E2F2C] border-teal-400/70 shadow-sm'
                              : 'bg-[#0F2C1E] border-teal-500/25 hover:border-teal-400/70 hover:bg-[#143927]'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/50 flex items-center justify-center shrink-0 text-teal-300 mt-0.5">
                            <Trees className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-xs text-white group-hover:text-teal-200 transition-colors">
                                xTerritorio & Living Lab
                              </span>
                              <ChevronRight className="w-4 h-4 text-teal-400/70 group-hover:translate-x-0.5 transition-all shrink-0" />
                            </div>
                            <span className="text-[10px] font-mono text-teal-300/90 block">Parral · B2G / Cuencas</span>
                            <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug mt-0.5">
                              Municipios, APRs, JVRL y Living Lab donde Rudi.
                            </span>
                          </div>
                        </button>
                      </div>

                      {/* TIENDA */}
                      <div className="space-y-1.5">
                        <div className="px-1 pb-1 border-b border-emerald-800/60">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300/80">
                            Tienda & Suministros
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleNavClick('store')}
                          className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                            currentView === 'store'
                              ? 'bg-[#1C2C18] border-amber-400/70 shadow-sm'
                              : 'bg-[#0F2C1E] border-emerald-500/25 hover:border-amber-400/60 hover:bg-[#143927]'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-400/45 flex items-center justify-center shrink-0 text-amber-300">
                            <ShoppingBag className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="font-bold text-xs text-white group-hover:text-amber-200 transition-colors block">
                              Tienda AgroTech
                            </span>
                            <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug">
                              Bio-insumos, preparados y herramientas.
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-amber-400/70 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="pt-3 mt-3 border-t border-emerald-800/70 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavClick('roadmap')}
                    className={`flex-1 py-2 px-3 rounded-xl border transition-all flex items-center justify-center gap-2 font-mono text-[11px] font-bold cursor-pointer ${
                      currentView === 'roadmap' || currentView === 'roadmap-productos'
                        ? 'bg-amber-500 text-[#0B2519] border-amber-300 shadow-sm'
                        : 'bg-[#123524] hover:bg-emerald-800 border-amber-400/50 hover:border-amber-300 text-amber-300 hover:text-white'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Roadmap Oficial en 3 Fases</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('vault', 'products')}
                    className="py-2 px-3 rounded-xl bg-[#0F2C1E] hover:bg-[#143927] border border-emerald-500/35 hover:border-emerald-400 text-emerald-200 hover:text-white transition-all flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Catálogo Técnico</span>
                  </button>
                </div>

              </div>
            )}
          </div>

          {/* Bóveda Tab */}
          <button
            onClick={() => handleNavClick('vault')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              currentView === 'vault' || currentView === 'docs'
                ? 'bg-purple-900 text-purple-100 border border-purple-400/50 shadow-sm'
                : 'text-emerald-100/80 hover:text-white hover:bg-emerald-900/60'
            }`}
            title="Bóveda de Arquitectura de Datos, Modelos Biofísicos y Papers Canónicos"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Bóveda</span>
          </button>

          {/* Comunidad (Dropdown: Red & Sé Parte) */}
          <div className="relative" ref={communityRef}>
            <button
              onClick={() => setCommunityDropdownOpen(!communityDropdownOpen)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold transition-all ${
                ['community', 'join', 'community-join'].includes(currentView) || communityDropdownOpen
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-emerald-100/80 hover:text-white hover:bg-emerald-900/60'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span>Comunidad</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${communityDropdownOpen ? 'rotate-180 text-amber-400' : 'text-emerald-400'}`} />
            </button>

            {communityDropdownOpen && (
              <div className="absolute top-full left-0 mt-2.5 w-80 bg-[#081C13] rounded-2xl border border-emerald-500/40 p-2.5 space-y-2 shadow-[0_20px_50px_rgba(0,0,0,0.6)] animate-fadeIn z-50">
                {/* 1. Red & Actividades */}
                <button
                  type="button"
                  onClick={() => handleNavClick('community')}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                    currentView === 'community'
                      ? 'bg-[#123524] border-emerald-400/70'
                      : 'bg-[#0F2C1E] border-emerald-500/25 hover:border-emerald-400/70 hover:bg-[#143927]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0 text-emerald-300">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-xs text-white block">Red & Actividades</span>
                    <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug">Foros, alianzas de campo y encuentros comunitarios.</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-emerald-400/70 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>

                {/* 2. Sé Parte (Membresías) */}
                <button
                  type="button"
                  onClick={() => handleNavClick('join')}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer group ${
                    currentView === 'join' || currentView === 'community-join'
                      ? 'bg-[#1C2C18] border-amber-400/70'
                      : 'bg-[#0F2C1E] border-amber-500/30 hover:border-amber-400/70 hover:bg-[#143927]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shrink-0 text-rose-400">
                    <Heart className="w-4 h-4 animate-pulse" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs text-amber-300">Sé Parte (Membresías)</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                    </div>
                    <span className="text-[11px] text-emerald-100/75 font-sans block leading-snug">Apoyo a la transición agroecológica y beneficios.</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-amber-400/70 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              </div>
            )}
          </div>

          {/* Cursos */}
          <button
            onClick={() => handleNavClick('courses')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              currentView === 'courses'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-emerald-100/80 hover:text-white hover:bg-emerald-900/60'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            <span>Cursos</span>
          </button>

          {/* Blog */}
          <button
            onClick={() => handleNavClick('blog')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              currentView === 'blog'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-emerald-100/80 hover:text-white hover:bg-emerald-900/60'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5 text-emerald-400" />
            <span>Blog</span>
          </button>

          {/* Equipo */}
          <button
            onClick={() => handleNavClick('somos')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              currentView === 'somos'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-emerald-100/80 hover:text-white hover:bg-emerald-900/60'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Somos</span>
          </button>

        </nav>

        {/* Action Buttons & Internal Partner Access */}
        <div className="flex items-center gap-2.5">

          {/* Panel de Administrador de la web (vista interna de esta misma app) */}
          <button
            onClick={() => handleNavClick('internal')}
            title="Panel de Administrador • Acceso Interno Socios"
            aria-label="Panel de Administrador"
            className={`p-2 rounded-xl border transition-all shadow-sm flex items-center justify-center ${
              currentView === 'internal' || currentView === 'social'
                ? 'bg-amber-500 border-amber-400 text-[#0B2519]'
                : 'bg-[#071A11] border-amber-500/50 text-amber-400 hover:bg-amber-500 hover:text-[#0B2519]'
            }`}
          >
            <Lock className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenPitchDeck}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-[#0B2519] font-sans font-extrabold text-xs shadow-md hover:brightness-110 active:scale-95 transition-all"
          >
            <Presentation className="w-4 h-4 text-[#0B2519]" />
            <span>Pitch Deck</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-emerald-950 border border-emerald-800 text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-emerald-800 flex flex-col gap-1.5 font-sans text-xs animate-fadeIn bg-[#0B2519] p-4 rounded-2xl shadow-xl">
          <button onClick={() => handleNavClick('landing')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Inicio</span>
          </button>

          <button onClick={() => handleNavClick('vault')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-purple-200 font-bold bg-purple-950/80 border border-purple-500/40 hover:bg-purple-900">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Bóveda</span>
          </button>

          {/* 1. xAgroAlerta (WhatsApp) */}
          <div className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-950 to-[#071810] border border-emerald-500/50 space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>1. xAgroAlerta (WhatsApp 60s)</span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-emerald-900/60 text-[10px] font-mono">
              <button onClick={() => handleNavClick('landing')} className="text-emerald-300 hover:text-white flex items-center gap-1">
                <span>Ver Catálogo</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <a 
                href="https://wa.me/56976696142?text=Hola%20AgroTech,%20quiero%20activar%20xAgroAlerta%20para%20mi%20predio" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-emerald-300 hover:text-white flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40"
              >
                <span>Activar WhatsApp</span>
                <Globe className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* 3. AgriTwin 3D Flagship */}
          <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 space-y-2">
            <button onClick={() => handleNavClick('agritwin')} className="w-full flex items-center gap-2 text-left text-white font-bold">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>3. AgriTwin (Gemelo Digital 3D)</span>
            </button>
            <div className="flex items-center justify-between pt-1 border-t border-emerald-900/60 text-[10px] font-mono">
              <button onClick={() => handleNavClick('agritwin')} className="text-emerald-300 hover:text-white flex items-center gap-1">
                <span>Ver Showcase</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <a 
                href="https://danisantanderurrutia-coder.github.io/agritwin-app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-amber-300 hover:text-white flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/30"
              >
                <span>Carta Ejecutiva B2B</span>
                <Globe className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* 2. 5°E · Quinto Elemento */}
          <button onClick={() => handleNavClick('quinto-elemento')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <div className="w-6 h-6 rounded-md overflow-hidden border border-cyan-400/50 bg-[#05111B] shrink-0">
              <img src={resolveAsset('./assets/5e-logos/logo-01.jpg')} alt="5°E" className="w-full h-full object-cover" />
            </div>
            <span>2. 5°E · Quinto Elemento</span>
          </button>

          {/* Fase 2: xKitsIoT */}
          <button onClick={() => handleNavClick('hardware')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>xKitsIoT (Fase 2: Precisión & Teledetección)</span>
          </button>

          {/* Fase 3: xTerritorio */}
          <button onClick={() => handleNavClick('rewild-hub')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <Trees className="w-4 h-4 text-emerald-400" />
            <span>xTerritorio & Living Lab (Parral)</span>
          </button>

          {/* 6. Tienda */}
          <button onClick={() => handleNavClick('store')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>Tienda AgroTech</span>
          </button>

          {/* 7. Roadmap */}
          <button onClick={() => handleNavClick('roadmap')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-amber-300 font-bold bg-emerald-950/80 border border-emerald-500/40 hover:bg-emerald-900">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Roadmap Oficial en 3 Fases</span>
          </button>

          {/* Comunidad (Red & Sé Parte) */}
          <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 space-y-1.5 my-1">
            <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider block px-1">
              Comunidad
            </span>
            <button onClick={() => handleNavClick('community')} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900 transition-colors">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Red & Actividades</span>
            </button>
            <button onClick={() => handleNavClick('join')} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-amber-300 font-bold bg-amber-950/40 border border-amber-400/40 hover:bg-amber-950 transition-colors">
              <Heart className="w-4 h-4 text-rose-400 animate-pulse" />
              <span>✨ Sé Parte (Membresías)</span>
            </button>
          </div>

          <button onClick={() => handleNavClick('courses')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>Cursos</span>
          </button>

          <button onClick={() => handleNavClick('blog')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <Newspaper className="w-4 h-4 text-emerald-400" />
            <span>Blog</span>
          </button>

          <button onClick={() => handleNavClick('somos')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white hover:bg-emerald-900">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Somos</span>
          </button>

          <button onClick={() => handleNavClick('internal')} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-amber-400 font-bold bg-amber-950/40 border border-amber-500/30">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>Panel de Administrador</span>
          </button>
        </div>
      )}
    </header>
  );
};
