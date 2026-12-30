import React from 'react';
import {
  Sprout, Compass, Eye, HeartHandshake, Users, GraduationCap,
  MapPin, ShieldCheck, Scale, Sparkles, MessageCircle, ArrowRight
} from 'lucide-react';

interface SomosPageProps {
  onNavigate?: (viewId: string) => void;
}

interface TeamMemberCard {
  id: string;
  name: string;
  role: string;
  location: string;
  summary: string;
  accent: string;
}

const CORE_TEAM: TeamMemberCard[] = [
  {
    id: 'daniel',
    name: 'Daniel Santander',
    role: 'Dirección Técnica, Producto y Ciencia del Territorio',
    location: 'Friburgo, Alemania / Maule, Chile',
    summary:
      'Geofísico y permacultor. Lidera el desarrollo de las herramientas digitales y traduce modelos de clima, agua y suelo en aplicaciones simples para el campo.',
    accent: 'border-emerald-500/40 bg-emerald-50/40'
  },
  {
    id: 'carolina',
    name: 'Carolina Miranda',
    role: 'Metodología Agroecológica, Fondos y Trabajo de Campo',
    location: 'Región del Maule, Chile',
    summary:
      'Agroecóloga y permacultora. Articula el trabajo en terreno, el diseño de metodologías regenerativas y la gestión de fondos y alianzas comunitarias.',
    accent: 'border-amber-500/40 bg-amber-50/40'
  },
  {
    id: 'daniela',
    name: 'Daniela Mendoza',
    role: 'Cartografía, Teledetección y Expansión',
    location: 'Bogotá, Colombia / Maule, Chile',
    summary:
      'Geógrafa con trayectoria en análisis territorial y agua. Valida la calidad cartográfica de nuestros mapas satelitales e impulsa la expansión en Latinoamérica.',
    accent: 'border-teal-500/40 bg-teal-50/40'
  },
  {
    id: 'rudiger',
    name: 'Rüdiger Kaatz ("Rudi")',
    role: 'Sistemas, Energía Autónoma y Living Lab Parral',
    location: 'Parral, Maule, Chile',
    summary:
      'Ingeniero informático especialista en energía solar aislada y baterías recicladas. Lidera el Living Lab en Parral donde probamos cada solución en condiciones reales.',
    accent: 'border-sky-500/40 bg-sky-50/40'
  },
  {
    id: 'cristian',
    name: 'Cristian Cantuarias',
    role: 'Interfaz 3D y Experiencia de Usuario',
    location: 'Chile',
    summary:
      'Ingeniero informático y diseñador de interfaces. Construye la experiencia visual 3D para que cualquier persona pueda entender y usar sus datos sin fricción.',
    accent: 'border-indigo-500/40 bg-indigo-50/40'
  }
];

const ADVISORS_AND_MASTERS: TeamMemberCard[] = [
  {
    id: 'julio-perez',
    name: 'Julio Pérez',
    role: 'Arquitecto y Permacultor · Escuela de Permacultura de Chile',
    location: 'Chile',
    summary:
      'Referente latinoamericano en diseño bioclimático, cosecha de agua y diseño predial Keyline. Nos guía en la armonía entre infraestructura, agua y paisaje.',
    accent: 'border-emerald-600/40 bg-white'
  },
  {
    id: 'ivannia-bolanos',
    name: 'Ivannia Bolaños',
    role: 'Economista Ecológica · CINPE, Universidad Nacional de Costa Rica',
    location: 'Costa Rica',
    summary:
      'Economista e investigadora en desarrollo sostenible, finanzas sostenibles y transición baja en carbono. Aporta mirada de economía ecológica, análisis de datos y política pública.',
    accent: 'border-amber-600/40 bg-white'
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
      {/* ─── 1. HERO: ESENCIA ─── */}
      <section className="bg-[#0B2519] text-white border-b border-emerald-900/60 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 text-xs font-sans font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Quiénes Somos · Maule, Chile y Red Internacional</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Innovación, tecnología y naturaleza{' '}
            <span className="text-amber-400">en equilibrio.</span>
          </h1>

          <p className="text-base sm:text-lg text-emerald-100/90 font-serif leading-relaxed max-w-3xl mx-auto">
            Somos una marca que cree en un futuro donde la innovación, la tecnología y la naturaleza conviven en equilibrio. Buscamos conectar el conocimiento con las personas para transformar realidades, generar oportunidades y promover una forma de desarrollo más consciente, sostenible y humana, donde el progreso se construya en armonía con la vida y las futuras generaciones.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-16 pt-12">
        {/* ─── 2. PROPÓSITO, MISIÓN Y VISIÓN ─── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-2 text-emerald-800 font-sans text-xs font-bold uppercase tracking-wider">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span>Propósito</span>
            </div>
            <p className="text-sm text-slate-700 font-serif leading-relaxed">
              Poner tecnología y conocimiento al alcance de todos para cuidar y regenerar la naturaleza que hace posible nuestra vida y nuestro futuro.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-2 text-amber-800 font-sans text-xs font-bold uppercase tracking-wider">
              <Compass className="w-4 h-4 text-amber-600" />
              <span>Misión</span>
            </div>
            <p className="text-sm text-slate-700 font-serif leading-relaxed">
              Desarrollar aplicaciones y paquetes tecnológicos simples y accesibles que traduzcan la ciencia y los datos en herramientas cotidianas, para que personas, productores y comunidades puedan producir, cuidar y comercializar desde el respeto a los ecosistemas.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-2 text-teal-800 font-sans text-xs font-bold uppercase tracking-wider">
              <Eye className="w-4 h-4 text-teal-600" />
              <span>Visión</span>
            </div>
            <p className="text-sm text-slate-700 font-serif leading-relaxed">
              Un futuro de personas y comunidades autónomas frente a la crisis, donde la tecnología nos permite proteger y regenerar el entorno, resguardar nuestra vida y construir economías autónomas y soberanas.
            </p>
          </div>
        </section>

        {/* ─── 3. EQUIPO + ASESORES Y MAESTROS (JUNTOS Y SIMPLIFICADOS) ─── */}
        <section className="space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-emerald-800 font-sans text-xs font-bold uppercase tracking-wider">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>Las Personas Detrás del Proyecto</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2519]">
              Equipo Núcleo, Asesores y Maestros
            </h2>
            <p className="text-sm text-slate-600 font-serif">
              Unimos ciencia, campo, diseño y territorio entre Chile, Alemania, Colombia y Costa Rica.
            </p>
          </div>

          {/* Equipo Núcleo */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              Equipo Núcleo ({CORE_TEAM.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_TEAM.map((member) => (
                <div
                  key={member.id}
                  className={`rounded-2xl border p-5 shadow-xs space-y-2.5 bg-white ${member.accent}`}
                >
                  <div>
                    <h4 className="text-base font-extrabold text-[#0B2519]">{member.name}</h4>
                    <p className="text-xs font-sans font-bold text-emerald-800 mt-0.5">{member.role}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{member.location}</span>
                    </p>
                  </div>
                  <p className="text-xs text-slate-700 font-serif leading-relaxed">
                    {member.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Asesores y Maestros */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              <GraduationCap className="w-4 h-4 text-amber-600" />
              <span>Asesores y Maestros ({ADVISORS_AND_MASTERS.length})</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ADVISORS_AND_MASTERS.map((advisor) => (
                <div
                  key={advisor.id}
                  className={`rounded-2xl border p-5 shadow-xs space-y-2.5 ${advisor.accent}`}
                >
                  <div>
                    <h4 className="text-base font-extrabold text-[#0B2519]">{advisor.name}</h4>
                    <p className="text-xs font-sans font-bold text-amber-800 mt-0.5">{advisor.role}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{advisor.location}</span>
                    </p>
                  </div>
                  <p className="text-xs text-slate-700 font-serif leading-relaxed">
                    {advisor.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 4. CÓMO TRABAJAMOS Y GOBERNANZA ABIERTA ─── */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-sans font-bold">
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-700" />
              <span>Cómo Trabajamos & Gobernanza</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2519]">
              Una red abierta para colaborar bajo principios claros
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-serif leading-relaxed">
              Además de nuestro equipo núcleo, colaboramos de forma abierta y por proyecto con profesionales independientes, técnicos de terreno, organizaciones locales y aliados comerciales. Creemos en una gobernanza transparente y horizontal: no importa si eres agricultor, investigador, técnico o parte de una comunidad, si compartimos estos principios podemos construir juntos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COLLABORATION_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-[#0B2519]">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 font-serif leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-700 font-serif">
              ¿Te gustaría colaborar en un proyecto, probar nuestras herramientas en tu territorio o sumarte a nuestra red?
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://wa.me/56976696142?text=Hola%20AgroTech,%20me%20gustar%C3%ADa%20conversar%20para%20colaborar%20con%20ustedes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-sans text-xs font-bold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Conversemos por WhatsApp</span>
              </a>
              {onNavigate && (
                <button
                  onClick={() => onNavigate('community')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-sans text-xs font-bold transition-colors cursor-pointer"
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
