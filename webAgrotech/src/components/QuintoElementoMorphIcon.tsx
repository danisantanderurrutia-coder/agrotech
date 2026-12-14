import React, { useEffect, useState } from 'react';

interface LogoCandidate {
  code: string;
  label: string;
  accentClass: string;
  ringClass: string;
  renderSvg: (className: string) => React.ReactNode;
}

const QUINTO_ELEMENTO_LOGO_CANDIDATES: LogoCandidate[] = [
  {
    code: '01',
    label: 'Pentágono 5° Núcleo',
    accentClass: 'text-emerald-400',
    ringClass: 'border-emerald-400/50 bg-emerald-950/70',
    renderSvg: (className) => (
      <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="20,4 35,15 29,33 11,33 5,15" stroke="#34D399" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="20,10 29,17 25.5,28 14.5,28 11,17" stroke="#06B6D4" strokeWidth="1.4" strokeOpacity="0.85" strokeLinejoin="round" />
        <line x1="20" y1="4" x2="20" y2="20" stroke="#34D399" strokeWidth="1.1" strokeOpacity="0.55" />
        <line x1="35" y1="15" x2="20" y2="20" stroke="#34D399" strokeWidth="1.1" strokeOpacity="0.55" />
        <line x1="29" y1="33" x2="20" y2="20" stroke="#34D399" strokeWidth="1.1" strokeOpacity="0.55" />
        <line x1="11" y1="33" x2="20" y2="20" stroke="#34D399" strokeWidth="1.1" strokeOpacity="0.55" />
        <line x1="5" y1="15" x2="20" y2="20" stroke="#34D399" strokeWidth="1.1" strokeOpacity="0.55" />
        <circle cx="20" cy="20" r="3.4" fill="#A7F3D0" />
      </svg>
    ),
  },
  {
    code: '03',
    label: 'Malla H3 + Cuenca',
    accentClass: 'text-cyan-400',
    ringClass: 'border-cyan-400/50 bg-cyan-950/70',
    renderSvg: (className) => (
      <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="20,4 33.8,12 33.8,28 20,36 6.2,28 6.2,12" stroke="#38BDF8" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M20 35V22M20 22L13 15M20 22L27 14M20 17L25 10" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="13" cy="15" r="1.7" fill="#38BDF8" />
        <circle cx="27" cy="14" r="1.7" fill="#38BDF8" />
        <circle cx="25" cy="10" r="1.5" fill="#A7F3D0" />
      </svg>
    ),
  },
  {
    code: '07',
    label: '4 Elementos → 5°E',
    accentClass: 'text-amber-300',
    ringClass: 'border-amber-400/50 bg-slate-900/85',
    renderSvg: (className) => (
      <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Agua (NW) */}
        <polygon points="6,11 16,18 11,6" fill="#06B6D4" fillOpacity="0.95" />
        {/* Fuego (NE) */}
        <polygon points="29,6 24,18 34,11" fill="#F59E0B" fillOpacity="0.95" />
        {/* Aire (SW) */}
        <polygon points="6,29 16,22 11,34" fill="#94A3B8" fillOpacity="0.9" />
        {/* Tierra (SE) */}
        <polygon points="29,34 24,22 34,29" fill="#10B981" fillOpacity="0.95" />
        {/* 5° Núcleo */}
        <circle cx="20" cy="20" r="4.2" fill="#FFFFFF" />
        <circle cx="20" cy="20" r="2.2" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    code: '09',
    label: 'Curvas Keyline',
    accentClass: 'text-teal-300',
    ringClass: 'border-teal-400/50 bg-slate-950/80',
    renderSvg: (className) => (
      <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12C11 9 15 15 21 12C27 9 31 12 35 10" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M5 19C11 16 15 22 21 19C27 16 31 19 35 17" stroke="#2DD4BF" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M5 26C11 23 15 29 21 26C27 23 31 26 35 24" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M9 32C15 30 22 33 32 30" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    code: '10',
    label: 'Barrido Orbital',
    accentClass: 'text-sky-300',
    ringClass: 'border-sky-400/50 bg-slate-950/80',
    renderSvg: (className) => (
      <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="13.5" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="58 26" strokeLinecap="round" />
        <circle cx="20" cy="20" r="8.5" stroke="#34D399" strokeWidth="1.8" strokeDasharray="36 18" strokeLinecap="round" />
        <line x1="20" y1="20" x2="31" y2="9" stroke="#34D399" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="31" cy="9" r="2.2" fill="#FBBF24" />
        <circle cx="20" cy="20" r="2.6" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    code: '15',
    label: 'Capas Gemelo',
    accentClass: 'text-emerald-300',
    ringClass: 'border-emerald-400/50 bg-slate-950/80',
    renderSvg: (className) => (
      <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Tierra base */}
        <polygon points="20,23 33,28 20,34 7,28" fill="#F59E0B" fillOpacity="0.9" />
        {/* Bio-capa intermedia */}
        <polygon points="20,16 33,21 20,27 7,21" fill="#10B981" fillOpacity="0.92" />
        {/* Grilla satelital superior */}
        <polygon points="20,8 33,13.5 20,19.5 7,13.5" fill="#06B6D4" fillOpacity="0.32" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
];

interface QuintoElementoMorphIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  showStatusPill?: boolean;
  interactive?: boolean;
  className?: string;
}

export const QuintoElementoMorphIcon: React.FC<QuintoElementoMorphIconProps> = ({
  size = 'md',
  variant = 'dark',
  showWordmark = false,
  showStatusPill = false,
  interactive = false,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % QUINTO_ELEMENTO_LOGO_CANDIDATES.length);
    }, 1650);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = QUINTO_ELEMENTO_LOGO_CANDIDATES[activeIndex];

  const boxDims = {
    xs: 'w-7 h-7 rounded-lg p-1',
    sm: 'w-9 h-9 rounded-xl p-1.5',
    md: 'w-12 h-12 rounded-2xl p-2',
    lg: 'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-2.5',
  }[size];

  const svgDims = {
    xs: 'w-5 h-5',
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-11 h-11 sm:w-14 sm:h-14',
  }[size];

  const boxTheme =
    variant === 'dark'
      ? `bg-[#07151C] border ${current.ringClass} shadow-lg shadow-cyan-950/40`
      : 'bg-[#09151B] border border-cyan-500/40 shadow-md';

  const statusTextColor = variant === 'dark' ? 'text-cyan-200/90' : 'text-slate-700';

  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      onMouseEnter={() => interactive && setPaused(true)}
      onMouseLeave={() => interactive && setPaused(false)}
      title={`5°E · Icono en definición (${current.code}: ${current.label})`}
    >
      {/* Emblema animado con morphing entre candidatos */}
      <div className={`relative flex items-center justify-center shrink-0 transition-all duration-500 ${boxDims} ${boxTheme}`}>
        {QUINTO_ELEMENTO_LOGO_CANDIDATES.map((cand, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={cand.code}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${
                isActive ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 -rotate-6 pointer-events-none'
              }`}
            >
              {cand.renderSvg(svgDims)}
            </div>
          );
        })}

        {/* Indicador vivo de logo en definición */}
        <span
          className="absolute -top-1 -right-1 flex h-2.5 w-2.5"
          aria-label="Logo en definición"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400 border border-slate-950" />
        </span>
      </div>

      {/* Wordmark y/o píldora de estado "En definición" */}
      {(showWordmark || showStatusPill) && (
        <div className="space-y-1 min-w-0">
          {showWordmark && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`font-extrabold tracking-tight font-sans ${size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'} ${variant === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                5°E
              </span>
              <span className={`text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${variant === 'dark' ? 'bg-amber-400/10 border-amber-400/35 text-amber-300' : 'bg-amber-50 border-amber-300 text-amber-900'}`}>
                Logo en definición
              </span>
            </div>
          )}

          {showStatusPill && (
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              {!showWordmark && (
                <span className={`px-2 py-0.5 rounded border font-bold uppercase ${variant === 'dark' ? 'bg-amber-400/10 border-amber-400/35 text-amber-300' : 'bg-amber-50 border-amber-300 text-amber-900'}`}>
                  Logo en definición
                </span>
              )}
              <span className={statusTextColor}>
                Opción <strong>#{current.code}</strong> · {current.label}
              </span>
              {interactive && (
                <div className="flex items-center gap-1 pl-1">
                  {QUINTO_ELEMENTO_LOGO_CANDIDATES.map((cand, idx) => (
                    <button
                      key={cand.code}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver candidato ${cand.code}: ${cand.label}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-4 bg-cyan-400'
                          : variant === 'dark'
                          ? 'w-1.5 bg-slate-600 hover:bg-slate-400'
                          : 'w-1.5 bg-slate-300 hover:bg-slate-500'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
