import React, { useState } from 'react';
import { PRODUCT_PORTFOLIO } from '../data/mockData';
import { ProductLine } from '../types';
import { resolveAsset } from '../utils/assets';
import { 
  FileText, Cpu, Activity, Globe, Leaf, GraduationCap, BookOpen, Camera,
  Layers, CheckCircle, ArrowUpRight, DollarSign, Target, Info, Download, X,
  Zap, Smartphone, ShieldAlert, Sparkles, Database, ArrowRight
} from 'lucide-react';

export const ProductPortfolioSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductLine>(PRODUCT_PORTFOLIO[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [phaseFilter, setPhaseFilter] = useState<'all' | 1 | 2 | 3>('all');

  const getIcon = (name: string) => {
    switch (name) {
      case 'FileText': return FileText;
      case 'Cpu': return Cpu;
      case 'Activity': return Activity;
      case 'Globe': return Globe;
      case 'Leaf': return Leaf;
      case 'GraduationCap': return GraduationCap;
      case 'BookOpen': return BookOpen;
      case 'Camera': return Camera;
      default: return Layers;
    }
  };

  const handleOpenDetail = (product: ProductLine) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const filteredProducts = phaseFilter === 'all' 
    ? PRODUCT_PORTFOLIO 
    : PRODUCT_PORTFOLIO.filter(p => p.phase === phaseFilter);

  return (
    <section id="products" className="py-12 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-10">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-sans font-bold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>Arquitectura Oficial en 3 Fases · Separación de Mundos</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2519]">
              Catálogo Oficial: <span className="text-amber-600">Satelital, Gemelo Operativo & Puente Ecológico</span>
            </h2>
            
            <p className="text-slate-600 text-base font-serif">
              Antes llamábamos <em>AgriTwin</em> a todo. Hoy separamos explícitamente dos mundos: el simulador satelital territorial de cuenca (<strong>5°E · Quinto Elemento</strong>) y el gemelo digital operativo 3D del predio (<strong>AgriTwin</strong>), conectados por el puente ecológico <strong>xEcosystemMonitor</strong>.
            </p>
          </div>

          {/* Phase Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-sans">
            <button
              onClick={() => setPhaseFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                phaseFilter === 'all'
                  ? 'bg-emerald-800 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todos ({PRODUCT_PORTFOLIO.length})
            </button>
            <button
              onClick={() => setPhaseFilter(1)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1 ${
                phaseFilter === 1
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-blue-700'
              }`}
            >
              <Zap className="w-3 h-3 text-amber-300" />
              <span>Fase 1: Software ($0 Stock)</span>
            </button>
            <button
              onClick={() => setPhaseFilter(2)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                phaseFilter === 2
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-amber-700'
              }`}
            >
              <span>Fase 2: xKitsIoT & Precisión</span>
            </button>
            <button
              onClick={() => setPhaseFilter(3)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                phaseFilter === 3
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-purple-700'
              }`}
            >
              <span>Fase 3: xTerritorio</span>
            </button>
          </div>
        </div>

        {/* Nomenclatura Provisional ("xNombre") + Separación de Mundos */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300/80 flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 font-black flex items-center justify-center shrink-0 font-mono text-xs">
            x
          </div>
          <div className="space-y-0.5 text-xs">
            <h4 className="font-bold text-amber-950 uppercase tracking-wide font-sans">
              Dos Mundos Insignia (5°E & AgriTwin) + Nomenclatura "xNombre" en Módulos Complementarios
            </h4>
            <p className="text-amber-900/90 font-serif leading-relaxed">
              Nuestra arquitectura separa la <strong>inteligencia satelital territorial de cuenca</strong> (<strong>5°E · Quinto Elemento</strong>) de la <strong>operación viva 3D puertas adentro del predio</strong> (<strong>AgriTwin</strong>), unidos capa a capa por <code>xEcosystemMonitor</code>. Los módulos de soporte llevan el prefijo provisional <strong>"x"</strong> (<code>xAgroAlerta</code>, <code>xKeyline</code>, <code>xVisionyVuelo</code>, <code>xKitsIoT</code>, <code>xTerritorio</code>) mientras cerramos su marca comercial.
            </p>
          </div>
        </div>

        {/* ROADMAP / DATA FLYWHEEL STRATEGY BANNER */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0B2519] via-[#0D3322] to-[#0A1A12] text-white border border-emerald-500/30 shadow-lg grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">1. ENTRADA SIN FRICCIÓN (60S)</span>
            <h4 className="text-lg font-bold">1. xAgroAlerta (WhatsApp)</h4>
            <p className="text-xs text-emerald-200/80 font-serif leading-relaxed">
              Entrada gratuita con alertas tempranas y monetización en 1 clic adentro: Informe Predial Express (24h), Pasaporte Verde EUDR y Carpeta Técnica.
            </p>
          </div>

          <div className="space-y-1 border-y lg:border-y-0 lg:border-x border-white/10 py-4 lg:py-0 lg:px-6">
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">2. DOS MUNDOS + PUENTE ECOLÓGICO</span>
            <h4 className="text-lg font-bold flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg overflow-hidden border border-cyan-400/50 bg-[#05111B] shrink-0">
                <img src={resolveAsset('./assets/5e-logos/logo-01.jpg')} alt="5°E" className="w-full h-full object-cover" />
              </div>
              <span>5°E · Quinto Elemento ⇄ AgriTwin</span>
            </h4>
            <p className="text-xs text-emerald-200/80 font-serif leading-relaxed">
              4 Elementos territoriales + gobernanza de cuenca separados del gemelo operativo 3D (cultivos, Corte Vivo, ganado, energía), enlazados por <strong>xEcosystemMonitor</strong>, <strong>xKeyline</strong> y <strong>xVisionyVuelo</strong>.
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">3. FASES 2 & 3 (IOT & CUENCAS)</span>
            <h4 className="text-lg font-bold">xKitsIoT & xTerritorio</h4>
            <p className="text-xs text-emerald-200/80 font-serif leading-relaxed">
              Hardware IoT de precisión y teledetección agrícola solo para clientes de Fase 1; resiliencia de cuencas B2G y Living Lab en Parral (donde Rudi) en Fase 3.
            </p>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const Icon = getIcon(product.iconName);
            const isSelected = selectedProduct.id === product.id;
            const isAgroAlerta = product.id === 'agroalerta-pocket';

            return (
              <div
                key={product.id}
                onClick={() => handleOpenDetail(product)}
                className={`rounded-2xl p-6 border transition-all cursor-pointer group hover:-translate-y-1 flex flex-col justify-between ${
                  isAgroAlerta
                    ? 'border-2 border-emerald-500 bg-gradient-to-b from-emerald-50/50 via-white to-amber-50/20 shadow-md ring-2 ring-emerald-500/20 relative overflow-hidden'
                    : isSelected
                    ? 'border-emerald-600 shadow-md ring-2 ring-emerald-500/20 bg-white'
                    : 'border-slate-200 hover:border-emerald-500/50 shadow-sm bg-white'
                }`}
              >
                {/* Special Tag for AgroAlerta */}
                {isAgroAlerta && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-600 to-amber-500 text-white text-[9px] font-mono font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1 shadow-sm">
                    <Smartphone className="w-3 h-3" />
                    <span>MICRO-SAAS ESTRELLA · WHATSAPP 60S</span>
                  </div>
                )}

                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    {product.id === 'visor-satelital' ? (
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-cyan-400/50 bg-[#05111B] shadow-sm shrink-0">
                        <img
                          src={resolveAsset('./assets/5e-logos/logo-01.jpg')}
                          alt="5°E Quinto Elemento"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        isAgroAlerta
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-emerald-50 border border-emerald-200 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    )}

                    <div className="flex flex-col items-end">
                      <span className={`text-[10px] font-sans font-bold uppercase px-2.5 py-1 rounded border ${
                        product.phase === 1 
                          ? 'bg-blue-50 text-blue-800 border-blue-200' 
                          : product.phase === 2
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-purple-50 text-purple-800 border-purple-200'
                      }`}>
                        {product.phaseLabel || product.category}
                      </span>
                      <span className="text-xs text-slate-500 font-mono mt-1">Línea #{product.number}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors line-clamp-1">
                    {product.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-serif mt-2 line-clamp-2">
                    {product.tagline}
                  </p>
                </div>

                {/* Key specs highlight */}
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-slate-500">Modelo:</span>
                    <span className="text-amber-800 font-bold truncate max-w-[180px]">{product.businessModel}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-slate-500">Rango Precio:</span>
                    <span className="text-emerald-800 font-bold">{product.priceRange}</span>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-sans text-emerald-800 font-bold">
                    <span>Ver Ficha Técnica Completa</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Modal */}
        {modalOpen && selectedProduct && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
            <div className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative text-slate-900">
              
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-sans text-xs font-bold">
                  FICHA TÉCNICA • PRODUCTO #{selectedProduct.number}
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 border border-blue-300 font-sans text-xs font-bold">
                  {selectedProduct.phaseLabel || `Fase ${selectedProduct.phase}`}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-sans text-xs font-bold">
                  {selectedProduct.category}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2519]">
                  {selectedProduct.title}
                </h3>
                <p className="text-base text-slate-600 font-serif mt-1">
                  {selectedProduct.tagline}
                </p>
              </div>

              {/* Description */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
                {selectedProduct.description}
              </div>

              {/* Impact Metric Banner */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs font-sans flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold uppercase text-[10px] text-emerald-800 block">IMPACTO PROBADO EN CAMPO</span>
                  <span>{selectedProduct.impactMetric}</span>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#0B2519] font-sans uppercase flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-700" />
                  <span>Características Clave & Capacidad</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProduct.keyFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Specs Grid */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#0B2519] font-sans uppercase flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-amber-600" />
                  <span>Especificaciones Técnicas</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                  {Object.entries(selectedProduct.specs).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <span className="text-[10px] text-slate-500 block uppercase font-sans font-bold">{key}</span>
                      <span className="text-emerald-800 font-semibold block truncate">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Model & Target */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-sans text-xs">
                  <span className="text-amber-800 font-bold flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-amber-600" /> Modelo de Negocio & Precio
                  </span>
                  <p className="text-slate-900 font-bold">{selectedProduct.businessModel}</p>
                  <p className="text-emerald-800 font-bold">{selectedProduct.priceRange}</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-sans text-xs">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-emerald-700" /> Cliente Objetivo
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedProduct.targetAudience.map((target, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-white text-slate-700 text-[10px] border border-slate-300">
                        {target}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200">
                <a
                  href={`https://wa.me/56976696142?text=Hola%20AgroTech%20Chile,%20me%20interesa%20activar%20el%20producto:%20${encodeURIComponent(selectedProduct.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-sans font-bold hover:bg-emerald-600 transition-colors shadow-sm"
                >
                  <Smartphone className="w-4 h-4 text-amber-300" />
                  <span>Activar / Cotizar vía WhatsApp</span>
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert(`Ficha Técnica Oficial AgroTech Chile: ${selectedProduct.title}\nID: ${selectedProduct.id}\nFase: ${selectedProduct.phaseLabel}\nPrecio: ${selectedProduct.priceRange}\nModelo: ${selectedProduct.businessModel}`)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-xs font-sans font-medium hover:bg-slate-200 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ver Ficha Técnica</span>
                  </button>

                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
                  >
                    Cerrar
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
