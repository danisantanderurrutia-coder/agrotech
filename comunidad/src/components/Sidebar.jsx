import React from 'react';
import {
  Sprout,
  ShoppingBasket,
  QrCode,
  Newspaper,
  ArrowLeft,
  UserCheck,
  MapPin,
  Hexagon,
  Globe,
  Smartphone,
} from 'lucide-react';
import { ROLES } from '../data/mockData';
import { UI_TEXT } from '../data/i18n';
import BioMercadoLogo from './BioMercadoLogo';

const NAV_ITEMS = [
  { id: 'catalog', icon: Sprout },
  { id: 'orders', icon: ShoppingBasket },
  { id: 'traceability', icon: QrCode },
  { id: 'news', icon: Newspaper },
  { id: 'vecinos', icon: Hexagon },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  role,
  setRole,
  cartCount,
  territoryContext,
  lang,
  onToggleLang,
  onOpenMobilePreview,
}) {
  const currentRole = ROLES.find((r) => r.id === role) || ROLES[0];
  const t = UI_TEXT[lang] || UI_TEXT.es;

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 bg-[#1B4332] text-[#FAF8F5] min-h-screen sticky top-0 p-5 justify-between border-r border-[#1B4332]">
      <div className="space-y-5">
        {/* Marca + Volver + Idioma */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <a
              href="http://localhost:7777/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FAF8F5]/80 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.backProducts}
            </a>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-[#BC6C25] hover:opacity-90 text-white transition-opacity"
              title="Cambiar idioma / Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              {t.switchLangBtn}
            </button>
          </div>

          <div className="pt-1">
            <div className="flex items-center gap-2.5">
              <BioMercadoLogo className="w-10 h-10 shrink-0 shadow-sm" />
              <div>
                <h1 className="text-lg font-extrabold tracking-tight leading-tight">
                  BioMercado
                </h1>
                <p className="text-xs text-[#FAF8F5]/75">
                  {t.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Selector Global de Rol */}
        <div className="bg-white/10 rounded-2xl p-3.5 space-y-2 border border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FAF8F5]/80">
            <UserCheck className="w-3.5 h-3.5" />
            {t.roleTitle}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {ROLES.map((r) => {
              const active = r.id === role;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`text-left px-3 py-2 rounded-xl transition-colors border ${
                    active
                      ? 'bg-[#FAF8F5] text-[#1B4332] border-[#FAF8F5] font-bold shadow-sm'
                      : 'bg-transparent text-[#FAF8F5]/85 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="text-xs font-bold">{t.roles[r.id]?.label || r.label}</div>
                  <div
                    className={`text-[11px] leading-tight mt-0.5 ${
                      active ? 'text-[#1F2937]/75' : 'text-[#FAF8F5]/65'
                    }`}
                  >
                    {r.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
          <div className="pt-1 border-t border-white/10 text-[11px] text-[#FAF8F5]/80 flex items-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#D97706]" />
            <span>
              <strong className="text-white">{currentRole.personName}</strong>
              <br />
              {currentRole.location}
            </span>
          </div>
        </div>

        {/* Navegación principal */}
        <nav className="space-y-1.5" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#BC6C25] text-white shadow-sm'
                    : 'text-[#FAF8F5]/85 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{t.nav[item.id]}</span>
                </span>
                {item.id === 'orders' && cartCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FAF8F5] text-[#1B4332] tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Pie territorial / botón Vista Celular / vínculo opcional con :7777 */}
      <div className="pt-4 border-t border-white/15 space-y-2.5 text-[11px] text-[#FAF8F5]/75">
        <button
          type="button"
          onClick={onOpenMobilePreview}
          className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#FAF8F5] text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-white/15"
        >
          <Smartphone className="w-4 h-4 text-[#34D399]" />
          {t.mobilePreviewBtn} (390px)
        </button>
        <div className="font-semibold text-[#FAF8F5]">
          {t.footerOrg}
        </div>
        <div>Agrícola Permacultura Integral SpA</div>
        {territoryContext?.connected && territoryContext?.activeFarm && (
          <div className="mt-2 px-2.5 py-1.5 rounded-xl bg-white/10 text-[#FAF8F5] text-[11px]">
            {t.linkedFarm} <strong>{territoryContext.activeFarm.farmName}</strong>
          </div>
        )}
      </div>
    </aside>
  );
}
