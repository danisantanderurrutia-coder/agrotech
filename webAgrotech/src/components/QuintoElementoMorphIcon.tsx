import React, { useEffect, useState } from 'react';
import { resolveAsset } from '../utils/assets';
import { QUINTO_ELEMENTO_LOGO_CANDIDATES } from '../data/quintoElementoLogos';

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
    }, 1500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = QUINTO_ELEMENTO_LOGO_CANDIDATES[activeIndex];

  // Proporción exacta de los tiles generados por Nano Banana (~215x182)
  const boxDims = {
    xs: 'w-11 h-9 rounded-lg',
    sm: 'w-16 h-[54px] rounded-xl',
    md: 'w-20 h-[68px] rounded-2xl',
    lg: 'w-28 h-24 sm:w-32 sm:h-[108px] rounded-2xl',
  }[size];

  const boxBorder =
    variant === 'dark'
      ? 'border border-[#2DD4BF]/50 bg-[#0A1419] shadow-[0_0_20px_rgba(45,212,191,0.18)]'
      : 'border border-cyan-500/40 bg-[#0A1419] shadow-md';

  const statusTextColor = variant === 'dark' ? 'text-slate-300' : 'text-slate-700';

  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      onMouseEnter={() => interactive && setPaused(true)}
      onMouseLeave={() => interactive && setPaused(false)}
      title={`5°E · Logo en definición (${current.code}/15: ${current.label})`}
    >
      <div className={`relative overflow-hidden shrink-0 ${boxDims} ${boxBorder}`}>
        {QUINTO_ELEMENTO_LOGO_CANDIDATES.map((cand, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={cand.code}
              src={resolveAsset(cand.src)}
              alt={`Propuesta logo 5°E #${cand.code}: ${cand.label}`}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          );
        })}

        <span className="absolute bottom-1 left-1 px-1 py-0.2 rounded bg-black/75 text-[9px] font-mono font-bold text-[#2DD4BF] border border-[#2DD4BF]/40 backdrop-blur-sm leading-tight">
          #{current.code}
        </span>

        <span className="absolute top-1 right-1 flex h-2.5 w-2.5" aria-label="Logo en definición">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400 border border-slate-950" />
        </span>
      </div>

      {(showWordmark || showStatusPill) && (
        <div className="space-y-1 min-w-0">
          {showWordmark && (
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`font-extrabold tracking-tight font-mono ${
                  size === 'lg' ? 'text-lg sm:text-2xl' : 'text-sm sm:text-base'
                } ${variant === 'dark' ? 'text-white' : 'text-slate-900'}`}
              >
                5°E · QUINTO ELEMENTO
              </span>
              <span
                className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                  variant === 'dark'
                    ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                Logo en definición (15 opciones)
              </span>
            </div>
          )}

          {showStatusPill && (
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                {!showWordmark && (
                  <span
                    className={`px-2 py-0.5 rounded border font-bold uppercase text-[10px] ${
                      variant === 'dark'
                        ? 'bg-amber-400/15 border-amber-400/40 text-amber-300'
                        : 'bg-amber-50 border-amber-300 text-amber-900'
                    }`}
                  >
                    Logo en definición
                  </span>
                )}
                <span className={statusTextColor}>
                  Opción <strong className={variant === 'dark' ? 'text-[#2DD4BF]' : 'text-cyan-800'}>#{current.code}/15</strong> · {current.label}
                </span>
              </div>

              {interactive && (
                <div className="flex flex-wrap items-center gap-1">
                  {QUINTO_ELEMENTO_LOGO_CANDIDATES.map((cand, idx) => (
                    <button
                      key={cand.code}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver candidato ${cand.code}: ${cand.label}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-4 bg-[#2DD4BF]'
                          : variant === 'dark'
                          ? 'w-1.5 bg-slate-700 hover:bg-slate-400'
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
