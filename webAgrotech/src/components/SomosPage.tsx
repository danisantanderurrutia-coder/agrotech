import React from 'react';
import {
  Sprout, Compass, Eye, HeartHandshake, Users, GraduationCap,
  MapPin, ShieldCheck, Scale, Sparkles, MessageCircle, ArrowRight, Globe
} from 'lucide-react';
import { resolveAsset, handleImageFallback } from '../utils/assets';

interface SomosPageProps {
  onNavigate?: (viewId: string) => void;
}

interface TeamMemberCard {
  id: string;
  name: string;
  initials: string;
  role: string;
  location: string;
  flag: string;
  summary: string;
  tags: string[];
  avatarBg: string;
  cardBorder: string;
}

const CORE_TEAM: TeamMemberCard[] = [
  {
    id: 'daniel',
    name: 'Daniel Santander',
    initials: 'DS',
    role: 'Dirección Técnica, Producto y Ciencia del Territorio',
    location: 'Alemania / Chile',
    flag: '🇩🇪 🇨🇱',
    summary:
      'Geofísico y permacultor. Lidera el desarrollo de las herramientas digitales y traduce modelos de clima, agua y suelo en aplicaciones cotidianas para el campo.',
    tags: ['Clima & Suelos', 'Producto Digital'],
    avatarBg: 'bg-gradient-to-br from-emerald-600 to-teal-900',
    cardBorder: 'border-emerald-200 hover:border-emerald-500'
  },
  {
    id: 'carolina',
    name: 'Carolina Miranda',
    initials: 'CM',
    role: 'Metodología Agroecológica, Fondos y Campo',
    location: 'Chile',
    flag: '🇨🇱',
    summary:
      'Agroecóloga y permacultora. Articula el trabajo en terreno, el diseño de metodologías regenerativas y la gestión de fondos y alianzas comunitarias.',
    tags: ['Agroecología', 'Terreno & Fondos'],
    avatarBg: 'bg-gradient-to-br from-amber-500 to-orange-800',
    cardBorder: 'border-amber-200 hover:border-amber-500'
  },
  {
    id: 'daniela',
    name: 'Daniela Mendoza',
    initials: 'DM',
    role: 'Cartografía, Teledetección y Expansión',
    location: 'Colombia / Chile',
    flag: '🇨🇴 🇨🇱',
    summary:
      'Geógrafa con trayectoria en análisis territorial y agua. Valida la calidad cartográfica de nuestros mapas satelitales e impulsa la expansión en Latinoamérica.',
    tags: ['Cartografía', 'Agua & Cuencas'],
    avatarBg: 'bg-gradient-to-br from-teal-500 to-cyan-900',
    cardBorder: 'border-teal-200 hover:border-teal-500'
  },
  {
    id: 'rudiger',
    name: 'Rüdiger Kaatz ("Rudi")',
    initials: 'RK',
    role: 'Sistemas, Energía Autónoma y Living Lab Parral',
    location: 'Chile / Alemania',
    flag: '🇨🇱 🇩🇪',
    summary:
      'Ingeniero informático especialista en energía solar aislada y baterías recicladas. Lidera el Living Lab en Parral donde probamos cada solución en terreno real.',
    tags: ['Energía Solar', 'Living Lab Parral'],
    avatarBg: 'bg-gradient-to-br from-sky-600 to-slate-900',
    cardBorder: 'border-sky-200 hover:border-sky-500'
  },
  {
    id: 'cristian',
    name: 'Cristian Cantuarias',
    initials: 'CC',
    role: 'Interfaz 3D y Experiencia de Usuario',
    location: 'Chile',
    flag: '🇨🇱',
    summary:
      'Ingeniero informático y diseñador de interfaces. Construye la experiencia visual 3D para que cualquier persona pueda entender y usar sus datos sin fricción.',
    tags: ['Diseño 3D', 'UX Intuitiva'],
    avatarBg: 'bg-gradient-to-br from-indigo-600 to-slate-900',
    cardBorder: 'border-indigo-200 hover:border-indigo-500'
  },
  {
    id: 'ivannia-bolanos',
    name: 'Ivannia Bolaños',
    initials: 'IB',
    role: 'Economista Ecológica · Estrategia y Sostenibilidad',
    location: 'Costa Rica',
    flag: '🇨🇷',
    summary:
      'Economista e investigadora (CINPE – Universidad Nacional de Costa Rica) en desarrollo sostenible, finanzas sostenibles y transición baja en carbono. Aporta mirada de economía ecológica, datos y política pública.',
    tags: ['Economía Ecológica', 'Finanzas Sostenibles'],
    avatarBg: 'bg-gradient-to-br from-rose-600 to-amber-800',
    cardBorder: 'border-rose-200 hover:border-rose-500'
  }
];

const COMMERCIAL_FRONT: TeamMemberCard[] = [
  {
    id: 'francisco',
    name: 'Francisco Ipinza ("Pancho")',
    initials: 'FI',
    role: 'Desarrollo Comercial y Alianzas',
    location: 'Chile',
    flag: '🇨🇱',
    summary:
      'Especialista en desarrollo de negocios y vinculación comercial. Impulsa alianzas con productores, viñas, agroindustrias y proyectos territoriales.',
    tags: ['Alianzas', 'Desarrollo Comercial'],
    avatarBg: 'bg-gradient-to-br from-blue-600 to-indigo-900',
    cardBorder: 'border-blue-200 hover:border-blue-500'
  },
  {
    id: 'wladimir',
    name: 'Wladimir Gutiérrez',
    initials: 'WG',
    role: 'Finanzas, Economía Social y Vinculación Comunitaria',
    location: 'Chile',
    flag: '🇨🇱',
    summary:
      'Economista y gestor de proyectos con experiencia en economía social. Articula modelos financieros sostenibles y el vínculo con cooperativas, comités de agua y organizaciones locales.',
    tags: ['Economía Social', 'Finanzas'],
    avatarBg: 'bg-gradient-to-br from-purple-600 to-indigo-900',
    cardBorder: 'border-purple-200 hover:border-purple-500'
  },
  {
    id: 'luis',
    name: 'Luis González',
    initials: 'LG',
    role: 'Infraestructura en Terreno, Cámaras 4G y Drones',
    location: 'Chile',
    flag: '🇨🇱',
    summary:
      'Especialista en telecomunicaciones rurales, energía solar, cámaras 4G y operación de drones. Lidera los despliegues físicos y el soporte técnico directo en campo.',
    tags: ['Terreno & Drones', 'Conectividad Rural'],
    avatarBg: 'bg-gradient-to-br from-emerald-700 to-slate-900',
    cardBorder: 'border-emerald-200 hover:border-emerald-500'
  }
];

const ADVISORS_AND_MASTERS: TeamMemberCard[] = [
  {
    id: 'julio-perez',
    name: 'Julio Pérez',
    initials: 'JP',
    role: 'Arquitecto y Permacultor · Escuela de Permacultura de Chile',
    location: 'Chile',
    flag: '🇨🇱',
    summary:
      'Referente latinoamericano en diseño bioclimático, cosecha de agua y diseño predial Keyline. Nos guía en la armonía entre infraestructura, agua y paisaje.',
    tags: ['Diseño Keyline', 'Bioarquitectura'],
    avatarBg: 'bg-gradient-to-br from-emerald-700 to-amber-900',
    cardBorder: 'border-emerald-300 hover:border-emerald-600'
  }
];

const COLLABORATION_PRINCIPLES = [
  {
    icon: Sprout,
    title: 'Cuidado real de los ecosistemas',
    text: 'Cada proyecto y herramienta busca regenerar suelos, cuidar el agua y fortalecer la resiliencia frente a la crisis climática.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparencia y conocimiento abierto',
    text: 'Explicamos con claridad qué mide un dato, qué estima un modelo y qué decisiones permite tomar, sin cajas negras ni promesas infladas.'
  },
  {
    icon: Scale,
    title: 'Colaboración flexible y retribución justa',
    text: 'Trabajamos en red con profesionales, técnicos de terreno, investigadores y aliados comerciales según cada proyecto, respetando los tiempos y aportes de cada persona.'
  },
  {
    icon: HeartHandshake,
    title: 'Autonomía para personas y comunidades',
    text: 'No buscamos crear dependencia tecnológica: diseñamos herramientas accesibles para que productores y comunidades ganen soberanía sobre su territorio.'
  }
];

export const SomosPage: React.FC<SomosPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 pb-20 animate-fadeIn">
      {/* ─── 1. HERO VIVO CON FOTOGRAFÍA DE TERRITORIO Y ESENCIA ─── */}
      <section className="relative overflow-hidden bg-[#0B2519] text-white border-b border-emerald-900/60">
        <img
          src={resolveAsset('./img-forest-rewild.jpg')}
          alt="Bosque y territorio vivo del Maule"
          onError={(e) => handleImageFallback(e, './img-forest-rewild.jpg')}
          className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071911]/85 via-[#0B2519]/80 to-[#0B2519]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-8 py-16 sm:py-24 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-400/40 text-emerald-200 text-xs font-sans font-bold backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Quiénes Somos · Tecnología en armonía con la vida</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-100 text-xs font-sans backdrop-blur-sm">
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <span>🇨🇱 Chile · 🇩🇪 Alemania · 🇨🇴 Colombia · 🇨🇷 Costa Rica</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
                Innovación, tecnología y naturaleza{' '}
                <span className="bg-gradient-to-r from-amber-300 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
                  en equilibrio.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-emerald-50/90 font-serif leading-relaxed max-w-2xl">
                Somos una marca que cree en un futuro donde la innovación, la tecnología y la naturaleza conviven en equilibrio. Buscamos conectar el conocimiento con las personas para transformar realidades, generar oportunidades y promover una forma de desarrollo más consciente, sostenible y humana, donde el progreso se construya en armonía con la vida y las futuras generaciones.
              </p>
            </div>

            {/* Tarjeta Viva del Living Lab en Terreno */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl overflow-hidden border border-emerald-400/30 bg-[#081C13]/90 shadow-2xl backdrop-blur-md">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={resolveAsset('./img-agri-hub-farm.jpg')}
                    alt="Living Lab Parral en terreno"
                    onError={(e) => handleImageFallback(e, './img-agri-hub-farm.jpg')}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081C13] via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-amber-400 text-[#0B2519] text-[10px] font-sans font-extrabold uppercase tracking-wider">
                    Living Lab · Parral, Maule
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-xs font-bold text-white">
                    Con las botas en la tierra y los ojos en el horizonte
                  </p>
                  <p className="text-[11px] text-emerald-100/75 font-serif leading-relaxed">
                    Cada aplicación y paquete tecnológico nace de problemas reales del campo y se prueba en terreno junto a productores y comunidades.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-16 -mt-8 relative z-20">
        {/* ─── 2. PROPÓSITO, MISIÓN Y VISIÓN (TARJETAS VIVAS DE ALTO CONTRASTE) ─── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border-t-4 border-t-emerald-600 border-x border-b border-slate-200 p-6 sm:p-7 shadow-lg space-y-3 hover:-translate-y-1 transition-transform">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Sprout className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0B2519]">Propósito</h2>
            <p className="text-sm text-slate-700 font-serif leading-relaxed">
              Poner tecnología y conocimiento al alcance de todos para cuidar y regenerar la naturaleza que hace posible nuestra vida y nuestro futuro.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-t-4 border-t-amber-500 border-x border-b border-slate-200 p-6 sm:p-7 shadow-lg space-y-3 hover:-translate-y-1 transition-transform">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0B2519]">Misión</h2>
            <p className="text-sm text-slate-700 font-serif leading-relaxed">
              Desarrollar aplicaciones y paquetes tecnológicos simples y accesibles que traduzcan la ciencia y los datos en herramientas cotidianas, para que personas, productores y comunidades puedan producir, cuidar y comercializar desde el respeto a los ecosistemas.
            </p>
          </div>

          <div className="bg-white rounded-3xl border-t-4 border-t-teal-600 border-x border-b border-slate-200 p-6 sm:p-7 shadow-lg space-y-3 hover:-translate-y-1 transition-transform">
            <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0B2519]">Visión</h2>
            <p className="text-sm text-slate-700 font-serif leading-relaxed">
              Un futuro de personas y comunidades autónomas frente a la crisis, donde la tecnología nos permite proteger y regenerar el entorno, resguardar nuestra vida y construir economías autónomas y soberanas.
            </p>
          </div>
        </section>

        {/* ─── 3. EQUIPO NÚCLEO + ASESORES Y MAESTROS ─── */}
        <section className="space-y-10 pt-2">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-sans font-bold">
                <Users className="w-3.5 h-3.5 text-emerald-700" />
                <span>Las Personas Detrás del Proyecto</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2519]">
                Equipo Núcleo, Asesores y Maestros
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-serif">
                Un equipo multidisciplinario que cruza geofísica, agroecología, cartografía, energía autónoma, diseño 3D, permacultura y economía ecológica.
              </p>
            </div>
          </div>

          {/* Equipo Núcleo */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h3 className="text-xs font-sans font-extrabold uppercase tracking-wider text-emerald-900">
                Equipo Núcleo ({CORE_TEAM.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_TEAM.map((member) => (
                <div
                  key={member.id}
                  className={`rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 ${member.cardBorder}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl ${member.avatarBg} text-white font-sans font-black text-sm flex items-center justify-center shrink-0 shadow-sm`}>
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-base font-extrabold text-[#0B2519] truncate">{member.name}</h4>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{member.location}</span>
                          <span className="ml-1">{member.flag}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs font-sans font-bold text-emerald-800 leading-snug">
                      {member.role}
                    </p>

                    <p className="text-xs text-slate-600 font-serif leading-relaxed">
                      {member.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-sans font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frente Comercial */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <h3 className="text-xs font-sans font-extrabold uppercase tracking-wider text-amber-900">
                Frente Comercial ({COMMERCIAL_FRONT.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMMERCIAL_FRONT.map((member) => (
                <div
                  key={member.id}
                  className={`rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 ${member.cardBorder}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl ${member.avatarBg} text-white font-sans font-black text-sm flex items-center justify-center shrink-0 shadow-sm`}>
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-base font-extrabold text-[#0B2519] truncate">{member.name}</h4>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{member.location}</span>
                          <span className="ml-1">{member.flag}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs font-sans font-bold text-amber-900 leading-snug">
                      {member.role}
                    </p>

                    <p className="text-xs text-slate-600 font-serif leading-relaxed">
                      {member.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 text-[10px] font-sans font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Asesores y Maestros */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-amber-600" />
              <h3 className="text-xs font-sans font-extrabold uppercase tracking-wider text-amber-900">
                Asesores y Maestros ({ADVISORS_AND_MASTERS.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ADVISORS_AND_MASTERS.map((advisor) => (
                <div
                  key={advisor.id}
                  className={`rounded-3xl border bg-gradient-to-br from-white to-amber-50/30 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 ${advisor.cardBorder}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl ${advisor.avatarBg} text-white font-sans font-black text-sm flex items-center justify-center shrink-0 shadow-sm`}>
                        {advisor.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-base font-extrabold text-[#0B2519]">{advisor.name}</h4>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{advisor.location}</span>
                          <span className="ml-1">{advisor.flag}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs font-sans font-bold text-amber-900 leading-snug">
                      {advisor.role}
                    </p>

                    <p className="text-xs text-slate-700 font-serif leading-relaxed">
                      {advisor.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-amber-200/60">
                    {advisor.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-amber-100/80 text-amber-950 text-[10px] font-sans font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 4. CÓMO TRABAJAMOS Y GOBERNANZA ABIERTA (BLOQUE INMERSIVO) ─── */}
        <section className="rounded-3xl bg-[#0B2519] text-white border border-emerald-700/50 p-7 sm:p-12 shadow-xl space-y-8 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-500/40 text-amber-300 text-xs font-sans font-bold">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Cómo Trabajamos & Gobernanza</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Una red abierta para colaborar bajo principios claros
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 font-serif leading-relaxed">
              Además de nuestro equipo núcleo, colaboramos de forma abierta y por proyecto con profesionales independientes, técnicos de terreno, organizaciones locales y aliados comerciales. Creemos en una gobernanza transparente y horizontal: si compartimos estos principios, podemos construir juntos.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COLLABORATION_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-white/5 border border-emerald-500/25 hover:border-amber-400/50 transition-colors space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-amber-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-xs text-emerald-100/80 font-serif leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="relative z-10 pt-5 border-t border-emerald-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-emerald-100/90 font-serif">
              ¿Te gustaría colaborar en un proyecto, probar nuestras herramientas en tu territorio o sumarte a nuestra red?
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://wa.me/56976696142?text=Hola%20AgroTech,%20me%20gustar%C3%ADa%20conversar%20para%20colaborar%20con%20ustedes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B2519] font-sans text-xs font-extrabold transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Conversemos por WhatsApp</span>
              </a>
              {onNavigate && (
                <button
                  onClick={() => onNavigate('community')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Ver Comunidad</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
